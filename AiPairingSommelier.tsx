export interface BreadItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'pizza' | 'burger' | 'pasta' | 'dessert' | 'drink' | 'starter';
  tags: string[];
  imageUrl: string;
  pairingNote?: string;
  rating?: number;
}

export interface BeerItem {
  id: string;
  name: string;
  style: string;
  abv: number;
  ibu: number;
  description: string;
  tasteNotes: string[];
  priceHalf: number;
  pricePint: number;
  isCustomBrew: boolean;
  recommendedBreadPairing: string;
}

export interface CartItem {
  item: BreadItem;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ReservationRequest {
  name: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  notes?: string;
  dogFriendlyTable: boolean;
}
