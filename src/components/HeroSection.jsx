import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Terminal, ArrowDownRight, FileText, Send, Sparkles, Cpu, Layers, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from './AudioEffects';

export default function HeroSection() {
  const triggerResumeDownload = () => {
    sounds.playClick();
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.7 }
    });
    const link = document.createElement('a');
    link.href = personalInfo.resumePdf || './Resume.pdf';
    link.download = 'Dileep_Prasanth_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-[#04050a] text-white">
      
      {/* Ambient Vibrant Background Glow Spheres */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-cyan-600/20 via-purple-600/15 to-amber-500/10 rounded-full blur-[140px] pointer-events-none animate-energy-pulse" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Cyber Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full text-center md:text-left">
        
        {/* Live Telemetry Status Badge */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-cyan-500/30 backdrop-blur-md mb-8 text-xs font-mono text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
          </span>
          <span className="tracking-wider flex items-center gap-2 font-bold">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            {personalInfo.status}
          </span>
        </div>

        {/* Hero Headlines */}
        <div className="space-y-4">
          <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase font-bold flex items-center gap-2 justify-center md:justify-start">
            <Terminal className="w-4 h-4 text-cyan-400" />
            SYSTEM // HELL0 WORLD // READY FOR LAUNCH
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-tight drop-shadow-[0_0_35px_rgba(255,255,255,0.15)]">
            {personalInfo.name}
          </h1>

          <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-300 to-amber-400 bg-clip-text text-transparent pt-1">
            {personalInfo.title}
          </div>

          <p className="text-base sm:text-lg text-white/80 max-w-2xl pt-2 leading-relaxed font-sans mx-auto md:mx-0">
            {personalInfo.aboutShort}
          </p>
        </div>

        {/* Key Competency Pills with Neon Border Glow */}
        <div className="flex flex-wrap gap-2.5 justify-center md:justify-start my-8">
          {["Java Full Stack Interest", "System Architecture", "Microservices", "React & WebGL", "AI-Powered Tools"].map((tag, i) => (
            <span
              key={tag}
              className={`px-4 py-1.5 rounded-xl text-xs font-mono transition-all border shadow-lg ${
                i % 2 === 0
                  ? "bg-cyan-500/10 border-cyan-500/40 text-cyan-200 hover:border-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.15)]"
                  : "bg-amber-500/10 border-amber-500/40 text-amber-200 hover:border-amber-300 shadow-[0_0_12px_rgba(255,140,0,0.15)]"
              }`}
            >
              • {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-2">
          <a
            href="#projects"
            onClick={() => sounds.playClick()}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-amber-500 hover:from-cyan-300 hover:to-amber-400 text-black font-black text-sm tracking-wider shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:shadow-[0_0_40px_rgba(0,240,255,0.8)] hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-black" />
            EXPLORE PROJECTS
          </a>

          <button
            onClick={triggerResumeDownload}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm tracking-wider hover:border-cyan-400/70 shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4 text-cyan-400" />
            DOWNLOAD RESUME
          </button>

          <a
            href="#contact"
            onClick={() => sounds.playClick()}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-transparent hover:bg-white/5 border border-amber-500/40 text-amber-300 text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,140,0,0.2)]"
          >
            <Send className="w-4 h-4 text-amber-400" />
            CONTACT ME
          </a>
        </div>

      </div>
    </section>
  );
}
