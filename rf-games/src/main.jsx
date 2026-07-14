import { createRoot } from "react-dom/client";
import { ArrowUpRight, Gamepad2, Joystick, Swords, WandSparkles } from "lucide-react";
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

const games = [
  {
    title: "RF Poke Battle",
    status: "Jugable / iterando",
    tag: "Combate",
    body: "Batallas rapidas, lectura clara y ese gustito a sistema que parece simple hasta que empezas a balancearlo.",
    href: "#rf-poke-battle",
    icon: Swords
  },
  {
    title: "Pokemon Experiments",
    status: "Dos prototipos",
    tag: "Fan lab",
    body: "Pruebas alrededor de mecanicas, datos y pequenas decisiones de interfaz para que el juego se entienda sin manual.",
    href: "#pokemon-experiments",
    icon: WandSparkles
  },
  {
    title: "RF Roguelike",
    status: "Prototipo",
    tag: "Run based",
    body: "Un experimento mas de sistema: riesgo, repeticion, progreso y esa cosa de perder sin sentir que fue al pedo.",
    href: "#rf-roguelike",
    icon: Joystick
  }
];

function App() {
  return (
    <>
      <TopBar
        brandHref="https://rf-hub.vercel.app/"
        brandAriaLabel="Volver al hub RF"
        ariaLabel="Navegacion RF-games"
        cta={{ label: "Universos", href: "https://rf-hub.vercel.app/" }}
      />
      <main>
      <section className="hero" aria-labelledby="games-title">
        <img className="hero-media" src="/assets/rf-games-hero.png" alt="" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="kicker"><Gamepad2 size={16} /> RF-games</p>
          <h1 id="games-title">Un arcade chico para juegos con caracter.</h1>
          <p className="hero-copy">
            La idea no es cargar una web gigante de entrada. Primero elegis que queres jugar, lees un toque de que va,
            y recien ahi saltas al proyecto que corresponda.
          </p>
        </div>
      </section>

      <section className="arcade">
        <div className="section-heading">
          <p className="section-kicker">Portal liviano</p>
          <h2>Fichas primero, bundles despues.</h2>
        </div>
        <div className="game-grid">
          {games.map((game) => {
            const Icon = game.icon;
            return (
              <article className="game-card" key={game.title}>
                <div className="game-screen" aria-hidden="true">
                  <Icon size={36} />
                </div>
                <div className="game-meta">
                  <span>{game.tag}</span>
                  <small>{game.status}</small>
                </div>
                <h3>{game.title}</h3>
                <p>{game.body}</p>
                <a href={game.href}>
                  Abrir ficha <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </section>
      </main>
      <Footer universes={footerUniverses} github="https://github.com/rodrigofrende" email="hola@rf.dev" />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
