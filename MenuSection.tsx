import { BreadItem, BeerItem } from './types';

export const BAKERY_ITEMS: BreadItem[] = [
  {
    id: 'margherita',
    name: 'Margherita Pizza',
    description: 'Classic wood-fired neapolitan crust, San Marzano tomato sauce, fresh buffalo mozzarella, aromatic basil leaves, and extra virgin olive oil.',
    price: 34.00,
    category: 'pizza',
    tags: ['Best Seller', 'Traditional', 'Vegetarian'],
    imageUrl: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Stellar with Lark Hill Station Pale Ale or direct red wine.',
    rating: 4.8
  },
  {
    id: 'truffle-mushroom-pasta',
    name: 'Truffle Mushroom Pasta',
    description: 'Handcrafted fresh tagliatelle pasta tossed in double cream wild porcini mushroom sauce, finished with shaved black truffles and parmigiano-reggiano.',
    price: 12.00,
    category: 'pasta',
    tags: ['Best Seller', 'Rich Truffle', 'Vegetarian'],
    imageUrl: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Complements the deep earthy notes of Lark Hill Bitter perfectly.',
    rating: 4.8
  },
  {
    id: 'mango-smoothie',
    name: 'Mango Smoothie',
    description: 'Sun-ripened tropical mangoes pureed blended with organic Greek yogurt, crushed ice, fresh coconut milk and a hint of wild honey.',
    price: 12.00,
    category: 'drink',
    tags: ['Hot', 'Refreshing', 'Organic'],
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Incredibly hydrating accompaniment alongside our sourdough starters.',
    rating: 4.8
  },
  {
    id: 'mango-pancake',
    name: 'Mango Pancake Stack',
    description: 'Fluffy house-churned buttermilk pancakes topped with sweet diced mangoes, raspberry reductions, homemade maple cream, and fresh mint.',
    price: 8.00,
    category: 'dessert',
    tags: ['Hot', 'Pancake Special', 'Vegetarian'],
    imageUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Perfect pairing with our single-origin roasted house brew.',
    rating: 4.8
  },
  {
    id: 'sarmuznian',
    name: 'Sarmuznian Pizza',
    description: 'Rustic flatbread dough brushed with black garlic olive oil, fire-roasted sweet red peppers, mild goat cheese clumps, and crisp rocket leaves.',
    price: 8.00,
    category: 'pizza',
    tags: ['Best Seller', 'Artisanal', 'Vegetarian'],
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Incredible with the crisp finish of Rescuer Golden Ale.',
    rating: 4.8
  },
  {
    id: 'dpaco-bowl',
    name: 'Dpaco Smoothie Bowl',
    description: 'Antioxidant-packed organic acai and mixed berries blend topped with chia seeds, toasted pumpkin seeds, coconut flakes, and field honey.',
    price: 6.00,
    category: 'starter',
    tags: ['Hot', 'Superfood', 'Healthy'],
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Ideal starting dish to awaken the culinary senses.',
    rating: 4.8
  },
  {
    id: 'parmmeenan-pizza',
    name: 'Parmmeenan Pizza',
    description: 'Sourdough pizza base baked with shredded parma ham, extra tomato reduction, fresh cherry tomatoes, oregano flakes, and shaving parmesan.',
    price: 8.00,
    category: 'pizza',
    tags: ['Hot', 'Smokey Ham'],
    imageUrl: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Pairs beautifully with our cold-conditioned Lark Hill IPA.',
    rating: 4.8
  },
  {
    id: 'gourmet-shroom-pasta',
    name: 'Truffle Mushroom Special',
    description: 'Generously slow-simmered mushrooms with rich herb seasoning, white wine reductions, and wild garlic cream, served over house pasta.',
    price: 12.00,
    category: 'pasta',
    tags: ['Best Seller', 'Herbaceous', 'Vegetarian'],
    imageUrl: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Perfect accompanied by our Surplus Sourdough Stout.',
    rating: 4.8
  },
  {
    id: 'sav-prime-burger',
    name: 'Savoria Prime Burger',
    description: 'Pan-seared dry-aged beef patty on freshly baked brioche buns, melted cheddar, house pickle relish, butter leaf lettuce, and truffle mayo.',
    price: 14.00,
    category: 'burger',
    tags: ['Best Seller', 'Double Patty'],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Brilliant with a pint of traditional Lark Hill session bitter.',
    rating: 4.9
  },
  {
    id: 'fudge-brownie-cake',
    name: 'Decadent Chocolate Fudge',
    description: 'Triple-layered dark Belgian chocolate fudge cake, topped with warm salted chocolate glaze and served with raspberry cream.',
    price: 9.00,
    category: 'dessert',
    tags: ['Best Seller', 'Sweet Dream', 'Vegetarian'],
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Amazing with our surplus sourdough espresso stout!',
    rating: 4.8
  },
  {
    id: 'bruschetta',
    name: 'Bruschetta Trio',
    description: 'Toasted sourdough baguette rounds rubbed with garlic, topped with dynamic heirloom tomatoes, olive oil, basil, and aged balsamic glaze.',
    price: 7.00,
    category: 'starter',
    tags: ['Hot', 'Crunchy Gold', 'Vegetarian'],
    imageUrl: 'https://images.unsplash.com/photo-1572656631137-7935297eff55?w=600&auto=format&fit=crop&q=80',
    pairingNote: 'Superb starter alongside the Station Pale Ale.',
    rating: 4.7
  }
];

