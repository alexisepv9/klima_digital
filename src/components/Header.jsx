import { useRef, useState } from "react";
import "./Header.css";

const links = [
  ["Inicio", "#inicio"],
  ["Planes", "#servicios"],
  ["Soluciones", "#soluciones"],
  ["Nosotros", "#nosotros"],
  ["Cómo trabajamos", "#proceso"],
  ["Cotizar proyecto ↗", "#contacto"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function closeOnEscape(event) {
    if (open && event.key === "Escape") {
      setOpen(false);
      toggle.current.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <a href="#inicio" aria-label="Klima Digital, inicio" onClick={() => setOpen(false)}>
        <img alt="Klima Digital" src="/imagenes/logo.webp" />
      </a>
      <button className="menu-toggle" type="button" ref={toggle}
        aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
        {open ? "Cerrar menú" : "Menú"}
      </button>
      <nav id="primary-nav" aria-label="Principal" data-open={open}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
