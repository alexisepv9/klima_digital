import { useEffect, useRef } from "react";
import { mountGlass } from "../lib/glassRenderer";

export default function GlassArt({ className, src, alt }) {
  const holder = useRef(null);
  const image = useRef(null);
  const canvas = useRef(null);

  // La imagen sirve de respaldo si el navegador no admite WebGL.
  useEffect(() => {
    canvas.current.hidden = false;
    return mountGlass(holder.current, image.current, canvas.current);
  }, [src]);

  return (
    <div ref={holder} className={className}>
      <img ref={image} src={src} alt={alt} />
      <canvas ref={canvas} aria-hidden="true" className="glass-surface" />
    </div>
  );
}
