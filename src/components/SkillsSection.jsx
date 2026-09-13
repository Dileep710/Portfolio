import React from 'react';
import { skillsCategories } from '../data/portfolioData';
import {
  Briefcase, Code, Wrench, Cpu,
  TrendingUp, Presentation, Users, Target, Handshake, Megaphone,
  MessageSquare, Layout, Brain, ShieldCheck, Layers, Terminal
} from 'lucide-react';

// Brand & Technology SVG Logos
const SkillLogo = ({ name }) => {
  const normName = name.toLowerCase();

  if (normName.includes('java') && !normName.includes('script')) {
    return (
      <svg className="w-4 h-4 text-orange-400 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4.14 17.5c0 0 2.14 1.1 5.36 1.1 4.5 0 7.5-1.5 7.5-4.2 0-2.3-1.8-3.4-4.5-4.1l-1.3-.3c-1.6-.4-2.6-.9-2.6-1.8 0-1 1.1-1.6 2.8-1.6 2.1 0 3.8.7 3.8.7l.6-2.1s-1.8-.7-4.4-.7c-3.9 0-6.4 1.6-6.4 4 0 2 1.6 3.1 4.2 3.7l1.3.3c1.9.5 2.7 1.1 2.7 2 0 1.2-1.4 1.9-3.4 1.9-2.7 0-4.8-1.1-4.8-1.1l-.9 2.2z"/>
      </svg>
    );
  }

  if (normName === 'c') {
    return (
      <svg className="w-4 h-4 text-blue-400 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2zm3.8 14.2c-1.1 1.1-2.4 1.6-3.8 1.6-3.1 0-5.6-2.5-5.6-5.6 0-3.1 2.5-5.6 5.6-5.6 1.4 0 2.7.5 3.8 1.6l-1.4 1.4c-.6-.6-1.5-1-2.4-1-1.9 0-3.4 1.5-3.4 3.4s1.5 3.4 3.4 3.4c.9 0 1.8-.4 2.4-1l1.4 1.4z"/>
      </svg>
    );
  }

  if (normName.includes('javascript') || normName.includes('js')) {
    return (
      <svg className="w-4 h-4 text-yellow-400 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 3h18v18H3V3zm11.5 13.8c.7 0 1.2-.4 1.2-1.1 0-1.7-2.5-1.5-2.5-3.3 0-.8.7-1.3 1.7-1.3 1.1 0 1.6.4 2 .8l.8-1c-.5-.5-1.3-1-2.8-1-1.8 0-2.9 1-2.9 2.5 0 1.8 2.5 1.6 2.5 3.3 0 .8-.8 1.2-1.8 1.2-1.2 0-2.1-.6-2.6-1.3l-.8 1c.7 1 1.8 1.6 3.7 1.6zM9 16.8h1.5v-7H9v7z"/>
      </svg>
    );
  }

  if (normName.includes('html')) {
    return (
      <svg className="w-4 h-4 text-orange-500 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm16.8 6.4h-12.7l.3 3.6h12.1l-.7 7.7-5 1.4-5-1.4-.3-3.6h2.8l.2 1.8 2.3.6 2.3-.6.3-3.1H5.7l-.8-9.2h13.7l-.3 2.8z"/>
      </svg>
    );
  }

  if (normName.includes('css')) {
    return (
      <svg className="w-4 h-4 text-blue-500 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm16.8 6.4h-12.7l.3 3.6h12.1l-.7 7.7-5 1.4-5-1.4-.3-3.6h2.8l.2 1.8 2.3.6 2.3-.6.3-3.1H5.7l-.8-9.2h13.7l-.3 2.8z"/>
      </svg>
    );
  }

  if (normName.includes('react')) {
    return (
      <svg className="w-4 h-4 text-cyan-400 shrink-0 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <ellipse cx="12" cy="12" rx="9" ry="3.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    );
  }

  if (normName.includes('figma')) {
    return (
      <svg className="w-4 h-4 text-purple-400 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0zm-6 6a3 3 0 0 1 3-3h3v3a3 3 0 1 1-6 0zm0-6a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3zm0-6a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3zm6-3h3a3 3 0 1 1 0 6h-3V3z"/>
      </svg>
    );
  }

  if (normName.includes('uipath')) {
    return (
      <svg className="w-4 h-4 text-amber-500 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.8l7 3.5v7l-7 3.5-7-3.5v-7l7-3.5z"/>
      </svg>
    );
  }

  if (normName.includes('github')) {
    return (
      <svg className="w-4 h-4 text-white shrink-0" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    );
  }

  if (normName.includes('git')) {
    return (
      <svg className="w-4 h-4 text-orange-600 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.7 10.5L13.5 2.3c-.4-.4-1-.4-1.4 0L9.8 4.6l2.8 2.8c.4-.1.8 0 1.1.3.4.4.4 1 0 1.4-.3.3-.7.4-1.1.3l-2.4 2.4c.1.4 0 .8-.3 1.1-.5.5-1.2.5-1.7 0-.5-.5-.5-1.2 0-1.7.3-.3.7-.4 1.1-.3l2.3-2.3v-5L2.3 10.5c-.4.4-.4 1 0 1.4l8.2 8.2c.4.4 1 .4 1.4 0l9.8-9.8c.4-.4.4-1 0-1.4z"/>
      </svg>
    );
  }

  if (normName.includes('vs code') || normName.includes('vscode')) {
    return (
      <svg className="w-4 h-4 text-blue-400 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 3.5L17.2.3c-.4-.2-.9 0-1.1.4L11.5 8 4.3 2.1c-.4-.3-1-.2-1.2.2L.2 6.2c-.3.4-.2 1 .2 1.3l5.8 4.5-5.8 4.5c-.4.3-.5.9-.2 1.3l2.9 3.9c.2.4.8.5 1.2.2l7.2-5.9 4.6 7.3c.2.4.7.6 1.1.4l6.3-3.2c.4-.2.7-.6.7-1.1V4.6c0-.5-.3-.9-.7-1.1z"/>
      </svg>
    );
  }

  if (normName.includes('intellij')) {
    return (
      <svg className="w-4 h-4 text-pink-500 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0h24v24H0z"/>
      </svg>
    );
  }

  if (normName.includes('office') || normName.includes('excel')) {
    return (
      <svg className="w-4 h-4 text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13z"/>
      </svg>
    );
  }

  // Specific Sales & Architecture Icons
  if (normName.includes('sales')) return <TrendingUp className="w-4 h-4 text-amber-400 shrink-0" />;
  if (normName.includes('demo')) return <Presentation className="w-4 h-4 text-cyan-400 shrink-0" />;
  if (normName.includes('crm') || normName.includes('client')) return <Users className="w-4 h-4 text-indigo-400 shrink-0" />;
  if (normName.includes('lead')) return <Target className="w-4 h-4 text-red-400 shrink-0" />;
  if (normName.includes('negotiation')) return <Handshake className="w-4 h-4 text-emerald-400 shrink-0" />;
  if (normName.includes('pitch')) return <Megaphone className="w-4 h-4 text-yellow-400 shrink-0" />;
  if (normName.includes('consultative')) return <MessageSquare className="w-4 h-4 text-amber-400 shrink-0" />;
  if (normName.includes('design') || normName.includes('ui/ux')) return <Layout className="w-4 h-4 text-purple-400 shrink-0" />;
  if (normName.includes('agile')) return <Users className="w-4 h-4 text-cyan-400 shrink-0" />;
  if (normName.includes('problem')) return <Brain className="w-4 h-4 text-pink-400 shrink-0" />;
  if (normName.includes('iam') || normName.includes('identity')) return <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />;
  if (normName.includes('rest')) return <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />;

  return <Layers className="w-4 h-4 text-cyan-400 shrink-0" />;
};

