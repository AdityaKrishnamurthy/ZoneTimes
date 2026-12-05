'use strict';

/* =====================================================================
   DATA
   ===================================================================== */

// Reference guide. Every city on a card shares that card's offsets all year (including DST
// rules). A trailing "(qualifier)" in abbr applies to every abbreviation on the card.
// Order: Universal, Europe, Africa, Middle East, Asia, Oceania, Americas.
const TZ_REFERENCE = [
  { abbr: "UTC", name: "Coordinated Universal Time", offset: "UTC+0:00", country: "Global standard · also Iceland & West Africa (GMT, no DST)", cities: ["Reykjavik", "Accra", "Dakar", "Abidjan", "Bamako", "Conakry", "Freetown", "Monrovia", "Lomé", "Ouagadougou"], zone: "UTC" },

  // ---- Europe ----
  { abbr: "GMT / BST", name: "Greenwich Mean Time / British Summer Time", offset: "UTC+0:00 / UTC+1:00", country: "United Kingdom", cities: ["London", "Manchester", "Birmingham", "Liverpool", "Leeds", "Bristol", "Edinburgh", "Glasgow", "Cardiff", "Belfast"], zone: "Europe/London" },
  { abbr: "GMT / IST (Ireland)", name: "Irish Standard Time", offset: "UTC+0:00 / UTC+1:00", country: "Ireland", cities: ["Dublin", "Cork", "Galway", "Limerick"], zone: "Europe/Dublin" },
  { abbr: "WET / WEST", name: "Western European Time", offset: "UTC+0:00 / UTC+1:00", country: "Portugal, Canary Islands (Spain) & Faroe Islands", cities: ["Lisbon", "Porto", "Faro", "Funchal", "Las Palmas", "Santa Cruz de Tenerife", "Tórshavn"], zone: "Europe/Lisbon" },
  { abbr: "CET / CEST", name: "Central European Time", offset: "UTC+1:00 / UTC+2:00", country: "Germany, France, Italy, Spain, Netherlands, Belgium, Switzerland, Austria, Poland, Nordics & Balkans", cities: ["Berlin", "Paris", "Rome", "Madrid", "Amsterdam", "Brussels", "Vienna", "Zurich", "Geneva", "Stockholm", "Oslo", "Copenhagen", "Warsaw", "Prague", "Budapest", "Belgrade", "Zagreb", "Munich", "Frankfurt", "Hamburg", "Milan", "Barcelona", "Luxembourg", "Monaco"], zone: "Europe/Berlin" },
  { abbr: "EET / EEST", name: "Eastern European Time", offset: "UTC+2:00 / UTC+3:00", country: "Greece, Finland, Ukraine, Romania, Bulgaria, Cyprus & the Baltics", cities: ["Athens", "Thessaloniki", "Helsinki", "Kyiv", "Odesa", "Lviv", "Bucharest", "Sofia", "Nicosia", "Riga", "Vilnius", "Tallinn"], zone: "Europe/Athens" },
  { abbr: "KALT", name: "Kaliningrad Time", offset: "UTC+2:00", country: "Russia (Kaliningrad)", cities: ["Kaliningrad"], zone: "Europe/Kaliningrad" },
  { abbr: "MSK", name: "Moscow Standard Time", offset: "UTC+3:00", country: "Western Russia & Belarus", cities: ["Moscow", "Saint Petersburg", "Kazan", "Nizhny Novgorod", "Volgograd", "Voronezh", "Rostov-on-Don", "Sochi", "Minsk"], zone: "Europe/Moscow" },
  { abbr: "TRT", name: "Turkey Time", offset: "UTC+3:00", country: "Turkey", cities: ["Istanbul", "Ankara", "Izmir", "Antalya", "Bursa"], zone: "Europe/Istanbul" },
  { abbr: "SAMT", name: "Samara Time", offset: "UTC+4:00", country: "Russia (Samara, Udmurtia, Saratov, Ulyanovsk, Astrakhan)", cities: ["Samara", "Izhevsk", "Saratov", "Ulyanovsk", "Astrakhan"], zone: "Europe/Samara" },

  // ---- Africa ----
  { abbr: "WEST (Morocco)", name: "Morocco Time", offset: "UTC+1:00 (UTC+0:00 during Ramadan)", country: "Morocco", cities: ["Casablanca", "Rabat", "Marrakesh", "Fez", "Tangier"], zone: "Africa/Casablanca" },
  { abbr: "WAT", name: "West Africa Time", offset: "UTC+1:00", country: "Nigeria, Angola, Cameroon, DR Congo (west), Niger, Chad · Algeria & Tunisia (CET, no DST)", cities: ["Lagos", "Abuja", "Kano", "Kinshasa", "Luanda", "Douala", "Yaoundé", "Niamey", "N'Djamena", "Algiers", "Tunis"], zone: "Africa/Lagos" },
  { abbr: "CAT", name: "Central Africa Time", offset: "UTC+2:00", country: "Mozambique, Zimbabwe, Zambia, Malawi, Botswana, Namibia, Rwanda, Burundi, DR Congo (east), Sudan & South Sudan", cities: ["Maputo", "Harare", "Lusaka", "Lilongwe", "Gaborone", "Windhoek", "Kigali", "Bujumbura", "Lubumbashi", "Khartoum", "Juba"], zone: "Africa/Maputo" },
  { abbr: "SAST", name: "South Africa Standard Time", offset: "UTC+2:00", country: "South Africa, Lesotho & Eswatini", cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Gqeberha", "Maseru", "Mbabane"], zone: "Africa/Johannesburg" },
  { abbr: "EET / EEST (Egypt)", name: "Eastern European Time (Egypt)", offset: "UTC+2:00 / UTC+3:00", country: "Egypt (DST dates differ from Europe)", cities: ["Cairo", "Alexandria", "Giza", "Luxor"], zone: "Africa/Cairo" },
  { abbr: "EAT", name: "East Africa Time", offset: "UTC+3:00", country: "Kenya, Ethiopia, Tanzania, Uganda, Somalia, Djibouti, Eritrea & Madagascar", cities: ["Nairobi", "Mombasa", "Addis Ababa", "Dar es Salaam", "Kampala", "Mogadishu", "Djibouti", "Asmara", "Antananarivo"], zone: "Africa/Nairobi" },

  // ---- Middle East & Caucasus ----
  { abbr: "IST / IDT (Israel)", name: "Israel Standard Time", offset: "UTC+2:00 / UTC+3:00", country: "Israel", cities: ["Jerusalem", "Tel Aviv", "Haifa"], zone: "Asia/Jerusalem" },
  { abbr: "AST (Arabia)", name: "Arabia Standard Time", offset: "UTC+3:00", country: "Saudi Arabia, Qatar, Kuwait, Bahrain, Iraq, Yemen, Jordan & Syria", cities: ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Doha", "Kuwait City", "Manama", "Baghdad", "Basra", "Sana'a", "Amman", "Damascus"], zone: "Asia/Riyadh" },
  { abbr: "IRST", name: "Iran Standard Time", offset: "UTC+3:30", country: "Iran (no DST)", cities: ["Tehran", "Mashhad", "Isfahan", "Shiraz", "Tabriz"], zone: "Asia/Tehran" },
  { abbr: "GST", name: "Gulf Standard Time", offset: "UTC+4:00", country: "UAE & Oman", cities: ["Dubai", "Abu Dhabi", "Sharjah", "Muscat"], zone: "Asia/Dubai" },
  { abbr: "AZT / GET / AMT (Caucasus)", name: "Azerbaijan, Georgia & Armenia Time", offset: "UTC+4:00", country: "Azerbaijan, Georgia & Armenia", cities: ["Baku", "Tbilisi", "Yerevan"], zone: "Asia/Baku" },
  { abbr: "MUT / SCT / RET", name: "Mauritius, Seychelles & Réunion Time", offset: "UTC+4:00", country: "Mauritius, Seychelles & Réunion (France)", cities: ["Port Louis", "Victoria (Seychelles)", "Saint-Denis"], zone: "Indian/Mauritius" },
  { abbr: "AFT", name: "Afghanistan Time", offset: "UTC+4:30", country: "Afghanistan", cities: ["Kabul", "Kandahar", "Herat"], zone: "Asia/Kabul" },

  // ---- Asia ----
  { abbr: "PKT", name: "Pakistan Standard Time", offset: "UTC+5:00", country: "Pakistan", cities: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Peshawar", "Multan"], zone: "Asia/Karachi" },
  { abbr: "UZT / KZT / MVT", name: "Uzbekistan, Kazakhstan & Maldives Time", offset: "UTC+5:00", country: "Uzbekistan, Kazakhstan, Tajikistan, Turkmenistan & Maldives", cities: ["Tashkent", "Samarkand", "Almaty", "Astana", "Shymkent", "Dushanbe", "Ashgabat", "Malé"], zone: "Asia/Tashkent" },
  { abbr: "YEKT", name: "Yekaterinburg Time", offset: "UTC+5:00", country: "Russia (Urals)", cities: ["Yekaterinburg", "Chelyabinsk", "Ufa", "Perm", "Tyumen"], zone: "Asia/Yekaterinburg" },
  { abbr: "IST", name: "India Standard Time", offset: "UTC+5:30", country: "India", cities: ["Kolkata", "New Delhi", "Mumbai", "Bengaluru", "Chennai", "Hyderabad", "Ahmedabad", "Pune", "Jaipur", "Surat", "Lucknow", "Chandigarh", "Kochi", "Indore", "Nagpur", "Patna", "Guwahati"], zone: "Asia/Kolkata" },
  { abbr: "SLST", name: "Sri Lanka Standard Time", offset: "UTC+5:30", country: "Sri Lanka", cities: ["Colombo", "Kandy", "Galle"], zone: "Asia/Colombo" },
  { abbr: "NPT", name: "Nepal Time", offset: "UTC+5:45", country: "Nepal", cities: ["Kathmandu", "Pokhara", "Lalitpur"], zone: "Asia/Kathmandu" },
  { abbr: "BST / BTT / KGT (Bangladesh)", name: "Bangladesh, Bhutan & Kyrgyzstan Time", offset: "UTC+6:00", country: "Bangladesh, Bhutan & Kyrgyzstan", cities: ["Dhaka", "Chittagong", "Khulna", "Sylhet", "Thimphu", "Bishkek"], zone: "Asia/Dhaka" },
  { abbr: "OMST", name: "Omsk Time", offset: "UTC+6:00", country: "Russia (Omsk)", cities: ["Omsk"], zone: "Asia/Omsk" },
  { abbr: "MMT", name: "Myanmar Time", offset: "UTC+6:30", country: "Myanmar", cities: ["Yangon", "Mandalay", "Naypyidaw"], zone: "Asia/Yangon" },
  { abbr: "ICT", name: "Indochina Time", offset: "UTC+7:00", country: "Thailand, Vietnam, Cambodia & Laos", cities: ["Bangkok", "Chiang Mai", "Phuket", "Hanoi", "Ho Chi Minh City", "Da Nang", "Phnom Penh", "Vientiane"], zone: "Asia/Bangkok" },
  { abbr: "WIB", name: "Western Indonesia Time", offset: "UTC+7:00", country: "Indonesia (Java & Sumatra)", cities: ["Jakarta", "Surabaya", "Bandung", "Medan", "Semarang", "Palembang"], zone: "Asia/Jakarta" },
  { abbr: "KRAT", name: "Krasnoyarsk Time", offset: "UTC+7:00", country: "Russia (Siberia)", cities: ["Novosibirsk", "Krasnoyarsk", "Barnaul", "Tomsk", "Kemerovo"], zone: "Asia/Krasnoyarsk" },
  { abbr: "CST (China)", name: "China Standard Time", offset: "UTC+8:00", country: "China (one time zone nationwide)", cities: ["Beijing", "Shanghai", "Shenzhen", "Guangzhou", "Chengdu", "Wuhan", "Hangzhou", "Xi'an", "Tianjin", "Chongqing", "Nanjing", "Harbin"], zone: "Asia/Shanghai" },
  { abbr: "HKT", name: "Hong Kong Time", offset: "UTC+8:00", country: "Hong Kong & Macau", cities: ["Hong Kong", "Kowloon", "Macau"], zone: "Asia/Hong_Kong" },
  { abbr: "CST (Taiwan)", name: "Taiwan Standard Time", offset: "UTC+8:00", country: "Taiwan", cities: ["Taipei", "Kaohsiung", "Taichung", "Tainan"], zone: "Asia/Taipei" },
  { abbr: "SGT", name: "Singapore Time", offset: "UTC+8:00", country: "Singapore", cities: ["Singapore"], zone: "Asia/Singapore" },
  { abbr: "MYT", name: "Malaysia Time", offset: "UTC+8:00", country: "Malaysia", cities: ["Kuala Lumpur", "George Town", "Johor Bahru", "Kota Kinabalu", "Kuching"], zone: "Asia/Kuala_Lumpur" },
  { abbr: "PHT", name: "Philippine Time", offset: "UTC+8:00", country: "Philippines", cities: ["Manila", "Quezon City", "Cebu City", "Davao City"], zone: "Asia/Manila" },
  { abbr: "WITA", name: "Central Indonesia Time", offset: "UTC+8:00", country: "Indonesia (Bali, Sulawesi, East Kalimantan)", cities: ["Denpasar", "Bali", "Makassar", "Balikpapan", "Mataram"], zone: "Asia/Makassar" },
  { abbr: "ULAT", name: "Ulaanbaatar Time", offset: "UTC+8:00", country: "Mongolia", cities: ["Ulaanbaatar"], zone: "Asia/Ulaanbaatar" },
  { abbr: "IRKT", name: "Irkutsk Time", offset: "UTC+8:00", country: "Russia (Irkutsk, Buryatia)", cities: ["Irkutsk", "Ulan-Ude", "Bratsk"], zone: "Asia/Irkutsk" },
  { abbr: "JST", name: "Japan Standard Time", offset: "UTC+9:00", country: "Japan", cities: ["Tokyo", "Osaka", "Yokohama", "Kyoto", "Nagoya", "Sapporo", "Fukuoka", "Kobe", "Hiroshima"], zone: "Asia/Tokyo" },
  { abbr: "KST", name: "Korea Standard Time", offset: "UTC+9:00", country: "South Korea & North Korea", cities: ["Seoul", "Busan", "Incheon", "Daegu", "Daejeon", "Pyongyang"], zone: "Asia/Seoul" },
  { abbr: "WIT", name: "Eastern Indonesia Time", offset: "UTC+9:00", country: "Indonesia (Papua & Maluku)", cities: ["Jayapura", "Ambon", "Sorong"], zone: "Asia/Jayapura" },
  { abbr: "YAKT", name: "Yakutsk Time", offset: "UTC+9:00", country: "Russia (Yakutia, Zabaykalsky, Amur)", cities: ["Yakutsk", "Chita", "Blagoveshchensk"], zone: "Asia/Yakutsk" },
  { abbr: "VLAT", name: "Vladivostok Time", offset: "UTC+10:00", country: "Russia (Primorye, Khabarovsk)", cities: ["Vladivostok", "Khabarovsk"], zone: "Asia/Vladivostok" },
  { abbr: "MAGT", name: "Magadan Time", offset: "UTC+11:00", country: "Russia (Magadan, Sakhalin)", cities: ["Magadan", "Yuzhno-Sakhalinsk"], zone: "Asia/Magadan" },
  { abbr: "PETT", name: "Kamchatka Time", offset: "UTC+12:00", country: "Russia (Kamchatka, Chukotka)", cities: ["Petropavlovsk-Kamchatsky", "Anadyr"], zone: "Asia/Kamchatka" },

  // ---- Oceania ----
  { abbr: "AWST", name: "Australian Western Standard Time", offset: "UTC+8:00", country: "Australia (Western Australia)", cities: ["Perth", "Fremantle"], zone: "Australia/Perth" },
  { abbr: "ACST / ACDT", name: "Australian Central Time", offset: "UTC+9:30 / UTC+10:30", country: "Australia (South Australia)", cities: ["Adelaide", "Broken Hill"], zone: "Australia/Adelaide" },
  { abbr: "ACST (NT)", name: "Australian Central Standard Time (no DST)", offset: "UTC+9:30", country: "Australia (Northern Territory)", cities: ["Darwin", "Alice Springs"], zone: "Australia/Darwin" },
  { abbr: "AEST / AEDT", name: "Australian Eastern Time", offset: "UTC+10:00 / UTC+11:00", country: "Australia (NSW, Victoria, ACT, Tasmania)", cities: ["Sydney", "Melbourne", "Canberra", "Hobart", "Newcastle", "Wollongong"], zone: "Australia/Sydney" },
  { abbr: "AEST (Queensland)", name: "Australian Eastern Standard Time (no DST)", offset: "UTC+10:00", country: "Australia (Queensland)", cities: ["Brisbane", "Gold Coast", "Sunshine Coast", "Townsville", "Cairns"], zone: "Australia/Brisbane" },
  { abbr: "ChST / PGT", name: "Chamorro & Papua New Guinea Time", offset: "UTC+10:00", country: "Guam, Northern Mariana Islands & Papua New Guinea", cities: ["Hagåtña", "Saipan", "Port Moresby", "Lae"], zone: "Pacific/Guam" },
  { abbr: "SBT / NCT / VUT", name: "Solomon Islands, New Caledonia & Vanuatu Time", offset: "UTC+11:00", country: "Solomon Islands, New Caledonia (France) & Vanuatu", cities: ["Honiara", "Nouméa", "Port Vila"], zone: "Pacific/Guadalcanal" },
  { abbr: "NZST / NZDT", name: "New Zealand Time", offset: "UTC+12:00 / UTC+13:00", country: "New Zealand", cities: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Dunedin", "Queenstown"], zone: "Pacific/Auckland" },
  { abbr: "FJT / MHT", name: "Fiji & Marshall Islands Time", offset: "UTC+12:00", country: "Fiji & Marshall Islands", cities: ["Suva", "Nadi", "Majuro"], zone: "Pacific/Fiji" },
  { abbr: "TOT / WST", name: "Tonga & Samoa Time", offset: "UTC+13:00", country: "Tonga & Samoa", cities: ["Nukuʻalofa", "Apia"], zone: "Pacific/Tongatapu" },
  { abbr: "LINT", name: "Line Islands Time", offset: "UTC+14:00", country: "Kiribati (Line Islands), the first place to see each new day", cities: ["Kiritimati"], zone: "Pacific/Kiritimati" },

  // ---- Americas ----
  { abbr: "SST", name: "Samoa Standard Time (American Samoa)", offset: "UTC-11:00", country: "American Samoa & Niue", cities: ["Pago Pago", "Alofi"], zone: "Pacific/Pago_Pago" },
  { abbr: "HST / TAHT", name: "Hawaii-Aleutian Standard Time", offset: "UTC-10:00", country: "Hawaii (USA) & Tahiti (French Polynesia)", cities: ["Honolulu", "Hilo", "Kailua", "Papeete"], zone: "Pacific/Honolulu" },
  { abbr: "AKST / AKDT", name: "Alaska Time", offset: "UTC-9:00 / UTC-8:00", country: "United States (Alaska)", cities: ["Anchorage", "Fairbanks", "Juneau"], zone: "America/Anchorage" },
  { abbr: "PST / PDT", name: "Pacific Time", offset: "UTC-8:00 / UTC-7:00", country: "United States, Canada & Mexico (Baja California)", cities: ["Los Angeles", "San Francisco", "Seattle", "San Diego", "San Jose", "Portland", "Las Vegas", "Sacramento", "Vancouver", "Tijuana"], zone: "America/Los_Angeles" },
  { abbr: "MST / MDT", name: "Mountain Time", offset: "UTC-7:00 / UTC-6:00", country: "United States, Canada & Mexico (Ciudad Juárez)", cities: ["Denver", "Salt Lake City", "Albuquerque", "El Paso", "Boise", "Calgary", "Edmonton", "Ciudad Juárez"], zone: "America/Denver" },
  { abbr: "MST (Arizona)", name: "Mountain Standard Time (no DST)", offset: "UTC-7:00", country: "Arizona (USA) · Sonora & Sinaloa (Mexico)", cities: ["Phoenix", "Tucson", "Mesa", "Scottsdale", "Hermosillo", "Mazatlán"], zone: "America/Phoenix" },
  { abbr: "CST / CDT", name: "Central Time (US & Canada)", offset: "UTC-6:00 / UTC-5:00", country: "United States & Canada (Manitoba)", cities: ["Chicago", "Houston", "Dallas", "Austin", "San Antonio", "Minneapolis", "New Orleans", "St. Louis", "Kansas City", "Nashville", "Memphis", "Milwaukee", "Oklahoma City", "Winnipeg"], zone: "America/Chicago" },
  { abbr: "CST (Mexico)", name: "Central Standard Time (no DST)", offset: "UTC-6:00", country: "Mexico, Central America & Saskatchewan (Canada)", cities: ["Mexico City", "Guadalajara", "Monterrey", "Puebla", "Guatemala City", "San Salvador", "Tegucigalpa", "Managua", "San José", "Regina", "Saskatoon"], zone: "America/Mexico_City" },
  { abbr: "EST / EDT", name: "Eastern Time", offset: "UTC-5:00 / UTC-4:00", country: "United States, Canada & Bahamas", cities: ["New York", "Washington D.C.", "Boston", "Philadelphia", "Miami", "Atlanta", "Detroit", "Charlotte", "Orlando", "Pittsburgh", "Indianapolis", "Toronto", "Montreal", "Ottawa", "Quebec City", "Nassau"], zone: "America/New_York" },
  { abbr: "CST / CDT (Cuba)", name: "Cuba Time", offset: "UTC-5:00 / UTC-4:00", country: "Cuba", cities: ["Havana", "Santiago de Cuba"], zone: "America/Havana" },
  { abbr: "EST (no DST)", name: "Eastern Standard Time (no DST)", offset: "UTC-5:00", country: "Panama, Jamaica & Quintana Roo (Mexico)", cities: ["Panama City", "Kingston", "Cancún"], zone: "America/Panama" },
  { abbr: "COT / PET / ECT", name: "Colombia, Peru & Ecuador Time", offset: "UTC-5:00", country: "Colombia, Peru & Ecuador (mainland)", cities: ["Bogotá", "Medellín", "Cali", "Lima", "Arequipa", "Quito", "Guayaquil"], zone: "America/Bogota" },
  { abbr: "ACT (Acre)", name: "Acre Time", offset: "UTC-5:00", country: "Brazil (Acre)", cities: ["Rio Branco"], zone: "America/Rio_Branco" },
  { abbr: "AST / ADT", name: "Atlantic Time", offset: "UTC-4:00 / UTC-3:00", country: "Canada (Maritimes) & Bermuda", cities: ["Halifax", "Moncton", "Fredericton", "Saint John", "Charlottetown", "Bermuda"], zone: "America/Halifax" },
  { abbr: "AST (Caribbean)", name: "Atlantic Standard Time (no DST)", offset: "UTC-4:00", country: "Puerto Rico, Dominican Republic, Trinidad & Tobago, Barbados & Eastern Caribbean", cities: ["San Juan", "Santo Domingo", "Port of Spain", "Bridgetown", "Castries", "Willemstad"], zone: "America/Puerto_Rico" },
  { abbr: "VET / BOT / GYT", name: "Venezuela, Bolivia & Guyana Time", offset: "UTC-4:00", country: "Venezuela, Bolivia & Guyana", cities: ["Caracas", "Maracaibo", "La Paz", "Santa Cruz de la Sierra", "Georgetown"], zone: "America/Caracas" },
  { abbr: "AMT (Amazon)", name: "Amazon Time", offset: "UTC-4:00", country: "Brazil (Amazonas, Mato Grosso, Rondônia, Roraima)", cities: ["Manaus", "Cuiabá", "Porto Velho", "Boa Vista"], zone: "America/Manaus" },
  { abbr: "CLT / CLST", name: "Chile Time", offset: "UTC-4:00 / UTC-3:00", country: "Chile (mainland; DST in the southern summer)", cities: ["Santiago", "Valparaíso", "Concepción"], zone: "America/Santiago" },
  { abbr: "NST / NDT", name: "Newfoundland Time", offset: "UTC-3:30 / UTC-2:30", country: "Canada (Newfoundland)", cities: ["St. John's", "Corner Brook"], zone: "America/St_Johns" },
  { abbr: "BRT", name: "Brasília Time", offset: "UTC-3:00", country: "Brazil (most of the population)", cities: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Fortaleza", "Belo Horizonte", "Recife", "Porto Alegre", "Curitiba"], zone: "America/Sao_Paulo" },
  { abbr: "ART / UYT / SRT", name: "Argentina, Uruguay & Suriname Time", offset: "UTC-3:00", country: "Argentina, Uruguay & Suriname", cities: ["Buenos Aires", "Córdoba", "Rosario", "Mendoza", "Montevideo", "Paramaribo"], zone: "America/Argentina/Buenos_Aires" },
  { abbr: "FNT", name: "Fernando de Noronha Time", offset: "UTC-2:00", country: "Brazil (Atlantic islands)", cities: ["Fernando de Noronha"], zone: "America/Noronha" },
  { abbr: "AZOT / AZOST", name: "Azores Time", offset: "UTC-1:00 / UTC+0:00", country: "Portugal (Azores)", cities: ["Ponta Delgada"], zone: "Atlantic/Azores" },
  { abbr: "CVT", name: "Cape Verde Time", offset: "UTC-1:00", country: "Cape Verde", cities: ["Praia", "Mindelo"], zone: "Atlantic/Cape_Verde" }
];

const THEMES = [
  { group: "Dark", slug: "", name: "Slate", swatch: ["#0f0f1a", "#1a1a2e", "#6366f1"] },
  { group: "Dark", slug: "theme-forest-eclipse", name: "Forest Eclipse", swatch: ["#061a16", "#0a241d", "#34c796"] },
  { group: "Light", slug: "", name: "Cloud", swatch: ["#f0f4f8", "#e2e8f0", "#4f46e5"] },
  { group: "Light", slug: "theme-mint-glass", name: "Mint Glass", swatch: ["#eaf7f3", "#f4faf7", "#0f7a65"] }
];

// Friendly card/search labels.
const KNOWN_LABELS = {
  "UTC": "UTC – Universal Time",
  "Etc/GMT": "GMT – Greenwich Mean Time",
  "America/New_York": "New York, USA",
  "America/Los_Angeles": "Los Angeles, USA",
  "America/Chicago": "Chicago, USA",
  "America/Denver": "Denver, USA",
  "America/Phoenix": "Phoenix, USA",
  "America/Toronto": "Toronto, Canada",
  "America/Vancouver": "Vancouver, Canada",
  "America/Halifax": "Halifax, Canada",
  "America/Anchorage": "Anchorage, Alaska",
  "America/Mexico_City": "Mexico City, Mexico",
  "America/Sao_Paulo": "São Paulo, Brazil",
  "America/Argentina/Buenos_Aires": "Buenos Aires, Argentina",
  "America/Bogota": "Bogotá, Colombia",
  "America/Lima": "Lima, Peru",
  "America/Santiago": "Santiago, Chile",
  "Europe/London": "London, UK",
  "Europe/Dublin": "Dublin, Ireland",
  "Europe/Lisbon": "Lisbon, Portugal",
  "Europe/Paris": "Paris, France",
  "Europe/Berlin": "Berlin, Germany",
  "Europe/Madrid": "Madrid, Spain",
  "Europe/Rome": "Rome, Italy",
  "Europe/Amsterdam": "Amsterdam, Netherlands",
  "Europe/Zurich": "Zurich, Switzerland",
  "Europe/Stockholm": "Stockholm, Sweden",
  "Europe/Athens": "Athens, Greece",
  "Europe/Istanbul": "Istanbul, Turkey",
  "Europe/Moscow": "Moscow, Russia",
  "Africa/Cairo": "Cairo, Egypt",
  "Africa/Johannesburg": "Johannesburg, South Africa",
  "Africa/Lagos": "Lagos, Nigeria",
  "Africa/Nairobi": "Nairobi, Kenya",
  "Asia/Dubai": "Dubai, UAE",
  "Asia/Riyadh": "Riyadh, Saudi Arabia",
  "Asia/Qatar": "Doha, Qatar",
  "Asia/Kuwait": "Kuwait City, Kuwait",
  "Asia/Karachi": "Karachi, Pakistan",
  "Asia/Kolkata": "Kolkata, India",
  "Asia/Kathmandu": "Kathmandu, Nepal",
  "Asia/Dhaka": "Dhaka, Bangladesh",
  "Asia/Bangkok": "Bangkok, Thailand",
  "Asia/Jakarta": "Jakarta, Indonesia",
  "Asia/Singapore": "Singapore",
  "Asia/Hong_Kong": "Hong Kong",
  "Asia/Shanghai": "Shanghai, China",
  "Asia/Manila": "Manila, Philippines",
  "Asia/Seoul": "Seoul, South Korea",
  "Asia/Tokyo": "Tokyo, Japan",
  "Australia/Perth": "Perth, Australia",
  "Australia/Adelaide": "Adelaide, Australia",
  "Australia/Darwin": "Darwin, Australia",
  "Australia/Brisbane": "Brisbane, Australia",
  "Australia/Sydney": "Sydney, Australia",
  "Australia/Melbourne": "Melbourne, Australia",
  "Pacific/Auckland": "Auckland, New Zealand",
  "Pacific/Honolulu": "Honolulu, Hawaii"
};

// Default clocks, in order. Your local zone is added first at runtime.
const DEFAULT_CLOCKS = [
  { zone: "UTC", label: "UTC – Universal Time" },
  { zone: "Etc/GMT", label: "GMT – Greenwich Mean Time" },
  { zone: "America/New_York", label: "New York, USA" },
  { zone: "Europe/London", label: "London, UK" },
  { zone: "Asia/Tokyo", label: "Tokyo, Japan" },
  { zone: "Asia/Shanghai", label: "Beijing, China" },
  { zone: "Europe/Berlin", label: "Berlin, Germany" }
];

// Extra search keywords. Guide cities and abbreviations are added automatically.
const ZONE_ALIASES = {
  "Asia/Kolkata": ["calcutta", "india", "indian standard time", "delhi", "bangalore"],
  "UTC": ["utc", "gmt", "zulu", "z", "universal", "coordinated universal time"],
  "America/New_York": ["nyc", "new york city", "eastern", "eastern time", "washington", "usa"],
  "America/Los_Angeles": ["la", "pacific", "pacific time", "california"],
  "America/Chicago": ["central", "central time", "texas"],
  "America/Denver": ["mountain", "mountain time", "colorado"],
  "America/Phoenix": ["arizona"],
  "America/Halifax": ["atlantic", "atlantic time", "nova scotia"],
  "America/Anchorage": ["alaska", "alaska time"],
  "Pacific/Honolulu": ["hawaii", "hawaii time"],
  "Europe/London": ["uk", "united kingdom", "england", "britain", "great britain", "british", "greenwich", "scotland", "wales"],
  "Europe/Dublin": ["ireland"],
  "Europe/Lisbon": ["portugal"],
  "Atlantic/Reykjavik": ["reykjavik", "iceland"],
  "Europe/Paris": ["france", "marseille", "lyon"],
  "Europe/Berlin": ["germany", "deutschland", "hamburg", "cologne"],
  "Europe/Moscow": ["russia", "moscow time"],
  "Asia/Dubai": ["uae", "united arab emirates", "gulf"],
  "Asia/Muscat": ["oman"],
  "Asia/Riyadh": ["saudi arabia", "ksa", "saudi", "medina", "arabia"],
  "Asia/Qatar": ["doha", "qatar"],
  "Asia/Kuwait": ["kuwait", "kuwait city"],
  "Asia/Bahrain": ["bahrain", "manama"],
  "Asia/Baghdad": ["iraq"],
  "Asia/Shanghai": ["china", "chinese", "prc"],
  "Asia/Tokyo": ["japan"],
  "Asia/Singapore": ["sg"],
  "Asia/Seoul": ["korea", "south korea"],
  "Australia/Sydney": ["australia", "new south wales", "nsw"],
  "Australia/Melbourne": ["victoria"],
  "Australia/Brisbane": ["queensland"],
  "Australia/Adelaide": ["south australia"],
  "Australia/Darwin": ["northern territory"],
  "Australia/Perth": ["western australia"],
  "Pacific/Auckland": ["new zealand", "nz"],
  "Africa/Cairo": ["egypt"],
  "Europe/Athens": ["greece"],
  "Europe/Helsinki": ["finland"],
  "Europe/Kyiv": ["kyiv", "kiev", "ukraine"],
  "Europe/Bucharest": ["romania"],
  "Africa/Johannesburg": ["south africa", "sa"],
  "America/Mexico_City": ["mexico"],
  "America/Toronto": ["canada", "ontario"],
  "America/Vancouver": ["british columbia", "bc"],
  "Asia/Bangkok": ["thailand", "ict"],
  "Asia/Jakarta": ["indonesia", "wib"],
  "Asia/Karachi": ["pakistan"],
  "Asia/Manila": ["philippines", "pht"],
  "Asia/Kathmandu": ["nepal"],
  "Asia/Yangon": ["myanmar", "burma", "rangoon"],
  "Asia/Tehran": ["iran", "irst"],
  "Asia/Jerusalem": ["israel", "tel aviv", "jerusalem"],
  "Asia/Dhaka": ["bangladesh"],
  "Asia/Taipei": ["taiwan"],
  "Asia/Ho_Chi_Minh": ["vietnam", "saigon", "ho chi minh city", "hanoi"],
  "Asia/Kuala_Lumpur": ["malaysia"],
  "Pacific/Fiji": ["fiji"],
  "Pacific/Tahiti": ["tahiti", "french polynesia"],
  "Pacific/Guam": ["guam"],
  "Pacific/Easter": ["easter island", "rapa nui"],
  "America/Argentina/Buenos_Aires": ["argentina"],
  "America/Santiago": ["chile"],
  "America/Lima": ["peru"],
  "America/Bogota": ["colombia"],
  "Europe/Rome": ["italy"],
  "Europe/Madrid": ["spain"],
  "Europe/Amsterdam": ["netherlands", "holland"],
  "Europe/Stockholm": ["sweden"],
  "Europe/Zurich": ["switzerland"],
  "Europe/Istanbul": ["turkey", "türkiye"],
  "Africa/Lagos": ["nigeria", "wat"],
  "Africa/Nairobi": ["kenya", "eat"],
  "Africa/Casablanca": ["morocco"],
  "America/St_Johns": ["st johns", "newfoundland", "nst", "ndt"]
};

// Primary meaning of each abbreviation (used when typed directly).
const ABBR_MAP = {
  "IST": "Asia/Kolkata", "JST": "Asia/Tokyo",
  "PST": "America/Los_Angeles", "PDT": "America/Los_Angeles", "PT": "America/Los_Angeles",
  "EST": "America/New_York", "EDT": "America/New_York", "ET": "America/New_York",
  "CST": "America/Chicago", "CDT": "America/Chicago", "CT": "America/Chicago",
  "MST": "America/Denver", "MDT": "America/Denver", "MT": "America/Denver",
  "AST": "America/Halifax", "ADT": "America/Halifax",
  "AKST": "America/Anchorage", "AKDT": "America/Anchorage", "HST": "Pacific/Honolulu",
  "GMT": "Europe/London", "BST": "Europe/London", "WET": "Europe/Lisbon", "WEST": "Europe/Lisbon",
  "CET": "Europe/Berlin", "CEST": "Europe/Berlin", "EET": "Europe/Athens", "EEST": "Europe/Athens",
  "TRT": "Europe/Istanbul", "MSK": "Europe/Moscow",
  "AEST": "Australia/Sydney", "AEDT": "Australia/Sydney", "ACST": "Australia/Adelaide", "ACDT": "Australia/Adelaide",
  "AWST": "Australia/Perth", "KST": "Asia/Seoul", "SGT": "Asia/Singapore", "HKT": "Asia/Hong_Kong",
  "GST": "Asia/Dubai", "BRT": "America/Sao_Paulo", "NZST": "Pacific/Auckland", "NZDT": "Pacific/Auckland",
  "SAST": "Africa/Johannesburg", "ART": "America/Argentina/Buenos_Aires", "PKT": "Asia/Karachi",
  "NPT": "Asia/Kathmandu", "UTC": "UTC", "Z": "UTC", "ZULU": "UTC",
  "CST CHINA": "Asia/Shanghai", "BST BANGLADESH": "Asia/Dhaka", "AST ARABIA": "Asia/Riyadh",
  "SAMT": "Europe/Samara", "YEKT": "Asia/Yekaterinburg", "OMST": "Asia/Omsk", "KRAT": "Asia/Krasnoyarsk",
  "IRKT": "Asia/Irkutsk", "YAKT": "Asia/Yakutsk", "VLAT": "Asia/Vladivostok", "MAGT": "Asia/Magadan",
  "PETT": "Asia/Kamchatka", "ICT": "Asia/Bangkok", "WIB": "Asia/Jakarta", "PHT": "Asia/Manila",
  "WAT": "Africa/Lagos", "EAT": "Africa/Nairobi", "IRST": "Asia/Tehran"
};

const AMBIGUOUS_ABBRS = {
  "CST": "“CST” read as US Central Time. For China, type “CST China”; for Mexico, type “Mexico City”.",
  "BST": "“BST” read as British Summer Time. For Bangladesh, type “Dhaka”.",
  "AST": "“AST” read as Atlantic Time (Canada). For Arabia Standard Time, type “Riyadh”.",
  "IST": "“IST” read as India Standard Time. For Israel or Ireland, type “Jerusalem” or “Dublin”.",
  "GST": "“GST” read as Gulf Standard Time (Dubai).",
  "GMT": "“GMT” read as UK time (GMT in winter, BST in summer). For fixed GMT, type “UTC”.",
  "AMT": "“AMT” read as Armenia Time (UTC+4). For Amazon Time (Brazil), type “AMT Amazon” or “Manaus”.",
  "WST": "“WST” read as Samoa Time (UTC+13).",
  "ACT": "“ACT” read as Acre Time (Brazil, UTC-5). For Canberra, type “Canberra”."
};

/** "AST / ADT (Atlantic)" -> ["AST Atlantic", "AST", "ADT Atlantic", "ADT"]. */
function abbrKeys(abbr) {
  const m = abbr.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
  const base = m ? m[1] : abbr, qual = m ? m[2] : "";
  const keys = [];
  base.split("/").map((p) => p.trim()).filter(Boolean).forEach((p) => {
    if (qual) keys.push(p + " " + qual);
    keys.push(p);
  });
  return keys;
}

// Every abbreviation shown in the guide also works when typed (explicit entries above win).
TZ_REFERENCE.forEach((ref) => abbrKeys(ref.abbr).forEach((k) => {
  const key = normalizeAbbrQuery(k);
  if (!ABBR_MAP[key]) ABBR_MAP[key] = ref.zone;
}));

// Abbreviation badges when Intl only returns "GMT+x". [standard, daylight] pairs are DST-aware.
const KNOWN_ABBR = {
  "Asia/Kolkata": "IST", "Asia/Tokyo": "JST", "Asia/Seoul": "KST", "Asia/Singapore": "SGT", "Asia/Hong_Kong": "HKT",
  "Asia/Shanghai": "CST", "Asia/Taipei": "CST", "Asia/Dubai": "GST", "Asia/Muscat": "GST",
  "Asia/Riyadh": "AST", "Asia/Qatar": "AST", "Asia/Kuwait": "AST", "Asia/Bahrain": "AST", "Asia/Baghdad": "AST",
  "Asia/Karachi": "PKT", "Asia/Dhaka": "BST", "Asia/Kathmandu": "NPT", "Asia/Bangkok": "ICT", "Asia/Ho_Chi_Minh": "ICT",
  "Asia/Jakarta": "WIB", "Asia/Manila": "PHT", "Asia/Tehran": "IRST", "Asia/Jerusalem": ["IST", "IDT"],
  "Asia/Yekaterinburg": "YEKT", "Asia/Krasnoyarsk": "KRAT", "Asia/Vladivostok": "VLAT",
  "Europe/London": ["GMT", "BST"], "Europe/Dublin": ["GMT", "IST"], "Europe/Lisbon": ["WET", "WEST"],
  "Europe/Berlin": ["CET", "CEST"], "Europe/Paris": ["CET", "CEST"], "Europe/Amsterdam": ["CET", "CEST"],
  "Europe/Zurich": ["CET", "CEST"], "Europe/Rome": ["CET", "CEST"], "Europe/Madrid": ["CET", "CEST"],
  "Europe/Stockholm": ["CET", "CEST"], "Europe/Vienna": ["CET", "CEST"], "Europe/Brussels": ["CET", "CEST"],
  "Europe/Prague": ["CET", "CEST"], "Europe/Warsaw": ["CET", "CEST"],
  "Europe/Athens": ["EET", "EEST"], "Europe/Helsinki": ["EET", "EEST"], "Europe/Kyiv": ["EET", "EEST"],
  "Europe/Bucharest": ["EET", "EEST"], "Africa/Cairo": ["EET", "EEST"],
  "Europe/Istanbul": "TRT", "Europe/Moscow": "MSK",
  "Australia/Sydney": ["AEST", "AEDT"], "Australia/Melbourne": ["AEST", "AEDT"], "Australia/Brisbane": "AEST",
  "Australia/Adelaide": ["ACST", "ACDT"], "Australia/Darwin": "ACST", "Australia/Perth": "AWST",
  "Pacific/Auckland": ["NZST", "NZDT"], "Africa/Johannesburg": "SAST", "Africa/Lagos": "WAT", "Africa/Nairobi": "EAT",
  "America/Sao_Paulo": "BRT", "America/Argentina/Buenos_Aires": "ART", "America/Bogota": "COT", "America/Lima": "PET",
  "Etc/GMT": "GMT", "Europe/Kaliningrad": "EET", "Europe/Samara": "SAMT", "Europe/Minsk": "MSK", "Europe/Volgograd": "MSK",
  "Africa/Casablanca": "WEST", "Africa/Maputo": "CAT", "Africa/Harare": "CAT", "Africa/Windhoek": "CAT", "Africa/Khartoum": "CAT",
  "Africa/Addis_Ababa": "EAT", "Africa/Algiers": "CET", "Africa/Tunis": "CET", "Asia/Amman": "AST", "Asia/Damascus": "AST",
  "Asia/Baku": "AZT", "Asia/Tbilisi": "GET", "Asia/Yerevan": "AMT", "Indian/Mauritius": "MUT", "Indian/Mahe": "SCT",
  "Indian/Reunion": "RET", "Asia/Kabul": "AFT", "Asia/Tashkent": "UZT", "Asia/Samarkand": "UZT", "Asia/Dushanbe": "TJT",
  "Asia/Ashgabat": "TMT", "Indian/Maldives": "MVT", "Asia/Colombo": "SLST", "Asia/Thimphu": "BTT", "Asia/Bishkek": "KGT",
  "Asia/Omsk": "OMST", "Asia/Yangon": "MMT", "Asia/Novosibirsk": "KRAT", "Asia/Macau": "CST", "Asia/Kuala_Lumpur": "MYT",
  "Asia/Makassar": "WITA", "Asia/Jayapura": "WIT", "Asia/Ulaanbaatar": "ULAT", "Asia/Irkutsk": "IRKT", "Asia/Pyongyang": "KST",
  "Asia/Yakutsk": "YAKT", "Asia/Chita": "YAKT", "Asia/Magadan": "MAGT", "Asia/Sakhalin": "MAGT", "Asia/Kamchatka": "PETT",
  "Asia/Anadyr": "PETT", "Pacific/Guam": "ChST", "Pacific/Saipan": "ChST", "Pacific/Port_Moresby": "PGT",
  "Pacific/Guadalcanal": "SBT", "Pacific/Noumea": "NCT", "Pacific/Efate": "VUT", "Pacific/Fiji": "FJT", "Pacific/Majuro": "MHT",
  "Pacific/Tongatapu": "TOT", "Pacific/Apia": "WST", "Pacific/Kiritimati": "LINT", "Pacific/Pago_Pago": "SST",
  "Pacific/Tahiti": "TAHT", "America/Havana": ["CST", "CDT"], "America/Panama": "EST", "America/Jamaica": "EST",
  "America/Cancun": "EST", "America/Guayaquil": "ECT", "America/Rio_Branco": "ACT", "America/Puerto_Rico": "AST",
  "America/Santo_Domingo": "AST", "America/Caracas": "VET", "America/La_Paz": "BOT", "America/Guyana": "GYT",
  "America/Manaus": "AMT", "America/Cuiaba": "AMT", "America/Santiago": ["CLT", "CLST"], "America/Montevideo": "UYT",
  "America/Paramaribo": "SRT", "America/Noronha": "FNT", "Atlantic/Azores": ["AZOT", "AZOST"], "Atlantic/Cape_Verde": "CVT",
  "America/Regina": "CST", "America/Guatemala": "CST", "America/Costa_Rica": "CST", "America/Hermosillo": "MST",
  "America/Mazatlan": "MST"
};

// Zones with more than one IANA name, in order of preference.
const ZONE_EQUIV = [
  ["Asia/Kolkata", "Asia/Calcutta"],
  ["UTC", "Etc/UTC"],
  ["Europe/Kyiv", "Europe/Kiev"],
  ["Asia/Ho_Chi_Minh", "Asia/Saigon"],
  ["Asia/Kathmandu", "Asia/Katmandu"],
  ["Asia/Yangon", "Asia/Rangoon"],
  ["America/Argentina/Buenos_Aires", "America/Buenos_Aires"]
];

const STORE = {
  clocks: "zonetimes-clocks",
  legacyClocks: "zonetimes-user-clocks",
  sort: "zonetimes-sort",
  converterOpen: "zonetimes-converter-open",
  mode: "zonetimes-theme-mode",
  lightTheme: "zonetimes-light-theme",
  darkTheme: "zonetimes-dark-theme"
};

/* =====================================================================
   SMALL HELPERS
   ===================================================================== */

const $ = (id) => document.getElementById(id);
const pad2 = (n) => String(n).padStart(2, "0");

const store = {
  get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
  set(key, val) { try { localStorage.setItem(key, val); } catch (e) {} },
  getJSON(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function icon(name, extraClass) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "icon" + (extraClass ? " " + extraClass : ""));
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", "#i-" + name);
  svg.appendChild(use);
  return svg;
}

function highlightCard(card) {
  if (!card) return;
  card.classList.remove("highlight");
  void card.offsetWidth;
  card.classList.add("highlight");
  card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  clearTimeout(card._hl);
  card._hl = setTimeout(() => card.classList.remove("highlight"), 1600);
}

/* =====================================================================
   TIMEZONE CORE (all results cached: Intl objects are expensive)
   ===================================================================== */

const supportCache = new Map();
function zoneSupported(zone) {
  if (!zone || typeof zone !== "string") return false;
  let ok = supportCache.get(zone);
  if (ok === undefined) {
    try { new Intl.DateTimeFormat("en-US", { timeZone: zone }); ok = true; } catch (e) { ok = false; }
    supportCache.set(zone, ok);
  }
  return ok;
}

const equivByZone = new Map();
ZONE_EQUIV.forEach((group) => group.forEach((z) => equivByZone.set(z, group)));
const resolveCache = new Map();
function resolveZone(zone) {
  if (!zone) return "";
  let r = resolveCache.get(zone);
  if (r === undefined) {
    const group = equivByZone.get(zone);
    r = group ? (group.find(zoneSupported) || zone) : zone;
    resolveCache.set(zone, r);
  }
  return r;
}

const FMT_OPTS = {
  time: { hour: "numeric", minute: "2-digit", hour12: true },
  timeSec: { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true },
  date: { weekday: "long", year: "numeric", month: "long", day: "numeric" },
  dateShort: { weekday: "short", month: "short", day: "numeric" },
  abbr: { timeZoneName: "short" },
  parts: { year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" }
};
const fmtCache = new Map();
function fmt(zone, kind) {
  const key = zone + "|" + kind;
  let f = fmtCache.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", Object.assign({ timeZone: zone }, FMT_OPTS[kind]));
    fmtCache.set(key, f);
  }
  return f;
}

function partsToObject(parts) {
  const o = {};
  for (const p of parts) if (p.type !== "literal") o[p.type] = p.value;
  return o;
}

/** Wall-clock fields of `date` in `zone`. */
function getZoneParts(date, zone) {
  const o = partsToObject(fmt(zone, "parts").formatToParts(date));
  const hour = +o.hour === 24 ? 0 : +o.hour;
  return { year: +o.year, month: +o.month, day: +o.day, hour, minute: +o.minute, second: +o.second };
}

/** UTC offset of `zone` at `date`, in minutes. */
function getOffsetMinutes(date, zone) {
  const p = getZoneParts(date, zone);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return Math.round((asUtc - Math.floor(date.getTime() / 1000) * 1000) / 60000);
}

function formatOffset(mins) {
  const sign = mins < 0 ? "-" : "+";
  const a = Math.abs(mins);
  const h = Math.floor(a / 60), m = a % 60;
  return "UTC" + sign + h + (m ? ":" + pad2(m) : "");
}

function formatDuration(mins) {
  const a = Math.abs(mins);
  const h = Math.floor(a / 60), m = a % 60;
  if (!h) return m + "m";
  return h + "h" + (m ? " " + m + "m" : "");
}

function timeParts(date, zone, withSeconds) {
  const o = partsToObject(fmt(zone, withSeconds ? "timeSec" : "time").formatToParts(date));
  return { hm: o.hour + ":" + o.minute, sec: o.second || "", period: o.dayPeriod || "" };
}

function formatTime(date, zone) {
  const t = timeParts(date, zone);
  return t.hm + (t.period ? " " + t.period : "");
}

const dstCache = new Map();
function isDst(date, zone) {
  const year = getZoneParts(date, zone).year;
  const key = zone + "|" + year;
  let range = dstCache.get(key);
  if (!range) {
    const jan = getOffsetMinutes(new Date(Date.UTC(year, 0, 1)), zone);
    const jul = getOffsetMinutes(new Date(Date.UTC(year, 6, 1)), zone);
    range = { std: Math.min(jan, jul), hasDst: jan !== jul };
    dstCache.set(key, range);
  }
  return range.hasDst && getOffsetMinutes(date, zone) > range.std;
}

function getAbbreviation(date, zone) {
  if (zone === "Etc/GMT") return "GMT";
  try {
    const name = partsToObject(fmt(zone, "abbr").formatToParts(date)).timeZoneName || "";
    if (/^[A-Z]{2,5}$/.test(name)) return name;
  } catch (e) {}
  const known = KNOWN_ABBR[zone];
  if (!known) return "";
  if (typeof known === "string") return known;
  return isDst(date, zone) ? known[1] : known[0];
}

/** True if two zones have the same UTC offsets through the current year (DST included). */
function sameOffsets(a, b) {
  const y = new Date().getUTCFullYear();
  return [0, 3, 6, 9].every((m) => {
    const d = new Date(Date.UTC(y, m, 15, 12));
    return getOffsetMinutes(d, a) === getOffsetMinutes(d, b);
  });
}

function getLocalTimeZone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; }
}

function cityFromZone(zone) {
  if (zone === "UTC") return "UTC";
  const parts = zone.split("/");
  return parts[parts.length - 1].replace(/_/g, " ");
}

function getZoneLabel(zone) {
  const r = resolveZone(zone);
  return KNOWN_LABELS[r] || KNOWN_LABELS[zone] || fixedOffsetLabel(r) || cityFromZone(r);
}

/* ---------- Fixed UTC offsets ("UTC-5", "GMT+5:30", "+05:45") ---------- */

// Real zones with a fixed (no-DST) non-whole-hour offset, used when the browser
// doesn't accept "+05:30"-style identifiers.
const FIXED_FRACTIONAL_ZONES = {
  "-570": "Pacific/Marquesas", "210": "Asia/Tehran", "270": "Asia/Kabul", "330": "Asia/Kolkata",
  "345": "Asia/Kathmandu", "390": "Asia/Yangon", "525": "Australia/Eucla", "570": "Australia/Darwin"
};

/** "UTC-5" → -300, "gmt +5:30" → 330, "+0545" → 345. Returns null if not an offset. */
function parseOffsetQuery(text) {
  const s = String(text).trim().toLowerCase().replace(/[−–—]/g, "-");
  const m = s.match(/^(?:utc|gmt|z)?\s*([+-])\s*(\d{1,2})(?::?(\d{2}))?$/);
  if (!m) return null;
  const h = +m[2], min = m[3] ? +m[3] : 0;
  if (h > 14 || min % 15 !== 0 || min > 45) return null;
  const total = (h * 60 + min) * (m[1] === "-" ? -1 : 1);
  return total >= -12 * 60 && total <= 14 * 60 ? total : null;
}

/** IANA-compatible zone for a fixed offset in minutes, or "" if unsupported. */
function zoneForOffset(mins) {
  if (mins === 0) return "UTC";
  if (mins % 60 === 0) {
    // POSIX-style names: Etc/GMT+5 means UTC-5.
    const z = "Etc/GMT" + (mins > 0 ? "-" : "+") + Math.abs(mins / 60);
    if (zoneSupported(z)) return z;
  }
  const a = Math.abs(mins);
  const iso = (mins < 0 ? "-" : "+") + pad2(Math.floor(a / 60)) + ":" + pad2(a % 60);
  if (zoneSupported(iso)) return iso;
  const fallback = FIXED_FRACTIONAL_ZONES[String(mins)];
  return fallback && zoneSupported(fallback) ? fallback : "";
}

/** Human label for fixed-offset zone ids; "" for normal zones. */
function fixedOffsetLabel(zone) {
  let m = zone.match(/^Etc\/GMT([+-])(\d{1,2})$/);
  if (m) return "UTC" + (m[1] === "+" ? "-" : "+") + (+m[2]);
  m = zone.match(/^([+-])(\d{2}):(\d{2})$/);
  if (m) return "UTC" + m[1] + (+m[2]) + (m[3] !== "00" ? ":" + m[3] : "");
  return "";
}

/** Results for an offset query: the fixed offset itself, then popular cities currently at it. */
function offsetResults(mins) {
  const out = [];
  const zone = zoneForOffset(mins);
  if (zone) {
    out.push({ zone, label: fixedOffsetLabel(zone) || getZoneLabel(zone), score: 200 });
  }
  const now = new Date();
  const seen = new Set(out.map((r) => r.zone));
  for (const z of Object.keys(KNOWN_LABELS)) {
    const r = resolveZone(z);
    if (seen.has(r) || !zoneSupported(r) || fixedOffsetLabel(r) || r === "UTC") continue;
    if (getOffsetMinutes(now, r) === mins) {
      seen.add(r);
      out.push({ zone: r, label: getZoneLabel(r), score: 150 });
    }
  }
  return out;
}

function getReference(zone) {
  const r = resolveZone(zone);
  return TZ_REFERENCE.find((ref) => resolveZone(ref.zone) === r) || null;
}

/** Convert a wall-clock time in `zone` to an absolute Date. */
function createDateForZone(day, month, year, hour, minute, zone) {
  const target = Date.UTC(year, month - 1, day, hour, minute, 0);
  let d = new Date(target);
  for (let i = 0; i < 4; i++) {
    const p = getZoneParts(d, zone);
    const diff = target - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    if (diff === 0) break;
    d = new Date(d.getTime() + diff);
  }
  return d;
}

/* =====================================================================
   SEARCH (index built once, lazily)
   ===================================================================== */

let searchIndex = null;

function normalizeAbbrQuery(q) {
  return q.toUpperCase().replace(/[()]/g, " ").replace(/\s+/g, " ").trim();
}

function getSearchIndex() {
  if (searchIndex) return searchIndex;

  const aliasesByZone = new Map();
  const addAliases = (zone, list) => {
    const r = resolveZone(zone);
    if (!aliasesByZone.has(r)) aliasesByZone.set(r, new Set());
    const set = aliasesByZone.get(r);
    list.forEach((a) => { const v = a.toLowerCase().replace(/[()]/g, "").replace(/\s+/g, " ").trim(); if (v) set.add(v); });
  };
  Object.keys(ZONE_ALIASES).forEach((z) => addAliases(z, ZONE_ALIASES[z]));
  TZ_REFERENCE.forEach((ref) => {
    addAliases(ref.zone, ref.cities);
    addAliases(ref.zone, abbrKeys(ref.abbr));
    addAliases(ref.zone, [ref.name]);
  });

  let zones = [];
  try { if (Intl.supportedValuesOf) zones = Intl.supportedValuesOf("timeZone"); } catch (e) {}
  zones = zones.concat(["UTC"], DEFAULT_CLOCKS.map((c) => c.zone), Object.keys(KNOWN_LABELS), Object.keys(ZONE_ALIASES), TZ_REFERENCE.map((r) => r.zone));

  const seen = new Set();
  searchIndex = [];
  for (const z of zones) {
    const zone = resolveZone(z);
    if (seen.has(zone) || !zoneSupported(zone)) continue;
    seen.add(zone);
    const label = getZoneLabel(zone);
    searchIndex.push({
      zone,
      label,
      labelLower: label.toLowerCase(),
      aliases: Array.from(aliasesByZone.get(zone) || []),
      parts: zone.replace(/_/g, " ").toLowerCase().split("/")
    });
  }
  return searchIndex;
}

function scoreEntry(entry, q, terms, primaryZone) {
  let score = 0;
  for (const a of entry.aliases) {
    if (a === q) { score = 100; break; }
    if (a.startsWith(q)) score = Math.max(score, 80);
    else if (score < 50 && a.includes(q)) score = 50;
  }
  if (entry.labelLower === q) score = Math.max(score, 95);
  else if (entry.labelLower.startsWith(q)) score = Math.max(score, 75);
  else if (entry.labelLower.includes(q)) score = Math.max(score, 45);
  for (const p of entry.parts) {
    if (p === q) score = Math.max(score, 105);
    else if (p.startsWith(q)) score = Math.max(score, 70);
    else if (p.includes(q)) score = Math.max(score, 40);
  }
  if (score < 60 && terms.length > 1) {
    const hay = entry.labelLower + " " + entry.parts.join(" ") + " " + entry.aliases.join(" ");
    if (terms.every((t) => hay.includes(t))) score = 60;
  }
  if (score > 0 && entry.zone === primaryZone) score = 120;
  return score;
}

function searchTimezones(query, limit) {
  const q = query.toLowerCase().replace(/[()]/g, " ").replace(/\s+/g, " ").trim();
  if (!q) return [];
  const offset = parseOffsetQuery(q);
  if (offset !== null) return offsetResults(offset).slice(0, limit || 20);
  const terms = q.split(" ");
  const primary = ABBR_MAP[normalizeAbbrQuery(q)];
  const primaryZone = primary ? resolveZone(primary) : "";
  const results = [];
  for (const entry of getSearchIndex()) {
    const score = scoreEntry(entry, q, terms, primaryZone);
    if (score > 0) results.push({ zone: entry.zone, label: entry.label, score });
  }
  results.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label));
  return results.slice(0, limit || 20);
}

/* =====================================================================
   CLOCK LIST STATE
   ===================================================================== */

function sanitizeClocks(list) {
  const out = [];
  const seen = new Set();
  if (!Array.isArray(list)) return out;
  for (const c of list) {
    if (!c || typeof c.zone !== "string") continue;
    const zone = resolveZone(c.zone);
    if (!zoneSupported(zone) || seen.has(zone)) continue;
    seen.add(zone);
    const label = typeof c.label === "string" && c.label.trim() ? c.label.trim().slice(0, 80) : getZoneLabel(zone);
    out.push({ zone, label });
  }
  return out;
}

function defaultClocks() {
  const local = localZone ? [{ zone: localZone, label: getZoneLabel(localZone) }] : [];
  // sanitizeClocks drops unsupported zones and the later duplicate of the local zone.
  return sanitizeClocks(local.concat(DEFAULT_CLOCKS));
}

function loadClocks() {
  const saved = store.getJSON(STORE.clocks);
  if (Array.isArray(saved)) return sanitizeClocks(saved);
  // First visit (or upgrade from the old format): defaults + previously added clocks.
  const legacy = store.getJSON(STORE.legacyClocks);
  const list = sanitizeClocks(defaultClocks().concat(Array.isArray(legacy) ? legacy : []));
  store.set(STORE.clocks, JSON.stringify(list));
  return list;
}

let clocks = [];
let sortMode = "custom";
let cardRefs = [];
const localZone = (() => { const z = resolveZone(getLocalTimeZone()); return zoneSupported(z) ? z : ""; })();

function saveClocks() { store.set(STORE.clocks, JSON.stringify(clocks)); }
function hasClock(zone) { const r = resolveZone(zone); return clocks.some((c) => c.zone === r); }

function findCard(zone) {
  const r = resolveZone(zone);
  const ref = cardRefs.find((x) => x.zone === r);
  return ref ? ref.card : null;
}

/* =====================================================================
   RENDERING: hero + clock cards
   ===================================================================== */

let heroRefs = null;

function renderHero() {
  const hero = $("localHero");
  if (!hero || !localZone) return;
  hero.textContent = "";

  const left = el("div", "hero-main");
  const eyebrow = el("div", "hero-eyebrow");
  eyebrow.append(el("span", "live-dot"), document.createTextNode("Your local time"));
  const time = el("div", "hero-time");
  const hm = el("span", "hm"), sec = el("span", "sec"), ampm = el("span", "ampm");
  time.append(hm, sec, ampm);
  left.append(eyebrow, time);

  const right = el("div", "hero-details");
  const place = el("div", "hero-place");
  const date = el("div", "hero-date");
  const meta = el("div", "hero-meta");
  const abbr = el("span", "badge"), offset = el("span", "zone-offset");
  meta.append(abbr, offset);
  right.append(place, date, meta);

  hero.append(left, right);
  const ref = getReference(localZone);
  place.textContent = getZoneLabel(localZone) + (ref ? " · " + ref.name : "");
  heroRefs = { hm, sec, ampm, date, abbr, offset };
  hero.classList.remove("hidden");
}

function updateHero(now, minuteChanged) {
  if (!heroRefs) return;
  const t = timeParts(now, localZone, true);
  heroRefs.hm.textContent = t.hm;
  heroRefs.sec.textContent = ":" + t.sec;
  heroRefs.ampm.textContent = t.period;
  if (minuteChanged) {
    heroRefs.date.textContent = fmt(localZone, "date").format(now);
    const abbr = getAbbreviation(now, localZone);
    heroRefs.abbr.textContent = abbr;
    heroRefs.abbr.classList.toggle("hidden", !abbr);
    heroRefs.offset.textContent = formatOffset(getOffsetMinutes(now, localZone));
    document.title = formatTime(now, localZone) + " · ZoneTimes – World Clock & Timezone Converter";
  }
}

function createClockCard(entry, index) {
  const card = el("article", "clock");
  card.dataset.zone = entry.zone;
  card.style.setProperty("--i", Math.min(index, 16));
  card.setAttribute("aria-label", entry.label);

  const remove = el("button", "remove-btn");
  remove.type = "button";
  remove.setAttribute("aria-label", "Remove " + entry.label);
  remove.title = "Remove";
  remove.appendChild(icon("x"));
  remove.addEventListener("click", () => removeClock(entry.zone));

  const top = el("div", "clock-top");
  const dn = el("span", "daynight");
  const rel = el("span", "rel");
  top.append(dn, rel);

  const time = el("div", "time-display");
  const hm = el("span", "hm"), ampm = el("span", "ampm");
  time.append(hm, ampm);

  const label = el("h3", "zone-label", entry.label);
  const date = el("div", "zone-date");
  const dateText = el("span"), dayBadge = el("span", "day-badge");
  date.append(dateText, dayBadge);

  const meta = el("div", "zone-meta");
  const abbr = el("span", "badge"), offset = el("span", "zone-offset");
  meta.append(abbr, offset);

  card.append(remove, top, time, label, date, meta);
  return { zone: entry.zone, card, dn, rel, hm, ampm, dateText, dayBadge, abbr, offset, isNight: null };
}

function localYmd(now) { return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate(); }

function updateCard(ref, now, localOffset, localDay) {
  const p = getZoneParts(now, ref.zone);
  const t = timeParts(now, ref.zone);
  ref.hm.textContent = t.hm;
  ref.ampm.textContent = t.period;
  ref.dateText.textContent = fmt(ref.zone, "dateShort").format(now);

  const off = getOffsetMinutes(now, ref.zone);
  ref.offset.textContent = formatOffset(off);
  const abbr = getAbbreviation(now, ref.zone);
  ref.abbr.textContent = abbr;
  ref.abbr.classList.toggle("hidden", !abbr);

  const diff = off - localOffset;
  ref.rel.textContent = diff === 0 ? "Same as you" : formatDuration(diff) + (diff > 0 ? " ahead" : " behind");

  const zoneDay = p.year * 10000 + p.month * 100 + p.day;
  ref.dayBadge.textContent = zoneDay > localDay ? "Tomorrow" : zoneDay < localDay ? "Yesterday" : "";

  const night = p.hour < 6 || p.hour >= 18;
  if (night !== ref.isNight) {
    ref.isNight = night;
    ref.card.classList.toggle("is-night", night);
    ref.dn.textContent = "";
    ref.dn.appendChild(icon(night ? "night" : "day"));
    ref.dn.title = night ? "Night" : "Day";
  }
}

function updateCards(now) {
  const localOffset = -now.getTimezoneOffset();
  const localDay = localYmd(now);
  for (const ref of cardRefs) updateCard(ref, now, localOffset, localDay);
}

function orderedClocks() {
  if (sortMode !== "offset") return clocks.slice();
  const now = new Date();
  return clocks
    .map((c) => ({ c, off: getOffsetMinutes(now, c.zone) }))
    .sort((a, b) => a.off - b.off || a.c.label.localeCompare(b.c.label))
    .map((x) => x.c);
}

function renderClocks(opts) {
  const container = $("clockContainer");
  container.textContent = "";
  cardRefs = [];
  const frag = document.createDocumentFragment();
  orderedClocks().forEach((entry, i) => {
    const ref = createClockCard(entry, i);
    cardRefs.push(ref);
    frag.appendChild(ref.card);
  });
  container.classList.toggle("animate-in", !!(opts && opts.animate));
  container.appendChild(frag);
  updateCards(new Date());
  updateClockMeta();
}

function updateClockMeta() {
  $("clockCount").textContent = clocks.length ? "(" + clocks.length + ")" : "";
  $("emptyState").classList.toggle("hidden", clocks.length > 0);
}

function addClock(zone, label) {
  zone = resolveZone(zone);
  if (!zoneSupported(zone)) return;
  if (hasClock(zone)) { highlightCard(findCard(zone)); return; }
  clocks.push({ zone, label: (label || getZoneLabel(zone)).slice(0, 80) });
  saveClocks();
  if (sortMode === "offset") {
    renderClocks();
  } else {
    const container = $("clockContainer");
    container.classList.remove("animate-in");
    const ref = createClockCard(clocks[clocks.length - 1], 0);
    cardRefs.push(ref);
    container.appendChild(ref.card);
    const now = new Date();
    updateCard(ref, now, -now.getTimezoneOffset(), localYmd(now));
    updateClockMeta();
  }
  highlightCard(findCard(zone));
}

function removeClock(zone) {
  const idx = clocks.findIndex((c) => c.zone === zone);
  if (idx === -1) return;
  const removed = clocks.splice(idx, 1)[0];
  saveClocks();
  const refIdx = cardRefs.findIndex((r) => r.zone === zone);
  if (refIdx !== -1) {
    const card = cardRefs[refIdx].card;
    // Keep keyboard focus on a sensible neighbour.
    const next = cardRefs[refIdx + 1] || cardRefs[refIdx - 1];
    const hadFocus = card.contains(document.activeElement);
    card.remove();
    cardRefs.splice(refIdx, 1);
    if (hadFocus) (next ? next.card.querySelector(".remove-btn") : $("searchInput")).focus();
  }
  updateClockMeta();
  showToast("Removed " + removed.label, "Undo", () => {
    if (hasClock(removed.zone)) return;
    clocks.splice(Math.min(idx, clocks.length), 0, removed);
    saveClocks();
    renderClocks();
    highlightCard(findCard(removed.zone));
  });
}

function resetClocks() {
  const previous = clocks.slice();
  clocks = defaultClocks();
  saveClocks();
  renderClocks({ animate: true });
  showToast("Clocks reset to defaults", "Undo", () => {
    clocks = previous;
    saveClocks();
    renderClocks();
  });
}

function setSortMode(mode) {
  sortMode = mode === "offset" ? "offset" : "custom";
  store.set(STORE.sort, sortMode);
  document.querySelectorAll(".seg [data-sort]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sort === sortMode)));
}

/* =====================================================================
   TICKER: hero every second, cards once per minute, paused when hidden
   ===================================================================== */

let tickTimer = null;
let lastMinute = -1;

function tick() {
  const now = new Date();
  const minute = Math.floor(now.getTime() / 60000);
  const minuteChanged = minute !== lastMinute;
  updateHero(now, minuteChanged);
  if (minuteChanged) {
    // Day/offset may have changed (e.g. DST or re-sort needed) – cards are cheap with cached formatters.
    if (lastMinute !== -1) updateCards(now);
    lastMinute = minute;
  }
  scheduleTick();
}

function scheduleTick() {
  clearTimeout(tickTimer);
  if (document.hidden) return;
  const delay = heroRefs ? 1000 - (Date.now() % 1000) + 10 : 60000 - (Date.now() % 60000) + 10;
  tickTimer = setTimeout(tick, delay);
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) { clearTimeout(tickTimer); return; }
  const now = new Date();
  lastMinute = Math.floor(now.getTime() / 60000);
  updateHero(now, true);
  updateCards(now);
  scheduleTick();
});

