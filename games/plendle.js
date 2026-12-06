/*
 * PLENDLE: guess the 4-character ICAO aircraft type designator.
 *
 * This file describes the game. The shared game rules are in js/engine.js.
 * See games/_template.js for an explanation of every setting.
 */

App.registerGame({
  // A unique id. Statistics are saved under this id, so do not change it later.
  id: "plendle",

  // Letters per row, shortest allowed guess and number of rows.
  length: 4,
  minLength: 4,
  maxGuesses: 9,

  // On-screen keyboard: "letters", "digits" or "letters+digits".
  keyboard: "letters+digits",

  // Texts in each language. If a language is missing, English is used.
  text: {
    en: {
      name: "Plendle", // shown in the main menu
      description: "Guess the four letter ICAO aircraft type code", // shown under the name in the menu
      title: "PLENDLE", // heading above the board
      subtitle: "Guess the 4-character ICAO aircraft type designator.", // the number of tries is added after this automatically
      invalid: "Not an aircraft ICAO code", // shown when a guess is not in the word list
    },
    fi: {
      name: "Plendle",
      description: "Arvaa nelikirjaiminen ICAO-lentokonetyyppikoodi",
      title: "PLENDLE",
      subtitle: "Arvaa nelimerkkinen ICAO-lentokonetyyppitunnus.",
      invalid: "Ei ole lentokoneen ICAO-koodi",
    },
    de: {
      name: "Plendle",
      description: "Errate den vierstelligen ICAO-Flugzeugtypcode",
      title: "PLENDLE",
      subtitle: "Errate den vierstelligen ICAO-Flugzeugtypcode.",
      invalid: "Kein Flugzeug-ICAO-Code",
    },
    sv: {
      name: "Plendle",
      description: "Gissa den fyrtecknade ICAO-typkoden för flygplan",
      title: "PLENDLE",
      subtitle: "Gissa den fyrtecknade ICAO-typkoden för flygplan.",
      invalid: "Inte en ICAO-kod för flygplan",
    },
  },

  // Categories the player can pick from. The ids on the left are used in
  // the category column of the word list below.
  categories: {
    airliner: { en: "Airliners", fi: "Matkustajakoneet", de: "Verkehrsflugzeuge", sv: "Trafikflygplan" },
    bizjet: { en: "Business jets", fi: "Bisneskoneet", de: "Businessjets", sv: "Affärsjet" },
    ga: { en: "General aviation", fi: "Yleisilmailu", de: "Allgemeine Luftfahrt", sv: "Allmänflyg" },
    heli: { en: "Helicopters", fi: "Helikopterit", de: "Hubschrauber", sv: "Helikoptrar" },
    mil: { en: "Military", fi: "Sotilaskoneet", de: "Militär", sv: "Militärt" },
  },

  // The word list. Each line is one word; columns are separated by | .
  // The first line names the columns. Spaces around the | are ignored,
  // so you do not need to keep the columns lined up.
  // code     = the ICAO type designator the player has to guess
  // name     = the aircraft's name, shown when the round ends
  // category = one of the category ids above
  words: App.table(`
    code | name                           | category
    A109 | Agusta A109                    | heli
    A124 | Antonov An-124 Ruslan          | airliner
    A140 | Antonov An-140                 | airliner
    A148 | Antonov An-148                 | airliner
    A19N | Airbus A319neo                 | airliner
    A20N | Airbus A320neo                 | airliner
    A21N | Airbus A321neo                 | airliner
    A225 | Antonov An-225 Mriya           | airliner
    A306 | Airbus A300-600                | airliner
    A310 | Airbus A310                    | airliner
    A318 | Airbus A318                    | airliner
    A319 | Airbus A319                    | airliner
    A320 | Airbus A320                    | airliner
    A321 | Airbus A321                    | airliner
    A332 | Airbus A330-200                | airliner
    A333 | Airbus A330-300                | airliner
    A337 | Airbus Beluga XL               | airliner
    A338 | Airbus A330-800                | airliner
    A339 | Airbus A330-900                | airliner
    A342 | Airbus A340-200                | airliner
    A343 | Airbus A340-300                | airliner
    A345 | Airbus A340-500                | airliner
    A346 | Airbus A340-600                | airliner
    A359 | Airbus A350-900                | airliner
    A35K | Airbus A350-1000               | airliner
    A388 | Airbus A380-800                | airliner
    A400 | Airbus A400M Atlas             | mil
    AN12 | Antonov An-12                  | airliner
    AN24 | Antonov An-24                  | airliner
    AN26 | Antonov An-26                  | airliner
    AN32 | Antonov An-32                  | airliner
    AS32 | Aerospatiale AS332 Super Puma  | heli
    AS50 | Aerospatiale AS350 Ecureuil    | heli
    AS55 | Aerospatiale AS355 Ecureuil 2  | heli
    AS65 | Aerospatiale AS365 Dauphin     | heli
    AT43 | ATR 42-300/320                 | airliner
    AT44 | ATR 42-400                     | airliner
    AT45 | ATR 42-500                     | airliner
    AT46 | ATR 42-600                     | airliner
    AT72 | ATR 72                         | airliner
    AT73 | ATR 72-200                     | airliner
    AT75 | ATR 72-500                     | airliner
    AT76 | ATR 72-600                     | airliner
    B190 | Beechcraft 1900                | ga
    B350 | Beechcraft King Air 350        | ga
    B38M | Boeing 737 MAX 8               | airliner
    B39M | Boeing 737 MAX 9               | airliner
    B3XM | Boeing 737 MAX 10              | airliner
    B461 | BAe 146-100                    | airliner
    B462 | BAe 146-200                    | airliner
    B463 | BAe 146-300                    | airliner
    B701 | Boeing 707-100                 | airliner
    B703 | Boeing 707-300                 | airliner
    B712 | Boeing 717-200                 | airliner
    B720 | Boeing 720                     | airliner
    B722 | Boeing 727-200                 | airliner
    B732 | Boeing 737-200                 | airliner
    B733 | Boeing 737-300                 | airliner
    B734 | Boeing 737-400                 | airliner
    B735 | Boeing 737-500                 | airliner
    B736 | Boeing 737-600                 | airliner
    B737 | Boeing 737-700                 | airliner
    B738 | Boeing 737-800                 | airliner
    B739 | Boeing 737-900                 | airliner
    B744 | Boeing 747-400                 | airliner
    B748 | Boeing 747-8                   | airliner
    B752 | Boeing 757-200                 | airliner
    B753 | Boeing 757-300                 | airliner
    B762 | Boeing 767-200                 | airliner
    B763 | Boeing 767-300                 | airliner
    B764 | Boeing 767-400                 | airliner
    B772 | Boeing 777-200                 | airliner
    B773 | Boeing 777-300                 | airliner
    B77L | Boeing 777-200LR               | airliner
    B77W | Boeing 777-300ER               | airliner
    B788 | Boeing 787-8 Dreamliner        | airliner
    B789 | Boeing 787-9 Dreamliner        | airliner
    B78X | Boeing 787-10 Dreamliner       | airliner
    BA11 | BAC One-Eleven                 | airliner
    BCS1 | Airbus A220-100                | airliner
    BCS3 | Airbus A220-300                | airliner
    BE35 | Beechcraft Bonanza             | ga
    BE58 | Beechcraft Baron 58            | ga
    C130 | Lockheed C-130 Hercules        | mil
    C150 | Cessna 150                     | ga
    C152 | Cessna 152                     | ga
    C172 | Cessna 172 Skyhawk             | ga
    C182 | Cessna 182 Skylane             | ga
    C206 | Cessna 206 Stationair          | ga
    C208 | Cessna 208 Caravan             | ga
    C30J | Lockheed C-130J Super Hercules | mil
    C510 | Cessna Citation Mustang        | bizjet
    C525 | Cessna CitationJet             | bizjet
    C550 | Cessna Citation II             | bizjet
    C560 | Cessna Citation V              | bizjet
    C680 | Cessna Citation Sovereign      | bizjet
    C750 | Cessna Citation X              | bizjet
    CL60 | Bombardier Challenger 600      | bizjet
    CONC | Concorde                       | airliner
    CRJ1 | Bombardier CRJ-100             | airliner
    CRJ2 | Bombardier CRJ-200             | airliner
    CRJ7 | Bombardier CRJ-700             | airliner
    CRJ9 | Bombardier CRJ-900             | airliner
    CRJX | Bombardier CRJ-1000            | airliner
    D228 | Dornier 228                    | ga
    D328 | Dornier 328                    | airliner
    DA40 | Diamond DA40 Star              | ga
    DA42 | Diamond DA42 Twin Star         | ga
    DA62 | Diamond DA62                   | ga
    DC10 | McDonnell Douglas DC-10        | airliner
    DC85 | Douglas DC-8-50                | airliner
    DC86 | Douglas DC-8-62                | airliner
    DC87 | Douglas DC-8-72                | airliner
    DC91 | Douglas DC-9-10                | airliner
    DC93 | Douglas DC-9-30                | airliner
    DC94 | Douglas DC-9-40                | airliner
    DC95 | Douglas DC-9-50                | airliner
    DH8A | De Havilland Dash 8-100        | airliner
    DH8B | De Havilland Dash 8-200        | airliner
    DH8C | De Havilland Dash 8-300        | airliner
    DH8D | De Havilland Dash 8 Q400       | airliner
    E110 | Embraer EMB 110 Bandeirante    | airliner
    E120 | Embraer EMB 120 Brasilia       | airliner
    E135 | Embraer ERJ-135                | airliner
    E145 | Embraer ERJ-145                | airliner
    E170 | Embraer E170                   | airliner
    E175 | Embraer E175                   | airliner
    E190 | Embraer E190                   | airliner
    E195 | Embraer E195                   | airliner
    E290 | Embraer E190-E2                | airliner
    E295 | Embraer E195-E2                | airliner
    E35L | Embraer Legacy 600             | bizjet
    E50P | Embraer Phenom 100             | bizjet
    E55P | Embraer Phenom 300             | bizjet
    E75L | Embraer E175 (long wing)       | airliner
    E75S | Embraer E175 (short wing)      | airliner
    EC35 | Eurocopter EC135               | heli
    EC45 | Eurocopter EC145               | heli
    F100 | Fokker 100                     | airliner
    F18H | Boeing F/A-18 Hornet           | mil
    F18S | Boeing F/A-18E/F Super Hornet  | mil
    F2TH | Dassault Falcon 2000           | bizjet
    F900 | Dassault Falcon 900            | bizjet
    FA50 | Dassault Falcon 50             | bizjet
    FA6X | Dassault Falcon 6X             | bizjet
    FA7X | Dassault Falcon 7X             | bizjet
    FA8X | Dassault Falcon 8X             | bizjet
    G280 | Gulfstream G280                | bizjet
    GL5T | Bombardier Global 5000         | bizjet
    GL7T | Bombardier Global 7500         | bizjet
    GLEX | Bombardier Global Express      | bizjet
    GLF4 | Gulfstream IV                  | bizjet
    GLF5 | Gulfstream V / G550            | bizjet
    GLF6 | Gulfstream G650                | bizjet
    IL76 | Ilyushin Il-76                 | airliner
    IL96 | Ilyushin Il-96                 | airliner
    J328 | Fairchild Dornier 328JET       | airliner
    JS31 | BAe Jetstream 31               | airliner
    JS32 | BAe Jetstream 32               | airliner
    JS41 | BAe Jetstream 41               | airliner
    L101 | Lockheed L-1011 TriStar        | airliner
    L410 | Let L-410 Turbolet             | airliner
    M20P | Mooney M20                     | ga
    MD11 | McDonnell Douglas MD-11        | airliner
    MD81 | McDonnell Douglas MD-81        | airliner
    MD82 | McDonnell Douglas MD-82        | airliner
    MD83 | McDonnell Douglas MD-83        | airliner
    MD87 | McDonnell Douglas MD-87        | airliner
    MD88 | McDonnell Douglas MD-88        | airliner
    MD90 | McDonnell Douglas MD-90        | airliner
    P28A | Piper PA-28 Cherokee           | ga
    PA18 | Piper PA-18 Super Cub          | ga
    PA28 | Piper PA-28 Cherokee           | ga
    PA38 | Piper PA-38 Tomahawk           | ga
    PC12 | Pilatus PC-12                  | ga
    PC24 | Pilatus PC-24                  | bizjet
    RJ1H | Avro RJ100                     | airliner
    RJ70 | Avro RJ70                      | airliner
    RJ85 | Avro RJ85                      | airliner
    SB20 | Saab 2000                      | airliner
    SF34 | Saab 340                       | airliner
    SR20 | Cirrus SR20                    | ga
    SR22 | Cirrus SR22                    | ga
    SU95 | Sukhoi Superjet 100            | airliner
    T134 | Tupolev Tu-134                 | airliner
    T154 | Tupolev Tu-154                 | airliner
    T204 | Tupolev Tu-204                 | airliner
    TB20 | Socata TB 20 Trinidad          | ga
    TBM7 | Daher TBM 700                  | ga
    TBM8 | Daher TBM 850                  | ga
    TBM9 | Daher TBM 900                  | ga
    VC10 | Vickers VC10                   | airliner
    YK42 | Yakovlev Yak-42                | airliner
  `),

  // More codes that are accepted as guesses but are never the answer
  // (rare or old types). Separate the codes with spaces or line breaks.
  extraGuesses: `
    A119 A139 A158 A169 A189 A30B A3ST A748 AC11 AC50 AC52 AC56 AC68 AC6L
    AC72 AC80 AC90 AC95 AEST AJ27 ALO2 ALO3 AN28 AN30 AN70 AN72 ASTR AT3T
    AT5T AT8T B105 B212 B214 B222 B230 B37M B407 B412 B427 B429 B721 B741
    B742 B743 B74R B74S B778 B779 BE10 BE20 BE23 BE24 BE30 BE33 BE36 BE40
    BE50 BE55 BE60 BE65 BE76 BE80 BE95 BE99 BE9L BE9T BELF BER2 BLCF BN2P
    BSCA BU20 BU30 C120 C140 C170 C177 C180 C185 C195 C207 C210 C212 C25A
    C25B C25C C25M C310 C320 C335 C337 C340 C402 C404 C406 C408 C414 C421
    C425 C441 C500 C501 C551 C56X C650 C68A C700 C82R C919 CH7A CH7B CL2T
    CL30 CL35 CL44 CL64 CN35 CVLT DA20 DA50 DH2T DH3T DH4T DHC2 DHC3 DHC4
    DHC5 DHC6 DHC7 DOVE DR40 DV20 E314 E3CF E3TF E500 E545 E550 EA50 EC20
    EC30 EC55 EPIC EUFI EV97 F104 F406 FA10 FA20 FA5X FK10 FK28 FK50 FK70
    G109 G150 G159 G164 G73T GA7B GA7C GALX GAZL GL6T GLF2 GLF3 H25B H25C
    H500 HAWK HDJT HUCO I114 IL14 IL18 IL62 IL86 JAS3 JS20 JU52 K35R KODI
    L188 L29A LA25 LAKE LEOP LJ24 LJ25 LJ28 LJ31 LJ35 LJ40 LJ45 LJ55 LJ60
    LJ70 LJ75 LJ85 LYNX M20J M20T M346 M600 MA60 MC21 MG25 MG29 MG31 MI24
    MI26 MIR2 N262 NH90 NOMA P149 P180 P210 P28B P28R P32R P46T PA22 PA24
    PA25 PA27 PA30 PA31 PA32 PA34 PA44 PA46 PA60 PAY1 PAY2 PAY3 PAY4 PC21
    PC6T PRM1 PTS1 PTS2 PUMA RFAL S22T S601 SBR1 SF50 SH33 SH36 SJ30 SU24
    SU25 SU27 SU30 SU34 TB10 TB21 TEX2 TORN WW24 YK40 YS11
  `,
});
