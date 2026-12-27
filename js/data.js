/* =====================================================================
   Aintinai: One State, Five Worlds — Data Module
   All facts are general heritage/travel knowledge; budget figures are
   clearly marked as approximate estimates for student planning.
   ===================================================================== */

const THINAI_DATA = [
  {
    id: 'kurinji',
    nameEn: 'Kurinji',
    nameTa: 'குறிஞ்சி',
    subtitleEn: 'Mountains & Mist',
    subtitleTa: 'மலையும் மலை சார்ந்த இடமும்',
    flower: 'Kurinji (blooms once every 12 years)',
    mood: 'Midnight blue & violet',
    season: 'Oct – Mar',
    palette: {
      skyTop: '#171b26',
      skyBottom: '#2a3245',
      accent: '#d4a359',
      accent2: '#b8b0cc',
      glow: 'rgba(212, 163, 89, 0.28)'
    },
    taglineEn: 'Blue hills, silver mist, and the whistle of a heritage toy train.',
    taglineTa: 'நீலமலைகளும் வெள்ளிப் பனியும் மலை ரயிலின் ஓசையும்.',
    effect: 'mist',
    destinations: ['ooty']
  },
  {
    id: 'mullai',
    nameEn: 'Mullai',
    nameTa: 'முல்லை',
    subtitleEn: 'Forest & Pasture',
    subtitleTa: 'காடும் காடு சார்ந்த இடமும்',
    flower: 'Mullai (wild jasmine)',
    mood: 'Evening emerald green',
    season: 'Nov – Apr',
    palette: {
      skyTop: '#121d17',
      skyBottom: '#22362a',
      accent: '#c9b37e',
      accent2: '#8ba888',
      glow: 'rgba(139, 168, 136, 0.28)'
    },
    taglineEn: 'Teak canopies, river bends, and fireflies waking at dusk.',
    taglineTa: 'தேக்குக் காடுகளும் நதி வளைவுகளும் அந்தி மின்மினிகளும்.',
    effect: 'fireflies',
    destinations: ['mudumalai']
  },
  {
    id: 'marutham',
    nameEn: 'Marutham',
    nameTa: 'மருதம்',
    subtitleEn: 'Farmland & Temples',
    subtitleTa: 'வயலும் வயல் சார்ந்த இடமும்',
    flower: 'Marutham (river queen)',
    mood: 'Dawn gold & saffron',
    season: 'Oct – Mar',
    palette: {
      skyTop: '#211710',
      skyBottom: '#49301e',
      accent: '#d4a359',
      accent2: '#e8cfa0',
      glow: 'rgba(212, 163, 89, 0.30)'
    },
    taglineEn: 'Chola granite, Cauvery fields, and golden morning bells.',
    taglineTa: 'சோழர் சிற்பங்களும் காவிரி வயல்களும் காலை மணி ஓசையும்.',
    effect: 'sunbeams',
    destinations: ['thanjavur', 'madurai']
  },
  {
    id: 'neithal',
    nameEn: 'Neithal',
    nameTa: 'நெய்தல்',
    subtitleEn: 'Coast & Horizon',
    subtitleTa: 'கடலும் கடல் சார்ந்த இடமும்',
    flower: 'Neithal (water lily)',
    mood: 'Sunset coral & teal',
    season: 'Nov – Feb',
    palette: {
      skyTop: '#102126',
      skyBottom: '#244247',
      accent: '#c86b49',
      accent2: '#7da9a8',
      glow: 'rgba(200, 107, 73, 0.28)'
    },
    taglineEn: 'Shore temples, three-ocean dawns, and salt-scented wind.',
    taglineTa: 'கடற்கரைக் கோயிலும் முக்கடல் உதயமும் உப்புக் காற்றும்.',
    effect: 'waves',
    destinations: ['mahabalipuram', 'kanyakumari']
  },
  {
    id: 'palai',
    nameEn: 'Palai',
    nameTa: 'பாலை',
    subtitleEn: 'Arid Land & Ruins',
    subtitleTa: 'சுரமும் சுரம் சார்ந்த இடமும்',
    flower: 'Palai (desert bloom)',
    mood: 'Warm sand & rust',
    season: 'Dec – Feb',
    palette: {
      skyTop: '#241610',
      skyBottom: '#573422',
      accent: '#d69f6a',
      accent2: '#e3c19b',
      glow: 'rgba(214, 159, 106, 0.28)'
    },
    taglineEn: 'Wind-swept dunes, weathered stones, and the edge of the map.',
    taglineTa: 'மணற்காற்றும் பழைய கற்களும் இந்தியாவின் விளிம்பும்.',
    effect: 'sand',
    destinations: ['dhanushkodi']
  }
];

