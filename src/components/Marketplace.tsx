/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Announcement } from '../types';
import { PlusCircle, Search, ShieldCheck, Phone, Send, MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MarketplaceProps {
  announcements: Announcement[];
  onCreateAd: (ad: Omit<Announcement, 'id' | 'date'>) => void;
  onSelectAd: (ad: Announcement) => void;
  selectedAd: Announcement | null;
  setSelectedAd: (ad: Announcement | null) => void;
  cities: string[];
}

export default function Marketplace({
  announcements,
  onCreateAd,
  onSelectAd,
  selectedAd,
  setSelectedAd,
  cities,
}: MarketplaceProps) {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New ad form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'cattle' | 'grain' | 'machinery' | 'supplies' | 'other'>('cattle');
  const [newType, setNewType] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newUnit, setNewUnit] = useState('cabeça');
  const [newQuantity, setNewQuantity] = useState('10');
  const [newRegion, setNewRegion] = useState('Sorriso');
  const [newSellerName, setNewSellerName] = useState('');
  const [newSellerPhone, setNewSellerPhone] = useState('6699988776');
  const [newDescription, setNewDescription] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  // Internally Simulated Chat
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'seller'; text: string; time: string }>>([]);

  const handleCreateAdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice || !newSellerName) return;

    onCreateAd({
      title: newTitle,
      category: newCategory,
      type: newType || newCategory.toUpperCase(),
      price: parseFloat(newPrice) || 0,
      unit: newUnit,
      quantity: parseInt(newQuantity) || 1,
      region: newRegion,
      sellerName: newSellerName,
      sellerPhone: newSellerPhone,
      isVerified: Math.random() > 0.3,
      imageUrl: newImageUrl || 'https://images.unsplash.com/photo-1543160889-4da3058a5da4?auto=format&fit=crop&w=800&q=80',
      description: newDescription,
      distance: Math.floor(Math.random() * 150) + 15,
    });

    // Reset input fields
    setNewTitle('');
    setNewPrice('');
    setNewDescription('');
    setNewType('');
    setNewImageUrl('');
    setShowCreateModal(false);
  };

  const handleSendChatMessage = (e: React.FormEvent, sellerName: string) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: 'user' as const, text: chatInput, time: 'Agora' };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput('');

    // Simulated rancher reply
    setTimeout(() => {
      const sellerReplies = [
        `Opa, blz piá? Está disponível sim! Podemos fechar a retirada da fazenda perto da cooperativa local.`,
        `O preço está bem justo para a região de MT, mas dependendo da quantidade de carga posso fazer um descontinho no frete FOB.`,
        `O lote está muito bem cuidado! Se quiser, me passa seu WhatsApp para eu te mandar as fotos reais e agendar um dia para você vir olhar.`,
        `Com certeza parceiro. O gado está vacinado e com toda a documentação GTA atualizada. Quer agendar visita?`
      ];
      const randomReply = sellerReplies[Math.floor(Math.random() * sellerReplies.length)];
      setChatMessages((prev) => [...prev, { sender: 'seller' as const, text: randomReply, time: 'Agora' }]);
    }, 1200);
  };

  const filteredAnnouncements = announcements.filter((ad) => {
    const matchesCategory = filterCategory === 'all' || ad.category === filterCategory;
    const matchesSearch =
      ad.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ad.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ad.region.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header and Call Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-stone-900 tracking-tight flex items-center gap-2">
            Marketplace Agro Barra
          </h2>
          <p className="text-xs text-stone-500">Compre e venda Nelore PO, grãos estocados, implementos seminovos e sementes.</p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-green-700 hover:bg-green-800 text-white font-display font-bold text-sm px-4 py-3 rounded-xl shadow-md transition-all flex items-center gap-2 active:scale-95 text-stone-100"
          id="btn-open-create-ad"
        >
          <PlusCircle className="h-5 w-5" />
          Publicar Novo Anúncio
        </button>
      </div>

      {/* Searching filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Pesquisar raça, tipo de soja, marca de implemento, etc..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white text-stone-950 border border-stone-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:ring-1 focus:ring-green-700 focus:outline-hidden"
            id="market-search"
          />
          <Search className="absolute left-4 top-3.5 text-stone-500 h-4 w-4" />
        </div>

        {/* Categories Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'all', label: 'Todos' },
            { id: 'cattle', label: 'Nelore/Gado 🐂' },
            { id: 'grain', label: 'Grãos 🌱' },
            { id: 'machinery', label: 'Máquinas 🚜' },
            { id: 'supplies', label: 'Insumos 🎒' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl font-display text-xs font-bold shrink-0 transition-colors ${
                filterCategory === cat.id
                  ? 'bg-green-800 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
              id={`pill-cat-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Announcements List view */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAnnouncements.map((ad) => (
          <motion.div
            layout
            key={ad.id}
            onClick={() => {
              onSelectAd(ad);
              setChatMessages([]);
            }}
            className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md cursor-pointer transition-shadow flex flex-col justify-between"
            id={`ad-card-${ad.id}`}
          >
            <div>
              <div className="relative aspect-video">
                <img
                  src={ad.imageUrl}
                  alt={ad.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2.5 left-2.5 bg-black/60 text-stone-100 font-mono text-[10px] px-2 py-0.5 rounded-sm">
                  {ad.category.toUpperCase()}
                </span>
                {ad.isVerified && (
                  <span className="absolute top-2.5 right-2.5 bg-green-700 text-white font-mono text-[9px] font-black px-1.5 py-0.5 rounded-sm flex items-center gap-0.5 shadow-sm">
                    <ShieldCheck className="h-2.5 w-2.5" /> VERIFICADO
                  </span>
                )}
              </div>

              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-stone-500 font-semibold font-mono">
                  <span>📍 {ad.region}</span>
                  <span>Dist: ~{ad.distance}km</span>
                </div>
                <h3 className="font-display font-extrabold text-sm text-stone-900 group-hover:text-green-800 line-clamp-2 leading-snug">
                  {ad.title}
                </h3>
                <p className="text-xs text-stone-500 line-clamp-2 font-light">
                  {ad.description}
                </p>
              </div>
            </div>

            <div className="px-4 pb-4 pt-2 border-t border-stone-100 flex items-center justify-between bg-stone-50/50">
              <div className="flex items-baseline gap-0.5">
                <span className="text-[10px] text-stone-500 font-extrabold">R$</span>
                <span className="text-base font-display font-black text-stone-900">
                  {ad.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-stone-500">/{ad.unit}</span>
              </div>
              <span className="text-[10px] font-bold text-green-700 bg-green-50 px-2 py-1 rounded">
                Ver Negociação
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Details Slide-Over Drawer view */}
      <AnimatePresence>
        {selectedAd && (
          <div className="fixed inset-0 bg-stone-950/60 z-50 flex justify-end">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto"
              id="ad-drawer"
            >
              <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
                <div className="flex items-center gap-2">
                  <span className="bg-green-700 text-white font-mono text-[9px] font-black px-2 py-0.5 rounded">
                    NEGOCIAÇÃO DIRETA
                  </span>
                  <span className="text-xs font-bold text-stone-500">#{selectedAd.id}</span>
                </div>
                <button
                  onClick={() => setSelectedAd(null)}
                  className="p-1.5 hover:bg-stone-200 rounded-full text-stone-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-5 flex-1 space-y-6 overflow-y-auto">
                {/* Visual Cover */}
                <div className="aspect-video relative rounded-2xl overflow-hidden shadow-xs">
                  <img
                    src={selectedAd.imageUrl}
                    alt={selectedAd.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-4 text-white">
                    <p className="text-[10px] font-mono tracking-widest text-amber-500 font-extrabold uppercase mb-1">
                      {selectedAd.category} • {selectedAd.type}
                    </p>
                    <h3 className="font-display font-bold text-base leading-snug">
                      {selectedAd.title}
                    </h3>
                  </div>
                </div>

                {/* Specs list */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-stone-100 p-3 rounded-xl text-center">
                    <span className="block text-[9px] uppercase tracking-widest font-bold text-stone-500">Custo</span>
                    <span className="font-display font-black text-stone-900 text-sm">
                      R$ {selectedAd.price.toLocaleString('pt-BR')}
                    </span>
                    <span className="text-[9px] text-stone-500 block">por {selectedAd.unit}</span>
                  </div>
                  <div className="bg-stone-100 p-3 rounded-xl text-center">
                    <span className="block text-[9px] uppercase tracking-widest font-bold text-stone-500">Quantidade</span>
                    <span className="font-display font-black text-stone-900 text-sm">
                      {selectedAd.quantity}
                    </span>
                    <span className="text-[9px] text-stone-500 block">unidades</span>
                  </div>
                  <div className="bg-stone-100 p-3 rounded-xl text-center">
                    <span className="block text-[9px] uppercase tracking-widest font-bold text-stone-500">Region</span>
                    <span className="font-display font-black text-green-800 text-xs block truncate mt-0.5">
                      📍 {selectedAd.region}
                    </span>
                    <span className="text-[9px] text-stone-500 block">~{selectedAd.distance}km de você</span>
                  </div>
                </div>

                {/* Seller Description */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-500 font-extrabold block">Anunciante</span>
                      <h4 className="font-display font-extrabold text-stone-900 text-sm flex items-center gap-1">
                        {selectedAd.sellerName}
                        {selectedAd.isVerified && <ShieldCheck className="h-4 w-4 text-green-700" />}
                      </h4>
                    </div>
                  </div>
                  <p className="text-xs text-stone-600 font-light leading-relaxed">
                    {selectedAd.description}
                  </p>
                </div>

                {/* Interactive Simulated Chat Block */}
                <div className="border border-stone-200 rounded-2xl overflow-hidden flex flex-col h-64 bg-stone-50">
                  <div className="bg-stone-200 px-3 py-2 text-[10px] font-bold text-stone-800 flex items-center justify-between">
                    <span>CONVERSA INTERNA SIMULADA</span>
                    <span className="flex h-1.5 w-1.5 bg-green-500 rounded-full animate-ping"></span>
                  </div>

                  <div className="flex-1 p-3 space-y-2 overflow-y-auto text-xs bg-stone-100/50">
                    <div className="bg-green-500/10 border border-green-500/20 text-green-950 p-2 rounded-lg text-[10px]">
                      <strong>Dica AgroMT:</strong> Faça uma oferta ou pergunte sobre frete eGTA!
                    </div>

                    {chatMessages.length === 0 && (
                      <p className="text-center text-stone-400 py-6 text-[11px]">Nenhuma mensagem enviada. Envie uma pergunta no campo abaixo!</p>
                    )}

                    {chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`p-2 rounded-xl max-w-[85%] ${
                          msg.sender === 'user'
                            ? 'bg-green-800 text-white ml-auto'
                            : 'bg-white text-stone-800 border border-stone-200 mr-auto'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <span className="block text-[8px] opacity-70 text-right mt-0.5">{msg.time}</span>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => handleSendChatMessage(e, selectedAd.sellerName)}
                    className="p-2 border-t border-stone-200 bg-white flex gap-2"
                  >
                    <input
                      type="text"
                      placeholder={`Perguntar para ${selectedAd.sellerName.split(' ')[0]}...`}
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 bg-stone-50 border border-stone-200 rounded-lg text-xs px-3 focus:outline-hidden text-stone-900"
                    />
                    <button
                      type="submit"
                      className="bg-green-700 p-1.5 rounded-lg text-white hover:bg-green-800"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </div>

              <div className="p-4 border-t border-stone-200 bg-stone-50 space-y-3">
                <div className="text-xs text-stone-500 text-center font-semibold">
                  Negociação segura protegida por criptografia de dados (FOB/CIF).
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`https://wa.me/55${selectedAd.sellerPhone}?text=Olá%20${encodeURIComponent(
                      selectedAd.sellerName
                    )},%20vi%20seu%20anúncio%20de%20(${encodeURIComponent(
                      selectedAd.title
                    )})%20no%20app%20AgroMT%20Conecta!%20Ainda%20está%20disponível?`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-green-700 hover:bg-green-800 text-white font-display font-black text-xs py-3 rounded-xl text-center flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4.5 w-4.5 text-stone-100" />
                    WhatsApp do Produtor
                  </a>

                  <a
                    href={`tel:${selectedAd.sellerPhone}`}
                    className="bg-stone-900 hover:bg-stone-800 text-white font-display font-bold text-xs py-3 rounded-xl text-center flex items-center justify-center gap-2"
                  >
                    <Phone className="h-4 w-4" />
                    Ligar por Telefone
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Create announcement modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 bg-stone-950/75 z-50 flex items-center justify-center p-3">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl relative border border-stone-200"
              id="create-ad-modal"
            >
              <div className="flex justify-between items-center pb-2 border-b border-stone-100">
                <h3 className="text-lg font-display font-black text-stone-900 uppercase tracking-tight">
                  Novo Anúncio - AgroMT
                </h3>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-1 hover:bg-stone-100 rounded-full text-stone-500"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleCreateAdSubmit} className="space-y-4 text-sm text-stone-800">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Título do Anúncio *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Lote de 30 Novilhas Nelore PO prontas"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden focus:border-green-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Categoria principal</label>
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as any)
                      }
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    >
                      <option value="cattle">Nelore / Gado Bovino 🐂</option>
                      <option value="grain">Grãos (Soja/Milho) 🌱</option>
                      <option value="machinery">Máquinas & Tratores 🚜</option>
                      <option value="supplies">Insumos & Fertilizantes 🎒</option>
                      <option value="other">Outros itens agrícolas 🌾</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Tipo / Raça / Modelo</label>
                    <input
                      type="text"
                      placeholder="Ex: Nelore PO, Soja Conv, Trator MF"
                      value={newType}
                      onChange={(e) => setNewType(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Preço unitário (R$) *</label>
                    <input
                      type="number"
                      required
                      placeholder="Ex: 2300"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Medida Unitária</label>
                    <input
                      type="text"
                      placeholder="Ex: cabeça, saco 60kg, tonelada, R$"
                      value={newUnit}
                      onChange={(e) => setNewUnit(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Localização (Cidade MT) *</label>
                    <select
                      value={newRegion}
                      onChange={(e) => setNewRegion(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    >
                      {cities.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Qtd Disponível</label>
                    <input
                      type="number"
                      value={newQuantity}
                      onChange={(e) => setNewQuantity(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Link de Imagem Ilustrativa</label>
                    <input
                      type="url"
                      placeholder="Deixe em branco para imagem padrão do AgroMT"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Seu Nome / Fazenda *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Fazenda Bela Vista - João"
                      value={newSellerName}
                      onChange={(e) => setNewSellerName(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">WhatsApp de Contato *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: 66999998888"
                      value={newSellerPhone}
                      onChange={(e) => setNewSellerPhone(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-stone-600 uppercase mb-1">Descrição</label>
                    <textarea
                      rows={3}
                      placeholder="Forneça detalhes como: peso, vacinações de aftosa ou brucelose em dia..."
                      value={newDescription}
                      onChange={(e) => setNewDescription(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-5 py-3 rounded-xl border border-stone-200 font-bold hover:bg-stone-100 text-stone-700"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="bg-green-700 hover:bg-green-800 text-white font-display font-bold px-6 py-3 rounded-xl"
                  >
                    Salvar e Publicar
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
