import { FaBehance, FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa";
import foto from "./assets/foto.png";
import cinna1 from "./assets/cinnamoroll-1.png";
import cinna2 from "./assets/cinnamoroll-2.png";
import "./App.css";

const links = [
  { label: "Mi Portafolio", url: "https://www.behance.net/gallery/257987643/PORTAFOLIO-2026-DISENO-GRAFICO", icon: <FaBehance /> },
  { label: "Linkedin", url: "https://www.linkedin.com/in/lilian-gutierrez-0b9582440", icon: <FaLinkedinIn /> },
  { label: "Instagram", url: "https://www.instagram.com/eldelirio.creativo?lqvp=MXVkaWs3OWFrYTJqbg==", icon: <FaInstagram /> },
  { label: "Whatsapp", url: "https://wa.me/lyblueee?s=t", icon: <FaWhatsapp /> },
];

export default function App() {
  return (
    <main className="page">
      <span className="star s1" />
      <span className="star s2" />
      <span className="star s3" />
      <span className="star s4" />
      <span className="star s5" />

      <header className="header">
        <div className="avatar">
          <img src={foto} alt="Lilian" />
        </div>
        <h1 className="name">
          <span className="name-l">L</span>ilian
        </h1>
      </header>

      <nav className="links">
        {links.map((l) => (
          <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="btn">
            <span className="btn-icon">{l.icon}</span>
            <span className="btn-label">{l.label}</span>
          </a>
        ))}
      </nav>

      <footer className="footer">eldelirio.creativo</footer>

      <img src={cinna1} alt="" className="cinna cinna-left" />
      <img src={cinna2} alt="" className="cinna cinna-right" />
    </main>
  );
}