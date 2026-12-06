/*
 * list.js: the games shown in the main menu.
 *
 * Every file in this list is loaded when the page opens, and each file adds
 * its game(s) to the menu. The menu shows the games in this order.
 *
 * To add a game:
 *   1. Copy _template.js to a new file in this folder, e.g. busdle.js.
 *   2. Fill it in (the template explains every setting).
 *   3. Add the file name to the list below.
 *
 * To hide a game without deleting it, remove its line or put // in front
 * of it, like this:   // "busdle.js",
 */

App.gameFiles = [
  "plendle.js",
  "airport-icao.js",
  "airport-iata.js",
  "traindle-de.js",
  "traindle-uk.js",
  "manufacturerdle.js",
];
