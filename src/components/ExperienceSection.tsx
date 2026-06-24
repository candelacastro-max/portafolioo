import { Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { INITIAL_EXPERIENCES } from '../data';

export default function ExperienceSection() {
  return (
    <section id="experiencia" className="scroll-mt-24 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-1"
      >
        <h2 className="font-display text-xl md:text-2xl font-light tracking-[0.15em] text-white flex items-center gap-3 mb-12 uppercase">
          <Briefcase className="text-white/80 h-5 w-5 md:h-6 md:w-6" />
          Experiencia Profesional
        </h2>
      </motion.div>

      <div className="relative border-l border-white/10 ml-4 md:ml-6 flex flex-col gap-12">
        {INITIAL_EXPERIENCES.map((exp, index) => {
          const isCurrent = exp.period.toLowerCase().includes('presente');
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Bullet Node */}
              {isCurrent ? (
                <div className="absolute w-3.5 h-3.5 bg-white rounded-full -left-[7px] top-1.5 shadow-[0_0_12px_rgba(255,255,255,0.6)] animate-pulse"></div>
              ) : (
                <div className="absolute w-3.5 h-3.5 bg-black border border-white/30 rounded-full -left-[7px] top-1.5 group-hover:border-white transition-colors duration-300"></div>
              )}

              {/* Card Details */}
              <div className="flex flex-col gap-1.5">
                <span className={`font-mono text-xs md:text-sm tracking-widest uppercase ${isCurrent ? 'text-white' : 'text-white/40'}`}>
                  {exp.period}
                </span>
                
                <h3 className="font-display text-lg md:text-xl font-light tracking-wide text-white group-hover:text-white/80 transition-colors duration-300">
                  {exp.role}
                </h3>
                
                <span className="font-sans text-xs md:text-sm text-white/50 tracking-wider uppercase font-semibold">
                  {exp.company}
                </span>
                
                <p className="font-sans text-sm text-white/70 mt-2 max-w-3xl leading-relaxed font-light">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
