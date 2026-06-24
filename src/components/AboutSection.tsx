import { User } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutSection() {
  return (
    <section id="sobre-mi" className="scroll-mt-24 py-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* Left: Image Portrait with ambient light and custom styling */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7 }}
        className="order-2 lg:order-1 relative"
      >
        <div className="w-full aspect-square rounded-2xl overflow-hidden bg-black/40 border border-white/10 relative z-10 ambient-glow hover:border-white/30 transition-colors duration-500 group">
          <img
            className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-90 transition-all duration-700"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQXd1EQ8TMP5U7UfxLKusx2huHS_JvwNT0Ta9svrBioBHZiaArN6XSDJUJhWkEf71_flobJQYPZi8hj93NVBM8fKMv8-dtYYbrkIMtUXFI4v9e17As8j6uwSSRw7LVrSZDLKxafKA8UbcyTPirPoeWGUX_sxs9y2LZPeJZJMW4HKMCPGquonewYcE9M2A1ZCxPPvJVduDVlDECUO2IT3ZIK02hm2soKkxV_3PqVkUli9ygWbF8R2MDchJ_MOclNxZYdeMPedaACZ8"
            alt="Portrait of Candela Castro workspace silhouette"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        {/* Glow behind image */}
        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-white/5 rounded-full blur-3xl -z-10"></div>
      </motion.div>

      {/* Right: Text Information & Metrics */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7 }}
        className="order-1 lg:order-2 flex flex-col gap-6"
      >
        <h2 className="font-display text-xl md:text-2xl font-light tracking-[0.15em] text-white flex items-center gap-3 uppercase">
          <User className="text-white/80 h-5 w-5 md:h-6 md:w-6" />
          Sobre Mí
        </h2>

        <p className="font-sans text-xs md:text-sm text-white/70 leading-relaxed font-light tracking-wide">
          Soy una apasionada constructora de soluciones digitales. Mi enfoque se basa en la intersección entre la ingeniería de software rigurosa y la experiencia de usuario intuitiva. Creo firmemente que el buen código no solo debe funcionar de manera impecable, sino que debe ser una base elegante y mantenible para el futuro.
        </p>

        <p className="font-sans text-xs md:text-sm text-white/70 leading-relaxed font-light tracking-wide">
          Cuando no estoy optimizando algoritmos o refinando interfaces, me dedico a explorar las últimas tendencias en inteligencia artificial aplicada al desarrollo y a contribuir en proyectos open-source. Mi objetivo profesional siempre es construir tecnología que simplifique lo complejo y aporte un valor genuino.
        </p>

        {/* Metrics Grid */}
        <div className="flex items-center gap-4 mt-4">
          <div className="flex flex-col">
            <span className="font-display text-3xl md:text-4xl text-white font-light italic tracking-tight">5+</span>
            <span className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase mt-1">Años de Exp.</span>
          </div>
          
          <div className="w-px h-10 bg-white/10 mx-6"></div>
          
          <div className="flex flex-col">
            <span className="font-display text-3xl md:text-4xl text-white font-light italic tracking-tight">40+</span>
            <span className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase mt-1">Proyectos</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
