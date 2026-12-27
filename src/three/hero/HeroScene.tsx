import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import { MathUtils, NeutralToneMapping, Vector3, type Group, type Mesh, type PerspectiveCamera } from 'three';
import { CoreLayer, DataLayer, HALF, InterfaceLayer, OrchestrationLayer } from './layers';
import { sceneColors, useMaterials } from './materials';
import type { HeroMode, HeroStage } from './stage';
import { LAYER_COUNT, activeLayerAt, explodeAt } from './timeline';

const LAYERS = [InterfaceLayer, OrchestrationLayer, CoreLayer, DataLayer];
const PITCH = 0.6;
const GAP = 0.78;
const FOCUS_SPREAD = 0.14;
const POST = 1.05;
const FOV = 20;
const ELEVATION = MathUtils.degToRad(27);
const CUBE_WIDTH = 3.6;
const MOBILE_INTRO_BOTTOM = 396;
const MOBILE_LABEL_HEIGHT = 208;

/** Kare hızından bağımsız yumuşatma. */
const damp = (from: number, to: number, rate: number, dt: number) => MathUtils.lerp(from, to, 1 - Math.exp(-rate * dt));

/** Küpün ekrandaki yeri ve ölçeği. x, y: tuvalin oranı; height: görünen dünya yüksekliği. */
function framing(mode: HeroMode, open: number, width: number, height: number) {
  if (mode === 'mobile') {
    // Kapalıyken tanıtım metninin altı, açıkken üst menü ile etiket arası boştur.
    const top = MathUtils.lerp(MOBILE_INTRO_BOTTOM, 76, open);
    const bottom = height - MathUtils.lerp(16, MOBILE_LABEL_HEIGHT, open);
    const units = MathUtils.lerp(4, 6.4, open);
    const pixelsPerUnit = Math.min((bottom - top) / units, (0.92 * width) / CUBE_WIDTH);
    return { x: 0.5, y: (top + bottom) / 2 / height, height: height / pixelsPerUnit };
  }
  if (mode === 'static') return { x: 0.5, y: 0.5, height: Math.max(7.4, (height * CUBE_WIDTH) / (0.95 * width)) };
  const fit = (height * CUBE_WIDTH) / (0.5 * width);
  return { x: 0.71, y: 0.53, height: Math.max(MathUtils.lerp(5.4, 7.3, open), fit) };
}

const corner = new Vector3();

