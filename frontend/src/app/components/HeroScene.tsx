import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import photo from "../../imports/profile.jpg";

const EMERALD = "#1fc98b";
const DEEP = "#0b4a37";
const GOLD = "#e8b84c";
const DARK = "#1b4a39";

type Pointer = MutableRefObject<{ x: number; y: number }>;
type V3 = [number, number, number];

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const [x, y] = [-w / 2, -h / 2];
  s.moveTo(x + r, y).lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
}

const Gold = () => <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.28} />;
const Emerald = () => <meshStandardMaterial color={EMERALD} metalness={0.35} roughness={0.3} />;
const Glass = ({ opacity = 0.5 }: { opacity?: number }) => (
  <meshStandardMaterial color="#bff3dd" metalness={0.1} roughness={0.12} transparent opacity={opacity} />
);

/* ---------- Shader effects ---------- */

const auroraShader = {
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `
    varying vec2 vUv; uniform float uTime; uniform vec2 uPointer; uniform float uFocus;
    float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
    float fbm(vec2 p){ float v=0.,a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=.5; } return v; }
    void main(){
      vec2 p=vUv*vec2(3.,2.);
      float n=fbm(p+fbm(p+uTime*.06)+vec2(uTime*.03,0.));
      vec2 c=vUv-vec2(uFocus,.52)-uPointer*.03;
      float glow=smoothstep(.62,0.,length(c*vec2(1.25,1.)));
      vec3 col=mix(vec3(.02,.24,.17),vec3(.08,.62,.42),n)*glow;
      col+=vec3(.75,.52,.16)*pow(n,4.)*glow*1.1;
      vec2 e=smoothstep(0.,.18,vUv)*smoothstep(0.,.18,1.-vUv);
      gl_FragColor=vec4(col,glow*(.35+n*.5)*e.x*e.y);
    }`,
};

function Aurora({ clock, pointer, wide }: { clock: MutableRefObject<number>; pointer: Pointer; wide: boolean }) {
  const { viewport } = useThree();
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPointer: { value: new THREE.Vector2() }, uFocus: { value: 0.5 } }), []);
  useFrame(() => {
    uniforms.uTime.value = clock.current;
    uniforms.uPointer.value.set(pointer.current.x, pointer.current.y);
    uniforms.uFocus.value = wide ? 0.72 : 0.5;
  });
  // At z = -4 the view is wider than at the origin, hence the scale factor.
  return (
    <mesh position={[0, 0, -4]} scale={[viewport.width * 1.46, viewport.height * 1.46, 1]}>
      <planeGeometry />
      <shaderMaterial {...auroraShader} uniforms={uniforms} transparent depthWrite={false} />
    </mesh>
  );
}

const particleShader = {
  vertexShader: `
    attribute float aSeed; uniform float uTime; uniform float uSize; varying float vSeed; varying float vFade;
    void main(){
      vec3 p=position; p.y=mod(p.y+uTime*(.05+aSeed*.1)+4.,8.)-4.; p.x+=sin(uTime*.3+aSeed*40.)*.15;
      vSeed=aSeed; vFade=(.45+.55*sin(uTime*(.6+aSeed)+aSeed*50.))*smoothstep(4.,3.,abs(p.y));
      vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=uSize*(.5+aSeed)/-mv.z;
    }`,
  fragmentShader: `
    varying float vSeed; varying float vFade;
    void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,0.,d);
      gl_FragColor=vec4(mix(vec3(.2,.85,.6),vec3(.95,.76,.35),step(.72,vSeed)),a*a*vFade*.9); }`,
};

function Particles({ count, clock }: { count: number; clock: MutableRefObject<number> }) {
  const { viewport, size } = useThree();
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uSize: { value: 1 } }), []);
  const [positions, seeds] = useMemo(() => {
    const p = new Float32Array(count * 3);
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      p.set([(Math.random() - 0.5) * 14, (Math.random() - 0.5) * 8, Math.random() * 5 - 3], i * 3);
      s[i] = Math.random();
    }
    return [p, s];
  }, [count]);
  useFrame(() => {
    uniforms.uTime.value = clock.current;
    uniforms.uSize.value = (size.height / viewport.height) * 0.7;
  });
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial {...particleShader} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/* ---------- Objects ---------- */