/* =====================================================================
   TOAST
   ===================================================================== */

let toastTimer = null;
function showToast(message, actionLabel, action) {
  const t = $("toast");
  t.textContent = "";
  t.appendChild(el("span", "", message));
  if (actionLabel && action) {
    const btn = el("button", "", actionLabel);
    btn.type = "button";
    btn.addEventListener("click", () => { hideToast(); action(); });
    t.appendChild(btn);
  }
  t.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 6000);
}
function hideToast() { $("toast").classList.add("hidden"); }

/* =====================================================================
   COMBOBOX (search dropdowns): mouse, touch and keyboard
   ===================================================================== */

function createCombobox(opts) {
  const input = $(opts.inputId);
  const list = $(opts.listId);
  if (!input || !list) return null;

  let items = [];
  let active = -1;
  let timer = null;

  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-expanded", "false");
  input.setAttribute("aria-controls", opts.listId);
  list.setAttribute("role", "listbox");
  list.setAttribute("aria-label", "Timezone suggestions");

  // Keep focus in the input while tapping/clicking an option; selection happens on click,
  // so scrolling the list on touch devices never selects anything by accident.
  list.addEventListener("mousedown", (e) => e.preventDefault());

  function close() {
    clearTimeout(timer);
    items = [];
    active = -1;
    list.textContent = "";
    list.classList.add("hidden");
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  }

  function setActive(i) {
    const nodes = list.querySelectorAll("[role=option]");
    if (!nodes.length) return;
    active = (i + nodes.length) % nodes.length;
    nodes.forEach((n, idx) => n.setAttribute("aria-selected", String(idx === active)));
    input.setAttribute("aria-activedescendant", nodes[active].id);
    nodes[active].scrollIntoView({ block: "nearest" });
  }

  function choose(i) {
    const item = items[i];
    if (!item) return;
    close();
    opts.onSelect(item);
  }

  function open(query) {
    items = searchTimezones(query);
    list.textContent = "";
    active = -1;
    input.removeAttribute("aria-activedescendant");
    if (!items.length) {
      list.appendChild(el("div", "no-results", "No matching city or timezone"));
    } else {
      const now = new Date();
      const frag = document.createDocumentFragment();
      items.forEach((item, i) => {
        const opt = el("div", "search-result-item");
        opt.id = opts.listId + "-opt-" + i;
        opt.setAttribute("role", "option");
        opt.setAttribute("aria-selected", "false");
        const main = el("span", "result-main");
        main.appendChild(el("span", "result-label", item.label));
        const abbr = getAbbreviation(now, item.zone);
        const sub = fixedOffsetLabel(item.zone)
          ? "Fixed offset · no daylight saving"
          : (abbr ? abbr + " · " : "") + formatOffset(getOffsetMinutes(now, item.zone)) + " · " + item.zone.replace(/_/g, " ");
        main.appendChild(el("span", "result-sub", sub));
        opt.appendChild(main);
        if (opts.markAdded && hasClock(item.zone)) opt.appendChild(el("span", "result-added", "Added"));
        else opt.appendChild(el("span", "result-time", formatTime(now, item.zone)));
        opt.addEventListener("click", () => choose(i));
        frag.appendChild(opt);
      });
      list.appendChild(frag);
    }
    list.classList.remove("hidden");
    input.setAttribute("aria-expanded", "true");
  }

  input.addEventListener("input", () => {
    delete input.dataset.zone;
    delete input.dataset.note;
    if (opts.onInput) opts.onInput();
    clearTimeout(timer);
    const q = input.value.trim();
    if (!q) { close(); return; }
    timer = setTimeout(() => open(q), 60);
  });

  input.addEventListener("keydown", (e) => {
    const isOpen = !list.classList.contains("hidden") && items.length > 0;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen) { if (input.value.trim()) open(input.value.trim()); setActive(0); }
      else setActive(active + 1);
    } else if (e.key === "ArrowUp") {
      if (isOpen) { e.preventDefault(); setActive(active - 1); }
    } else if (e.key === "Enter") {
      if (isOpen) { e.preventDefault(); choose(active >= 0 ? active : 0); }
      else if (opts.onEnter) { e.preventDefault(); opts.onEnter(); }
    } else if (e.key === "Escape") {
      if (!list.classList.contains("hidden")) { e.preventDefault(); e.stopPropagation(); close(); }
    }
  });

  input.addEventListener("focus", () => {
    if (input.dataset.zone) input.select();
    else if (input.value.trim()) open(input.value.trim());
  });

  input.addEventListener("blur", () => setTimeout(close, 120));

  return { close };
}

