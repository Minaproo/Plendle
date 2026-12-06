/*
 * _template.js: a starting point for a new game.
 *
 * How to use it:
 *   1. Copy this file and give the copy a new name, e.g. busdle.js.
 *      (This template is not in games/list.js, so it never appears in the menu.)
 *   2. Change the settings below. Every setting is explained next to it.
 *   3. Add the new file name to games/list.js.
 *   4. Open index.html in the browser and try the game.
 *
 * If something is wrong, a red bar at the top of the page tells you what.
 *
 * Tips:
 *   - Texts are in "double quotes" and each setting ends with a comma.
 *   - The word list is between two backticks ` ... ` (on Mac keyboards the
 *     backtick is next to the Backspace key, often with Shift).
 *   - Look at the other files in this folder for complete examples.
 */

App.registerGame({
  // A short unique name for the game, using lowercase letters only.
  // Statistics are saved under this id, so do not change it once people
  // have played the game.
  id: "busdle",

  // How many letters fit in one row (the longest possible answer).
  length: 4,

  // The shortest guess that is accepted. Usually the same as length.
  // Make it smaller if the answers have different lengths.
  minLength: 4,

  // How many rows (guesses) the player gets.
  maxGuesses: 6,

  // Which on-screen keyboard to show:
  //   "letters"         A-Z only
  //   "digits"          0-9 only
  //   "letters+digits"  a row of digits above the letters
  keyboard: "letters+digits",

  // The game's texts in each language. English (en) is required; any
  // language that is missing, or any text that is missing, is shown in
  // English instead. The language codes are the same as the file names in
  // the lang/ folder: en, fi, de, sv.
  text: {
    en: {
      name: "Busdle", // the game's name in the main menu
      description: "Guess the bus model code", // the line under the name in the menu
      title: "BUSDLE", // the heading above the board
      subtitle: "Guess the 4-character bus model code.", // under the heading; "6 tries." is added automatically
      invalid: "Not a known bus", // shown when the guess is not in the word list
    },
    fi: {
      name: "Busdle",
      description: "Arvaa bussimallin koodi",
      title: "BUSDLE",
      subtitle: "Arvaa bussimallin nelimerkkinen koodi.",
      invalid: "Tuntematon bussi",
    },
  },

  // Categories the player can choose from (optional). The id on the left
  // is used in the category column of the word list. Next to it is the
  // category's name in each language. Remove this whole setting if the
  // game has no categories.
  categories: {
    city: { en: "City buses", fi: "Kaupunkibussit" },
    coach: { en: "Coaches", fi: "Kaukoliikenne" },
  },

  // Extra information added to every word (optional). It is shown on the
  // info card at the end of a round. A country code (FI, DE, GB ...) is
  // shown as the country's name in the player's language.
  everyWord: { country: "FI" },

  // The word list. Each line is one word, and the columns are separated
  // by the | character. The first line gives the names of the columns.
  // Spaces around | are ignored, so the columns do not need to line up.
  // Lines starting with # are notes and are ignored.
  //
  // Columns:
  //   code     (required) what the player has to guess. Capital letters
  //            A-Z and digits 0-9 only, between minLength and length long.
  //   name     the name shown at the end of the round and on the info card.
  //   category one of the category ids above. A word can belong to several
  //            categories: separate them with spaces, e.g. "city coach".
  //   answer   yes = can be chosen as the answer, no = accepted as a guess
  //            only (useful for rare words). If you leave out the whole
  //            column, every word can be the answer.
  //
  // You can also add columns of your own, e.g. "maker". They are shown on
  // the info card. For a nice label, add a text column_maker to the files
  // in lang/; otherwise the column name itself is used as the label.
  words: App.table(`
    code | name                | category | answer
    # Example rows. Replace them with your own words.
    CITA | Example City Bus A  | city     | yes
    CITB | Example City Bus B  | city     | yes
    COA1 | Example Coach 1     | coach    | yes
    OLD1 | Example Old Bus     | city     | no
  `),

  // More codes that are accepted as guesses but are never the answer
  // (optional). Separate them with spaces or line breaks.
  extraGuesses: `
    OLD2 OLD3
  `,
});
