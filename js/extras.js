/*
 * extras.js: things that are kept between visits.
 *
 * What is in here:
 *   1. Saving and loading the player's data (in the browser's localStorage)
 *   2. Statistics: games played, won and the current winning streak
 *   3. The daily challenge: today's progress and the daily streak
 *   4. Achievements
 *
 * Everything is saved in the player's own browser. Nothing is sent anywhere.
 */

(function () {
  "use strict";

  // -------------------------------------------------------------------------
  // 1. Saving and loading
  // -------------------------------------------------------------------------

  // The name the data is saved under in the browser.
  const STORAGE_KEY = "plendle";

  // What a brand-new player's data looks like.
  function emptyPlayer() {
    return {
      stats: {}, // per game id: { played, won, streak }
      daily: {}, // per game id: today's daily challenge (see section 3)
      dailyStreak: {}, // per game id: { lastWin: "2026-12-06", count: 2 }
      achievements: {}, // per achievement id: true when unlocked
      languagesUsed: [], // language codes the player has used
      options: { sound: true, colourBlind: false, theme: "blue", language: "en" },
    };
  }

  // Loads the saved data, or starts fresh if nothing is saved yet.
  function loadPlayer() {
    const player = emptyPlayer();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        // Copy the saved values over the empty ones. This way any new
        // settings added in a later version still get a default value.
        Object.assign(player, saved);
        player.options = Object.assign(emptyPlayer().options, saved.options);
      }
    } catch (error) {
      // Saving can be blocked (e.g. in private browsing). Start fresh.
    }
    return player;
  }

  // The player's data. Other files read and change this directly and then
  // call App.savePlayer().
  App.player = loadPlayer();

  // Saves the player's data in the browser.
  App.savePlayer = function () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(App.player));
    } catch (error) {
      // Saving is blocked; the game still works, it just forgets on reload.
    }
  };

  // -------------------------------------------------------------------------
  // 2. Statistics
  // -------------------------------------------------------------------------

  App.stats = {
    // Returns { played, won, streak } for a game.
    get: function (gameId) {
      return App.player.stats[gameId] || { played: 0, won: 0, streak: 0 };
    },

    // Records the result of a finished round.
    record: function (gameId, won) {
      const stats = App.stats.get(gameId);
      stats.played += 1;
      if (won) {
        stats.won += 1;
        stats.streak += 1;
      } else {
        stats.streak = 0;
      }
      App.player.stats[gameId] = stats;
      App.savePlayer();
    },

    // Total number of wins in all games together.
    totalWins: function () {
      return Object.values(App.player.stats).reduce(function (sum, stats) {
        return sum + stats.won;
      }, 0);
    },
  };

  // -------------------------------------------------------------------------
  // 3. The daily challenge
  // -------------------------------------------------------------------------

  // Turns a date into text like "2026-12-06".
  function dateText(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  App.daily = {
    // Today's date as text.
    today: function () {
      return dateText(new Date());
    },

    // Yesterday's date as text.
    yesterday: function () {
      const date = new Date();
      date.setDate(date.getDate() - 1);
      return dateText(date);
    },

    // Returns today's daily challenge record for a game, so the player can
    // continue where they left off. A new record is started each day:
    //   {
    //     date:  "2026-12-06",
    //     moves: the rows played so far, e.g. ["B737", "?2", "B738"].
    //            "?2" means a hint that revealed position 2.
    //     done:  true when today's challenge is over,
    //     won:   true if it was won
    //   }
    record: function (gameId) {
      let record = App.player.daily[gameId];
      if (!record || record.date !== App.daily.today()) {
        record = { date: App.daily.today(), moves: [], done: false, won: false };
        App.player.daily[gameId] = record;
        App.savePlayer();
      }
      return record;
    },

    // Marks today's challenge as finished and updates the daily streak.
    finish: function (gameId, won) {
      const record = App.daily.record(gameId);
      record.done = true;
      record.won = won;

      const streak = App.player.dailyStreak[gameId] || { lastWin: "", count: 0 };
      if (!won) {
        streak.count = 0;
      } else if (streak.lastWin === App.daily.today()) {
        // Already won today: the streak stays the same.
      } else if (streak.lastWin === App.daily.yesterday()) {
        streak.count += 1; // won yesterday too: the streak continues
      } else {
        streak.count = 1; // a new streak starts
      }
      if (won) {
        streak.lastWin = App.daily.today();
      }
      App.player.dailyStreak[gameId] = streak;
      App.savePlayer();
    },

    // The current daily streak of a game.
    streak: function (gameId) {
      return (App.player.dailyStreak[gameId] || { count: 0 }).count;
    },
  };

  // -------------------------------------------------------------------------
  // 4. Achievements
  // -------------------------------------------------------------------------

  // The list of achievements. Their names and descriptions are in the
  // language files: ach_<id> and ach_<id>_desc.
  //
  // check is a small function that is run after every won round. It gets
  // facts about the win and returns true when the achievement is earned.
  // ("function (win) { return ... }" can also be written "(win) => ...")
  //
  // The facts in win are:
  //   rowCount     rows used, including hint rows
  //   maxGuesses   rows available in this game
  //   totalWins    wins in all games together
  //   streak       winning streak in this game
  //   allGamesWon  true if every game has been won at least once
  //   daily        true if this was a daily challenge
  //   dailyStreak  daily challenges won in a row in this game
  //   hintUsed     true if a hint was used in this round
  const ACHIEVEMENTS = [
    { id: "first_win", check: (win) => true },
    { id: "one_shot", check: (win) => win.rowCount === 1 },
    { id: "last_gasp", check: (win) => win.maxGuesses > 1 && win.rowCount === win.maxGuesses },
    { id: "wins10", check: (win) => win.totalWins >= 10 },
    { id: "streak5", check: (win) => win.streak >= 5 },
    { id: "all_modes", check: (win) => win.allGamesWon },
    { id: "daily_win", check: (win) => win.daily },
    { id: "daily3", check: (win) => win.daily && win.dailyStreak >= 3 },
    { id: "hint_win", check: (win) => win.hintUsed },
    // Polyglot is not about winning: settings.js unlocks it when the
    // player has used every language.
    { id: "polyglot", check: (win) => false },
  ];

  App.achievements = {
    // Checks every achievement after a win.
    afterWin: function (win) {
      ACHIEVEMENTS.forEach(function (achievement) {
        if (achievement.check(win)) {
          App.achievements.unlock(achievement.id);
        }
      });
    },

    // Unlocks an achievement and tells the player (only the first time).
    unlock: function (id) {
      if (App.player.achievements[id]) {
        return;
      }
      App.player.achievements[id] = true;
      App.savePlayer();
      App.board.toast("🏆 " + App.t("ach_" + id));
      App.playSound("achievement");
      App.achievements.render();
    },

    // Draws the achievement list on the settings screen.
    render: function () {
      const list = document.getElementById("achievements-list");
      list.textContent = "";
      let unlockedCount = 0;

      ACHIEVEMENTS.forEach(function (achievement) {
        const unlocked = Boolean(App.player.achievements[achievement.id]);
        if (unlocked) {
          unlockedCount += 1;
        }

        // Build: <div class="achievement"><span>🏆</span><div><b>Name</b><br><small>How</small></div></div>
        const row = document.createElement("div");
        row.className = unlocked ? "achievement unlocked" : "achievement";
        const icon = document.createElement("span");
        icon.textContent = unlocked ? "🏆" : "🔒";
        const text = document.createElement("div");
        const name = document.createElement("b");
        name.textContent = App.t("ach_" + achievement.id);
        const description = document.createElement("small");
        description.textContent = App.t("ach_" + achievement.id + "_desc");
        text.append(name, document.createElement("br"), description);
        row.append(icon, text);
        list.appendChild(row);
      });

      document.getElementById("achievements-title").textContent =
        App.t("achievements") + " (" + unlockedCount + "/" + ACHIEVEMENTS.length + ")";
    },
  };
})();
