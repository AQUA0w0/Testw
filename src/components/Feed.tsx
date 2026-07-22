/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Announcement, Story, AlertMessage, AgroService } from '../types';
import { Sparkles, MapPin, Search, ChevronRight, Volume2, ShieldCheck, Phone, CheckCircle, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeedProps {
  announcements: Announcement[];
  stories: Story[];
  alerts: AlertMessage[];
  services: AgroService[];
  onSelectAd: (ad: Announcement) => void;
  onSelectService: (srv: AgroService) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  cities: string[];
}

export default function Feed({
  announcements,
  stories,
  alerts,
  services,
  onSelectAd,
  onSelectService,
  selectedCity,
  setSelectedCity,
  cities,
}: FeedProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [storyProgress, setStoryProgress] = useState(0);

  // Filter alerts based on city
  const filteredAlerts = alerts.filter(
    (al) => !selectedCity || al.city === selectedCity
  );

  // Combine products & services into a single mixed feed
  const filteredItems = [
    ...announcements.map((ann) => ({ ...ann, feedType: 'ad' as const })),
    ...services.map((srv) => ({ ...srv, feedType: 'service' as const })),
  ].filter((item) => {
    const matchesCity = !selectedCity || item.region === selectedCity;
    const matchesSearch =
      item.feedType === 'ad'
        ? (item as Announcement).title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item as Announcement).description.toLowerCase().includes(searchQuery.toLowerCase())
        : (item as AgroService).serviceTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item as AgroService).description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  const handleOpenStory = (story: Story) => {
    setActiveStory(story);
    setStoryProgress(0);
    // Simulate vertical video story timer
    const interval = setInterval(() => {
      setStoryProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setActiveStory(null);
          return 0;
        }
        return prev + 2;
      });
    }, 100);
  };

  return (
    <div className="space-y-6">
      {/* Dynamic Alerts Bar - MT Ticker */}
      <div className="relative overflow-hidden bg-amber-500/10 border-l-4 border-amber-500 text-amber-950 p-3 rounded-r-lg flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
          </span>
          <Volume2 className="h-4 w-4 shrink-0 text-amber-700" id="feed-alert-icon" />
          <div className="text-xs font-semibold md:text-sm">
            {filteredAlerts.length > 0 ? (
              <span className="animate-pulse">{filteredAlerts[0].text}</span>
            ) : (
              <span>Novos drones e colheitadeiras prontos em Sinop e Sorriso hoje!</span>
            )}
          </div>
        </div>
        <span className="text-[10px] font-mono bg-amber-500/20 text-amber-900 px-2 py-0.5 rounded uppercase tracking-wide shrink-0 hidden sm:inline">
          MT Alerta
        </span>
      </div>

      {/* Header Search & Localizer */}
      <div className="bg-stone-900/5 dark:bg-stone-900/20 border border-stone-200 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-center justify-between bg-white shadow-xs">
        <div className="w-full md:w-1/3 flex items-center gap-2">
          <MapPin className="text-green-700 h-5 w-5 shrink-0" id="feed-loc-icon" />
          <div className="w-full">
            <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest">
              Sua Microregião (MT)
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full font-display font-semibold text-stone-950 focus:outline-hidden bg-transparent cursor-pointer text-sm"
              id="feed-city-selector"
            >
              <option value="">Mato Grosso (Todas as Cidades)</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="w-full md:w-2/3 relative">
          <input
            type="text"
            placeholder="Pesquisar gado, grãos, colheitadeiras ou pilotos de drone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-stone-50 text-stone-950 placeholder-stone-500 border border-stone-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-hidden focus:border-green-700 focus:ring-1 focus:ring-green-700/50"
            id="feed-search-input"
          />
          <Search className="absolute left-4 top-3.5 text-stone-500 h-4 w-4" id="feed-search-icon" />
        </div>
      </div>

      {/* Stories Rail */}
      <div>
        <h3 className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span>Dia a Dia do Produtor (MT Stories)</span>
          <span className="bg-green-700 text-white text-[9px] px-1.5 py-0.5 rounded font-display tracking-normal normal-case">
            Ao Vivo
          </span>
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none snap-x mask-right">
          {stories.map((story) => (
            <button
              key={story.id}
              onClick={() => handleOpenStory(story)}
              className="flex-none snap-start flex flex-col items-center gap-1.5 focus:outline-hidden group"
              id={`story-btn-${story.id}`}
            >
              <div className="relative p-[3px] rounded-full bg-linear-to-tr from-amber-500 via-green-700 to-yellow-400 group-hover:scale-105 transition-transform duration-300 shadow-md">
                <div className="p-0.5 bg-white rounded-full">
                  <img
                    src={story.userAvatar}
                    alt={story.userName}
                    className="h-14 w-14 rounded-full object-cover border border-stone-100"
                  />
                </div>
                <span className="absolute bottom-0 right-0 bg-green-700 text-white text-[9px] font-bold p-1 rounded-full border-2 border-white leading-none scale-90">
                  {story.category === 'drone' ? '🛸' : story.category === 'cattle' ? '🐂' : '🌱'}
                </span>
              </div>
              <div className="w-16 text-center">
                <p className="text-xs font-semibold text-stone-900 truncate">{story.userName}</p>
                <p className="text-[9px] text-stone-500 truncate">{story.farmName}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Primary Mixed Listings Grid */}
      <div className="space-y-4">
        <div className="flex justify-between items-center bg-stone-50 p-2 rounded-lg">
          <h4 className="text-sm font-bold text-stone-800 flex items-center gap-1">
            <Sparkles className="h-4 w-4 text-green-700" />
            Feed Inteligente Local ({filteredItems.length} Encontrados)
          </h4>
          {selectedCity && (
            <span className="text-xs text-green-800 font-semibold bg-green-50 px-2 py-0.5 rounded">
              Perto de {selectedCity}
            </span>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-10 bg-stone-50 border border-dashed border-stone-200 rounded-2xl">
            <p className="text-stone-500 text-sm">Nenhum anúncio ou serviço encontrado nesta microregião.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCity('');
              }}
              className="mt-3 text-xs font-bold text-green-700 underline"
            >
              Limpar todos os filtros de busca
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => {
              if (item.feedType === 'ad') {
                const ad = item as Announcement & { feedType: 'ad' };
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={ad.id}
                    onClick={() => onSelectAd(ad)}
                    className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow cursor-pointer flex flex-col sm:flex-row h-full group"
                    id={`feed-ad-card-${ad.id}`}
                  >
                    <div className="relative w-full sm:w-1/3 h-44 sm:h-auto overflow-hidden">
                      <img
                        src={ad.imageUrl}
                        alt={ad.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2 left-2 bg-green-800 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                        Compra/Venda
                      </span>
                    </div>
                    <div className="p-4 w-full sm:w-2/3 flex flex-col justify-between space-y-2">
                      <div>
                        <div className="flex items-center gap-1.5 mb-1 flex-wrap text-stone-500 text-[11px] font-mono">
                          <span className="bg-stone-100 text-stone-800 px-1.5 py-0.5 rounded font-display uppercase text-[9px] font-extrabold tracking-wide">
                            {ad.type}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-0.5">
                            <MapPin className="h-3 w-3 inline text-green-700" />
                            {ad.region}
                          </span>
                        </div>
                        <h5 className="font-display font-bold text-sm text-stone-950 line-clamp-2 leading-tight group-hover:text-green-800 transition-colors">
                          {ad.title}
                        </h5>
                      </div>

                      <div className="space-y-1">
                        <div className="text-[10px] text-stone-500 font-semibold flex items-center gap-1">
                          {ad.isVerified && (
                            <span className="inline-flex items-center gap-0.5 text-green-700 bg-green-50 px-1 py-0.2 rounded text-[9px] font-bold">
                              <ShieldCheck className="h-3 w-3" /> Produtor Verificado
                            </span>
                          )}
                          <span>Distância: ~{ad.distance}km</span>
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-[11px] text-stone-500 font-bold">R$</span>
                          <span className="text-lg font-display font-extrabold text-stone-900">
                            {ad.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                          <span className="text-xs text-stone-500 font-medium">/{ad.unit}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                        <span>Qtd: {ad.quantity} disp.</span>
                        <span className="font-semibold text-green-700 group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
                          Ver Negociar <ChevronRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              } else {
                const srv = item as AgroService & { feedType: 'service' };
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={srv.id}
                    onClick={() => onSelectService(srv)}
                    className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow cursor-pointer flex flex-col sm:flex-row h-full group"
                    id={`feed-srv-card-${srv.id}`}
                  >
                    <div className="relative w-full sm:w-1/3 h-44 sm:h-auto overflow-hidden bg-stone-950">
                      <img
                        src={srv.providerAvatar}
                        alt={srv.providerName}
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2 left-2 bg-amber-500 text-stone-950 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                        Agro Serviços
                      </span>
                    </div>

                    <div className="p-4 w-full sm:w-2/3 flex flex-col justify-between space-y-2">
                      <div>
                        <div className="flex items-center gap-1.5 mb-1 flex-wrap text-stone-500 text-[11px] font-mono">
                          <span className="bg-amber-500/20 text-stone-900 px-1.5 py-0.5 rounded font-display uppercase text-[9px] font-extrabold tracking-wide">
                            {srv.category === 'drone' ? 'Drone 🛸' : srv.category === 'machinery' ? 'Máquinas 🚜' : 'Serviços rurais 👨‍🌾'}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-0.5">
                            <MapPin className="h-3 w-3 inline text-amber-600" />
                            {srv.region}
                          </span>
                        </div>
                        <h5 className="font-display font-bold text-sm text-stone-950 line-clamp-2 leading-tight group-hover:text-green-800 transition-colors">
                          {srv.serviceTitle}
                        </h5>
                      </div>

                      <div className="space-y-1">
                        <div className="text-[10px] text-stone-500 font-semibold flex items-center justify-between">
                          <span className="text-amber-700 font-bold">★ {srv.rating.toFixed(1)} ({srv.reviewsCount} aval.)</span>
                          {srv.isVerified && (
                            <span className="inline-flex items-center gap-0.5 text-green-700 px-1 py-0.2 rounded text-[9px] font-bold">
                              Verificado
                            </span>
                          )}
                        </div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-[11px] text-stone-500 font-bold">R$</span>
                          <span className="text-lg font-display font-extrabold text-amber-950">
                            {srv.basePrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                          <span className="text-xs text-stone-500 font-medium">{srv.unit}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                        <span className="truncate max-w-[120px]">{srv.providerName}</span>
                        <span className="font-semibold text-amber-700 group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
                          Orçamento rápido <ChevronRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              }
            })}
          </div>
        )}
      </div>

      {/* Stories Immersive Vertical Modal Display */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-950/95 z-50 flex items-center justify-center p-2 sm:p-4"
          >
            <div className="relative w-full max-w-sm aspect-[9/16] bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-800 flex flex-col justify-between p-4">
              {/* Progress Bar timer */}
              <div className="absolute top-3 left-4 right-4 h-1 bg-stone-700 rounded-full overflow-hidden">
                <div
                  className="bg-green-500 h-full transition-all duration-100 ease-linear"
                  style={{ width: `${storyProgress}%` }}
                ></div>
              </div>

              {/* Header profile overlay */}
              <div className="flex items-center justify-between z-10 pt-3">
                <div className="flex items-center gap-2">
                  <img
                    src={activeStory.userAvatar}
                    alt={activeStory.userName}
                    className="h-9 w-9 rounded-full object-cover border-2 border-green-500"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-white leading-tight">{activeStory.userName}</h5>
                    <p className="text-[9px] text-stone-300 leading-none">{activeStory.farmName}</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveStory(null)}
                  className="text-stone-300 hover:text-white bg-white/10 p-1.5 rounded-full text-xs font-bold focus:outline-hidden"
                >
                  ✕
                </button>
              </div>

              {/* Main vertical illustration */}
              <div className="absolute inset-0 z-0">
                <img
                  src={activeStory.imageUrl}
                  alt={activeStory.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-stone-950 via-stone-950/20 to-stone-950/50"></div>
              </div>

              {/* Bottom text overlay & Interactive engagement */}
              <div className="z-10 bg-black/45 p-4 rounded-2xl border border-white/10 space-y-2">
                <span className="text-[9px] font-bold text-green-300 bg-green-950/80 px-2 py-0.5 rounded-sm uppercase tracking-wider block w-max">
                  {activeStory.category.toUpperCase()} MT
                </span>
                <p className="text-sm font-semibold text-white leading-snug">
                  {activeStory.title}
                </p>
                <div className="flex items-center gap-2 pt-2 border-t border-white/10 justify-between">
                  <div className="text-[10px] text-stone-300 flex items-center gap-1">
                    <Smartphone className="h-3 w-3 text-green-400" /> WhatsApp ativo
                  </div>
                  <a
                    href={`https://wa.me/556699999999?text=Olá ${activeStory.userName}, vi seu story no AgroMT Conecta (${activeStory.title})!`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-green-600 hover:bg-green-500 text-white font-bold text-[10px] py-1 px-3 rounded flex items-center gap-1"
                  >
                    <Phone className="h-2.5 w-2.5" /> Chamar
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
