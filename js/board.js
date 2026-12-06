/*
 * board.js: what the player sees while playing.
 *
 * What is in here:
 *   1. The letter grid
 *   2. The on-screen keyboard
 *   3. Messages: the line above the grid and the short pop-up (toast)
 *   4. The buttons next to the grid
 *   5. The info card shown at the end of a round
 *
 * The grid's size on screen is set in style.css, not here.
 *
 * This file only draws things. It does not decide anything: the rules are
 * in engine.js, and main.js tells this file what to draw and when.
 */

(function () {
  "use strict";

  // Short helper: find an element in index.html by its id.
  function byId(id) {
    return document.getElementById(id);
  }

  // The tiles of the grid: tiles[row][column] is one tile element.
  let tiles = [];

  // How long one tile takes to flip, in milliseconds.
  const FLIP_TIME = 300;

  // The keyboard layouts. Each string is one row of keys.
  // ⏎ is the Enter key and ⌫ is the Backspace key.
  const KEYBOARDS = {
    letters: ["QWERTYUIOP", "ASDFGHJKL", "⏎ZXCVBNM⌫"],
    "letters+digits": ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "⏎ZXCVBNM⌫"],
    digits: ["123", "456", "789", "⏎0⌫"],
  };

  App.board = {
    // -----------------------------------------------------------------------
    // 1. The letter grid
    // -----------------------------------------------------------------------

    // Creates an empty grid and keyboard for a game. onKey is the function
    // to call when an on-screen key is pressed.
    build: function (game, onKey) {
      const grid = byId("grid");
      grid.textContent = ""; // remove the old grid
      // style.css uses this to size the tiles so the grid fits the screen.
      grid.dataset.length = game.length;
      tiles = [];

      for (let r = 0; r < game.maxGuesses; r++) {
        const row = document.createElement("div");
        row.className = "grid-row";
        const rowTiles = [];
        for (let c = 0; c < game.length; c++) {
          const tile = document.createElement("div");
          tile.className = "tile";
          row.appendChild(tile);
          rowTiles.push(tile);
        }
        grid.appendChild(row);
        tiles.push(rowTiles);
      }

      // Games with long words put the side buttons below the grid.
      byId("board-area").classList.toggle("wide", game.length > 4);

      App.board.buildKeyboard(game, onKey);
    },

    // Shows the letters typed so far in a row (before Enter is pressed).
    showTyped: function (rowIndex, text) {
      tiles[rowIndex].forEach(function (tile, i) {
        tile.textContent = text[i] || "";
        tile.classList.toggle("filled", Boolean(text[i]));
      });
    },

    // Reveals a guess one tile at a time with a flip animation, then calls
    // onDone. result is the list of colours from App.engine.scoreGuess.
    revealGuess: function (rowIndex, guess, result, onDone) {
      tiles[rowIndex].slice(0, guess.length).forEach(function (tile, i) {
        // Start flipping tile i a little after the previous one.
        setTimeout(function () {
          tile.classList.add("flip");
          App.playSound(result[i]);
        }, i * FLIP_TIME);
        // Halfway through the flip, change the colour.
        setTimeout(function () {
          tile.classList.remove("filled");
          tile.classList.add(result[i]);
        }, i * FLIP_TIME + FLIP_TIME);
      });
      // Wait until the last tile has finished.
      setTimeout(onDone, guess.length * FLIP_TIME + 350);
    },

    // Shows a guess immediately, without animation (used when a daily
    // challenge is continued later the same day).
    showGuess: function (rowIndex, guess, result) {
      tiles[rowIndex].slice(0, guess.length).forEach(function (tile, i) {
        tile.textContent = guess[i];
        tile.className = "tile " + result[i];
      });
    },

    // Shows a hint row: one green letter, the other tiles grey.
    showHint: function (rowIndex, position, letter, answerLength) {
      tiles[rowIndex].forEach(function (tile, i) {
        tile.textContent = "";
        tile.className = i < answerLength ? "tile absent" : "tile";
      });
      tiles[rowIndex][position].textContent = letter;
      tiles[rowIndex][position].className = "tile correct";
    },

    // Shows the answer in grey in a row (used when the player gives up).
    showAnswer: function (rowIndex, answer) {
      tiles[rowIndex].forEach(function (tile, i) {
        tile.textContent = answer[i] || "";
        tile.className = i < answer.length ? "tile absent" : "tile";
      });
    },

    // -----------------------------------------------------------------------
    // 2. The on-screen keyboard
    // -----------------------------------------------------------------------

    // Creates the keys for a game's keyboard layout.
    buildKeyboard: function (game, onKey) {
      const keyboard = byId("keyboard");
      keyboard.textContent = "";
      const layout = KEYBOARDS[game.keyboard] || KEYBOARDS["letters+digits"];

      layout.forEach(function (rowText) {
        const row = document.createElement("div");
        row.className = "key-row";
        // [...rowText] splits the text into single characters.
        [...rowText].forEach(function (key) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = key === "⏎" || key === "⌫" ? "key wide-key" : "key";
          button.textContent = key;
          button.dataset.key = key;
          button.addEventListener("click", function () {
            onKey(key);
            // Remove focus, so that pressing Enter on a real keyboard
            // does not "click" this key again.
            button.blur();
          });
          row.appendChild(button);
        });
        keyboard.appendChild(row);
      });
    },

    // Colours the keys. colours is an object like { A: "correct" } from
    // App.engine.keyColours.
    colourKeys: function (colours) {
      document.querySelectorAll("#keyboard .key").forEach(function (button) {
        const colour = colours[button.dataset.key];
        button.classList.remove("correct", "present", "absent");
        if (colour) {
          button.classList.add(colour);
        }
      });
    },

    // -----------------------------------------------------------------------
    // 3. Messages
    // -----------------------------------------------------------------------

    // Shows a message in the line above the grid.
    say: function (text) {
      byId("message").textContent = text;
    },

    // Shows a short pop-up message that disappears by itself.
    toast: function (text) {
      const toast = byId("toast");
      toast.textContent = text;
      toast.classList.add("show");
      clearTimeout(App.board.toastTimer);
      App.board.toastTimer = setTimeout(function () {
        toast.classList.remove("show");
      }, 1800);
    },

    // -----------------------------------------------------------------------
    // 4. The buttons next to the grid
    // -----------------------------------------------------------------------

    // While playing: show "Give up" and "Hint". After the round: show
    // "Next" and "Info", and move the focus to "Next".
    setFinished: function (finished) {
      byId("give-up-button").hidden = finished;
      byId("hint-button").hidden = finished;
      byId("next-button").hidden = !finished;
      byId("info-button").hidden = !finished;
      if (finished) {
        byId("next-button").focus({ preventScroll: true });
      }
    },

    // -----------------------------------------------------------------------
    // 5. The info card
    // -----------------------------------------------------------------------

    // Shows the info card. card is an object:
    //   {
    //     title:     big text at the top,
    //     rows:      list of [label, value] pairs,
    //     closeText: text of the close button
    //   }
    showCard: function (card) {
      const content = byId("card-content");
      content.textContent = "";

      const title = document.createElement("h2");
      title.textContent = card.title;
      content.appendChild(title);

      card.rows.forEach(function (pair) {
        const row = document.createElement("div");
        row.className = "card-row";
        const label = document.createElement("span");
        label.textContent = pair[0];
        const value = document.createElement("b");
        value.textContent = pair[1];
        row.append(label, value);
        content.appendChild(row);
      });

      const close = document.createElement("button");
      close.type = "button";
      close.className = "card-close";
      close.textContent = card.closeText;
      close.addEventListener("click", App.board.hideCard);
      content.appendChild(close);

      byId("card").hidden = false;
    },

    hideCard: function () {
      byId("card").hidden = true;
    },
  };
})();