/* =====================================================================
   CONVERTER
   ===================================================================== */

function parseDateDMY(value) {
  const invalid = { valid: false };
  if (!value) return invalid;
  const str = value.trim().replace(/[/.\s]+/g, "-");
  let d, m, y, match;
  if ((match = str.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/))) { d = +match[1]; m = +match[2]; y = +match[3]; }
  else if ((match = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) { y = +match[1]; m = +match[2]; d = +match[3]; }
  else if ((match = str.match(/^(\d{2})(\d{2})(\d{4})$/))) { d = +match[1]; m = +match[2]; y = +match[3]; }
  else return invalid;
  if (y < 1900 || y > 2100 || m < 1 || m > 12) return invalid;
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  if (d < 1 || d > daysInMonth) return invalid;
  return { valid: true, day: d, month: m, year: y };
}

function formatDMY(day, month, year) { return pad2(day) + "-" + pad2(month) + "-" + year; }

/** Accepts "8", "8:30", "0830", "18:30", "8:30pm", "8:30 PM". Returns null if invalid. */
function parseTimeInput(value, ampmVal) {
  const s = (value || "").trim().toUpperCase().replace(/\./g, "");
  const m = s.match(/^(\d{1,2})(?::?(\d{2}))?\s*(AM|PM|A|P)?$/);
  if (!m) return null;
  let h = +m[1];
  const min = m[2] ? +m[2] : 0;
  if (h > 23 || min > 59) return null;
  const explicit = m[3] ? (m[3][0] === "P" ? "PM" : "AM") : null;
  if (explicit) {
    if (h < 1 || h > 12) return null;
  } else if (h === 0 || h >= 13) {
    return { hour: h, minute: min };
  }
  const period = explicit || (ampmVal === "AM" ? "AM" : "PM");
  if (period === "PM" && h < 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return { hour: h, minute: min };
}

function setTimeFields(hour24, minute) {
  const h12 = hour24 % 12 || 12;
  $("convTime").value = pad2(h12) + ":" + pad2(minute);
  $("convAmpm").value = hour24 >= 12 ? "PM" : "AM";
}

/** Resolve a converter input to a zone; never trusts raw text for display. */
function readZone(input) {
  const val = input.value.trim();
  if (!val) return { zone: "" };
  if (input.dataset.zone && zoneSupported(input.dataset.zone)) return { zone: input.dataset.zone, note: input.dataset.note || "" };
  const key = normalizeAbbrQuery(val);
  let zone = "", note = "";
  if (ABBR_MAP[key] && zoneSupported(resolveZone(ABBR_MAP[key]))) {
    zone = resolveZone(ABBR_MAP[key]);
    note = AMBIGUOUS_ABBRS[key] || "";
  } else {
    const best = searchTimezones(val, 1)[0];
    if (best) zone = best.zone;
  }
  if (zone) {
    input.dataset.zone = zone;
    if (note) input.dataset.note = note;
  }
  return { zone, note };
}

function setNow() {
  const from = readZone($("fromTzInput")).zone || localZone || "UTC";
  const p = getZoneParts(new Date(), from);
  $("convDate").value = formatDMY(p.day, p.month, p.year);
  $("convDate").removeAttribute("aria-invalid");
  $("convTime").removeAttribute("aria-invalid");
  setTimeFields(p.hour, p.minute);
}

function showConvError(message) {
  const out = $("convResult");
  out.textContent = "";
  out.classList.remove("stale");
  out.appendChild(el("p", "conv-error", message));
  out.classList.remove("hidden");
}

function buildResultCard(label, date, zone) {
  const card = el("div", "conv-result-card");
  card.appendChild(el("div", "conv-label", label));
  card.appendChild(el("div", "conv-time", formatTime(date, zone)));
  card.appendChild(el("div", "conv-date", fmt(zone, "date").format(date)));
  const abbr = getAbbreviation(date, zone);
  card.appendChild(el("div", "conv-offset", (abbr ? abbr + " · " : "") + formatOffset(getOffsetMinutes(date, zone))));
  return card;
}

/** silent=true: used for live conversion, never shows validation errors. */
function doConvert(silent) {
  const fromInput = $("fromTzInput"), toInput = $("toTzInput");
  const dateEl = $("convDate"), timeEl = $("convTime");
  const out = $("convResult");

  const from = readZone(fromInput), to = readZone(toInput);
  if (!from.zone || !to.zone) {
    if (!silent) {
      showConvError(!fromInput.value.trim() || !toInput.value.trim()
        ? "Choose a timezone for both From and To."
        : "Couldn't find that timezone. Try a city name like “Tokyo” or an abbreviation like “PST”.");
    } else if (!out.classList.contains("hidden")) out.classList.add("stale");
    return;
  }

  if (!dateEl.value.trim() || !timeEl.value.trim()) setNow();

  const date = parseDateDMY(dateEl.value);
  const time = parseTimeInput(timeEl.value, $("convAmpm").value);
  dateEl.setAttribute("aria-invalid", String(!date.valid));
  timeEl.setAttribute("aria-invalid", String(!time));
  if (!date.valid || !time) {
    if (!silent) showConvError(!date.valid ? "Enter a real date as DD-MM-YYYY (e.g. 24-12-2026)." : "Enter a time like 8:30, 08:30 PM or 20:30.");
    else if (!out.classList.contains("hidden")) out.classList.add("stale");
    return;
  }
  dateEl.removeAttribute("aria-invalid");
  timeEl.removeAttribute("aria-invalid");

  const instant = createDateForZone(date.day, date.month, date.year, time.hour, time.minute, from.zone);

  out.textContent = "";
  out.classList.remove("stale");
  const grid = el("div", "conv-result-grid");
  const arrow = el("div", "conv-arrow");
  arrow.appendChild(icon("arrow-right"));
  const fromLabel = getZoneLabel(from.zone), toLabel = getZoneLabel(to.zone);
  grid.append(buildResultCard(fromLabel, instant, from.zone), arrow, buildResultCard(toLabel, instant, to.zone));
  out.appendChild(grid);

  // Summary line: hour difference and day change.
  const diffMin = getOffsetMinutes(instant, to.zone) - getOffsetMinutes(instant, from.zone);
  const fp = getZoneParts(instant, from.zone), tp = getZoneParts(instant, to.zone);
  const dayDiff = Math.round((Date.UTC(tp.year, tp.month - 1, tp.day) - Date.UTC(fp.year, fp.month - 1, fp.day)) / 86400000);
  const summary = el("p", "conv-diff");
  if (diffMin === 0) {
    summary.textContent = toLabel + " is on the same time as " + fromLabel + ".";
  } else {
    summary.append(document.createTextNode(toLabel + " is "));
    summary.appendChild(el("strong", "", formatDuration(diffMin) + (diffMin > 0 ? " ahead of " : " behind ")));
    summary.append(document.createTextNode(fromLabel + (dayDiff ? " (" + (dayDiff > 0 ? "next day" : "previous day") + ")" : "") + "."));
  }
  out.appendChild(summary);

  [from.note, to.note].filter(Boolean).forEach((n) => out.appendChild(el("p", "conv-note", n)));
  out.classList.remove("hidden");
}

let liveTimer = null;
function liveConvert(delay) {
  clearTimeout(liveTimer);
  liveTimer = setTimeout(() => doConvert(true), delay || 0);
}

/* =====================================================================
   DATE PICKER
   ===================================================================== */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const dp = { monthSelect: null, yearSelect: null, grid: null };

function buildDatePicker() {
  const picker = $("datePicker");
  picker.textContent = "";

  const header = el("div", "date-picker-header");
  const prev = el("button", "dp-nav"); prev.type = "button"; prev.setAttribute("aria-label", "Previous month"); prev.appendChild(icon("chevron-left"));
  const next = el("button", "dp-nav"); next.type = "button"; next.setAttribute("aria-label", "Next month"); next.appendChild(icon("chevron-right"));

  dp.monthSelect = el("select"); dp.monthSelect.setAttribute("aria-label", "Month");
  MONTHS.forEach((name, i) => { const o = el("option", "", name); o.value = i; dp.monthSelect.appendChild(o); });
  dp.yearSelect = el("select"); dp.yearSelect.setAttribute("aria-label", "Year");
  for (let y = 1900; y <= 2100; y++) { const o = el("option", "", y); o.value = y; dp.yearSelect.appendChild(o); }
  header.append(prev, dp.monthSelect, dp.yearSelect, next);

  const weekdays = el("div", "date-picker-weekdays");
  weekdays.setAttribute("aria-hidden", "true");
  ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].forEach((d) => weekdays.appendChild(el("span", "", d)));

  dp.grid = el("div", "date-picker-days");

  const footer = el("div", "date-picker-footer");
  const todayBtn = el("button", "", "Today"); todayBtn.type = "button";
  const closeBtn = el("button", "", "Close"); closeBtn.type = "button";
  footer.append(todayBtn, closeBtn);

  picker.append(header, weekdays, dp.grid, footer);

  const shift = (delta) => {
    let m = +dp.monthSelect.value + delta, y = +dp.yearSelect.value;
    if (m < 0) { m = 11; y--; } else if (m > 11) { m = 0; y++; }
    if (y < 1900 || y > 2100) return;
    dp.monthSelect.value = m; dp.yearSelect.value = y;
    renderCalendar();
  };
  prev.addEventListener("click", () => shift(-1));
  next.addEventListener("click", () => shift(1));
  dp.monthSelect.addEventListener("change", () => renderCalendar());
  dp.yearSelect.addEventListener("change", () => renderCalendar());
  todayBtn.addEventListener("click", () => {
    const now = new Date();
    pickDate(now.getDate(), now.getMonth() + 1, now.getFullYear());
  });
  closeBtn.addEventListener("click", () => closeDatePicker(true));

  // Arrow-key navigation between days.
  dp.grid.addEventListener("keydown", (e) => {
    const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (!(e.key in moves) || !e.target.dataset.day) return;
    e.preventDefault();
    const day = +e.target.dataset.day + moves[e.key];
    const btn = dp.grid.querySelector('[data-day="' + day + '"]');
    if (btn) btn.focus();
    else { shift(moves[e.key] > 0 ? 1 : -1); focusDay(moves[e.key] > 0 ? 1 : 31); }
  });
}

