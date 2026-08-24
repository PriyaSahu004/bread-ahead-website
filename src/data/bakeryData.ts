import { DoughnutFlavor, SourdoughLoaf, Masterclass, BakeryLocation, SensoryMoment } from '../types';

export const DOUGHNUT_FLAVORS: DoughnutFlavor[] = [
  {
    id: 'vanilla-custard',
    name: 'Classic Vanilla Bean Custard',
    subtitle: 'The London Icon Since 2013',
    description: 'Filled to overflowing with silk-smooth crème pâtissière speckled with whole Madagascan Bourbon vanilla beans, encased in our 24-hour slow-fermented brioche dough.',
    fillingColor: '#F7D665',
    accentColor: '#D99026',
    glowColor: 'rgba(247, 214, 101, 0.4)',
    sensoryNotes: ['Warm Bourbon Vanilla', 'Velvet Cream', 'Buttery Brioche', 'Fine Sugar Crunch'],
    sweetnessLevel: 78,
    richnessLevel: 92,
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=85',
    pairing: 'Single-origin espresso or fresh oat flat white',
    bakerQuote: '“If it doesn’t leave a spot of powdered sugar on your nose and cream on your lips, we haven’t piped it properly.”'
  },
  {
    id: 'salted-caramel',
    name: 'Maldon Sea Salt & Honeycomb Caramel',
    subtitle: 'Deep Amber Decadence',
    description: 'Slow-cooked golden caramel balanced with crunchy Maldon sea salt crystals and house-made crushed honeycomb bits for a buttery, bittersweet crunch.',
    fillingColor: '#BF6627',
    accentColor: '#8C3B0E',
    glowColor: 'rgba(191, 102, 39, 0.4)',
    sensoryNotes: ['Burnt Demerara', 'Maldon Salt Flakes', 'Honeycomb Shards', 'Rich Double Cream'],
    sweetnessLevel: 85,
    richnessLevel: 95,
    imageUrl: 'https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?auto=format&fit=crop&w=1200&q=85',
    pairing: 'Cold-brew tonic or Earl Grey black tea',
    bakerQuote: '“The salt brings the caramel singing to life. It catches you right after the sweet hit.”'
  },
  {
    id: 'pistachio-cream',
    name: 'Bronte Pistachio & White Chocolate',
    subtitle: 'Roasted Sicilian Elegance',
    description: 'Intense roasted Sicilian pistachio praline blended into whipped white chocolate ganache with a delicate touch of orange blossom water.',
    fillingColor: '#8FA866',
    accentColor: '#537033',
    glowColor: 'rgba(143, 168, 102, 0.4)',
    sensoryNotes: ['Roasted Bronte Pistachio', 'Whipped Ganache', 'Orange Blossom', 'Warm Nutty Crust'],
    sweetnessLevel: 70,
    richnessLevel: 88,
    imageUrl: 'https://images.unsplash.com/photo-1583338917451-face2751d8d5?auto=format&fit=crop&w=1200&q=85',
    pairing: 'Sencha green tea or sparkling natural cider',
    bakerQuote: '“We roast the whole green pistachios in our deck ovens before stone-grinding the butter.”'
  },
  {
    id: 'blackcurrant-jam',
    name: 'Kentish Blackcurrant & Lemon Verbena',
    subtitle: 'Tart English Orchard Burst',
    description: 'Wild-harvested Kentish blackcurrants simmered in small copper kettles with lemon verbena leaves. Vivid crimson, beautifully tart, and wonderfully sticky.',
    fillingColor: '#8C2548',
    accentColor: '#5C142D',
    glowColor: 'rgba(140, 37, 72, 0.4)',
    sensoryNotes: ['Sharp Blackcurrant', 'Citrus Verbena', 'Natural Fruit Pectin', 'Crisp Sugar Coat'],
    sweetnessLevel: 65,
    richnessLevel: 60,
    imageUrl: 'https://images.unsplash.com/photo-1514517521153-1be72277b32f?auto=format&fit=crop&w=1200&q=85',
    pairing: 'English Breakfast with splash of cold milk',
    bakerQuote: '“The fruit acidity cuts right through the fluffy brioche. It is the ultimate morning wake-up.”'
  },
  {
    id: 'hazelnut-praline',
    name: 'Piedmont Hazelnut & Valrhona Cacao',
    subtitle: 'Dark Chocolate Praline Crunch',
    description: 'Double-roasted Piedmont hazelnuts churned with 66% dark Valrhona chocolate mousse and caramelized feuilletine crunch.',
    fillingColor: '#4E2F1D',
    accentColor: '#2B160B',
    glowColor: 'rgba(78, 47, 29, 0.4)',
    sensoryNotes: ['Caramelized Feuilletine', 'Valrhona 66%', 'Roasted Hazelnut Paste', 'Dust of Cocoa'],
    sweetnessLevel: 72,
    richnessLevel: 94,
    imageUrl: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&w=1200&q=85',
    pairing: 'Cortado or pour-over Colombian roast',
    bakerQuote: '“Think of the finest gianduja in Turin, spooned warm into freshly fried London brioche.”'
  }
];

