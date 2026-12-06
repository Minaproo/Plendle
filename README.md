# Plendle

Small guessing games for transportation nerds: aircraft type codes, airport
codes, train classes and vehicle manufacturers. Guess the code letter by letter,
like a crossword: green means the right letter in the right place, yellow the
right letter in the wrong place.

The site is plain HTML, CSS and JavaScript. You do not need to install or run
any tools: open `index.html` in a browser and it works.

## Contents

- [Trying the site on your own computer](#trying-the-site-on-your-own-computer)
- [How the files are organised](#how-the-files-are-organised)
- [Editing a word list](#editing-a-word-list)
- [Adding a new game](#adding-a-new-game)
- [Changing texts and translations](#changing-texts-and-translations)
- [When something goes wrong](#when-something-goes-wrong)
- [Publishing on GitHub Pages](#publishing-on-github-pages)
- [Checking the HTML (W3C validator)](#checking-the-html-w3c-validator)

## Trying the site on your own computer

1. Double-click `index.html`. It opens in your web browser.
2. After changing a file, save it and reload the page in the browser
   (Cmd+R on a Mac, Ctrl+R on Windows).

Statistics and settings are saved in the browser, so they stay after a reload.

## How the files are organised

```
index.html            The page skeleton. Loads all the other files.
css/style.css         The look of the site (colours, sizes, layout).
js/engine.js          The game rules shared by every game: scoring guesses,
                      hints, picking answers, the daily challenge answer.
                      Also checks game files and shows the red error bar.
js/board.js           Draws what you see while playing: grid, keyboard,
                      messages and the info card.
js/settings.js        Languages, choosing a colour theme, sound and
                      colour-blind mode. (The theme colours are in style.css.)
js/extras.js          Saving, statistics, the daily challenge and achievements.
js/main.js            Starts everything and connects the parts above.
lang/en.js ...        Texts of the shared user interface, one file per language.
games/list.js         The list of games shown in the menu.
games/_template.js    A commented starting point for a new game.
games/*.js            One file per game.
```

Every game uses the same rules from `js/engine.js`. A game file only
describes the game: its size, texts, categories and word list.

The code is commented for beginners. If you wonder what a part does, read the
comments at the top of the file first.

## Editing a word list

Open the game's file in `games/` and find the `words` table. It looks like this:

```
words: App.table(`
  code | name                | category
  A320 | Airbus A320         | airliner
  B738 | Boeing 737-800      | airliner
`),
```

- Each line is one word. Columns are separated by `|`.
- The first line names the columns. Do not change it.
- Spaces around `|` do not matter, so you do not have to keep the columns lined up.
- Lines that start with `#` are notes and are ignored.
- To add a word, add a line. To remove one, delete its line.

The columns are explained in a comment just above each table. In short:

| Column     | Meaning                                                                   |
| ---------- | ------------------------------------------------------------------------- |
| `code`     | What the player guesses. Capital letters A-Z and digits only.             |
| `name`     | Shown at the end of the round and on the info card.                       |
| `category` | One of the game's category ids. Several are separated by spaces.          |
| `answer`   | `yes` = can be the answer, `no` = accepted as a guess only. Optional.     |
| other      | Any other column (e.g. `country`) is shown on the info card.              |

Some games also have `extraGuesses`: codes that are accepted as guesses but are
never the answer. Separate them with spaces.

## Adding a new game

1. Copy `games/_template.js` and give the copy a new name, e.g. `games/busdle.js`.
2. Open the copy and fill it in. Every setting is explained in the file.
   Remember to give the game its own `id`.
3. Open `games/list.js` and add the file name to the list:
   ```
   App.gameFiles = [
     "plendle.js",
     ...
     "busdle.js",
   ];
   ```
   The menu shows the games in the order of this list.
4. Reload `index.html` in the browser. The game is in the menu.

To hide a game without deleting it, put `//` in front of its line in
`games/list.js`.

## Changing texts and translations

- **Texts of one game** (its name, description, title and categories) are in
  that game's file in `games/`. Each language has its own block: `en`, `fi`,
  `de`, `sv`. English is required; anything missing in another language is
  shown in English.
- **Shared texts** (buttons, messages, settings, achievements) are in
  `lang/en.js`, `lang/fi.js` and so on. Only change the text inside the quotes,
  never the name before the colon. Keep placeholders such as `{0}` in the text.
- **Adding a language:** copy `lang/en.js` to e.g. `lang/es.js`, change `en` to
  `es` on the `App.lang.en = {` line, translate the texts, and add
  `<script src="lang/es.js"></script>` to `index.html` next to the other
  language files. Then add `es: { ... }` texts to the game files.

## When something goes wrong

- **A red bar at the top of the page** explains what is wrong, for example a
  word that is too long, or a line in a word table with the wrong number of `|`
  characters. Fix the file it mentions and reload the page. The other games
  keep working in the meantime.
- **The page looks broken or a game is missing,** but there is no clear message:
  open the browser console. In Chrome and Safari press Cmd+Option+I (in Safari,
  first switch on *Settings → Advanced → Show features for web developers*), in
  Firefox Cmd+Option+K. The console shows the error and the line number.
- The most common mistakes are a missing comma at the end of a setting, a
  missing quote `"` or a missing backtick `` ` `` at the end of a word table.

## Publishing on GitHub Pages

The site is published with GitHub Pages, which is free. You only need a GitHub
account and Visual Studio Code (VS Code). No command line is needed.

### The first time

1. Open the project folder in VS Code (*File → Open Folder…*).
2. Click the **Source Control** icon in the left sidebar (the branching icon).
3. Click **Publish to GitHub**. If asked, sign in to GitHub and allow VS Code to
   use your account.
4. Choose **Publish to GitHub public repository** and give the repository a
   name, e.g. `plendle`. VS Code creates the repository and uploads the files.
   (GitHub Pages on a free account needs a public repository.)
5. Go to the repository on [github.com](https://github.com), open
   **Settings → Pages**, and under *Build and deployment* choose
   *Source: Deploy from a branch*, *Branch: main*, folder */ (root)*. Click **Save**.
6. After a minute or two the site is online at
   `https://<your-github-username>.github.io/<repository-name>/`.
   The address is also shown on the same Settings → Pages screen.

### After making changes

1. Test the change by opening `index.html` in the browser.
2. In VS Code, open **Source Control**. It lists the files you changed; click a
   file to see exactly what changed.
3. Write a short description in the message box, e.g. `Add 20 airports`.
4. Click **Commit**, then **Sync Changes**.
5. The website updates within a minute or two.

Every commit is a saved version. If something goes wrong, earlier versions can
be found on github.com under the repository's *Commits*.

The file `.nojekyll` tells GitHub Pages to publish the files exactly as they
are. Keep it.

## Checking the HTML (W3C validator)

The HTML and CSS follow the W3C standards. To check them after a change:

- **HTML:** go to [validator.w3.org](https://validator.w3.org/), choose
  *Validate by URI* and enter the address of your published site, or choose
  *Validate by File Upload* and pick `index.html`.
- **CSS:** go to [jigsaw.w3.org/css-validator](https://jigsaw.w3.org/css-validator/)
  and upload `css/style.css`.

JavaScript is not covered by the W3C validators. Use VS Code's built-in
formatting to keep it tidy: right-click in a file and choose *Format Document*
(Shift+Option+F).
