import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Code, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#05060a] border-t border-white/10 py-10 text-white/50 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2 text-white">
          <div className="w-6 h-6 rounded bg-cyan-500 flex items-center justify-center text-black font-bold text-xs">
            D
          </div>
          <span className="font-bold tracking-wider">{personalInfo.name}</span>
          <span className="text-white/40">// {personalInfo.title}</span>
        </div>

        <div className="text-center sm:text-right text-white/40">
          <p>© {new Date().getFullYear()} Dileep Prasanth. Engineered with Precision & 3D WebGL.</p>
        </div>

      </div>
    </footer>
  );
}
