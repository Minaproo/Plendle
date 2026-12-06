/*
 * TRAINDLE (UK): guess the class number of a British train in service today.
 *
 * This file describes the game. The shared game rules are in js/engine.js.
 * See games/_template.js for an explanation of every setting.
 */

App.registerGame({
  id: "traindleuk",
  length: 3,
  minLength: 2,
  maxGuesses: 6,
  keyboard: "letters+digits",

  text: {
    en: {
      name: "Traindle (UK)", // shown in the main menu
      description: "Guess the 2- or 3-digit class number of a British train in service today", // shown under the name in the menu
      title: "TRAINDLE (UK)", // heading above the board
      subtitle: "Guess the 2- or 3-digit class number of a British train in service today.", // the number of tries is added after this automatically
      invalid: "Not a known train", // shown when a guess is not in the word list
    },
    fi: {
      name: "Traindle (Iso-Britannia)",
      description: "Arvaa nykyisin liikenteessä olevan brittiläisen junan 2- tai 3-numeroinen luokkanumero",
      title: "TRAINDLE (Iso-Britannia)",
      subtitle: "Arvaa nykyisin liikenteessä olevan brittiläisen junan 2- tai 3-numeroinen luokkanumero.",
      invalid: "Tuntematon juna",
    },
    de: {
      name: "Traindle (Großbritannien)",
      description: "Errate die zwei- oder dreistellige Baureihe eines britischen Zuges, der heute im Einsatz ist",
      title: "TRAINDLE (Großbritannien)",
      subtitle: "Errate die zwei- oder dreistellige Baureihe eines britischen Zuges, der heute im Einsatz ist.",
      invalid: "Unbekannter Zug",
    },
    sv: {
      name: "Traindle (Storbritannien)",
      description: "Gissa det två- eller tresiffriga klassnumret för ett brittiskt tåg i trafik idag",
      title: "TRAINDLE (Storbritannien)",
      subtitle: "Gissa det två- eller tresiffriga klassnumret för ett brittiskt tåg i trafik idag.",
      invalid: "Okänt tåg",
    },
  },

  categories: {
    unit: { en: "Multiple units", fi: "Moottorijunat", de: "Triebzüge", sv: "Motorvagnståg" },
    loco: { en: "Locomotives", fi: "Veturit", de: "Lokomotiven", sv: "Lok" },
  },

  // Extra information added to every word. It is shown on the info card;
  // the country code is turned into the country's name automatically.
  everyWord: { country: "GB" },

  // The word list. Each line is one word; columns are separated by | .
  // The first line names the columns. Spaces around the | are ignored,
  // so you do not need to keep the columns lined up.
  // code     = the 2- or 3-digit class number (keep the leading zero, e.g. 08)
  // name     = shown when the round ends
  // category = unit (multiple unit) or loco (locomotive)
  words: App.table(`
    code | name                     | category
    08   | Shunter                  | loco
    09   | Shunter                  | loco
    19   | Self-powered DVT         | loco
    20   | Choppers (Type 1)        | loco
    31   | Brush Type 2             | loco
    33   | Cromptons                | loco
    37   | English Electric Type 3  | loco
    43   | HST power car            | loco
    47   | Brush Type 4             | loco
    50   | Hoovers                  | loco
    56   | Heavy freight loco       | loco
    57   | Rebuilt Class 47         | loco
    59   | GM freight loco          | loco
    60   | Tug heavy freight loco   | loco
    66   | Shed freight loco        | loco
    67   | Bo-Bo diesel loco        | loco
    68   | Stadler UKLight          | loco
    69   | Rebuilt Class 56         | loco
    70   | GE PowerHaul             | loco
    73   | Electro-diesel loco      | loco
    88   | Stadler electro-diesel   | loco
    90   | AC electric loco         | loco
    91   | InterCity 225 loco       | loco
    92   | Channel Tunnel loco      | loco
    93   | Tri-mode loco            | loco
    139  | Parry People Mover       | unit
    150  | Sprinter DMU             | unit
    153  | Super Sprinter           | unit
    155  | Super Sprinter           | unit
    156  | Super Sprinter           | unit
    158  | Express Sprinter         | unit
    159  | South Western Turbo      | unit
    165  | Networker Turbo          | unit
    166  | Networker Turbo Express  | unit
    168  | Clubman                  | unit
    170  | Turbostar                | unit
    171  | Turbostar                | unit
    172  | Turbostar                | unit
    175  | Coradia                  | unit
    180  | Adelante                 | unit
    185  | Desiro DMU               | unit
    195  | CAF Civity DMU           | unit
    196  | CAF Civity DMU           | unit
    197  | CAF Civity DMU           | unit
    220  | Voyager                  | unit
    221  | Super Voyager            | unit
    222  | Meridian                 | unit
    230  | D-Train                  | unit
    231  | Stadler FLIRT DMU        | unit
    253  | HST                      | unit
    254  | HST                      | unit
    318  | Glasgow suburban EMU     | unit
    320  | Glasgow suburban EMU     | unit
    323  | Midlands/Manchester EMU  | unit
    331  | CAF Civity EMU           | unit
    333  | Siemens Leeds EMU        | unit
    334  | Juniper EMU              | unit
    345  | Elizabeth line Aventra   | unit
    350  | Desiro EMU               | unit
    357  | Electrostar (c2c)        | unit
    360  | Desiro EMU               | unit
    373  | Eurostar e300            | unit
    374  | Eurostar e320            | unit
    375  | Electrostar              | unit
    376  | Electrostar              | unit
    377  | Electrostar              | unit
    378  | Capitalstar              | unit
    379  | Electrostar              | unit
    380  | Desiro EMU               | unit
    385  | Hitachi AT200            | unit
    387  | Electrostar              | unit
    390  | Pendolino                | unit
    395  | Javelin                  | unit
    397  | CAF Civity (TPE)         | unit
    398  | Cardiff tram-train       | unit
    399  | Sheffield tram-train     | unit
    444  | Desiro (SWR)             | unit
    450  | Desiro (SWR)             | unit
    455  | Southern suburban EMU    | unit
    458  | Juniper EMU              | unit
    465  | Networker EMU            | unit
    466  | Networker EMU            | unit
    484  | Island Line EMU          | unit
    555  | Tyne and Wear Metro      | unit
    700  | Desiro City (Thameslink) | unit
    701  | Aventra (SWR)            | unit
    707  | Desiro City              | unit
    710  | Aventra (Overground)     | unit
    717  | Desiro City              | unit
    720  | Aventra (Greater Anglia) | unit
    730  | Aventra (West Midlands)  | unit
    745  | Stadler FLIRT            | unit
    755  | Stadler FLIRT            | unit
    756  | Stadler FLIRT            | unit
    768  | Rebuilt Class 319        | unit
    769  | Flex bi-mode (ex-319)    | unit
    777  | Merseyrail Stadler       | unit
    800  | Azuma / IET              | unit
    801  | Azuma                    | unit
    802  | IET                      | unit
    803  | Lumo                     | unit
    805  | Avanti IET               | unit
    807  | Avanti IET               | unit
    810  | Aurora                   | unit
  `),
});
