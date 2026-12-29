// Dimensions follow the 202 × 311 source mark. Its node sits at (101,56),
// with the shoulders 81px from the central meridian and the tip at y=288.
function shieldMesh() {
  const vertices: number[] = [];
  const indices: number[] = [];
  function grid(rows: number, cols: number, point: (v: number, u: number) => number[]) {
    const start = vertices.length / 7;
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        vertices.push(...point(j / rows, i / cols));
        if (!j || !i) continue;
        const a = start + j * (cols + 1) + i;
        indices.push(a - cols - 2, a - cols - 1, a, a - cols - 2, a, a - 1);
      }
  }
  // Two cubic arcs give the shield its pointed ends without rounding off the tips.
  function curve(t: number) {
    const u = 1 - Math.abs(2 * t - 1),
      q = 1 - u;
    return [
      3 * q * q * u * 54 + 3 * q * u * u * 81 + u * u * u * 81,
      Math.sign(0.5 - t) * (q * q * q * 116 + 3 * q * q * u * 84 + 3 * q * u * u * 46),
    ];
  }
  for (const side of [-1, 1]) {
    // Sweep a polished, chamfered cross-section. The narrow seam is a gold inlay.
    const rim = [
      [-4, -8, -1, 0],
      [-3, -10, -0.6, -0.8],
      [3, -10, 0.6, -0.8],
      [4, -8, 1, 0],
      [4, -2, 1, 0],
      [4, 0, 1, 0],
      [4, 6, 1, 0],
      [3.7, 8, 0.85, 0.53],
      [2.4, 9.5, 0.4, 0.92],
      [0, 10, 0, 1],
      [-2.4, 9.5, -0.4, 0.92],
      [-3.7, 8, -0.85, 0.53],
      [-4, 6, -1, 0],
      [-4, -8, -1, 0],
    ];
    for (let k = 0; k < rim.length - 1; k++) {
      grid(100, 1, (t, u) => {
        const [x, y] = curve(t);
        const [xa, ya] = curve(Math.max(0, t - 0.001));
        const [xb, yb] = curve(Math.min(1, t + 0.001));
        const [width, z, n, nz] = rim[k + u];
        const angle = Math.atan2(xb - xa, ya - yb);
        const nx = Math.cos(angle),
          ny = Math.sin(angle);
        // Meet the two sides at a mitre.
        const tip = Math.min(1, Math.min(t, 1 - t) * 35);
        return [
          side * (x + width * nx * tip),
          y + width * ny,
          z,
          side * n * nx,
          n * ny,
          nz,
          k === 4 ? 2 : 0,
        ];
      });
    }
    // The crystal lens rises towards the spine, catching light as the viewer moves.
    grid(96, 24, (t, u) => {
      const [x, y] = curve(t);
      const h = 1 - (y * y) / (116 * 116);
      return [side * x * u, y, 11 * h * (1 - u * u) - 2, side * 0.27 * u, (0.2 * y) / 116, 1, 1];
    });
  }
  grid(1, 24, (v, u) => {
    const a = 2 * Math.PI * u;
    return [
      Math.cos(a) * 0.82,
      290 * v - 140,
      Math.sin(a) * 0.82 + 10,
      Math.cos(a),
      0,
      Math.sin(a),
      3,
    ];
  });
  grid(24, 48, (v, u) => {
    const a = 2 * Math.PI * u,
      b = Math.PI * v;
    const x = Math.sin(b) * Math.cos(a),
      y = Math.cos(b),
      z = Math.sin(a) * Math.sin(b);
    return [x * 9.1, 116 + y * 9.1, 10 + z * 9.1, x, y, z, 0];
  });
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

