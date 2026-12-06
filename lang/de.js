/*
 * German (Deutsch) texts for the shared parts of the site.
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

App.lang.de = {
  // The name of this language, shown on its button in Settings.
  _name: "Deutsch",

  // --- Main menu ---
  menuTitle: "Allerlei für Verkehrsnerds",

  // --- Navigation buttons (read aloud by screen readers) ---
  menu: "Menü",
  back: "Zurück",
  settingsButton: "Einstellungen",

  // --- Game screen ---
  modeLabel: "Spielmodus",
  endless: "Endlos",
  daily: "Tagesaufgabe",
  categoryLabel: "Kategorie",
  allCategories: "Alle Kategorien",
  giveUp: "Aufgeben",
  hint: "Tipp",
  next: "Weiter ▶",
  info: "Info",
  tries: "{0} Versuche.",
  tooShort: "Zu wenige Zeichen",
  answerWas: "Die Antwort war {0}",
  noHint: "Kein Tipp verfügbar",
  hintMessage: "Tipp: Zeichen {0} ist {1}",
  statsLine: "Gespielt {0} · Gewonnen {1} · Serie {2}",

  // --- Info card shown after a round. column_xxx is the label for a column named xxx in a game's word table. ---
  name: "Name",
  category: "Kategorie",
  column_icao: "ICAO",
  column_iata: "IATA",
  column_country: "Land",
  close: "Schließen",

  // --- Settings screen ---
  settingsTitle: "EINSTELLUNGEN",
  backgroundColour: "Hintergrundfarbe",
  language: "Sprache",
  options: "Optionen",
  sound: "Ton",
  colourBlind: "Farbenblind-Modus",
  on: "An",
  off: "Aus",
  achievements: "Erfolge",

  // --- Colour theme names (one per theme in js/settings.js) ---
  theme_light: "Hell",
  theme_blue: "Blau",
  theme_black: "Schwarz",
  theme_green: "Grün",
  theme_purple: "Lila",
  theme_red: "Rot",
  theme_yellow: "Gelb",
  theme_orange: "Orange",
  theme_pink: "Rosa",
  theme_teal: "Türkis",
  theme_brown: "Braun",
  theme_gray: "Grau",
  theme_sepia: "Sepia",

  // --- Achievements: ach_<id> is the name, ach_<id>_desc tells how to earn it (see js/extras.js) ---
  ach_first_win: "Erstflug",
  ach_first_win_desc: "Gewinne ein beliebiges Spiel",
  ach_one_shot: "Volltreffer",
  ach_one_shot_desc: "Gewinne mit dem ersten Versuch",
  ach_last_gasp: "Knapp geschafft",
  ach_last_gasp_desc: "Gewinne mit dem letzten Versuch",
  ach_wins10: "Vielflieger",
  ach_wins10_desc: "Gewinne 10 Spiele",
  ach_streak5: "In Fahrt",
  ach_streak5_desc: "Gewinne 5 Mal in Folge in einem Spiel",
  ach_all_modes: "Volles Hangar",
  ach_all_modes_desc: "Gewinne jedes Spiel mindestens einmal",
  ach_daily_win: "Tagessieger",
  ach_daily_win_desc: "Gewinne eine Tagesaufgabe",
  ach_daily3: "Stammgast",
  ach_daily3_desc: "Gewinne 3 Tage in Folge die Tagesaufgabe",
  ach_hint_win: "Kleine Hilfe",
  ach_hint_win_desc: "Gewinne nach einem Tipp",
  ach_polyglot: "Polyglott",
  ach_polyglot_desc: "Nutze alle vier Sprachen",

  // --- Footer ---
  credits: "Von Aarni Lehmusvaara",
};
