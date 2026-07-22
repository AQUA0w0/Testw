/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Award, UploadCloud, CheckCircle, HelpCircle, User, Star, StarOff, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileProps {
  isVerified: boolean;
  setIsVerified: (val: boolean) => void;
}

export default function Profile({ isVerified, setIsVerified }: ProfileProps) {
  // Verifier Inputs
  const [cpfCnpj, setCpfCnpj] = useState('');
  const [carRegistry, setCarRegistry] = useState('');
  const [propertyName, setPropertyName] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleVerificationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cpfCnpj || !carRegistry) return;

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
      setShowSuccess(true);
    }, 2000);
  };

  const handleRevokeVerification = () => {
    setIsVerified(false);
    setShowSuccess(false);
    setCpfCnpj('');
    setCarRegistry('');
    setPropertyName('');
  };

  return (
    <div className="space-y-6">
      {/* Cover Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 text-white relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4 relative z-10">
          <div className="h-16 w-16 bg-green-800 rounded-full flex items-center justify-center text-2xl font-display font-black border-2 border-stone-700">
            🚜
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-display font-black text-white">Fazenda Estância do Sol (Simulador)</h2>
              {isVerified ? (
                <span className="bg-green-700 text-white text-[9px] font-black px-2 py-0.5 rounded flex items-center gap-0.5">
                  <ShieldCheck className="h-3 w-3" /> VERIFICADO
                </span>
              ) : (
                <span className="bg-amber-500 text-stone-950 text-[9px] font-extrabold px-2 py-0.5 rounded flex items-center gap-0.5">
                  <HelpCircle className="h-3 w-3" /> NÃO VERIFICADO
                </span>
              )}
            </div>
            <p className="text-xs text-stone-400">Produtor Rural Associado de Sorriso - MT</p>
          </div>
        </div>

        <div className="flex gap-4 text-center shrink-0 w-full md:w-auto relative z-10">
          <div className="bg-white/10 p-3 rounded-2xl flex-1 md:flex-none">
            <span className="block text-[9px] text-stone-400 uppercase tracking-widest font-black leading-none mb-1">Reputação</span>
            <span className="text-sm font-display font-extrabold text-amber-400">4.9 ★</span>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl flex-1 md:flex-none">
            <span className="block text-[9px] text-stone-400 uppercase tracking-widest font-black leading-none mb-1">Transações</span>
            <span className="text-sm font-display font-extrabold text-white">42 Fechadas</span>
          </div>
        </div>

        {/* Sketched outline */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial-gradient(ellipse_at_right,rgba(11,94,40,0.15),transparent) pointer-events-none"></div>
      </div>

      {/* Main split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Verification Form (2cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-stone-200 rounded-3xl p-5 space-y-4 shadow-xs">
            <div className="flex items-center gap-1.5 pb-2 border-b border-stone-100">
              <ShieldCheck className="text-green-800 h-5 w-5" />
              <div>
                <h3 className="font-display font-black text-stone-900 text-sm uppercase tracking-tight">
                  Selo de Confiança AgroMT (CPF/CNPJ + CAR)
                </h3>
                <p className="text-[11px] text-stone-500 font-light">
                  Contas verificadas no Mato Grosso têm **2x mais propostas** e prioridade no feed de drones e gado.
                </p>
              </div>
            </div>

            {isVerified ? (
              <div className="p-6 text-center space-y-4 bg-green-50/50 border border-green-500/20 rounded-2xl">
                <div className="h-12 w-12 bg-green-700 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold shadow-md">
                  ✓
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-display font-black text-green-950 text-sm">Seu Sítio está Totalmente Verificado!</h4>
                  <p className="text-xs text-green-900 font-light max-w-sm mx-auto">
                    Aprovamos seus dados integrados com o Cadastro Ambiental Rural (CAR). Todos os seus anúncios e cotações agora possuem o selo de confiança verde.
                  </p>
                </div>

                <button
                  onClick={handleRevokeVerification}
                  className="text-stone-500 hover:text-stone-700 text-[10px] font-bold block mx-auto underline pt-3"
                >
                  Revogar veracidade para testar novamente
                </button>
              </div>
            ) : (
              <form onSubmit={handleVerificationSubmit} className="space-y-4 text-xs text-stone-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1 uppercase text-[9px] tracking-wider">
                      CPF ou CNPJ do Produtor *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: 000.000.000-00"
                      value={cpfCnpj}
                      onChange={(e) => setCpfCnpj(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-600 font-semibold mb-1 uppercase text-[9px] tracking-wider">
                      Nº Inscrição CAR (Mato Grosso) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: MT-1234567-890A.BC1D..."
                      value={carRegistry}
                      onChange={(e) => setCarRegistry(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-stone-600 font-semibold mb-1 uppercase text-[9px] tracking-wider">
                      Nome Comercial da Fazenda / Propriedade
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Estância Sombra da Serra"
                      value={propertyName}
                      onChange={(e) => setPropertyName(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 text-stone-950 rounded-xl p-3 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="bg-amber-50 p-3 rounded-2xl border border-amber-500/10 text-[10px] text-amber-950 leading-relaxed">
                  <strong>Simulação Segura:</strong> Ao clicar abaixo, simulamos o cruzamento de banco de dados do Governo do Estado de MT com o IMEA, alterando seu estado no app dinamicamente!
                </div>

                <button
                  type="submit"
                  disabled={isVerifying}
                  className="bg-green-700 hover:bg-green-800 text-white font-display font-bold py-3 px-5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 text-stone-100"
                >
                  {isVerifying ? (
                    <span className="animate-pulse">Cruzando bases do CAR MT...</span>
                  ) : (
                    <>
                      <UploadCloud className="h-4.5 w-4.5" /> Enviar Inscrição Rural
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Testimonials sidebar (1col) */}
        <div className="space-y-4">
          <div className="bg-white border border-stone-200 rounded-3xl p-5 space-y-4 shadow-xs">
            <h4 className="font-display font-black text-stone-950 text-xs uppercase tracking-tight flex items-center gap-1.5 pb-2 border-b border-stone-100">
              <Star className="h-4.5 w-4.5 text-amber-400" /> Histórico de Avaliações (Vizinhos)
            </h4>

            <div className="space-y-4 text-xs">
              {[
                { name: 'Ademir de Lucas (Cooperado)', rate: 5, comment: 'Excelente parceiro. Comprei lote de vacas Girolando e veio exatamente como descrito. GTA em ordem.' },
                { name: 'Flávio Piloto (Sorriso Drones)', rate: 5, comment: 'Sempre solicita o drone Agras T40 com antecedência de calda ideal. Ótima fazenda de pouso e suporte com geradores límpidos.' },
                { name: 'Renato Nova Mutum', rate: 4, comment: 'Arrendei trator cabinado ano passado. Sem intercorrências rústicas.' }
              ].map((rev, i) => (
                <div key={i} className="space-y-1 border-b border-stone-100 pb-3 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center text-[10px] font-semibold text-stone-500">
                    <span>{rev.name}</span>
                    <span className="text-amber-600 font-bold">★ {rev.rate}</span>
                  </div>
                  <p className="text-stone-600 font-light leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
