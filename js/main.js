/*
 * main.js: starts the site and connects all the parts.
 *
 * What is in here:
 *   1. Loading the game files listed in games/list.js
 *   2. Switching between the three views (menu, game, settings)
 *   3. The main menu
 *   4. Playing a round: typing, guessing, hints, giving up
 *   5. The end of a round: messages, statistics and the info card
 *   6. Connecting the buttons and the keyboard
 *   7. Start-up
 *
 * The rules come from engine.js and the drawing from board.js. This file
 * decides what happens when, e.g. "the player pressed Enter, so ask the
 * engine to score the guess, then ask the board to show it".
 */

(function () {
  "use strict";

  // Everything main.js needs to remember while the site is open.
  const state = {
    view: "menu", // which view is visible: "menu", "game" or "settings"
    settingsOpenedFrom: "menu", // where the back button in Settings goes
    game: null, // the game being played
    round: null, // the current round (see engine.js)
    mode: "endless", // "endless" or "daily"
    category: "all", // the chosen category id, or "all"
    busy: false, // true while a guess is being revealed (no typing then)
    roundNumber: 0, // goes up for every new round (see revealGuess below)
  };

  // Short helper: find an element in index.html by its id.
  function byId(id) {
    return document.getElementById(id);
  }

  // -------------------------------------------------------------------------
  // 1. Loading the game files
  // -------------------------------------------------------------------------

  // Adds a <script> tag for every file in App.gameFiles (from games/list.js)
  // and calls done() when all of them have loaded.
  function loadGameFiles(done) {
    const files = App.gameFiles || [];
    if (files.length === 0) {
      App.reportError("games/list.js does not list any game files.");
      done();
      return;
    }

    let waiting = files.length; // files that have not finished loading yet
    let gamesSoFar = App.games.length; // to check that each file adds a game

    files.forEach(function (file) {
      const script = document.createElement("script");
      script.src = "games/" + file;
      script.async = false; // run the files in the order of the list

      // Runs after the file has loaded and run.
      script.addEventListener("load", function () {
        if (App.games.length === gamesSoFar) {
          App.reportError(
            "games/" + file + " did not add any game. It may contain a typing mistake, " +
              "such as a missing comma, quote or bracket. Look for an error message above.",
          );
        }
        gamesSoFar = App.games.length;
        fileFinished();
      });

      // Runs if the file could not be found.
      script.addEventListener("error", function () {
        App.reportError("Could not load games/" + file + ". Check the file name in games/list.js.");
        fileFinished();
      });

      document.body.appendChild(script);
    });

    function fileFinished() {
      waiting -= 1;
      if (waiting === 0) {
        done();
      }
    }
  }

  // -------------------------------------------------------------------------
  // 2. Switching views
  // -------------------------------------------------------------------------

  // Shows one view ("menu", "game" or "settings") and hides the others.
  function showView(name) {
    state.view = name;
    byId("menu-view").hidden = name !== "menu";
    byId("game-view").hidden = name !== "game";
    byId("settings-view").hidden = name !== "settings";

    // The menu button is shown everywhere except in the menu itself.
    byId("home-button").hidden = name === "menu";
    // The back button only appears in Settings opened from a game.
    byId("back-button").hidden = !(name === "settings" && state.settingsOpenedFrom === "game");
    // The footer (settings button) is hidden in Settings.
    byId("footer").hidden = name === "settings";

    window.scrollTo(0, 0);
  }

  // -------------------------------------------------------------------------
  // 3. The main menu
  // -------------------------------------------------------------------------

  // Creates one button per game in the menu.
  function buildMenu() {
    const list = byId("menu-list");
    list.textContent = "";
    App.games.forEach(function (game) {
      // Build: <button class="menu-button">Name<small>Description</small></button>
      const button = document.createElement("button");
      button.type = "button";
      button.className = "menu-button";
      const description = document.createElement("small");
      description.textContent = App.gameText(game, "description");
      button.append(App.gameText(game, "name"), description);
      button.addEventListener("click", function () {
        openGame(game);
      });
      list.appendChild(button);
    });
  }

  // -------------------------------------------------------------------------
  // 4. Playing a round
  // -------------------------------------------------------------------------

  // Opens a game from the menu. Always starts in endless mode.
  function openGame(game) {
    state.game = game;
    state.mode = "endless";
    state.category = "all";
    showGameTexts();
    showView("game");
    startRound();
  }

  // Shows the game's title, subtitle, the mode and category menus and the
  // statistics line in the current language.
  function showGameTexts() {
    const game = state.game;
    byId("game-title").textContent = App.gameText(game, "title");
    byId("game-subtitle").textContent =
      App.gameText(game, "subtitle") + " " + App.t("tries", game.maxGuesses);

    // The mode menu: endless or daily challenge.
    const modeSelect = byId("mode-select");
    modeSelect.textContent = "";
    modeSelect.append(new Option(App.t("endless"), "endless"), new Option(App.t("daily"), "daily"));
    modeSelect.value = state.mode;

    // The category menu: "all" plus the game's own categories. It is
    // hidden if the game has no categories, and locked in the daily
    // challenge (everyone gets the same answer from all categories).
    const categorySelect = byId("category-select");
    categorySelect.textContent = "";
    categorySelect.append(new Option(App.t("allCategories"), "all"));
    Object.keys(game.categories).forEach(function (id) {
      categorySelect.append(new Option(App.categoryName(game, id), id));
    });
    categorySelect.value = state.category;
    categorySelect.disabled = state.mode === "daily";
    categorySelect.hidden = Object.keys(game.categories).length === 0;

    showStatsLine();
  }

  function showStatsLine() {
    const stats = App.stats.get(state.game.id);
    byId("stats-line").textContent = App.t("statsLine", stats.played, stats.won, stats.streak);
  }

  // Starts a new round of the current game.
  function startRound() {
    const game = state.game;
    const previousAnswer = state.round ? state.round.answer : "";

    state.roundNumber += 1;
    state.busy = false;
    App.board.hideCard();
    App.board.say("");
    App.board.build(game, pressKey);
    App.board.setFinished(false);

    if (state.mode === "daily") {
      startDailyRound();
    } else {
      const answer = App.engine.pickAnswer(game, state.category, previousAnswer);
      state.round = App.engine.newRound(game, answer);
    }
    showStatsLine();
  }

  // Starts today's daily challenge, and replays anything the player
  // already did today, so they continue where they left off.
  function startDailyRound() {
    const game = state.game;
    const answer = App.engine.dailyAnswer(game, App.daily.today());
    const round = App.engine.newRound(game, answer);
    state.round = round;

    const record = App.daily.record(game.id);
    record.moves.forEach(function (move) {
      const rowIndex = round.rows.length;
      if (move.startsWith("?")) {
        // A hint: "?2" means position 2 was revealed.
        const position = Number(move.slice(1));
        App.engine.addHintRow(round, position);
        App.board.showHint(rowIndex, position, answer[position], answer.length);
      } else {
        const result = App.engine.addGuessRow(round, move);
        App.board.showGuess(rowIndex, move, result);
      }
    });
    App.board.colourKeys(App.engine.keyColours(round));

    // Today's challenge is already over: show the answer.
    if (record.done) {
      round.finished = true;
      round.won = record.won;
      App.board.say(record.won ? answerText() : App.t("answerWas", answerText()));
      App.board.setFinished(true);
    }
  }

  // Called for every key press, from the screen or the real keyboard.
  // key is a letter or digit, "Enter"/"⏎" or "Backspace"/"⌫".
  function pressKey(key) {
    const round = state.round;
    if (!round || round.finished || state.busy) {
      return;
    }
    const rowIndex = round.rows.length;

    if (key === "⌫" || key === "Backspace") {
      if (App.engine.deleteLetter(round)) {
        App.board.showTyped(rowIndex, round.typed);
      }
    } else if (key === "⏎" || key === "Enter") {
      submitGuess();
    } else if (/^[A-Z0-9]$/.test(key)) {
      if (App.engine.typeLetter(round, key)) {
        App.board.showTyped(rowIndex, round.typed);
        App.playSound("tap");
      }
    }
  }

  // The player pressed Enter: check the guess and reveal it.
  function submitGuess() {
    const round = state.round;
    const rowIndex = round.rows.length;
    const outcome = App.engine.submitGuess(round);

    if (outcome.status === "tooShort") {
      App.board.toast(App.t("tooShort"));
      App.playSound("bad");
      return;
    }
    if (outcome.status === "unknown") {
      App.board.toast(App.gameText(state.game, "invalid"));
      App.playSound("bad");
      return;
    }

    // The guess was accepted.
    const guess = round.rows[rowIndex].word;
    if (state.mode === "daily") {
      App.daily.record(state.game.id).moves.push(guess);
      App.savePlayer();
    }

    // Block typing until the flip animation has finished.
    state.busy = true;
    App.board.say("");

    // If the player starts another round during the animation, the
    // roundNumber changes, and this old animation must not do anything.
    const thisRound = state.roundNumber;
    App.board.revealGuess(rowIndex, guess, outcome.result, function () {
      if (thisRound !== state.roundNumber) {
        return;
      }
      state.busy = false;
      App.board.colourKeys(App.engine.keyColours(round));
      if (round.finished) {
        endRound();
      }
    });
  }

  // The player asked for a hint.
  function useHint() {
    const round = state.round;
    if (round.finished || state.busy) {
      return;
    }
    const rowIndex = round.rows.length;
    const hint = App.engine.useHint(round);
    if (!hint) {
      App.board.toast(App.t("noHint"));
      return;
    }
    if (state.mode === "daily") {
      App.daily.record(state.game.id).moves.push("?" + hint.position);
      App.savePlayer();
    }
    App.board.showHint(rowIndex, hint.position, hint.letter, round.answer.length);
    App.board.colourKeys(App.engine.keyColours(round));
    // Positions start from 0 in code, but people count from 1.
    App.board.say(App.t("hintMessage", hint.position + 1, hint.letter));
    App.playSound("correct");
  }

  // The player gave up: show the answer and count the round as lost.
  function giveUp() {
    const round = state.round;
    if (round.finished || state.busy) {
      return;
    }
    const rowIndex = round.rows.length;
    App.engine.giveUp(round);
    App.stats.record(state.game.id, false);
    if (state.mode === "daily") {
      App.daily.finish(state.game.id, false);
    }
    App.board.showAnswer(rowIndex, round.answer);
    App.board.say(App.t("answerWas", answerText()));
    App.board.setFinished(true);
    showStatsLine();
    App.playSound("lose");
    showInfoCard();
  }

  // Starts the next round. After a daily challenge, go back to endless.
  function nextRound() {
    if (state.mode === "daily") {
      state.mode = "endless";
      state.category = "all";
      showGameTexts();
    }
    startRound();
  }

  // -------------------------------------------------------------------------
  // 5. The end of a round
  // -------------------------------------------------------------------------

  // Called when the round is won, or lost because all rows are used.
  function endRound() {
    const game = state.game;
    const round = state.round;
    const won = round.won;

    App.stats.record(game.id, won);
    if (state.mode === "daily") {
      App.daily.finish(game.id, won);
    }

    App.board.say(won ? answerText() : App.t("answerWas", answerText()));
    App.board.setFinished(true);
    showStatsLine();
    App.playSound(won ? "win" : "lose");

    if (won) {
      // Facts about this win, used to check the achievements (extras.js).
      App.achievements.afterWin({
        rowCount: round.rows.length,
        maxGuesses: game.maxGuesses,
        totalWins: App.stats.totalWins(),
        streak: App.stats.get(game.id).streak,
        allGamesWon: App.games.every(function (g) {
          return App.stats.get(g.id).won > 0;
        }),
        daily: state.mode === "daily",
        dailyStreak: App.daily.streak(game.id),
        hintUsed: round.hintUsed,
      });
    }

    // Show the info card a moment later, unless a new round has started.
    const thisRound = state.roundNumber;
    setTimeout(function () {
      if (thisRound === state.roundNumber) {
        showInfoCard();
      }
    }, 700);
  }

  // Is the word's name just its code written normally? For example the
  // manufacturer "Škoda" has the code "SKODA". Then we show only the name.
  function nameIsCode(word) {
    const simplified = word.name
      .normalize("NFD") // split letters and accents: "Š" becomes "S" + "ˇ"
      .replace(/[^A-Za-z0-9]/g, "") // keep only plain letters and digits
      .toUpperCase();
    return simplified === word.code;
  }

  // The answer as shown to the player, e.g. "B738 — Boeing 737-800",
  // or just "Škoda" when the name and the code are the same word.
  function answerText() {
    const word = App.engine.findWord(state.game, state.round.answer);
    if (word.name === "") {
      return word.code;
    }
    if (nameIsCode(word)) {
      return word.name;
    }
    return word.code + " — " + word.name;
  }

  // Turns a country code like "FI" into a name like "Finland" in the
  // player's language. The browser knows the names of all countries.
  function countryName(code) {
    try {
      return new Intl.DisplayNames([App.language], { type: "region" }).of(code);
    } catch (error) {
      return code;
    }
  }

  // Shows the info card about the answer.
  function showInfoCard() {
    const game = state.game;
    const word = App.engine.findWord(game, state.round.answer);
    const rows = [];

    if (word.name && !nameIsCode(word)) {
      rows.push([App.t("name"), word.name]);
    }
    if (word.categories.length) {
      const names = word.categories.map(function (id) {
        return App.categoryName(game, id);
      });
      rows.push([App.t("category"), names.join(" / ")]);
    }

    // Extra columns from the word table, e.g. iata or country. The label
    // comes from the language files (column_iata); if there is none, the
    // column name itself is used.
    Object.keys(word.info).forEach(function (column) {
      const labelKey = "column_" + column;
      const label = App.t(labelKey) === labelKey ? column : App.t(labelKey);
      const value = column === "country" ? countryName(word.info[column]) : word.info[column];
      rows.push([label, value]);
    });

    App.board.showCard({
      title: nameIsCode(word) ? word.name : word.code,
      rows: rows,
      closeText: App.t("close"),
    });
  }

  // -------------------------------------------------------------------------
  // 6. Buttons and keyboard
  // -------------------------------------------------------------------------

  function connectButtons() {
    byId("home-button").addEventListener("click", function () {
      showView("menu");
    });

    byId("settings-button").addEventListener("click", function () {
      state.settingsOpenedFrom = state.view;
      showView("settings");
    });

    // Back from Settings: return to the game as it was, or to the menu.
    byId("back-button").addEventListener("click", function () {
      showView(state.settingsOpenedFrom === "game" ? "game" : "menu");
    });

    byId("give-up-button").addEventListener("click", function () {
      giveUp();
      this.blur();
    });
    byId("hint-button").addEventListener("click", function () {
      useHint();
      this.blur();
    });
    byId("next-button").addEventListener("click", nextRound);
    byId("info-button").addEventListener("click", showInfoCard);

    // Changing the mode (endless / daily) starts a new round.
    byId("mode-select").addEventListener("change", function (event) {
      state.mode = event.target.value;
      if (state.mode === "daily") {
        state.category = "all";
      }
      showGameTexts();
      startRound();
    });

    // Changing the category starts a new round.
    byId("category-select").addEventListener("change", function (event) {
      state.category = event.target.value;
      startRound();
    });

    // Keys pressed on a real keyboard.
    document.addEventListener("keydown", function (event) {
      if (state.view !== "game") {
        return;
      }
      // Leave shortcuts like Cmd+R (reload) to the browser.
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      // Let the drop-down menus handle their own keys.
      if (event.target.tagName === "SELECT") {
        return;
      }
      if (event.key === "Escape") {
        App.board.hideCard();
        return;
      }
      // Stop Enter and Space from also "clicking" a focused button.
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
      }
      // After a round, Enter starts the next one.
      if (state.round && state.round.finished && event.key === "Enter") {
        nextRound();
        return;
      }
      // Letters are turned into capitals ("a" becomes "A").
      pressKey(event.key.length === 1 ? event.key.toUpperCase() : event.key);
    });
  }

  // Called by settings.js when the language changes: redraw the texts
  // that main.js is responsible for.
  App.refreshTexts = function () {
    buildMenu();
    if (state.game) {
      showGameTexts();
    }
  };

  // -------------------------------------------------------------------------
  // 7. Start-up
  // -------------------------------------------------------------------------

  connectButtons();
  loadGameFiles(function () {
    App.settings.init(); // theme, colour-blind mode and language
    buildMenu();
    showView("menu");
  });
})();
