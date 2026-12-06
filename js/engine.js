/*
 * engine.js: the game rules shared by every game.
 *
 * This file is loaded first (see index.html), because it creates the App
 * object that every other file adds its own parts to.
 *
 * What is in here:
 *   1. The App object
 *   2. Error reporting (the red bar at the top of the page)
 *   3. App.table(): turns the word tables in game files into data
 *   4. App.registerGame(): checks a game file and adds the game to the menu
 *   5. App.engine: the rules of one round (scoring, hints, picking answers)
 *
 * Nothing in this file draws anything on the page except the error bar.
 * Drawing the board is done in board.js, and main.js connects the two.
 */

// ---------------------------------------------------------------------------
// 1. The App object
// ---------------------------------------------------------------------------

// Every file adds its functions and data to this one object, so that the
// files can use each other's parts, e.g. App.engine.scoreGuess(...).
window.App = {
  lang: {}, // texts for each language, filled in by the files in lang/
  games: [], // every game that has been registered, in menu order
};

// Everything below is wrapped in a function that runs immediately.
// This keeps helper variables private to this file, so they cannot clash
// with variables that have the same name in other files.
(function () {
  "use strict";

  // -------------------------------------------------------------------------
  // 2. Error reporting
  // -------------------------------------------------------------------------

  // Shows a message in the red bar at the top of the page and also in the
  // browser console. Used when a game file contains a mistake, so you can
  // see what is wrong without opening the developer tools.
  App.reportError = function (message) {
    console.error(message);
    const bar = document.getElementById("error-bar");
    if (!bar) {
      return;
    }
    const line = document.createElement("div");
    line.textContent = message;
    bar.appendChild(line);
    bar.hidden = false;
  };

  // Catch any JavaScript error that nobody else handled, e.g. a typo in a
  // game file, and show it in the red bar too.
  window.addEventListener("error", function (event) {
    // When the page is opened straight from a file (not from a web server),
    // browsers hide the details of errors and only say "Script error.".
    if (!event.filename || event.message === "Script error.") {
      App.reportError(
        "A JavaScript error happened. Open the browser console for details " +
          "(Chrome and Safari: Cmd+Option+I, Firefox: Cmd+Option+K).",
      );
      return;
    }
    App.reportError(
      "Error: " + event.message + " (" + event.filename.split("/").pop() + ", line " + event.lineno + ")",
    );
  });

  // -------------------------------------------------------------------------
  // 3. App.table(): reading the word tables in game files
  // -------------------------------------------------------------------------

  // Turns a text table like this:
  //
  //     code | name        | category
  //     A320 | Airbus A320 | airliner
  //
  // into a list of objects like this:
  //
  //     [{ code: "A320", name: "Airbus A320", category: "airliner" }]
  //
  // The first line gives the column names. Empty lines are skipped, and so
  // are lines that start with # (you can use them for notes).
  App.table = function (text) {
    // Split the text into lines, remove spaces at both ends of each line,
    // and drop empty lines and note lines.
    const lines = text
      .split("\n")
      .map(function (line) {
        return line.trim();
      })
      .filter(function (line) {
        return line !== "" && !line.startsWith("#");
      });

    // Helper: split one line at every | and trim each cell.
    function cells(line) {
      return line.split("|").map(function (cell) {
        return cell.trim();
      });
    }

    const columns = cells(lines[0]);
    const rows = [];

    // Go through the remaining lines and turn each into an object.
    for (let i = 1; i < lines.length; i++) {
      const values = cells(lines[i]);
      if (values.length !== columns.length) {
        App.reportError(
          'Word table: the line "' + lines[i] + '" has ' + values.length +
            " columns, but the first line of the table has " + columns.length + ".",
        );
        continue;
      }
      const row = {};
      columns.forEach(function (column, index) {
        row[column] = values[index];
      });
      rows.push(row);
    }
    return rows;
  };

  // -------------------------------------------------------------------------
  // 4. App.registerGame(): adding a game
  // -------------------------------------------------------------------------

  // Column names that have a special meaning in a word table. Any other
  // column (e.g. "country") is shown as extra information on the info card.
  const SPECIAL_COLUMNS = ["code", "name", "category", "answer"];

  // Called by every game file. Checks the settings, reports mistakes, and
  // adds the game to App.games so that it appears in the menu.
  App.registerGame = function (settings) {
    // A label for error messages, so you know which game has the problem.
    const label = 'Game "' + (settings.id || "(no id)") + '": ';

    // --- Check the required settings. Without these the game cannot work. ---
    if (!settings.id) {
      App.reportError(label + "the id setting is missing.");
      return;
    }
    if (App.games.some((game) => game.id === settings.id)) {
      App.reportError(label + "another game already uses this id.");
      return;
    }
    if (!settings.length) {
      App.reportError(label + "the length setting is missing.");
      return;
    }
    if (!settings.text || !settings.text.en || !settings.text.en.name) {
      App.reportError(label + "English texts (text.en.name at least) are missing.");
      return;
    }
    if (!Array.isArray(settings.words)) {
      App.reportError(label + "the words list is missing.");
      return;
    }

    // --- Fill in default values for the optional settings. ---
    const game = {
      id: settings.id,
      length: settings.length,
      minLength: settings.minLength || settings.length,
      maxGuesses: settings.maxGuesses || 6,
      keyboard: settings.keyboard || "letters+digits",
      text: settings.text,
      categories: settings.categories || {},
      words: [], // filled in below
      validGuesses: new Set(), // every code the player may type
      answers: [], // codes that can be chosen as the answer
    };
    const everyWord = settings.everyWord || {};

    // Helper: is this a code the game can use? Codes may only contain the
    // letters A-Z and digits, and must fit the length settings.
    function checkCode(code) {
      if (!/^[A-Z0-9]+$/.test(code)) {
        return "may only contain capital letters A-Z and digits";
      }
      if (code.length > game.length || code.length < game.minLength) {
        if (game.minLength === game.length) {
          return "must be " + game.length + " characters long";
        }
        return "must be " + game.minLength + " to " + game.length + " characters long";
      }
      return "";
    }

    // --- Go through the word table one row at a time. ---
    settings.words.forEach(function (row) {
      const code = (row.code || "").toUpperCase();
      if (code === "") {
        App.reportError(label + 'a line for "' + (row.name || "?") + '" has no code.');
        return;
      }

      const problem = checkCode(code);
      if (problem) {
        App.reportError(label + 'the word "' + code + '" ' + problem + ".");
        return;
      }
      if (game.validGuesses.has(code)) {
        App.reportError(label + 'the word "' + code + '" is in the list twice.');
        return;
      }

      // The category column may hold several ids separated by spaces.
      const categories = (row.category || "").split(" ").filter(Boolean);
      const unknown = categories.filter((id) => !(id in game.categories));
      if (unknown.length) {
        App.reportError(
          label + 'the word "' + code + '" uses an unknown category "' + unknown[0] + '".',
        );
        return;
      }

      // The answer column is optional. Without it every word can be the answer.
      const answer = (row.answer || "yes").toLowerCase();
      if (answer !== "yes" && answer !== "no") {
        App.reportError(label + 'the word "' + code + '" has answer "' + answer + '"; use yes or no.');
        return;
      }

      // Every other column is extra information for the info card.
      const info = Object.assign({}, everyWord);
      Object.keys(row).forEach(function (column) {
        if (!SPECIAL_COLUMNS.includes(column) && row[column] !== "") {
          info[column] = row[column];
        }
      });

      game.words.push({
        code: code,
        name: row.name || "",
        categories: categories,
        info: info,
      });
      game.validGuesses.add(code);
      if (answer === "yes") {
        game.answers.push(code);
      }
    });

    // --- Extra guesses: a plain list of codes separated by spaces. ---
    (settings.extraGuesses || "")
      .split(/\s+/)
      .filter(Boolean)
      .forEach(function (code) {
        code = code.toUpperCase();
        const problem = checkCode(code);
        if (problem) {
          App.reportError(label + 'the extra guess "' + code + '" ' + problem + ".");
          return;
        }
        game.validGuesses.add(code);
      });

    if (game.answers.length === 0) {
      App.reportError(label + "no word can be the answer, so the game cannot start.");
      return;
    }

    App.games.push(game);
  };

  // -------------------------------------------------------------------------
  // 5. App.engine: the rules of one round
  // -------------------------------------------------------------------------
  //
  // A "round" is one puzzle: one answer and the rows the player has filled
  // in so far. It is a plain object:
  //
  //   {
  //     game:     the game it belongs to,
  //     answer:   the code to guess, e.g. "B738",
  //     typed:    what the player has typed in the current row,
  //     rows:     the finished rows. Each row is either
  //                 { type: "guess", word: "B737", result: [...] } or
  //                 { type: "hint", position: 2 },
  //     hintUsed: true once the player has asked for a hint,
  //     finished: true when the round is over,
  //     won:      true if the player found the answer
  //   }
  //
  // A result is one value per letter of the guess:
  //   "correct" = right letter in the right place (green)
  //   "present" = the letter is in the answer, but somewhere else (yellow)
  //   "absent"  = the letter is not in the answer, or not that many times (grey)

  // Remembers the shuffled answer lists for endless mode (see pickAnswer).
  const shuffledBags = {};

  App.engine = {
    // Compares a guess with the answer and returns one result per letter.
    scoreGuess: function (guess, answer) {
      // Start by assuming every letter is wrong.
      const result = new Array(guess.length).fill("absent");

      // Counts the answer letters that are not exact matches. We need this
      // so that a letter is only marked yellow as many times as it really
      // appears in the answer. Example: answer "A320", guess "AA20" gives
      // green, grey, green, green (there is only one A in the answer).
      const leftover = {};

      // First pass: mark exact matches green, and count the other letters.
      for (let i = 0; i < Math.max(guess.length, answer.length); i++) {
        if (i < guess.length && guess[i] === answer[i]) {
          result[i] = "correct";
        } else if (i < answer.length) {
          leftover[answer[i]] = (leftover[answer[i]] || 0) + 1;
        }
      }

      // Second pass: letters that are in the answer, but in another place.
      for (let i = 0; i < guess.length; i++) {
        if (result[i] === "absent" && leftover[guess[i]] > 0) {
          result[i] = "present";
          leftover[guess[i]] -= 1;
        }
      }
      return result;
    },

    // Creates a new, empty round.
    newRound: function (game, answer) {
      return {
        game: game,
        answer: answer,
        typed: "",
        rows: [],
        hintUsed: false,
        finished: false,
        won: false,
      };
    },

    // Adds a letter to the current row. Returns true if something changed.
    typeLetter: function (round, letter) {
      if (round.finished || round.typed.length >= round.game.length) {
        return false;
      }
      round.typed += letter;
      return true;
    },

    // Removes the last letter from the current row.
    deleteLetter: function (round) {
      if (round.finished || round.typed === "") {
        return false;
      }
      round.typed = round.typed.slice(0, -1);
      return true;
    },

    // Tries to submit the typed word. Returns an object that tells what
    // happened, so the caller can show the right message:
    //   { status: "tooShort" }             the word is too short
    //   { status: "unknown" }              the word is not in the game's list
    //   { status: "scored", result: [...] } the guess was accepted
    submitGuess: function (round) {
      const guess = round.typed;
      if (guess.length < round.game.minLength) {
        return { status: "tooShort" };
      }
      if (!round.game.validGuesses.has(guess)) {
        return { status: "unknown" };
      }
      const result = App.engine.addGuessRow(round, guess);
      return { status: "scored", result: result };
    },

    // Adds a guess row without any checks, updates finished/won and returns
    // the result. Also used to restore a daily challenge played earlier today.
    addGuessRow: function (round, guess) {
      const result = App.engine.scoreGuess(guess, round.answer);
      round.rows.push({ type: "guess", word: guess, result: result });
      round.typed = "";
      if (guess === round.answer) {
        round.finished = true;
        round.won = true;
      } else if (round.rows.length >= round.game.maxGuesses) {
        round.finished = true;
      }
      return result;
    },

    // Returns the positions (0 = first letter) the player already knows,
    // either from a green letter or from a hint.
    knownPositions: function (round) {
      const known = new Set();
      round.rows.forEach(function (row) {
        if (row.type === "hint") {
          known.add(row.position);
        } else {
          row.result.forEach(function (value, i) {
            if (value === "correct") {
              known.add(i);
            }
          });
        }
      });
      return known;
    },

    // Gives a hint: reveals one letter the player does not know yet.
    // A hint uses up one row. Returns null if no hint can be given (on the
    // last row, or when every letter is already known).
    useHint: function (round) {
      const known = App.engine.knownPositions(round);
      const unknown = [];
      for (let i = 0; i < round.answer.length; i++) {
        if (!known.has(i)) {
          unknown.push(i);
        }
      }
      if (round.finished || round.rows.length >= round.game.maxGuesses - 1 || unknown.length === 0) {
        return null;
      }
      const position = unknown[App.engine.randomNumber(unknown.length)];
      App.engine.addHintRow(round, position);
      return { position: position, letter: round.answer[position] };
    },

    // Adds a hint row. Also used to restore a daily challenge.
    addHintRow: function (round, position) {
      round.rows.push({ type: "hint", position: position });
      round.typed = "";
      round.hintUsed = true;
    },

    // Ends the round as lost.
    giveUp: function (round) {
      round.finished = true;
      round.won = false;
    },

    // Works out the colour of every key on the keyboard from the rows so
    // far. A key keeps its best colour: green beats yellow beats grey.
    // Returns an object like { A: "correct", B: "absent" }.
    keyColours: function (round) {
      const rank = { absent: 0, present: 1, correct: 2 };
      const colours = {};
      function setColour(letter, value) {
        if (colours[letter] === undefined || rank[value] > rank[colours[letter]]) {
          colours[letter] = value;
        }
      }
      round.rows.forEach(function (row) {
        if (row.type === "hint") {
          setColour(round.answer[row.position], "correct");
        } else {
          row.result.forEach(function (value, i) {
            setColour(row.word[i], value);
          });
        }
      });
      return colours;
    },

    // Returns the answers that belong to a category ("all" = every answer).
    // If a category has no answers, every answer is used instead.
    answersInCategory: function (game, categoryId) {
      if (categoryId === "all") {
        return game.answers;
      }
      const inCategory = game.answers.filter(function (code) {
        return App.engine.findWord(game, code).categories.includes(categoryId);
      });
      return inCategory.length ? inCategory : game.answers;
    },

    // Picks a random answer for endless mode. Works like drawing cards from
    // a shuffled deck: every answer comes up once before any repeats.
    pickAnswer: function (game, categoryId, previousAnswer) {
      const key = game.id + "|" + categoryId;
      let bag = shuffledBags[key];

      // When the deck is empty, shuffle a new one.
      if (!bag || bag.length === 0) {
        bag = App.engine.answersInCategory(game, categoryId).slice();
        // Fisher-Yates shuffle: swap each item with a random earlier one.
        for (let i = bag.length - 1; i > 0; i--) {
          const j = App.engine.randomNumber(i + 1);
          const temp = bag[i];
          bag[i] = bag[j];
          bag[j] = temp;
        }
        // Avoid giving the same answer twice in a row across two decks.
        if (bag.length > 1 && bag[bag.length - 1] === previousAnswer) {
          bag.unshift(bag.pop());
        }
        shuffledBags[key] = bag;
      }
      return bag.pop();
    },

    // Picks the answer of the daily challenge. Everyone gets the same answer
    // on the same day, because it is calculated from the game id and the
    // date instead of chosen at random.
    dailyAnswer: function (game, date) {
      const sorted = game.answers.slice().sort();
      return sorted[App.engine.hash(game.id + "|" + date) % sorted.length];
    },

    // Finds the word object (code, name, categories, info) for a code.
    findWord: function (game, code) {
      return game.words.find(function (word) {
        return word.code === code;
      });
    },

    // Returns a random whole number from 0 up to (but not including) max.
    randomNumber: function (max) {
      const values = new Uint32Array(1);
      crypto.getRandomValues(values);
      return values[0] % max;
    },

    // Turns a text into a number (the FNV-1a hash). The same text always
    // gives the same number, which is what makes the daily answer stable.
    hash: function (text) {
      let h = 2166136261;
      for (let i = 0; i < text.length; i++) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    },
  };
})();
