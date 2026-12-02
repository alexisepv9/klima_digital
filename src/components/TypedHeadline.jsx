import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
const words = [
  "ordenar pedidos.",
  "vender en línea.",
  "automatizar su gestión.",
  "destacar en internet.",
];
export default function TypedHeadline() {
  const ref = useRef(null),
    visible = useInView(ref),
    reduced = useReducedMotion();
  const [text, setText] = useState(words[0]);
  // Cada ciclo escribe, pausa y borra. Al desmontar se cancela el temporizador.
  useEffect(() => {
    if (!visible || reduced) return;
    let index = 0,
      length = words[0].length,
      deleting = true,
      timer;
    function tick() {
      const word = words[index];
      length += deleting ? -1 : 1;
      setText(word.slice(0, length));
      let delay = deleting ? 36 : 78;
      if (length === word.length) {
        deleting = true;
        delay = 2400;
      }
      if (length === 0) {
        deleting = false;
        index = (index + 1) % words.length;
        delay = 200;
      }
      timer = setTimeout(tick, delay);
    }
    setText(words[0]);
    timer = setTimeout(tick, 2400);
    return () => clearTimeout(timer);
  }, [visible, reduced]);
  return (
    <div className="hero-phrase" ref={ref}>
      <span className="sr-only">{words.join(" ")}</span>
      {/* Las frases comparten una celda para reservar su altura durante la escritura. */}
      {words.map(word => <span key={word} className="phrase-size" aria-hidden="true">{word}</span>)}
      <span className="phrase-text" aria-hidden="true">{reduced ? words[0] : text}</span>
    </div>
  );
}