export const SOURDOUGH_LOAVES: SourdoughLoaf[] = [
  {
    id: 'borough-white',
    name: 'The Borough White Sourdough',
    type: 'Signature 36h Levain',
    fermentationHours: 36,
    hydration: '78%',
    flourBlend: 'Organic Stoneground Cotswold Wheat & Heritage White',
    flavorProfile: 'Mild lactic tang, creamy wheat sweetness, buttery roasted hazelnut notes',
    crustCharacter: 'Deep mahogany blistered crust with high auditory crackle',
    crumbStructure: 'Custardy, open honeycombed gelatinized interior',
    imageUrl: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=1200&q=85',
    servingSuggestion: 'Slathered with salted Guernsey butter while still radiating oven heat.'
  },
  {
    id: 'malted-seeded',
    name: 'Five-Seed Malted Wheat',
    type: 'Ancient Grain & Seeds',
    fermentationHours: 42,
    hydration: '82%',
    flourBlend: 'Roasted Malted Barley, Spelt, Kibbled Rye & Cotswold Heritage',
    flavorProfile: 'Deep molasses, toasted sesame, nutty sunflower and pumpkin crunch',
    crustCharacter: 'Armor-crisp crust studded with toasted golden linseed and fennel',
    crumbStructure: 'Dense yet moist and resilient, staying fresh for 5 days',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85',
    servingSuggestion: 'Topped with London cured salmon, dill crème fraîche, and pickled shallots.'
  },
  {
    id: 'rosemary-focaccia',
    name: 'Sea Salt & Rosemary Focaccia Genovese',
    type: 'Long-Ferm Pan Bread',
    fermentationHours: 24,
    hydration: '88%',
    flourBlend: 'Italian Tipo 00 & Organic Strong Wheat',
    flavorProfile: 'Floral wild rosemary, grassy Ligurian extra virgin olive oil, crisp sea salt flakes',
    crustCharacter: 'Golden olive-oil fried bottom and blistered dimpled top',
    crumbStructure: 'Cloud-soft, bubbly, deeply saturated with cold-pressed olive oil',
    imageUrl: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=1200&q=85',
    servingSuggestion: 'Dipped warm into 12-year balsamic vinegar or split for mortadella & burrata.'
  },
  {
    id: 'heritage-rye',
    name: '100% Dark Vollkornbrot Rye',
    type: 'Traditional German Starter',
    fermentationHours: 48,
    hydration: '85%',
    flourBlend: 'Whole Stoneground Dark Rye & Cracked Rye Berries',
    flavorProfile: 'Earthbound tang, dried plum, caraway seed warmth, dark cocoa undertones',
    crustCharacter: 'Firm, caramelized crust with intense rye aromatics',
    crumbStructure: 'Tight, tender, chewy crumb that develops flavor over 72 hours',
    imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1200&q=85',
    servingSuggestion: 'Sliced paper-thin with Montgomery cheddar and spicy English mustard.'
  }
];

