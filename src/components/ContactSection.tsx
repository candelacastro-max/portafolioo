import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';
import { ContactMessage } from '../types';

interface ContactSectionProps {
  onMessageSubmit: (message: Omit<ContactMessage, 'id' | 'date'>) => void;
}

export default function ContactSection({ onMessageSubmit }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Por favor, rellena todos los campos.');
      return;
    }

    onMessageSubmit({ name, email, message });
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-24 bg-black/40 rounded-xl p-8 md:p-16 border border-white/10 relative overflow-hidden my-12"
    >
      {/* Absolute top right background blur light */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-2xl mx-auto flex flex-col gap-8 relative z-10">
        <div className="text-center flex flex-col gap-4">
          <h2 className="font-display text-2xl md:text-3xl text-white font-light tracking-wide uppercase">
            Iniciemos un Proyecto
          </h2>
          <p className="font-sans text-xs md:text-sm text-white/60 max-w-xl mx-auto leading-relaxed font-light tracking-wide">
            ¿Tienes una idea innovadora o necesitas fortalecer tu equipo técnico? Estoy disponible para nuevos desafíos profesionales.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center p-8 bg-white/5 border border-white/10 rounded-xl text-center gap-4 my-6"
            >
              <CheckCircle className="h-12 w-12 text-white animate-bounce" />
              <div>
                <h3 className="font-display text-lg font-light text-white mb-1 uppercase tracking-wider">¡Mensaje Enviado!</h3>
                <p className="font-sans text-xs text-white/60">
                  Gracias por tu contacto. Candela te responderá lo antes posible en tu correo electrónico.
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="contact-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 mt-4"
            >
              {error && (
                <div className="bg-red-950/20 border border-red-500/20 p-4 rounded-lg text-red-400 text-xs font-sans">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2 group">
                  <label
                    className="font-mono text-[9px] text-white/50 group-focus-within:text-white transition-colors uppercase tracking-[0.2em] font-light"
                    htmlFor="nombre"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="nombre"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3.5 font-sans text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all shadow-sm placeholder:text-white/20"
                    placeholder="Tu nombre"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2 group">
                  <label
                    className="font-mono text-[9px] text-white/50 group-focus-within:text-white transition-colors uppercase tracking-[0.2em] font-light"
                    htmlFor="email"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3.5 font-sans text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all shadow-sm placeholder:text-white/20"
                    placeholder="tu@email.com"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 group">
                <label
                  className="font-mono text-[9px] text-white/50 group-focus-within:text-white transition-colors uppercase tracking-[0.2em] font-light"
                  htmlFor="mensaje"
                >
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3.5 font-sans text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all shadow-sm resize-none placeholder:text-white/20"
                  placeholder="Cuéntame sobre tu proyecto..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-white text-black font-display text-[10px] uppercase tracking-[0.2em] font-semibold px-8 py-3.5 rounded-full hover:bg-white/90 hover:text-black transition-all duration-300 self-start mt-2 w-full md:w-auto flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Enviar Mensaje</span>
                <Send className="h-3.5 w-3.5 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