export const BEER_ITEMS: BeerItem[] = [
  {
    id: 'station-pale',
    name: 'Salford Station Pale Ale',
    style: 'Session Pale Ale',
    abv: 4.2,
    ibu: 30,
    description: 'A crisp, ultra-refreshing pale ale packed with Mosaic and Citra hops. Features bright citrus aromas of grapefruit, lime, and tropical passion fruit.',
    tasteNotes: ['Grapefruit', 'Passion fruit', 'Fresh Grass'],
    priceHalf: 2.30,
    pricePint: 4.50,
    isCustomBrew: true,
    recommendedBreadPairing: 'Fire Station House Sourdough'
  },
  {
    id: 'lark-hill-bitter',
    name: 'Lark Hill Traditional Bitter',
    style: 'Best Bitter',
    abv: 4.5,
    ibu: 35,
    description: 'A classic rich amber bitter paying homage to local industrial heritage. Balanced dark crystal malts with earthy East Kent Golding hops.',
    tasteNotes: ['Toffee caramel', 'Toasted nuts', 'Earthiness'],
    priceHalf: 2.40,
    pricePint: 4.70,
    isCustomBrew: true,
    recommendedBreadPairing: 'Salford Dark Rye Sourdough'
  },
  {
    id: 'sourdough-stout',
    name: 'Surplus Sourdough Stout',
    style: 'Oatmeal Stout',
    abv: 5.2,
    ibu: 25,
    description: 'Our pride and joy! Brewed using surplus crusts from our own fire station ovens. Adds a beautiful salty bread undertone to rich dark chocolate and roasted coffee malts.',
    tasteNotes: ['Espresso', 'Dark Chocolate', 'Malty Crust'],
    priceHalf: 2.60,
    pricePint: 5.00,
    isCustomBrew: true,
    recommendedBreadPairing: 'Double Chocolate Sourdough Bun'
  },
  {
    id: 'rescuer-golden',
    name: 'Rescuer Golden Ale',
    style: 'Golden Ale',
    abv: 3.8,
    ibu: 20,
    description: 'Light, bright, and incredibly easy-drinking. Brewed with local honey and floral British hops, expressing sweet blossom aromas with an crisp end.',
    tasteNotes: ['Blossom honey', 'Orange peel', 'Floral hop'],
    priceHalf: 2.20,
    pricePint: 4.20,
    isCustomBrew: true,
    recommendedBreadPairing: 'Rosemary & Sea Salt Focaccia'
  },
  {
    id: 'engine-polish-dipa',
    name: 'Engine Polish DIPA',
    style: 'Double IPA',
    abv: 7.5,
    ibu: 65,
    description: 'A powerhouse of flavour. Heavily dry-hopped with Nelson Sauvin and Simcoe, yielding complex pine resins, crushed grapes, and deep dank textures.',
    tasteNotes: ['Dank Pine', 'Crushed Grapes', 'Peach'],
    priceHalf: 3.20,
    pricePint: 6.20,
    isCustomBrew: true,
    recommendedBreadPairing: 'Seeded Firehouse Boule'
  }
];

export const OPENING_HOURS = {
  // Tuesday, Wednesday, Thursday, Friday, Saturday
  // Days of week: 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday
  2: { label: 'Tuesday', open: 8, close: 16 }, // 8am - 4pm
  3: { label: 'Wednesday', open: 8, close: 16 }, // 8am - 4pm
  4: { label: 'Thursday', open: 8, close: 20 }, // 8am - 8pm
  5: { label: 'Friday', open: 8, close: 21 }, // 8am - 9pm
  6: { label: 'Saturday', open: 9, close: 16 }, // 9am - 4pm
  0: { label: 'Sunday', closed: true },
  1: { label: 'Monday', closed: true }
};

export const SUSTAINABILITY_FACTS = [
  {
    title: 'Zero Waste Stout',
    description: 'Our surplus unsold sourdough loaves are collected by the Lark Hill Brewery team, mashed down, and used to replace up to 20% of the malted barley in our Surplus Sourdough Stout, creating a wonderful local circular system.'
  },
  {
    title: 'Salford University Collab',
    description: 'Operating as a structural hub of the University of Salford campus, we provide hands-on hospitality training, creative event space, and work opportunities for students and local residents alike.'
  },
  {
    title: 'Ethical Local Coffee',
    description: 'Our speciality coffee beans are roasted within Salford, sourced from ethical co-operatives that ensure smallholder farming families get fair premiums and standard organic wages.'
  },
  {
    title: 'Ultra-Local Sourcing',
    description: 'Over 85% of our raw ingredients (flour, honey, dairy, butter) are sourced within a 40-mile radius of Salford, drastically lowering food miles and supporting Cheshire and Lancashire heritage farms.'
  }
];

export const TIMELINE_FACTS = [
  {
    year: '1903',
    title: 'Original Foundation',
    description: 'Salford Central Fire Station is built in elegant red brick terracotta to service the booming industrial heart of the Manchester Ship Canal docks.'
  },
  {
    year: '1980s',
    title: 'The Great Decoupling',
    description: 'As modern fire engines require massive modern hydraulic bays, the original Salford Station shifts operations, leaving this beautiful heritage brickwork looking for a new purpose.'
  },
  {
    year: '2019',
    title: 'University Acquisition',
    description: 'The University of Salford takes custodianship of the landmark building and launches a visionary masterplan to repurpose the space as an open-access community asset.'
  },
  {
    year: 'Present',
    title: 'Artisan Revival',
    description: 'Perfectly restored as a sourdough bakery, on-site microbrewery, and community bistro. Keeping the fire of local craftsmanship alive with warm hospitality.'
  }
];
