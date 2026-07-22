/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageCircle, RefreshCw, Cpu, BookOpen, Clock } from 'lucide-react';
import { ChatMessage } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function AiAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'agent',
      text: `Olá, parceiro do agro! Eu sou o **AgroMT Advisor**, sua inteligência especializada no campo mato-grossense.\n\nComo posso apoiar sua fazenda hoje? Sinta-se livre para tirar dúvidas sobre doses de calda de drone, mercado de comercialização em Sorriso/Sinop, ou dicas de pastagens!`,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput('');
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText }),
      });

      const data = await response.json();
      
      const agentMsg: ChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: data.text || 'Sem resposta do Advisor.',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, agentMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'agent',
        text: 'Erro ao conectar ao servidor do AgroMT. Exibindo dados locais offline temporários.',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShortcutSelect = (text: string) => {
    setInput(text);
  };

  return (
    <div className="bg-stone-50 border border-stone-200 rounded-3xl overflow-hidden flex flex-col h-[75vh] shadow-inner">
      {/* Advisor Header banner */}
      <div className="bg-stone-900 text-white p-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-green-700 rounded-full flex items-center justify-center text-lg shadow-md animate-pulse">
            🛸
          </div>
          <div>
            <h3 className="font-display font-black text-sm tracking-tight flex items-center gap-1.5 text-white">
              AgroMT Advisor <Sparkles className="h-4 w-4 text-amber-400" />
            </h3>
            <p className="text-[10px] text-stone-300">Inteligência Artificial de Suporte Técnico Rural</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-mono bg-white/10 px-2.5 py-1 rounded-lg border border-white/5">
          <Cpu className="h-3 w-3 text-green-400" />
          <span>GEMINI 3.5</span>
        </div>
      </div>

      {/* Message history layout */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4 min-h-0 bg-white">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col gap-1 max-w-[85%] ${
              msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
            }`}
          >
            <span className="text-[9px] font-bold text-stone-400 px-1 font-mono">{msg.timestamp}</span>
            <div
              className={`p-3.5 rounded-2xl text-xs md:text-sm leading-relaxed whitespace-pre-wrap ${
                msg.sender === 'user'
                  ? 'bg-green-800 text-white font-medium rounded-tr-none'
                  : 'bg-stone-100 text-stone-900 border border-stone-200 rounded-tl-none font-light prose prose-sm prose-stone'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 mr-auto bg-stone-100 border border-stone-200 py-2.5 px-4 rounded-2xl rounded-tl-none">
            <RefreshCw className="h-4.5 w-4.5 text-green-700 animate-spin" />
            <span className="text-xs text-stone-500 font-semibold animate-pulse">Formulando parecer agrícola de MT...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested fast shortcuts at bottom rail */}
      <div className="px-4 py-2 bg-stone-50 border-t border-stone-100 flex gap-2 overflow-x-auto scrollbar-none shrink-0">
        {[
          'Como dosar fungicida no drone DJI T40?',
          'Vazio sanitário soja Mato Grosso 2026',
          'Perda de peso Nelore no período de seca',
          'Vale a pena fechar comercialização soja futuro?',
        ].map((shortcut) => (
          <button
            key={shortcut}
            onClick={() => handleShortcutSelect(shortcut)}
            className="bg-white hover:bg-stone-100 text-stone-700 font-mono text-[9px] font-bold px-3 py-1.5 rounded-full border border-stone-200 shrink-0 transition-all text-xs"
          >
            {shortcut}
          </button>
        ))}
      </div>

      {/* Input box form */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-stone-200 bg-stone-50 flex gap-3 shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite qualquer dúvida sobre gado Nelore, colheitadeiras ou clima em MT..."
          className="flex-1 bg-white text-stone-950 placeholder-stone-500 border border-stone-200 rounded-xl px-4 py-3 text-xs md:text-sm focus:outline-hidden focus:border-green-700 focus:ring-1 focus:ring-green-700/40"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-green-700 hover:bg-green-800 disabled:opacity-40 text-white p-3 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center shrink-0"
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
