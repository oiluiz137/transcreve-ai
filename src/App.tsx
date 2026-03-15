/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

// Inicializa a API do Gemini com a chave configurada no ambiente.
// O modelo gemini-2.5-flash suporta transcrição de áudio nativamente.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      {/* Tela em branco. Pronta para receber a interface de transcrição. */}
    </div>
  );
}
