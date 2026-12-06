import { FaBehance, FaLinkedinIn, FaInstagram, FaWhatsapp, FaArrowUpRightFromSquare } from "react-icons/fa6";
import foto from "./assets/foto.png";
import cinna1 from "./assets/cinnamoroll-1.png";
import cinna2 from "./assets/cinnamoroll-2.png";
import "./App.css";

const links = [
  {
    label: "Mi Portafolio",
    url: "https://www.behance.net/gallery/257987643/PORTAFOLIO-2026-DISENO-GRAFICO",
    icon: <FaBehance />,
    detail: "Proyectos y trabajos creativos",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/lilian-gutierrez-0b9582440",
    icon: <FaLinkedinIn />,
    detail: "Conectemos profesionalmente",
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/eldelirio.creativo?lqvp=MXVkaWs3OWFrYTJqbg==",
    icon: <FaInstagram />,
    detail: "Un vistazo a mi universo creativo",
  },
  {
    label: "WhatsApp",
    url: "https://wa.me/lyblueee?s=t",
    icon: <FaWhatsapp />,
    detail: "Hablemos de tu próximo proyecto",
  },
];

function Sparkle({ className = "" }) {
  return <span aria-hidden="true" className={`sparkle ${className}`} />;
}

export default function App() {
  return (
    <main className="page-shell">
      <section className="profile-card" aria-label="Enlaces de Lilian Gutierrez">
        <div className="card-glow" aria-hidden="true" />
        <div className="cover-shape" aria-hidden="true" />
        <div className="texture" aria-hidden="true" />

        <Sparkle className="sparkle-one" />
        <Sparkle className="sparkle-two" />
        <Sparkle className="sparkle-three" />
        <Sparkle className="sparkle-four" />
        <Sparkle className="sparkle-five" />
        <Sparkle className="sparkle-six" />

        <header className="profile-header">
          <div className="avatar-ring">
            <div className="avatar">
              <img src={foto} alt="Retrato de Lilian Gutierrez" />
            </div>
          </div>

          <p className="eyebrow">BIENVENIDA A MI ESPACIO CREATIVO</p>
          <h1 className="profile-name">Lilian Gutierrez</h1>
          <p className="profile-role">Diseñadora Gráfica</p>
          <p className="profile-description">
            Ideas, color y creatividad en cada detalle.
          </p>
        </header>

        <nav className="links" aria-label="Redes sociales y contacto">
          {links.map((link, index) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-card"
              style={{ "--item-index": index }}
              aria-label={`${link.label}: ${link.detail}`}
            >
              <span className="link-icon" aria-hidden="true">{link.icon}</span>
              <span className="link-copy">
                <span className="link-label">{link.label}</span>
                <span className="link-detail">{link.detail}</span>
              </span>
              <FaArrowUpRightFromSquare className="link-arrow" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <footer className="profile-footer">
          <img src={cinna1} alt="" className="mascot mascot-left" />
          <div className="footer-copy">
            <span className="footer-line" />
            <span className="footer-brand">eldelirio.creativo</span>
            <span className="footer-caption">CREATIVIDAD HECHA CON AMOR</span>
            <span className="footer-line" />
          </div>
          <img src={cinna2} alt="" className="mascot mascot-right" />
        </footer>
      </section>
      <p className="outside-caption">UNIVERSO CREATIVO · LILIAN GUTIERREZ</p>
    </main>
  );
}