function focusDay(day) {
  const btns = dp.grid.querySelectorAll("[data-day]");
  const target = dp.grid.querySelector('[data-day="' + day + '"]') || btns[btns.length - 1];
  if (target) target.focus();
}

function renderCalendar() {
  dp.grid.textContent = "";
  const month = +dp.monthSelect.value, year = +dp.yearSelect.value;
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const selected = parseDateDMY($("convDate").value);

  for (let i = 0; i < firstDay; i++) dp.grid.appendChild(el("span"));
  for (let day = 1; day <= daysInMonth; day++) {
    const btn = el("button", "", day);
    btn.type = "button";
    btn.dataset.day = day;
    btn.setAttribute("aria-label", day + " " + MONTHS[month] + " " + year);
    if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) btn.setAttribute("aria-current", "date");
    if (selected.valid && selected.day === day && selected.month === month + 1 && selected.year === year) btn.setAttribute("aria-pressed", "true");
    btn.addEventListener("click", () => pickDate(day, month + 1, year));
    dp.grid.appendChild(btn);
  }
}

function pickDate(day, month, year) {
  $("convDate").value = formatDMY(day, month, year);
  $("convDate").removeAttribute("aria-invalid");
  closeDatePicker(true);
  liveConvert();
}

function openDatePicker() {
  const parsed = parseDateDMY($("convDate").value);
  const now = new Date();
  dp.monthSelect.value = parsed.valid ? parsed.month - 1 : now.getMonth();
  dp.yearSelect.value = parsed.valid ? parsed.year : now.getFullYear();
  renderCalendar();
  $("datePicker").classList.remove("hidden");
  $("datePickerBtn").setAttribute("aria-expanded", "true");
  const target = dp.grid.querySelector('[aria-pressed="true"]') || dp.grid.querySelector('[aria-current="date"]') || dp.grid.querySelector("[data-day]");
  if (target) target.focus();
}

