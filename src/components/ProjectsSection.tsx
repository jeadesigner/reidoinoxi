import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, MapPin, Calendar, Maximize2, X, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/content';
import { ProjectItem } from '../types';

interface ProjectsSectionProps {
  onOpenBudget: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenBudget }) => {
  const [filter, setFilter] = useState<string>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = ['Todos', 'Residencial', 'Corporativo', 'Condomínios'];

  const filteredProjects = filter === 'Todos'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projetos" className="py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-amber-100/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[#B8860B] font-bold text-xs tracking-[0.25em] uppercase mb-3">
              <Camera className="w-4 h-4" />
              <span>Portfólio de Obras</span>
            </div>

            <h2 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B2A59] leading-tight">
              Projetos Realizados com Excelência
            </h2>
          </div>

          {/* Filter Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                  filter === cat
                    ? 'gold-button-gradient text-[#0B2A59] shadow-md scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div id="galeria" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md group hover:border-amber-400 hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                {/* Image Showcase */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200 text-[10px] font-bold text-[#0B2A59] uppercase tracking-wider shadow">
                    {project.category}
                  </div>

                  {/* Expand Image Button */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-900/60 hover:bg-[#F4B400] text-white hover:text-[#0B2A59] backdrop-blur-md transition-colors shadow-lg"
                    title="Ampliar Foto"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  {/* Location Info Overlay */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-1 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-[#F4B400]" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1 text-slate-300">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6">
                  <h3 className="font-serif-title text-xl font-bold text-[#0B2A59] mb-2 group-hover:text-[#B8860B] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-600 mb-4 font-medium line-clamp-2">
                    {project.subtitle}
                  </p>

                  {/* Materials Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.materials.map((mat, mIdx) => (
                      <span key={mIdx} className="text-[10px] bg-slate-100 border border-slate-200 text-slate-700 px-2.5 py-0.5 rounded-md font-semibold">
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0B2A59] uppercase tracking-wider border border-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <span>Ver Detalhes do Projeto</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Detail Lightbox Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-3xl w-full rounded-2xl overflow-hidden border border-slate-200 my-auto relative animate-in fade-in zoom-in duration-200 shadow-2xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-900/70 hover:bg-[#F4B400] text-white hover:text-[#0B2A59] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-72 sm:h-96">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-[#B8860B] uppercase tracking-wider">
                <span>{selectedProject.category}</span>
                <span>•</span>
                <span>{selectedProject.location}</span>
              </div>

              <h3 className="font-serif-title text-2xl sm:text-3xl font-bold text-[#0B2A59] mb-3">
                {selectedProject.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {selectedProject.architect && (
                <p className="text-xs text-slate-800 font-bold mb-4">
                  Arquitetura / Engenharia: <span className="text-[#0B2A59] font-normal">{selectedProject.architect}</span>
                </p>
              )}

              <div className="mb-6">
                <h4 className="text-xs font-bold text-[#0B2A59] uppercase tracking-wider mb-2">Especificações do Aço e Vidro:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.materials.map((m, i) => (
                    <span key={i} className="text-xs bg-slate-100 border border-slate-300 text-slate-800 font-semibold px-3 py-1 rounded-lg">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold uppercase hover:bg-slate-200 transition-colors"
                >
                  Fechar
                </button>
                <button
                  onClick={() => {
                    setSelectedProject(null);
                    onOpenBudget();
                  }}
                  className="px-6 py-2.5 rounded-xl gold-button-gradient text-[#0B2A59] text-xs font-extrabold uppercase tracking-wider"
                >
                  Solicitar Projeto Similar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
