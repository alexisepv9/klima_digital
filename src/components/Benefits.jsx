import "./Benefits.css";

const benefits = [
  {
    title: "A tu medida",
    description: "Soluciones adaptadas a tu negocio.",
    icon: "M6 3v8m0 4v6m6-18v2m0 4v12m6-18v11m0 4v3 M4 13a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M10 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M16 16a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
  },
  {
    title: "Simple y funcional",
    description: "Tecnología que facilita tu trabajo.",
    icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    title: "Acompañamiento real",
    description: "Te guiamos desde la idea al lanzamiento.",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    title: "A tu alcance",
    description: "Soluciones digitales que se ajustan a tu presupuesto.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

export default function Benefits() {
  return (
    <section className="benefits" aria-label="Beneficios de Klima Digital">
      <dl className="benefits-grid">
        {benefits.map(({ title, description, icon }) => (
          <div key={title} className="benefit-card">
            <dt>
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon} />
                </svg>
              </span>
              {title}
            </dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
