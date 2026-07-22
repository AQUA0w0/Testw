/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AgroService, Booking } from '../types';
import { Plane, Calendar, Calculator, ShieldCheck, Phone, CheckCircle, HelpCircle, FileSpreadsheet, Send, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesProps {
  services: AgroService[];
  bookings: Booking[];
  onAddBooking: (booking: Omit<Booking, 'id' | 'status'>) => void;
  cities: string[];
}

export default function Services({ services, bookings, onAddBooking, cities }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<AgroService | null>(null);
  
  // Interactive Calculator State
  const [calcHectares, setCalcHectares] = useState<number>(150);
  const [calcCostPerUnit, setCalcCostPerUnit] = useState<number>(50); // e.g., R$ 50/ha
  const [includeDiesel, setIncludeDiesel] = useState<boolean>(false);
  const [dieselPrice, setDieselPrice] = useState<number>(5.90);
  const [dieselUsagePerHour, setDieselUsagePerHour] = useState<number>(15); // liters/hour for tractor

  // Scheduling Form State
  const [showBookModal, setShowBookModal] = useState<boolean>(false);
  const [bookDate, setBookDate] = useState<string>('2026-05-25');
  const [bookTime, setBookTime] = useState<string>('07:00');
  const [bookArea, setBookArea] = useState<number>(150);
  const [bookAddress, setBookAddress] = useState<string>('');
  const [bookNotes, setBookNotes] = useState<string>('');

  // Handle service selection for details
  const handleOpenBooking = (srv: AgroService) => {
    setSelectedService(srv);
    setCalcCostPerUnit(srv.basePrice);
    setShowBookModal(true);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;

    // Estimate final sum
    let estimatedSum = selectedService.basePrice * bookArea;
    if (selectedService.category === 'machinery' && includeDiesel) {
      estimatedSum += (dieselPrice * dieselUsagePerHour * (bookArea / 3)); // simple mock formula
    }

    onAddBooking({
      serviceId: selectedService.id,
      serviceTitle: selectedService.serviceTitle,
      providerName: selectedService.providerName,
      date: bookDate,
      time: bookTime,
      areaHectares: bookArea,
      address: bookAddress || `Fazenda em ${selectedService.region} - MT`,
      estimatedPrice: estimatedSum,
      phone: selectedService.phone
    });

    setShowBookModal(false);
    setSelectedService(null);
  };

  // Calculate results for the live service builder
  const estimatedTotal = calcHectares * calcCostPerUnit;
  const dieselCostOffset = includeDiesel ? (dieselPrice * dieselUsagePerHour * (calcHectares / 4)) : 0;
  const totalSprayEstimate = estimatedTotal + dieselCostOffset;

  const filteredServices = services.filter(
    (srv) => selectedCategory === 'all' || srv.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      <div className="bg-green-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-md space-y-2">
          <span className="bg-amber-400 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
            Agro Serviços Rápidos
          </span>
          <h2 className="text-xl font-display font-black tracking-tight">
            Contrate Drone ou Maquinário em cliques.
          </h2>
          <p className="text-xs text-green-100 font-light">
            Pulverização localizada, tratoragem pesada de solo e fretes boiadeiros perto de sua coordenada rural.
          </p>
        </div>
        <Plane className="absolute right-6 bottom-4 h-32 w-32 text-green-800/60 rotate-12 pointer-events-none" />
      </div>

      {/* Services and Interactive Sizer Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Services Grid */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center bg-stone-50 p-2 rounded-lg">
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-widest">
              Prestadores Disponíveis em MT
            </h3>
            {/* Category selection */}
            <div className="flex gap-1 overflow-x-auto max-w-[60%] sm:max-w-none">
              {[
                { id: 'all', label: 'Todos' },
                { id: 'drone', label: 'Drones 🛸' },
                { id: 'machinery', label: 'Grade/Tratores 🚜' },
                { id: 'labor', label: 'Equipes 👨‍🌾' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-tight shrink-0 ${
                    selectedCategory === cat.id
                      ? 'bg-green-800 text-white'
                      : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredServices.map((srv) => (
              <div
                key={srv.id}
                className="bg-white border border-stone-200 rounded-2xl p-4 flex flex-col md:flex-row justify-between gap-4 hover:border-green-700/50 hover:shadow-xs transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={srv.providerAvatar}
                    alt={srv.providerName}
                    className="h-12 w-12 rounded-full object-cover border-2 border-stone-100 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="bg-stone-100 text-stone-800 text-[9px] font-bold px-1.5 py-0.2 rounded font-mono uppercase">
                        {srv.category.toUpperCase()}
                      </span>
                      <span className="text-amber-600 text-xs font-bold">★ {srv.rating.toFixed(1)}</span>
                      <span className="text-[10px] text-stone-500">({srv.reviewsCount} avaliações)</span>
                    </div>

                    <h4 className="font-display font-bold text-sm text-stone-900 group-hover:text-green-800 leading-tight">
                      {srv.serviceTitle}
                    </h4>

                    <p className="text-xs text-stone-600 font-light line-clamp-2">
                      {srv.description}
                    </p>

                    <div className="flex items-center gap-1.5 pt-1 text-[11px] text-stone-500">
                      <span>Provedor: <strong className="text-stone-800">{srv.providerName}</strong></span>
                      {srv.isVerified && (
                        <span className="inline-flex items-center gap-0.2 text-green-700 bg-green-50 px-1 py-0.2 rounded text-[9px] font-bold">
                          <ShieldCheck className="h-3 w-3" /> Verificado
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right block: Pricing and immediate action button */}
                <div className="flex flex-row md:flex-col justify-between items-center md:items-end border-t md:border-t-0 border-dashed border-stone-100 pt-3 md:pt-0 shrink-0 md:w-32 min-w-[130px]">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-stone-500 block uppercase font-bold tracking-widest">Base de Custo</span>
                    <div className="flex items-baseline md:justify-end gap-0.5">
                      <span className="text-xs text-stone-500 font-bold">R$</span>
                      <span className="text-base font-display font-black text-stone-900">
                        {srv.basePrice.toLocaleString('pt-BR')}
                      </span>
                      <span className="text-xs text-stone-500 font-semibold">{srv.unit}</span>
                    </div>
                    <span className="text-[9px] text-stone-500 block">Longe de você</span>
                  </div>

                  <button
                    onClick={() => handleOpenBooking(srv)}
                    className="bg-green-700 hover:bg-green-800 text-white font-display font-bold text-xs py-2 px-3.5 rounded-xl flex items-center gap-1 text-stone-100"
                    id={`srv-book-btn-${srv.id}`}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Agendar serviço
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Column: Interactive Sizer/Calculator */}
        <div className="space-y-6">
          <div className="bg-stone-50 border border-stone-200 rounded-3xl p-5 space-y-4">
            <h3 className="font-display font-black text-stone-900 text-sm flex items-center gap-2">
              <Calculator className="text-green-700 h-4 w-4" />
              Simulador de Custo do Serviço
            </h3>
            <p className="text-xs text-stone-500 leading-snug">
              Insira a área em hectares da sua lavoura de MT para obter uma estimativa rápida de aplicação ou tratoragem.
            </p>

            <div className="space-y-3 pt-2 text-xs">
              <div>
                <label className="block text-stone-500 font-bold uppercase text-[9px] tracking-wider mb-1">
                  Área da Gleba (Hectares): {calcHectares} ha
                </label>
                <input
                  type="range"
                  min="10"
                  max="1500"
                  step="10"
                  value={calcHectares}
                  onChange={(e) => setCalcHectares(parseInt(e.target.value))}
                  className="w-full accent-green-700 cursor-pointer h-1.5"
                />
              </div>

              <div>
                <label className="block text-stone-500 font-bold uppercase text-[9px] tracking-wider mb-1">
                  Valor estimado por Medida (R$)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={calcCostPerUnit}
                    onChange={(e) => setCalcCostPerUnit(parseFloat(e.target.value) || 0)}
                    className="w-full bg-white border border-stone-200 rounded-xl p-2.5 text-stone-900 text-xs font-semibold focus:outline-hidden"
                  />
                  <span className="absolute right-3 top-2.5 text-stone-400 font-bold">R$/ha</span>
                </div>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-stone-100 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-stone-700">
                  <span>Custo Base Operacional ({calcHectares} ha)</span>
                  <span>R$ {estimatedTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                </div>

                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-[10px] text-stone-500 font-semibold select-none">
                    <input
                      type="checkbox"
                      checked={includeDiesel}
                      onChange={(e) => setIncludeDiesel(e.target.checked)}
                      className="rounded border-stone-300 text-green-700 focus:ring-green-700 h-4 w-4"
                    />
                    Adicionar Diesel (Máquinas pesadas)
                  </label>
                  {includeDiesel && <span className="text-[11px] font-semibold text-amber-900">+ R$ {dieselCostOffset.toLocaleString('pt-BR')}</span>}
                </div>

                {includeDiesel && (
                  <div className="pt-2 border-t border-stone-100 text-[10px] text-stone-500 space-y-1">
                    <div className="flex justify-between">
                      <span>Líquido Diesel cobrado por ha</span>
                      <span>R$ {dieselPrice.toFixed(2)}/L</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Climate Alert Indicator */}
              <div className="bg-amber-50 rounded-2xl p-3 border border-amber-500/20 text-[11px] text-amber-950 space-y-1">
                <span className="font-bold flex items-center gap-1 text-[10px] text-amber-800 uppercase">
                  ⚡ Recomendação Metereológica Drone
                </span>
                <p className="font-light">
                  A pulverização requer ventos entre **3 e 10 km/h** e umidade acima de **55%** para evitar perdas por deriva. Realize de manhã cedo!
                </p>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline">
                <span className="font-display font-extrabold text-stone-900">Total Estimado</span>
                <div className="text-right">
                  <span className="text-xl font-display font-black text-green-800 block">
                    R$ {totalSprayEstimate.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-[9px] text-stone-400 block font-semibold uppercase">À vista ou PIX para MT</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bookings Tracker Display */}
          <div className="bg-white border border-stone-200 rounded-3xl p-5 space-y-4">
            <h3 className="font-display font-black text-stone-900 text-sm flex items-center gap-2">
              <FileSpreadsheet className="text-green-700 h-4 w-4" />
              Sua Agenda de Operações ({bookings.length})
            </h3>

            {bookings.length === 0 ? (
              <p className="text-center text-xs text-stone-400 py-6">Nenhuma operação agendada ainda. Selecione um prestador e faça sua reserva!</p>
            ) : (
              <div className="space-y-3">
                {bookings.map((book) => (
                  <div key={book.id} className="border border-stone-100 p-3 rounded-2xl shadow-xs bg-stone-50 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-sm">
                        {book.status.toUpperCase()}
                      </span>
                      <span className="text-[10px] font-mono text-stone-400">{book.date} - {book.time}</span>
                    </div>
                    <h4 className="text-xs font-bold text-stone-900 truncate">{book.serviceTitle}</h4>
                    <div className="flex justify-between text-[10px] text-stone-500 font-medium">
                      <span>{book.providerName}</span>
                      <span>Área: {book.areaHectares} ha</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] font-bold text-stone-900 pt-1.5 border-t border-white">
                      <span>R$ {book.estimatedPrice.toLocaleString('pt-BR')}</span>
                      <a
                        href={`https://wa.me/55${book.phone}?text=Olá!%20Agendei%20pelo%20AgroMT%20o%20serviço%20de%20${encodeURIComponent(book.serviceTitle)}%20para%20o%20dia%20${book.date}.%20Podemos%20ajustar%20a%20logística?`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-green-700 inline-flex items-center gap-0.5 hover:underline text-[10px] font-semibold"
                      >
                        <Phone className="h-3 w-3" /> Falar no Whats
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Booking Form Dialog Modal */}
      <AnimatePresence>
        {showBookModal && selectedService && (
          <div className="fixed inset-0 bg-stone-950/75 z-50 flex items-center justify-center p-3">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-2xl relative border border-stone-200"
              id="book-modal"
            >
              <div className="flex justify-between items-center pb-2 border-b border-stone-100">
                <h3 className="text-base font-display font-black text-stone-900 uppercase tracking-tight">
                  Agendar operação agrícola
                </h3>
                <button
                  onClick={() => {
                    setShowBookModal(false);
                    setSelectedService(null);
                  }}
                  className="p-1 hover:bg-stone-100 rounded-full text-stone-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="bg-stone-50 p-3 rounded-2xl border border-stone-100 space-y-1">
                <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-sm block w-max uppercase">
                  {selectedService.category.toUpperCase()}
                </span>
                <h4 className="text-xs font-bold text-stone-900">{selectedService.serviceTitle}</h4>
                <p className="text-[11px] text-stone-500">Fornecedor: {selectedService.providerName}</p>
                <p className="text-xs font-semibold text-stone-900">
                  Preço Base: R$ {selectedService.basePrice.toLocaleString('pt-BR')} {selectedService.unit}
                </p>
              </div>

              <form onSubmit={handleBookSubmit} className="space-y-4 text-xs text-stone-800">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-500 font-bold uppercase text-[9px] mb-1">
                      Data da Operação *
                    </label>
                    <input
                      type="date"
                      required
                      value={bookDate}
                      onChange={(e) => setBookDate(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-500 font-bold uppercase text-[9px] mb-1">
                      Horário sugerido *
                    </label>
                    <input
                      type="time"
                      required
                      value={bookTime}
                      onChange={(e) => setBookTime(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-500 font-bold uppercase text-[9px] mb-1">
                      Área total (Hectares) *
                    </label>
                    <input
                      type="number"
                      required
                      value={bookArea}
                      onChange={(e) => setBookArea(parseInt(e.target.value) || 0)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-500 font-bold uppercase text-[9px] mb-1">
                      Cidade no Mato Grosso
                    </label>
                    <select
                      value={selectedService.region}
                      disabled
                      className="w-full bg-stone-200 border border-stone-200 text-stone-600 rounded-xl p-3 focus:outline-hidden cursor-not-allowed"
                    >
                      <option>{selectedService.region}</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-stone-500 font-bold uppercase text-[9px] mb-1">
                      Endereço ou Coordenadas aproximadas da Fazenda
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Rodovia MT-242, Km 45, à esquerda, porteira azul"
                      value={bookAddress}
                      onChange={(e) => setBookAddress(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="bg-yellow-50 p-3 rounded-2xl border border-yellow-500/20 text-[10px] text-yellow-950 font-medium">
                  Nota: O agendamento envia uma solicitação direta ao prestador. Ele responderá no seu WhatsApp ou chat do app confirmando a logística.
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowBookModal(false);
                      setSelectedService(null);
                    }}
                    className="px-5 py-3 rounded-xl border border-stone-200 font-semibold hover:bg-stone-100 text-stone-700"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    className="bg-green-700 hover:bg-green-800 text-white font-display font-bold px-6 py-3 rounded-xl"
                  >
                    Confirmar Solicitação de Orçamento
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