const DESTINATIONS = [
  {
    id: 'ooty',
    thinai: 'kurinji',
    nameEn: 'Ooty',
    nameTa: 'ஊட்டி (உதகமண்டலம்)',
    region: 'Nilgiris',
    elevation: '2,240 m',
    bestSeason: 'October to March (cool mist); April to May for summer flower shows.',
    localFood: 'Nilgiri tea & South Indian filter coffee',
    foodId: 'tea',
    approxDailyBudget: 2400,
    mapX: 98,
    mapY: 162,
    summaryEn: 'Queen of the Nilgiris, wrapped in tea terraces, eucalyptus scent, and UNESCO heritage rails.',
    summaryTa: 'தேயிலைத் தோட்டங்களும் யூகலிப்டஸ் மணமும் பாரம்பரிய மலை ரயிலும் நிறைந்த மலை நகரம்.',
    diary: 'My fingers went numb holding the brass railing at dawn as the mist rolled over the tea slopes like a velvet blanket. When the blue Nilgiri Mountain Railway whistle echoed off the ridge, someone handed me a steaming steel tumbler of tea—and suddenly the whole mountain felt warm.',
    culture: 'Home to indigenous Toda, Kota, and Badaga communities whose embroidery, pastoral traditions, and hill festivals predate colonial estates by centuries.',
    heritage: 'The Nilgiri Mountain Railway (opened 1899–1908) is a UNESCO World Heritage rack-and-pinion line climbing through tunnels, viaducts, and shola forests.',
    travelTip: 'Book the toy train window seat early, carry a light woollen layer even in summer, and start Doddabetta visits before 9 AM to beat the cloud cover.',
    photos: [
      { src: 'images/ooty-1.jpg', alt: 'Misty tea plantation slopes in Ooty, Nilgiris' },
      { src: 'images/ooty-2.jpg', alt: 'Passengers at a rest stop beside the blue Nilgiri Mountain Railway train' },
      { src: 'images/ooty-3.jpg', alt: 'Wide panoramic view of Ooty valley and clouds from Doddabetta peak' }
    ]
  },
  {
    id: 'mudumalai',
    thinai: 'mullai',
    nameEn: 'Mudumalai',
    nameTa: 'முதுமலை',
    region: 'Nilgiri Biosphere',
    elevation: '960 m',
    bestSeason: 'November to April for pleasant weather and clearer wildlife sightings.',
    localFood: 'Clay-pot Ven Pongal & warm sambar',
    foodId: 'pongal',
    approxDailyBudget: 2200,
    mapX: 82,
    mapY: 136,
    summaryEn: 'Where deciduous forests meet the Moyar River and spotted deer graze in golden dusk.',
    summaryTa: 'மோயார் நதியோரம் காடுகளும் புள்ளிமான்களும் யானைகளும் வாழும் இயற்கை சரணாலயம்.',
    diary: 'We turned off the engine near the Moyar bend and listened. A peacock called twice from the tall grass, spotted deer stepped calmly across the golden trail, and down by the water a camp elephant bathed lazily in the evening current. No soundtrack could beat that silence.',
    culture: 'Part of the Nilgiri Biosphere Reserve, bordering Wayanad and Bandipur, supporting forest-dwelling communities and traditional conservation knowledge.',
    heritage: 'Mudumalai is one of South India’s oldest wildlife sanctuaries and a crucial elephant and tiger corridor connecting the Western Ghats.',
    travelTip: 'Use only official forest department safari vehicles, wear muted earthy colours, stay silent near animals, and avoid plastic bottles inside the reserve.',
    photos: [
      { src: 'images/mudumalai-1.jpg', alt: 'Peacock walking through evening tall grass in Mudumalai' },
      { src: 'images/mudumalai-2.jpg', alt: 'Herd of spotted deer grazing in sunlit Mudumalai Tiger Reserve' },
      { src: 'images/mudumalai-3.jpg', alt: 'Elephant bathing in the Moyar River at Mudumalai' }
    ]
  },
  {
    id: 'thanjavur',
    thinai: 'marutham',
    nameEn: 'Thanjavur',
    nameTa: 'தஞ்சாவூர்',
    region: 'Cauvery Delta',
    elevation: '88 m',
    bestSeason: 'October to March when the delta breezes are cool and harvests turn gold.',
    localFood: 'Festive banana leaf meal',
    foodId: 'bananaleaf',
    approxDailyBudget: 1800,
    mapX: 214,
    mapY: 228,
    summaryEn: 'The Chola heartland of soaring granite towers, bronze artistry, and endless green rice fields.',
    summaryTa: 'பெரிய கோயிலின் கம்பீரமும் சோழர் கலையும் காவிரி வயல்களும் கொண்ட நகரம்.',
    diary: 'Standing inside the courtyard of Brihadeeswarar Temple at sunrise feels like stepping inside a carved poem. Every granite frieze holds a dancer, a musician, or a story from a thousand years ago—and somehow the stone glows like warm honey in the morning sun.',
    culture: 'Celebrated as the cultural capital of Tamil Nadu, famous for Thanjavur gold-leaf paintings, bronze casting, Bharatanatyam, and Carnatic music.',
    heritage: 'Built by Raja Raja Chola I in the 11th century, the Brihadeeswarar Temple is a UNESCO World Heritage Great Living Chola Temple.',
    travelTip: 'Visit the Big Temple early morning or around 5 PM for soft golden light and cooler stone floors; carry socks for walking on warm sun-baked granite.',
    photos: [
      { src: 'images/thanjavur-1.jpg', alt: 'Second gopuram gateway of Brihadeeswarar Temple in Thanjavur' },
      { src: 'images/thanjavur-2.jpg', alt: 'Detailed stone sculptures carved on Brihadeeswarar Temple entrance' },
      { src: 'images/thanjavur-3.jpg', alt: 'Close-up of Chola guardian sculpture at Brihadeeswarar Temple' }
    ]
  },
  {
    id: 'madurai',
    thinai: 'marutham',
    nameEn: 'Madurai',
    nameTa: 'மதுரை',
    region: 'Vaigai Valley',
    elevation: '101 m',
    bestSeason: 'October to March; April hosts the vibrant Chithirai festival.',
    localFood: 'Soft Idli Sambar & crispy Masala Dosa',
    foodId: 'idli',
    approxDailyBudget: 1700,
    mapX: 158,
    mapY: 312,
    summaryEn: 'The sleepless city on the Vaigai, woven from jasmine markets, Nayak arches, and Sangam memory.',
    summaryTa: 'வைகைக் கரையில் மல்லிகை மணமும் சங்க கால வரலாறும் திகழும் தூங்கா நகரம்.',
    diary: 'Madurai wakes up with flowers and coffee. Walking from the old market toward Thirumalai Nayakkar Mahal, I traced every carved arch and stone statue left by the Nayak era. By nightfall the streets smelled of roasted cumin, jasmine garlands, and rain.',
    culture: 'Often called Thoonga Nagaram (the city that never sleeps), Madurai is linked with the ancient Sangam literary academies and renowned for jasmine and street food.',
    heritage: 'Thirumalai Nayakkar Mahal, built in 1636, blends Dravidian and Indo-Saracenic architecture with monumental stucco pillars and arched corridors.',
    travelTip: 'Explore the palace in the morning for crisp photographs and stay late afternoon for the evening sound-and-light experience; dress modestly at temples.',
    photos: [
      { src: 'images/madurai-1.jpg', alt: 'Garlanded statue of King Thirumalai Nayak in Madurai' },
      { src: 'images/madurai-2.jpg', alt: 'Courtyard and ancient stone sculptures outside Thirumalai Nayak Palace' },
      { src: 'images/madurai-3.jpg', alt: 'Arched stone doorway entrance of Thirumalai Nayak Palace, Madurai' }
    ]
  },
  {
    id: 'mahabalipuram',
    thinai: 'neithal',
    nameEn: 'Mahabalipuram',
    nameTa: 'மாமல்லபுரம்',
    region: 'Coromandel Coast',
    elevation: '12 m',
    bestSeason: 'November to February for gentle coastal winds and clear blue skies.',
    localFood: 'Coastal Meen Kuzhambu with steamed rice',
    foodId: 'fish',
    approxDailyBudget: 2100,
    mapX: 254,
    mapY: 112,
    summaryEn: 'Salt-carved granite shrines where Pallava legends greet the waves of the Bay of Bengal.',
    summaryTa: 'வங்கக் கடலோரம் பல்லவர் சிற்பங்களும் கடற்கரைக் கோயிலும் காட்சி தரும் நகரம்.',
    diary: 'Wind tore the red saris into bright flags right in front of the Shore Temple. I sat by the palms listening to the Bay of Bengal fold onto the sand, thinking how many monsoons this 8th-century granite silhouette has quietly outlived.',
    culture: 'Living stone-carving workshops line the town today, carrying forward the sculptural traditions of the Pallava artisans.',
    heritage: 'The Group of Monuments at Mahabalipuram (Shore Temple, Pancha Rathas, bas-reliefs) is a UNESCO World Heritage Site dating to the 7th–8th centuries.',
    travelTip: 'Start at the Shore Temple just after sunrise, walk to Pancha Rathas before midday heat peaks, and end with fresh coconut water by the beach.',
    photos: [
      { src: 'images/mahabalipuram-1.jpg', alt: 'Shore Temple in Mahabalipuram with women in bright red saris' },
      { src: 'images/mahabalipuram-2.jpg', alt: 'Visitors walking past the rock-cut Pancha Rathas monuments' },
      { src: 'images/mahabalipuram-3.jpg', alt: 'Coconut palms and thatched umbrellas along Mahabalipuram beach' }
    ]
  },
  {
    id: 'kanyakumari',
    thinai: 'neithal',
    nameEn: 'Kanyakumari',
    nameTa: 'கன்னியாகுமரி',
    region: 'Southernmost Tip',
    elevation: '0 m',
    bestSeason: 'October to March; full moon evenings reveal simultaneous sunset and moonrise.',
    localFood: 'Crisp golden Masala Dosa with chutneys',
    foodId: 'dosa',
    approxDailyBudget: 1900,
    mapX: 130,
    mapY: 422,
    summaryEn: 'Where the Arabian Sea, Bay of Bengal, and Indian Ocean meet beneath painted skies.',
    summaryTa: 'முக்கடலும் சங்கமிக்கும் தென்னகத்தின் அழகிய முனை நகரம்.',
    diary: 'At 5:45 AM the horizon was pure slate, then a single amber seam split the clouds behind the ferry jetty. People waded ankle-deep into the meeting of three oceans, watching the red dome of Vivekananda Rock catch the first spark of day.',
    culture: 'A crossroads of Tamil, Malayalam, and maritime traditions—celebrating coastal fisherfolk heritage, classical literature, and historic churches.',
    heritage: 'Home to the Vivekananda Rock Memorial (1970), the soaring Thiruvalluvar Statue honoring the author of Thirukkural, and Our Lady of Ransom Church.',
    travelTip: 'Reach the sunrise view point 25 minutes before dawn and check ferry timings in advance, as rough sea conditions can briefly pause crossings.',
    photos: [
      { src: 'images/kanyakumari-1.jpg', alt: 'Golden sunrise over the ocean and ferry jetty at Kanyakumari' },
      { src: 'images/kanyakumari-2.jpg', alt: 'Coastal view of Our Lady of Ransom Church and Kanyakumari shoreline' },
      { src: 'images/kanyakumari-3.jpg', alt: 'Steps leading up to the red-roofed Vivekananda Rock Memorial' }
    ]
  },
  {
    id: 'dhanushkodi',
    thinai: 'palai',
    nameEn: 'Dhanushkodi',
    nameTa: 'தனுஷ்கோடி',
    region: 'Rameswaram Island',
    elevation: '3 m',
    bestSeason: 'November to February when daytime winds are cool and seas stay calm.',
    localFood: 'Hot Filter Coffee & coastal fish curry',
    foodId: 'tea',
    approxDailyBudget: 2000,
    mapX: 234,
    mapY: 344,
    summaryEn: 'A luminous sandbar at the tip of Pamban Island shaped by cyclones, sea birds, and silence.',
    summaryTa: 'புயல் வரலாறும் கடல் பறவைகளும் அமைதியும் நிறைந்த பாம்பன் தீவின் முனை.',
    diary: 'The road narrows until ocean breathes on both sides. At Arichal Munai, locals leaned against the striped embankment laughing into the salt wind while tiny shorebirds mirrored themselves in shallow pools. It feels like standing on the final comma of a long poem.',
    culture: 'Fishing hamlets dot the sandbar, preserving resilience after the devastating 1964 cyclone that reshaped the town.',
    heritage: 'Once a bustling ferry port linking India and Sri Lanka, Dhanushkodi’s weathered remains and Arichal Munai mark the start of the coral shoals of Adam’s Bridge.',
    travelTip: 'Visit between 7 AM and 10 AM, carry drinking water and sun protection, and remember that access to the tip usually closes before dusk.',
    photos: [
      { src: 'images/dhanushkodi-1.jpg', alt: 'Arichal Munai emblem pillar at Dhanushkodi with locals by the sea' },
      { src: 'images/dhanushkodi-2.jpg', alt: 'Panoramic golden-hour view of fishing boats along Dhanushkodi coast' },
      { src: 'images/dhanushkodi-3.jpg', alt: 'Shorebirds wading in shallow reflective waters at Dhanushkodi' }
    ]
  }
];

