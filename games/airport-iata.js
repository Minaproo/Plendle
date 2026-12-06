/*
 * AIRPORTDLE (IATA): guess the 3-letter IATA code of an airport, e.g. HEL.
 *
 * This file describes the game. The shared game rules are in js/engine.js.
 * See games/_template.js for an explanation of every setting.
 */

App.registerGame({
  // A unique id. Statistics are saved under this id, so do not change it later.
  id: "airportiata",

  // Letters per row, shortest allowed guess and number of rows.
  length: 3,
  minLength: 3,
  maxGuesses: 5,

  // On-screen keyboard: "letters", "digits" or "letters+digits".
  keyboard: "letters",

  // Texts in each language. If a language is missing, English is used.
  text: {
    en: {
      name: "Airportdle (IATA)", // shown in the main menu
      description: "Guess the three letter IATA airport code", // shown under the name in the menu
      title: "AIRPORTDLE (IATA)", // heading above the board
      subtitle: "Guess the three letter IATA airport code.", // the number of tries is added after this automatically
      invalid: "Not a known airport", // shown when a guess is not in the word list
    },
    fi: {
      name: "Airportdle (IATA)",
      description: "Arvaa lentokentän kolmikirjaiminen IATA-koodi",
      title: "AIRPORTDLE (IATA)",
      subtitle: "Arvaa lentokentän kolmikirjaiminen IATA-koodi.",
      invalid: "Tuntematon lentokenttä",
    },
    de: {
      name: "Airportdle (IATA)",
      description: "Errate den dreistelligen IATA-Flughafencode",
      title: "AIRPORTDLE (IATA)",
      subtitle: "Errate den dreistelligen IATA-Flughafencode.",
      invalid: "Unbekannter Flughafen",
    },
    sv: {
      name: "Airportdle (IATA)",
      description: "Gissa flygplatsens tretecknade IATA-kod",
      title: "AIRPORTDLE (IATA)",
      subtitle: "Gissa flygplatsens tretecknade IATA-kod.",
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
  //   code     = the 3-letter IATA code the player has to guess
  //   icao     = the 4-letter ICAO code, shown on the info card
  //   name     = the airport's name, shown when the round ends
  //   country  = 2-letter country code (FI, GB, US ...). The info card shows
  //              the country's name in the player's language automatically.
  //   category = one of the region ids above
  //   answer   = yes: can be the answer (bigger airports). no: guess only.
  words: App.table(`
    code | icao | name                    | country | category | answer
    AAL  | EKYT | Aalborg                 | DK      | europe   | no
    AAR  | EKAH | Aarhus                  | DK      | europe   | no
    ABQ  | KABQ | Albuquerque             | US      | namerica | no
    ABV  | DNAA | Abuja                   | NG      | africa   | no
    ABZ  | EGPD | Aberdeen                | GB      | europe   | no
    ACC  | DGAA | Accra                   | GH      | africa   | no
    ACE  | GCRR | Lanzarote               | ES      | europe   | no
    ADB  | LTBJ | Izmir                   | TR      | europe   | no
    ADD  | HAAB | Addis Ababa             | ET      | africa   | yes
    ADL  | YPAD | Adelaide                | AU      | oceania  | no
    AEP  | SABE | Buenos Aires Aeroparque | AR      | samerica | no
    AER  | URSS | Sochi                   | RU      | europe   | no
    AES  | ENAL | Ålesund                 | NO      | europe   | no
    AGP  | LEMG | Málaga                  | ES      | europe   | yes
    AJA  | LFKJ | Ajaccio                 | FR      | europe   | no
    AKL  | NZAA | Auckland                | NZ      | oceania  | yes
    ALA  | UAAA | Almaty                  | KZ      | asia     | no
    ALC  | LEAL | Alicante                | ES      | europe   | yes
    ALF  | ENAT | Alta                    | NO      | europe   | no
    ALG  | DAAG | Algiers                 | DZ      | africa   | no
    AMM  | OJAI | Amman                   | JO      | asia     | yes
    AMS  | EHAM | Amsterdam Schiphol      | NL      | europe   | yes
    ANC  | PANC | Anchorage               | US      | namerica | yes
    ANF  | SCFA | Antofagasta             | CL      | samerica | no
    ANR  | EBAW | Antwerp                 | BE      | europe   | no
    ANU  | TAPA | Antigua                 | AG      | namerica | no
    ARN  | ESSA | Stockholm Arlanda       | SE      | europe   | yes
    ASU  | SGAS | Asunción                | PY      | samerica | no
    ATH  | LGAV | Athens                  | GR      | europe   | yes
    ATL  | KATL | Atlanta                 | US      | namerica | yes
    AUH  | OMAA | Abu Dhabi               | AE      | asia     | yes
    AUS  | KAUS | Austin                  | US      | namerica | no
    AYT  | LTAI | Antalya                 | TR      | europe   | yes
    BAH  | OBBI | Bahrain                 | BH      | asia     | no
    BBU  | LRBS | Bucharest Băneasa       | RO      | europe   | no
    BCN  | LEBL | Barcelona               | ES      | europe   | yes
    BDL  | KBDL | Hartford Bradley        | US      | namerica | no
    BEG  | LYBE | Belgrade                | RS      | europe   | yes
    BER  | EDDB | Berlin Brandenburg      | DE      | europe   | yes
    BES  | LFRB | Brest                   | FR      | europe   | no
    BEY  | OLBA | Beirut                  | LB      | asia     | no
    BFI  | KBFI | Seattle Boeing Field    | US      | namerica | no
    BFS  | EGAA | Belfast International   | GB      | europe   | no
    BGI  | TBPB | Barbados                | BB      | namerica | no
    BGO  | ENBR | Bergen                  | NO      | europe   | yes
    BGW  | ORBI | Baghdad                 | IQ      | asia     | no
    BGY  | LIME | Bergamo                 | IT      | europe   | no
    BHD  | EGAC | Belfast City            | GB      | europe   | no
    BHX  | EGBB | Birmingham              | GB      | europe   | yes
    BIA  | LFKB | Bastia                  | FR      | europe   | no
    BIO  | LEBB | Bilbao                  | ES      | europe   | no
    BJV  | LTFE | Bodrum                  | TR      | europe   | no
    BKI  | WBKK | Kota Kinabalu           | MY      | asia     | no
    BKK  | VTBS | Bangkok Suvarnabhumi    | TH      | asia     | yes
    BLL  | EKBI | Billund                 | DK      | europe   | yes
    BLQ  | LIPE | Bologna                 | IT      | europe   | no
    BLR  | VOBL | Bangalore               | IN      | asia     | yes
    BMA  | ESSB | Stockholm Bromma        | SE      | europe   | no
    BNA  | KBNA | Nashville               | US      | namerica | no
    BNE  | YBBN | Brisbane                | AU      | oceania  | yes
    BOD  | LFBD | Bordeaux                | FR      | europe   | no
    BOG  | SKBO | Bogotá                  | CO      | samerica | yes
    BOH  | EGHH | Bournemouth             | GB      | europe   | no
    BOI  | KBOI | Boise                   | US      | namerica | no
    BOJ  | LBBG | Burgas                  | BG      | europe   | no
    BOM  | VABB | Mumbai                  | IN      | asia     | yes
    BOO  | ENBO | Bodø                    | NO      | europe   | no
    BOS  | KBOS | Boston Logan            | US      | namerica | yes
    BRE  | EDDW | Bremen                  | DE      | europe   | no
    BRI  | LIBD | Bari                    | IT      | europe   | no
    BRN  | LSZB | Bern                    | CH      | europe   | no
    BRQ  | LKTB | Brno                    | CZ      | europe   | no
    BRS  | EGGD | Bristol                 | GB      | europe   | no
    BRU  | EBBR | Brussels                | BE      | europe   | yes
    BSB  | SBBR | Brasília                | BR      | samerica | no
    BSL  | LFSB | Basel-Mulhouse          | FR      | europe   | no
    BTS  | LZIB | Bratislava              | SK      | europe   | no
    BUD  | LHBP | Budapest                | HU      | europe   | yes
    BUF  | KBUF | Buffalo                 | US      | namerica | no
    BUR  | KBUR | Burbank                 | US      | namerica | no
    BVA  | LFOB | Beauvais                | FR      | europe   | no
    CAG  | LIEE | Cagliari                | IT      | europe   | no
    CAI  | HECA | Cairo                   | EG      | africa   | yes
    CAN  | ZGGG | Guangzhou               | CN      | asia     | yes
    CBR  | YSCB | Canberra                | AU      | oceania  | no
    CCS  | SVMI | Caracas                 | VE      | samerica | no
    CCU  | VECC | Kolkata                 | IN      | asia     | no
    CDG  | LFPG | Paris Charles de Gaulle | FR      | europe   | yes
    CEB  | RPVM | Cebu                    | PH      | asia     | no
    CFU  | LGKR | Corfu                   | GR      | europe   | no
    CGH  | SBSP | São Paulo Congonhas     | BR      | samerica | no
    CGK  | WIII | Jakarta                 | ID      | asia     | yes
    CGN  | EDDK | Cologne Bonn            | DE      | europe   | yes
    CHC  | NZCH | Christchurch            | NZ      | oceania  | no
    CHQ  | LGSA | Chania                  | GR      | europe   | no
    CIA  | LIRA | Rome Ciampino           | IT      | europe   | no
    CJU  | RKPC | Jeju                    | KR      | asia     | no
    CKG  | ZUCK | Chongqing               | CN      | asia     | no
    CLE  | KCLE | Cleveland               | US      | namerica | no
    CLJ  | LRCL | Cluj-Napoca             | RO      | europe   | no
    CLO  | SKCL | Cali                    | CO      | samerica | no
    CLT  | KCLT | Charlotte               | US      | namerica | yes
    CMB  | VCBI | Colombo                 | LK      | asia     | yes
    CMH  | KCMH | Columbus                | US      | namerica | no
    CMN  | GMMN | Casablanca              | MA      | africa   | yes
    CNF  | SBCF | Belo Horizonte          | BR      | samerica | no
    CNS  | YBCS | Cairns                  | AU      | oceania  | no
    CNX  | VTCC | Chiang Mai              | TH      | asia     | no
    CPH  | EKCH | Copenhagen              | DK      | europe   | yes
    CPT  | FACT | Cape Town               | ZA      | africa   | yes
    CRL  | EBCI | Charleroi               | BE      | europe   | no
    CTA  | LICC | Catania                 | IT      | europe   | no
    CTG  | SKCG | Cartagena               | CO      | samerica | no
    CTS  | RJCC | Sapporo New Chitose     | JP      | asia     | no
    CTU  | ZUUU | Chengdu Shuangliu       | CN      | asia     | no
    CUN  | MMUN | Cancún                  | MX      | namerica | yes
    CUZ  | SPZO | Cusco                   | PE      | samerica | no
    CVG  | KCVG | Cincinnati              | US      | namerica | no
    CWB  | SBCT | Curitiba                | BR      | samerica | no
    CWL  | EGFF | Cardiff                 | GB      | europe   | no
    DAC  | VGHS | Dhaka                   | BD      | asia     | no
    DAD  | VVDN | Da Nang                 | VN      | asia     | no
    DAL  | KDAL | Dallas Love Field       | US      | namerica | no
    DAM  | OSDI | Damascus                | SY      | asia     | no
    DAR  | HTDA | Dar es Salaam           | TZ      | africa   | no
    DBV  | LDDU | Dubrovnik               | HR      | europe   | no
    DCA  | KDCA | Washington Reagan       | US      | namerica | yes
    DEL  | VIDP | Delhi                   | IN      | asia     | yes
    DEN  | KDEN | Denver                  | US      | namerica | yes
    DFW  | KDFW | Dallas/Fort Worth       | US      | namerica | yes
    DLA  | FKKD | Douala                  | CM      | africa   | no
    DLM  | LTBS | Dalaman                 | TR      | europe   | no
    DME  | UUDD | Moscow Domodedovo       | RU      | europe   | yes
    DMK  | VTBD | Bangkok Don Mueang      | TH      | asia     | no
    DMM  | OEDF | Dammam                  | SA      | asia     | no
    DOH  | OTHH | Doha Hamad              | QA      | asia     | yes
    DPS  | WADD | Bali                    | ID      | asia     | no
    DRS  | EDDC | Dresden                 | DE      | europe   | no
    DRW  | YPDN | Darwin                  | AU      | oceania  | no
    DSS  | GOOY | Dakar                   | SN      | africa   | no
    DTM  | EDLW | Dortmund                | DE      | europe   | no
    DTW  | KDTW | Detroit                 | US      | namerica | yes
    DUB  | EIDW | Dublin                  | IE      | europe   | yes
    DUR  | FALE | Durban                  | ZA      | africa   | no
    DUS  | EDDL | Düsseldorf              | DE      | europe   | yes
    DWC  | OMDW | Dubai Al Maktoum        | AE      | asia     | no
    DXB  | OMDB | Dubai                   | AE      | asia     | yes
    EBB  | HUEN | Entebbe                 | UG      | africa   | no
    EDI  | EGPH | Edinburgh               | GB      | europe   | yes
    EIN  | EHEH | Eindhoven               | NL      | europe   | no
    ELP  | KELP | El Paso                 | US      | namerica | no
    EMA  | EGNX | East Midlands           | GB      | europe   | no
    ENF  | EFET | Enontekiö               | FI      | europe   | no
    ERF  | EDDE | Erfurt                  | DE      | europe   | no
    ESB  | LTAC | Ankara Esenboğa         | TR      | europe   | no
    EVE  | ENEV | Harstad/Narvik Evenes   | NO      | europe   | no
    EVN  | UDYZ | Yerevan                 | AM      | europe   | no
    EWR  | KEWR | Newark                  | US      | namerica | yes
    EZE  | SAEZ | Buenos Aires Ezeiza     | AR      | samerica | yes
    FAE  | EKVG | Vágar                   | DK      | europe   | no
    FAO  | LPFR | Faro                    | PT      | europe   | yes
    FCO  | LIRF | Rome Fiumicino          | IT      | europe   | yes
    FDH  | EDNY | Friedrichshafen         | DE      | europe   | no
    FLL  | KFLL | Fort Lauderdale         | US      | namerica | no
    FLR  | LIRQ | Florence                | IT      | europe   | no
    FMM  | EDJA | Memmingen               | DE      | europe   | no
    FMO  | EDDG | Münster Osnabrück       | DE      | europe   | no
    FNC  | LPMA | Madeira                 | PT      | europe   | no
    FOR  | SBFZ | Fortaleza               | BR      | samerica | no
    FRA  | EDDF | Frankfurt               | DE      | europe   | yes
    FRU  | UCFM | Bishkek                 | KG      | asia     | no
    FUE  | GCFV | Fuerteventura           | ES      | europe   | no
    FUK  | RJFF | Fukuoka                 | JP      | asia     | no
    GCI  | EGJB | Guernsey                | GB      | europe   | no
    GDL  | MMGL | Guadalajara             | MX      | namerica | no
    GDN  | EPGD | Gdańsk                  | PL      | europe   | no
    GIG  | SBGL | Rio Galeão              | BR      | samerica | yes
    GLA  | EGPF | Glasgow                 | GB      | europe   | yes
    GMP  | RKSS | Seoul Gimpo             | KR      | asia     | no
    GOA  | LIMJ | Genoa                   | IT      | europe   | no
    GOH  | BGGH | Nuuk                    | GL      | namerica | no
    GOT  | ESGG | Gothenburg              | SE      | europe   | yes
    GRQ  | EHGG | Groningen               | NL      | europe   | no
    GRU  | SBGR | São Paulo Guarulhos     | BR      | samerica | yes
    GRX  | LEGR | Granada                 | ES      | europe   | no
    GRZ  | LOWG | Graz                    | AT      | europe   | no
    GUA  | MGGT | Guatemala City          | GT      | namerica | no
    GUM  | PGUM | Guam                    | GU      | oceania  | no
    GVA  | LSGG | Geneva                  | CH      | europe   | yes
    GYD  | UBBB | Baku                    | AZ      | europe   | no
    GYE  | SEGU | Guayaquil               | EC      | samerica | no
    HAJ  | EDDV | Hannover                | DE      | europe   | no
    HAM  | EDDH | Hamburg                 | DE      | europe   | yes
    HAN  | VVNB | Hanoi                   | VN      | asia     | yes
    HAU  | ENHD | Haugesund               | NO      | europe   | no
    HAV  | MUHA | Havana                  | CU      | namerica | no
    HEL  | EFHK | Helsinki-Vantaa         | FI      | europe   | yes
    HEM  | EFHF | Helsinki-Malmi          | FI      | europe   | no
    HER  | LGIR | Heraklion               | GR      | europe   | no
    HGH  | ZSHC | Hangzhou                | CN      | asia     | no
    HHN  | EDFH | Frankfurt-Hahn          | DE      | europe   | no
    HKG  | VHHH | Hong Kong               | HK      | asia     | yes
    HKT  | VTSP | Phuket                  | TH      | asia     | no
    HND  | RJTT | Tokyo Haneda            | JP      | asia     | yes
    HNL  | PHNL | Honolulu                | US      | namerica | yes
    HOU  | KHOU | Houston Hobby           | US      | namerica | no
    HPN  | KHPN | White Plains            | US      | namerica | no
    HRE  | FVHA | Harare                  | ZW      | africa   | no
    HRG  | HEGN | Hurghada                | EG      | africa   | no
    HYD  | VOHS | Hyderabad               | IN      | asia     | no
    IAD  | KIAD | Washington Dulles       | US      | namerica | yes
    IAH  | KIAH | Houston Bush            | US      | namerica | yes
    IBZ  | LEIB | Ibiza                   | ES      | europe   | no
    ICN  | RKSI | Seoul Incheon           | KR      | asia     | yes
    IEV  | UKKK | Kyiv Zhuliany           | UA      | europe   | no
    IKA  | OIIE | Tehran Imam Khomeini    | IR      | asia     | no
    IND  | KIND | Indianapolis            | US      | namerica | no
    INN  | LOWI | Innsbruck               | AT      | europe   | no
    INV  | EGPE | Inverness               | GB      | europe   | no
    ISB  | OPIS | Islamabad               | PK      | asia     | no
    ISL  | LTBA | Istanbul Atatürk        | TR      | europe   | no
    IST  | LTFM | Istanbul                | TR      | europe   | yes
    ITM  | RJOO | Osaka Itami             | JP      | asia     | no
    IVL  | EFIV | Ivalo                   | FI      | europe   | no
    JAX  | KJAX | Jacksonville            | US      | namerica | no
    JED  | OEJN | Jeddah                  | SA      | asia     | yes
    JER  | EGJJ | Jersey                  | GB      | europe   | no
    JFK  | KJFK | New York JFK            | US      | namerica | yes
    JKG  | ESGJ | Jönköping               | SE      | europe   | no
    JMK  | LGMK | Mykonos                 | GR      | europe   | no
    JNB  | FAOR | Johannesburg            | ZA      | africa   | yes
    JOE  | EFJO | Joensuu                 | FI      | europe   | no
    JTR  | LGSR | Santorini               | GR      | europe   | no
    JYV  | EFJY | Jyväskylä               | FI      | europe   | no
    KAJ  | EFKI | Kajaani                 | FI      | europe   | no
    KAO  | EFKS | Kuusamo                 | FI      | europe   | no
    KBL  | OAKB | Kabul                   | AF      | asia     | no
    KBP  | UKBB | Kyiv Boryspil           | UA      | europe   | yes
    KEF  | BIKF | Keflavik                | IS      | europe   | yes
    KEM  | EFKE | Kemi-Tornio             | FI      | europe   | no
    KGS  | LGKO | Kos                     | GR      | europe   | no
    KHI  | OPKC | Karachi                 | PK      | asia     | yes
    KID  | ESMK | Kristianstad            | SE      | europe   | no
    KIN  | MKJP | Kingston                | JM      | namerica | no
    KIR  | EIKY | Kerry                   | IE      | europe   | no
    KIV  | LUKK | Chișinău                | MD      | europe   | no
    KIX  | RJBB | Osaka Kansai            | JP      | asia     | yes
    KKN  | ENKR | Kirkenes                | NO      | europe   | no
    KMG  | ZPPP | Kunming                 | CN      | asia     | no
    KOK  | EFKK | Kokkola-Pietarsaari     | FI      | europe   | no
    KRK  | EPKK | Kraków                  | PL      | europe   | yes
    KRN  | ESNQ | Kiruna                  | SE      | europe   | no
    KRS  | ENCN | Kristiansand            | NO      | europe   | no
    KRT  | HSSS | Khartoum                | SD      | africa   | no
    KSC  | LZKZ | Košice                  | SK      | europe   | no
    KSD  | ESOK | Karlstad                | SE      | europe   | no
    KTM  | VNKT | Kathmandu               | NP      | asia     | no
    KTT  | EFKT | Kittilä                 | FI      | europe   | yes
    KTW  | EPKT | Katowice                | PL      | europe   | no
    KUL  | WMKK | Kuala Lumpur            | MY      | asia     | yes
    KUN  | EYKA | Kaunas                  | LT      | europe   | no
    KUO  | EFKU | Kuopio                  | FI      | europe   | no
    KWI  | OKBK | Kuwait                  | KW      | asia     | no
    KZN  | UWKD | Kazan                   | RU      | europe   | no
    LAS  | KLAS | Las Vegas               | US      | namerica | yes
    LAX  | KLAX | Los Angeles             | US      | namerica | yes
    LBA  | EGNM | Leeds Bradford          | GB      | europe   | no
    LBG  | LFPB | Paris Le Bourget        | FR      | europe   | no
    LCA  | LCLK | Larnaca                 | CY      | europe   | yes
    LCG  | LECO | A Coruña                | ES      | europe   | no
    LCJ  | EPLL | Łódź                    | PL      | europe   | no
    LCY  | EGLC | London City             | GB      | europe   | yes
    LED  | ULLI | St Petersburg           | RU      | europe   | yes
    LEJ  | EDDP | Leipzig/Halle           | DE      | europe   | no
    LGA  | KLGA | New York LaGuardia      | US      | namerica | yes
    LGG  | EBLG | Liège                   | BE      | europe   | no
    LGW  | EGKK | London Gatwick          | GB      | europe   | yes
    LHE  | OPLA | Lahore                  | PK      | asia     | no
    LHR  | EGLL | London Heathrow         | GB      | europe   | yes
    LIL  | LFQQ | Lille                   | FR      | europe   | no
    LIM  | SPJC | Lima                    | PE      | samerica | yes
    LIN  | LIML | Milan Linate            | IT      | europe   | yes
    LIS  | LPPT | Lisbon                  | PT      | europe   | yes
    LJU  | LJLJ | Ljubljana               | SI      | europe   | no
    LLA  | ESPA | Luleå                   | SE      | europe   | no
    LNZ  | LOWL | Linz                    | AT      | europe   | no
    LOS  | DNMM | Lagos                   | NG      | africa   | yes
    LPA  | GCLP | Gran Canaria            | ES      | europe   | no
    LPB  | SLLP | La Paz                  | BO      | samerica | no
    LPP  | EFLP | Lappeenranta            | FI      | europe   | no
    LTN  | EGGW | London Luton            | GB      | europe   | yes
    LUG  | LSZA | Lugano                  | CH      | europe   | no
    LUN  | FLKK | Lusaka                  | ZM      | africa   | no
    LUX  | ELLX | Luxembourg              | LU      | europe   | yes
    LWO  | UKLL | Lviv                    | UA      | europe   | no
    LYR  | ENSB | Svalbard Longyearbyen   | NO      | europe   | no
    LYS  | LFLL | Lyon                    | FR      | europe   | yes
    MAA  | VOMM | Chennai                 | IN      | asia     | no
    MAD  | LEMD | Madrid                  | ES      | europe   | yes
    MAH  | LEMH | Menorca                 | ES      | europe   | no
    MAN  | EGCC | Manchester              | GB      | europe   | yes
    MAO  | SBEG | Manaus                  | BR      | samerica | no
    MBJ  | MKJS | Montego Bay             | JM      | namerica | no
    MCI  | KMCI | Kansas City             | US      | namerica | no
    MCO  | KMCO | Orlando                 | US      | namerica | yes
    MCT  | OOMS | Muscat                  | OM      | asia     | no
    MDE  | SKRG | Medellín                | CO      | samerica | no
    MDW  | KMDW | Chicago Midway          | US      | namerica | no
    MED  | OEMA | Medina                  | SA      | asia     | no
    MEL  | YMML | Melbourne               | AU      | oceania  | yes
    MEM  | KMEM | Memphis                 | US      | namerica | no
    MEX  | MMMX | Mexico City             | MX      | namerica | yes
    MFM  | VMMC | Macau                   | MO      | asia     | no
    MHQ  | EFMA | Mariehamn               | FI      | europe   | no
    MHT  | KMHT | Manchester (NH)         | US      | namerica | no
    MIA  | KMIA | Miami                   | US      | namerica | yes
    MKE  | KMKE | Milwaukee               | US      | namerica | no
    MLA  | LMML | Malta                   | MT      | europe   | yes
    MLE  | VRMM | Malé                    | MV      | asia     | no
    MMX  | ESMS | Malmö                   | SE      | europe   | no
    MNL  | RPLL | Manila                  | PH      | asia     | yes
    MPL  | LFMT | Montpellier             | FR      | europe   | no
    MPM  | FQMA | Maputo                  | MZ      | africa   | no
    MRS  | LFML | Marseille               | FR      | europe   | yes
    MRU  | FIMP | Mauritius               | MU      | africa   | no
    MRV  | URMM | Mineralnye Vody         | RU      | europe   | no
    MSP  | KMSP | Minneapolis-St Paul     | US      | namerica | yes
    MSQ  | UMMS | Minsk                   | BY      | europe   | no
    MST  | EHBK | Maastricht              | NL      | europe   | no
    MSY  | KMSY | New Orleans             | US      | namerica | no
    MTY  | MMMY | Monterrey               | MX      | namerica | no
    MUC  | EDDM | Munich                  | DE      | europe   | yes
    MVD  | SUMU | Montevideo              | UY      | samerica | no
    MXP  | LIMC | Milan Malpensa          | IT      | europe   | yes
    NAN  | NFFN | Nadi                    | FJ      | oceania  | no
    NAP  | LIRN | Naples                  | IT      | europe   | yes
    NAS  | MYNN | Nassau                  | BS      | namerica | no
    NBO  | HKJK | Nairobi                 | KE      | africa   | yes
    NCE  | LFMN | Nice                    | FR      | europe   | yes
    NCL  | EGNT | Newcastle               | GB      | europe   | no
    NGO  | RJGG | Nagoya Chubu            | JP      | asia     | no
    NKG  | ZSNJ | Nanjing                 | CN      | asia     | no
    NOC  | EIKN | Ireland West Knock      | IE      | europe   | no
    NQZ  | UACC | Astana                  | KZ      | asia     | no
    NRN  | EDLV | Weeze                   | DE      | europe   | no
    NRT  | RJAA | Tokyo Narita            | JP      | asia     | yes
    NTE  | LFRS | Nantes                  | FR      | europe   | no
    NUE  | EDDN | Nuremberg               | DE      | europe   | no
    NWI  | EGSH | Norwich                 | GB      | europe   | no
    NYO  | ESKN | Stockholm Skavsta       | SE      | europe   | no
    OAK  | KOAK | Oakland                 | US      | namerica | no
    ODE  | EKOD | Odense                  | DK      | europe   | no
    ODS  | UKOO | Odesa                   | UA      | europe   | no
    OKA  | ROAH | Okinawa Naha            | JP      | asia     | no
    OLB  | LIEO | Olbia                   | IT      | europe   | no
    OMA  | KOMA | Omaha                   | US      | namerica | no
    ONT  | KONT | Ontario                 | US      | namerica | no
    OOL  | YBCG | Gold Coast              | AU      | oceania  | no
    OPO  | LPPR | Porto                   | PT      | europe   | yes
    ORD  | KORD | Chicago O'Hare          | US      | namerica | yes
    ORK  | EICK | Cork                    | IE      | europe   | no
    ORY  | LFPO | Paris Orly              | FR      | europe   | yes
    OSD  | ESNZ | Östersund               | SE      | europe   | no
    OSL  | ENGM | Oslo Gardermoen         | NO      | europe   | yes
    OSR  | LKMT | Ostrava                 | CZ      | europe   | no
    OST  | EBOS | Ostend                  | BE      | europe   | no
    OTP  | LROP | Bucharest               | RO      | europe   | yes
    OUL  | EFOU | Oulu                    | FI      | europe   | yes
    OVB  | UNNT | Novosibirsk             | RU      | asia     | no
    PAD  | EDLP | Paderborn               | DE      | europe   | no
    PBI  | KPBI | Palm Beach              | US      | namerica | no
    PDL  | LPPD | Ponta Delgada           | PT      | europe   | no
    PEK  | ZBAA | Beijing Capital         | CN      | asia     | yes
    PEN  | WMKP | Penang                  | MY      | asia     | no
    PER  | YPPH | Perth                   | AU      | oceania  | yes
    PFO  | LCPH | Paphos                  | CY      | europe   | no
    PHL  | KPHL | Philadelphia            | US      | namerica | yes
    PHX  | KPHX | Phoenix                 | US      | namerica | yes
    PIK  | EGPK | Glasgow Prestwick       | GB      | europe   | no
    PIT  | KPIT | Pittsburgh              | US      | namerica | no
    PKX  | ZBAD | Beijing Daxing          | CN      | asia     | no
    PLQ  | EYPA | Palanga                 | LT      | europe   | no
    PMI  | LEPA | Palma de Mallorca       | ES      | europe   | yes
    PMO  | LICJ | Palermo                 | IT      | europe   | no
    PNH  | VDPP | Phnom Penh              | KH      | asia     | no
    POA  | SBPA | Porto Alegre            | BR      | samerica | no
    POR  | EFPO | Pori                    | FI      | europe   | no
    POS  | TTPP | Port of Spain           | TT      | namerica | no
    POZ  | EPPO | Poznań                  | PL      | europe   | no
    PPT  | NTAA | Tahiti Faa'a            | PF      | oceania  | no
    PRG  | LKPR | Prague                  | CZ      | europe   | yes
    PRN  | BKPR | Pristina                | XK      | europe   | no
    PSA  | LIRP | Pisa                    | IT      | europe   | no
    PTY  | MPTO | Panama Tocumen          | PA      | namerica | yes
    PUJ  | MDPC | Punta Cana              | DO      | namerica | no
    PVD  | KPVD | Providence              | US      | namerica | no
    PVG  | ZSPD | Shanghai Pudong         | CN      | asia     | yes
    PVR  | MMPR | Puerto Vallarta         | MX      | namerica | no
    PWM  | KPWM | Portland (Maine)        | US      | namerica | no
    QVE  | EFUT | Utti                    | FI      | europe   | no
    RAK  | GMMX | Marrakech               | MA      | africa   | no
    RDU  | KRDU | Raleigh-Durham          | US      | namerica | no
    REC  | SBRF | Recife                  | BR      | samerica | no
    RGN  | VYYY | Yangon                  | MM      | asia     | no
    RHO  | LGRP | Rhodes                  | GR      | europe   | no
    RIX  | EVRA | Riga                    | LV      | europe   | yes
    RKV  | BIRK | Reykjavik               | IS      | europe   | no
    RNN  | EKRN | Bornholm                | DK      | europe   | no
    RNO  | KRNO | Reno                    | US      | namerica | no
    RNS  | LFRN | Rennes                  | FR      | europe   | no
    RSW  | KRSW | Fort Myers              | US      | namerica | no
    RTM  | EHRD | Rotterdam               | NL      | europe   | no
    RUH  | OERK | Riyadh                  | SA      | asia     | yes
    RVN  | EFRO | Rovaniemi               | FI      | europe   | yes
    RZE  | EPRZ | Rzeszów                 | PL      | europe   | no
    SAL  | MSLP | San Salvador            | SV      | namerica | no
    SAN  | KSAN | San Diego               | US      | namerica | yes
    SAT  | KSAT | San Antonio             | US      | namerica | no
    SAW  | LTFJ | Istanbul Sabiha Gökçen  | TR      | europe   | yes
    SCL  | SCEL | Santiago                | CL      | samerica | yes
    SCQ  | LEST | Santiago de Compostela  | ES      | europe   | no
    SDF  | KSDF | Louisville              | US      | namerica | no
    SDL  | ESNN | Sundsvall               | SE      | europe   | no
    SDQ  | MDSD | Santo Domingo           | DO      | namerica | no
    SDU  | SBRJ | Rio Santos Dumont       | BR      | samerica | no
    SEA  | KSEA | Seattle-Tacoma          | US      | namerica | yes
    SEN  | EGMC | Southend                | GB      | europe   | no
    SEZ  | FSIA | Seychelles              | SC      | africa   | no
    SFJ  | BGSF | Kangerlussuaq           | GL      | namerica | no
    SFO  | KSFO | San Francisco           | US      | namerica | yes
    SGN  | VVTS | Ho Chi Minh City        | VN      | asia     | no
    SHA  | ZSSS | Shanghai Hongqiao       | CN      | asia     | no
    SHJ  | OMSJ | Sharjah                 | AE      | asia     | no
    SID  | GVAC | Sal                     | CV      | africa   | no
    SIN  | WSSS | Singapore Changi        | SG      | asia     | yes
    SJC  | KSJC | San Jose                | US      | namerica | no
    SJD  | MMSD | Los Cabos               | MX      | namerica | no
    SJJ  | LQSA | Sarajevo                | BA      | europe   | no
    SJO  | MROC | San José (Costa Rica)   | CR      | namerica | no
    SJU  | TJSJ | San Juan                | PR      | namerica | no
    SKG  | LGTS | Thessaloniki            | GR      | europe   | yes
    SKP  | LWSK | Skopje                  | MK      | europe   | no
    SLC  | KSLC | Salt Lake City          | US      | namerica | yes
    SMF  | KSMF | Sacramento              | US      | namerica | no
    SNA  | KSNA | Orange County           | US      | namerica | no
    SNN  | EINN | Shannon                 | IE      | europe   | no
    SOF  | LBSF | Sofia                   | BG      | europe   | yes
    SOT  | EFSO | Sodankylä               | FI      | europe   | no
    SOU  | EGHI | Southampton             | GB      | europe   | no
    SPU  | LDSP | Split                   | HR      | europe   | no
    SSA  | SBSV | Salvador                | BR      | samerica | no
    SSH  | HESH | Sharm el-Sheikh         | EG      | africa   | no
    STL  | KSTL | St Louis                | US      | namerica | no
    STN  | EGSS | London Stansted         | GB      | europe   | yes
    STR  | EDDS | Stuttgart               | DE      | europe   | yes
    SUB  | WARR | Surabaya                | ID      | asia     | no
    SVG  | ENZV | Stavanger               | NO      | europe   | yes
    SVL  | EFSA | Savonlinna              | FI      | europe   | no
    SVO  | UUEE | Moscow Sheremetyevo     | RU      | europe   | yes
    SVQ  | LEZL | Seville                 | ES      | europe   | no
    SVX  | USSS | Yekaterinburg           | RU      | asia     | no
    SXB  | LFST | Strasbourg              | FR      | europe   | no
    SXM  | TNCM | St Maarten              | SX      | namerica | no
    SYD  | YSSY | Sydney                  | AU      | oceania  | yes
    SZG  | LOWS | Salzburg                | AT      | europe   | no
    SZX  | ZGSZ | Shenzhen                | CN      | asia     | no
    SZZ  | EPSC | Szczecin                | PL      | europe   | no
    TAS  | UTTT | Tashkent                | UZ      | asia     | no
    TAY  | EETU | Tartu                   | EE      | europe   | no
    TBS  | UGTB | Tbilisi                 | GE      | europe   | no
    TEB  | KTEB | Teterboro               | US      | namerica | no
    TFN  | GCXO | Tenerife North          | ES      | europe   | no
    TFS  | GCTS | Tenerife South          | ES      | europe   | no
    TFU  | ZUTF | Chengdu Tianfu          | CN      | asia     | no
    TGD  | LYPG | Podgorica               | ME      | europe   | no
    TGM  | LRTM | Târgu Mureș             | RO      | europe   | no
    TGU  | MHTG | Tegucigalpa             | HN      | namerica | no
    THF  | EDDI | Berlin Tempelhof        | DE      | europe   | no
    THR  | OIII | Tehran Mehrabad         | IR      | asia     | no
    TIA  | LATI | Tirana                  | AL      | europe   | no
    TIJ  | MMTJ | Tijuana                 | MX      | namerica | no
    TIV  | LYTV | Tivat                   | ME      | europe   | no
    TKU  | EFTU | Turku                   | FI      | europe   | yes
    TLL  | EETN | Tallinn                 | EE      | europe   | yes
    TLS  | LFBO | Toulouse                | FR      | europe   | yes
    TLV  | LLBG | Tel Aviv                | IL      | europe   | yes
    TMP  | EFTP | Tampere-Pirkkala        | FI      | europe   | yes
    TNR  | FMMI | Antananarivo            | MG      | africa   | no
    TOS  | ENTC | Tromsø                  | NO      | europe   | yes
    TPA  | KTPA | Tampa                   | US      | namerica | no
    TPE  | RCTP | Taipei Taoyuan          | TW      | asia     | yes
    TRD  | ENVA | Trondheim               | NO      | europe   | yes
    TRF  | ENTO | Sandefjord Torp         | NO      | europe   | no
    TRN  | LIMF | Turin                   | IT      | europe   | no
    TSA  | RCSS | Taipei Songshan         | TW      | asia     | no
    TSR  | LRTR | Timișoara               | RO      | europe   | no
    TUN  | DTTA | Tunis                   | TN      | africa   | yes
    TUS  | KTUS | Tucson                  | US      | namerica | no
    TXL  | EDDT | Berlin Tegel            | DE      | europe   | no
    UAK  | BGBW | Narsarsuaq              | GL      | namerica | no
    UIO  | SEQM | Quito                   | EC      | samerica | no
    ULN  | ZMCK | Ulaanbaatar             | MN      | asia     | no
    UME  | ESNU | Umeå                    | SE      | europe   | no
    USH  | SAWH | Ushuaia                 | AR      | samerica | no
    VAA  | EFVA | Vaasa                   | FI      | europe   | no
    VAR  | LBWN | Varna                   | BG      | europe   | no
    VBY  | ESSV | Visby                   | SE      | europe   | no
    VCE  | LIPZ | Venice                  | IT      | europe   | yes
    VCP  | SBKP | Campinas Viracopos      | BR      | samerica | no
    VIE  | LOWW | Vienna                  | AT      | europe   | yes
    VKO  | UUWW | Moscow Vnukovo          | RU      | europe   | no
    VLC  | LEVC | Valencia                | ES      | europe   | no
    VNO  | EYVI | Vilnius                 | LT      | europe   | yes
    VNY  | KVNY | Van Nuys                | US      | namerica | no
    VRN  | LIPX | Verona                  | IT      | europe   | no
    VTE  | VLVT | Vientiane               | LA      | asia     | no
    VVO  | UHWW | Vladivostok             | RU      | asia     | no
    VXO  | ESMX | Växjö                   | SE      | europe   | no
    WAW  | EPWA | Warsaw Chopin           | PL      | europe   | yes
    WLG  | NZWN | Wellington              | NZ      | oceania  | no
    WMI  | EPMO | Warsaw Modlin           | PL      | europe   | no
    WRO  | EPWR | Wrocław                 | PL      | europe   | no
    WUH  | ZHHH | Wuhan                   | CN      | asia     | no
    XIY  | ZLXY | Xi'an                   | CN      | asia     | no
    YEG  | CYEG | Edmonton                | CA      | namerica | no
    YFB  | CYFB | Iqaluit                 | CA      | namerica | no
    YHZ  | CYHZ | Halifax                 | CA      | namerica | no
    YOW  | CYOW | Ottawa                  | CA      | namerica | no
    YQB  | CYQB | Québec City             | CA      | namerica | no
    YQR  | CYQR | Regina                  | CA      | namerica | no
    YTZ  | CYTZ | Toronto City            | CA      | namerica | no
    YUL  | CYUL | Montréal-Trudeau        | CA      | namerica | yes
    YVR  | CYVR | Vancouver               | CA      | namerica | yes
    YWG  | CYWG | Winnipeg                | CA      | namerica | no
    YXE  | CYXE | Saskatoon               | CA      | namerica | no
    YYC  | CYYC | Calgary                 | CA      | namerica | yes
    YYJ  | CYYJ | Victoria                | CA      | namerica | no
    YYT  | CYYT | St John's               | CA      | namerica | no
    YYZ  | CYYZ | Toronto Pearson         | CA      | namerica | yes
    ZAG  | LDZA | Zagreb                  | HR      | europe   | yes
    ZQN  | NZQN | Queenstown              | NZ      | oceania  | no
    ZRH  | LSZH | Zurich                  | CH      | europe   | yes
    ZTH  | LGZA | Zakynthos               | GR      | europe   | no
  `),
});
