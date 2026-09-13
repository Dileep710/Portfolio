import React from 'react';
import { certificationsData } from '../data/portfolioData';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 bg-[#07080c] text-white relative">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
            // VERIFIED CREDENTIALS & DEGREES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            ACHIEVEMENTS & CERTIFICATIONS
          </h2>
          <p className="text-white/60 text-sm mt-3">
            Industry-recognized credentials in Generative AI, Cloud Infrastructure, RPA Automation, Cybersecurity, and Sales.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <div
              key={idx}
              className="bg-[#0e1222]/90 border border-white/10 hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,240,255,0.1)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                    <Award className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-xs text-cyan-300 font-bold px-2.5 py-1 rounded bg-white/5 border border-white/10">
                    {cert.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-cyan-400 mb-3">
                  {cert.issuer}
                </p>
                <p className="text-white/70 text-xs leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {cert.pdfLink && cert.pdfLink !== '#' && (
                <div className="mt-6 pt-4 border-t border-white/10">
                  <a
                    href={cert.pdfLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 font-mono text-xs transition-all w-full justify-center font-semibold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    View Certificate PDF
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
