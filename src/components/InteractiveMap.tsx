/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, Navigation, Compass, Radio, Filter, Info, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

// Live simulated markers on Mato Grosso coordinates
interface MapMarker {
  id: string;
  name: string;
  type: 'drone' | 'machinery' | 'cattle' | 'silo';
  city: string;
  lat: number; // grid relative (0 to 100)
  lng: number; // grid relative (0 to 100)
  details: string;
  status: 'online' | 'offline' | 'em rota';
  phone: string;
}

const INITIAL_MARKERS: MapMarker[] = [
  { id: 'm-1', name: 'DJI Agras T40 - Sinop Drones', type: 'drone', city: 'Sinop', lat: 25, lng: 38, details: 'Piloto pronto para decolagem em soja/milho.', status: 'online', phone: '6698877665' },
  { id: 'm-2', name: 'Colheitadeira Case NH - Sorriso Aluguel', type: 'machinery', city: 'Sorriso', lat: 40, lng: 45, details: 'Operador contratado em deslocamento.', status: 'em rota', phone: '6699881144' },
  { id: 'm-3', name: 'Estância Três Marias - Nelore PO', type: 'cattle', city: 'Alta Floresta', lat: 10, lng: 20, details: 'Leilão presencial e gado de cria.', status: 'online', phone: '6699900881' },
  { id: 'm-4', name: 'Silo Secador Coagril', type: 'silo', city: 'Lucas do Rio Verde', lat: 55, lng: 49, details: 'Capacidade de recepção de 20.000 sacas/dia.', status: 'online', phone: '6599223366' },
  { id: 'm-5', name: 'Trator JD 8320R - Retro-Mutum', type: 'machinery', city: 'Nova Mutum', lat: 68, lng: 52, details: 'Subsolador acoplado pronto para locação.', status: 'online', phone: '6598811223' },
  { id: 'm-6', name: 'Caminhão Boiadeiro - Rondonópolis Cargo', type: 'machinery', city: 'Rondonópolis', lat: 85, lng: 75, details: 'Carreta truck 2 pisos na rodovia.', status: 'em rota', phone: '6699665544' }
];

