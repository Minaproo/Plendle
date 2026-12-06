/*
 * English texts for the shared parts of the site.
 *
 * How this file works:
 * - Each line is  key: "text",  where the key is the name the code uses
 *   and the text is what the player sees. Only change the text part.
 * - {0}, {1} and {2} are placeholders that the code fills in with numbers
 *   or letters. Keep them in the text.
 * - If a key is missing here, the English text from lang/en.js is used.
 * - Texts that belong to one game (its name, description, categories)
 *   are in that game's own file in the games/ folder, not here.
 *
 * To add a new language: copy this file (e.g. to lang/es.js), change the
 * language code on the App.lang line and translate the texts. Then add a
 * <script> line for it in index.html next to the other language files.
 */

App.lang.en = {
  // The name of this language, shown on its button in Settings.
  _name: "English",

  // --- Main menu ---
  menuTitle: "Random stuff for transportation nerdos",

  // --- Navigation buttons (read aloud by screen readers) ---
  menu: "Menu",
  back: "Back",
  settingsButton: "Settings",

  // --- Game screen ---
  modeLabel: "Game mode",
  endless: "Endless",
  daily: "Daily challenge",
  categoryLabel: "Category",
  allCategories: "All categories",
  giveUp: "Give up",
  hint: "Hint",
  next: "Next ▶",
  info: "Info",
  tries: "{0} tries.",
  tooShort: "Not enough characters",
  answerWas: "The answer was {0}",
  noHint: "No hint available",
  hintMessage: "Hint: character {0} is {1}",
  statsLine: "Played {0} · Won {1} · Streak {2}",

  // --- Info card shown after a round. column_xxx is the label for a column named xxx in a game's word table. ---
  name: "Name",
  category: "Category",
  column_icao: "ICAO",
  column_iata: "IATA",
  column_country: "Country",
  close: "Close",

  // --- Settings screen ---
  settingsTitle: "SETTINGS",
  backgroundColour: "Background colour",
  language: "Language",
  options: "Options",
  sound: "Sound",
  colourBlind: "Colour-blind mode",
  on: "On",
  off: "Off",
  achievements: "Achievements",

  // --- Colour theme names (one per theme in js/settings.js) ---
  theme_light: "Light",
  theme_blue: "Blue",
  theme_black: "Black",
  theme_green: "Green",
  theme_purple: "Purple",
  theme_red: "Red",
  theme_yellow: "Yellow",
  theme_orange: "Orange",
  theme_pink: "Pink",
  theme_teal: "Teal",
  theme_brown: "Brown",
  theme_gray: "Gray",
  theme_sepia: "Sepia",

  // --- Achievements: ach_<id> is the name, ach_<id>_desc tells how to earn it (see js/extras.js) ---
  ach_first_win: "First flight",
  ach_first_win_desc: "Win any game",
  ach_one_shot: "Hole in one",
  ach_one_shot_desc: "Win on the first guess",
  ach_last_gasp: "Close call",
  ach_last_gasp_desc: "Win on your last guess",
  ach_wins10: "Frequent flyer",
  ach_wins10_desc: "Win 10 games",
  ach_streak5: "On a roll",
  ach_streak5_desc: "Win 5 in a row in one game",
  ach_all_modes: "Full hangar",
  ach_all_modes_desc: "Win every game at least once",
  ach_daily_win: "Daily driver",
  ach_daily_win_desc: "Win a daily challenge",
  ach_daily3: "Regular",
  ach_daily3_desc: "Win the daily challenge 3 days in a row",
  ach_hint_win: "A little help",
  ach_hint_win_desc: "Win after using a hint",
  ach_polyglot: "Polyglot",
  ach_polyglot_desc: "Use all four languages",

  // --- Footer ---
  credits: "Made by Aarni Lehmusvaara",
};
