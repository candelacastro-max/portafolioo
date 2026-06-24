-- Crea la tabla de proyectos
CREATE TABLE IF NOT EXISTS projects (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  description text NOT NULL,
  technologies text[] NOT NULL DEFAULT '{}',
  "imageUrl" text NOT NULL,
  "projectUrl" text NOT NULL,
  date text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Configura Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Permite la lectura a todo el mundo (anónimo y autenticado)
CREATE POLICY "Permitir lectura publica" ON projects
  FOR SELECT USING (true);

-- Permite insert, update, delete solo a usuarios autenticados
CREATE POLICY "Permitir insertar a usuarios autenticados" ON projects
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Permitir actualizar a usuarios autenticados" ON projects
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Permitir eliminar a usuarios autenticados" ON projects
  FOR DELETE TO authenticated USING (true);

-- Inserta algunos datos de prueba (opcional)
INSERT INTO projects (title, description, technologies, "imageUrl", "projectUrl", date) VALUES
('Plataforma de Trading', 'Sistema avanzado de trading de criptomonedas con análisis en tiempo real y ejecución automatizada.', ARRAY['React', 'Node.js', 'WebSockets', 'PostgreSQL'], 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=1000', '#', '2025'),
('Dashboard de IA', 'Interfaz para visualización de modelos de machine learning y métricas de entrenamiento.', ARRAY['React', 'TailwindCSS', 'Python', 'FastAPI'], 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000', '#', '2024');
