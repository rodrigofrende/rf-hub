import { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Bot, BriefcaseBusiness, Code2, GitBranch, Sparkles } from "lucide-react";
import { Footer, TopBar } from "@rf/brand";
import "@rf/brand/tokens.css";
import "@rf/brand/base.css";
import "./styles.css";

const footerUniverses = [
  { label: "RF-hub", href: "https://rf-hub.vercel.app/" },
  { label: "RF-fit", href: "https://rf-fit.netlify.app/", tone: "fit" },
  { label: "RF-dev", href: "https://rf-dev.vercel.app/", tone: "dev" },
  { label: "RF-music", href: "https://rf-music.vercel.app/", tone: "music" },
  { label: "RF-games", href: "https://rf-games.vercel.app/", tone: "games" }
];

const careerChapters = [
  {
    period: "2019 · Consensus",
    role: "Aprender el oficio sin romantizar el caos.",
    companies: ["Consensus"],
    marketIcon: "code",
    personalStory:
      "Empece mirando pantallas como quien mira una puerta: sabia que habia algo atras, pero todavia no entendia bien las bisagras. Ahi aparecio la primera obsesion sana: que una interfaz no sea solo linda, que tambien ordene.",
    workFocus: "HTML, CSS, JavaScript, criterio visual, responsive y mucha prueba-error.",
    marketContext:
      "En 2019 el mercado valoraba al perfil que resolvia webs completas con oficio. Menos stack, mas disciplina visual.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive"],
    trends: ["Consensus", "Web3", "UX"],
    tone: "base"
  },
  {
    period: "2021 · Producto y experiencia",
    role: "De hacer pantallas a pensar experiencias.",
    companies: ["React", "Vite"],
    marketIcon: "ux",
    personalStory:
      "Con React me cayo una ficha: no estaba armando pedacitos visuales, estaba diseñando comportamiento. Estados, datos, feedback, rutas, errores y silencios. Todo comunica, incluso cuando algo tarda.",
    workFocus: "Componentes, estado, formularios, flujos, performance percibida y UI consistente.",
    marketContext:
      "El mercado paso de maquetar a exigir producto. El frontend empezo a pesar mas en la definicion de experiencias.",
    technologies: ["React", "Vite", "SPA", "UX"],
    trends: ["Componentes", "Feedback", "Rendimiento"],
    tone: "product"
  },
  {
    period: "2022 · Tooling y frameworks",
    role: "Cuando el ecosistema acelero y hubo que elegir mejor.",
    companies: ["Vite", "pnpm"],
    marketIcon: "tool",
    personalStory:
      "Aparecieron frameworks, bundlers, librerias, patrones, promesas y discusiones eternas. Aprendi que no todo lo nuevo merece entrar al proyecto, pero ignorar el movimiento tambien te deja afuera.",
    workFocus: "Arquitectura liviana, DX, convenciones, deploy, componentes reutilizables y mantenimiento.",
    marketContext:
      "El mercado empezo a pedir velocidad con calidad: equipos mas chicos, releases mas frecuentes y perfiles capaces de moverse entre codigo, producto y diseno.",
    technologies: ["Vite", "pnpm", "Design systems", "Deploy"],
    trends: ["Tooling", "DX", "Reusabilidad"],
    tone: "tooling"
  },
  {
    period: "2023 · Blockchain y ruido",
    role: "Mirar el boom sin comprar todo el paquete.",
    companies: ["Web3", "Wallet"],
    marketIcon: "bubble",
    personalStory:
      "Blockchain fue una etapa rara: ideas interesantes mezcladas con muchisima espuma. Me sirvio para entrenar un musculo clave: separar tecnologia real de relato inflado.",
    workFocus: "Evaluar tradeoffs, leer incentivos, entender comunidades tecnicas y no enamorarse del hype.",
    marketContext:
      "El mercado grito Web3 y wallets, pero tambien mostro que no todo boom se traduce en producto sostenible.",
    technologies: ["Web3", "Wallet UX", "Smart contracts", "Comunidades"],
    trends: ["Hype", "Comunidades", "Evaluacion"],
    tone: "signal"
  },
  {
    period: "2024 · IA como cambio de ritmo",
    role: "No reemplazar criterio: amplificarlo.",
    companies: ["AI", "Prompt"],
    marketIcon: "ai",
    personalStory:
      "Con IA el ida y vuelta cambio de velocidad. Pero tambien se volvio mas importante saber revisar, preguntar bien, recortar alcance y detectar cuando una respuesta viene prolija pero floja de criterio.",
    workFocus: "Prompting, revision tecnica, integracion, prototipado rapido, testing y decisiones con contexto.",
    marketContext:
      "El filtro laboral se movio. Ahora pesa mucho demostrar que podes trabajar con IA sin apagar la cabeza: productividad, criterio, comunicacion y ownership.",
    technologies: ["AI tooling", "React", "Testing", "Product thinking"],
    trends: ["IA", "Productividad", "Validacion"],
    tone: "ai"
  },
  {
    period: "2025 · RF como paraguas",
    role: "Unir proyectos sin que pierdan su personalidad.",
    companies: ["RF"],
    marketIcon: "spark",
    personalStory:
      "RF aparece como una forma de ordenar todo esto: software fitness, juegos, musica y desarrollo. Distintos universos, una misma busqueda: que las cosas tengan alma, funcionen y puedan crecer.",
    workFocus: "Branding, producto, frontend, storytelling, performance y sistemas livianos.",
    marketContext:
      "El mercado valora ahora el criterio propio: no ser distinto por show, sino por señales reales de calidad.",
    technologies: ["RF-fit", "RF-games", "RF-music", "RF-dev"],
    trends: ["Branding", "Producto", "Criterio"],
    tone: "rf"
  }
];

