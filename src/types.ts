export interface DoughnutFlavor {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  fillingColor: string;
  accentColor: string;
  glowColor: string;
  sensoryNotes: string[];
  sweetnessLevel: number;
  richnessLevel: number;
  imageUrl: string;
  pairing: string;
  bakerQuote: string;
}

export interface SourdoughLoaf {
  id: string;
  name: string;
  type: string;
  fermentationHours: number;
  hydration: string;
  flourBlend: string;
  flavorProfile: string;
  crustCharacter: string;
  crumbStructure: string;
  imageUrl: string;
  servingSuggestion: string;
}

export interface Masterclass {
  id: string;
  title: string;
  subtitle: string;
  category: 'Sourdough' | 'Doughnuts' | 'Viennoiserie' | 'Italian' | 'Pastry';
  duration: string;
  level: 'Beginner' | 'Enthusiast' | 'Master' | 'All Levels' | 'Beginner to Intermediate';
  location: string;
  price: string;
  skillsLearned: string[];
  takeHome: string;
  imageUrl: string;
  nextAvailableDate: string;
}

export interface BakeryLocation {
  id: string;
  name: string;
  district: string;
  address: string;
  tubeStation: string;
  description: string;
  features: string[];
  weekdayHours: string;
  weekendHours: string;
  liveStatus: 'Baking Fresh' | 'Open' | 'Ovens Resting';
  nextBatchTime: string;
  specialty: string;
  imageUrl: string;
}

export interface SensoryMoment {
  title: string;
  time: string;
  action: string;
  scent: string;
  sound: string;
  feeling: string;
}