const vertexShader = `
attribute vec3 position, normal;
attribute float material;
uniform vec2 angle;
varying vec3 N,P,local;
varying float kind;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 turn(vec3 p){
 p.xz=rot(angle.x)*p.xz;
 p.yz=rot(angle.y)*p.yz;
 return p;
}
void main(){
 local=position/158.;
 P=turn(local);
 N=turn(normal);
 kind=material;
 gl_Position=vec4(P.xy*4.25,-P.z,4.25-P.z);
}`;
const fragmentShader = `
precision highp float;
varying vec3 N,P,local;
varying float kind;
uniform float clock;
float beam(float x,float w){return 1.-smoothstep(0.,w,abs(x));}
void main(){
 vec3 n=normalize(N), eye=normalize(vec3(0.,0.,4.25)-P);
 vec3 r=reflect(-eye,n);
 float fres=pow(clamp(1.-abs(dot(n,eye)),0.,1.),3.);
 float m=r.y+.37*r.x+.06*sin(clock*.65);
 float light=beam(m-.43,.29)+.78*beam(r.x-.14*r.y+.77,.24);
 float spec=beam(m-.49,.045)+beam(m+.6,.17)+.8*beam(r.x-.7,.053);
 vec3 cyan=vec3(.01,.73,.86);
 vec3 col=vec3(.006,.068,.12)+cyan*(.32+.48*n.z+.2*r.y+.5*light);
 col+=vec3(.54,.93,1.)*(.8*spec+fres*.58+.28*light);
 // Cool polished rim with two narrow reflections along the bevel.
 float polish=beam(r.x+.28*r.y-.42,.09)+.6*beam(m+.52,.085);
 col=mix(col,vec3(.7,.88,.92),.18+.42*fres)+vec3(.48,.64,.68)*polish;
 if(kind>.5 && kind<1.5){
   vec2 uv=local.xy;
   // Sample the studio lighting through a curved glass lens.
   vec3 transmitted=refract(-eye,n,1./1.49);
   vec2 through=uv+.32*transmitted.xy;
   float sweep=through.y-.58*through.x+.35*sin(clock*.48)+.4*r.x;
   float edge=pow(clamp(abs(uv.x)*1.92+uv.y*uv.y*1.63,0.,1.),6.);
   float gleam=beam(sweep-.34,.31)*smoothstep(.33,.36,sweep);
   float vein=beam(sweep-.354,.004);
   float spine=beam(uv.x,.17);
   float ripple=pow(.5+.5*cos(240.*(uv.x*uv.x+.38*uv.y*uv.y)),8.);
   col=vec3(.004,.033,.062)+vec3(.0,.21,.33)*(.1+edge+.6*spine+.7*beam(sweep+.32,.4)+.6*light);
   col+=vec3(.28,.78,1.)*(.28*gleam+.22*vein+.1*ripple*edge+.23*pow(edge,5.));
   float inner=beam(length(through*vec2(1.79,1.23))-.8,.13);
   float facet=beam(through.x+.15*through.y+.19,.08);
   col+=vec3(.03,.21,.26)*(.53*inner+.28*facet)+vec3(.48,.85,1.)*fres;
   col+=vec3(.012,.043,.057)*step(.0,uv.x);
 }
 if(kind>1.5) col=vec3(.82,.63,.32)*(.84+light*.4)+vec3(.6)*spec;
 if(kind>2.5) col=mix(cyan, vec3(.88,1.,1.),.13+.42*light+.42*spec)*(.58+.4*beam(P.y,.84));
 gl_FragColor=vec4(col,1.);
}`;