function closeDatePicker(restoreFocus) {
  const picker = $("datePicker");
  if (picker.classList.contains("hidden")) return;
  picker.classList.add("hidden");
  $("datePickerBtn").setAttribute("aria-expanded", "false");
  if (restoreFocus) $("datePickerBtn").focus();
}

/* =====================================================================
   THEMES
   ===================================================================== */

const root = document.documentElement;

function currentMode() { return root.classList.contains("light") ? "light" : "dark"; }

function isValidTheme(slug, mode) {
  return THEMES.some((t) => t.slug === slug && t.group.toLowerCase() === mode);
}

function applyTheme(mode) {
  const key = mode === "light" ? STORE.lightTheme : STORE.darkTheme;
  let slug = store.get(key) || "";
  if (!isValidTheme(slug, mode)) slug = "";
  Array.from(root.classList).forEach((c) => { if (c === "light" || c.indexOf("theme-") === 0) root.classList.remove(c); });
  if (mode === "light") root.classList.add("light");
  if (slug) root.classList.add(slug);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg-start").trim() || "#0f0f1a");
  const toggle = $("toggleTheme");
  if (toggle) toggle.setAttribute("aria-label", mode === "light" ? "Switch to dark mode" : "Switch to light mode");
  syncThemePanel();
}

function setThemeMode(mode) {
  store.set(STORE.mode, mode);
  applyTheme(mode);
}

