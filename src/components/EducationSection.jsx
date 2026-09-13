import React from 'react';
import { educationData } from '../data/portfolioData';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

export default function EducationSection() {
  return (
    <section id="education" className="py-24 bg-[#0a0d18] text-white relative">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
            // ACADEMIC BACKGROUND
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            EDUCATION
          </h2>
          <p className="text-white/60 text-sm mt-3">
            Academic qualifications and educational achievements.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="bg-[#0e1222] border border-white/10 hover:border-cyan-500/40 rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,240,255,0.1)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-cyan-300 font-mono text-xs font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">
                  {edu.institution}
                </h3>
                <p className="text-sm font-semibold text-cyan-300 mb-3">
                  {edu.degree}
                </p>

                <div className="flex items-center gap-2 text-xs font-mono text-white/60 mb-4">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{edu.location}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono text-xs font-bold text-amber-300">
                  {edu.score}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
