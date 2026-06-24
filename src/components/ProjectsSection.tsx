import { LayoutDashboard, ArrowRight, ExternalLink, Code } from 'lucide-react';
import { motion } from 'motion/react';
import { Project } from '../types';

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="proyectos" className="scroll-mt-24 py-16">
      <div className="flex justify-between items-end mb-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-xl md:text-2xl font-light tracking-[0.15em] text-white flex items-center gap-3 uppercase">
            <LayoutDashboard className="text-white/80 h-5 w-5 md:h-6 md:w-6" />
            Proyectos Destacados
          </h2>
        </motion.div>
        
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.2em] font-light text-white/70 hover:text-white transition-colors duration-300 group cursor-pointer"
        >
          Repositorio GitHub{' '}
          <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group bg-black/40 rounded-xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300 ambient-glow-hover flex flex-col h-full"
          >
            {/* Card Image */}
            <div className="relative h-48 w-full overflow-hidden bg-black border-b border-white/10">
              <img
                className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-90 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700"
                src={project.imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback if image fails to load
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </div>

            {/* Card Content */}
            <div className="p-6 flex flex-col flex-grow">
              <span className="font-mono text-[9px] tracking-[0.25em] text-white/40 mb-1.5 uppercase">{project.date}</span>
              <h3 className="font-display text-base md:text-lg text-white font-light tracking-wide group-hover:text-white/90 transition-colors duration-300 mb-2">
                {project.title}
              </h3>
              <p className="font-sans text-xs md:text-sm text-white/60 mb-6 flex-grow leading-relaxed font-light">
                {project.description}
              </p>

              {/* Technologies list */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[9px] uppercase tracking-widest text-white/80 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-5 mt-auto pt-4 border-t border-white/10">
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[9px] uppercase tracking-widest font-semibold text-white/80 hover:text-white flex items-center gap-1.5 hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[9px] uppercase tracking-widest font-semibold text-white/40 hover:text-white/80 flex items-center gap-1.5 hover:underline"
                >
                  <Code className="h-3.5 w-3.5" /> Código
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Mobile only github action */}
      <div className="flex md:hidden justify-center mt-10">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.2em] font-light text-white/70 hover:text-white border border-white/20 py-3.5 px-6 rounded-full w-full justify-center bg-white/5 cursor-pointer"
        >
          Ver repositorio completo <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