function setTheme(slug, group) {
  const mode = group.toLowerCase() === "light" ? "light" : "dark";
  store.set(mode === "light" ? STORE.lightTheme : STORE.darkTheme, slug);
  setThemeMode(mode);
}

function buildThemePanel() {
  const panel = $("themeSwitcherPanel");
  panel.textContent = "";
  ["Dark", "Light"].forEach((group) => {
    panel.appendChild(el("div", "theme-group-label", group));
    THEMES.filter((t) => t.group === group).forEach((theme) => {
      const btn = el("button", "theme-option");
      btn.type = "button";
      btn.dataset.slug = theme.slug;
      btn.dataset.group = group;
      const sw = el("span", "theme-swatch");
      sw.setAttribute("aria-hidden", "true");
      theme.swatch.forEach((c) => { const dot = el("span"); dot.style.backgroundColor = c; sw.appendChild(dot); });
      btn.append(sw, el("span", "theme-option-name", theme.name));
      btn.addEventListener("click", () => setTheme(theme.slug, group));
      panel.appendChild(btn);
    });
  });
  syncThemePanel();
}

function syncThemePanel() {
  const mode = currentMode();
  const slug = Array.from(root.classList).find((c) => c.indexOf("theme-") === 0) || "";
  document.querySelectorAll("#themeSwitcherPanel .theme-option").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.group.toLowerCase() === mode && b.dataset.slug === slug));
  });
}

