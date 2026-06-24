import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="inicio"
      className="min-h-[85vh] flex flex-col lg:flex-row items-center justify-between gap-12 relative pt-8 md:pt-16 pb-20"
    >
      {/* Background Ambient Gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-background to-background pointer-events-none"></div>

      {/* Lateral coordinates for wide screens (Nordic Theme Signature) */}
      <div className="hidden xl:flex absolute -left-20 top-1/2 -translate-y-1/2 flex-col items-center gap-12 pointer-events-none">
        <span className="rotate-180 [writing-mode:vertical-rl] text-[9px] tracking-[0.4em] uppercase opacity-40 font-mono">Latitude 43.7314° N</span>
        <div className="h-16 w-[1px] bg-white/25"></div>
        <span className="rotate-180 [writing-mode:vertical-rl] text-[9px] tracking-[0.4em] uppercase opacity-40 font-mono">EXPEDITION 2026</span>
      </div>

      {/* Hero content */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex-1 flex flex-col gap-6 w-full z-10"
      >
        <span className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] flex items-center gap-2">
          <span className="w-8 h-[1px] bg-white/30 block"></span> Volumen 04 / Ingeniería de Sistemas
        </span>

        <h1 className="font-display text-4xl md:text-6xl font-light text-on-background leading-none tracking-[-0.04em]">
          Arquitectura digital con <span className="text-white border-b border-white/20 pb-1">precisión moderna</span>.
        </h1>

        <p className="font-sans text-sm md:text-base text-on-surface-variant max-w-2xl leading-relaxed mt-2 tracking-wide font-light">
          Especializada en crear síntesis digitales y entornos de alto rendimiento. Fusionando diseño minimalista con bases de control robustas para productos web de siguiente generación.
        </p>

        <div className="flex flex-wrap gap-4 mt-6">
          <a
            href="#proyectos"
            onClick={(e) => handleScroll(e, '#proyectos')}
            className="bg-white text-black font-display text-[10px] uppercase tracking-[0.2em] font-semibold px-8 py-3.5 rounded-full hover:bg-white/90 hover:text-black transition-all duration-300 shadow-md text-center w-full sm:w-auto"
          >
            Ver Proyectos
          </a>
          <a
            href="#contacto"
            onClick={(e) => handleScroll(e, '#contacto')}
            className="bg-transparent border border-white/20 text-white font-display text-[10px] uppercase tracking-[0.2em] font-semibold px-8 py-3.5 rounded-full hover:bg-white hover:text-black transition-all duration-300 text-center w-full sm:w-auto"
          >
            Contacto
          </a>
        </div>
      </motion.div>

      {/* Hero Illustration with minimal framing */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        className="flex-1 w-full flex justify-center lg:justify-end z-10"
      >
        <div className="w-full max-w-md aspect-square rounded-2xl overflow-hidden relative border border-white/10 ambient-glow hover:border-white/30 transition-colors duration-500">
          <img
            className="w-full h-full object-cover grayscale opacity-70 hover:opacity-90 hover:grayscale-0 transition-all duration-700"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAomTCxPnVSvIGOHCOn1BluUdkN1b2IfsOVOPTxLdpFD02CfFrGHanuIjfc0Z4wr6zCkYNI_XXq29V9oFiDLdMxOxqhHSlTq5F7twrSr_E5ZhQ75y4fNOdj1-FFX-woZMzSEkexhc6-e2kLVfbmPMP-PGkNSTFzl6E_igzDYM480jTwjzAErXQevBenSqWxBVM1B603LLjPq_BLHsaJ6zvhLH7GdGwKt29tB_U7nYxGOKpmUDAULHF73zMdvngr4W-_sc8pn0UPZJg"
            alt="Abstract digital high-tech representation of code architecture"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        </div>
      </motion.div>
    </section>
  );
}