const FOODS = [
  {
    id: 'tea',
    nameEn: 'Filter Coffee',
    nameTa: 'ஃபில்டர் காபி',
    thinai: 'kurinji',
    origin: 'Ooty & Across Tamil Nadu',
    type: 'Beverage',
    flavor: 'Aromatic · Frothy · Comforting',
    note: 'Brewed in a brass or steel percolator and poured high between tumbler and dabarah for that signature frothy crest.',
    img: 'images/food-tea.jpg',
    approxPrice: '₹20 – ₹50 (approx.)'
  },
  {
    id: 'pongal',
    nameEn: 'Ven Pongal',
    nameTa: 'வெண் பொங்கல்',
    thinai: 'mullai',
    origin: 'Forest Borders & Villages',
    type: 'Harvest Dish',
    flavor: 'Warm · Peppery · Ghee-rich',
    note: 'Slow-cooked rice and moong dal simmered with black pepper, cumin, ginger, and curry leaves—traditionally boiled in clay pots during Pongal.',
    img: 'images/food-pongal.jpg',
    approxPrice: '₹60 – ₹120 (approx.)'
  },
  {
    id: 'bananaleaf',
    nameEn: 'Banana Leaf Meal',
    nameTa: 'வாழை இலை விருந்து',
    thinai: 'marutham',
    origin: 'Thanjavur Delta',
    type: 'Full Thali',
    flavor: 'Balanced · Festive · Wholesome',
    note: 'A joyous spread served on a fresh green plantain leaf—combining pickles, vegetables, lentils, crisp papadam, sweet, and steamed rice.',
    img: 'images/food-bananaleaf.jpg',
    approxPrice: '₹120 – ₹250 (approx.)'
  },
  {
    id: 'idli',
    nameEn: 'Idli Sambar',
    nameTa: 'இட்லி சாம்பார்',
    thinai: 'marutham',
    origin: 'Madurai & Statewide',
    type: 'Breakfast',
    flavor: 'Soft · Tangy · Light',
    note: 'Cloud-soft fermented rice-and-lentil cakes paired with hot drumstick sambar, coconut chutney, and fiery tomato chutney.',
    img: 'images/food-idli.jpg',
    approxPrice: '₹40 – ₹90 (approx.)'
  },
  {
    id: 'dosa',
    nameEn: 'Masala Dosa',
    nameTa: 'மசாலா தோசை',
    thinai: 'neithal',
    origin: 'Kanyakumari & Coastal Towns',
    type: 'Crepe',
    flavor: 'Crisp · Golden · Savoury',
    note: 'Paper-thin fermented batter roasted crisp on a cast-iron griddle until amber gold, served piping hot with chutneys and sambar.',
    img: 'images/food-dosa.jpg',
    approxPrice: '₹60 – ₹130 (approx.)'
  },
  {
    id: 'fish',
    nameEn: 'Meen Kuzhambu',
    nameTa: 'மீன் குழம்பு',
    thinai: 'neithal',
    origin: 'Mahabalipuram & Coast',
    type: 'Coastal Curry',
    flavor: 'Tangy · Spiced · Rich',
    note: 'Fresh coastal fish simmered in a tangy tamarind, shallot, tomato, and roasted-spice gravy—best ladled generously over steaming rice.',
    img: 'images/food-fish.jpg',
    approxPrice: '₹150 – ₹300 (approx.)'
  }
];

