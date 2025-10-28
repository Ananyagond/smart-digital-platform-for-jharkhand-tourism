// backend/seedData.js - Complete Real Data for Jharkhand Tourism

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import Models
const User = require('./models/User');
const Destination = require('./models/Destination');
const CulturalContent = require('./models/CulturalContent');
const Review = require('./models/Review');
const Booking = require('./models/Booking');

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

// ============================================
// REAL JHARKHAND DESTINATIONS DATA
// ============================================

const destinations = [
  {
    name: 'Hundru Falls',
    category: 'waterfall',
    location: 'Ranchi',
    coordinates: {
      latitude: 23.4413,
      longitude: 85.5932
    },
    description: 'Hundru Falls is one of the most spectacular waterfalls in Jharkhand, cascading from a height of 98 meters (322 feet). Located on the course of the Subarnarekha River, the waterfall offers breathtaking views, especially during monsoon season. The surrounding landscape is dotted with lush greenery and rocky terrain, making it a perfect spot for nature lovers and photographers.',
    entryFee: 50,
    bestTime: 'October to March (best during monsoon for full flow)',
    ecoScore: 8,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800',
        caption: 'Hundru Falls during monsoon',
        isPrimary: true
      },
      {
        url: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800',
        caption: 'Rocky terrain around the falls'
      }
    ],
    facilities: ['Parking Area', 'Viewing Platforms', 'Food Stalls', 'Restrooms', 'Photography Points'],
    activities: ['Photography', 'Nature Walks', 'Picnicking', 'Trekking', 'Bird Watching'],
    isActive: true
  },
  {
    name: 'Betla National Park',
    category: 'wildlife',
    location: 'Latehar, Palamu District',
    coordinates: {
      latitude: 23.8667,
      longitude: 84.1833
    },
    description: 'Betla National Park is the first national park of Jharkhand, spread over 1026 sq km. It is home to diverse wildlife including tigers, elephants, leopards, sloth bears, and over 174 species of birds. The park features dense Sal forests, bamboo groves, and grasslands. The Palamu Fort inside the park adds historical significance to this natural paradise.',
    entryFee: 250,
    bestTime: 'November to March',
    ecoScore: 9,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=800',
        caption: 'Wildlife Safari in Betla',
        isPrimary: true
      },
      {
        url: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800',
        caption: 'Tiger sighting in the park'
      }
    ],
    facilities: ['Safari Vehicles', 'Forest Rest Houses', 'Watchtowers', 'Guide Services', 'Museum'],
    activities: ['Jungle Safari', 'Wildlife Photography', 'Bird Watching', 'Elephant Safari', 'Nature Trails'],
    isActive: true
  },
  {
    name: 'Netarhat',
    category: 'eco-tourism',
    location: 'Latehar District',
    coordinates: {
      latitude: 23.4667,
      longitude: 84.2667
    },
    description: 'Known as the "Queen of Chotanagpur", Netarhat is a hill station situated at an altitude of 1128 meters. Famous for its mesmerizing sunrise and sunset views, dense forests, and pleasant climate throughout the year. The Magnolia Point offers panoramic views of the valleys below. It is also home to the prestigious Netarhat Residential School.',
    entryFee: 0,
    bestTime: 'September to May',
    ecoScore: 9,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        caption: 'Sunset at Netarhat',
        isPrimary: true
      },
      {
        url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800',
        caption: 'Magnolia Point view'
      }
    ],
    facilities: ['Hotels & Resorts', 'Restaurants', 'Viewing Points', 'Local Guides', 'Parking'],
    activities: ['Sunrise/Sunset Viewing', 'Nature Photography', 'Trekking', 'Forest Walks', 'Camping'],
    isActive: true
  },
  {
    name: 'Jonha Falls (Gautamdhara)',
    category: 'waterfall',
    location: 'Ranchi',
    coordinates: {
      latitude: 23.2869,
      longitude: 85.4304
    },
    description: 'Jonha Falls, also known as Gautamdhara, is a beautiful waterfall located 40 km from Ranchi. The Gunga River takes a plunge of about 43 meters creating this spectacular waterfall. According to legend, Lord Buddha meditated here. The surrounding area has a Shiva temple and is perfect for picnics and swimming during summer.',
    entryFee: 30,
    bestTime: 'July to March',
    ecoScore: 7,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800',
        caption: 'Jonha Falls cascading beauty',
        isPrimary: true
      }
    ],
    facilities: ['Parking', 'Changing Rooms', 'Food Court', 'Temple', 'Swimming Area'],
    activities: ['Swimming', 'Picnicking', 'Photography', 'Temple Visit', 'Nature Walks'],
    isActive: true
  },
  {
    name: 'Dassam Falls',
    category: 'waterfall',
    location: 'Ranchi',
    coordinates: {
      latitude: 23.5667,
      longitude: 85.5833
    },
    description: 'Dassam Falls is a stunning waterfall created by the Kanchi River, plunging from a height of 44 meters. The water cascades over a rocky surface creating a misty atmosphere. The surrounding area is covered with dense forests making it a perfect spot for nature enthusiasts. The falls are at their best during monsoon season.',
    entryFee: 40,
    bestTime: 'July to October',
    ecoScore: 8,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800',
        caption: 'Dassam Falls in full glory',
        isPrimary: true
      }
    ],
    facilities: ['Parking Area', 'Food Stalls', 'Viewing Decks', 'Restrooms'],
    activities: ['Photography', 'Picnicking', 'Nature Observation', 'Trekking'],
    isActive: true
  },
  {
    name: 'Ranchi Hill (Pahari Mandir)',
    category: 'heritage',
    location: 'Ranchi City',
    coordinates: {
      latitude: 23.3541,
      longitude: 85.3310
    },
    description: 'Ranchi Hill, locally known as Pahari Mandir, is a sacred hillock with a temple dedicated to Lord Shiva. Located at a height of 2140 feet, it offers panoramic views of Ranchi city. Visitors need to climb 468 steps to reach the temple. The annual Shravan Mela attracts thousands of devotees. The sunrise and sunset views from the top are spectacular.',
    entryFee: 20,
    bestTime: 'All year (best during October to March)',
    ecoScore: 6,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
        caption: 'Pahari Mandir temple',
        isPrimary: true
      }
    ],
    facilities: ['Temple', 'Prasad Shops', 'Parking', 'Seating Areas', 'Photography Points'],
    activities: ['Temple Visit', 'City Views', 'Photography', 'Spiritual Experience', 'Evening Walks'],
    isActive: true
  },
  {
    name: 'Tagore Hill',
    category: 'heritage',
    location: 'Ranchi',
    coordinates: {
      latitude: 23.3700,
      longitude: 85.3400
    },
    description: 'Tagore Hill is a small hillock where Nobel laureate Rabindranath Tagore spent considerable time and drew inspiration for his literary works. The hill houses a museum, library, and a rock where Tagore used to sit. The serene environment and historical significance make it a must-visit place for literature enthusiasts and history buffs.',
    entryFee: 20,
    bestTime: 'October to March',
    ecoScore: 7,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1541417904950-b855846fe074?w=800',
        caption: 'Tagore Hill Museum',
        isPrimary: true
      }
    ],
    facilities: ['Museum', 'Library', 'Gardens', 'Parking', 'Souvenir Shops'],
    activities: ['Museum Visit', 'Reading', 'Photography', 'Historical Tour', 'Meditation'],
    isActive: true
  },
  {
    name: 'Parasnath Hills',
    category: 'heritage',
    location: 'Giridih District',
    coordinates: {
      latitude: 23.9636,
      longitude: 86.1661
    },
    description: 'Parasnath Hills, also known as Sammed Shikharji, is the highest mountain peak in Jharkhand at 1365 meters. It is the most sacred pilgrimage site for Jains as 20 out of 24 Tirthankaras attained nirvana here. The trek to the top involves climbing about 27 km and visiting 31 temples. The panoramic views from the summit are breathtaking.',
    entryFee: 50,
    bestTime: 'October to March',
    ecoScore: 8,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        caption: 'Parasnath Hills peak',
        isPrimary: true
      }
    ],
    facilities: ['Dharamshalas', 'Food Stalls', 'Rest Points', 'Medical Aid', 'Guide Services'],
    activities: ['Trekking', 'Temple Visits', 'Spiritual Journey', 'Photography', 'Meditation'],
    isActive: true
  },
  {
    name: 'Deoghar (Baidyanath Dham)',
    category: 'heritage',
    location: 'Deoghar District',
    coordinates: {
      latitude: 24.4833,
      longitude: 86.7000
    },
    description: 'Deoghar, meaning "Abode of Gods", is one of the twelve Jyotirlingas in India. The Baidyanath Temple complex houses the main shrine dedicated to Lord Shiva and 21 other temples. During the sacred month of Shravan, millions of devotees carry holy water from Sultanganj to offer at the temple. The town is also known for its pleasant climate and spiritual atmosphere.',
    entryFee: 0,
    bestTime: 'October to March (avoid July-August due to heavy pilgrim rush)',
    ecoScore: 6,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
        caption: 'Baidyanath Temple',
        isPrimary: true
      }
    ],
    facilities: ['Temple Complex', 'Dharamshalas', 'Medical Facilities', 'Shopping Areas', 'Restaurants'],
    activities: ['Temple Visit', 'Spiritual Experience', 'Shopping', 'Religious Rituals', 'Photography'],
    isActive: true
  },
  {
    name: 'Topchanchi Lake',
    category: 'eco-tourism',
    location: 'Dhanbad District',
    coordinates: {
      latitude: 23.9207,
      longitude: 86.3625
    },
    description: 'Topchanchi Lake is a picturesque reservoir surrounded by hills and forests. It is a popular picnic spot and offers boating facilities. The lake is home to various migratory birds making it a paradise for bird watchers. The Topchanchi Wildlife Sanctuary nearby adds to the ecological significance of the area. The sunset views from the lake are mesmerizing.',
    entryFee: 30,
    bestTime: 'October to March',
    ecoScore: 8,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800',
        caption: 'Topchanchi Lake scenic view',
        isPrimary: true
      }
    ],
    facilities: ['Boating', 'Picnic Spots', 'Food Stalls', 'Parking', 'Watchtower'],
    activities: ['Boating', 'Bird Watching', 'Picnicking', 'Photography', 'Nature Walks'],
    isActive: true
  }
];

