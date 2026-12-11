"use client";

import { useEffect, useRef } from "react";

// A WebGL field of vertical light rays rising from the floor, blue at the edges and warm in the middle.
// It follows the pointer a little, pauses off-screen and draws one still frame under reduced motion.

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 r; uniform float t; uniform vec2 m;
float h(float n){return fract(sin(n)*43758.5453);}
float noise(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}
void main(){
  vec2 uv=gl_FragCoord.xy/r; float ar=r.x/r.y;
  vec2 q=vec2((uv.x-.5)*ar,uv.y);
  float mx=(m.x-.5)*ar*.35;
  // many thin rays with their own speed and brightness
  float rays=0.;
  for(int i=0;i<3;i++){
    float fi=float(i);
    float x=(q.x-mx*(.4+fi*.3))*(22.+fi*19.);
    float n=noise(x+t*(.15+fi*.07))*noise(x*.37-t*.11+fi*7.);
    rays+=pow(max(n,0.),3.+fi)*(1.2-fi*.3);
  }
  // rise from the floor, strongest in the middle
  float floorGlow=exp(-uv.y*2.6);
  float dx=q.x-mx*.6; float centre=exp(-dx*dx*1.6);
  float a=rays*floorGlow*(.3+centre*.85);
  // a bright floor line and a soft halo
  float ly=(uv.y-.035)*30.; float line=exp(-ly*ly)*centre*.6;
  float halo=exp(-length(vec2((q.x-mx)*.7,(uv.y-.05)*1.6))*2.2)*.55;
  vec3 blue=vec3(.18,.42,1.); vec3 warm=vec3(1.,.64,.39);
  vec3 col=mix(blue,warm,clamp(centre*1.2-uv.y*.6,0.,1.));
  vec3 c=col*a*1.6+warm*line+mix(blue,warm,.55)*halo*.6;
  // fade into the page at the top
  c*=smoothstep(1.,.25,uv.y);
  gl_FragColor=vec4(vec3(.043,.051,.071)+c,1.);
}`;

export default function LightField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl || gl.isContextLost()) {
      canvas.dataset.fallback = "1";
      return;
    }
    delete canvas.dataset.fallback;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.dataset.fallback = "1";
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");
    const uM = gl.getUniformLocation(prog, "m");

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };
    let visible = true;
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr * 0.75));
      canvas.height = Math.max(1, Math.floor(h * dpr * 0.75));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const draw = (now: number) => {
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, reduce ? 12 : (now - start) / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      if (visible && !document.hidden) draw(now);
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (reduce) draw(0);
    else {
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }
    canvas.dataset.ready = "1";
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      // keep the context alive: React may run this effect again on the same canvas
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
      delete canvas.dataset.ready;
    };
  }, []);

  return (
    <div aria-hidden className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* still fallback under the canvas: shows until WebGL draws, and stays if it cannot */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_100%,rgb(255_164_99/0.35),transparent_70%),radial-gradient(80%_60%_at_50%_100%,rgb(47_107_255/0.35),transparent_75%)]" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100" />
    </div>
  );
}
