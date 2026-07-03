import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Dumbbell, Gamepad2, Guitar, Laptop, Sparkles } from "lucide-react";
import "./styles.css";

const universes = [
  {
    name: "RF-fit",
    eyebrow: "Producto activo",
    title: "Gestion de entrenamiento y centros fitness.",
    body: "El lado mas operativo de RF: rutinas, centros, alumnos y seguimiento sin hacer de cada plan una planilla eterna.",
    href: "https://rf-fit.netlify.app/",
    icon: Dumbbell,
    tone: "fit"
  },
  {
    name: "RF-dev",
    eyebrow: "Portfolio vivo",
    title: "Una historia de codigo, cambios de paradigma y oficio.",
    body: "Mi recorrido contado en dos velocidades: una version con relato y otra pensada para recruiters que necesitan entender rapido.",
    href: "https://rf-dev.vercel.app/",
    icon: Laptop,
    tone: "dev"
  },
  {
    name: "RF-music",
    eyebrow: "Persona artistica",
    title: "Instrumentales, covers e ideas que todavia respiran.",
    body: "Un rincón mas crudo y sensible, donde la musica aparece como proceso y no solamente como producto terminado.",
    href: "https://rf-music.vercel.app/",
    icon: Guitar,
    tone: "music"
  },
  {
    name: "RF-games",
    eyebrow: "Arcade curado",
    title: "Juegos web chicos, raros, queridos y jugables.",
    body: "Un portal liviano para que cada juego tenga su ficha, su historia y su salida sin cargar todo de entrada.",
    href: "https://rf-games.vercel.app/",
    icon: Gamepad2,
    tone: "games"
  }
];

function App() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-media" src="/assets/rf-hub-hero.png" alt="" />
        <div className="hero-overlay" />
        <nav className="topbar" aria-label="Navegacion principal">
          <a className="brand" href="/">
            <span>RF</span>
          </a>
          <div className="toplinks">
            <a href="https://rf-fit.netlify.app/">Fit</a>
            <a href="https://rf-dev.vercel.app/">Dev</a>
            <a href="https://rf-music.vercel.app/">Music</a>
            <a href="https://rf-games.vercel.app/">Games</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="kicker"><Sparkles size={16} /> Marca paraguas, sin ponerse solemne</p>
          <h1 id="hero-title">RF es una constelacion de cosas que hago, pruebo y sostengo.</h1>
          <p className="hero-copy">
            Software fitness, portfolio dev, musica y juegos web conviviendo bajo una misma identidad. Cada universo
            tiene su clima, pero todos salen del mismo taller.
          </p>
        </div>
      </section>

      <section className="universe-section" aria-label="Universos RF">
        <div className="section-heading">
          <p className="section-kicker">Entradas rapidas</p>
          <h2>Cuatro puertas, una misma marca.</h2>
        </div>
        <div className="universe-grid">
          {universes.map((item) => {
            const Icon = item.icon;
            return (
              <a className={`universe-card ${item.tone}`} href={item.href} key={item.name}>
                <span className="card-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <span className="card-eyebrow">{item.eyebrow}</span>
                <strong>{item.name}</strong>
                <span className="card-title">{item.title}</span>
                <span className="card-body">{item.body}</span>
                <span className="card-action">
                  Entrar <ArrowUpRight size={17} />
                </span>
              </a>
            );
          })}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