function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const { vertices, indices } = shieldMesh();
  const indexBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  const count = indices.length;

  for (const [name, width, offset] of [
    ["position", 3, 0],
    ["normal", 3, 12],
    ["material", 1, 24],
  ] as const) {
    const attr = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, width, gl.FLOAT, false, 28, offset);
  }
  gl.enable(gl.DEPTH_TEST);
  const angle = gl.getUniformLocation(program, "angle");
  const clock = gl.getUniformLocation(program, "clock");
  return {
    draw(yaw: number, pitch: number, time: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(angle, yaw, pitch);
      gl.uniform1f(clock, time);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.deleteBuffer(indexBuffer);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (x: number) => x * x * (3 - 2 * x);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// One scene persists under every public route. Only measure the hero on resize.
// Card geometry is read before applying transforms to the inner panels.
export function mountShield(layer: HTMLElement) {
  const frame = layer.querySelector<HTMLElement>(".shield-frame")!;
  const canvas = frame.querySelector("canvas")!;
  let slot: HTMLElement | null = null;
  let hero: HTMLElement | null = null;
  const pause = document.querySelector<HTMLButtonElement>(".motion-switch")!;
  let cards: HTMLElement[] = [];
  let links: HTMLAnchorElement[] = [];
  let process: HTMLElement | null = null;
  const compact = matchMedia("(max-width: 47.99rem)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const options = { signal: events.signal };
  let renderer = createRenderer(canvas);
  let frozen = reduced.matches || document.body.hasAttribute("data-still");
  let dirty = true,
    raf = 0,
    time = 0,
    last = 0,
    painted = -100;
  let originX = 0,
    originY = 0,
    size = 0,
    distance = 1;
  let progress = 0,
    yaw = 0,
    pitch = 0,
    drag: { x: number; y: number; id: number } | undefined;
  function measure() {
    const rect = slot?.getBoundingClientRect();
    size = rect ? Math.min(rect.height, rect.width) : Math.min(innerHeight, innerWidth);
    originX = rect ? rect.left + rect.width / 2 : innerWidth / 2;
    originY = rect ? rect.top + scrollY + rect.height / 2 : innerHeight / 2;
    distance = Math.max(1, (hero?.offsetHeight ?? innerHeight) * 0.84);
    const pixels = Math.min(compact.matches ? 800 : 1320, Math.round(Math.max(512, size * 1.8)));
    if (canvas.width !== pixels) canvas.width = canvas.height = pixels;
    request();
  }
  function update() {
    const height = innerHeight;
    const positions = cards.map((card) => {
      const rect = card.getBoundingClientRect();
      return (rect.top + rect.height * 0.5 - height * 0.54) / height;
    });
    progress = slot ? ease(clamp(scrollY / distance)) : 1;
    const endSize = Math.min(innerWidth * 1.75, height * 1.48, 1800);
    // With reduced motion the mark scrolls with the hero, without a zoom or spin.
    const stationary = frozen && slot && scrollY < distance;
    const scale = stationary ? size : mix(size, endSize, progress);
    const x = stationary ? originX : mix(originX, innerWidth * 0.5, progress);
    const y = stationary
      ? originY - scrollY
      : mix(originY - scrollY * 0.22, height * 0.52, progress);
    frame.style.transform =
      "translate3d(" + x + "px," + y + "px,0) translate(-50%,-50%) scale(" + scale / 640 + ")";
    frame.style.opacity = String(1 - 0.87 * ease(clamp(progress * 1.35)));
    layer.style.setProperty("--hero-light", String(1 - progress));
    // Vary the light smoothly around each service without changing brand hues.
    const illumination = positions
      .slice(0, links.length)
      .reduce(
        (sum, position, i) => sum + ease(clamp(1 - Math.abs(position) * 2)) * (i % 2 ? 0.55 : 1),
        0,
      );
    layer.style.setProperty("--service-light", String(frozen ? 0 : Math.min(illumination, 1)));
    pause.classList.toggle("compact", progress > 0.15 || distance / 0.84 > height + 20);
    let nearest = 0;
    positions.forEach((ratio, index) => {
      if (Math.abs(ratio) < Math.abs(positions[nearest])) nearest = index;
      const enter = ease(clamp((ratio - 0.06) / 0.66));
      const exit = ease(clamp((-ratio - 0.16) / 0.57));
      const card = cards[index];
      const t = frozen ? 0 : (enter - exit) * (compact.matches ? 0.28 : 0.82);
      const direction = index < links.length ? 1 : -1;
      card.style.setProperty("--fly", String(t * direction));
      card.style.setProperty("--depth", String(Math.abs(t)));
      card.style.setProperty("--lift", String(t));
      card.style.setProperty("--reveal", String(frozen ? 1 : 1 - 0.92 * Math.abs(t)));
    });
    links.forEach((link, i) => {
      if (i === Math.min(nearest, links.length - 1)) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
    if (process) {
      const index = Math.max(0, nearest - links.length);
      process.dataset.step = String(index);
      process.style.setProperty(
        "--spread",
        String(frozen ? 1 : ease(clamp(1.24 - positions[links.length]))),
      );
    }
  }
  function animation(now: number) {
    raf = 0;
    if (document.hidden) return;
    if (dirty) update();
    const moving = !frozen && !drag;
    if (dirty || now - painted >= (progress > 0.99 ? 40 : compact.matches ? 31 : 15)) {
      if (moving) time += Math.min(50, now - last) / 1000;
      last = painted = now;
      const phase = time;
      const turn = Math.sin(phase * 0.63) * 0.28;
      const offset = Math.sin(phase * 1.15) * (9 - 5 * progress);
      canvas.style.transform = "translateY(" + offset + "px)";
      renderer?.draw(
        0.32 + turn + yaw * (1 - progress) + (frozen ? 0 : progress * 0.34),
        -0.08 + pitch * (1 - progress) + Math.sin(phase * 0.48) * 0.09,
        phase,
      );
      dirty = false;
    }
    if (moving && renderer) raf = requestAnimationFrame(animation);
  }
  function request() {
    dirty = true;
    if (!raf) raf = requestAnimationFrame(animation);
  }
  function sync() {
    layer.toggleAttribute("data-webgl", !!renderer);
    slot?.setAttribute(
      "aria-label",
      renderer
        ? "Meridian Digital shield. Drag or use arrow keys to rotate."
        : "Meridian Digital shield",
    );
    document.body.classList.toggle("motion-paused", frozen);
    pause.setAttribute("aria-label", frozen ? "Play animations" : "Pause animations");
    slot?.setAttribute("tabindex", renderer ? "0" : "-1");
    if (slot) slot.style.cursor = renderer ? "grab" : "default";
    request();
  }
  pause.addEventListener(
    "click",
    () => {
      frozen = !frozen;
      document.body.toggleAttribute("data-still", frozen);
      sync();
    },
    options,
  );
  reduced.addEventListener(
    "change",
    () => {
      frozen = reduced.matches;
      sync();
    },
    options,
  );
  canvas.addEventListener(
    "webglcontextlost",
    (e) => {
      e.preventDefault();
      renderer = undefined;
      sync();
    },
    options,
  );
  canvas.addEventListener(
    "webglcontextrestored",
    () => {
      renderer = createRenderer(canvas);
      sync();
    },
    options,
  );
  function bindDrag(slot: HTMLElement, options: { signal: AbortSignal }) {
    slot?.addEventListener(
      "pointerdown",
      (e) => {
        if (!renderer || !e.isPrimary || e.button !== 0) return;
        slot.setPointerCapture(e.pointerId);
        drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
        request();
      },
      options,
    );
    slot?.addEventListener(
      "pointermove",
      (e) => {
        if (!drag || drag.id !== e.pointerId) return;
        yaw += (e.clientX - drag.x) * 0.009;
        pitch = Math.max(-0.8, Math.min(0.8, pitch + (e.clientY - drag.y) * 0.007));
        drag.x = e.clientX;
        drag.y = e.clientY;
        request();
      },
      options,
    );
    slot?.addEventListener(
      "lostpointercapture",
      () => {
        drag = undefined;
        request();
      },
      options,
    );
    slot?.addEventListener(
      "keydown",
      (e) => {
        if (!e.key.startsWith("Arrow")) return;
        e.preventDefault();
        if (e.key === "ArrowRight") yaw += 0.18;
        if (e.key === "ArrowLeft") yaw -= 0.18;
        if (e.key === "ArrowUp") pitch -= 0.16;
        if (e.key === "ArrowDown") pitch += 0.16;
        request();
      },
      options,
    );
  }
  const observer = new ResizeObserver(measure);
  let targetEvents = new AbortController();
  // The router can commit the new path before its outlet has rendered.
  // Follow the actual hero element so the same WebGL scene survives those swaps.
  function bindPage() {
    const current = document.querySelector<HTMLElement>(".shield-target");
    if (current === slot) return;
    targetEvents.abort();
    targetEvents = new AbortController();
    drag = undefined;
    yaw = pitch = 0;
    if (slot) observer.unobserve(slot);
    if (hero) observer.unobserve(hero);
    slot = current;
    hero = document.querySelector<HTMLElement>(".home-hero");
    cards = Array.from(document.querySelectorAll<HTMLElement>(".board-slot"));
    links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".chapter-index a"));
    process = document.querySelector<HTMLElement>(".process-chapter");
    if (slot) {
      observer.observe(slot);
      bindDrag(slot, { signal: targetEvents.signal });
    }
    if (hero) observer.observe(hero);
    measure();
    sync();
  }
  const routes = new MutationObserver(bindPage);
  routes.observe(document.querySelector("main")!, { childList: true });
  observer.observe(document.body);
  bindPage();
  window.addEventListener("resize", measure, options);
  window.addEventListener("scroll", request, { ...options, passive: true });
  document.addEventListener("visibilitychange", request, options);
  measure();
  sync();
  return () => {
    events.abort();
    targetEvents.abort();
    routes.disconnect();
    observer.disconnect();
    cancelAnimationFrame(raf);
    renderer?.dispose();
  };
}
