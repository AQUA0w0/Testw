/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Announcement, Story, MarketPrice, PriceTrend, AgroService, Booking, AlertMessage } from './types';
import {
  CITIES_MT,
  INITIAL_ANNOUNCEMENTS,
  STORIES,
  MARKET_PRICES,
  PRICE_TRENDS,
  INITIAL_SERVICES,
  INITIAL_ALERTS,
} from './mockData';

// Component imports
import Feed from './components/Feed';
import Marketplace from './components/Marketplace';
import Services from './components/Services';
import InteractiveMap from './components/InteractiveMap';
import MarketPrices from './components/MarketPrices';
import Profile from './components/Profile';
import AiAssistant from './components/AiAssistant';

// Icons
import {
  Home,
  ShoppingBag,
  Wrench,
  Map,
  DollarSign,
  Cpu,
  User,
  Bell,
  MapPin,
  TrendingDown,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Global client state synced with localStorage
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const cached = localStorage.getItem('agromt_ads');
    return cached ? JSON.parse(cached) : INITIAL_ANNOUNCEMENTS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const cached = localStorage.getItem('agromt_bookings');
    return cached ? JSON.parse(cached) : [];
  });

  const [isVerified, setIsVerified] = useState<boolean>(() => {
    return localStorage.getItem('agromt_verified') === 'true';
  });

  const [selectedCity, setSelectedCity] = useState<string>('');
  const [currentTab, setCurrentTab] = useState<string>('feed');
  const [selectedAd, setSelectedAd] = useState<Announcement | null>(null);

  // Notifications state
  const [toasts, setToasts] = useState<Array<{ id: string; text: string; type: 'success' | 'info' }>>([]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('agromt_ads', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('agromt_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('agromt_verified', String(isVerified));
  }, [isVerified]);

  const addToast = (text: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Create an announcement
  const handleCreateAd = (newAdData: Omit<Announcement, 'id' | 'date'>) => {
    const newAd: Announcement = {
      ...newAdData,
      id: `ann-${Date.now()}`,
      date: 'Hoje, Agora',
    };
    setAnnouncements((prev) => [newAd, ...prev]);
    addToast('Anúncio agropecuário publicado com sucesso!', 'success');
  };

  // Add booking
  const handleAddBooking = (newBookingData: Omit<Booking, 'id' | 'status'>) => {
    const newBooking: Booking = {
      ...newBookingData,
      id: `book-${Date.now()}`,
      status: 'pendente',
    };
    setBookings((prev) => [newBooking, ...prev]);
    addToast(`Orçamento enviado para ${newBookingData.providerName}!`, 'success');
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans select-none antialiased selection:bg-green-700 selection:text-white">
      
      {/* Dynamic Toast Board */}
      <div className="fixed top-5 right-5 z-50 space-y-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={toast.id}
              className={`p-4 rounded-xl shadow-lg border text-xs font-bold pointer-events-auto flex items-center gap-2 ${
                toast.type === 'success'
                  ? 'bg-green-800 text-white border-green-700'
                  : 'bg-stone-900 text-white border-stone-800'
              }`}
            >
              <span className="text-sm">🔔</span>
              <span>{toast.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Main Top Header */}
      <header className="bg-linear-to-r from-green-900 via-green-800 to-amber-950 text-white shadow-md border-b border-green-950 shrink-0 select-none">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          
          {/* Logo brand & slogan */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="h-10 w-10 bg-amber-400 rounded-xl flex items-center justify-center text-xl font-display font-black shadow-md border border-amber-300">
              🌾
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-display font-black text-lg tracking-tight uppercase leading-none">
                  AgroMT Conecta
                </h1>
                <span className="bg-amber-400 text-stone-950 text-[8px] font-black px-1.5 py-0.2 rounded leading-none uppercase shrink-0">
                  MVP 1.0
                </span>
              </div>
              <p className="text-[10px] text-green-100 font-medium tracking-wide">
                O marketplace + serviços do agro mato-grossense. Tudo perto de você.
              </p>
            </div>
          </div>

          {/* Quick Header local indicators */}
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end text-xs font-mono">
            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-green-950/60 text-white border border-green-700/50 rounded-md p-1 focus:outline-hidden text-xs cursor-pointer max-w-[130px] font-semibold"
                id="header-city-picker"
              >
                <option value="">Todo MT</option>
                {CITIES_MT.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="h-4 w-px bg-white/10 hidden sm:block"></div>

            <span className="text-[10px] bg-white/10 px-2.5 py-1 rounded text-stone-100 font-bold hidden sm:inline">
              Mato Grosso • UTC-4
            </span>
          </div>

        </div>
      </header>

      {/* Main Structural Body layout */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex-1 w-full flex flex-col md:flex-row gap-6">
        
        {/* Navigation Sidebar/Rail - Optimized for sun-glare outdoor interaction */}
        <aside className="w-full md:w-60 bg-white border border-stone-200 rounded-3xl p-4 shrink-0 flex flex-col gap-2 h-max shadow-sm select-none">
          <p className="text-[9px] font-bold text-stone-400 uppercase tracking-widest pl-3 pb-1">
            Painel de Navegação
          </p>

          <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-none shrink-0">
            {[
              { id: 'feed', label: 'Feed Inteligente', icon: Home, color: 'text-green-700' },
              { id: 'market', label: 'Marketplace', icon: ShoppingBag, color: 'text-amber-600' },
              { id: 'services', label: 'Agro Serviços', icon: Wrench, color: 'text-amber-800' },
              { id: 'radar', label: 'Mapa Radar MT', icon: Map, color: 'text-green-700' },
              { id: 'prices', label: 'Cotações IMEA', icon: DollarSign, color: 'text-blue-700' },
              { id: 'ai', label: 'AgroMT Advisor IA', icon: Cpu, color: 'text-amber-500' },
              { id: 'profile', label: 'Fazenda & Selo', icon: User, color: 'text-stone-700' },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setCurrentTab(tab.id);
                    // Reset selected ad when changing drawer tabs
                    if (tab.id !== 'market') setSelectedAd(null);
                  }}
                  className={`w-full text-left py-3 px-4 rounded-xl font-display text-xs font-bold flex items-center gap-3 transition-all shrink-0 md:shrink select-none ${
                    isSelected
                      ? 'bg-green-700 text-white shadow-md'
                      : 'text-stone-700 hover:bg-stone-50 hover:text-stone-900'
                  }`}
                  id={`tab-nav-${tab.id}`}
                >
                  <Icon className={`h-4.5 w-4.5 ${isSelected ? 'text-white' : tab.color}`} />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Dynamic Display Tab content */}
        <main className="flex-1 bg-white border border-stone-200 rounded-4xl p-5 sm:p-6 shadow-xs min-w-0">
          <div className="relative">
            {currentTab === 'feed' && (
              <Feed
                announcements={announcements}
                stories={STORIES}
                alerts={INITIAL_ALERTS}
                services={INITIAL_SERVICES}
                onSelectAd={(ad) => {
                  setSelectedAd(ad);
                  setCurrentTab('market');
                }}
                onSelectService={(srv) => {
                  setCurrentTab('services');
                }}
                selectedCity={selectedCity}
                setSelectedCity={setSelectedCity}
                cities={CITIES_MT}
              />
            )}

            {currentTab === 'market' && (
              <Marketplace
                announcements={announcements}
                onCreateAd={handleCreateAd}
                onSelectAd={setSelectedAd}
                selectedAd={selectedAd}
                setSelectedAd={setSelectedAd}
                cities={CITIES_MT}
              />
            )}

            {currentTab === 'services' && (
              <Services
                services={INITIAL_SERVICES}
                bookings={bookings}
                onAddBooking={handleAddBooking}
                cities={CITIES_MT}
              />
            )}

            {currentTab === 'radar' && <InteractiveMap />}

            {currentTab === 'prices' && (
              <MarketPrices prices={MARKET_PRICES} trends={PRICE_TRENDS} />
            )}

            {currentTab === 'ai' && <AiAssistant />}

            {currentTab === 'profile' && (
              <Profile isVerified={isVerified} setIsVerified={setIsVerified} />
            )}
          </div>
        </main>

      </div>

      {/* Humble Footer info block */}
      <footer className="bg-stone-100 border-t border-stone-200 py-4 shrink-0 text-center select-none text-[10px] text-stone-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>© 2026 AgroMT Conecta - Sinop/Sorriso/Lucas do Rio Verde.</span>
          <span className="flex items-center gap-1.5 uppercase font-black text-green-800">
            🌳 Fortalecendo o campo mato-grossense
          </span>
        </div>
      </footer>
    </div>
  );
}