const extrude = (depth: number, bevel = 0.02) => ({ depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3 });

function PhotoCard({ onReady }: { onReady: () => void }) {
  const texture = useLoader(THREE.TextureLoader, photo);
  const { gl } = useThree();
  const face = useMemo(() => {
    const geo = new THREE.ShapeGeometry(roundedRect(2, 2.5, 0.14), 12);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / 2 + 0.5, pos.getY(i) / 2.5 + 0.5);
    return geo;
  }, []);
  const frame = useMemo(() => new THREE.ExtrudeGeometry(roundedRect(2.08, 2.58, 0.17), extrude(0.08)), []);
  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = gl.capabilities.getMaxAnisotropy();
    texture.needsUpdate = true;
    onReady();
  }, [texture, gl, onReady]);
  return (
    <group>
      <mesh geometry={frame} position={[0, 0, -0.12]}><Gold /></mesh>
      <mesh geometry={face} position={[0, 0, 0.01]}><meshBasicMaterial map={texture} toneMapped={false} /></mesh>
    </group>
  );
}

function Rod({ from, to, r = 0.018, children }: { from: V3; to: V3; r?: number; children: ReactNode }) {
  const { mid, quat, len } = useMemo(() => {
    const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
    const dir = b.clone().sub(a);
    return {
      mid: a.clone().add(b).multiplyScalar(0.5),
      len: dir.length(),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()),
    };
  }, [from, to]);
  return <mesh position={mid} quaternion={quat}><capsuleGeometry args={[r, len, 4, 10]} />{children}</mesh>;
}

/** Code: </> */
function CodeMark() {
  const strokes: [V3, V3][] = [
    [[-0.28, 0.24, 0], [-0.52, 0, 0]], [[-0.52, 0, 0], [-0.28, -0.24, 0]],
    [[0.1, 0.32, 0], [-0.1, -0.32, 0]],
    [[0.28, 0.24, 0], [0.52, 0, 0]], [[0.52, 0, 0], [0.28, -0.24, 0]],
  ];
  return <>{strokes.map(([a, b], i) => <Rod key={i} from={a} to={b} r={0.055}><Gold /></Rod>)}</>;
}

/** AI: a small layered network */
const LAYERS: V3[][] = [
  [[-0.5, 0.3, 0], [-0.5, 0, 0], [-0.5, -0.3, 0]],
  [[0, 0.42, 0.12], [0, 0.14, -0.12], [0, -0.14, 0.12], [0, -0.42, -0.12]],
  [[0.5, 0.18, 0], [0.5, -0.18, 0]],
];
function NeuralNet() {
  const links = LAYERS.slice(1).flatMap((layer, l) => layer.flatMap((b) => LAYERS[l].map((a) => [a, b] as [V3, V3])));
  return (
    <>
      {links.map(([a, b], i) => <Rod key={i} from={a} to={b} r={0.007}><Glass opacity={0.55} /></Rod>)}
      {LAYERS.flatMap((layer, l) => layer.map((p, i) => (
        <mesh key={`${l}${i}`} position={p}><sphereGeometry args={[0.085, 20, 20]} />{l === 1 ? <Gold /> : <Emerald />}</mesh>
      )))}
    </>
  );
}

function Database() {
  return (
    <>
      {[0.3, 0, -0.3].map((y) => (
        <group key={y} position={[0, y, 0]}>
          <mesh><cylinderGeometry args={[0.36, 0.36, 0.22, 40]} /><Emerald /></mesh>
          <mesh position={[0, -0.13, 0]}><cylinderGeometry args={[0.32, 0.32, 0.05, 40]} /><Gold /></mesh>
        </group>
      ))}
    </>
  );
}

function Cloud() {
  const puffs: [V3, number][] = [[[-0.34, -0.06, 0], 0.22], [[-0.08, 0.12, 0.02], 0.3], [[0.24, 0.02, 0], 0.25], [[0.46, -0.1, 0], 0.17]];
  return (
    <>
      {puffs.map(([p, r], i) => (
        <mesh key={i} position={p}><sphereGeometry args={[r, 28, 28]} /><meshStandardMaterial color="#d9f5ea" roughness={0.45} metalness={0.1} /></mesh>
      ))}
      <mesh position={[0.05, -0.18, 0]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.1, 0.9, 6, 16]} /><meshStandardMaterial color="#d9f5ea" roughness={0.45} metalness={0.1} /></mesh>
    </>
  );
}