function toggleThemePanel(open) {
  const panel = $("themeSwitcherPanel"), btn = $("themeSwitcherBtn");
  const show = open === undefined ? panel.classList.contains("hidden") : open;
  panel.classList.toggle("hidden", !show);
  btn.setAttribute("aria-expanded", String(show));
  if (show) {
    const activeOpt = panel.querySelector('[aria-pressed="true"]') || panel.querySelector(".theme-option");
    if (activeOpt) activeOpt.focus();
  }
}

/* =====================================================================
   INFO MODAL
   ===================================================================== */

let modalOpener = null;

function renderInfoModal(filterText) {
  const body = $("infoModalBody");
  body.textContent = "";
  const q = (filterText || "").toLowerCase().trim();
  const matches = TZ_REFERENCE.filter((r) => !q ||
    r.abbr.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) ||
    r.country.toLowerCase().includes(q) || r.cities.some((c) => c.toLowerCase().includes(q)));

  if (!matches.length) {
    body.appendChild(el("p", "no-results", "No matching timezone, country or city."));
    return;
  }
  const grid = el("div", "info-guide-grid");
  for (const ref of matches) {
    const card = el("div", "info-guide-card");
    const head = el("div", "info-guide-header");
    head.append(el("span", "info-guide-abbr", ref.abbr), el("span", "info-guide-offset", ref.offset));
    const cities = el("div", "info-guide-cities");
    for (const city of ref.cities) {
      const pill = el("button", "city-pill", city);
      pill.type = "button";
      pill.title = "Add " + city + " clock";
      pill.addEventListener("click", () => {
        closeInfoModal(false);
        // Prefer the city's own IANA zone (e.g. Tbilisi -> Asia/Tbilisi) so its badge is right.
        // Only when its offsets match the card (avoids e.g. San Juan PR -> San Juan, Argentina).
        const best = searchTimezones(city, 1)[0];
        const cardZone = resolveZone(ref.zone);
        const zone = best && best.score >= 105 && sameOffsets(best.zone, cardZone) ? best.zone : cardZone;
        if (hasClock(zone)) highlightCard(findCard(zone));
        else addClock(zone, city);
      });
      cities.appendChild(pill);
    }
    card.append(head, el("div", "info-guide-name", ref.name), el("div", "info-guide-country", ref.country), cities);
    grid.appendChild(card);
  }
  body.appendChild(grid);
}