export default function SkillsSection() {
  const getCategoryHeaderIcon = (iconName) => {
    switch (iconName) {
      case 'briefcase': return <Briefcase className="w-5 h-5 text-amber-400" />;
      case 'code': return <Code className="w-5 h-5 text-cyan-400" />;
      case 'wrench': return <Wrench className="w-5 h-5 text-indigo-400" />;
      case 'cpu': return <Cpu className="w-5 h-5 text-purple-400" />;
      default: return <Code className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#07080c] text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
            // TECHNICAL & PROFESSIONAL COMPETENCIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            CORE COMPETENCIES & SKILLS
          </h2>
          <p className="text-white/60 text-sm mt-3">
            Categorized technical, sales, and design competencies paired with technology brand icons.
          </p>
        </div>

        {/* Categories Grid - Perfect Equal Heights & Balanced Alignments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {skillsCategories.map((catGroup, idx) => (
            <div
              key={idx}
              className="bg-[#0e1222]/90 border border-white/10 hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 backdrop-blur-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/10">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    {getCategoryHeaderIcon(catGroup.icon)}
                  </div>
                  <h3 className="font-bold text-base text-white">
                    {catGroup.title}
                  </h3>
                </div>

                {/* Perfect Flex Wrap Badge Layout with Logos */}
                <div className="flex flex-wrap gap-2.5">
                  {catGroup.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/50 text-xs font-mono text-cyan-100 transition-all shadow-sm group cursor-default"
                    >
                      <SkillLogo name={skill} />
                      <span className="group-hover:text-white transition-colors">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