function Terminal() {
  const panel = useMemo(() => new THREE.ExtrudeGeometry(roundedRect(1.15, 0.78, 0.08), extrude(0.06, 0.012)), []);
  const lines: [number, number, string][] = [[0.34, 0.12, GOLD], [0.62, 0, EMERALD], [0.46, -0.12, "#bff3dd"], [0.26, -0.24, EMERALD]];
  return (
    <>
      <mesh geometry={panel}><meshStandardMaterial color={DARK} metalness={0.5} roughness={0.35} /></mesh>
      {[GOLD, EMERALD, "#bff3dd"].map((c, i) => (
        <mesh key={c} position={[-0.47 + i * 0.1, 0.29, 0.08]}><sphereGeometry args={[0.028, 12, 12]} /><meshBasicMaterial color={c} /></mesh>
      ))}
      {lines.map(([w, y, c]) => (
        <mesh key={y} position={[-0.47 + w / 2, y, 0.08]}><boxGeometry args={[w, 0.045, 0.012]} /><meshBasicMaterial color={c} /></mesh>
      ))}
    </>
  );
}

function Chip() {
  const body = useMemo(() => new THREE.ExtrudeGeometry(roundedRect(0.62, 0.62, 0.07), extrude(0.08)), []);
  const pins = [-0.2, 0, 0.2];
  return (
    <>
      <mesh geometry={body}><meshStandardMaterial color={DEEP} metalness={0.5} roughness={0.35} /></mesh>
      <mesh position={[0, 0, 0.12]}><boxGeometry args={[0.3, 0.3, 0.05]} /><Gold /></mesh>
      {pins.flatMap((o) => ([[o, 0.38, 0], [o, -0.38, 0], [0.38, o, 1], [-0.38, o, 1]] as V3[]).map(([x, y, side]) => (
        <mesh key={`${x}${y}`} position={[x, y, 0.04]}><boxGeometry args={side ? [0.14, 0.05, 0.03] : [0.05, 0.14, 0.03]} /><Gold /></mesh>
      )))}
    </>
  );
}

/** Drifts and slowly turns its content around a fixed anchor. */
function Floating({ at, scale = 1, phase, turn = 0.35, clock, children }: {
  at: V3; scale?: number; phase: number; turn?: number; clock: MutableRefObject<number>; children: ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const t = clock.current + phase;
    ref.current?.position.set(at[0] + Math.sin(t * 0.5) * 0.06, at[1] + Math.sin(t * 0.8) * 0.11, at[2]);
    ref.current?.rotation.set(Math.sin(t * 0.6) * 0.22, Math.sin(t * 0.45) * turn * 2, Math.sin(t * 0.5) * 0.08);
  });
  return <group ref={ref} scale={scale}>{children}</group>;
}

function Rings({ clock }: { clock: MutableRefObject<number> }) {
  const a = useRef<THREE.Group>(null);
  const b = useRef<THREE.Group>(null);
  // Tilted so the near side passes below the face and the far side goes behind the card.
  useFrame(() => {
    a.current?.rotation.set(-1.22, 0.16, clock.current * 0.18);
    b.current?.rotation.set(-1.3, -0.2, -clock.current * 0.13);
  });
  return (
    <>
      <group ref={a}>
        <mesh><torusGeometry args={[2.05, 0.009, 8, 140]} /><meshBasicMaterial color={GOLD} /></mesh>
        <mesh position={[2.05, 0, 0]}><sphereGeometry args={[0.06, 16, 16]} /><meshBasicMaterial color={GOLD} /></mesh>
      </group>
      <group ref={b}>
        <mesh><torusGeometry args={[2.35, 0.006, 8, 140]} /><meshBasicMaterial color={EMERALD} transparent opacity={0.7} /></mesh>
        <mesh position={[-2.35, 0, 0]}><sphereGeometry args={[0.05, 16, 16]} /><meshBasicMaterial color={EMERALD} /></mesh>
      </group>
    </>
  );
}

