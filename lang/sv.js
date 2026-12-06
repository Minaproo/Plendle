/*
 * Swedish (svenska) texts for the shared parts of the site.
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

App.lang.sv = {
  // The name of this language, shown on its button in Settings.
  _name: "Svenska",

  // --- Main menu ---
  menuTitle: "Blandat för transportnördar",

  // --- Navigation buttons (read aloud by screen readers) ---
  menu: "Meny",
  back: "Tillbaka",
  settingsButton: "Inställningar",

  // --- Game screen ---
  modeLabel: "Spelläge",
  endless: "Oändligt",
  daily: "Dagens utmaning",
  categoryLabel: "Kategori",
  allCategories: "Alla kategorier",
  giveUp: "Ge upp",
  hint: "Tips",
  next: "Nästa ▶",
  info: "Info",
  tries: "{0} försök.",
  tooShort: "För få tecken",
  answerWas: "Svaret var {0}",
  noHint: "Inget tips tillgängligt",
  hintMessage: "Tips: tecken {0} är {1}",
  statsLine: "Spelat {0} · Vunnit {1} · Svit {2}",

  // --- Info card shown after a round. column_xxx is the label for a column named xxx in a game's word table. ---
  name: "Namn",
  category: "Kategori",
  column_icao: "ICAO",
  column_iata: "IATA",
  column_country: "Land",
  close: "Stäng",

  // --- Settings screen ---
  settingsTitle: "INSTÄLLNINGAR",
  backgroundColour: "Bakgrundsfärg",
  language: "Språk",
  options: "Alternativ",
  sound: "Ljud",
  colourBlind: "Färgblindläge",
  on: "På",
  off: "Av",
  achievements: "Prestationer",

  // --- Colour theme names (one per theme in js/settings.js) ---
  theme_light: "Ljus",
  theme_blue: "Blå",
  theme_black: "Svart",
  theme_green: "Grön",
  theme_purple: "Lila",
  theme_red: "Röd",
  theme_yellow: "Gul",
  theme_orange: "Orange",
  theme_pink: "Rosa",
  theme_teal: "Turkos",
  theme_brown: "Brun",
  theme_gray: "Grå",
  theme_sepia: "Sepia",

  // --- Achievements: ach_<id> is the name, ach_<id>_desc tells how to earn it (see js/extras.js) ---
  ach_first_win: "Första flygningen",
  ach_first_win_desc: "Vinn ett spel",
  ach_one_shot: "Hole in one",
  ach_one_shot_desc: "Vinn på första gissningen",
  ach_last_gasp: "Nära ögat",
  ach_last_gasp_desc: "Vinn på sista gissningen",
  ach_wins10: "Stamkund",
  ach_wins10_desc: "Vinn 10 spel",
  ach_streak5: "På gång",
  ach_streak5_desc: "Vinn 5 i rad i ett spel",
  ach_all_modes: "Fullt hangar",
  ach_all_modes_desc: "Vinn varje spel minst en gång",
  ach_daily_win: "Dagens vinnare",
  ach_daily_win_desc: "Vinn en daglig utmaning",
  ach_daily3: "Stammis",
  ach_daily3_desc: "Vinn dagliga utmaningar 3 dagar i rad",
  ach_hint_win: "Lite hjälp",
  ach_hint_win_desc: "Vinn efter ett tips",
  ach_polyglot: "Polyglott",
  ach_polyglot_desc: "Använd alla fyra språk",

  // --- Footer ---
  credits: "Av Aarni Lehmusvaara",
};