const brandLogos = {
  Consensus: { initials: "C", bg: "#0f6d8b", fg: "#ffffff" },
  React: { initials: "R", bg: "#61dafb", fg: "#121212" },
  Vite: { initials: "V", bg: "#41b883", fg: "#121412" },
  Web3: { initials: "W3", bg: "#7a4db8", fg: "#ffffff" },
  Wallet: { initials: "W", bg: "#3a7d6d", fg: "#ffffff" },
  AI: { initials: "AI", bg: "#f5c116", fg: "#121412" },
  Prompt: { initials: "P", bg: "#d37d0b", fg: "#121412" },
  RF: { initials: "RF", bg: "#c19a4f", fg: "#121412" }
};

function MarketIcon({ type }) {
  const icons = {
    code: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="11" width="32" height="26" rx="10" fill="rgba(247,240,229,0.14)" />
        <path d="M18 20l-4 4 4 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 20l4 4-4 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    ux: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="16" fill="rgba(247,240,229,0.14)" />
        <path d="M18 20h12M18 24h12M18 28h8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    tool: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="13" y="10" width="22" height="14" rx="6" fill="rgba(247,240,229,0.14)" />
        <path d="M16 24v10l8 6 8-6V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    bubble: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="24" r="10" fill="rgba(247,240,229,0.14)" />
        <circle cx="30" cy="20" r="7" fill="rgba(247,240,229,0.14)" />
        <path d="M23 31l-5 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    ai: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="12" width="24" height="24" rx="12" fill="rgba(247,240,229,0.14)" />
        <path d="M20 18h8M20 30h8M18 24h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    spark: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 10l4 10h11l-9 7 4 10-9-7-9 7 4-10-9-7h11l4-10z" fill="rgba(247,240,229,0.14)" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    )
  };

  return icons[type] || icons.code;
}

const recruiterSignals = [
  "Experiencia actual como Senior Frontend en Montagne y freelance web desde 2025.",
  "React y Vue.js con HTML5/CSS bien cuidados para interfaces que escalan.",
  "Capacidad para convertir ideas vagas en prototipos navegables y productos iterables.",
  "Criterio para trabajar con IA: prompting, revision, integracion, testing y decision tecnica."
];

const heroHighlights = [
  {
    label: "Senior Frontend Developer",
    value: "Montagne · nov 2025 — actual"
  },
  {
    label: "Frontend freelance",
    value: "Proyectos web, UI y producto · sept 2025 — actual"
  },
  {
    label: "Stack",
    value: "React, Vue, Vite, pnpm, CSS moderno"
  }
];

const heroTags = ["React", "Vue.js", "Product UX", "Performance", "Design systems"];

const recruiterHighlights = [
  {
    title: "Experiencia real",
    detail: "Senior frontend en Montagne, equipos distribuidos, entregas frecuentes."
  },
  {
    title: "Producto desde el código",
    detail: "Interfaces que piensan en el usuario y admiten cambios rápidos."
  },
  {
    title: "Stack práctico",
    detail: "React, Vue, Vite, pnpm, CSS moderno y despliegue ligero."
  }
];

