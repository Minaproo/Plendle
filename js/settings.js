/*
 * settings.js: everything the player can change in Settings.
 *
 * What is in here:
 *   1. Texts and translations (App.t and friends)
 *   2. Colour themes
 *   3. Sound effects
 *   4. The settings screen: theme, language and on/off buttons
 *
 * The player's choices are stored in App.player.options (see extras.js).
 */

(function () {
  "use strict";

  // -------------------------------------------------------------------------
  // 1. Texts and translations
  // -------------------------------------------------------------------------

  // The language currently in use, e.g. "en" or "fi".
  App.language = "en";

  // Returns the text for a key in the current language, e.g.
  // App.t("giveUp") gives "Luovuta" in Finnish. If the text contains
  // {0}, {1} ..., they are replaced with the extra values given:
  // App.t("statsLine", 5, 3, 1) gives "Played 5 · Won 3 · Streak 1".
  // If a text is missing, the English text is used, and if that is missing
  // too, the key itself is returned (so you can see what is missing).
  App.t = function (key, ...values) {
    const texts = App.lang[App.language] || {};
    let text = key;
    if (key in texts) {
      text = texts[key];
    } else if (key in App.lang.en) {
      text = App.lang.en[key];
    }
    values.forEach(function (value, index) {
      text = text.replace("{" + index + "}", value);
    });
    return text;
  };

  // Returns one of a game's own texts (name, description, title, subtitle
  // or invalid) in the current language, falling back to English.
  App.gameText = function (game, field) {
    const texts = game.text[App.language];
    if (texts && texts[field]) {
      return texts[field];
    }
    return game.text.en[field] || "";
  };

  // Returns the name of a game's category in the current language.
  App.categoryName = function (game, categoryId) {
    const names = game.categories[categoryId] || {};
    return names[App.language] || names.en || categoryId;
  };

  // Updates every element in index.html that has a data-i18n or
  // data-i18n-label attribute with the text in the current language.
  function translatePage() {
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      element.textContent = App.t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-label]").forEach(function (element) {
      const text = App.t(element.dataset.i18nLabel);
      element.setAttribute("aria-label", text);
      element.title = text;
    });
  }

  // Switches the whole site to another language.
  function setLanguage(code) {
    App.language = code;
    App.player.options.language = code;

    // Tell browsers and screen readers which language the page is in.
    document.documentElement.lang = code;

    translatePage();
    renderThemeButtons();
    renderLanguageButtons();
    renderOptionButtons();
    App.achievements.render();

    // Let main.js update the menu and the game screen.
    if (App.refreshTexts) {
      App.refreshTexts();
    }

    // Remember which languages have been used, for the "Polyglot"
    // achievement (use every language at least once).
    const used = App.player.languagesUsed;
    if (!used.includes(code)) {
      used.push(code);
    }
    App.savePlayer();
    if (used.length >= Object.keys(App.lang).length) {
      App.achievements.unlock("polyglot");
    }
  }

  // -------------------------------------------------------------------------
  // 2. Colour themes
  // -------------------------------------------------------------------------

  // The themes, in the order their buttons are shown in Settings.
  // The colours themselves are in style.css (search for data-theme).
  // To add a theme: add its name here, its colours to style.css and a text
  // "theme_<name>" to each file in lang/.
  const THEMES = ["light", "blue", "black", "green", "purple", "red", "yellow",
    "orange", "pink", "teal", "brown", "gray", "sepia"];

  // The theme used when the player has not chosen one.
  const DEFAULT_THEME = "blue";

  // Applies a theme. style.css picks the colours that match the
  // data-theme attribute of the <html> element.
  function setTheme(name) {
    document.documentElement.dataset.theme = name;

    App.player.options.theme = name;
    App.savePlayer();
    renderThemeButtons();
  }

  // Colour-blind mode: style.css swaps the colours when the <html> element
  // has the colour-blind class.
  function applyColourBlindMode() {
    document.documentElement.classList.toggle("colour-blind", Boolean(App.player.options.colourBlind));
  }

  // -------------------------------------------------------------------------
  // 3. Sound effects
  // -------------------------------------------------------------------------

  // Each sound is a list of short beeps. A beep is
  //   [pitch in Hz, length in seconds, wave shape, volume, delay in seconds]
  // The last three are optional (defaults: "sine", 0.05, 0).
  const SOUNDS = {
    tap: [[700, 0.04]],
    correct: [[880, 0.12]],
    present: [[620, 0.12]],
    absent: [[300, 0.1]],
    bad: [[180, 0.18, "square", 0.03]],
    win: [[523, 0.15], [659, 0.15, "sine", 0.05, 0.15], [784, 0.15, "sine", 0.05, 0.3], [1047, 0.3, "sine", 0.05, 0.45]],
    lose: [[330, 0.2], [262, 0.2, "sine", 0.05, 0.2], [196, 0.35, "sine", 0.05, 0.4]],
    achievement: [[988, 0.12], [1319, 0.25, "sine", 0.05, 0.12]],
  };

  // The browser's sound system. Created the first time a sound plays,
  // because browsers only allow sound after the player has clicked something.
  let audio = null;

  // Plays one beep.
  function beep(pitch, length, shape, volume, delay) {
    if (!audio) {
      audio = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audio.state === "suspended") {
      audio.resume();
    }
    const startTime = audio.currentTime + delay;
    const oscillator = audio.createOscillator(); // makes the tone
    const gain = audio.createGain(); // controls the volume
    oscillator.type = shape;
    oscillator.frequency.value = pitch;
    // Start at the given volume and fade out quickly.
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + length);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + length);
  }

  // Plays a sound from the SOUNDS list, if sound is switched on.
  App.playSound = function (name) {
    if (!App.player.options.sound || !SOUNDS[name]) {
      return;
    }
    try {
      SOUNDS[name].forEach(function (note) {
        beep(note[0], note[1], note[2] || "sine", note[3] || 0.05, note[4] || 0);
      });
    } catch (error) {
      // Some browsers block sound; the game works fine without it.
    }
  };

  // -------------------------------------------------------------------------
  // 4. The settings screen
  // -------------------------------------------------------------------------

  // Creates one button for each theme.
  function renderThemeButtons() {
    const box = document.getElementById("theme-buttons");
    box.textContent = ""; // remove the old buttons
    THEMES.forEach(function (name) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = App.t("theme_" + name);
      // style.css colours the button with the theme's colour.
      button.dataset.theme = name;
      if (name === App.player.options.theme) {
        button.classList.add("selected");
      }
      button.addEventListener("click", function () {
        setTheme(name);
      });
      box.appendChild(button);
    });
  }

  // Creates one button for each language file that has been loaded.
  function renderLanguageButtons() {
    const box = document.getElementById("language-buttons");
    box.textContent = "";
    Object.keys(App.lang).forEach(function (code) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = App.lang[code]._name || code;
      button.lang = code; // tells screen readers how to pronounce the name
      if (code === App.language) {
        button.classList.add("selected");
      }
      button.addEventListener("click", function () {
        setLanguage(code);
      });
      box.appendChild(button);
    });
  }

  // The on/off options. Each is [option name, text key for its label].
  const OPTIONS = [
    ["sound", "sound"],
    ["colourBlind", "colourBlind"],
  ];

  // Creates the on/off buttons, e.g. "Sound: On".
  function renderOptionButtons() {
    const box = document.getElementById("option-buttons");
    box.textContent = "";
    OPTIONS.forEach(function (option) {
      const name = option[0];
      const isOn = App.player.options[name];
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = App.t(option[1]) + ": " + App.t(isOn ? "on" : "off");
      if (isOn) {
        button.classList.add("selected");
      }
      button.addEventListener("click", function () {
        // Flip the option, save it and redraw the buttons.
        App.player.options[name] = !App.player.options[name];
        App.savePlayer();
        applyColourBlindMode();
        renderOptionButtons();
        App.playSound("correct"); // only heard when sound was switched on
      });
      box.appendChild(button);
    });
  }

  // Called once by main.js when the page starts.
  App.settings = {
    init: function () {
      const options = App.player.options;
      setTheme(THEMES.includes(options.theme) ? options.theme : DEFAULT_THEME);
      applyColourBlindMode();
      setLanguage(App.lang[options.language] ? options.language : "en");
    },
  };
})();
