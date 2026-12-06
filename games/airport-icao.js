/*
 * AIRPORTDLE (ICAO): guess the 4-letter ICAO code of an airport, e.g. EFHK.
 *
 * This file describes the game. The shared game rules are in js/engine.js.
 * See games/_template.js for an explanation of every setting.
 */

App.registerGame({
  // A unique id. Statistics are saved under this id, so do not change it later.
  id: "airportdle",

  // Letters per row, shortest allowed guess and number of rows.
  length: 4,
  minLength: 4,
  maxGuesses: 9,

  // On-screen keyboard: "letters", "digits" or "letters+digits".
  keyboard: "letters",

  // Texts in each language. If a language is missing, English is used.
  text: {
    en: {
      name: "Airportdle (ICAO)", // shown in the main menu
      description: "Guess the four letter ICAO airport code", // shown under the name in the menu
      title: "AIRPORTDLE (ICAO)", // heading above the board
      subtitle: "Guess the four letter ICAO airport code.", // the number of tries is added after this automatically
      invalid: "Not a known airport", // shown when a guess is not in the word list
    },
    fi: {
      name: "Airportdle (ICAO)",
      description: "Arvaa lentokentän nelikirjaiminen ICAO-koodi",
      title: "AIRPORTDLE (ICAO)",
      subtitle: "Arvaa lentokentän nelikirjaiminen ICAO-koodi.",
      invalid: "Tuntematon lentokenttä",
    },
    de: {
      name: "Airportdle (ICAO)",
      description: "Errate den vierstelligen ICAO-Flughafencode",
      title: "AIRPORTDLE (ICAO)",
      subtitle: "Errate den vierstelligen ICAO-Flughafencode.",
      invalid: "Unbekannter Flughafen",
    },
    sv: {
      name: "Airportdle (ICAO)",
      description: "Gissa flygplatsens fyrtecknade ICAO-kod",
      title: "AIRPORTDLE (ICAO)",
      subtitle: "Gissa flygplatsens fyrtecknade ICAO-kod.",
      invalid: "Okänd flygplats",
    },
  },

  // Regions the player can pick from. The ids on the left are used in
  // the category column of the word list below.
  categories: {
    europe: { en: "Europe", fi: "Eurooppa", de: "Europa", sv: "Europa" },
    namerica: { en: "North America & Caribbean", fi: "Pohjois-Amerikka ja Karibia", de: "Nordamerika & Karibik", sv: "Nordamerika & Karibien" },
    samerica: { en: "South America", fi: "Etelä-Amerikka", de: "Südamerika", sv: "Sydamerika" },
    asia: { en: "Asia & Middle East", fi: "Aasia ja Lähi-itä", de: "Asien & Naher Osten", sv: "Asien & Mellanöstern" },
    africa: { en: "Africa", fi: "Afrikka", de: "Afrika", sv: "Afrika" },
    oceania: { en: "Oceania", fi: "Oseania", de: "Ozeanien", sv: "Oceanien" },
  },

  // The word list. Each line is one airport; columns are separated by | .
  // The first line names the columns. Spaces around the | are ignored,
  // so you do not need to keep the columns lined up.
  //   code     = the 4-letter ICAO code the player has to guess
  //   iata     = the 3-letter IATA code, shown on the info card (may be empty)
  //   name     = the airport's name, shown when the round ends
  //   country  = 2-letter country code (FI, GB, US ...). The info card shows
  //              the country's name in the player's language automatically.
  //   category = one of the region ids above
  //   answer   = yes: can be the answer (bigger airports). no: guess only.
  words: App.table(`
    code | iata | name                    | country | category | answer
    BGBW | UAK  | Narsarsuaq              | GL      | namerica | no
    BGGH | GOH  | Nuuk                    | GL      | namerica | no
    BGSF | SFJ  | Kangerlussuaq           | GL      | namerica | no
    BIKF | KEF  | Keflavik                | IS      | europe   | yes
    BIRK | RKV  | Reykjavik               | IS      | europe   | no
    BKPR | PRN  | Pristina                | XK      | europe   | no
    CYEG | YEG  | Edmonton                | CA      | namerica | no
    CYFB | YFB  | Iqaluit                 | CA      | namerica | no
    CYHZ | YHZ  | Halifax                 | CA      | namerica | no
    CYOW | YOW  | Ottawa                  | CA      | namerica | no
    CYQB | YQB  | Québec City             | CA      | namerica | no
    CYQR | YQR  | Regina                  | CA      | namerica | no
    CYTZ | YTZ  | Toronto City            | CA      | namerica | no
    CYUL | YUL  | Montréal-Trudeau        | CA      | namerica | yes
    CYVR | YVR  | Vancouver               | CA      | namerica | yes
    CYWG | YWG  | Winnipeg                | CA      | namerica | no
    CYXE | YXE  | Saskatoon               | CA      | namerica | no
    CYYC | YYC  | Calgary                 | CA      | namerica | yes
    CYYJ | YYJ  | Victoria                | CA      | namerica | no
    CYYT | YYT  | St John's               | CA      | namerica | no
    CYYZ | YYZ  | Toronto Pearson         | CA      | namerica | yes
    DAAG | ALG  | Algiers                 | DZ      | africa   | no
    DGAA | ACC  | Accra                   | GH      | africa   | no
    DNAA | ABV  | Abuja                   | NG      | africa   | no
    DNMM | LOS  | Lagos                   | NG      | africa   | yes
    DTTA | TUN  | Tunis                   | TN      | africa   | yes
    EBAW | ANR  | Antwerp                 | BE      | europe   | no
    EBBR | BRU  | Brussels                | BE      | europe   | yes
    EBCI | CRL  | Charleroi               | BE      | europe   | no
    EBLG | LGG  | Liège                   | BE      | europe   | no
    EBOS | OST  | Ostend                  | BE      | europe   | no
    EDDB | BER  | Berlin Brandenburg      | DE      | europe   | yes
    EDDC | DRS  | Dresden                 | DE      | europe   | no
    EDDE | ERF  | Erfurt                  | DE      | europe   | no
    EDDF | FRA  | Frankfurt               | DE      | europe   | yes
    EDDG | FMO  | Münster Osnabrück       | DE      | europe   | no
    EDDH | HAM  | Hamburg                 | DE      | europe   | yes
    EDDI | THF  | Berlin Tempelhof        | DE      | europe   | no
    EDDK | CGN  | Cologne Bonn            | DE      | europe   | yes
    EDDL | DUS  | Düsseldorf              | DE      | europe   | yes
    EDDM | MUC  | Munich                  | DE      | europe   | yes
    EDDN | NUE  | Nuremberg               | DE      | europe   | no
    EDDP | LEJ  | Leipzig/Halle           | DE      | europe   | no
    EDDS | STR  | Stuttgart               | DE      | europe   | yes
    EDDT | TXL  | Berlin Tegel            | DE      | europe   | no
    EDDV | HAJ  | Hannover                | DE      | europe   | no
    EDDW | BRE  | Bremen                  | DE      | europe   | no
    EDFH | HHN  | Frankfurt-Hahn          | DE      | europe   | no
    EDJA | FMM  | Memmingen               | DE      | europe   | no
    EDLP | PAD  | Paderborn               | DE      | europe   | no
    EDLV | NRN  | Weeze                   | DE      | europe   | no
    EDLW | DTM  | Dortmund                | DE      | europe   | no
    EDNY | FDH  | Friedrichshafen         | DE      | europe   | no
    EETN | TLL  | Tallinn                 | EE      | europe   | yes
    EETU | TAY  | Tartu                   | EE      | europe   | no
    EFET | ENF  | Enontekiö               | FI      | europe   | no
    EFHA |      | Halli                   | FI      | europe   | no
    EFHF | HEM  | Helsinki-Malmi          | FI      | europe   | no
    EFHK | HEL  | Helsinki-Vantaa         | FI      | europe   | yes
    EFIV | IVL  | Ivalo                   | FI      | europe   | no
    EFJO | JOE  | Joensuu                 | FI      | europe   | no
    EFJY | JYV  | Jyväskylä               | FI      | europe   | no
    EFKE | KEM  | Kemi-Tornio             | FI      | europe   | no
    EFKI | KAJ  | Kajaani                 | FI      | europe   | no
    EFKK | KOK  | Kokkola-Pietarsaari     | FI      | europe   | no
    EFKM |      | Kemijärvi               | FI      | europe   | no
    EFKS | KAO  | Kuusamo                 | FI      | europe   | no
    EFKT | KTT  | Kittilä                 | FI      | europe   | yes
    EFKU | KUO  | Kuopio                  | FI      | europe   | no
    EFLP | LPP  | Lappeenranta            | FI      | europe   | no
    EFMA | MHQ  | Mariehamn               | FI      | europe   | no
    EFOU | OUL  | Oulu                    | FI      | europe   | yes
    EFPO | POR  | Pori                    | FI      | europe   | no
    EFRO | RVN  | Rovaniemi               | FI      | europe   | yes
    EFSA | SVL  | Savonlinna              | FI      | europe   | no
    EFSO | SOT  | Sodankylä               | FI      | europe   | no
    EFTP | TMP  | Tampere-Pirkkala        | FI      | europe   | yes
    EFTU | TKU  | Turku                   | FI      | europe   | yes
    EFUT | QVE  | Utti                    | FI      | europe   | no
    EFVA | VAA  | Vaasa                   | FI      | europe   | no
    EGAA | BFS  | Belfast International   | GB      | europe   | no
    EGAC | BHD  | Belfast City            | GB      | europe   | no
    EGBB | BHX  | Birmingham              | GB      | europe   | yes
    EGCC | MAN  | Manchester              | GB      | europe   | yes
    EGFF | CWL  | Cardiff                 | GB      | europe   | no
    EGGD | BRS  | Bristol                 | GB      | europe   | no
    EGGW | LTN  | London Luton            | GB      | europe   | yes
    EGHH | BOH  | Bournemouth             | GB      | europe   | no
    EGHI | SOU  | Southampton             | GB      | europe   | no
    EGJB | GCI  | Guernsey                | GB      | europe   | no
    EGJJ | JER  | Jersey                  | GB      | europe   | no
    EGKK | LGW  | London Gatwick          | GB      | europe   | yes
    EGLC | LCY  | London City             | GB      | europe   | yes
    EGLL | LHR  | London Heathrow         | GB      | europe   | yes
    EGMC | SEN  | Southend                | GB      | europe   | no
    EGNM | LBA  | Leeds Bradford          | GB      | europe   | no
    EGNT | NCL  | Newcastle               | GB      | europe   | no
    EGNX | EMA  | East Midlands           | GB      | europe   | no
    EGPD | ABZ  | Aberdeen                | GB      | europe   | no
    EGPE | INV  | Inverness               | GB      | europe   | no
    EGPF | GLA  | Glasgow                 | GB      | europe   | yes
    EGPH | EDI  | Edinburgh               | GB      | europe   | yes
    EGPK | PIK  | Glasgow Prestwick       | GB      | europe   | no
    EGSH | NWI  | Norwich                 | GB      | europe   | no
    EGSS | STN  | London Stansted         | GB      | europe   | yes
    EHAM | AMS  | Amsterdam Schiphol      | NL      | europe   | yes
    EHBK | MST  | Maastricht              | NL      | europe   | no
    EHEH | EIN  | Eindhoven               | NL      | europe   | no
    EHGG | GRQ  | Groningen               | NL      | europe   | no
    EHRD | RTM  | Rotterdam               | NL      | europe   | no
    EICK | ORK  | Cork                    | IE      | europe   | no
    EIDW | DUB  | Dublin                  | IE      | europe   | yes
    EIKN | NOC  | Ireland West Knock      | IE      | europe   | no
    EIKY | KIR  | Kerry                   | IE      | europe   | no
    EINN | SNN  | Shannon                 | IE      | europe   | no
    EKAH | AAR  | Aarhus                  | DK      | europe   | no
    EKBI | BLL  | Billund                 | DK      | europe   | yes
    EKCH | CPH  | Copenhagen              | DK      | europe   | yes
    EKOD | ODE  | Odense                  | DK      | europe   | no
    EKRN | RNN  | Bornholm                | DK      | europe   | no
    EKVG | FAE  | Vágar                   | DK      | europe   | no
    EKYT | AAL  | Aalborg                 | DK      | europe   | no
    ELLX | LUX  | Luxembourg              | LU      | europe   | yes
    ENAL | AES  | Ålesund                 | NO      | europe   | no
    ENAT | ALF  | Alta                    | NO      | europe   | no
    ENBO | BOO  | Bodø                    | NO      | europe   | no
    ENBR | BGO  | Bergen                  | NO      | europe   | yes
    ENCN | KRS  | Kristiansand            | NO      | europe   | no
    ENEV | EVE  | Harstad/Narvik Evenes   | NO      | europe   | no
    ENGM | OSL  | Oslo Gardermoen         | NO      | europe   | yes
    ENHD | HAU  | Haugesund               | NO      | europe   | no
    ENKR | KKN  | Kirkenes                | NO      | europe   | no
    ENSB | LYR  | Svalbard Longyearbyen   | NO      | europe   | no
    ENTC | TOS  | Tromsø                  | NO      | europe   | yes
    ENTO | TRF  | Sandefjord Torp         | NO      | europe   | no
    ENVA | TRD  | Trondheim               | NO      | europe   | yes
    ENZV | SVG  | Stavanger               | NO      | europe   | yes
    EPGD | GDN  | Gdańsk                  | PL      | europe   | no
    EPKK | KRK  | Kraków                  | PL      | europe   | yes
    EPKT | KTW  | Katowice                | PL      | europe   | no
    EPLL | LCJ  | Łódź                    | PL      | europe   | no
    EPMO | WMI  | Warsaw Modlin           | PL      | europe   | no
    EPPO | POZ  | Poznań                  | PL      | europe   | no
    EPRZ | RZE  | Rzeszów                 | PL      | europe   | no
    EPSC | SZZ  | Szczecin                | PL      | europe   | no
    EPWA | WAW  | Warsaw Chopin           | PL      | europe   | yes
    EPWR | WRO  | Wrocław                 | PL      | europe   | no
    ESGG | GOT  | Gothenburg              | SE      | europe   | yes
    ESGJ | JKG  | Jönköping               | SE      | europe   | no
    ESKN | NYO  | Stockholm Skavsta       | SE      | europe   | no
    ESMK | KID  | Kristianstad            | SE      | europe   | no
    ESMS | MMX  | Malmö                   | SE      | europe   | no
    ESMX | VXO  | Växjö                   | SE      | europe   | no
    ESNN | SDL  | Sundsvall               | SE      | europe   | no
    ESNQ | KRN  | Kiruna                  | SE      | europe   | no
    ESNU | UME  | Umeå                    | SE      | europe   | no
    ESNZ | OSD  | Östersund               | SE      | europe   | no
    ESOK | KSD  | Karlstad                | SE      | europe   | no
    ESPA | LLA  | Luleå                   | SE      | europe   | no
    ESSA | ARN  | Stockholm Arlanda       | SE      | europe   | yes
    ESSB | BMA  | Stockholm Bromma        | SE      | europe   | no
    ESSV | VBY  | Visby                   | SE      | europe   | no
    EVRA | RIX  | Riga                    | LV      | europe   | yes
    EYKA | KUN  | Kaunas                  | LT      | europe   | no
    EYPA | PLQ  | Palanga                 | LT      | europe   | no
    EYVI | VNO  | Vilnius                 | LT      | europe   | yes
    FACT | CPT  | Cape Town               | ZA      | africa   | yes
    FALE | DUR  | Durban                  | ZA      | africa   | no
    FAOR | JNB  | Johannesburg            | ZA      | africa   | yes
    FIMP | MRU  | Mauritius               | MU      | africa   | no
    FKKD | DLA  | Douala                  | CM      | africa   | no
    FLKK | LUN  | Lusaka                  | ZM      | africa   | no
    FMMI | TNR  | Antananarivo            | MG      | africa   | no
    FQMA | MPM  | Maputo                  | MZ      | africa   | no
    FSIA | SEZ  | Seychelles              | SC      | africa   | no
    FVHA | HRE  | Harare                  | ZW      | africa   | no
    GCFV | FUE  | Fuerteventura           | ES      | europe   | no
    GCLP | LPA  | Gran Canaria            | ES      | europe   | no
    GCRR | ACE  | Lanzarote               | ES      | europe   | no
    GCTS | TFS  | Tenerife South          | ES      | europe   | no
    GCXO | TFN  | Tenerife North          | ES      | europe   | no
    GMMN | CMN  | Casablanca              | MA      | africa   | yes
    GMMX | RAK  | Marrakech               | MA      | africa   | no
    GOOY | DSS  | Dakar                   | SN      | africa   | no
    GVAC | SID  | Sal                     | CV      | africa   | no
    HAAB | ADD  | Addis Ababa             | ET      | africa   | yes
    HECA | CAI  | Cairo                   | EG      | africa   | yes
    HEGN | HRG  | Hurghada                | EG      | africa   | no
    HESH | SSH  | Sharm el-Sheikh         | EG      | africa   | no
    HKJK | NBO  | Nairobi                 | KE      | africa   | yes
    HSSS | KRT  | Khartoum                | SD      | africa   | no
    HTDA | DAR  | Dar es Salaam           | TZ      | africa   | no
    HUEN | EBB  | Entebbe                 | UG      | africa   | no
    KABQ | ABQ  | Albuquerque             | US      | namerica | no
    KATL | ATL  | Atlanta                 | US      | namerica | yes
    KAUS | AUS  | Austin                  | US      | namerica | no
    KBDL | BDL  | Hartford Bradley        | US      | namerica | no
    KBFI | BFI  | Seattle Boeing Field    | US      | namerica | no
    KBNA | BNA  | Nashville               | US      | namerica | no
    KBOI | BOI  | Boise                   | US      | namerica | no
    KBOS | BOS  | Boston Logan            | US      | namerica | yes
    KBUF | BUF  | Buffalo                 | US      | namerica | no
    KBUR | BUR  | Burbank                 | US      | namerica | no
    KCLE | CLE  | Cleveland               | US      | namerica | no
    KCLT | CLT  | Charlotte               | US      | namerica | yes
    KCMH | CMH  | Columbus                | US      | namerica | no
    KCVG | CVG  | Cincinnati              | US      | namerica | no
    KDAL | DAL  | Dallas Love Field       | US      | namerica | no
    KDCA | DCA  | Washington Reagan       | US      | namerica | yes
    KDEN | DEN  | Denver                  | US      | namerica | yes
    KDFW | DFW  | Dallas/Fort Worth       | US      | namerica | yes
    KDTW | DTW  | Detroit                 | US      | namerica | yes
    KELP | ELP  | El Paso                 | US      | namerica | no
    KEWR | EWR  | Newark                  | US      | namerica | yes
    KFLL | FLL  | Fort Lauderdale         | US      | namerica | no
    KHOU | HOU  | Houston Hobby           | US      | namerica | no
    KHPN | HPN  | White Plains            | US      | namerica | no
    KIAD | IAD  | Washington Dulles       | US      | namerica | yes
    KIAH | IAH  | Houston Bush            | US      | namerica | yes
    KIND | IND  | Indianapolis            | US      | namerica | no
    KJAX | JAX  | Jacksonville            | US      | namerica | no
    KJFK | JFK  | New York JFK            | US      | namerica | yes
    KLAS | LAS  | Las Vegas               | US      | namerica | yes
    KLAX | LAX  | Los Angeles             | US      | namerica | yes
    KLGA | LGA  | New York LaGuardia      | US      | namerica | yes
    KMCI | MCI  | Kansas City             | US      | namerica | no
    KMCO | MCO  | Orlando                 | US      | namerica | yes
    KMDW | MDW  | Chicago Midway          | US      | namerica | no
    KMEM | MEM  | Memphis                 | US      | namerica | no
    KMHT | MHT  | Manchester (NH)         | US      | namerica | no
    KMIA | MIA  | Miami                   | US      | namerica | yes
    KMKE | MKE  | Milwaukee               | US      | namerica | no
    KMSP | MSP  | Minneapolis-St Paul     | US      | namerica | yes
    KMSY | MSY  | New Orleans             | US      | namerica | no
    KOAK | OAK  | Oakland                 | US      | namerica | no
    KOMA | OMA  | Omaha                   | US      | namerica | no
    KONT | ONT  | Ontario                 | US      | namerica | no
    KORD | ORD  | Chicago O'Hare          | US      | namerica | yes
    KPBI | PBI  | Palm Beach              | US      | namerica | no
    KPHL | PHL  | Philadelphia            | US      | namerica | yes
    KPHX | PHX  | Phoenix                 | US      | namerica | yes
    KPIT | PIT  | Pittsburgh              | US      | namerica | no
    KPVD | PVD  | Providence              | US      | namerica | no
    KPWM | PWM  | Portland (Maine)        | US      | namerica | no
    KRDU | RDU  | Raleigh-Durham          | US      | namerica | no
    KRNO | RNO  | Reno                    | US      | namerica | no
    KRSW | RSW  | Fort Myers              | US      | namerica | no
    KSAN | SAN  | San Diego               | US      | namerica | yes
    KSAT | SAT  | San Antonio             | US      | namerica | no
    KSDF | SDF  | Louisville              | US      | namerica | no
    KSEA | SEA  | Seattle-Tacoma          | US      | namerica | yes
    KSFO | SFO  | San Francisco           | US      | namerica | yes
    KSJC | SJC  | San Jose                | US      | namerica | no
    KSLC | SLC  | Salt Lake City          | US      | namerica | yes
    KSMF | SMF  | Sacramento              | US      | namerica | no
    KSNA | SNA  | Orange County           | US      | namerica | no
    KSTL | STL  | St Louis                | US      | namerica | no
    KTEB | TEB  | Teterboro               | US      | namerica | no
    KTPA | TPA  | Tampa                   | US      | namerica | no
    KTUS | TUS  | Tucson                  | US      | namerica | no
    KVNY | VNY  | Van Nuys                | US      | namerica | no
    LATI | TIA  | Tirana                  | AL      | europe   | no
    LBBG | BOJ  | Burgas                  | BG      | europe   | no
    LBSF | SOF  | Sofia                   | BG      | europe   | yes
    LBWN | VAR  | Varna                   | BG      | europe   | no
    LCLK | LCA  | Larnaca                 | CY      | europe   | yes
    LCPH | PFO  | Paphos                  | CY      | europe   | no
    LDDU | DBV  | Dubrovnik               | HR      | europe   | no
    LDSP | SPU  | Split                   | HR      | europe   | no
    LDZA | ZAG  | Zagreb                  | HR      | europe   | yes
    LEAL | ALC  | Alicante                | ES      | europe   | yes
    LEBB | BIO  | Bilbao                  | ES      | europe   | no
    LEBL | BCN  | Barcelona               | ES      | europe   | yes
    LECO | LCG  | A Coruña                | ES      | europe   | no
    LEGR | GRX  | Granada                 | ES      | europe   | no
    LEIB | IBZ  | Ibiza                   | ES      | europe   | no
    LEMD | MAD  | Madrid                  | ES      | europe   | yes
    LEMG | AGP  | Málaga                  | ES      | europe   | yes
    LEMH | MAH  | Menorca                 | ES      | europe   | no
    LEPA | PMI  | Palma de Mallorca       | ES      | europe   | yes
    LEST | SCQ  | Santiago de Compostela  | ES      | europe   | no
    LEVC | VLC  | Valencia                | ES      | europe   | no
    LEZL | SVQ  | Seville                 | ES      | europe   | no
    LFBD | BOD  | Bordeaux                | FR      | europe   | no
    LFBO | TLS  | Toulouse                | FR      | europe   | yes
    LFKB | BIA  | Bastia                  | FR      | europe   | no
    LFKJ | AJA  | Ajaccio                 | FR      | europe   | no
    LFLL | LYS  | Lyon                    | FR      | europe   | yes
    LFML | MRS  | Marseille               | FR      | europe   | yes
    LFMN | NCE  | Nice                    | FR      | europe   | yes
    LFMT | MPL  | Montpellier             | FR      | europe   | no
    LFOB | BVA  | Beauvais                | FR      | europe   | no
    LFPB | LBG  | Paris Le Bourget        | FR      | europe   | no
    LFPG | CDG  | Paris Charles de Gaulle | FR      | europe   | yes
    LFPO | ORY  | Paris Orly              | FR      | europe   | yes
    LFQQ | LIL  | Lille                   | FR      | europe   | no
    LFRB | BES  | Brest                   | FR      | europe   | no
    LFRN | RNS  | Rennes                  | FR      | europe   | no
    LFRS | NTE  | Nantes                  | FR      | europe   | no
    LFSB | BSL  | Basel-Mulhouse          | FR      | europe   | no
    LFST | SXB  | Strasbourg              | FR      | europe   | no
    LGAV | ATH  | Athens                  | GR      | europe   | yes
    LGIR | HER  | Heraklion               | GR      | europe   | no
    LGKO | KGS  | Kos                     | GR      | europe   | no
    LGKR | CFU  | Corfu                   | GR      | europe   | no
    LGMK | JMK  | Mykonos                 | GR      | europe   | no
    LGRP | RHO  | Rhodes                  | GR      | europe   | no
    LGSA | CHQ  | Chania                  | GR      | europe   | no
    LGSR | JTR  | Santorini               | GR      | europe   | no
    LGTS | SKG  | Thessaloniki            | GR      | europe   | yes
    LGZA | ZTH  | Zakynthos               | GR      | europe   | no
    LHBP | BUD  | Budapest                | HU      | europe   | yes
    LIBD | BRI  | Bari                    | IT      | europe   | no
    LICC | CTA  | Catania                 | IT      | europe   | no
    LICJ | PMO  | Palermo                 | IT      | europe   | no
    LIEE | CAG  | Cagliari                | IT      | europe   | no
    LIEO | OLB  | Olbia                   | IT      | europe   | no
    LIMC | MXP  | Milan Malpensa          | IT      | europe   | yes
    LIME | BGY  | Bergamo                 | IT      | europe   | no
    LIMF | TRN  | Turin                   | IT      | europe   | no
    LIMJ | GOA  | Genoa                   | IT      | europe   | no
    LIML | LIN  | Milan Linate            | IT      | europe   | yes
    LIPE | BLQ  | Bologna                 | IT      | europe   | no
    LIPX | VRN  | Verona                  | IT      | europe   | no
    LIPZ | VCE  | Venice                  | IT      | europe   | yes
    LIRA | CIA  | Rome Ciampino           | IT      | europe   | no
    LIRF | FCO  | Rome Fiumicino          | IT      | europe   | yes
    LIRN | NAP  | Naples                  | IT      | europe   | yes
    LIRP | PSA  | Pisa                    | IT      | europe   | no
    LIRQ | FLR  | Florence                | IT      | europe   | no
    LJLJ | LJU  | Ljubljana               | SI      | europe   | no
    LKMT | OSR  | Ostrava                 | CZ      | europe   | no
    LKPR | PRG  | Prague                  | CZ      | europe   | yes
    LKTB | BRQ  | Brno                    | CZ      | europe   | no
    LLBG | TLV  | Tel Aviv                | IL      | europe   | yes
    LMML | MLA  | Malta                   | MT      | europe   | yes
    LOWG | GRZ  | Graz                    | AT      | europe   | no
    LOWI | INN  | Innsbruck               | AT      | europe   | no
    LOWL | LNZ  | Linz                    | AT      | europe   | no
    LOWS | SZG  | Salzburg                | AT      | europe   | no
    LOWW | VIE  | Vienna                  | AT      | europe   | yes
    LPFR | FAO  | Faro                    | PT      | europe   | yes
    LPMA | FNC  | Madeira                 | PT      | europe   | no
    LPPD | PDL  | Ponta Delgada           | PT      | europe   | no
    LPPR | OPO  | Porto                   | PT      | europe   | yes
    LPPT | LIS  | Lisbon                  | PT      | europe   | yes
    LQSA | SJJ  | Sarajevo                | BA      | europe   | no
    LRBS | BBU  | Bucharest Băneasa       | RO      | europe   | no
    LRCL | CLJ  | Cluj-Napoca             | RO      | europe   | no
    LROP | OTP  | Bucharest               | RO      | europe   | yes
    LRTM | TGM  | Târgu Mureș             | RO      | europe   | no
    LRTR | TSR  | Timișoara               | RO      | europe   | no
    LSGG | GVA  | Geneva                  | CH      | europe   | yes
    LSZA | LUG  | Lugano                  | CH      | europe   | no
    LSZB | BRN  | Bern                    | CH      | europe   | no
    LSZH | ZRH  | Zurich                  | CH      | europe   | yes
    LTAC | ESB  | Ankara Esenboğa         | TR      | europe   | no
    LTAI | AYT  | Antalya                 | TR      | europe   | yes
    LTBA | ISL  | Istanbul Atatürk        | TR      | europe   | no
    LTBJ | ADB  | Izmir                   | TR      | europe   | no
    LTBS | DLM  | Dalaman                 | TR      | europe   | no
    LTFE | BJV  | Bodrum                  | TR      | europe   | no
    LTFJ | SAW  | Istanbul Sabiha Gökçen  | TR      | europe   | yes
    LTFM | IST  | Istanbul                | TR      | europe   | yes
    LUKK | KIV  | Chișinău                | MD      | europe   | no
    LWSK | SKP  | Skopje                  | MK      | europe   | no
    LYBE | BEG  | Belgrade                | RS      | europe   | yes
    LYPG | TGD  | Podgorica               | ME      | europe   | no
    LYTV | TIV  | Tivat                   | ME      | europe   | no
    LZIB | BTS  | Bratislava              | SK      | europe   | no
    LZKZ | KSC  | Košice                  | SK      | europe   | no
    MDPC | PUJ  | Punta Cana              | DO      | namerica | no
    MDSD | SDQ  | Santo Domingo           | DO      | namerica | no
    MGGT | GUA  | Guatemala City          | GT      | namerica | no
    MHTG | TGU  | Tegucigalpa             | HN      | namerica | no
    MKJP | KIN  | Kingston                | JM      | namerica | no
    MKJS | MBJ  | Montego Bay             | JM      | namerica | no
    MMGL | GDL  | Guadalajara             | MX      | namerica | no
    MMMX | MEX  | Mexico City             | MX      | namerica | yes
    MMMY | MTY  | Monterrey               | MX      | namerica | no
    MMPR | PVR  | Puerto Vallarta         | MX      | namerica | no
    MMSD | SJD  | Los Cabos               | MX      | namerica | no
    MMTJ | TIJ  | Tijuana                 | MX      | namerica | no
    MMUN | CUN  | Cancún                  | MX      | namerica | yes
    MPTO | PTY  | Panama Tocumen          | PA      | namerica | yes
    MROC | SJO  | San José (Costa Rica)   | CR      | namerica | no
    MSLP | SAL  | San Salvador            | SV      | namerica | no
    MUHA | HAV  | Havana                  | CU      | namerica | no
    MYNN | NAS  | Nassau                  | BS      | namerica | no
    NFFN | NAN  | Nadi                    | FJ      | oceania  | no
    NTAA | PPT  | Tahiti Faa'a            | PF      | oceania  | no
    NZAA | AKL  | Auckland                | NZ      | oceania  | yes
    NZCH | CHC  | Christchurch            | NZ      | oceania  | no
    NZQN | ZQN  | Queenstown              | NZ      | oceania  | no
    NZWN | WLG  | Wellington              | NZ      | oceania  | no
    OAKB | KBL  | Kabul                   | AF      | asia     | no
    OBBI | BAH  | Bahrain                 | BH      | asia     | no
    OEDF | DMM  | Dammam                  | SA      | asia     | no
    OEJN | JED  | Jeddah                  | SA      | asia     | yes
    OEMA | MED  | Medina                  | SA      | asia     | no
    OERK | RUH  | Riyadh                  | SA      | asia     | yes
    OIIE | IKA  | Tehran Imam Khomeini    | IR      | asia     | no
    OIII | THR  | Tehran Mehrabad         | IR      | asia     | no
    OJAI | AMM  | Amman                   | JO      | asia     | yes
    OKBK | KWI  | Kuwait                  | KW      | asia     | no
    OLBA | BEY  | Beirut                  | LB      | asia     | no
    OMAA | AUH  | Abu Dhabi               | AE      | asia     | yes
    OMDB | DXB  | Dubai                   | AE      | asia     | yes
    OMDW | DWC  | Dubai Al Maktoum        | AE      | asia     | no
    OMSJ | SHJ  | Sharjah                 | AE      | asia     | no
    OOMS | MCT  | Muscat                  | OM      | asia     | no
    OPIS | ISB  | Islamabad               | PK      | asia     | no
    OPKC | KHI  | Karachi                 | PK      | asia     | yes
    OPLA | LHE  | Lahore                  | PK      | asia     | no
    ORBI | BGW  | Baghdad                 | IQ      | asia     | no
    OSDI | DAM  | Damascus                | SY      | asia     | no
    OTHH | DOH  | Doha Hamad              | QA      | asia     | yes
    PANC | ANC  | Anchorage               | US      | namerica | yes
    PGUM | GUM  | Guam                    | GU      | oceania  | no
    PHNL | HNL  | Honolulu                | US      | namerica | yes
    RCSS | TSA  | Taipei Songshan         | TW      | asia     | no
    RCTP | TPE  | Taipei Taoyuan          | TW      | asia     | yes
    RJAA | NRT  | Tokyo Narita            | JP      | asia     | yes
    RJBB | KIX  | Osaka Kansai            | JP      | asia     | yes
    RJCC | CTS  | Sapporo New Chitose     | JP      | asia     | no
    RJFF | FUK  | Fukuoka                 | JP      | asia     | no
    RJGG | NGO  | Nagoya Chubu            | JP      | asia     | no
    RJOO | ITM  | Osaka Itami             | JP      | asia     | no
    RJTT | HND  | Tokyo Haneda            | JP      | asia     | yes
    RKPC | CJU  | Jeju                    | KR      | asia     | no
    RKSI | ICN  | Seoul Incheon           | KR      | asia     | yes
    RKSS | GMP  | Seoul Gimpo             | KR      | asia     | no
    ROAH | OKA  | Okinawa Naha            | JP      | asia     | no
    RPLL | MNL  | Manila                  | PH      | asia     | yes
    RPVM | CEB  | Cebu                    | PH      | asia     | no
    SABE | AEP  | Buenos Aires Aeroparque | AR      | samerica | no
    SAEZ | EZE  | Buenos Aires Ezeiza     | AR      | samerica | yes
    SAWH | USH  | Ushuaia                 | AR      | samerica | no
    SBBR | BSB  | Brasília                | BR      | samerica | no
    SBCF | CNF  | Belo Horizonte          | BR      | samerica | no
    SBCT | CWB  | Curitiba                | BR      | samerica | no
    SBEG | MAO  | Manaus                  | BR      | samerica | no
    SBFZ | FOR  | Fortaleza               | BR      | samerica | no
    SBGL | GIG  | Rio Galeão              | BR      | samerica | yes
    SBGR | GRU  | São Paulo Guarulhos     | BR      | samerica | yes
    SBKP | VCP  | Campinas Viracopos      | BR      | samerica | no
    SBPA | POA  | Porto Alegre            | BR      | samerica | no
    SBRF | REC  | Recife                  | BR      | samerica | no
    SBRJ | SDU  | Rio Santos Dumont       | BR      | samerica | no
    SBSP | CGH  | São Paulo Congonhas     | BR      | samerica | no
    SBSV | SSA  | Salvador                | BR      | samerica | no
    SCEL | SCL  | Santiago                | CL      | samerica | yes
    SCFA | ANF  | Antofagasta             | CL      | samerica | no
    SEGU | GYE  | Guayaquil               | EC      | samerica | no
    SEQM | UIO  | Quito                   | EC      | samerica | no
    SGAS | ASU  | Asunción                | PY      | samerica | no
    SKBO | BOG  | Bogotá                  | CO      | samerica | yes
    SKCG | CTG  | Cartagena               | CO      | samerica | no
    SKCL | CLO  | Cali                    | CO      | samerica | no
    SKRG | MDE  | Medellín                | CO      | samerica | no
    SLLP | LPB  | La Paz                  | BO      | samerica | no
    SPJC | LIM  | Lima                    | PE      | samerica | yes
    SPZO | CUZ  | Cusco                   | PE      | samerica | no
    SUMU | MVD  | Montevideo              | UY      | samerica | no
    SVMI | CCS  | Caracas                 | VE      | samerica | no
    TAPA | ANU  | Antigua                 | AG      | namerica | no
    TBPB | BGI  | Barbados                | BB      | namerica | no
    TJSJ | SJU  | San Juan                | PR      | namerica | no
    TNCM | SXM  | St Maarten              | SX      | namerica | no
    TTPP | POS  | Port of Spain           | TT      | namerica | no
    UAAA | ALA  | Almaty                  | KZ      | asia     | no
    UACC | NQZ  | Astana                  | KZ      | asia     | no
    UBBB | GYD  | Baku                    | AZ      | europe   | no
    UCFM | FRU  | Bishkek                 | KG      | asia     | no
    UDYZ | EVN  | Yerevan                 | AM      | europe   | no
    UGTB | TBS  | Tbilisi                 | GE      | europe   | no
    UHWW | VVO  | Vladivostok             | RU      | asia     | no
    UKBB | KBP  | Kyiv Boryspil           | UA      | europe   | yes
    UKKK | IEV  | Kyiv Zhuliany           | UA      | europe   | no
    UKLL | LWO  | Lviv                    | UA      | europe   | no
    UKOO | ODS  | Odesa                   | UA      | europe   | no
    ULLI | LED  | St Petersburg           | RU      | europe   | yes
    UMMS | MSQ  | Minsk                   | BY      | europe   | no
    UNNT | OVB  | Novosibirsk             | RU      | asia     | no
    URMM | MRV  | Mineralnye Vody         | RU      | europe   | no
    URSS | AER  | Sochi                   | RU      | europe   | no
    USSS | SVX  | Yekaterinburg           | RU      | asia     | no
    UTTT | TAS  | Tashkent                | UZ      | asia     | no
    UUDD | DME  | Moscow Domodedovo       | RU      | europe   | yes
    UUEE | SVO  | Moscow Sheremetyevo     | RU      | europe   | yes
    UUWW | VKO  | Moscow Vnukovo          | RU      | europe   | no
    UWKD | KZN  | Kazan                   | RU      | europe   | no
    VABB | BOM  | Mumbai                  | IN      | asia     | yes
    VCBI | CMB  | Colombo                 | LK      | asia     | yes
    VDPP | PNH  | Phnom Penh              | KH      | asia     | no
    VECC | CCU  | Kolkata                 | IN      | asia     | no
    VGHS | DAC  | Dhaka                   | BD      | asia     | no
    VHHH | HKG  | Hong Kong               | HK      | asia     | yes
    VIDP | DEL  | Delhi                   | IN      | asia     | yes
    VLVT | VTE  | Vientiane               | LA      | asia     | no
    VMMC | MFM  | Macau                   | MO      | asia     | no
    VNKT | KTM  | Kathmandu               | NP      | asia     | no
    VOBL | BLR  | Bangalore               | IN      | asia     | yes
    VOHS | HYD  | Hyderabad               | IN      | asia     | no
    VOMM | MAA  | Chennai                 | IN      | asia     | no
    VRMM | MLE  | Malé                    | MV      | asia     | no
    VTBD | DMK  | Bangkok Don Mueang      | TH      | asia     | no
    VTBS | BKK  | Bangkok Suvarnabhumi    | TH      | asia     | yes
    VTCC | CNX  | Chiang Mai              | TH      | asia     | no
    VTSP | HKT  | Phuket                  | TH      | asia     | no
    VVDN | DAD  | Da Nang                 | VN      | asia     | no
    VVNB | HAN  | Hanoi                   | VN      | asia     | yes
    VVTS | SGN  | Ho Chi Minh City        | VN      | asia     | no
    VYYY | RGN  | Yangon                  | MM      | asia     | no
    WADD | DPS  | Bali                    | ID      | asia     | no
    WARR | SUB  | Surabaya                | ID      | asia     | no
    WBKK | BKI  | Kota Kinabalu           | MY      | asia     | no
    WIII | CGK  | Jakarta                 | ID      | asia     | yes
    WMKK | KUL  | Kuala Lumpur            | MY      | asia     | yes
    WMKP | PEN  | Penang                  | MY      | asia     | no
    WSSS | SIN  | Singapore Changi        | SG      | asia     | yes
    YBBN | BNE  | Brisbane                | AU      | oceania  | yes
    YBCG | OOL  | Gold Coast              | AU      | oceania  | no
    YBCS | CNS  | Cairns                  | AU      | oceania  | no
    YMML | MEL  | Melbourne               | AU      | oceania  | yes
    YPAD | ADL  | Adelaide                | AU      | oceania  | no
    YPDN | DRW  | Darwin                  | AU      | oceania  | no
    YPPH | PER  | Perth                   | AU      | oceania  | yes
    YSCB | CBR  | Canberra                | AU      | oceania  | no
    YSSY | SYD  | Sydney                  | AU      | oceania  | yes
    ZBAA | PEK  | Beijing Capital         | CN      | asia     | yes
    ZBAD | PKX  | Beijing Daxing          | CN      | asia     | no
    ZGGG | CAN  | Guangzhou               | CN      | asia     | yes
    ZGSZ | SZX  | Shenzhen                | CN      | asia     | no
    ZHHH | WUH  | Wuhan                   | CN      | asia     | no
    ZLXY | XIY  | Xi'an                   | CN      | asia     | no
    ZMCK | ULN  | Ulaanbaatar             | MN      | asia     | no
    ZPPP | KMG  | Kunming                 | CN      | asia     | no
    ZSHC | HGH  | Hangzhou                | CN      | asia     | no
    ZSNJ | NKG  | Nanjing                 | CN      | asia     | no
    ZSPD | PVG  | Shanghai Pudong         | CN      | asia     | yes
    ZSSS | SHA  | Shanghai Hongqiao       | CN      | asia     | no
    ZUCK | CKG  | Chongqing               | CN      | asia     | no
    ZUTF | TFU  | Chengdu Tianfu          | CN      | asia     | no
    ZUUU | CTU  | Chengdu Shuangliu       | CN      | asia     | no
  `),
});