function Lights({ pointer }: { pointer: Pointer }) {
  const { gl, scene } = useThree();
  const follow = useRef<THREE.PointLight>(null);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.55;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  useFrame(() => follow.current?.position.set(pointer.current.x * 4, pointer.current.y * 3, 3));
  return (
    <>
      <directionalLight position={[3, 5, 5]} intensity={1.8} color="#fff1cf" />
      <pointLight position={[-4, -2, 2]} intensity={18} color="#19c98a" />
      <pointLight ref={follow} intensity={16} color="#8dffd2" />
    </>
  );
}

function World({ wide, still, pointer, drag, dragging, onReady }: {
  wide: boolean; still: boolean; pointer: Pointer; drag: MutableRefObject<number>; dragging: MutableRefObject<boolean>; onReady: () => void;
}) {
  const root = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const clock = useRef(3);
  const scale = wide ? Math.min(1, viewport.width / 9.9) : Math.min(1, viewport.width / 4.9);
  const x = wide ? viewport.width * 0.228 : 0;
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!still) clock.current += dt;
    if (!dragging.current) drag.current *= Math.exp(-dt * 2.2);
    const g = root.current;
    if (!g) return;
    const ease = still ? 1 : 1 - Math.exp(-dt * 5);
    const p = still ? { x: 0, y: 0 } : pointer.current;
    const scroll = still || !wide ? 0 : Math.min(1, window.scrollY / window.innerHeight);
    g.rotation.y += (-0.16 + p.x * 0.3 + drag.current - scroll * 0.7 - g.rotation.y) * ease;
    g.rotation.x += (-p.y * 0.16 + scroll * 0.25 - g.rotation.x) * ease;
    g.position.set(x, scroll * 0.9, -scroll * 2);
  });
  const float = { clock };
  return (
    <>
      <Lights pointer={pointer} />
      <Aurora clock={clock} pointer={pointer} wide={wide} />
      <Particles count={wide ? 260 : 90} clock={clock} />
      <group ref={root} scale={scale}>
        <PhotoCard onReady={onReady} />
        <Rings clock={clock} />
        <Floating at={[-1.65, 1.15, 0.5]} phase={0} {...float}><CodeMark /></Floating>
        <Floating at={[1.7, 1.2, 0.1]} phase={2} {...float}><NeuralNet /></Floating>
        <Floating at={[-1.6, -0.95, 0.8]} phase={4} scale={0.95} {...float}><Terminal /></Floating>
        <Floating at={[1.6, -1.0, 0.6]} phase={6} scale={0.85} {...float}><Database /></Floating>
        <Floating at={[0.35, 1.78, -0.5]} phase={8} scale={0.8} turn={0.15} {...float}><Cloud /></Floating>
        <Floating at={[0.1, -1.72, 0.5]} phase={10} scale={0.72} {...float}><Chip /></Floating>
      </group>
    </>
  );
}

export default function HeroScene({ onReady }: { onReady: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const drag = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const [visible, setVisible] = useState(true);
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 901px)").matches);
  const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 901px)");
    const onQuery = () => setWide(query.matches);
    query.addEventListener("change", onQuery);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: 1 - (e.clientY / window.innerHeight) * 2 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    // Stop rendering once the hero is scrolled away.
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (wrap.current) observer.observe(wrap.current);
    return () => {
      query.removeEventListener("change", onQuery);
      window.removeEventListener("pointermove", onMove);
      observer.disconnect();
    };
  }, []);

  const endDrag = () => { dragging.current = false; };
  return (
    <div
      ref={wrap}
      className="scene-canvas"
      onPointerDown={(e) => { dragging.current = true; lastX.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        drag.current = THREE.MathUtils.clamp(drag.current + (e.clientX - lastX.current) * 0.006, -1.1, 1.1);
        lastX.current = e.clientX;
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Canvas
        dpr={[1, wide ? 1.75 : 1.5]}
        camera={{ position: [0, 0, 9], fov: 35 }}
        frameloop={!visible ? "never" : still ? "demand" : "always"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <World wide={wide} still={still} pointer={pointer} drag={drag} dragging={dragging} onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}
