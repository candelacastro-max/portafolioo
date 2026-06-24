import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Key, LogIn, ArrowLeft, ShieldAlert } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBackToSite: () => void;
}

export default function AdminLogin({ onLoginSuccess, onBackToSite }: AdminLoginProps) {
  const [email, setEmail] = useState('admin@candelacastro.com');
  const [password, setPassword] = useState('sintaxis_luminica');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (email.trim() === '' || password.trim() === '') {
      setError('Por favor, ingresa tus credenciales.');
      setIsLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setIsLoading(false);

    if (!error) {
      onLoginSuccess();
    } else {
      setError('Credenciales incorrectas o error en Supabase. Verifica tu usuario.');
    }
  };

  return (
    <div className="bg-background text-on-background font-sans min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Ambient Background Blur Effect */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] opacity-50"></div>
      </div>

      {/* Main Content Card Wrapper */}
      <motion.main
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-[480px] relative z-10"
      >
        {/* Back Button */}
        <button
          onClick={onBackToSite}
          className="absolute -top-12 left-0 flex items-center gap-2 text-xs font-mono text-on-surface-variant hover:text-primary transition-colors cursor-pointer group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Volver al Portfolio
        </button>

        {/* Login Card */}
        <div className="bg-surface-container/90 backdrop-blur-xl border border-outline-variant/30 rounded-2xl p-8 md:p-10 ambient-glow">
          {/* Brand Header */}
          <div className="text-center mb-10 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant/50 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(78,222,163,0.15)]">
              <ShieldAlert className="text-primary h-6 w-6" />
            </div>
            
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-primary tracking-tight mb-1">
              Candela Castro
            </h1>
            
            <p className="font-mono text-xs text-primary-fixed-dim/80 tracking-widest uppercase mb-1">
              Sintaxis Lumínica
            </p>
            
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-primary/50 to-transparent my-4"></div>
            
            <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
              Acceso restringido al portal de gestión.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-error-container/20 border border-error/20 p-4 rounded-lg text-error text-xs font-sans">
                {error}
              </div>
            )}

            {/* Email Input */}
            <div className="space-y-2 flex flex-col group">
              <label className="font-mono text-xs text-on-surface-variant block uppercase tracking-wider font-semibold" htmlFor="email">
                Identificación (Email)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline-variant group-focus-within:text-primary transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-highest border border-outline-variant rounded-xl pl-12 pr-4 py-3 text-on-surface font-sans focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 placeholder:text-outline-variant/50"
                  placeholder="admin@candelacastro.com"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2 flex flex-col group">
              <label className="font-mono text-xs text-on-surface-variant block uppercase tracking-wider font-semibold" htmlFor="password">
                Clave de Acceso
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-outline-variant group-focus-within:text-primary transition-colors">
                  <Key className="h-5 w-5" />
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-container-highest border border-outline-variant rounded-xl pl-12 pr-4 py-3 text-on-surface font-sans focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 placeholder:text-outline-variant/50 tracking-wide"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary text-on-primary font-display text-sm font-bold py-3.5 px-6 rounded-xl hover:bg-primary/90 btn-glow transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2 group relative overflow-hidden cursor-pointer"
              >
                <span className="relative z-10">
                  {isLoading ? 'Autenticando...' : 'Autenticar Sistema'}
                </span>
                {!isLoading && (
                  <LogIn className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none"></div>
              </button>
            </div>
          </form>

          {/* Footer indicator */}
          <div className="mt-8 pt-6 border-t border-outline-variant/20 flex justify-between items-center text-on-surface-variant/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="font-mono text-[10px] uppercase tracking-widest">Sistema Operativo</span>
            </div>
            <span className="font-mono text-[10px] tracking-widest">v2.4.1</span>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