const experienceHighlights = [
  {
    role: "Senior Frontend Developer",
    company: "Montagne",
    dates: "nov 2025 — actual",
    location: "remoto"
  },
  {
    role: "Frontend Web Developer",
    company: "Freelance",
    dates: "sept 2025 — actual",
    location: "independiente"
  },
  {
    role: "Frontend Developer",
    company: "KIU System Solutions",
    dates: "may 2024 — sept 2025",
    location: "remoto"
  },
  {
    role: "Frontend Developer",
    company: "Striano",
    dates: "abr 2022 — sept 2024",
    location: "híbrido"
  }
];

function StoryRoadmap() {
  const reduceMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState(0);
  const activeChapterData = careerChapters[activeChapter];
  const orbitSide = activeChapter % 2 === 0 ? "left" : "right";
  const cardTransition = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="story-roadmap">
      <motion.div
        className={`market-orbit ${orbitSide}`}
        whileHover={reduceMotion ? undefined : { scale: 1.01 }}
        transition={cardTransition}
      >
        <div className="orbit-meta">
          <p>Mercado en foco</p>
          <strong>{activeChapterData.period}</strong>
          <span>{activeChapterData.marketContext}</span>
        </div>
        <div className="orbit-icon">
          <MarketIcon type={activeChapterData.marketIcon} />
        </div>
        <div className="orbit-trends" aria-label="Tendencias del mercado">
          {activeChapterData.trends.map((trend) => (
            <span key={trend}>{trend}</span>
          ))}
        </div>
      </motion.div>

      <div className="chapter-list" role="group" aria-label="Desplazamiento de capítulos">
        {careerChapters.map((chapter, index) => (
          <motion.article
            id={`chapter-${index}`}
            key={chapter.period}
            className={`chapter-card ${chapter.tone}`}
            initial={reduceMotion ? undefined : { opacity: 0.16, y: 32 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ amount: 0.45, once: true }}
            transition={cardTransition}
            onViewportEnter={() => setActiveChapter(index)}
          >
            <div className="chapter-visual">
              <img src="/assets/rf-dev-hero.png" alt="Contexto de proyecto y experiencia" />
              <div className="visual-caption">
                <span>{chapter.period}</span>
                <small>{chapter.role}</small>
              </div>
            </div>
            <div className="chapter-index">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <small>{chapter.period}</small>
            </div>
            <div className="chapter-story">
              <h3>{chapter.role}</h3>
              <p>{chapter.personalStory}</p>
              <div className="focus-block">
                <span>Enfoque de trabajo</span>
                <p>{chapter.workFocus}</p>
              </div>
            </div>
            <div className="market-card">
              <div className="market-card-icon">
                <MarketIcon type={chapter.marketIcon} />
              </div>
              <span>Mercado / contexto</span>
              <p>{chapter.marketContext}</p>
              <div className="company-strip" aria-label={`Logos de ${chapter.period}`}>
                {chapter.companies.map((company) => (
                  <span
                    key={company}
                    className="company-logo"
                    style={{
                      background: brandLogos[company]?.bg || "rgba(247, 240, 229, 0.08)",
                      color: brandLogos[company]?.fg || "inherit"
                    }}
                  >
                    {brandLogos[company]?.initials || company}
                  </span>
                ))}
              </div>
              <div className="tech-tags" aria-label={`Tecnologias de ${chapter.period}`}>
                {chapter.technologies.map((tech) => (
                  <small key={tech}>{tech}</small>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="chapter-pager" role="tablist" aria-label="Capítulo activo">
        {careerChapters.map((chapter, index) => (
          <button
            key={chapter.period}
            className={`pager-dot ${index === activeChapter ? "active" : ""}`}
            onClick={() => {
              const target = document.getElementById(`chapter-${index}`);
              target?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            type="button"
            aria-selected={index === activeChapter}
            role="tab"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <small>{chapter.period.replace(/\s·\s/, " — ")}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

function App() {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState("story");
  const isStory = mode === "story";
  const modeTitle = useMemo(
    () => (isStory ? "Una version con relato, cambios y aprendizaje." : "Una version corta para entender rapido si matcheamos."),
    [isStory]
  );

  return (
    <>
      <TopBar
        brandHref="https://rf-hub.vercel.app/"
        brandAriaLabel="Volver al hub RF"
        ariaLabel="Navegacion RF-dev"
        cta={{ label: "Contacto", href: "mailto:hola@rf.dev" }}
      />
      <main>
      <section className="hero" aria-labelledby="dev-title">
        <img className="hero-media" src="/assets/rf-dev-hero.png" alt="" />
        <div className="hero-overlay" />
        <motion.div
          className="hero-float"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-content hero-grid">
            <div className="hero-main">
              <p className="kicker"><Code2 size={16} /> RF-dev</p>
              <h1 id="dev-title">Codigo, producto y una cabeza bastante curiosa.</h1>
              <p className="hero-copy">
                Portfolio pensado para quien valora ritmo, claridad y productos con alma. Una lectura rápida y otra con
                suficiente contexto para tomar una decisión.
              </p>
              <div className="hero-tags" aria-label="Tecnologias importantes">
                {heroTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="hero-cta-row">
                <a className="primary-action" href="mailto:hola@rf.dev">
                  Hablemos <ArrowUpRight size={17} />
                </a>
                <div className="mode-switch" aria-label="Modo de lectura">
                  <button className={isStory ? "active" : ""} onClick={() => setMode("story")} type="button">
                    <GitBranch size={17} /> Story mode
                  </button>
                  <button className={!isStory ? "active" : ""} onClick={() => setMode("recruiter")} type="button">
                    <BriefcaseBusiness size={17} /> Recruiter mode
                  </button>
                </div>
              </div>
            </div>
            <aside className="hero-summary">
              <span className="summary-eyebrow">Perfil rapido</span>
              <h2>Senior Frontend con foco en producto.</h2>
              <p>
                Trabajo en equipos distribuidos y proyectos con UI, performance y decisiones concretas. Mi estilo es vivo,
                funcional y fácil de iterar.
              </p>
              <div className="summary-list">
                {heroHighlights.map((item) => (
                  <div className="summary-item" key={item.label}>
                    <strong>{item.label}</strong>
                    <small>{item.value}</small>
                  </div>
                ))}
              </div>
              <div className="summary-badge-row">
                {heroTags.slice(0, 3).map((tag) => (
                  <span key={tag} className="summary-badge">{tag}</span>
                ))}
              </div>
            </aside>
          </div>
        </motion.div>
      </section>

      <section className="content-band">
        <div className="section-heading">
          <p className="section-kicker">{isStory ? "Timeline vivo" : "Lectura rapida"}</p>
          <h2>{modeTitle}</h2>
        </div>

        {isStory ? (
          <StoryRoadmap />
        ) : (
          <div className="recruiter-layout">
            <section className="summary-panel" aria-label="Resumen profesional">
              <p className="panel-kicker"><Sparkles size={16} /> Perfil</p>
              <h3>Frontend developer con ojo de producto y criterio visual.</h3>
              <p>
                Me interesa construir interfaces que no solo compilen: tienen que ser claras, rapidas, cuidadas y faciles
                de seguir iterando. Trabajo comodo donde hay mezcla de producto, UI, codigo y aprendizaje constante.
              </p>
              <div className="profile-badges">
                <span>Equipos distribuidos</span>
                <span>Iteracion con entregas reales</span>
                <span>UX y performance desde el primer commit</span>
              </div>
              <div className="experience-list" aria-label="Experiencia real">
                {experienceHighlights.map((item) => (
                  <article className="experience-item" key={`${item.company}-${item.dates}`}>
                    <strong>{item.role}</strong>
                    <span>{item.company}</span>
                    <small>{item.dates} · {item.location}</small>
                  </article>
                ))}
              </div>
              <div className="recruiter-grid">
                {recruiterHighlights.map((item) => (
                  <div className="recruiter-highlight" key={item.title}>
                    <strong>{item.title}</strong>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
              <a className="primary-action" href="mailto:hola@rf.dev">
                Escribime <ArrowUpRight size={17} />
              </a>
            </section>
            <section className="signals" aria-label="Senales para recruiter">
              <p className="signals-title">Que busco ofrecer</p>
              {recruiterSignals.map((signal) => (
                <motion.article
                  className="signal-card"
                  key={signal}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <Bot size={18} />
                  <p>{signal}</p>
                </motion.article>
              ))}
            </section>
          </div>
        )}
      </section>
      </main>
      <Footer universes={footerUniverses} github="https://github.com/rodrigofrende" email="hola@rf.dev" />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
