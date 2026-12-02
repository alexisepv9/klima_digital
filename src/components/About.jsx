import "./About.css";
import GlassArt from "./GlassArt";
export default function About() {
  return (
    <section id="nosotros" className="about page">
      <div className="aboutIntro arrived">
        <div>
          <p className="label">Nosotros</p>
          <h2>
            Más posibilidades para <em>tu negocio.</em>
          </h2>
          <p>
            Un sitio web no solo debe funcionar rápido; también debe comunicar con claridad por qué elegirte.
            Combinamos ingeniería de software y estrategia comunicacional para construir plataformas modernas
            y sistemas personalizados que fortalecen tu presencia digital.
          </p>
          <dl aria-label="Soluciones" className="about-specialties">
            <div>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m7 8-4 4 4 4m10-8 4 4-4 4m-4-12-3 16" /></svg>
              <dt>Ingeniería Web</dt>
              <dd>Código limpio y rápido</dd>
            </div>
            <div>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6m-9 2 1-4 7-7 3 3-7 7-4 1Z" /></svg>
              <dt>Estrategia Editorial</dt>
              <dd>Mensajes que persuaden</dd>
            </div>
          </dl>
          <a className="cta" href="#servicios">
            Conoce nuestros servicios →
          </a>
        </div>
        <div className="notebook">
          <img
            className="scene"
            src="/imagenes/notebook.webp"
            alt="Notebook con el símbolo animado de Klima Digital"
          />
          <div className="displayK">
            <GlassArt
              className="micro"
              alt=""
              src="/imagenes/simbolo-mini.webp"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
