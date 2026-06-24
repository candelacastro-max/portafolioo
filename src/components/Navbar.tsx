import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  onAdminClick: () => void;
  activeSection: string;
}

export default function Navbar({ onAdminClick, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inicio', href: '#inicio', id: 'inicio' },
    { label: 'Experiencia', href: '#experiencia', id: 'experiencia' },
    { label: 'Habilidades', href: '#habilidades', id: 'habilidades' },
    { label: 'Proyectos', href: '#proyectos', id: 'proyectos' },
    { label: 'Sobre Mí', href: '#sobre-mi', id: 'sobre-mi' },
    { label: 'Contacto', href: '#contacto', id: 'contacto' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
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
    <nav
      id="main-navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/90 backdrop-blur-md border-b border-outline-variant/30'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto px-4 md:px-12 h-20">
        {/* Logo */}
        <a
          href="#inicio"
          onClick={(e) => handleNavClick(e, '#inicio')}
          className="font-display text-xs md:text-sm font-light text-white tracking-[0.25em] uppercase"
        >
          Candela Castro
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`font-display text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                activeSection === item.id
                  ? 'text-white font-semibold border-b border-white pb-1'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Admin CTA Button */}
        <button
          id="admin-btn"
          onClick={onAdminClick}
          className="font-display text-[9px] uppercase tracking-[0.2em] text-white hidden md:flex items-center justify-center border border-white/20 px-5 py-2 rounded-full hover:bg-white hover:text-black transition-all active:scale-95 cursor-pointer"
        >
          Admin
        </button>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2 focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#0a0a0a] border-b border-white/10 flex flex-col p-6 space-y-4 z-40 transition-all">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`font-display text-xs uppercase tracking-[0.2em] py-2 transition-colors ${
                activeSection === item.id ? 'text-white font-bold' : 'text-white/60'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              onAdminClick();
            }}
            className="w-full mt-4 flex items-center justify-center gap-2 bg-white/5 border border-white/20 text-white py-3 rounded-full font-display text-[10px] uppercase tracking-[0.2em]"
          >
            <ShieldAlert className="h-4 w-4" />
            Panel de Control
          </button>
        </div>
      )}
    </nav>
  );
}
