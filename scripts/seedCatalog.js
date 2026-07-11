import mongoose from "mongoose";
import dotenv from "dotenv";
import { Food } from "../src/modules/food/food.model.js";
import { Entertainment } from "../src/modules/entertainment/entertainment.model.js";
import { DutyFree } from "../src/modules/dutyfree/dutyfree.model.js";
import path from "path";
import { fileURLToPath } from "url";

// Load .env relative to this file
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const foodData = [
  // Hot Meals (5)
  {
    name: "Grilled Salmon",
    description: "Served with asparagus and lemon butter sauce.",
    category: "hot_meals",
    price: "$24.00",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
    badge: "Popular",
  },
  {
    name: "Truffle Pasta",
    description: "Handmade pasta with fresh black truffles and parmesan.",
    category: "hot_meals",
    price: "$18.00",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80",
    badge: "Chef's Special",
  },
  {
    name: "Mushroom Risotto",
    description: "Creamy Arborio rice with wild mushrooms and parmesan.",
    category: "hot_meals",
    price: "$16.00",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db378?w=800&q=80",
    badge: "Vegetarian",
  },
  {
    name: "Chicken Tikka Masala",
    description: "Tender chicken cooked in a rich, creamy tomato gravy with basmati rice.",
    category: "hot_meals",
    price: "$20.00",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80",
  },
  {
    name: "Beef Steak",
    description: "Premium cut beef steak served with mashed potatoes and peppercorn sauce.",
    category: "hot_meals",
    price: "$28.00",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
    badge: "Premium",
  },

  // Snacks (5)
  {
    name: "Gourmet Cheese Platter",
    description: "Selection of fine cheeses, crackers, and fruits.",
    category: "snacks",
    price: "$12.00",
    image: "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=800&q=80",
  },
  {
    name: "Roasted Mixed Nuts",
    description: "Lightly salted premium almonds, cashews, and walnuts.",
    category: "snacks",
    price: "$6.00",
    image: "https://images.unsplash.com/photo-1599599810765-bfb1a415e143?w=800&q=80",
    badge: "Vegan",
  },
  {
    name: "Pretzel Mix",
    description: "Crunchy baked pretzels with savory seasoning.",
    category: "snacks",
    price: "Complimentary",
    image: "https://images.unsplash.com/photo-1599598425947-3300262b703e?w=800&q=80",
  },
  {
    name: "Potato Crisps",
    description: "Hand-cooked sea salt and black pepper crisps.",
    category: "snacks",
    price: "Complimentary",
    image: "https://images.unsplash.com/photo-1566478989037-e924e50d7a75?w=800&q=80",
  },
  {
    name: "Dark Chocolate Bar",
    description: "70% cocoa rich dark chocolate infused with sea salt.",
    category: "snacks",
    price: "$4.00",
    image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=800&q=80",
  },

  // Drinks (5)
  {
    name: "Artisan Coffee",
    description: "Freshly brewed single-origin Colombian coffee.",
    category: "drinks",
    price: "Complimentary",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
  },
  {
    name: "Fresh Orange Juice",
    description: "100% natural, freshly squeezed oranges.",
    category: "drinks",
    price: "Complimentary",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800&q=80",
  },
  {
    name: "Sparkling Water",
    description: "Refreshing carbonated spring water with lime.",
    category: "drinks",
    price: "Complimentary",
    image: "https://images.unsplash.com/photo-1604153093282-3d52c42ab0de?w=800&q=80",
  },
  {
    name: "Green Tea",
    description: "Organic Japanese Sencha green tea.",
    category: "drinks",
    price: "Complimentary",
    image: "https://images.unsplash.com/photo-1627492275512-42ec0ce9ce45?w=800&q=80",
  },
  {
    name: "Coca Cola",
    description: "Classic chilled carbonated soda.",
    category: "drinks",
    price: "Complimentary",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&q=80",
  },
];

const entertainmentData = [
  // Movies (5)
  {
    title: "Dune: Part One",
    description: "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset.",
    category: "movies",
    genre: "Sci-Fi / Adventure",
    duration: "2h 35m",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&q=80",
    badge: "Trending",
  },
  {
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology.",
    category: "movies",
    genre: "Action / Sci-Fi",
    duration: "2h 28m",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80",
  },
  {
    title: "The Grand Budapest Hotel",
    description: "A writer encounters the owner of an aging high-class hotel.",
    category: "movies",
    genre: "Comedy / Drama",
    duration: "1h 39m",
    image: "https://images.unsplash.com/photo-1518331647614-7a1f04cd34f5?w=800&q=80",
  },
  {
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    category: "movies",
    genre: "Sci-Fi / Drama",
    duration: "2h 49m",
    image: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=800&q=80",
  },
  {
    title: "The Matrix",
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality.",
    category: "movies",
    genre: "Action / Sci-Fi",
    duration: "2h 16m",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
    badge: "Classic",
  },

  // Shows (5)
  {
    title: "The Crown",
    description: "Follows the political rivalries and romance of Queen Elizabeth II's reign.",
    category: "shows",
    genre: "Drama / History",
    duration: "4 Seasons",
    image: "https://images.unsplash.com/photo-1518331647614-7a1f04cd34cf?w=800&q=80",
    badge: "Popular",
  },
  {
    title: "Planet Earth II",
    description: "David Attenborough returns with a new wildlife documentary series.",
    category: "shows",
    genre: "Documentary",
    duration: "6 Episodes",
    image: "https://images.unsplash.com/photo-1518182170546-076616fd6251?w=800&q=80",
  },
  {
    title: "Breaking Bad",
    description: "A chemistry teacher turns to a life of crime.",
    category: "shows",
    genre: "Drama / Thriller",
    duration: "5 Seasons",
    image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&q=80",
  },
  {
    title: "Stranger Things",
    description: "A group of young friends witness supernatural forces and secret government exploits.",
    category: "shows",
    genre: "Sci-Fi / Horror",
    duration: "4 Seasons",
    image: "https://images.unsplash.com/photo-1613919438072-a4f6bb97eab2?w=800&q=80",
    badge: "Trending",
  },
  {
    title: "Game of Thrones",
    description: "Nine noble families fight for control over the lands of Westeros.",
    category: "shows",
    genre: "Action / Adventure",
    duration: "8 Seasons",
    image: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=800&q=80",
  },
];

