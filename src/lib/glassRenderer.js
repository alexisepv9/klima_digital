// Reproduce la deformación de vidrio del HTML original en la textura del símbolo.
export function mountGlass(holder, img, canvas) {
  const gl = canvas.getContext("webgl", { alpha: true });
  if (!gl) return;
  let disposed = false,
    program,
    buffer,
    texture,
    stopDrawing;
  const shaders = [];
  async function initialize() {
    await img.decode();
    if (disposed) return;
    function shader(type, source) {
      const sh = gl.createShader(type);
      shaders.push(sh);
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(sh));
      return sh;
    }
    program = gl.createProgram();
    gl.attachShader(
      program,
      shader(
        gl.VERTEX_SHADER,
        "attribute vec2 pos; varying vec2 uv; void main(){uv=vec2(pos.x*.5+.5,.5-pos.y*.5);gl_Position=vec4(pos,0.,1.);}",
      ),
    );
    gl.attachShader(
      program,
      shader(
        gl.FRAGMENT_SHADER,
        `precision highp float;varying vec2 uv;uniform float time;uniform sampler2D tex;
 float pull(vec2 center,float phase){vec2 d=(uv-center)*vec2(1.16,1.);return exp(-dot(d,d)*26.)*(sin(time+phase)-sin(phase))*.55;}
 void main(){vec2 offset=vec2(-.062,.025)*pull(vec2(.25,.52),0.)+vec2(.04,-.071)*pull(vec2(.72,.23),2.1)+vec2(.06,.053)*pull(vec2(.75,.71),4.2);gl_FragColor=texture2D(tex,uv-offset);}`,
      ),
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(program, "pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const key of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, key, gl.CLAMP_TO_EDGE);
    for (const key of [gl.TEXTURE_MAG_FILTER, gl.TEXTURE_MIN_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, key, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    const u = gl.getUniformLocation(program, "time"),
      reduce = matchMedia("(prefers-reduced-motion:reduce)");
    let frame = 0,
      start = performance.now();
    function draw(now) {
      cancelAnimationFrame(frame);
      let w = Math.round(holder.clientWidth * Math.min(devicePixelRatio, 2)),
        h = Math.round((w * 760) / 880);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform1f(u, reduce.matches ? 0 : (now - start) * 0.00106);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduce.matches && !document.hidden)
        frame = requestAnimationFrame(draw);
    }
    function refresh() {
      draw(performance.now());
    }
    document.addEventListener("visibilitychange", refresh);
    reduce.addEventListener("change", refresh);
    const observer = new ResizeObserver(refresh);
    observer.observe(holder);
    stopDrawing = () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", refresh);
      reduce.removeEventListener("change", refresh);
    };
    refresh();
  }
  initialize().catch((error) => {
    if (!disposed) {
      console.warn("Klima: renderizado WebGL no disponible", error);
      canvas.hidden = true;
    }
  });
  return () => {
    disposed = true;
    stopDrawing?.();
    if (texture) gl.deleteTexture(texture);
    if (buffer) gl.deleteBuffer(buffer);
    if (program) gl.deleteProgram(program);
    for (const shader of shaders) gl.deleteShader(shader);
  };
}
