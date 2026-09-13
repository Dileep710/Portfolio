import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Briefcase, Building2, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-[#0a0d18] text-white relative">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
            // WORK & INTERNSHIP HISTORY
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            EXPERIENCE & INTERNSHIPS
          </h2>
          <p className="text-white/60 text-sm mt-3">
            Practical industry experience in Java full stack development, AI/ML workflows, and technical hackathons.
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div className="space-y-8">
          {experienceData.map((exp, idx) => (
            <div
              key={idx}
              className="bg-[#0e1222] border border-white/10 hover:border-cyan-500/40 rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,240,255,0.1)] relative group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Briefcase className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/60 mt-1">
                    <span className="flex items-center gap-1 text-cyan-300 font-bold">
                      <Building2 className="w-3.5 h-3.5" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-bold w-fit">
                  <Calendar className="w-3.5 h-3.5" />
                  {exp.period}
                </span>
              </div>

              <p className="text-white/80 text-sm leading-relaxed mb-4">
                {exp.description}
              </p>

              <div className="space-y-2 pt-2">
                {exp.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2 text-xs text-white/70">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