export const MASTERCLASSES: Masterclass[] = [
  {
    id: 'sourdough-revolution',
    title: 'The Sourdough Revolution',
    subtitle: 'From Wild Starter to the Perfect Ear',
    category: 'Sourdough',
    duration: 'Full Day (6 Hours)',
    level: 'Beginner to Intermediate',
    location: 'Borough Market & Wembley Academy',
    price: '£180',
    skillsLearned: [
      'Maintaining & feeding a 10-year live sourdough mother',
      'High-hydration stretch-and-fold tactile dough handling',
      'Banneton proofing timing & temperature control',
      'Artisan lame scoring technique for soaring ovens'
    ],
    takeHome: '3 freshly baked artisan loaves, live sourdough starter jar, rattan banneton, baker’s lame, Bread Ahead tote bag',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85',
    nextAvailableDate: 'This Saturday, 09:30 AM'
  },
  {
    id: 'doughnut-workshop',
    title: 'The Famous Doughnut Masterclass',
    subtitle: 'Pillow-Soft Brioche & Custard Alchemy',
    category: 'Doughnuts',
    duration: 'Half Day (3.5 Hours)',
    level: 'All Levels',
    location: 'Borough Market & Chelsea Kitchen',
    price: '£110',
    skillsLearned: [
      'Enriched 24-hour brioche fermentation secrets',
      'Precision temperature frying for zero grease absorption',
      'Cooking scratch Madagascan custard from raw vanilla beans',
      'High-pressure piping technique to avoid air pockets'
    ],
    takeHome: 'Box of 8 freshly filled signature doughnuts, Bread Ahead doughnut recipe manual, canvas apron',
    imageUrl: 'https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?auto=format&fit=crop&w=1200&q=85',
    nextAvailableDate: 'Tomorrow, 14:00 PM'
  },
  {
    id: 'french-viennoiserie',
    title: 'French Croissant & Lamination',
    subtitle: 'Mastering the 27 Butter Layers',
    category: 'Viennoiserie',
    duration: 'Full Day (5.5 Hours)',
    level: 'Enthusiast',
    location: 'Wembley Flagship Baking Academy',
    price: '£195',
    skillsLearned: [
      'Locking in butter beurrage with uniform thickness',
      'Double and single letter fold lamination math',
      'Hand-shaping pains au chocolat and morning buns',
      'Steam management for flaky, shatter-crisp shells'
    ],
    takeHome: '12 assorted butter croissants, pain au chocolat, cinnamon cruffins, laminated dough block to bake at home',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85',
    nextAvailableDate: 'Next Sunday, 10:00 AM'
  },
  {
    id: 'italian-baking',
    title: 'Italian Focaccia, Ciabatta & Pizza',
    subtitle: 'High-Hydration Mediterranean Craft',
    category: 'Italian',
    duration: 'Half Day (4 Hours)',
    level: 'Beginner',
    location: 'Borough Market Kitchen',
    price: '£125',
    skillsLearned: [
      'Handling 88% wet dough without sticking',
      'Dimpling technique with cold-pressed olive oil & brine',
      'Biga & Poolish pre-ferment development',
      'Deck oven hearth stone baking at 300°C'
    ],
    takeHome: 'Whole rosemary focaccia slab, 2 crusty ciabatta loaves, fresh pizza dough balls',
    imageUrl: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&w=1200&q=85',
    nextAvailableDate: 'Thursday, 18:00 PM'
  }
];