const QUIZ_QUESTIONS = [
  {
    q: 'Your alarm rings at 5:30 AM on vacation. What wakes you up?',
    options: [
      { text: 'Misty mountain air and a distant train whistle', thinai: 'kurinji' },
      { text: 'Peacock calls echoing through teak trees', thinai: 'mullai' },
      { text: 'Temple bells drifting across golden fields', thinai: 'marutham' },
      { text: 'Salt spray and sunrise crashing over rocks', thinai: 'neithal' },
      { text: 'Endless wind, sandbars, and quiet horizons', thinai: 'palai' }
    ]
  },
  {
    q: 'Pick your ideal soundtrack for a road trip.',
    options: [
      { text: 'Soft piano & rain tapping on glass', thinai: 'kurinji' },
      { text: 'Crickets, leaves, and a gentle river', thinai: 'mullai' },
      { text: 'Classical flute and morning nadaswaram', thinai: 'marutham' },
      { text: 'Rhythmic ocean waves & gulls', thinai: 'neithal' },
      { text: 'Desert breeze humming across open roads', thinai: 'palai' }
    ]
  },
  {
    q: 'Which colour palette speaks to your soul?',
    options: [
      { text: 'Midnight blue & soft violet', thinai: 'kurinji' },
      { text: 'Deep emerald & firefly gold', thinai: 'mullai' },
      { text: 'Dawn saffron & warm granite', thinai: 'marutham' },
      { text: 'Sunset coral & lagoon teal', thinai: 'neithal' },
      { text: 'Warm sand, rust & burnt amber', thinai: 'palai' }
    ]
  },
  {
    q: 'What are you ordering first when you reach town?',
    options: [
      { text: 'Steaming filter coffee in a steel tumbler', thinai: 'kurinji' },
      { text: 'Hot clay-pot Ven Pongal with pepper', thinai: 'mullai' },
      { text: 'A full celebratory banana leaf meal', thinai: 'marutham' },
      { text: 'Fresh coastal Meen Kuzhambu & rice', thinai: 'neithal' },
      { text: 'Simple tea & crispy dosa after a long walk', thinai: 'palai' }
    ]
  },
  {
    q: 'Your dream souvenir from Tamil Nadu is…',
    options: [
      { text: 'A tin of fresh Nilgiri hill tea', thinai: 'kurinji' },
      { text: 'Pressed forest leaves & wildlife photos', thinai: 'mullai' },
      { text: 'A miniature bronze or Thanjavur print', thinai: 'marutham' },
      { text: 'A shell bracelet & sunrise postcard', thinai: 'neithal' },
      { text: 'A journal full of quiet reflections', thinai: 'palai' }
    ]
  }
];