export default function InteractiveMap() {
  const [markers, setMarkers] = useState<MapMarker[]>(INITIAL_MARKERS);
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(INITIAL_MARKERS[0]);
  const [searchRadius, setSearchRadius] = useState<number>(100);
  const [filterType, setFilterType] = useState<string>('all');
  
  // Route Simulation
  const [simulatedRoute, setSimulatedRoute] = useState<boolean>(false);
  const [routeSteps, setRouteSteps] = useState<string[]>([]);

  const handleMarkerClick = (marker: MapMarker) => {
    setSelectedMarker(marker);
    setSimulatedRoute(false);
  };

  const handleSimulateRoute = (marker: MapMarker) => {
    setSimulatedRoute(true);
    // Dynamic MT travel steps based on city
    const steps = [
      `Saindo da sua coordenada Central de MT (Fazenda Sede)`,
      `Pegando vicinal de terra sentido rodovia estadual pavimentada`,
      `Entrando na rodovia MT-242 sentido ${marker.city}`,
      `Atenção: Redução de velocidade no Km 45 devido a obras na pista de terra`,
      `Entrando na propriedade de destino (${marker.city} regional) via porteira principal`,
      `Operação concluída com sucesso! (${marker.name} localizado)`
    ];
    setRouteSteps(steps);
  };

  const filteredMarkers = markers.filter((marker) => {
    // Category filter
    if (filterType !== 'all' && marker.type !== filterType) return false;
    
    // Radius check simulation
    // Let's assume Sinop is close, Alta Floresta is slightly further, Rondonópolis is far
    if (searchRadius === 50) {
      return marker.city === 'Sorriso' || marker.city === 'Sinop' || marker.city === 'Lucas do Rio Verde';
    }
    if (searchRadius === 100) {
      return marker.city !== 'Rondonópolis' && marker.city !== 'Alta Floresta';
    }
    return true; // 200km radius includes everything
  });

  return (
    <div className="space-y-6">
      {/* Overview Head */}
      <div>
        <h2 className="text-xl font-display font-black text-stone-900 tracking-tight flex items-center gap-2">
          Mapa de Ativos e Prestadores do Cerrado
        </h2>
        <p className="text-xs text-stone-500">
          Visualize a posição de drones agrícolas em ação, tratores disponíveis e silos de recepção de grãos num raio de corte de até 200km.
        </p>
      </div>

      {/* Map Filter Controls Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-stone-50 border border-stone-200 p-4 rounded-2xl">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-green-700 shrink-0" />
          <span className="text-xs font-bold text-stone-700 uppercase tracking-widest">Filtrar por:</span>
          <div className="flex gap-1.5 overflow-x-auto">
            {[
              { id: 'all', label: 'Todos' },
              { id: 'drone', label: 'Drones 🛸' },
              { id: 'machinery', label: 'Tratores 🚜' },
              { id: 'silo', label: 'Silos 🌾' },
            ].map((bt) => (
              <button
                key={bt.id}
                onClick={() => setFilterType(bt.id)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold ${
                  filterType === bt.id
                    ? 'bg-green-800 text-white'
                    : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'
                }`}
              >
                {bt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-stone-700 uppercase tracking-widest shrink-0">
            Raio de busca: <span className="text-green-700 font-display font-black text-sm">{searchRadius}km</span>
          </label>
          <input
            type="range"
            min="50"
            max="200"
            step="50"
            value={searchRadius}
            onChange={(e) => setSearchRadius(parseInt(e.target.value))}
            className="w-1/2 accent-green-700 cursor-pointer h-1.5"
          />
        </div>
      </div>

      {/* Primary Map Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Radar Map Sandbox Canvas (2cols) */}
        <div className="lg:col-span-2 relative bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden aspect-video shadow-lg flex flex-col justify-between p-4">
          
          {/* Map Grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b2e1f_1px,transparent_1px),linear-gradient(to_bottom,#1b2e1f_1px,transparent_1px)] bg-[size:40px_30px] opacity-35 pointer-events-none"></div>

          {/* MT Boundaries visually sketched */}
          <div className="absolute inset-x-8 inset-y-12 border-2 border-dashed border-green-800/40 rounded-full animate-pulse pointer-events-none flex items-center justify-center">
            <span className="text-[9px] font-mono font-bold text-green-700/60 uppercase tracking-widest">
              Radar Digital AgroMT • Coordenadas Ativas
            </span>
          </div>

          <div className="absolute inset-x-24 inset-y-24 border border-dashed border-green-800/20 rounded-full pointer-events-none"></div>

          {/* Sede central dot marker */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
            <span className="h-3 w-3 bg-yellow-400 rounded-full border-2 border-black flex animate-ping"></span>
            <span className="bg-yellow-400 text-[9px] text-stone-900 font-black px-1.5 py-0.2 rounded border border-stone-950 block mt-1 uppercase font-mono shadow-xs">
              Sua Fazenda
            </span>
          </div>

          {/* Active markers scattered */}
          {filteredMarkers.map((marker) => (
            <button
              key={marker.id}
              onClick={() => handleMarkerClick(marker)}
              className="absolute z-20 transition-transform hover:scale-105 group focus:outline-hidden"
              style={{ top: `${marker.lat}%`, left: `${marker.lng}%` }}
              id={`map-marker-${marker.id}`}
            >
              <div className="flex flex-col items-center">
                <span className={`h-4 w-4 rounded-full border-2 border-black flex items-center justify-center shadow-md ${
                  selectedMarker?.id === marker.id ? 'bg-amber-400 text-stone-950 scale-110 ring-4 ring-amber-400/20' : 'bg-green-700 text-white'
                }`}>
                  {marker.type === 'drone' ? '🛸' : marker.type === 'machinery' ? '🚜' : marker.type === 'silo' ? '🌾' : '🐂'}
                </span>
                
                <span className="bg-stone-950 text-white text-[8px] font-bold px-1.5 py-0.5 rounded border border-stone-800 block mt-1 opacity-80 group-hover:opacity-100 max-w-[80px] truncate shadow-xs">
                  {marker.city}
                </span>
              </div>
            </button>
          ))}

          {/* Coordinates Header overlay */}
          <div className="relative z-10 flex items-center justify-between bg-black/60 backdrop-blur-xs p-2.5 rounded-xl border border-white/5 text-white/90 text-[10px] font-mono leading-none">
            <div className="flex items-center gap-2">
              <Compass className="h-3.5 w-3.5 text-green-400 animate-spin" />
              <span>GRAUS GLOBAIS: 13°S 56°W</span>
            </div>
            <span>ESTÁVEL • {filteredMarkers.length} ATIVOS DETECTADOS</span>
          </div>

          {/* Map Footer status */}
          <div className="relative z-10 justify-end flex">
            <div className="bg-black/60 backdrop-blur-xs px-3 py-1 rounded-lg text-white/80 text-[9px] font-mono">
              Foco MT: Sorriso e Sinop centralizados.
            </div>
          </div>
        </div>

        {/* Selected Marker Details (1col) */}
        <div className="space-y-4">
          <div className="bg-white border border-stone-200 rounded-3xl p-5 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
              <Radio className="text-green-700 h-4 w-4 animate-pulse shrink-0" />
              <h3 className="font-display font-black text-stone-900 text-sm uppercase tracking-tight">
                Detecção Telemétrica
              </h3>
            </div>

            {selectedMarker ? (
              <div className="space-y-4 text-xs text-stone-800">
                <div className="space-y-1.5">
                  <span className="bg-stone-100 text-stone-800 font-mono text-[9px] font-bold px-2 py-0.5 rounded tracking-wide uppercase">
                    {selectedMarker.type.toUpperCase()} • {selectedMarker.city}
                  </span>
                  
                  <h4 className="font-display font-black text-stone-950 text-sm leading-tight">
                    {selectedMarker.name}
                  </h4>
                  
                  <p className="text-stone-500 font-light leading-relaxed">
                    {selectedMarker.details}
                  </p>
                </div>

                <div className="p-3 bg-stone-50 border border-stone-200 rounded-2xl flex items-center justify-between text-[11px]">
                  <span>Status Operacional</span>
                  <span className={`inline-flex items-center gap-1 font-bold ${
                    selectedMarker.status === 'online' ? 'text-green-700' : 'text-amber-700'
                  }`}>
                    <span className={`h-2.5 w-2.5 rounded-full ${selectedMarker.status === 'online' ? 'bg-green-600' : 'bg-amber-500'}`}></span>
                    {selectedMarker.status.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => handleSimulateRoute(selectedMarker)}
                    className="w-full bg-stone-900 hover:bg-stone-800 text-white font-display font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                    id="btn-simulate-route"
                  >
                    <Navigation className="h-4 w-4 text-yellow-400" />
                    Traciar Rota Vicinal
                  </button>

                  <a
                    href={`https://wa.me/55${selectedMarker.phone}?text=Olá,%20te%20encontrei%20no%20mapa%20radar%20do%20AgroMT%20Conecta!%20Ainda%20tem%20disponibilidade?`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-green-700 hover:bg-green-800 text-white font-display font-black py-2.5 rounded-xl block text-center shadow-xs"
                  >
                    Chamar Operador
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-center text-xs text-stone-400 py-10">Clique em qualquer marcador no radar para inspecionar telemétria e calcular distância.</p>
            )}
          </div>

          {/* Simulated Travel Route Board */}
          {simulatedRoute && selectedMarker && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="bg-stone-50 border border-stone-200 rounded-3xl p-5 space-y-3 shadow-xs"
              id="route-details-card"
            >
              <h4 className="font-display font-black text-stone-900 text-xs uppercase tracking-tight flex items-center gap-1.5">
                <Navigation className="h-3.5 w-3.5 text-green-700" />
                Guia de Estrada de Terra (Foco MT)
              </h4>
              <p className="text-[10px] text-stone-500 font-light">
                Planejamento de percurso considerando estradas vicinais rurais conectadas com a BR-163 ou MT-242:
              </p>

              <div className="space-y-2 text-[11px] font-medium text-stone-800">
                {routeSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-2 items-start">
                    <span className="bg-green-800 text-white font-mono text-[9px] h-4 w-4 flex items-center justify-center rounded-full mt-0.5 shrink-0">
                      {idx + 1}
                    </span>
                    <p className="leading-snug">{step}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </div>
  );
}
