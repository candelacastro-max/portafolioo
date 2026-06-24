import { Code2 } from 'lucide-react';
import { motion } from 'motion/react';
import { TECHNICAL_LANGUAGES, SKILL_LEVELS } from '../data';

export default function SkillsSection() {
  return (
    <section id="habilidades" className="scroll-mt-24 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-1"
      >
        <h2 className="font-display text-xl md:text-2xl font-light tracking-[0.15em] text-white flex items-center gap-3 mb-12 uppercase">
          <Code2 className="text-white/80 h-5 w-5 md:h-6 md:w-6" />
          Arsenal Técnico
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Column: Languages and Tools */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6"
        >
          <h3 className="font-display text-sm uppercase tracking-[0.15em] text-white font-light mb-2">
            Lenguajes y Herramientas
          </h3>
          <div className="flex flex-wrap gap-3">
            {TECHNICAL_LANGUAGES.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] uppercase tracking-[0.15em] text-white/80 hover:border-white hover:text-black hover:bg-white transition-all duration-300 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Skill Levels Progress Bars */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-8"
        >
          <h3 className="font-display text-sm uppercase tracking-[0.15em] text-white font-light mb-2">
            Niveles de Competencia
          </h3>
          <div className="flex flex-col gap-6">
            {SKILL_LEVELS.map((skill) => (
              <div key={skill.name} className="flex flex-col gap-2.5">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-xs uppercase tracking-widest text-white/80 font-light">
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs tracking-wider text-white">
                    {skill.percentage}%
                  </span>
                </div>
                
                {/* Progress bar wrapper */}
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full bg-white rounded-full relative"
                  >
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
