/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MarketPrice, PriceTrend } from '../types';
import { TrendingUp, FileText, Sparkles, Send, DollarSign, Calendar, MessageSquare, AlertCircle } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { motion } from 'motion/react';

interface MarketPricesProps {
  prices: MarketPrice[];
  trends: PriceTrend[];
}

export default function MarketPrices({ prices, trends }: MarketPricesProps) {
  const [selectedCity, setSelectedCity] = useState<string>(prices[0].city);
  const [promptInput, setPromptInput] = useState('');
  const [advisorReply, setAdvisorReply] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const cityData = prices.find((p) => p.city === selectedCity) || prices[0];

  const handleFetchInsights = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptInput.trim()) return;

    setIsAiLoading(true);
    setAdvisorReply('');

    try {
      const response = await fetch('/api/gemini/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Análise sobre os preços das commodities agrícolas em Mato Grosso. Pergunta do produtor: "${promptInput}". Dados do mercado atual em ${selectedCity}: Soja R$ ${cityData.soja}/sc, Milho R$ ${cityData.milho}/sc, Boi Gordo R$ ${cityData.boiGordo}/@. Forneça uma análise de comercialização curta e direta sobre o que fazer!`,
        }),
      });

      const data = await response.json();
      setAdvisorReply(data.text);
    } catch (err) {
      console.error(err);
      setAdvisorReply('Erro técnico ao consultar a inteligência de commodities. Tente novamente mais tarde.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleQuickQuestion = (q: string) => {
    setPromptInput(q);
  };

  return (
    <div className="space-y-6">
      {/* Cotações localizadas row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-stone-900 tracking-tight flex items-center gap-2">
            Mesa de Cotações MT
          </h2>
          <p className="text-xs text-stone-500">
            Preços oficiais FOB atualizados para as principais praças de grãos e pecuária rurais de Mato Grosso.
          </p>
        </div>

        {/* City selection pocket */}
        <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200">
          {prices.map((pr) => (
            <button
              key={pr.city}
              onClick={() => setSelectedCity(pr.city)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                selectedCity === pr.city
                  ? 'bg-green-800 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {pr.city}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Boards for Selected City */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Soja Card */}
        <div className="bg-white border-2 border-stone-100 rounded-3xl p-5 shadow-xs space-y-3 relative overflow-hidden group hover:border-green-800">
          <div className="absolute right-3 top-3 bg-green-50 text-green-800 h-8 w-8 rounded-full flex items-center justify-center font-display font-black text-xs">
            🌱
          </div>
          <div>
            <span className="text-[9px] font-black uppercase text-stone-500 tracking-widest block">Soja MT Grain</span>
            <h4 className="font-display font-black text-xs text-stone-800">Saco de 60kg FOB</h4>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-stone-500 font-extrabold">R$</span>
            <span className="text-2xl font-display font-black text-stone-950">
              {cityData.soja.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="text-[10px] text-green-700 font-bold flex items-center gap-0.5">
            <TrendingUp className="h-3 w-3" /> +1.2% versus ontem
          </div>
        </div>

        {/* Milho Card */}
        <div className="bg-white border-2 border-stone-100 rounded-3xl p-5 shadow-xs space-y-3 relative overflow-hidden group hover:border-amber-500">
          <div className="absolute right-3 top-3 bg-amber-50 text-amber-700 h-8 w-8 rounded-full flex items-center justify-center font-display font-black text-xs">
            🌾
          </div>
          <div>
            <span className="text-[9px] font-black uppercase text-stone-500 tracking-widest block">Milho Safrinha</span>
            <h4 className="font-display font-black text-xs text-stone-800">Saco de 60kg FOB</h4>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-stone-500 font-extrabold">R$</span>
            <span className="text-2xl font-display font-black text-stone-950">
              {cityData.milho.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="text-[10px] text-stone-500 font-semibold flex items-center gap-0.5">
            Estável sem variações
          </div>
        </div>

        {/* Boi Gordo Card */}
        <div className="bg-white border-2 border-stone-100 rounded-3xl p-5 shadow-xs space-y-3 relative overflow-hidden group hover:border-amber-950">
          <div className="absolute right-3 top-3 bg-amber-950/10 text-amber-950 h-8 w-8 rounded-full flex items-center justify-center font-display font-black text-xs">
            🐂
          </div>
          <div>
            <span className="text-[9px] font-black uppercase text-stone-500 tracking-widest block">Boi Gordo Beef</span>
            <h4 className="font-display font-black text-xs text-stone-800">Valor da Arroba (@)</h4>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-stone-500 font-extrabold">R$</span>
            <span className="text-2xl font-display font-black text-stone-950">
              {cityData.boiGordo.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="text-[10px] text-green-700 font-bold flex items-center gap-0.5">
            <TrendingUp className="h-3 w-3" /> +0.8% semana anterior
          </div>
        </div>
      </div>

      {/* History and AI insights double block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recharts chart trend (2cols) */}
        <div className="lg:col-span-2 bg-white border border-stone-200 rounded-3xl p-5 space-y-4 shadow-xs">
          <div className="flex justify-between items-center pb-3 border-b border-stone-100">
            <h4 className="font-display font-black text-stone-900 text-xs uppercase tracking-tight flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-green-800" /> Comparativo Mensal de Oscilação
            </h4>
            <span className="text-[10px] text-stone-500 font-semibold">Fonte: IMEA / MT</span>
          </div>

          <div className="h-60 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f1" />
                <XAxis dataKey="week" stroke="#888888" fontSize={10} />
                <YAxis stroke="#888888" fontSize={10} domain={['auto', 'auto']} />
                <Tooltip />
                <Line type="monotone" dataKey="soja" name="Soja" stroke="#15803d" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="milho" name="Milho" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="boiGordo" name="Boi Gordo (@)" stroke="#451a03" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI advisor insight pocket (1col) */}
        <div className="bg-stone-950 text-white rounded-3xl p-5 space-y-4 shadow-lg flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="text-amber-400 h-4.5 w-4.5" />
              <h4 className="font-display font-extrabold text-sm uppercase tracking-tight text-white">
                Analista de Commodities IA
              </h4>
            </div>
            <p className="text-[11px] text-stone-300 font-light leading-relaxed">
              Consulte nossa inteligência artificial para formular recomendações de hedge, mercado futuro ou armazenamento em {selectedCity}.
            </p>
          </div>

          <form onSubmit={handleFetchInsights} className="space-y-4">
            {/* Quick questions pills */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {[
                'Vender ou Armazenar Soja?',
                'Análise do milho safrinha',
                'Arbitragem com Rondonópolis',
              ].map((q) => (
                <button
                  type="button"
                  key={q}
                  onClick={() => handleQuickQuestion(q)}
                  className="bg-white/10 hover:bg-white/20 text-white font-mono text-[9px] px-2.5 py-1 rounded-sm leading-none transition-colors border border-white/5"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="relative">
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Ex Relação milho safrinha..."
                className="w-full bg-white/10 text-white placeholder-stone-400 border border-white/10 rounded-xl py-3 pl-3 pr-10 text-xs focus:ring-1 focus:ring-amber-400 focus:outline-hidden"
              />
              <button
                type="submit"
                disabled={isAiLoading}
                className="absolute right-2 top-2 p-1 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-lg disabled:opacity-50"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </div>
          </form>

          {/* Response drawer or placeholder inline */}
          {isAiLoading && (
            <div className="text-center py-4 text-xs text-amber-400 animate-pulse font-semibold">
              Analisando Chicago e IMEA em tempo real...
            </div>
          )}

          {advisorReply && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3 text-[11px] text-stone-100 font-light space-y-1 overflow-y-auto max-h-56">
              <span className="font-bold text-amber-400 block text-[9px] uppercase tracking-wider">
                Análise do AgroAdvisor MT:
              </span>
              <div className="prose prose-sm prose-invert" style={{ fontSize: '10px' }}>
                <p className="whitespace-pre-wrap">{advisorReply}</p>
              </div>
            </div>
          )}

          <div className="text-[10px] text-stone-400 text-center flex items-center justify-center gap-1">
            <Calendar className="h-3.5 w-3.5" /> Cotado Mato Grosso 2026.
          </div>
        </div>

      </div>
    </div>
  );
}
