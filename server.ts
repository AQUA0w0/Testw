/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Health probe
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Configure Gemini Client lazily
let aiClient: GoogleGenAI | null = null;
function getAiClient() {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === 'MY_GEMINI_API_KEY' || key.trim() === '') {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Simulated responses if Gemini key is missing
function getMockAdvisorResponse(prompt: string): string {
  const p = prompt.toLowerCase();
  
  if (p.includes('drone') || p.includes('pulveriz') || p.includes('t40')) {
    return `### 💡 Dicas de Pulverização com Drone em Mato Grosso (Modo Simulado)

A pulverização com drones (como o DJI Agras T40) cresce exponencialmente em regiões como **Sorriso** e **Lucas do Rio Verde**. Aqui estão as recomendações principais:

1. **Condições Climáticas Ideais para Aplicação**:
   * **Temperatura**: Ideal abaixo de 30°C (evita evaporação rápida do produto).
   * **Umidade Relativa**: Mínimo de 55% para evitar deriva seca.
   * **Velocidade do Vento**: Entre 3 km/h e 10 km/h. Ventos abaixo disso causam inversão térmica; acima causam deriva severa.
2. **Cálculo de Custos Estimado**:
   * O custo médio em MT gira em torno de **R$ 45 a R$ 65 por hectare**, dependendo do tamanho da área e do volume de calda.
3. **Vantagem em Relação ao Trator**:
   * Amassamento zero da cultura (economia de até 3% a 5% da produtividade final).
   * Facilidade em terrenos acidentados ou logo após chuvas fortes.

*Dica AgroMT:* O preparo da calda e a qualidade da água (pH entre 5.0 e 6.0) são cruciais para que o drone atinja a máxima eficácia!`;
  }
  
  if (p.includes('soja') || p.includes('grão') || p.includes('safra')) {
    return `### 🌱 Panorama e Análise da Soja em Mato Grosso (Modo Simulado)

Nossos agrônomos parceiros do Médio-Norte de MT indicam as seguintes diretrizes para comercialização e manejo:

1. **Preços e Comercialização (FOB)**:
   * A soja tem flutuado próximo a **R$ 134 a R$ 140 por saca** nas principais praças de exportação de MT (Rondonópolis apresenta preço ligeiramente superior devido ao terminal ferroviário).
2. **Combate a Doenças (Ferrugem Asiática)**:
   * Evite atrasos no vazio sanitário. Monitore constantemente focos e aplique fungicidas protetores na dose recomendada logo após o fechamento das entrelinhas.
3. **Adubação de Cobertura**:
   * A aplicação balanceada de Potássio (K) e Enxofre (S) garante maior estabilidade contra estresses hídricos temporários, típicos do clima do cerrado.

*Dica AgroMT:* Fique atento às cotações diárias de Chicago e ao câmbio do Dólar antes de fechar seus lotes de entrega futura!`;
  }

  if (p.includes('nelore') || p.includes('gado') || p.includes('boi') || p.includes('past')) {
    return `### 🐂 Manejo de Pecuária de Corte no Cerrado de MT (Modo Simulado)

Mato Grosso possui o maior rebanho bovino do Brasil, com destaque para a raça Nelore e cruzamentos industriais:

1. **Pastagens na Seca**:
   * O diferimento de pastagens ("vedação") deve ser planejado com antecedência. Suplementação com proteinoso de seca (0,1% a 0,3% do PV) é crucial para evitar perda de peso dos animais.
2. **Compra de Bezerros**:
   * O momento atual aponta bezerros de desmama (190kg) cotados entre **R$ 2.100 e R$ 2.300/cabeça** no norte de MT. Excelente oportunidade para recria e engorda intensiva.
3. **Manejo Rotacionado**:
   * Sistemas rotacionados de capim-Piatã ou Mombaça com adubação nitrogenada de início das águas chegam a triplicar a taxa de lotação por hectare.

*Dica AgroMT:* Cuidado redobrado com a vermifugação e vacinação estruturada na entrada do período de seca!`;
  }

  return `### 🚜 Bem-vindo ao AgroMT Conecta Advisor! (Modo Simulado)

Eu sou seu assistente inteligente especializado no agronegócio de Mato Grosso.

**Como posso apoiar sua fazenda hoje? Experimente perguntar sobre:**
* *Custos e práticas de pulverização com Drone de aplicação.*
* *Tendências e manejos para plantio/comercialização da Soja no Médio-Norte.*
* *Melhores práticas para manejo de gado Nelore PO e pastagens na seca.*
* *Preparo de solo, tratoragem, grades e aluguel de maquinário pesado em MT.*

*Nota: Atualmente respondendo no modo offline/simulado. Insira sua chave GEMINI_API_KEY no menu de segredos para respostas em tempo real!*`;
}

// API: Gemini advice
app.post('/api/gemini/advisor', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    res.status(400).json({ error: 'Falta o prompt da consulta.' });
    return;
  }

  const client = getAiClient();
  if (!client) {
    // Return friendly local simulated responses so user experience is perfect in code preview
    const resultText = getMockAdvisorResponse(prompt);
    res.json({ text: resultText, isSimulated: true });
    return;
  }

  try {
    const systemInstruction = `Você é o AgroMT Advisor, o assistente inteligente oficial do app "AgroMT Conecta" para produtores de Mato Grosso (MT).
Seu objetivo é ajudar produtores rurais, prestadores de serviços, operadores de máquinas agrícolas e agrônomos de MT.
Responda de forma extremamente prática, direta, amigável e utilize termos típicos do agro brasileiro (ex: saca, arroba, safrinha, pulverização, diária, boi gordo, bezerro de desmama etc.).
Sempre cite ou mencione as principais cidades produtoras de MT de acordo com o contexto (ex: Sinop, Sorriso, Lucas do Rio Verde, Rondonópolis, Nova Mutum, Alta Floresta, Cuiabá, Barra do Garças).
Se perguntado sobre custos de drone, estimativas de pulverização ou maquinário, ofereça estimativas reais para MT de forma prestativa.
Mantenha as respostas muito bem formatadas em Markdown amigável com bullet points e negritos para leitura direta no celular sob o sol forte do campo.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text || 'Sem resposta.' });
  } catch (error: any) {
    console.error('Erro na chamada do Gemini:', error);
    // Graceful fallback to simulated answers if API rate limits or credit errors occur
    const resultText = getMockAdvisorResponse(prompt) + `\n\n*(Nota: Ocorreu um erro técnico temporário na nuvem, mas carreguei seus dados locais simulados de MT para garantir suporte).*`;
    res.json({ text: resultText, isSimulated: true, error: error.message });
  }
});

// Setup Vite middleware or static serving
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    // Serve static files
    app.use(express.static(distPath));
    // Fallback everything to index.html
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AgroMT Conecta] Servidor rodando em http://localhost:${PORT}`);
    console.log(`[AgroMT Conecta] Ambiente: ${process.env.NODE_ENV || 'development'}`);
  });
}

setupViteOrStatic();
