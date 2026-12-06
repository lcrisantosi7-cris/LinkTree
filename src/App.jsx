import {
  FaBehance,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa6";
import foto from "./assets/foto.png";
import fondo from "./assets/fondo.png";
import cinna1 from "./assets/cinnamoroll-1.png";
import cinna2 from "./assets/cinnamoroll-2.png";
import "./App.css";

const links = [
  {
    label: "Mi Portafolio",
    url: "https://www.behance.net/gallery/257987643/PORTAFOLIO-2026-DISENO-GRAFICO",
    icon: FaBehance,
  },
  {
    label: "Linkedin",
    url: "https://www.linkedin.com/in/lilian-gutierrez-0b9582440",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/eldelirio.creativo?lqvp=MXVkaWs3OWFrYTJqbg==",
    icon: FaInstagram,
  },
  {
    label: "Whatsapp",
    url: "https://wa.me/lyblueee?s=t",
    icon: FaWhatsapp,
  },
];

export default function App() {
  return (
    <main className="page-shell">
      <section
        className="profile-card"
        aria-label="Tarjeta de enlaces de Lilian Gutierrez"
        style={{ "--card-background": `url("${fondo}")` }}
      >
        <header className="profile-header">
          <div className="avatar-ring">
            <img src={foto} alt="Lilian Gutierrez" className="avatar" />
          </div>
          <h1 className="profile-name">Lilian Gutierrez</h1>
          <p className="profile-role">Diseñadora Grafica</p>
        </header>

        <nav className="links" aria-label="Redes sociales">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-pill"
                style={{ "--item-index": index }}
              >
                <span className="link-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="link-label">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <footer className="profile-footer">
          <img src={cinna1} alt="" className="mascot mascot-left" />
          <span className="footer-brand">eldelirio.creativo</span>
          <img src={cinna2} alt="" className="mascot mascot-right" />
        </footer>
      </section>
    </main>
  );
}
