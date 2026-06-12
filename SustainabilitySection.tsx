import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, Flame, CheckCircle, RefreshCw, User } from 'lucide-react';
import { ChatMessage } from '../types';

export default function AiPairingSommelier() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'greeting',
      role: 'model',
      text: "Welcome to Salford's Old Fire Station! 🥖🍻 I am your digital Firehouse Sommelier.\n\nAsk me anything about how we slow-bake our 36-hour organic sourdough, what beers from our on-site **Lark Hill Brewery** pair best with our pastries, or how we operate sustainably in our converted fire station bays!",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { label: "🍻 Stout circular brewing process?", text: "Explain how you use surplus sourdough bread to brew your Oatmeal Stout." },
    { label: "🍞 Sourdough Pairing Guide", text: "What beer and food do you recommend pairing with the Fire Station House Sourdough?" },
    { label: "🐾 Are dogs allowed?", text: "Tell me about your dog friendly atmosphere and what hospitality amenities you have for pets." },
    { label: "🌱 Sustainability practices", text: "How does the University of Salford collaboration support ethical and local sourcing?" }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      // Create a contextually structured map of recent conversations for multi-turn
      const historyPayload = messages.map(m => ({
        role: m.role,
        text: m.text
      }));
      historyPayload.push({ role: 'user', text: textToSend });

      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userPrompt: textToSend,
          messages: historyPayload.slice(-6) // Send last 6 turns to stay clean and within frame
        })
      });

      if (!response.ok) {
        throw new Error('Sommelier server was deep-baking and timed out!');
      }

      const data = await response.json();
      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.text || "I apologize – there was a slight oven overflow. Ask me again!",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, modelMsg]);
    } catch (err: any) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'model',
        text: "🚨 **Service Timeout:** I am currently pre-heating my knowledge ovens. Please try again soon or check our static lists of fresh sourdough loaves and craft beer on the other tabs!",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const parseFormattedText = (text: string) => {
    // Simple custom tokenizer to make standard markdown titles, bullet points, and strong words pop elegantly
    return text.split('\n').map((line, idx) => {
      let content: React.ReactNode = line;
      
      // Handle bold tags **word**
      if (line.includes('**')) {
        const parts = line.split('**');
        content = parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold text-terracotta">{part}</strong> : part);
      }

      // Handle standard lists starting with - or *
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const cleanText = line.trim().substring(2);
        return (
          <li key={idx} className="list-disc ml-5 mb-1.5 text-xs text-charcoal/85 leading-relaxed font-sans">
            {line.includes('**') ? content : cleanText}
          </li>
        );
      }

      // Handle custom blockquotes starting with >
      if (line.trim().startsWith('> ')) {
        const cleanText = line.trim().substring(2);
        return (
          <blockquote key={idx} className="border-l-4 border-sage/50 pl-3.5 my-3 italic text-xs text-sage font-sans">
            {cleanText}
          </blockquote>
        );
      }

      return (
        <p key={idx} className="text-xs text-charcoal/85 leading-relaxed mb-2 font-sans min-h-[4px]">
          {content}
        </p>
      );
    });
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'greeting',
        role: 'model',
        text: "Oven rebooted! 🥖 Cheers! I'm back and ready to discuss active taps, sour starters, or Salford campus history. What can I help with next?",
        timestamp: new Date()
      }
    ]);
  };

  return (
    <div className="bg-white border border-charcoal/10 rounded-2xl shadow-xs overflow-hidden flex flex-col h-[580px]" id="sommelier-component">
      
      {/* Sommelier Header */}
      <div className="bg-charcoal text-cream px-5 py-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="bg-terracotta rounded-full p-2 text-cream animate-pulse">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-base tracking-wide flex items-center gap-1.5">
              Firehouse Sommelier
              <span className="bg-sage text-[9px] uppercase font-display tracking-widest px-1.5 py-0.5 rounded-sm font-semibold">
                AI Companion
              </span>
            </h3>
            <p className="text-[10px] font-display text-cream/60 uppercase tracking-wider">
              Artisan Pairing Assistant &bull; Lark Hill Tap Expert
            </p>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="text-cream/40 hover:text-cream text-xs flex items-center gap-1.5 hover:underline transition-all"
          id="btn-clear-chat"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Message Ledger */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-stone-warm/30 scrollbar-thin">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === 'user' ? 'bg-charcoal text-cream' : 'bg-terracotta/10 text-terracotta border border-terracotta/20'
            }`}>
              {msg.role === 'user' ? (
                <User className="w-4.5 h-4.5" />
              ) : (
                <Flame className="w-4.5 h-4.5" />
              )}
            </div>

            {/* Bubble containing parsed structured text */}
            <div className={`rounded-2xl px-4 py-3 border text-sm shadow-2xs ${
              msg.role === 'user' 
                ? 'bg-charcoal text-cream border-charcoal' 
                : 'bg-white text-charcoal border-charcoal/50'
            }`}>
              <div className="space-y-1">
                {parseFormattedText(msg.text)}
              </div>
              <p className={`text-[9px] text-right mt-1.5 ${msg.role === 'user' ? 'text-cream/50' : 'text-charcoal/40'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 mr-auto max-w-[85%] align-center items-center">
            <div className="w-8 h-8 rounded-full bg-terracotta/10 text-terracotta border border-terracotta/20 flex items-center justify-center animate-spin">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div className="rounded-2xl px-4 py-3 bg-white/70 border border-charcoal/5 text-xs text-charcoal/50 italic font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-terracotta animate-pulse" />
              Sommelier is kneading pairing ideas...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions Track */}
      {messages.length === 1 && (
        <div className="p-3 border-t border-charcoal/10 bg-white">
          <p className="text-[10px] font-display uppercase tracking-wider text-charcoal/40 mb-2 font-medium">
            Suggested Firehouse Questions
          </p>
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p.text)}
                className="text-xs bg-stone-warm hover:bg-terracotta/10 hover:text-terracotta border border-charcoal/10 rounded-lg py-1.5 px-3 transition-colors text-left"
                id={`btn-quick-prompt-${idx}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Custom Bottom Input */}
      <div className="p-4 border-t border-charcoal/10 bg-white">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }}
          className="flex gap-2"
          id="sommelier-chat-form"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask about active taps, pre-order criteria, sourdough starters..."
            className="flex-1 bg-stone-warm border border-charcoal/15 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-terracotta text-charcoal"
            maxLength={180}
            id="input-sommelier-message"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="bg-terracotta hover:bg-terracotta-dark text-white rounded-xl p-2.5 flex items-center justify-center transition-colors disabled:opacity-40"
            id="btn-sommelier-submit"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
        <p className="text-[9px] text-center text-charcoal/40 mt-2 font-display uppercase tracking-widest">
          Sourdough pairing wisdom, courtesy of Gemini 3.5 Flash
        </p>
      </div>

    </div>
  );
}
