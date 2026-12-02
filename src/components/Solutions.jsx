import { useState } from "react";
import solutions from "../data/solutions.json";
import "./Solutions.css";

function SolutionCard({ service, position, onSelect }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="solution-card">
      <div className="solution-summary">
        <span className="solution-number" aria-hidden="true">{String(position).padStart(2, "0")}</span>
        <div>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
        <button type="button" aria-controls={service.id} aria-expanded={expanded}
          aria-label={`${expanded ? "Ocultar" : "Ver"} detalles de ${service.title}`}
          onClick={() => setExpanded(!expanded)}>
          {expanded ? "Ocultar detalles" : "Ver detalles"} <span aria-hidden="true" className="solution-chevron" />
        </button>
      </div>
      <div id={service.id} hidden={!expanded}>
        <div className="solution-details">
          <ul>{service.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <a href="#contacto" className="cta" onClick={() => onSelect(service.selection)}>{service.cta}</a>
        </div>
      </div>
    </div>
  );
}

export default function Solutions({ onSelect }) {
  return (
    <section id="soluciones" className="solutions page" aria-labelledby="solutions-heading">
      <div className="section-intro">
        <p className="label">Servicios adicionales</p>
        <h2 id="solutions-heading">¿Necesitas algo más que <em>una página web?</em></h2>
        <p>Desarrollamos sistemas internos, campañas de publicidad e integraciones para tu negocio.</p>
      </div>
      {solutions.map((service, index) => (
        <SolutionCard key={service.id} service={service} position={index + 1} onSelect={onSelect} />
      ))}
    </section>
  );
}
