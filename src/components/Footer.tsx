export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="w-full py-16 bg-black border-t border-white/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-white/80">
        
        {/* Column 1: Context details */}
        <div className="flex flex-col gap-6">
          <div>
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 block mb-1">Localización</span>
            <p className="text-xs tracking-wider uppercase font-light">Mendoza, Argentina</p>
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 block mb-1">Ejecución</span>
            <p className="text-xs tracking-wider uppercase font-light">Versión 04 / {currentYear}</p>
          </div>
        </div>

        {/* Column 2: System Spec details */}
        <div className="flex flex-col gap-6">
          <div>
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 block mb-1">Plataforma</span>
            <p className="text-xs tracking-wider uppercase font-light">React & TypeScript Engine</p>
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 block mb-1">Enlaces</span>
            <div className="flex gap-4 mt-1">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[9px] text-white/60 hover:text-white uppercase tracking-wider"
              >
                LinkedIn
              </a>
              <span className="text-white/20">|</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[9px] text-white/60 hover:text-white uppercase tracking-wider"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Column 3: Nordic Page / Selected Works Counter */}
        <div className="flex flex-col justify-end items-start md:items-end">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-light italic tracking-tighter text-white">04</span>
            <span className="text-xs text-white/30">/ 12</span>
          </div>
          <p className="text-[9px] uppercase tracking-[0.4em] mt-2 text-white/40">Sistemas Seleccionados</p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 font-mono text-[9px] text-white/20 text-center md:text-left mt-12 tracking-widest uppercase">
        © {currentYear} Candela Castro. Sintaxis Lumínica. Todos los derechos reservados.
      </div>
    </footer>
  );
}
