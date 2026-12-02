import "./Process.css";

const steps = [
  ["Diagnóstico", "Conversamos sobre tu negocio, tus metas y definimos el alcance ideal."],
  ["Propuesta y diseño", "Estructuramos los textos y diseñamos la interfaz antes de programar."],
  ["Desarrollo", "Construimos tu sitio o sistema cuidando su funcionalidad, seguridad y cada detalle."],
  ["Revisión y Ajustes", "Probamos el avance juntos, recogemos tu retroalimentación y aplicamos los cambios acordados."],
  ["Entrega y Capacitación", "Publicamos tu proyecto y te enseñamos a gestionarlo con autonomía."],
];

export default function Process() {
  return (
    <section id="proceso" className="work-process" aria-labelledby="process-title">
      <div className="work-process-heading">
        <span>Cómo trabajamos</span>
        <h2 id="process-title">Del concepto al lanzamiento en {steps.length} pasos</h2>
      </div>
      <ol className="process-timeline" role="list">
        {steps.map(([title, description], index) => (
          <li key={title}>
            <span className="process-marker" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
