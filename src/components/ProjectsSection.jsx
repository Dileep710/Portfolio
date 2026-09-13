import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import { ExternalLink, Layers, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { sounds } from './AudioEffects';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openProjectModal = (proj) => {
    sounds.playClick();
    setSelectedProject(proj);
  };

  return (
    <section id="projects" className="py-24 bg-[#0a0d18] text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
            // FEATURED WORKS & ARCHITECTURES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            ENGINEERED PROJECTS
          </h2>
          <p className="text-white/60 text-sm mt-2 max-w-xl">
            Real-world web applications and platforms built with HTML, CSS, JavaScript, Node.js, and APIs.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              onClick={() => openProjectModal(project)}
              className="group relative bg-[#0e1222] border border-white/10 hover:border-cyan-500/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(0,229,255,0.15)] flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Category & Status */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs">
                      {project.category}
                    </span>
                    {project.statusBadge && (
                      <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono text-[11px] font-bold animate-pulse">
                        ⚡ {project.statusBadge}
                      </span>
                    )}
                  </div>
                  <span className="text-white/40 group-hover:text-cyan-400 transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm mt-3 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Metrics */}
                <div className="mt-4 p-2.5 rounded-lg bg-white/[0.03] border border-white/5 font-mono text-xs text-cyan-300/90 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  {project.metrics}
                </div>
              </div>

              {/* Tech Tags */}
              <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded bg-white/5 text-white/50 text-[11px] font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0f1424] border border-cyan-500/40 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative text-white shadow-2xl animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="px-3 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-xs">
              {selectedProject.category}
            </span>

            <h3 className="text-2xl font-bold text-white mt-3">
              {selectedProject.title}
            </h3>

            <p className="text-white/70 text-sm mt-3 leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="my-6 space-y-2">
              <h4 className="font-mono text-xs text-cyan-400 uppercase tracking-wider">
                ARCHITECTURE & KEY HIGHLIGHTS:
              </h4>
              {selectedProject.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="px-3 py-1 bg-white/5 rounded text-xs font-mono text-cyan-200">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {selectedProject.liveDemo && selectedProject.liveDemo !== '#' && (
                  <a
                    href={selectedProject.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-mono shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                  >
                    <ExternalLink className="w-4 h-4 text-black" />
                    Live Demo
                  </a>
                )}
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono"
                >
                  <GithubIcon className="w-4 h-4" />
                  Source Code
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