const dutyFreeData = [
  // Perfumes (5)
  {
    name: "Tom Ford Oud Wood",
    description: "A rare, exotic, and distinctive fragrance.",
    category: "perfumes",
    price: "$285.00",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80",
    badge: "Exclusive",
  },
  {
    name: "Bleu de Chanel",
    description: "Eau de Parfum, 100ml. A woody, aromatic fragrance.",
    category: "perfumes",
    price: "$135.00",
    image: "https://images.unsplash.com/photo-1523293115678-d2906201b1fc?w=800&q=80",
  },
  {
    name: "Dior Sauvage",
    description: "Eau de Toilette, 100ml. A radically fresh composition.",
    category: "perfumes",
    price: "$110.00",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=80",
    badge: "Best Seller",
  },
  {
    name: "Chanel No. 5",
    description: "Eau de Parfum, 100ml. The classic and timeless fragrance.",
    category: "perfumes",
    price: "$145.00",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80",
  },
  {
    name: "Yves Saint Laurent Libre",
    description: "Eau de Parfum, 90ml. A statement floral fragrance.",
    category: "perfumes",
    price: "$130.00",
    image: "https://images.unsplash.com/photo-1595425970377-c9703bc48baf?w=800&q=80",
  },

  // Electronics (5)
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling headphones.",
    category: "electronics",
    price: "$349.00",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80",
    badge: "Save 15%",
  },
  {
    name: "Apple AirPods Pro",
    description: "Active Noise Cancellation, true wireless earbuds.",
    category: "electronics",
    price: "$229.00",
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=80",
  },
  {
    name: "Universal Travel Adapter",
    description: "All-in-one world travel adapter with 4 USB ports.",
    category: "electronics",
    price: "$35.00",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",
  },
  {
    name: "Bose SoundLink Flex",
    description: "Bluetooth Portable Speaker, Waterproof.",
    category: "electronics",
    price: "$149.00",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
  },
  {
    name: "Anker PowerCore 20K",
    description: "Ultra-high capacity portable charger power bank.",
    category: "electronics",
    price: "$50.00",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",
  },

  // Accessories (5)
  {
    name: "Rolex Submariner",
    description: "The reference among divers' watches.",
    category: "accessories",
    price: "$14,500.00",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
  },
  {
    name: "Swarovski Necklace",
    description: "Elegant crystal pendant necklace with silver chain.",
    category: "accessories",
    price: "$120.00",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&q=80",
  },
  {
    name: "Ray-Ban Aviator",
    description: "Classic polarized sunglasses with gold frame.",
    category: "accessories",
    price: "$160.00",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
    badge: "Popular",
  },
  {
    name: "Omega Seamaster",
    description: "Diver 300M Co-Axial Master Chronometer.",
    category: "accessories",
    price: "$5,200.00",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
  },
  {
    name: "Montblanc Leather Wallet",
    description: "Meisterstück 6cc wallet made from full-grain cowhide.",
    category: "accessories",
    price: "$350.00",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80",
  },

  // Liquor (5)
  {
    name: "Macallan 18 Year Old",
    description: "A single malt scotch whisky with a rich flavor profile.",
    category: "liquor",
    price: "$380.00",
    image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=800&q=80",
    badge: "Duty Free",
  },
  {
    name: "Hennessy XO",
    description: "Extra Old Cognac, intense and deep.",
    category: "liquor",
    price: "$210.00",
    image: "https://images.unsplash.com/photo-1621644782073-63a23a31da29?w=800&q=80",
  },
  {
    name: "Moët & Chandon Impérial",
    description: "Brut Champagne, 750ml. Elegant and matured.",
    category: "liquor",
    price: "$65.00",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80",
  },
  {
    name: "Grey Goose Vodka",
    description: "Premium French vodka, distilled from soft winter wheat.",
    category: "liquor",
    price: "$45.00",
    image: "https://images.unsplash.com/photo-1614316654261-26c71a39f60b?w=800&q=80",
    badge: "Popular",
  },
  {
    name: "Johnnie Walker Blue Label",
    description: "An exquisite blend made from some of Scotland's rarest whiskies.",
    category: "liquor",
    price: "$220.00",
    image: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&q=80",
  },
];

const seedDB = async () => {
  try {
    const dbUrl = process.env.DATABASE_URL;
    if (!dbUrl) {
      throw new Error("DATABASE_URL is not defined in .env");
    }

    await mongoose.connect(dbUrl);
    console.log("Connected to MongoDB");

    await Food.deleteMany({});
    console.log("Cleared foods collection");

    await Entertainment.deleteMany({});
    console.log("Cleared entertainments collection");

    await DutyFree.deleteMany({});
    console.log("Cleared dutyfrees collection");

    await Food.insertMany(foodData);
    console.log("Seeded foods collection");

    await Entertainment.insertMany(entertainmentData);
    console.log("Seeded entertainments collection");

    await DutyFree.insertMany(dutyFreeData);
    console.log("Seeded dutyfrees collection");

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDB();
