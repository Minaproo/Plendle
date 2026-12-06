/*
 * TRAINDLE (Germany): guess the class number of a German electric train or locomotive.
 *
 * This file describes the game. The shared game rules are in js/engine.js.
 * See games/_template.js for an explanation of every setting.
 */

App.registerGame({
  id: "traindle",
  length: 3,
  minLength: 3,
  maxGuesses: 6,
  keyboard: "letters+digits",

  text: {
    en: {
      name: "Traindle (Germany)", // shown in the main menu
      description: "Guess the 3-digit class number of a German electric train or locomotive", // shown under the name in the menu
      title: "TRAINDLE (Germany)", // heading above the board
      subtitle: "Guess the 3-digit class number of a German electric train or locomotive.", // the number of tries is added after this automatically
      invalid: "Not a known train", // shown when a guess is not in the word list
    },
    fi: {
      name: "Traindle (Saksa)",
      description: "Arvaa saksalaisen sähköjunan tai -veturin kolminumeroinen luokkanumero",
      title: "TRAINDLE (Saksa)",
      subtitle: "Arvaa saksalaisen sähköjunan tai -veturin kolminumeroinen luokkanumero.",
      invalid: "Tuntematon juna",
    },
    de: {
      name: "Traindle (Deutschland)",
      description: "Errate die dreistellige Baureihe eines deutschen Elektrotriebzugs oder einer Lokomotive",
      title: "TRAINDLE (Deutschland)",
      subtitle: "Errate die dreistellige Baureihe eines deutschen Elektrotriebzugs oder einer Lokomotive.",
      invalid: "Unbekannter Zug",
    },
    sv: {
      name: "Traindle (Tyskland)",
      description: "Gissa det tresiffriga klassnumret för ett tyskt eltåg eller ellok",
      title: "TRAINDLE (Tyskland)",
      subtitle: "Gissa det tresiffriga klassnumret för ett tyskt eltåg eller ellok.",
      invalid: "Okänt tåg",
    },
  },

  categories: {
    unit: { en: "Multiple units", fi: "Moottorijunat", de: "Triebzüge", sv: "Motorvagnståg" },
    loco: { en: "Locomotives", fi: "Veturit", de: "Lokomotiven", sv: "Lok" },
  },

  // Extra information added to every word. It is shown on the info card;
  // the country code is turned into the country's name automatically.
  everyWord: { country: "DE" },

  // The word list. Each line is one word; columns are separated by | .
  // The first line names the columns. Spaces around the | are ignored,
  // so you do not need to keep the columns lined up.
  // code     = the 3-digit class number (Baureihe)
  // name     = shown when the round ends
  // category = unit (multiple unit) or loco (locomotive)
  words: App.table(`
    code | name                               | category
    101  | Adtranz express loco               | loco
    102  | Škoda 109E loco                    | loco
    103  | Fast Intercity loco                | loco
    109  | ex-DR 211 loco                     | loco
    110  | E 10 loco                          | loco
    111  | Thyristor Bo-Bo loco               | loco
    112  | E 10.12 loco                       | loco
    113  | E 10.12 loco                       | loco
    114  | E 10.12 loco                       | loco
    120  | Three-phase express loco           | loco
    139  | E 40 loco                          | loco
    140  | E 40 loco                          | loco
    141  | E 41 loco                          | loco
    143  | ex-DR 243 loco                     | loco
    145  | Bombardier TRAXX freight loco      | loco
    146  | Bombardier TRAXX passenger loco    | loco
    147  | Bombardier TRAXX AC3 loco          | loco
    151  | Freight loco                       | loco
    152  | Siemens ES64F freight loco         | loco
    155  | ex-DR 250 freight loco             | loco
    181  | Multi-system loco                  | loco
    182  | Siemens Taurus loco                | loco
    185  | Bombardier TRAXX freight loco      | loco
    186  | Bombardier TRAXX multi-system loco | loco
    187  | Bombardier TRAXX AC3 loco          | loco
    189  | Siemens multi-system loco          | loco
    193  | Siemens Vectron loco               | loco
    194  | E 94 loco                          | loco
    401  | ICE 1                              | unit
    402  | ICE 2                              | unit
    403  | ICE 3                              | unit
    406  | ICE 3M                             | unit
    407  | ICE 3 Velaro D                     | unit
    408  | ICE 3neo                           | unit
    411  | ICE T                              | unit
    412  | ICE 4                              | unit
    415  | ICE T (5-car)                      | unit
    420  | S-Bahn (ET 420)                    | unit
    421  | S-Bahn (ET 421)                    | unit
    422  | S-Bahn (ET 422)                    | unit
    423  | S-Bahn (ET 423)                    | unit
    424  | S-Bahn (ET 424)                    | unit
    425  | Regional EMU (ET 425)              | unit
    426  | Regional EMU (ET 426)              | unit
    427  | Stadler FLIRT                      | unit
    428  | Stadler FLIRT                      | unit
    429  | Stadler FLIRT                      | unit
    430  | S-Bahn Stuttgart (ET 430)          | unit
    431  | S-Bahn (ET 431)                    | unit
    440  | Alstom Coradia Continental         | unit
    442  | Bombardier Talent 2                | unit
    444  | Alstom Coradia Continental (long)  | unit
    445  | Bombardier Twindexx Vario          | unit
    446  | Bombardier Twindexx Vario          | unit
    462  | Siemens Desiro HC                  | unit
    463  | Siemens Mireo                      | unit
    470  | Hamburg S-Bahn (ET 470)            | unit
    472  | Hamburg S-Bahn (ET 472)            | unit
    474  | Hamburg S-Bahn (ET 474)            | unit
    480  | Berlin S-Bahn                      | unit
    481  | Berlin S-Bahn                      | unit
    482  | Berlin S-Bahn                      | unit
    483  | Berlin S-Bahn                      | unit
    484  | Berlin S-Bahn                      | unit
    485  | Berlin S-Bahn (ex-DR 270)          | unit
  `),
});