const DEFAULT_VLOGS = [
  {
    id: 'v1',
    title: 'Ep 01 · Mist & Toy Trains in Ooty',
    thinai: 'kurinji',
    duration: '08:42',
    youtubeId: '9crOdUJRRF0',
    thumb: 'images/ooty-2.jpg',
    desc: 'Riding the heritage Nilgiri Mountain Railway up into the clouds of Kurinji.'
  },
  {
    id: 'v2',
    title: 'Ep 02 · Chola Stone & Golden Dawn',
    thinai: 'marutham',
    duration: '11:15',
    youtubeId: 'RCAJ14FVqqk',
    thumb: 'images/thanjavur-1.jpg',
    desc: 'Walking from Madurai to Thanjavur Big Temple and the storied Chola courtyard.'
  },
  {
    id: 'v3',
    title: 'Ep 03 · Salt Wind to Dhanushkodi',
    thinai: 'palai',
    duration: '09:58',
    youtubeId: '4BuyNjbgC1c',
    thumb: 'images/dhanushkodi-2.jpg',
    desc: 'Exploring Rameswaram, Ram Setu, and the quiet sandbar at the tip of Tamil Nadu.'
  }
];

// Exact attribution for every downloaded Wikimedia Commons photo
const CREDITS_DATA = [
  { key: 'ooty-1', file: 'images/ooty-1.jpg', label: 'Ooty', title: 'Tea garden ooty nilgiris, india.jpg', author: 'PiolAtif', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Tea_garden_ooty_nilgiris,_india.jpg' },
  { key: 'ooty-2', file: 'images/ooty-2.jpg', label: 'Ooty', title: 'Rest Stop Along the Nilgiri Mountain Railway (15075010526).jpg', author: 'David Brossard', license: 'CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:Rest_Stop_Along_the_Nilgiri_Mountain_Railway_(15075010526).jpg' },
  { key: 'ooty-3', file: 'images/ooty-3.jpg', label: 'Ooty', title: 'Doddabetta viewOf Ooty 1.jpg', author: 'VasuVR', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Doddabetta_viewOf_Ooty_1.jpg' },
  { key: 'mudumalai-1', file: 'images/mudumalai-1.jpg', label: 'Mudumalai', title: 'Evening stroll in Kargudi - Peacock.jpg', author: 'Shaan Vinoth', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Evening_stroll_in_Kargudi_-_Peacock.jpg' },
  { key: 'mudumalai-2', file: 'images/mudumalai-2.jpg', label: 'Mudumalai', title: 'Spotted deers @ Mudumalai Tiger Reserve - panoramio.jpg', author: 'Jaseem Hamza', license: 'CC BY 3.0', source: 'https://commons.wikimedia.org/wiki/File:Spotted_deers_@_Mudumalai_Tiger_Reserve_-_panoramio.jpg' },
  { key: 'mudumalai-3', file: 'images/mudumalai-3.jpg', label: 'Mudumalai', title: 'Moyar River Camp Elephant Bath Mudumalai Mar21 A7C 00333.jpg', author: 'Timothy A. Gonsalves', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Moyar_River_Camp_Elephant_Bath_Mudumalai_Mar21_A7C_00333.jpg' },
  { key: 'thanjavur-1', file: 'images/thanjavur-1.jpg', label: 'Thanjavur', title: 'Brihadeeswarar Temple 02.jpg', author: 'Bernard Gagnon', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Brihadeeswarar_Temple_02.jpg' },
  { key: 'thanjavur-2', file: 'images/thanjavur-2.jpg', label: 'Thanjavur', title: 'Brihadeeswarar Temple 3407.jpg', author: 'Vengolis', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Brihadeeswarar_Temple_3407.jpg' },
  { key: 'thanjavur-3', file: 'images/thanjavur-3.jpg', label: 'Thanjavur', title: 'Brihadeeswarar Temple 3409.jpg', author: 'Vengolis', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Brihadeeswarar_Temple_3409.jpg' },
  { key: 'madurai-1', file: 'images/madurai-1.jpg', label: 'Madurai', title: '"A Statue Thirumalai Nayak".JPG', author: 'Thamizhpparithi Maari', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:%22A_Statue_Thirumalai_Nayak%22.JPG' },
  { key: 'madurai-2', file: 'images/madurai-2.jpg', label: 'Madurai', title: '"Amazing Backside of Thirumalai Nayak Palace Nadaga Salai".JPG', author: 'Thamizhpparithi Maari', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:%22Amazing_Backside_of_Thirumalai_Nayak_Palace_Nadaga_Salai%22.JPG' },
  { key: 'madurai-3', file: 'images/madurai-3.jpg', label: 'Madurai', title: '"An Entrance ofThirumalai Nayak Palace".JPG', author: 'Thamizhpparithi Maari', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:%22An_Entrance_ofThirumalai_Nayak_Palace%22.JPG' },
  { key: 'mahabalipuram-1', file: 'images/mahabalipuram-1.jpg', label: 'Mahabalipuram', title: 'Mamallapuram, Shore Temple, India.jpg', author: 'Vyacheslav Argenberg', license: 'CC BY 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mamallapuram,_Shore_Temple,_India.jpg' },
  { key: 'mahabalipuram-2', file: 'images/mahabalipuram-2.jpg', label: 'Mahabalipuram', title: 'Mahabalipuram, Pancha Rathas, Visitors, India.jpg', author: 'Vyacheslav Argenberg', license: 'CC BY 4.0', source: 'https://commons.wikimedia.org/wiki/File:Mahabalipuram,_Pancha_Rathas,_Visitors,_India.jpg' },
  { key: 'mahabalipuram-3', file: 'images/mahabalipuram-3.jpg', label: 'Mahabalipuram', title: 'Ideal Beach Coconuts Mahabalipuram Sep22 R16 06301.jpg', author: 'Timothy A. Gonsalves', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Ideal_Beach_Coconuts_Mahabalipuram_Sep22_R16_06301.jpg' },
  { key: 'kanyakumari-1', file: 'images/kanyakumari-1.jpg', label: 'Kanyakumari', title: 'Beautiful Sunrise view.jpg', author: 'Elavarasi Srinivasan', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Beautiful_Sunrise_view.jpg' },
  { key: 'kanyakumari-2', file: 'images/kanyakumari-2.jpg', label: 'Kanyakumari', title: 'Cape Comorin - panoramio.jpg', author: 'yamarhythm', license: 'CC BY 3.0', source: 'https://commons.wikimedia.org/wiki/File:Cape_Comorin_-_panoramio.jpg' },
  { key: 'kanyakumari-3', file: 'images/kanyakumari-3.jpg', label: 'Kanyakumari', title: 'Kanyakumari ,Kerala3, India.jpg', author: 'Sumittchavan', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Kanyakumari_,Kerala3,_India.jpg' },
  { key: 'dhanushkodi-1', file: 'images/dhanushkodi-1.jpg', label: 'Dhanushkodi', title: 'Dhanushkodi 04.jpg', author: 'Athulvis', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Dhanushkodi_04.jpg' },
  { key: 'dhanushkodi-2', file: 'images/dhanushkodi-2.jpg', label: 'Dhanushkodi', title: 'Danushkodi.jpg', author: 'SabaNayagam V', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Danushkodi.jpg' },
  { key: 'dhanushkodi-3', file: 'images/dhanushkodi-3.jpg', label: 'Dhanushkodi', title: 'Cute little birds.jpg', author: 'Shivamsp182', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Cute_little_birds.jpg' },
  { key: 'food-tea', file: 'images/food-tea.jpg', label: 'Filter Coffee', title: 'Indian filter coffee in Dabarah.jpg', author: 'Wikimedia Commons contributor', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Indian_filter_coffee_in_Dabarah.jpg' },
  { key: 'food-pongal', file: 'images/food-pongal.jpg', label: 'Ven Pongal', title: 'Starting the making the food at pongal festival.JPG', author: 'Ssuranjna', license: 'CC BY-SA 3.0', source: 'https://commons.wikimedia.org/wiki/File:Starting_the_making_the_food_at_pongal_festival.JPG' },
  { key: 'food-bananaleaf', file: 'images/food-bananaleaf.jpg', label: 'Banana Leaf Meal', title: 'Deepavali Banana Leaf Meal in Karnataka.jpg', author: 'Santhosh Notagar99', license: 'CC0', source: 'https://commons.wikimedia.org/wiki/File:Deepavali_Banana_Leaf_Meal_in_Karnataka.jpg' },
  { key: 'food-idli', file: 'images/food-idli.jpg', label: 'Idli Sambar', title: 'Idli sambar plate on 9th march 2025.jpg', author: 'Herdaisymione', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Idli_sambar_plate_on_9th_march_2025.jpg' },
  { key: 'food-dosa', file: 'images/food-dosa.jpg', label: 'Masala Dosa', title: 'A crispy golden dosa.jpg', author: 'Devika', license: 'CC BY-SA 2.0', source: 'https://commons.wikimedia.org/wiki/File:A_crispy_golden_dosa.jpg' },
  { key: 'food-fish', file: 'images/food-fish.jpg', label: 'Meen Kuzhambu', title: 'South Indian Fish Curry with Steamed Rice-Chennai-TamilNadu-DSC0001.jpg', author: 'Jen 0309', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:South_Indian_Fish_Curry_with_Steamed_Rice-Chennai-TamilNadu-DSC0001.jpg' }
];