// ============================================
// REAL CULTURAL CONTENT DATA
// ============================================

const culturalContents = [
  {
    title: 'Sarhul Festival - The Spring Celebration',
    type: 'festival',
    description: 'Sarhul is the most important festival of tribal communities in Jharkhand, celebrated to worship nature and trees. During this festival, the Sal tree (Sakhua) is worshipped with flowers, and tribal people offer prayers for prosperity and good harvest.',
    content: 'Sarhul marks the beginning of the New Year for tribal communities. The festival is celebrated during spring (March-April) when Sal trees get new flowers. The village priest, called Pahan, performs rituals under the sacred Sarna (sacred grove). People dance, sing traditional songs, and prepare special dishes like Handia (rice beer) and Dhuska. The festival symbolizes the deep connection between tribal people and nature.',
    region: 'All Tribal Areas of Jharkhand',
    language: ['Hindi, Santali, Mundari'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
        caption: 'Sarhul celebration'
      }
    ],
    tags: ['festival', 'tribal', 'spring', 'nature worship', 'Sal tree'],
    likes: 0,
    views: 0
  },
  {
    title: 'Paitkar Painting - Ancient Scroll Art',
    type: 'art',
    description: 'Paitkar paintings are traditional narrative scroll paintings created by tribal artists of Jharkhand. These paintings depict religious stories, folk tales, and social themes using natural colors.',
    content: 'Paitkar art is practiced mainly in the Hazaribagh and Chatra districts. Artists use handmade paper and natural colors derived from plants, minerals, and soil. The paintings typically illustrate stories from Hindu epics like Ramayana and Mahabharata, as well as tribal folklore. Each scroll can be several feet long and tells a complete story. The art form has been passed down through generations and is an important part of Jharkhand\'s cultural heritage.',
    region: 'Hazaribagh, Chatra',
    language: ['Hindi'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1577083552431-6e5fd01ba60c?w=800',
        caption: 'Traditional Paitkar painting'
      }
    ],
    tags: ['art', 'painting', 'tribal', 'traditional', 'scroll art'],
    likes: 0,
    views: 0
  },
  {
    title: 'Chhau Dance - Masked Dance Drama',
    type: 'dance',
    description: 'Chhau is a major dance tradition of eastern India, with the Seraikela style being unique to Jharkhand. It is a masked dance form that depicts stories from Hindu epics and tribal folklore.',
    content: 'Seraikela Chhau is performed during the Chaitra Parva festival (March-April). Dancers wear elaborate masks and perform acrobatic movements without any verbal dialogue. The masks are handcrafted and represent various characters from mythology. The dance combines martial arts, athletics, and folk traditions. UNESCO recognized Chhau as Intangible Cultural Heritage of Humanity in 2010. The Government Chhau Dance Centre in Seraikela trains young artists in this ancient art form.',
    region: 'Seraikela-Kharsawan',
    language: 'Non-verbal (masked dance)',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1518563259747-77d3c2b46e0c?w=800',
        caption: 'Chhau dance performance'
      }
    ],
    tags: ['dance', 'chhau', 'masked dance', 'UNESCO heritage', 'traditional'],
    likes: 0,
    views: 0
  },
  {
    title: 'Tribal Cuisine of Jharkhand',
    type: 'cuisine',
    description: 'Jharkhand\'s tribal cuisine is simple, nutritious, and deeply connected to nature. It features local ingredients, minimal spices, and unique preparation methods that have been preserved for centuries.',
    content: 'Popular dishes include: Dhuska (rice pancake), Litti Chokha (wheat balls with mashed vegetables), Handia (rice beer), Chilka Roti (rice flour bread), Rugra (mushroom curry), Bamboo Shoot curry, and Mahua (flower-based dishes and drinks). The cuisine emphasizes the use of forest produce like mushrooms, bamboo shoots, and mahua flowers. Meals are typically served on sal leaves. The cooking methods are simple - mostly boiling, roasting, or steaming - which preserves the nutritional value of ingredients.',
    region: 'Statewide',
    language: ['Hindi'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
        caption: 'Traditional tribal cuisine'
      }
    ],
    tags: ['cuisine', 'food', 'tribal', 'traditional', 'local ingredients'],
    likes: 0,
    views: 0
  },
  {
    title: 'Sohrai and Khovar Art - Wall Paintings',
    type: 'art',
    description: 'Sohrai and Khovar are traditional mural art forms practiced by tribal women of Jharkhand. These paintings adorn the walls of homes during harvest and wedding seasons.',
    content: 'Sohrai paintings are created during harvest festivals to celebrate cattle and agriculture. Khovar paintings are made during wedding ceremonies to bless the newlyweds. Women use natural materials like black manganese ore, white clay, yellow ochre, and red laterite soil. The paintings feature geometric patterns, animals, plants, and nature symbols. The art represents the harmony between humans and nature. In 2020, the art form received the Geographical Indication (GI) tag, recognizing its unique cultural significance.',
    region: 'Hazaribagh, Ranchi',
    language: ['Non-verbal (visual art)'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1577083552431-6e5fd01ba60c?w=800',
        caption: 'Sohrai wall painting'
      }
    ],
    tags: ['art', 'mural', 'tribal', 'women artists', 'GI tag'],
    likes: 0,
    views: 0
  },
  {
    title: 'Tusu Parab - Harvest Festival',
    type: 'festival',
    description: 'Tusu Parab is a popular harvest festival celebrated in the month of Paush (December-January). It is dedicated to the goddess Tusu, symbolizing prosperity and fertility.',
    content: 'During Tusu Parab, unmarried girls create clay idols of goddess Tusu and decorate them beautifully. They sing Tusu songs throughout the month, and on the last day, the idols are immersed in rivers or ponds. The festival marks the end of the harvest season and the beginning of winter. Communities organize Tusu competitions where girls showcase their idols and singing talents. The festival strengthens social bonds and celebrates agricultural prosperity.',
    region: 'Jharkhand, West Bengal border areas',
    language: ['Nagpuri, Bengali'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
        caption: 'Tusu Parab celebration'
      }
    ],
    tags: ['festival', 'harvest', 'tribal', 'goddess worship', 'tradition'],
    likes: 0,
    views: 0
  },
  {
    title: 'Karma Dance - Community Celebration',
    type: 'dance',
    description: 'Karma is both a festival and a dance form celebrated by tribal communities. It is performed during the Karma festival to seek blessings from the Karma deity for good harvest and prosperity.',
    content: 'The Karma dance is performed in a circle by men and women holding hands. Dancers move in rhythmic steps while singing traditional Karma songs. The performance takes place around a Karma tree branch planted in the center. The festival is celebrated in the month of Bhadra (August-September). The dance represents unity, harmony, and the cycle of life. Different tribal groups have their own variations of Karma dance, but the essence remains the same - celebration of life and nature.',
    region: 'Tribal areas across Jharkhand',
    language: ['Tribal languages'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1518563259747-77d3c2b46e0c?w=800',
        caption: 'Karma dance performance'
      }
    ],
    tags: ['dance', 'festival', 'tribal', 'community', 'harvest'],
    likes: 0,
    views: 0
  },
  {
    title: 'Dokra Metal Craft',
    type: 'art',
    description: 'Dokra is an ancient metal casting technique used to create beautiful artifacts. Jharkhand\'s tribal artisans have been practicing this art for over 4000 years using the lost-wax method.',
    content: 'Dokra artisans create stunning pieces including tribal deities, animals, jewelry, and utensils using brass and bronze. The lost-wax method involves creating a wax model, covering it with clay, heating to melt the wax, and pouring molten metal into the mold. Each piece is unique and handcrafted. The art form is practiced in areas like Khunti, Ranchi, and Hazaribagh. Dokra products are eco-friendly and represent tribal mythology and daily life. The craft provides livelihood to many tribal families.',
    region: 'Khunti, Ranchi, Hazaribagh',
    language: ['Non-verbal (craft)'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800',
        caption: 'Dokra metal artifacts'
      }
    ],
    tags: ['craft', 'metal art', 'tribal', 'ancient technique', 'handmade'],
    likes: 0,
    views: 0
  }
];

