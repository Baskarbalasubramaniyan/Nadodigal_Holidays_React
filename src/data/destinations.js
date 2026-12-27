const images = import.meta.glob("../assest/destinations/**/*.{png,jpg,jpeg}", {
  eager: true,
  import: "default",
});

const destination = [
  {
    id: 1,
    name: "Munnar",
    desti: "munnar",
    state: "Kerala",
    img: images["../assest/destinations/Munnar_Desc/munnar_desc.jpeg"],
    gallery: [
      images["../assest/destinations/Munnar_Desc/munnar_desc_1.jpeg"],
      images["../assest/destinations/Munnar_Desc/munnar_desc_2.jpeg"],
      images["../assest/destinations/Munnar_Desc/mattupatty_dam.jpeg"],
    ],
    desc: "Escape to the misty hills of Munnar, where endless emerald tea plantations meet cool, refreshing mountain air. Whether you are looking for a peaceful nature retreat, scenic viewpoints, or a memorable family getaway, Munnar offers the perfect blend of relaxation and adventure.",
    price: 2999,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Munnar Sightseeing",
        description:
          "Photo Point, Elephant Camp, Mattupatty Dam, Echo Point,Campfire with DJ",
      },
      {
        day: 2,
        title: "Top Station",
        description: "Visit Top Station and enjoy beautiful mountain Views",
      },
    ],
  },
  {
    id: 2,
    name: "Vagamon",
    desti: "vagamon",
    state: "Kerala",
    img: images["../assest/destinations/Vagamon_Desc/ullupuni_tunnel.jpeg"],
    gallery: [
      images["../assest/destinations/Vagamon_Desc/vagamon_meadows.jpeg"],
      images["../assest/destinations/Vagamon_Desc/glassbridge.jpeg"],
      images["../assest/destinations/Vagamon_Desc/vagamon_jeep.jpeg"],
    ],
    desc: "Unwind in the tranquil meadows and lush pine forests of Vagamon, a serene hill station untouched by city rush. Ideal for nature lovers and adventure seekers alike, Vagamon charms you with rolling green hills, misty valleys, and peaceful lakeside walks.",
    price: 2799,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Vagamon Meadows & Pine Forest",
        description:
          "Vagamon Meadows, Pine Forest, Barren Hills, Kurisumala, Campfire with Music",
      },
      {
        day: 2,
        title: "Marmala Waterfalls & Lake",
        description:
          "Boating at Vagamon Lake, Thangalpara, and Marmala Waterfalls",
      },
    ],
  },
  {
    id: 3,
    name: "Alleppy",
    desti: "alleppy",
    state: "Kerala",
    img: images["../assest/destinations/Alleppy_Desc/alleppey-backwater.jpg"],
    gallery: [
      images["../assest/destinations/Alleppy_Desc/alleppey-beach.jpeg"],
      images["../assest/destinations/Alleppy_Desc/alleppey-lighthouse.jpeg"],
      images["../assest/destinations/Alleppy_Desc/alleppy-bg.jpg"],
    ],
    desc: "Cruise through the palm-fringed backwaters of Alleppey, famously known as the Venice of the East. Experience traditional houseboat stays, serene village canals, and golden sunset views along the Arabian Sea for a truly relaxing escape.",
    price: 3499,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Backwater Cruise & Beach",
        description:
          "Shikara / Houseboat Backwater Cruise, Paddy Fields, Alappuzha Beach Sunset",
      },
      {
        day: 2,
        title: "Marari Beach & Local Sightseeing",
        description:
          "Visit Marari Beach, Pathiramanal Island View, and Lighthouse",
      },
    ],
  },
  {
    id: 4,
    name: "Kochi",
    desti: "kochi",
    state: "Kerala",
    img: images["../assest/destinations/kochi/kochi_beach.jpeg"],
    gallery: [
      images["../assest/destinations/kochi/kochi_church.jpeg"],
      images["../assest/destinations/kochi/kochi_marinedrive.jpeg"],
      images["../assest/destinations/kochi/kochi_museum.jpeg"],
    ],
    desc: "Discover the vibrant coastal heritage of Kochi, where colonial architecture, iconic Chinese fishing nets, and bustling spice markets blend seamlessly with modern city life. Explore historic Fort Kochi streets, art cafes, and scenic harbor cruises.",
    price: 2699,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Fort Kochi Heritage Tour",
        description:
          "Chinese Fishing Nets, St. Francis Church, Santa Cruz Basilica, Fort Kochi Beach",
      },
      {
        day: 2,
        title: "Mattancherry & Marine Drive",
        description:
          "Mattancherry Palace, Jew Town, Marine Drive Sunset Boating",
      },
    ],
  },
  {
    id: 5,
    name: "Varkala",
    desti: "varkala",
    state: "Kerala",
    img: images["../assest/destinations/varkala/varkala_jatayu.jpeg"],
    gallery: [
      images["../assest/destinations/varkala/varkala_cliff.jpeg"],
      images["../assest/destinations/varkala/varkala_beach.jpeg"],
      images["../assest/destinations/varkala/varkala_kapil_beach.jpeg"],
    ],
    desc: "Soak in the laid-back coastal vibes of Varkala, famous for its dramatic red cliffs overlooking the sparkling Arabian Sea. From cliffside cafes and golden sandy beaches to peaceful backwater kayaking, Varkala is the ultimate beach getaway.",
    price: 3199,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Varkala Cliff & Papanasam Beach",
        description:
          "Varkala North Cliff, Papanasam Beach, Janardanaswamy Temple, Sunset Cliff Walk",
      },
      {
        day: 2,
        title: "Kappil Beach & Mangrove Kayaking",
        description:
          "Kappil Lake & Beach, Edava Beach, Munroe Island / Mangrove Kayaking",
      },
    ],
  },
  {
    id: 6,
    name: "Trivandrum",
    desti: "trivandrum",
    state: "Kerala",
    img: images["../assest/destinations/trivandrum/trivandrum_temple.jpeg"],
    gallery: [
      images["../assest/destinations/trivandrum/trivandrum_beach.jpeg"],
      images["../assest/destinations/trivandrum/trivandrum_boating.jpeg"],
      images["../assest/destinations/trivandrum/trivandrum_zoo.jpeg"],
    ],
    desc: "Experience the royal charm and coastal beauty of Trivandrum, Kerala's capital city. From the sacred Sree Padmanabhaswamy Temple and historic museums to the crescent-shaped shores of Kovalam and Poovar backwaters, it offers a rich cultural and beach holiday.",
    price: 2999,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Temple & Kovalam Beach",
        description:
          "Sree Padmanabhaswamy Temple, Napier Museum, Kovalam Lighthouse Beach Sunset",
      },
      {
        day: 2,
        title: "Poovar Backwaters & Azhimala",
        description:
          "Azhimala Shiva Temple, Poovar Island Golden Sand Beach Boating",
      },
    ],
  },
  {
    id: 7,
    name: "Kodaikanal",
    desti: "kodaikanal",
    state: "Tamil Nadu",
    img:images ["../assest/destinations/kodaikanal/kodaikanal_boating.jpeg"],
    gallery: [
      images["../assest/destinations/kodaikanal/kodaikanal_cave.jpeg"],
      images["../assest/destinations/kodaikanal/kodaikanal_dolphin.jpeg"],
      images["../assest/destinations/kodaikanal/kodaikanal_poombarai.jpeg"],
    ],
    desc: "Step into the Princess of Hill Stations, Kodaikanal, nestled amidst misty valleys, dense pine woods, and serene lakes. Enjoy pleasant weather, dramatic cliff viewpoints, and peaceful walks along Coaker's Walk for a refreshing mountain retreat.",
    price: 2899,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kodaikanal Sightseeing",
        description:
          "Coaker's Walk, Bryant Park, Pillar Rocks, Guna Caves, Pine Forest, Campfire with DJ",
      },
      {
        day: 2,
        title: "Kodai Lake & Waterfalls",
        description:
          "Boating at Kodaikanal Lake, Silver Cascade Falls, and local shopping",
      },
    ],
  },
  {
    id: 8,
    name: "Ooty",
    desti: "ooty",
    state: "Tamil Nadu",
    img: images["../assest/destinations/ooty/ooty_train.jpeg"],
    gallery: [
      images["../assest/destinations/ooty/ooty_lake.jpeg"],
      images["../assest/destinations/ooty/ooty_tea.jpeg"],
      images["../assest/destinations/ooty/ooty_garden.jpeg"],
    ],
    desc: "Fall in love with the Queen of Hill Stations, Ooty, surrounded by the majestic Nilgiri mountains, sprawling botanical gardens, and aromatic tea estates. Perfect for families and couples seeking cool weather, scenic viewpoints, and classic hill charm.",
    price: 2999,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Ooty & Doddabetta Sightseeing",
        description:
          "Doddabetta Peak, Tea Factory & Museum, Botanical Garden, Rose Garden, Campfire with Music",
      },
      {
        day: 2,
        title: "Pykara & Ooty Lake",
        description:
          "Ooty Boat House, Pykara Lake, Pykara Waterfalls, and Shooting Point",
      },
    ],
  },
  {
    id: 9,
    name: "Thiruchendur",
    desti: "thiruchendur",
    state: "Tamil Nadu",
    img: images["../assest/destinations/Thiruchendur/thiruchendur_1.jpeg"],
    gallery: [
      images["../assest/destinations/Thiruchendur/thiruchendur_2.jpeg"],
      images["../assest/destinations/Thiruchendur/thiruchendur_3.jpeg"],
      images["../assest/destinations/Thiruchendur/thiruchendur_4.jpeg"],
    ],
    desc: "Embark on a soulful coastal pilgrimage to Thiruchendur, home to the sacred Arulmigu Subramanya Swamy Temple situated right along the Bay of Bengal shore. Experience divine temple rituals, holy dips at Naazhi Kinaru, and peaceful seaside views.",
    price: 2199,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Thiruchendur Temple Darshan",
        description:
          "Arrival, Holy Dip at Sea & Naazhi Kinaru, Subramanya Swamy Temple Darshan, Valli Cave",
      },
      {
        day: 2,
        title: "Manapad & Coastal Sightseeing",
        description:
          "Morning Temple Visit, Manapad Beach & Holy Cross Church, Kulasekarapattinam",
      },
    ],
  },

  {
    id: 10,
    name: "Chennai",
    desti: "chennai",
    state: "Tamil Nadu",
    img: images["../assest/destinations/chennai/chennai_beach.jpeg"],
    gallery: [
      images["../assest/destinations/chennai/chennai_dakshanachitra.jpeg"],
      images["../assest/destinations/chennai/chennai_railway.jpeg"],
      images["../assest/destinations/chennai/chennai_temple.jpeg"],
    ],
    desc: "Experience the vibrant cultural capital of South India, Chennai, where historic temples, colonial landmarks, and the iconic Marina Beach meet bustling city life. Enjoy coastal breezes, rich heritage walks, and authentic South Indian flavors.",
    price: 2599,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Chennai Heritage & Marina Beach",
        description:
          "Kapaleeshwarar Temple, Santhome Basilica, Government Museum, Marina Beach Sunset",
      },
      {
        day: 2,
        title: "ECR & Mahabalipuram Excursion",
        description:
          "Guindy National Park / VGP Marine Kingdom, Besant Nagar Beach, Mahabalipuram Shore Temple",
      },
    ],
  },
  {
    id: 11,
    name: "Madurai",
    desti: "madurai",
    state: "Tamil Nadu",
    img: images["../assest/destinations/Madurai/madurai_1.jpeg"],
    gallery: [
      images["../assest/destinations/Madurai/madurai_2.jpeg"],
      images["../assest/destinations/Madurai/madurai_3.jpeg"],
      images["../assest/destinations/Madurai/madurai_4.jpeg"],
    ],
    desc: "Immerse yourself in the timeless spiritual and cultural heritage of Madurai, the Athens of the East. Marvel at the towering gopurams of Meenakshi Amman Temple, royal palaces, and the lively street food culture of this ancient temple city.",
    price: 2299,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Meenakshi Temple & Palace Tour",
        description:
          "Meenakshi Amman Temple, Thirumalai Nayakkar Mahal, Gandhi Memorial Museum, Evening Temple Ceremony",
      },
      {
        day: 2,
        title: "Alagar Kovil & Local Sightseeing",
        description:
          "Alagar Kovil, Pazhamudircholai Murugan Temple, Vandiyur Mariamman Teppakulam",
      },
    ],
  },
  {
    id: 12,
    name: "Coorg",
    desti: "coorg",
    state: "Karnataka",
    img: images["../assest/destinations/coorg/coorg_1.jpeg"],
    gallery: [
      images["../assest/destinations/coorg/coorg_2.jpeg"],
      images["../assest/destinations/coorg/coorg_3.jpeg"],
      images["../assest/destinations/coorg/coorg_4.jpeg"],
    ],
    desc: "Escape to Coorg, the Scotland of India, renowned for its lush coffee plantations, misty hills, and cascading waterfalls. Whether you crave peaceful nature walks, wildlife encounters, or cozy campfire nights, Coorg promises an unforgettable hill getaway.",
    price: 3499,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Coorg Waterfalls & Viewpoints",
        description:
          "Abbey Falls, Raja's Seat Sunset View, Madikeri Fort, Omkareshwara Temple, Campfire with Music",
      },
      {
        day: 2,
        title: "Dubare Elephant Camp & Golden Temple",
        description:
          "Dubare Elephant Camp, Cauvery Nisargadhama, Namdroling Monastery (Golden Temple)",
      },
    ],
  },
  {
    id: 13,
    name: "Mysore",
    desti: "mysore",
    state: "Karnataka",
    img: images["../assest/destinations/mysore/mysore_1.jpeg"],
    gallery: [
      images["../assest/destinations/mysore/mysore_2.jpeg"],
      images["../assest/destinations/mysore/mysore_3.jpeg"],
      images["../assest/destinations/mysore/mysore_4.jpeg"],
    ],
    desc: "Step into the royal grandeur of Mysore, the City of Palaces, famous for its majestic architecture, lush gardens, and rich traditions. Explore illuminated palace courtyards, hilltop temples, and musical fountain shows.",
    price: 2899,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Royal Mysore & Brindavan Gardens",
        description:
          "Mysore Palace, St. Philomena's Church, Mysore Zoo, Brindavan Gardens Musical Fountain",
      },
      {
        day: 2,
        title: "Chamundi Hills & Srirangapatna",
        description:
          "Chamundeshwari Temple, Nandi Statue, Karanji Lake, Srirangapatna Sightseeing",
      },
    ],
  },
  {
    id: 14,
    name: "Chikmangalore",
    desti: "chikmangalore",
    state: "Karnataka",
    img: images["../assest/destinations/chikmangalore/chikmangalore_1.jpeg"],
    gallery: [
      images["../assest/destinations/chikmangalore/chikmangalore_2.jpeg"],
      images["../assest/destinations/chikmangalore/chikmangalore_3.jpeg"],
      images["../assest/destinations/chikmangalore/chikmangalore_4.jpeg"],
    ],
    desc: "Breathe in the aroma of fresh coffee blossoms in Chikmagalur, a serene hill paradise nestled in the Mullayanagiri ranges. With towering mountain peaks, scenic waterfalls, and tranquil estate stays, it is a dream destination for nature lovers.",
    price: 3599,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Mullayanagiri & Baba Budangiri",
        description:
          "Mullayanagiri Peak, Baba Budangiri Hills, Jhari Waterfalls, Coffee Plantation Walk, Campfire",
      },
      {
        day: 2,
        title: "Hebbe Falls & Hirekolale Lake",
        description:
          "Hebbe Falls Jeep Safari, Z Point, Hirekolale Lake Sunset View",
      },
    ],
  },
  {
    id: 15,
    name: "Kanyakumari",
    desti: "kanyakumari",
    state: "Tamil Nadu",
    img: images["../assest/destinations/kanyakumari/kanyakumar_1.jpeg"],
    gallery: [
      images["../assest/destinations/kanyakumari/kanyakumar_2.jpeg"],
      images["../assest/destinations/kanyakumari/kanyakumar_3.jpeg"],
      images["../assest/destinations/kanyakumari/kanyakumar_4.jpeg"],
    ],
    desc: "Stand at the southernmost tip of mainland India in Kanyakumari, where the Bay of Bengal, Arabian Sea, and Indian Ocean converge. Witness breathtaking sunrises and sunsets, iconic coastal monuments, and peaceful ocean views.",
    price: 2399,
    duration: "2 Days / 1 Night",
    includes: [
      "Accommodation",
      "Breakfast and Dinner",
      "Transportation",
      "Sightseeing",
      "Tour Guide",
    ],
    exclude: [
      "Personal Expenses",
      "Extra Food Orders",
      "Entry Tickets",
      "Adventure Activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Vivekananda Rock & Sunset Point",
        description:
          "Vivekananda Rock Memorial, Thiruvalluvar Statue, Bhagavathy Amman Temple, Sunset View Point",
      },
      {
        day: 2,
        title: "Sunrise, Mathur Aqueduct & Beach",
        description:
          "Kanyakumari Sunrise, Padmanabhapuram Palace, Mathur Hanging Trough, Vattakottai Fort",
      },
    ],
  },
];

export default destination;