function openInfoModal() {
  modalOpener = document.activeElement;
  renderInfoModal($("infoSearchInput").value);
  $("infoModalOverlay").classList.remove("hidden");
  root.classList.add("modal-open");
  $("infoSearchInput").focus();
}

function closeInfoModal(restoreFocus) {
  const overlay = $("infoModalOverlay");
  if (overlay.classList.contains("hidden")) return;
  overlay.classList.add("hidden");
  root.classList.remove("modal-open");
  if (restoreFocus !== false && modalOpener && modalOpener.focus) modalOpener.focus();
}

function trapFocus(e) {
  if (e.key !== "Tab") return;
  const focusables = $("infoModal").querySelectorAll("button, input, [tabindex]:not([tabindex='-1'])");
  if (!focusables.length) return;
  const first = focusables[0], last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* =====================================================================
   INIT
   ===================================================================== */

function initConverter() {
  const fromInput = $("fromTzInput"), toInput = $("toTzInput");
  const timeEl = $("convTime"), dateEl = $("convDate");

  const onZonePicked = (input) => (item) => {
    input.value = item.label;
    input.dataset.zone = item.zone;
    delete input.dataset.note;
    liveConvert();
  };
  createCombobox({ inputId: "fromTzInput", listId: "fromResults", onSelect: onZonePicked(fromInput), onInput: () => liveConvert(400), onEnter: () => doConvert(false) });
  createCombobox({ inputId: "toTzInput", listId: "toResults", onSelect: onZonePicked(toInput), onInput: () => liveConvert(400), onEnter: () => doConvert(false) });

  if (localZone) {
    fromInput.value = getZoneLabel(localZone);
    fromInput.dataset.zone = localZone;
  }

  $("swapTz").addEventListener("click", () => {
    const a = { v: fromInput.value, z: fromInput.dataset.zone, n: fromInput.dataset.note };
    const b = { v: toInput.value, z: toInput.dataset.zone, n: toInput.dataset.note };
    const assign = (input, s) => {
      input.value = s.v;
      if (s.z) input.dataset.zone = s.z; else delete input.dataset.zone;
      if (s.n) input.dataset.note = s.n; else delete input.dataset.note;
    };
    assign(fromInput, b);
    assign(toInput, a);
    liveConvert();
  });

  timeEl.addEventListener("input", () => liveConvert(350));
  timeEl.addEventListener("blur", () => {
    const t = parseTimeInput(timeEl.value, $("convAmpm").value);
    if (t) { setTimeFields(t.hour, t.minute); liveConvert(); }
  });
  timeEl.addEventListener("keydown", (e) => { if (e.key === "Enter") doConvert(false); });
  $("convAmpm").addEventListener("change", () => liveConvert());

  dateEl.addEventListener("input", () => liveConvert(350));
  dateEl.addEventListener("blur", () => {
    const d = parseDateDMY(dateEl.value);
    if (d.valid) dateEl.value = formatDMY(d.day, d.month, d.year);
  });
  dateEl.addEventListener("keydown", (e) => { if (e.key === "Enter") doConvert(false); });

  $("useNow").addEventListener("click", () => { setNow(); doConvert(false); });
  $("doConvert").addEventListener("click", () => doConvert(false));

  buildDatePicker();
  $("datePickerBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    if ($("datePicker").classList.contains("hidden")) openDatePicker(); else closeDatePicker(false);
  });
  $("datePicker").addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); closeDatePicker(true); } });
  document.addEventListener("click", (e) => {
    const picker = $("datePicker");
    if (!picker.classList.contains("hidden") && !picker.contains(e.target) && !$("datePickerBtn").contains(e.target)) closeDatePicker(false);
  });

  const toggle = $("toggleConverter"), panel = $("converterPanel");
  const setOpen = (open) => {
    panel.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    store.set(STORE.converterOpen, open ? "1" : "0");
  };
  const saved = store.get(STORE.converterOpen);
  setOpen(saved ? saved === "1" : window.innerWidth >= 700);
  toggle.addEventListener("click", () => setOpen(panel.classList.contains("hidden")));

  setNow();
}

function init() {
  applyTheme(currentMode());
  buildThemePanel();

  // Clocks
  clocks = loadClocks();
  setSortMode(store.get(STORE.sort) || "custom");
  renderHero();
  renderClocks({ animate: true });
  lastMinute = Math.floor(Date.now() / 60000);
  updateHero(new Date(), true);
  scheduleTick();

  document.querySelectorAll(".seg [data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => { setSortMode(btn.dataset.sort); renderClocks(); });
  });
  $("resetClocks").addEventListener("click", resetClocks);

  // Main search: add a clock
  const searchInput = $("searchInput");
  createCombobox({
    inputId: "searchInput",
    listId: "searchResults",
    markAdded: true,
    onSelect: (item) => {
      searchInput.value = "";
      addClock(item.zone, item.label);
    }
  });

  initConverter();

  // Theme controls
  $("toggleTheme").addEventListener("click", () => setThemeMode(currentMode() === "light" ? "dark" : "light"));
  $("themeSwitcherBtn").addEventListener("click", (e) => { e.stopPropagation(); toggleThemePanel(); });
  document.addEventListener("click", (e) => {
    const panel = $("themeSwitcherPanel");
    if (!panel.classList.contains("hidden") && !panel.contains(e.target) && !$("themeSwitcherBtn").contains(e.target)) toggleThemePanel(false);
  });
  $("themeSwitcherPanel").addEventListener("keydown", (e) => {
    if (e.key === "Escape") { toggleThemePanel(false); $("themeSwitcherBtn").focus(); }
  });

  // Guide modal
  $("infoBtn").addEventListener("click", openInfoModal);
  $("closeInfoModal").addEventListener("click", () => closeInfoModal());
  $("infoModalOverlay").addEventListener("click", (e) => { if (e.target === e.currentTarget) closeInfoModal(); });
  $("infoModal").addEventListener("keydown", trapFocus);
  $("infoSearchInput").addEventListener("input", (e) => renderInfoModal(e.target.value));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeInfoModal();
  });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