// ============================================
// SAMPLE USERS DATA
// ============================================

const users = [
  {
    name: 'Admin User',
    email: 'admin@jharkhandtourism.com',
    password: 'admin123',
    role: 'admin',
    phone: '9876543210'
  },
  {
    name: 'Rahul Kumar',
    email: 'rahul@example.com',
    password: 'password123',
    role: 'tourist',
    phone: '9988776655'
  },
  {
    name: 'Priya Singh',
    email: 'priya@example.com',
    password: 'password123',
    role: 'tourist',
    phone: '9876543211'
  },
  {
    name: 'Local Guide - Ramesh',
    email: 'guide@example.com',
    password: 'password123',
    role: 'guide',
    phone: '9123456789'
  }
];

// ============================================
// SEED FUNCTION
// ============================================

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Destination.deleteMany({});
    await CulturalContent.deleteMany({});
    await Review.deleteMany({});
    await Booking.deleteMany({});

    console.log('👤 Creating users...');
    const createdUsers = [];
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
    }
    console.log(`✅ Created ${createdUsers.length} users`);

    console.log('📍 Creating destinations...');
    const createdDestinations = await Destination.insertMany(destinations);
    console.log(`✅ Created ${createdDestinations.length} destinations`);

    console.log('🎭 Creating cultural content...');
    const createdCultural = await CulturalContent.insertMany(culturalContents);
    console.log(`✅ Created ${createdCultural.length} cultural contents`);

    // Create sample reviews
    console.log('⭐ Creating sample reviews...');
    const sampleReviews = [];
    const tourists = createdUsers.filter(u => u.role === 'tourist');
    
    for (let i = 0; i < Math.min(5, createdDestinations.length); i++) {
      const tourist = tourists[i % tourists.length];
      sampleReviews.push({
        user: tourist._id,
        destination: createdDestinations[i]._id,
        rating: 4 + Math.floor(Math.random() * 2), // 4 or 5 stars
        comment: 'Amazing experience! Highly recommended for nature lovers and adventure seekers.'
      });
    }
    await Review.insertMany(sampleReviews);
    console.log(`✅ Created ${sampleReviews.length} reviews`);

    console.log('\n🎉 DATABASE SEEDED SUCCESSFULLY!');
    console.log('=====================================');
    console.log('📊 Summary:');
    console.log(`   Users: ${createdUsers.length}`);
    console.log(`   Destinations: ${createdDestinations.length}`);
    console.log(`   Cultural Contents: ${createdCultural.length}`);
    console.log(`   Reviews: ${sampleReviews.length}`);
    console.log('=====================================');
    console.log('\n🔐 Login Credentials:');
    console.log('   Admin: admin@jharkhandt ourism.com / admin123');
    console.log('   Tourist: rahul@example.com / password123');
    console.log('   Guide: guide@example.com / password123');
    console.log('=====================================\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error);
    process.exit(1);
  }
};

// Run seed
seedDatabase();