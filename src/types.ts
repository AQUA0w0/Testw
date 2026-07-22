/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Announcement {
  id: string;
  title: string;
  category: 'cattle' | 'grain' | 'machinery' | 'supplies' | 'other';
  type: string; // e.g., 'Nelore PO', 'Soja colheita 2026', 'Trator John Deere'
  price: number;
  unit: string; // e.g., '@', 'saco 60kg', 'R$', 'diária', 'hora'
  quantity: number;
  region: string; // e.g., 'Sinop', 'Sorriso', 'Lucas do Rio Verde', 'Rondonópolis', 'Cuiabá'
  sellerName: string;
  sellerPhone: string;
  isVerified: boolean;
  imageUrl: string;
  date: string;
  description: string;
  distance: number; // calculated simulated distance in km (50 - 200)
}

export interface Story {
  id: string;
  userName: string;
  farmName: string;
  title: string;
  userAvatar: string;
  imageUrl: string;
  category: 'drone' | 'farming' | 'cattle' | 'harvest';
}

export interface MarketPrice {
  city: string;
  soja: number; // price per bag of 60kg in R$
  milho: number; // price per bag of 60kg in R$
  boiGordo: number; // price per arroba (@) in R$
  lastUpdate: string;
}

export interface PriceTrend {
  week: string;
  soja: number;
  milho: number;
  boiGordo: number;
}

export interface AgroService {
  id: string;
  category: 'drone' | 'machinery' | 'labor' | 'transport' | 'agronomy' | 'other';
  providerName: string;
  providerAvatar: string;
  serviceTitle: string;
  description: string;
  basePrice: number;
  unit: string; // e.g., '/ha', '/hora', '/dia', '/frete'
  region: string;
  phone: string;
  rating: number;
  reviewsCount: number;
  isVerified: boolean;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceTitle: string;
  providerName: string;
  date: string;
  time: string;
  areaHectares: number;
  address: string;
  estimatedPrice: number;
  status: 'pendente' | 'confirmado' | 'concluido';
  phone: string;
}

export interface AlertMessage {
  id: string;
  type: 'danger' | 'warning' | 'success' | 'info';
  text: string;
  city?: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
}
