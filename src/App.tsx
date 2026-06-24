import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, ContactMessage } from './types';
import { INITIAL_PROJECTS } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { supabase } from './lib/supabase';

const INITIAL_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Alejandro Gómez',
    email: 'alejandro.g@fintechinnovations.com',
    message: 'Hola Candela, nos encantó tu perfil como Ingeniera Senior. Estamos buscando un perfil de tu nivel para liderar el rediseño de nuestro core financiero en React y Node. ¿Estarías disponible para conversar la próxima semana? Excelente trabajo con la Sintaxis Lumínica.',
    date: '24 Jun 2026'
  }
];

export default function App() {
  // Navigation / View state Router
  const [view, setView] = useState<'public' | 'login' | 'admin'>('public');

  // Dynamic projects state from Supabase
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);

  // Dynamic messages state (LocalStorage for now)
  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('candela_portfolio_messages');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse messages', e);
      }
    }
    return INITIAL_MESSAGES;
  });

  // Track active section for Navbar highlighters
  const [activeSection, setActiveSection] = useState('inicio');

  // Load Projects and Auth from Supabase
  useEffect(() => {
    const loadProjects = async () => {
      const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (data && data.length > 0) {
        setProjects(data);
      }
    };
    loadProjects();

    // Check Auth Session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setView('admin');
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setView(session ? 'admin' : 'public');
    });

    return () => subscription.unsubscribe();
  }, []);

  // Sync messages to LocalStorage
  useEffect(() => {
    localStorage.setItem('candela_portfolio_messages', JSON.stringify(messages));
  }, [messages]);

  // Monitor Scroll for Active Navigation anchors
  useEffect(() => {
    if (view !== 'public') return;

    const handleScroll = () => {
      const sections = ['inicio', 'experiencia', 'habilidades', 'proyectos', 'sobre-mi', 'contacto'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view]);

  // Project managers
  const handleAddProject = async (newProj: Omit<Project, 'id'>) => {
    const { data, error } = await supabase.from('projects').insert([newProj]).select();
    if (data && data[0]) {
      setProjects((prev) => [data[0], ...prev]);
    } else {
      console.error('Error adding project', error);
      throw error;
    }
  };

  const handleUpdateProject = async (updatedProj: Project) => {
    const { data, error } = await supabase.from('projects').update(updatedProj).eq('id', updatedProj.id).select();
    if (data && data[0]) {
      setProjects((prev) => prev.map((proj) => (proj.id === updatedProj.id ? data[0] : proj)));
    } else {
      console.error('Error updating project', error);
      throw error;
    }
  };

  const handleDeleteProject = async (id: string) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (!error) {
      setProjects((prev) => prev.filter((proj) => proj.id !== id));
    } else {
      console.error('Error deleting project', error);
      throw error;
    }
  };

  // Contact form submission manager
  const handleMessageSubmit = (newMsg: Omit<ContactMessage, 'id' | 'date'>) => {
    const d = new Date();
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const formattedDate = `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;

    const msg: ContactMessage = {
      ...newMsg,
      id: `msg-${Date.now()}`,
      date: formattedDate
    };
    setMessages((prev) => [msg, ...prev]);
  };

  const handleClearMessage = (id: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  // Auth controllers
  const handleLoginSuccess = () => {
    setView('admin');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setView('public');
  };

  return (
    <AnimatePresence mode="wait">
      {view === 'public' && (
        <motion.div
          key="public-view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-background text-on-background min-h-screen relative"
        >
          {/* Header/Navbar */}
          <Navbar onAdminClick={() => setView('login')} activeSection={activeSection} />

          {/* Main content viewport */}
          <main className="max-w-7xl mx-auto px-4 md:px-12 pt-28 pb-12 flex flex-col gap-y-16 md:gap-y-24 overflow-hidden">
            <Hero />
            <ExperienceSection />
            <SkillsSection />
            <ProjectsSection projects={projects} />
            <AboutSection />
            <ContactSection onMessageSubmit={handleMessageSubmit} />
          </main>

          {/* Footer banner */}
          <Footer />
        </motion.div>
      )}

      {view === 'login' && (
        <motion.div
          key="login-view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AdminLogin
            onLoginSuccess={handleLoginSuccess}
            onBackToSite={() => setView('public')}
          />
        </motion.div>
      )}

      {view === 'admin' && (
        <motion.div
          key="admin-view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AdminDashboard
            projects={projects}
            contactMessages={messages}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            onLogout={handleLogout}
            onViewSite={() => setView('public')}
            onClearMessage={handleClearMessage}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
