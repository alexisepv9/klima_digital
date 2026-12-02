import GlassArt from "./GlassArt";
import Benefits from "./Benefits";
import TypedHeadline from "./TypedHeadline";
export default function Hero() {
  return (
    <main id="inicio">
      <article>
        <h1>Tu negocio puede</h1>
        <TypedHeadline />
        <div className="actions mt-6 md:mt-8">
          <a className="cta" href="#contacto">
            Hablemos de tu negocio →
          </a>
        </div>
      </article>
      <GlassArt
        className="glass"
        alt="Símbolo de Klima en vidrio azul y turquesa"
        src="/imagenes/simbolo.webp"
      />
      <Benefits />
    </main>
  );
}
