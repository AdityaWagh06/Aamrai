/* Hero: the room photo rendered in 2.5D. A depth map shifts near pixels more than far ones,
   so a slowly drifting camera (plus mouse/scroll) reads as real 3D. Falls back to the still image. */
(() => {
  const cv = document.getElementById("hero3d");
  const gl = cv && cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
  if (!gl) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const pg = gl.createProgram();
  gl.attachShader(pg, sh(gl.VERTEX_SHADER, "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}"));
  gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, `precision highp float;
    varying vec2 v; uniform sampler2D C,D; uniform vec2 R,I,O; uniform float Z;
    void main(){
      vec2 s=R/I; float k=max(s.x,s.y); vec2 uv=(v-.5)*(s/k)+.5;   // object-fit: cover
      uv=(uv-.5)/1.1+.5;                                           // headroom so edges never show
      // parallax with two refinement lookups (steadier edges than a single lookup)
      vec2 dir=O*.075; float h=texture2D(D,uv).r; vec2 q=uv+dir*(h-.5);
      h=texture2D(D,q).r; q=uv+dir*(h-.5); h=texture2D(D,q).r; q=uv+dir*(h-.5);
      q=(q-.5)/(1.+Z*(h*.6+.4))+.5;                                 // dolly: near things grow faster
      gl_FragColor=vec4(texture2D(C,clamp(q,.001,.999)).rgb,1.);
    }`));
  gl.linkProgram(pg); gl.useProgram(pg);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pg, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(pg, n);
  const tex = (unit, img) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((w) => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); };
  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  Promise.all([load(cv.dataset.color), load(cv.dataset.depth)]).then(([c, d]) => {
    tex(0, c); tex(1, d); gl.uniform1i(U("C"), 0); gl.uniform1i(U("D"), 1); gl.uniform2f(U("I"), c.width, c.height);
    let mx = 0, my = 0, sx = 0, sy = 0, t0 = performance.now();
    addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
    const size = () => { const r = Math.min(devicePixelRatio || 1, 2); cv.width = cv.clientWidth * r; cv.height = cv.clientHeight * r;
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U("R"), cv.width, cv.height); };
    size(); addEventListener("resize", size);
    const frame = (now) => {
      const t = (now - t0) / 1000, y = scrollY / innerHeight;
      if (y < 1.2) {
        const ease = 1 - Math.pow(1 - Math.min(t / 4, 1), 3);              // 4s dolly-in on load
        const ox = calm ? 0 : Math.sin(t * 0.25) * 0.7 + mx * 1.0;          // slow orbit + mouse
        const oy = calm ? 0 : Math.cos(t * 0.19) * 0.3 + my * 0.5 - y * 0.6;
        sx += (ox - sx) * 0.05; sy += (oy - sy) * 0.05;
        gl.uniform2f(U("O"), sx, sy); gl.uniform1f(U("Z"), (1 - ease) * 0.12 + y * 0.18);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      if (!calm) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    cv.classList.add("on");
  }).catch(() => {}); // fallback image stays
})();
