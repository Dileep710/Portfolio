import React, { useState } from 'react';
import { romoResponses } from '../data/portfolioData';
import { Bot, MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { sounds } from './AudioEffects';

export default function RomoAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'romo', text: romoResponses.default }
  ]);

  const quickPrompts = [
    { label: "Core Skills", key: "skills" },
    { label: "Projects Built", key: "projects" },
    { label: "Identity", key: "identity" },
    { label: "Contact Info", key: "contact" }
  ];

  const toggleRomo = () => {
    sounds.playClick();
    setIsOpen(!isOpen);
  };

  const handleQuickPrompt = (key, label) => {
    sounds.playClick();
    const userMsg = { sender: 'user', text: label };
    const romoMsg = { sender: 'romo', text: romoResponses[key] || romoResponses.default };

    setChatMessages(prev => [...prev, userMsg, romoMsg]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      
      {/* Floating ROMO Character Button */}
      {!isOpen && (
        <button
          onClick={toggleRomo}
          className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-[#0a0d18] border border-cyan-500/50 shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] text-white transition-all transform hover:scale-105"
        >
          {/* ROMO Glowing Avatar */}
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-600 flex items-center justify-center text-black font-bold text-xs shadow-inner">
            <Bot className="w-5 h-5 text-black" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 border border-black rounded-full animate-ping" />
          </div>

          <div className="text-left font-mono text-xs">
            <p className="font-bold text-cyan-300">ROMO AI</p>
            <p className="text-[10px] text-white/50">Interactive Guide</p>
          </div>
        </button>
      )}

      {/* ROMO Chat Window */}
      {isOpen && (
        <div className="bg-[#0f1424] border border-cyan-500/40 rounded-2xl w-80 sm:w-96 shadow-2xl overflow-hidden flex flex-col max-h-[460px] animate-in slide-in-from-bottom duration-200">
          
          {/* Header */}
          <div className="p-4 bg-[#080b15] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 flex items-center justify-center">
                <Bot className="w-5 h-5 text-black" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm font-mono flex items-center gap-1.5">
                  ROMO
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300">AI ASSISTANT</span>
                </h4>
                <p className="text-[10px] text-white/40">Portfolio Companion for Dileep</p>
              </div>
            </div>

            <button
              onClick={toggleRomo}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/60 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="p-4 overflow-y-auto space-y-3 flex-1 text-xs font-sans">
            {chatMessages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-xl leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-cyan-500 text-black font-semibold rounded-br-none'
                      : 'bg-white/5 border border-white/10 text-white/90 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div className="p-3 bg-[#080b15] border-t border-white/10 space-y-2">
            <p className="text-[10px] font-mono text-cyan-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> ASK ROMO ABOUT DILEEP:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((p) => (
                <button
                  key={p.key}
                  onClick={() => handleQuickPrompt(p.key, p.label)}
                  className="px-2.5 py-1 rounded bg-white/5 hover:bg-cyan-500/20 border border-white/10 text-white/80 hover:text-cyan-300 text-[10px] font-mono transition-all"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
