/*
 * Finnish (suomi) texts for the shared parts of the site.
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

App.lang.fi = {
  // The name of this language, shown on its button in Settings.
  _name: "Suomi",

  // --- Main menu ---
  menuTitle: "Satunnaista kamaa liikennenörteille",

  // --- Navigation buttons (read aloud by screen readers) ---
  menu: "Valikko",
  back: "Takaisin",
  settingsButton: "Asetukset",

  // --- Game screen ---
  modeLabel: "Pelitila",
  endless: "Loputon",
  daily: "Päivän haaste",
  categoryLabel: "Kategoria",
  allCategories: "Kaikki kategoriat",
  giveUp: "Luovuta",
  hint: "Vihje",
  next: "Seuraava ▶",
  info: "Tiedot",
  tries: "{0} yritystä.",
  tooShort: "Liian vähän merkkejä",
  answerWas: "Vastaus oli {0}",
  noHint: "Vihjettä ei saatavilla",
  hintMessage: "Vihje: merkki {0} on {1}",
  statsLine: "Pelattu {0} · Voitettu {1} · Putki {2}",

  // --- Info card shown after a round. column_xxx is the label for a column named xxx in a game's word table. ---
  name: "Nimi",
  category: "Kategoria",
  column_icao: "ICAO",
  column_iata: "IATA",
  column_country: "Maa",
  close: "Sulje",

  // --- Settings screen ---
  settingsTitle: "ASETUKSET",
  backgroundColour: "Taustaväri",
  language: "Kieli",
  options: "Valinnat",
  sound: "Ääni",
  colourBlind: "Värisokeustila",
  on: "Päällä",
  off: "Pois",
  achievements: "Saavutukset",

  // --- Colour theme names (one per theme in js/settings.js) ---
  theme_light: "Vaalea",
  theme_blue: "Sininen",
  theme_black: "Musta",
  theme_green: "Vihreä",
  theme_purple: "Violetti",
  theme_red: "Punainen",
  theme_yellow: "Keltainen",
  theme_orange: "Oranssi",
  theme_pink: "Vaaleanpunainen",
  theme_teal: "Turkoosi",
  theme_brown: "Ruskea",
  theme_gray: "Harmaa",
  theme_sepia: "Seepia",

  // --- Achievements: ach_<id> is the name, ach_<id>_desc tells how to earn it (see js/extras.js) ---
  ach_first_win: "Ensilento",
  ach_first_win_desc: "Voita mikä tahansa peli",
  ach_one_shot: "Yhdellä iskulla",
  ach_one_shot_desc: "Voita ensimmäisellä arvauksella",
  ach_last_gasp: "Täpärästi",
  ach_last_gasp_desc: "Voita viimeisellä arvauksella",
  ach_wins10: "Vakiolentäjä",
  ach_wins10_desc: "Voita 10 peliä",
  ach_streak5: "Putkessa",
  ach_streak5_desc: "Voita 5 peliä peräkkäin yhdessä pelissä",
  ach_all_modes: "Täysi hangaari",
  ach_all_modes_desc: "Voita jokainen peli vähintään kerran",
  ach_daily_win: "Päivän voittaja",
  ach_daily_win_desc: "Voita päivän haaste",
  ach_daily3: "Vakipelaaja",
  ach_daily3_desc: "Voita päivän haaste kolmena päivänä peräkkäin",
  ach_hint_win: "Pieni apu",
  ach_hint_win_desc: "Voita vihjeen käytön jälkeen",
  ach_polyglot: "Monikielinen",
  ach_polyglot_desc: "Käytä kaikkia neljää kieltä",

  // --- Footer ---
  credits: "Tekijä: Aarni Lehmusvaara",
};
