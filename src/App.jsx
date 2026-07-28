import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Layers3,
  Link2,
  Mail,
  MapPin,
  TimerReset,
} from 'lucide-react';
import './App.css';
import cvPdf from '../assets/CV.pdf';

function App() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [activeGameUrl, setActiveGameUrl] = useState('');

  const proyectos = [
    {
      titulo: "FlutterMediCitas",
      descripcion: "Desarrollo de una aplicación multiplataforma para la gestión de citas médicas en sistemas distribuidos.",
      tags: ["Flutter", "Dart", "Mobile"],
      category: 'Mobile',
      scope: 'Aplicación móvil'
    },
    {
      titulo: "Gestión de Incidentes de Laboratorios FISEI",
      descripcion: "Diseño de mockups de interfaz y estructuración para un sistema académico de manejo de incidentes.",
      tags: ["UI/UX", "Arquitectura", "Web"],
      category: 'Web',
      scope: 'Diseño de experiencia'
    },
    {
      titulo: "Arquitectura de Alta Disponibilidad",
      descripcion: "Configuración e implementación técnica de servidores utilizando Keepalived, Nginx, WordPress y Joomla.",
      tags: ["Nginx", "Keepalived", "DevOps"],
      category: 'Backend',
      scope: 'Infraestructura'
    },
    {
      titulo: "Refactorización de Motor de Videojuegos",
      descripcion: "Planificación y ejecución de migración de arquitectura de código de GDScript a C# en el motor Godot.",
      tags: ["Godot", "C#", "Arquitectura"],
      category: 'Backend',
      scope: 'Refactor técnico',
      url: 'https://jakeblade-dev.github.io/'
    },
    {
      titulo: "Sistema de Seguimiento de Tesis",
      descripcion: "Aplicación web full-stack utilizando React en el frontend y Supabase como backend-as-a-service.",
      tags: ["React", "Supabase", "Full-stack"],
      category: 'Web',
      scope: 'Producto web'
    }
  ];

  const categories = ['Todos', 'Web', 'Mobile', 'Backend'];

  const filteredProjects = activeCategory === 'Todos'
    ? proyectos
    : proyectos.filter((project) => project.category === activeCategory);

  const highlights = [
    { value: '7+', label: 'semestres cursados', icon: GraduationCap },
    { value: '5', label: 'proyectos clave', icon: Briefcase },
    { value: '17', label: 'tecnologías dominadas', icon: Code2 },
  ];

  const stack = [
    'React', 'Flutter', 'Java', 'Python', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL',
    'Docker', 'Git', 'Flask', 'C#', 'Godot', 'Tailwind CSS', 'Nginx', 'Keepalived'
  ];

  useEffect(() => {
    document.body.style.overflow = activeGameUrl ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [activeGameUrl]);

  return (
    <div className="portfolio-shell text-slate-100">
      <header className="hero relative overflow-hidden">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="hero-grid" />

        <div className="hero-content relative mx-auto max-w-6xl px-6 py-8 lg:py-10">
          <nav className="nav-panel">
            <div>
              <p className="nav-kicker">Portafolio / Ingeniería de software</p>
              
            </div>
            <div className="nav-links">
              <a href="mailto:jhoonas13@gmail.com"><Mail size={16} /> Contacto</a>
              <a href="https://github.com/JakeBlade-Dev" target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub</a>
              <a href="#proyectos"><ArrowUpRight size={16} /> Proyectos</a>
            </div>
          </nav>

          <div className="grid items-center gap-10 py-10 lg:py-16">
            <section className="hero-copy">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm animate-fade-in-up">
                <TimerReset size={16} className="text-blue-600" /> Disponible para proyectos y prácticas profesionales
              </div>

              <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl animate-fade-in-up delay-1">
                Jonathan Josué López Ocaña
              </h1>

              <p className="hero-subtitle mt-5 max-w-2xl text-lg leading-8 animate-fade-in-up delay-2">
                Desarrollador de software junior con experiencia en web, mobile y backend. Construyo soluciones claras, útiles y bien estructuradas.
              </p>

              <div className="mt-8 flex flex-wrap gap-4 animate-fade-in-up delay-3">
                <a className="btn-primary" href="mailto:jhoonas13@gmail.com">
                  <Mail size={18} /> Escribirme
                </a>
                <a className="btn-secondary" href="https://www.linkedin.com/in/jonathan-lopez-0793a1425/" target="_blank" rel="noreferrer">
                  <Link2 size={18} /> Ver perfil
                </a>
                <a className="btn-ghost" href="#stack">
                  <Code2 size={18} /> Ver stack
                </a>
              </div>

              <div className="stats-grid mt-10 animate-fade-in-up delay-4">
                {highlights.map(({ value, label, icon: Icon }) => (
                  <article key={label} className="stat-card">
                    <Icon size={18} className="stat-icon" />
                    <strong>{value}</strong>
                    <span>{label}</span>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-16 lg:pb-24">
        <section id="stack" className="content-section animate-fade-in-up delay-2 reveal-left">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Tecnologías</p>
              <h3>Stack que utilizo para construir y entregar.</h3>
            </div>
            <p className="section-copy">
              Mezcla de frontend moderno, servicios backend, bases de datos y herramientas de despliegue.
            </p>
          </div>

          <div className="marquee">
            <div className="marquee-track">
              {[...stack, ...stack].map((tech, index) => (
                <span key={`${tech}-${index}`} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="proyectos" className="content-section animate-fade-in-up delay-3 reveal-right">
          <div className="section-heading items-end">
            <div>
              <p className="section-kicker">Proyectos destacados</p>
              <h3>Filtra por tipo y revisa el trabajo más representativo.</h3>
            </div>
            <div className="filter-bar" role="tablist" aria-label="Filtros de proyectos">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={category === activeCategory ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {filteredProjects.map((proy, index) => (
              <article key={proy.titulo} className={`project-card ${index % 2 === 0 ? 'card-left' : 'card-right'}`}>
                <div className="project-accent" />
                <div className="project-top">
                  <span className="project-category">{proy.scope}</span>
                  <ExternalLink size={18} />
                </div>
                <h4>{proy.titulo}</h4>
                <p>{proy.descripcion}</p>
                <div className="project-tags">
                  {proy.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {proy.url ? (
                  <div className="project-actions">
                    <button
                      type="button"
                      className="project-link"
                      onClick={() => setActiveGameUrl(proy.url)}
                    >
                      Jugar en ventana <ExternalLink size={15} />
                    </button>
                    <a className="project-link project-link-secondary" href={proy.url} target="_blank" rel="noreferrer">
                      Abrir en pestaña <ExternalLink size={15} />
                    </a>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="split-grid animate-fade-in-up delay-4">
          <article className="content-section timeline-card reveal-left">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Experiencia</p>
                <h3>Trayectoria operativa y técnica.</h3>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker" />
              <h4>Retailogic</h4>
              <p className="timeline-meta">Visitador y Facilitador de Campañas · Abril 2021 - Julio 2026</p>
              <p>
                Supervisión de campañas, levantamiento de reportes operativos, gestión de incidencias logísticas y enlace entre personal de campo y empresa matriz.
              </p>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker" />
              <h4>Enfoque de trabajo</h4>
              <p className="timeline-meta">Producto, claridad y mantenimiento</p>
              <p>
                Construcción de soluciones ordenadas, con especial atención a la legibilidad del código, la experiencia de usuario y el valor práctico.
              </p>
            </div>
          </article>

          <article className="content-section timeline-card reveal-right">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Educación</p>
                <h3>Base académica y aprendizaje continuo.</h3>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker" />
              <h4>Ingeniería en Sistemas Computacionales</h4>
              <p className="timeline-meta">Universidad Técnica de Ambato · 7mo semestre</p>
              <p>
                Formación orientada a desarrollo de software, arquitectura, bases de datos y resolución de problemas técnicos.
              </p>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker" />
              <h4>Competencias principales</h4>
              <p className="timeline-meta">UI, lógica, integración y despliegue</p>
              <p>
                React, Flutter, Python, Java, C#, Supabase, PostgreSQL, Docker y Git, con capacidad de adaptación a nuevos entornos.
              </p>
            </div>
          </article>
        </section>

        <section className="content-section animate-fade-in-up delay-4 reveal-left">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Valor agregado</p>
              <h3>Lo que puedes esperar de mi trabajo.</h3>
            </div>
          </div>

          <div className="value-grid">
            {[
              {
                title: 'Orden técnico',
                description: 'Estructura clara, componentes reutilizables y foco en mantenibilidad.',
                icon: Layers3,
              },
              {
                title: 'Entrega funcional',
                description: 'Priorizo soluciones que funcionan bien y se entienden rápido.',
                icon: BadgeCheck,
              },
              {
                title: 'Conexión de sistemas',
                description: 'Experiencia moviendo datos entre frontend, backend y bases de datos.',
                icon: Database,
              },
            ].map(({ title, description, icon: Icon }) => (
              <article key={title} className="value-card">
                <Icon size={20} className="text-cyan-300" />
                <h4>{title}</h4>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="cv" className="content-section animate-fade-in-up delay-4 reveal-right cv-section">
          <div className="section-heading items-end">
            <div>
              <p className="section-kicker">Currículum</p>
              <h3>Descarga mi CV en PDF.</h3>
            </div>
            <p className="section-copy">
              Revisar, compartir o imprimir.
            </p>
          </div>

          <div className="cv-card">
            <div>
              <p className="cv-label">Archivo listo para descarga</p>
              <h4>CV - Jonathan Josué López Ocaña</h4>
            </div>
            <a className="btn-primary cv-download" href={cvPdf} target="_blank" rel="noreferrer">
              <ExternalLink size={18} /> Abrir CV
            </a>
          </div>
        </section>
      </main>

      {activeGameUrl ? (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onClick={() => setActiveGameUrl('')}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Juego embebido"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal-header">
              <div>
                <p className="section-kicker">Juego</p>
                <h3>Refactorización de Motor de Videojuegos</h3>
              </div>
              <button type="button" className="project-modal-close" onClick={() => setActiveGameUrl('')}>
                Cerrar
              </button>
            </div>
            <div className="project-modal-frame">
              <iframe
                title="Juego refactorizado"
                src={activeGameUrl}
                loading="lazy"
                allow="fullscreen"
                allowFullScreen
              />
            </div>
            <p className="project-modal-note">
              Si el juego no se muestra aquí, probablemente el sitio externo bloquea ser embebido en una ventana interna.
            </p>
          </div>
        </div>
      ) : null}

      <footer className="footer">
        
      </footer>
    </div>
  );
}

export default App;