function Mechanism({ stage, mode, dark }: { stage: HeroStage; mode: HeroMode; dark: boolean }) {
  const m = useMaterials(dark, mode !== 'mobile');
  const root = useRef<Group>(null);
  const layers = useRef<(Group | null)[]>([]);
  const posts = useRef<Group>(null);
  const still = mode === 'static';
  const focus = useMemo(() => Array.from({ length: LAYER_COUNT }, () => ({ current: 0 })), []);
  const pose = useRef({ progress: still ? 1 : stage.progress, spin: 0, tilt: 0 });
  const camera = useThree((s) => s.camera) as PerspectiveCamera;

  // Tuvalin üstünde metin olduğundan imleci pencereden izliyoruz.
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (mode !== 'desktop') return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mode]);

  useFrame(({ size }, rawDt) => {
    if (!root.current || !posts.current) return;
    const dt = Math.min(rawDt, 0.05);
    const s = pose.current;
    s.progress = still ? 1 : damp(s.progress, stage.progress, 9, dt);
    s.spin = damp(s.spin, pointer.current.x * 0.07, 4, dt);
    s.tilt = damp(s.tilt, pointer.current.y * 0.035, 4, dt);

    const open = explodeAt(s.progress);
    const active = still ? -1 : activeLayerAt(stage.progress);
    const pitch = PITCH + GAP * open;

    let top = 0;
    let bottom = 0;
    for (let i = 0; i < LAYER_COUNT; i++) {
      const f = focus[i]!;
      f.current = damp(f.current, active === i ? 1 : 0, 6, dt);
    }
    for (let i = 0; i < LAYER_COUNT; i++) {
      const layer = layers.current[i];
      if (!layer) continue;
      // Öne çıkan katmanın üstündekiler yukarı, altındakiler aşağı açılır.
      let spread = 0;
      for (let k = 0; k < LAYER_COUNT; k++) spread += Math.sign(k - i) * focus[k]!.current * FOCUS_SPREAD;
      layer.position.y = ((LAYER_COUNT - 1) / 2 - i) * pitch + spread - PITCH / 2;
      if (i === 0) top = layer.position.y + 0.44;
      if (i === LAYER_COUNT - 1) bottom = layer.position.y - 0.08;
    }
    posts.current.children.forEach((child) => {
      const post = child as Mesh;
      post.scale.y = top - bottom;
      post.position.y = (top + bottom) / 2;
    });

    root.current.rotation.y = MathUtils.lerp(-0.62, -0.98, s.progress) + s.spin;

    const view = framing(mode, open, size.width, size.height);
    const distance = view.height / (2 * Math.tan(MathUtils.degToRad(FOV / 2)));
    const elevation = ELEVATION + s.tilt;
    camera.position.set(0, Math.sin(elevation) * distance, Math.cos(elevation) * distance);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(
      size.width,
      size.height,
      (0.5 - view.x) * size.width,
      (0.5 - view.y) * size.height,
      size.width,
      size.height,
    );

    if (mode === 'desktop') placeLabels(size.width, size.height);
  });

  /** HTML etiketleri, katmanın ekranda en solda kalan köşesinin hizasına taşır. */
  function placeLabels(width: number, height: number) {
    camera.updateMatrixWorld();
    root.current!.updateMatrixWorld(true);
    // Yazmadan önce tek ölçüm: her karede yeniden yerleşim hesabı tetiklenmez.
    const lineStart = (stage.labels[0]?.getBoundingClientRect().right ?? 0) + 16;
    layers.current.forEach((layer, i) => {
      const label = stage.labels[i];
      const line = stage.lines[i];
      if (!layer || !label || !line) return;
      let x = Infinity;
      let y = 0;
      for (const [cx, cz] of [[-1, -1], [-1, 1], [1, -1], [1, 1]] as const) {
        corner.set(cx * HALF * 0.96, 0.18, cz * HALF * 0.96).applyMatrix4(layer.matrixWorld).project(camera);
        if (corner.x < x) ({ x, y } = corner);
      }
      const px = ((x + 1) / 2) * width;
      const py = ((1 - y) / 2) * height;
      label.style.transform = `translateY(${py.toFixed(1)}px) translateY(-50%)`;
      line.setAttribute('x1', lineStart.toFixed(1));
      line.setAttribute('x2', px.toFixed(1));
      line.setAttribute('y1', py.toFixed(1));
      line.setAttribute('y2', py.toFixed(1));
    });
  }

  return (
    <group ref={root}>
      {LAYERS.map((Layer, i) => (
        <group key={i} ref={(group) => void (layers.current[i] = group)}>
          <Layer m={m} focus={focus[i]!} still={still} />
        </group>
      ))}
      <group ref={posts}>
        {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([x, z]) => (
          <mesh key={`${x}${z}`} material={m.brass} position={[x! * POST, 0, z! * POST]}>
            <cylinderGeometry args={[0.035, 0.035, 1, 20]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Studio({ dark, shadows }: { dark: boolean; shadows: boolean }) {
  const colors = sceneColors[dark ? 'dark' : 'light'];
  return (
    <>
      <color attach="background" args={[colors.background]} />
      <directionalLight
        position={[4, 8, 5]}
        color={colors.key}
        intensity={dark ? 1.3 : 1.9}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[-6, 2, -4]} color={colors.rim} intensity={dark ? 2.4 : 1.2} />
      <Environment key={String(dark)} frames={1} resolution={128} environmentIntensity={dark ? 0.75 : 0.9}>
        {/* Boş ortam siyah yansır ve metalleri karartır; nötr bir stüdyo duvarı veriyoruz. */}
        <color attach="background" args={[colors.wall]} />
        <Lightformer form="rect" intensity={3.2} position={[0, 6, 2]} scale={[9, 6, 1]} />
        <Lightformer form="rect" intensity={2.6} position={[6, 2, 4]} scale={[5, 5, 1]} />
        <Lightformer form="rect" color={colors.rim} intensity={2.4} position={[-6, 2, -3]} scale={[5, 5, 1]} />
        {/* Kamera yukarıdan baktığı için yatay yüzeyler arka duvarı yansıtır. */}
        <Lightformer form="rect" color="#fff3df" intensity={dark ? 1.6 : 1.9} position={[1, 3.4, -6]} scale={[9, 4, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[-3, 3, 7]} scale={[4, 6, 1]} />
      </Environment>
    </>
  );
}

export default function HeroScene({ stage, mode, dark, visible }: { stage: HeroStage; mode: HeroMode; dark: boolean; visible: boolean }) {
  const [dprCap, setDprCap] = useState(mode === 'mobile' ? 1.5 : 1.75);
  const frameloop = mode === 'static' ? 'demand' : visible ? 'always' : 'never';
  return (
    <Canvas
      aria-hidden="true"
      frameloop={frameloop}
      dpr={[1, dprCap]}
      shadows={mode === 'mobile' ? false : 'percentage'}
      camera={{ fov: FOV, near: 1, far: 80 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = NeutralToneMapping;
        gl.transmissionResolutionScale = 0.5;
      }}
      style={{ pointerEvents: 'none' }}
    >
      {mode !== 'static' && (
        // 52 FPS altında çözünürlük kademeli iner; yeniden yükselmez, böylece görüntü gidip gelmez.
        <PerformanceMonitor
          ms={200}
          iterations={5}
          bounds={() => [52, 60]}
          onDecline={() => setDprCap((dpr) => Math.max(1, dpr - 0.25))}
        />
      )}
      <Studio dark={dark} shadows={mode !== 'mobile'} />
      <Mechanism key={mode} stage={stage} mode={mode} dark={dark} />
    </Canvas>
  );
}
