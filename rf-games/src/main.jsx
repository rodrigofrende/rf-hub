import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Gamepad2, Home, Joystick, Swords, WandSparkles } from "lucide-react";
import "./styles.css";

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
    <main>
      <section className="hero" aria-labelledby="games-title">
        <img className="hero-media" src="/assets/rf-games-hero.png" alt="" />
        <div className="hero-overlay" />
        <nav className="topbar" aria-label="Navegacion RF-games">
          <a className="brand" href="https://rf-hub.vercel.app/" aria-label="Volver al hub RF">
            <Home size={19} />
            <span>RF</span>
          </a>
          <a className="ghost-link" href="https://rf-hub.vercel.app/">
            Universos <ArrowUpRight size={16} />
          </a>
        </nav>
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
  );
}

createRoot(document.getElementById("root")).render(<App />);
