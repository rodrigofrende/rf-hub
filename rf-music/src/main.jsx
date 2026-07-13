import { createRoot } from "react-dom/client";
import { ArrowUpRight, Disc3, Guitar, Mic2, Music2, Radio } from "lucide-react";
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

const pieces = [
  {
    type: "Instrumentales",
    title: "Ideas que nacen sin pedir permiso.",
    body: "Bases, climas y vueltas que todavia no necesitan letra. Algunas quedan prolijas, otras quedan honestas.",
    href: "#instrumentales",
    icon: Music2
  },
  {
    type: "Covers",
    title: "Canciones ajenas pasadas por mi filtro.",
    body: "No para copiar perfecto, sino para encontrar que me pasa a mi cuando las toco, las desarmo o las vuelvo mas propias.",
    href: "#covers",
    icon: Guitar
  },
  {
    type: "Borradores",
    title: "La parte donde todavia se ven las costuras.",
    body: "Tomas simples, pruebas, pedazos de algo. A veces ahi esta lo mas vivo, antes de pulirlo demasiado.",
    href: "#borradores",
    icon: Radio
  }
];

function App() {
  return (
    <>
      <TopBar
        brandHref="https://rf-hub.vercel.app/"
        brandAriaLabel="Volver al hub RF"
        ariaLabel="Navegacion RF-music"
        cta={{ label: "Contacto", href: "mailto:music@rf.dev" }}
      />
      <main>
      <section className="hero" aria-labelledby="music-title">
        <img className="hero-media" src="/assets/rf-music-hero.png" alt="" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="kicker"><Mic2 size={16} /> RF-music</p>
          <h1 id="music-title">Musica medio cruda, medio buscandose.</h1>
          <p className="hero-copy">
            Este es el lado donde RF baja un cambio y escucha. Covers, instrumentales y otras yerbas, sin vender humo
            de artista misterioso: mas bien proceso, sensibilidad y ganas de probar.
          </p>
        </div>
      </section>

      <section className="catalog">
        <div className="section-heading">
          <p className="section-kicker">Primera escucha</p>
          <h2>Por ahora links simples. La musica primero, la maquinaria despues.</h2>
        </div>
        <div className="piece-grid">
          {pieces.map((piece) => {
            const Icon = piece.icon;
            return (
              <article className="piece-card" key={piece.type}>
                <Icon size={22} />
                <p>{piece.type}</p>
                <h3>{piece.title}</h3>
                <span>{piece.body}</span>
                <a href={piece.href}>
                  Ver espacio <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="note" aria-label="Nota de persona artistica">
        <Disc3 size={28} />
        <p>
          La idea no es armar una vidriera perfecta desde el dia uno. Es dejar un lugar preparado para subir lo que vaya
          apareciendo: algo terminado, una version rara, un cover hecho de noche o una instrumental que todavia no se
          deja nombrar.
        </p>
      </section>
      </main>
      <Footer universes={footerUniverses} github="https://github.com/rodrigofrende" email="music@rf.dev" />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