export const BAKERY_LOCATIONS: BakeryLocation[] = [
  {
    id: 'borough-market',
    name: 'Borough Market Cathedral',
    district: 'London Bridge, SE1 1TL',
    address: 'Cathedral Street, Borough Market, London',
    tubeStation: 'London Bridge (Northern / Jubilee)',
    description: 'The beating heart where Bread Ahead began. Breathe in the warm air under the railway arches as fresh loaves slide out of the stone hearths every 20 minutes.',
    features: ['Stone Deck Ovens', 'Streetside Doughnut Hatch', 'Original Baking School', 'All-Day Espresso Bar'],
    weekdayHours: '08:00 — 17:00',
    weekendHours: '08:00 — 18:00',
    liveStatus: 'Baking Fresh',
    nextBatchTime: 'Warm Sourdough in 12 mins',
    specialty: 'Freshly piped Borough Doughnuts & Hot Sourdough Loaves',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 'wembley-park',
    name: 'Wembley Flagship & Academy',
    district: 'Wembley Park, HA9 0TG',
    address: 'Olympic Way, Wembley Park, London',
    tubeStation: 'Wembley Park (Metropolitan / Jubilee)',
    description: 'Our soaring multi-story baking academy and 140-seat restaurant. Featuring glass-walled masterclass kitchens where you can watch bakers at work over brunch.',
    features: ['State-of-the-Art Baking School', 'All-Day Wood-Fired Dining', 'Flour Mill Room', 'Outdoor Garden Terrace'],
    weekdayHours: '08:00 — 21:00',
    weekendHours: '08:00 — 22:00',
    liveStatus: 'Baking Fresh',
    nextBatchTime: 'Croissants & Cruffins in 8 mins',
    specialty: 'Wood-fired Sourdough Pizza & Baking Masterclasses',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 'chelsea-pavilion',
    name: 'Chelsea King’s Road',
    district: 'Chelsea, SW3 4LY',
    address: 'Duke of York Square, King’s Road, London',
    tubeStation: 'Sloane Square (District / Circle)',
    description: 'An elegant glass pavilion bathed in natural light overlooking the green square. The quintessential spot for afternoon tea, warm cinnamon buns, and weekend sourdough pick-up.',
    features: ['Outdoor Square Seating', 'Pastry Counter', 'Barista Coffee Bar', 'Click & Collect Hub'],
    weekdayHours: '08:30 — 18:00',
    weekendHours: '09:00 — 18:30',
    liveStatus: 'Open',
    nextBatchTime: 'Vanilla Doughnuts in 25 mins',
    specialty: 'Cinnamon Swirls, Pistachio Brioche & Filter Brews',
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 'soho-corner',
    name: 'Soho Beak Street Kiosk',
    district: 'Soho, W1F 9RB',
    address: 'Beak Street, Soho, London',
    tubeStation: 'Oxford Circus / Piccadilly Circus',
    description: 'Our vibrant West End jewel box. Perfect for quick morning pick-ups, post-theatre sweet fixes, and lunchtime focaccia sandwiches packed with Italian cured meats.',
    features: ['Express Doughnut Counter', 'Fresh Focaccia Sandwiches', 'Specialty Matcha & Chai', 'Takeaway Hatch'],
    weekdayHours: '08:00 — 19:00',
    weekendHours: '09:00 — 19:00',
    liveStatus: 'Open',
    nextBatchTime: 'Hot Focaccia in 18 mins',
    specialty: 'Salted Caramel Doughnuts & Rosemary Panini',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85'
  }
];

export const SENSORY_MOMENTS: SensoryMoment[] = [
  {
    time: '04:15 AM',
    title: 'The Silent Sift',
    action: 'Weighing stoneground heritage grain and blending with fresh filtered water.',
    scent: 'Cold damp flour, roasted cereal husk, quiet London air',
    sound: 'Soft whoosh of flour cascading into wooden troughs',
    feeling: 'Anticipation before the city awakens'
  },
  {
    time: '06:30 AM',
    title: 'The Hearth Awakes',
    action: 'Firing the stone decks to 260°C with bursts of pure steam injection.',
    scent: 'Caramelizing sugars, toasted malt, wild levain warmth',
    sound: 'Roar of steam vents and the satisfying hiss of bread crust expanding',
    feeling: 'Deep comforting hearth warmth'
  },
  {
    time: '08:00 AM',
    title: 'The Borough Market Rush',
    action: 'Piping freshly churned Madagascan custard into warm sugar-rolled brioche.',
    scent: 'Bourbon vanilla beans, hot golden oil, crystallized sugar',
    sound: 'Lively chatter of market traders and laughter over coffee',
    feeling: 'Pure spontaneous morning delight'
  },
  {
    time: '11:00 AM',
    title: 'Hands in the Flour',
    action: 'Students gather around maple workbenches to shape their first sourdough batards.',
    scent: 'Tangy bubbling starter, olive oil, fresh yeast',
    sound: 'Rhythmic slap and fold of dough against wood',
    feeling: 'Shared human connection & creative pride'
  }
];
