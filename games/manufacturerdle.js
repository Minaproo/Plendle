/*
 * MANUFACTURERDLE: guess an aircraft, car or train manufacturer (3-7 letters).
 *
 * This file describes the game. The shared game rules are in js/engine.js.
 * See games/_template.js for an explanation of every setting.
 */

App.registerGame({
  id: "manufacturerdle",
  length: 7,
  minLength: 3,
  maxGuesses: 8,
  keyboard: "letters",

  text: {
    en: {
      name: "Manufacturerdle", // shown in the main menu
      description: "Guess the aircraft, car or train manufacturer (3-7 letters)", // shown under the name in the menu
      title: "MANUFACTURERDLE", // heading above the board
      subtitle: "Guess an aircraft, car or train manufacturer (3-7 letters).", // the number of tries is added after this automatically
      invalid: "Not a known manufacturer", // shown when a guess is not in the word list
    },
    fi: {
      name: "Manufacturerdle",
      description: "Arvaa lentokone-, auto- tai junavalmistaja (3-7 kirjainta)",
      title: "MANUFACTURERDLE",
      subtitle: "Arvaa lentokone-, auto- tai junavalmistaja (3-7 kirjainta).",
      invalid: "Tuntematon valmistaja",
    },
    de: {
      name: "Manufacturerdle",
      description: "Errate den Flugzeug-, Auto- oder Zughersteller (3-7 Buchstaben)",
      title: "MANUFACTURERDLE",
      subtitle: "Errate einen Flugzeug-, Auto- oder Zughersteller (3-7 Buchstaben).",
      invalid: "Unbekannter Hersteller",
    },
    sv: {
      name: "Manufacturerdle",
      description: "Gissa flygplans-, bil- eller tågtillverkaren (3-7 bokstäver)",
      title: "MANUFACTURERDLE",
      subtitle: "Gissa en flygplans-, bil- eller tågtillverkare (3-7 bokstäver).",
      invalid: "Okänd tillverkare",
    },
  },

  categories: {
    aircraft: { en: "Aircraft", fi: "Lentokoneet", de: "Flugzeuge", sv: "Flygplan" },
    cars: { en: "Cars", fi: "Autot", de: "Autos", sv: "Bilar" },
    trains: { en: "Trains", fi: "Junat", de: "Züge", sv: "Tåg" },
  },

  // The word list. Each line is one word; columns are separated by | .
  // The first line names the columns. Spaces around the | are ignored,
  // so you do not need to keep the columns lined up.
  // code     = what the player types: the name in capital letters, without
  //            spaces or accents (Škoda -> SKODA). 3 to 7 letters.
  // name     = the name as it is normally written
  // category = aircraft, cars and/or trains. Separate several with spaces.
  // answer   = yes: can be the answer (well-known makes). no: guess only.
  words: App.table(`
    code    | name    | category      | answer
    BOEING  | Boeing  | aircraft      | yes
    AIRBUS  | Airbus  | aircraft      | yes
    CESSNA  | Cessna  | aircraft      | yes
    PIPER   | Piper   | aircraft      | yes
    EMBRAER | Embraer | aircraft      | yes
    FOKKER  | Fokker  | aircraft      | no
    SAAB    | Saab    | aircraft cars | yes
    ANTONOV | Antonov | aircraft      | no
    TUPOLEV | Tupolev | aircraft      | no
    SUKHOI  | Sukhoi  | aircraft      | no
    MIKOYAN | Mikoyan | aircraft      | no
    LEARJET | Learjet | aircraft      | no
    PILATUS | Pilatus | aircraft      | yes
    DIAMOND | Diamond | aircraft      | no
    CIRRUS  | Cirrus  | aircraft      | no
    MOONEY  | Mooney  | aircraft      | no
    COMAC   | Comac   | aircraft      | no
    AVRO    | Avro    | aircraft      | no
    BAE     | BAE     | aircraft      | yes
    SHORT   | Short   | aircraft      | no
    VICKERS | Vickers | aircraft      | no
    HAWKER  | Hawker  | aircraft      | no
    GLOSTER | Gloster | aircraft      | no
    DORNIER | Dornier | aircraft      | no
    JUNKERS | Junkers | aircraft      | no
    HEINKEL | Heinkel | aircraft      | no
    CONVAIR | Convair | aircraft      | no
    DOUGLAS | Douglas | aircraft      | yes
    GRUMMAN | Grumman | aircraft      | no
    BELL    | Bell    | aircraft      | no
    KAMAN   | Kaman   | aircraft      | no
    AGUSTA  | Agusta  | aircraft      | no
    KAMOV   | Kamov   | aircraft      | no
    MIL     | Mil     | aircraft      | no
    ATR     | ATR     | aircraft      | yes
    TECNAM  | Tecnam  | aircraft      | no
    EXTRA   | Extra   | aircraft      | no
    ZLIN    | Zlin    | aircraft      | no
    BERIEV  | Beriev  | aircraft      | no
    HAL     | HAL     | aircraft      | no
    MAULE   | Maule   | aircraft      | no
    AVIAT   | Aviat   | aircraft      | no
    STINSON | Stinson | aircraft      | no
    BRISTOL | Bristol | aircraft      | no
    MILES   | Miles   | aircraft      | no
    AUSTER  | Auster  | aircraft      | no
    FAIREY  | Fairey  | aircraft      | no
    SOPWITH | Sopwith | aircraft      | no
    CAUDRON | Caudron | aircraft      | no
    BREGUET | Breguet | aircraft      | no
    POTEZ   | Potez   | aircraft      | no
    FARMAN  | Farman  | aircraft      | no
    HONDA   | Honda   | aircraft cars | yes
    FORD    | Ford    | cars          | yes
    TOYOTA  | Toyota  | cars          | yes
    NISSAN  | Nissan  | cars          | yes
    MAZDA   | Mazda   | cars          | yes
    SUBARU  | Subaru  | cars          | yes
    SUZUKI  | Suzuki  | cars          | yes
    LEXUS   | Lexus   | cars          | no
    ACURA   | Acura   | cars          | no
    AUDI    | Audi    | cars          | yes
    BMW     | BMW     | cars          | yes
    OPEL    | Opel    | cars          | yes
    SKODA   | Skoda   | cars trains   | yes
    SEAT    | Seat    | cars          | yes
    VOLVO   | Volvo   | cars          | yes
    FIAT    | Fiat    | cars          | yes
    LANCIA  | Lancia  | cars          | no
    FERRARI | Ferrari | cars          | yes
    JEEP    | Jeep    | cars          | yes
    DODGE   | Dodge   | cars          | yes
    TESLA   | Tesla   | cars          | yes
    BUICK   | Buick   | cars          | no
    LINCOLN | Lincoln | cars          | no
    RIVIAN  | Rivian  | cars          | no
    LUCID   | Lucid   | cars          | no
    MINI    | Mini    | cars          | yes
    SMART   | Smart   | cars          | no
    DACIA   | Dacia   | cars          | no
    LADA    | Lada    | cars          | no
    KIA     | Kia     | cars          | yes
    HYUNDAI | Hyundai | cars trains   | yes
    GENESIS | Genesis | cars          | no
    PORSCHE | Porsche | cars          | yes
    JAGUAR  | Jaguar  | cars          | yes
    BENTLEY | Bentley | cars          | no
    ROVER   | Rover   | cars          | no
    LOTUS   | Lotus   | cars          | no
    MORGAN  | Morgan  | cars          | no
    MCLAREN | McLaren | cars          | no
    BUGATTI | Bugatti | cars          | no
    PAGANI  | Pagani  | cars          | no
    PEUGEOT | Peugeot | cars          | yes
    CITROEN | Citroen | cars          | yes
    RENAULT | Renault | cars          | yes
    ALPINE  | Alpine  | cars          | no
    CUPRA   | Cupra   | cars          | no
    TATA    | Tata    | cars          | no
    BYD     | BYD     | cars          | yes
    NIO     | Nio     | cars          | no
    GEELY   | Geely   | cars          | no
    CHERY   | Chery   | cars          | no
    HAVAL   | Haval   | cars          | no
    DAEWOO  | Daewoo  | cars          | no
    ISUZU   | Isuzu   | cars          | no
    HOLDEN  | Holden  | cars          | no
    PONTIAC | Pontiac | cars          | no
    SATURN  | Saturn  | cars          | no
    HUMMER  | Hummer  | cars          | no
    MAYBACH | Maybach | cars          | no
    TRABANT | Trabant | cars          | no
    TATRA   | Tatra   | cars trains   | no
    ZASTAVA | Zastava | cars          | no
    PACKARD | Packard | cars          | no
    AUSTIN  | Austin  | cars          | no
    TRIUMPH | Triumph | cars          | no
    RILEY   | Riley   | cars          | no
    FISKER  | Fisker  | cars          | no
    ALSTOM  | Alstom  | trains        | yes
    SIEMENS | Siemens | trains        | yes
    STADLER | Stadler | trains        | yes
    CAF     | CAF     | trains        | yes
    TALGO   | Talgo   | trains        | yes
    HITACHI | Hitachi | trains        | yes
    TOSHIBA | Toshiba | trains        | no
    ADTRANZ | Adtranz | trains        | no
    VOSSLOH | Vossloh | trains        | no
    KIEPE   | Kiepe   | trains        | no
    BORSIG  | Borsig  | trains        | no
    BRUSH   | Brush   | trains        | no
    VULCAN  | Vulcan  | trains        | no
    HUNSLET | Hunslet | trains        | no
    BALDWIN | Baldwin | trains        | no
    ALCO    | Alco    | trains        | no
    EMD     | EMD     | trains        | no
    WABTEC  | Wabtec  | trains        | no
    PESA    | Pesa    | trains        | no
    NEWAG   | Newag   | trains        | no
    ANSALDO | Ansaldo | trains        | no
    BREDA   | Breda   | trains        | no
    ABB     | ABB     | trains        | no
    ASEA    | Asea    | trains        | no
    ALSTHOM | Alsthom | trains        | no
    KOLOMNA | Kolomna | trains        | no
    SINARA  | Sinara  | trains        | no
    CRRC    | CRRC    | trains        | no
    ROTEM   | Rotem   | trains        | no
    KRUPP   | Krupp   | trains        | no
    MAFFEI  | Maffei  | trains        | no
    JUNG    | Jung    | trains        | no
    KITSON  | Kitson  | trains        | no
    NEILSON | Neilson | trains        | no
    DUBS    | Dubs    | trains        | no
    WOOJIN  | Woojin  | trains        | no
  `),
});
