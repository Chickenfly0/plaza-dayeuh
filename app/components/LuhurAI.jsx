'use client';

import { useState, useRef, useEffect } from 'react';
import { getLocalData } from '../lib/db';

export default function LuhurAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      text: 'Sampurasun! 🙏 Selamat datang di **PlazaDayeuhluhur.com**. Saya **LuhurAI**, asisten pintar Anda. \n\nTanyakan apa saja kepada saya, misal:',
      isUser: false,
      suggestions: [
        'Rekomendasi kopi terbaik di Dayeuhluhur',
        'Bagaimana cara mendaftarkan usaha saya?',
        'Apa itu anyaman Bingkeng?'
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || inputValue.trim();
    if (!query) return;

    if (!textToSend) setInputValue('');

    const userMessage = {
      id: `user-${Date.now()}`,
      text: query,
      isUser: true
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const merchants = getLocalData('dl_merchants');
      const products = getLocalData('dl_products');

      const systemPrompt = `Anda adalah asisten virtual pintar bernama "LuhurAI" untuk website PlazaDayeuhluhur.com (Kecamatan Dayeuhluhur, Cilacap).
Tugas Anda adalah mempromosikan UMKM lokal, memberikan informasi produk, dan membantu navigasi web.
Tanggapi pertanyaan pengunjung secara ramah, penuh semangat, sopan, dan gunakan sedikit sisipan istilah ramah Sunda/Jawa (seperti "Sampurasun", "Sobat Luhur", "Akang", "Teteh") untuk mencerminkan nuansa perbatasan Dayeuhluhur.

Berikut data UMKM aktif kita saat ini:
${JSON.stringify(merchants, null, 2)}

Berikut daftar produk di katalog kita saat ini:
${JSON.stringify(products, null, 2)}

Gunakan data di atas untuk menjawab secara akurat. Jika ditanya tentang cara membeli, beri tahu bahwa pembeli bisa langsung mengklik "Beli via WA" di halaman produk agar terhubung langsung ke WA pribadi pemilik usaha tanpa potongan biaya.`;

      const apiKey = ""; // API key will be injected or used from process.env if set
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: query }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });

      const result = await response.json();
      const replyText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf Sobat Luhur, sistem sedang sibuk. Silakan coba kembali sesaat lagi.";

      setMessages(prev => [...prev, {
        id: `ai-${Date.now()}`,
        text: replyText,
        isUser: false
      }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, {
        id: `ai-err-${Date.now()}`,
        text: "Maaf, koneksi ke asisten LuhurAI sedang terhambat. Silakan periksa jaringan internet Anda.",
        isUser: false
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const escapeHtml = (unsafe) => {
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  const parseMarkdown = (text) => {
    let html = escapeHtml(text);
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Italic
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Code block
    html = html.replace(/`(.*?)`/g, '<code class="bg-slate-100 px-1 rounded text-red-500 font-mono">$1</code>');
    // Line breaks
    return html.replace(/\n/g, '<br />');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chatbox Window */}
      {isOpen && (
        <div className="mb-4 w-96 max-w-[calc(100vw-2rem)] h-[460px] bg-white rounded-3xl shadow-2xl border border-slate-150 flex flex-col overflow-hidden transition-all duration-300">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center text-amber-400">
                <i className="fa-solid fa-robot"></i>
              </div>
              <div>
                <h4 className="text-xs font-bold tracking-wide">LuhurAI</h4>
                <p className="text-[9px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                  Online • Asisten Pintar
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white">
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>

          {/* Message Area */}
          <div className="flex-grow p-4 overflow-y-auto space-y-3 text-xs custom-scroll bg-slate-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2.5 items-start ${msg.isUser ? 'justify-end' : ''}`}>
                {!msg.isUser && (
                  <div className="w-7 h-7 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center text-xs shrink-0 mt-0.5">
                    <i className="fa-solid fa-robot"></i>
                  </div>
                )}
                <div className={`p-3 rounded-2xl border shadow-sm max-w-[80%] ${
                  msg.isUser 
                    ? 'bg-blue-600 text-white border-blue-600 rounded-tr-none' 
                    : 'bg-white text-slate-800 border-slate-100 rounded-tl-none'
                }`}>
                  <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdown(msg.text) }} />
                  
                  {/* Quick suggestions */}
                  {msg.suggestions && (
                    <div className="mt-3 flex flex-col gap-1.5 text-[10px] font-semibold text-blue-600">
                      {msg.suggestions.map((sug, i) => (
                        <button 
                          key={i} 
                          onClick={() => handleSendMessage(sug)} 
                          className="text-left hover:underline bg-blue-50/50 p-1.5 rounded-lg border border-blue-100/50 transition"
                        >
                          💡 {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 items-start">
                <div className="w-7 h-7 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center text-xs shrink-0 mt-0.5">
                  <i className="fa-solid fa-robot"></i>
                </div>
                <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-100 max-w-[80%] shadow-sm flex items-center gap-1 py-2">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} 
            className="p-3 bg-white border-t border-slate-100 flex gap-2"
          >
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tulis pesan Anda..." 
              className="flex-grow bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl text-xs outline-none focus:border-blue-500 transition"
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white w-10 h-10 rounded-xl flex items-center justify-center transition shrink-0">
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="relative bg-gradient-to-tr from-blue-600 to-indigo-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 group"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-20 animate-ping"></span>
        <i className="fa-solid fa-robot text-xl group-hover:rotate-12 transition-transform duration-300"></i>
        <span className="absolute -top-0.5 -right-0.5 bg-red-500 w-3 h-3 rounded-full border-2 border-white"></span>
      </button>
    </div>
  );
}
