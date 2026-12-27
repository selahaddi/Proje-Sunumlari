import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef, type RefObject } from 'react';
import { BoxGeometry, CylinderGeometry, EdgesGeometry, MathUtils, Object3D, type Group, type InstancedMesh, type Mesh } from 'three';
import { gear, meshAngle, slab } from './geometry';
import type { Materials } from './materials';

export const HALF = 1.2;
const CORNER = 0.2;

export interface LayerProps {
  m: Materials;
  /** Katman öne çıktıkça 0 → 1; mekanizma hızını belirler. */
  focus: RefObject<number>;
  still: boolean;
}

function Trim({ m, y = 0 }: { m: Materials; y?: number }) {
  const geometry = useMemo(() => slab(HALF + 0.012, CORNER + 0.012, 0.035, 0.008, HALF - 0.05), []);
  return <mesh geometry={geometry} material={m.brass} position-y={y} />;
}

/** Cam plaka üzerinde bir arayüz yerleşimi ve onun 3B görünümünde dönen küp. */
export function InterfaceLayer({ m, focus, still }: LayerProps) {
  const plate = useMemo(() => slab(HALF, CORNER, 0.36), []);
  const tile = useMemo(() => new BoxGeometry(1, 1, 1), []);
  const edges = useMemo(() => new EdgesGeometry(new BoxGeometry(0.34, 0.34, 0.34)), []);
  const model = useRef<Group>(null);
  useFrame((_, dt) => {
    if (model.current && !still) model.current.rotation.y += dt * (0.25 + focus.current * 0.9);
  });
  const tiles: [x: number, z: number, w: number, d: number, accent?: boolean][] = [
    [0, -0.84, 1.6, 0.16],
    [-0.62, 0.12, 0.36, 1.5],
    [0.2, 0.72, 0.42, 0.3, true],
    [0.68, 0.72, 0.42, 0.3],
  ];
  return (
    <>
      <mesh geometry={plate} material={m.glass} />
      <Trim m={m} />
      {tiles.map(([x, z, w, d, accent]) => (
        <mesh
          key={`${x}${z}`}
          geometry={tile}
          material={accent ? m.signal : m.ceramic}
          position={[x, 0.38, z]}
          scale={[w, 0.04, d]}
          castShadow
        />
      ))}
      <mesh geometry={tile} material={m.ceramicDeep} position={[0.44, 0.37, -0.1]} scale={[0.9, 0.02, 1.02]} />
      <group ref={model} position={[0.44, 0.58, -0.1]} rotation-y={0.5}>
        <mesh geometry={tile} material={m.ceramic} scale={0.26} castShadow />
        <lineSegments geometry={edges}>
          <lineBasicMaterial color="#c29a57" />
        </lineSegments>
      </group>
    </>
  );
}

const TOOLS = 31;
const TOOL_STEP = (Math.PI * 2) / TOOLS;

/** 31 pim = 31 araç. Kol, seçilen aracın üzerine adım adım gider. */
export function OrchestrationLayer({ m, focus, still }: LayerProps) {
  const plate = useMemo(() => slab(HALF, CORNER, 0.16), []);
  const pin = useMemo(() => new CylinderGeometry(0.032, 0.042, 0.2, 14), []);
  const pins = useRef<InstancedMesh>(null);
  const arm = useRef<Group>(null);
  const clock = useRef({ wait: 0, tool: 0 });

  useLayoutEffect(() => {
    const dummy = new Object3D();
    for (let i = 0; i < TOOLS; i++) {
      dummy.position.set(Math.cos(i * TOOL_STEP) * 0.84, 0.26, -Math.sin(i * TOOL_STEP) * 0.84);
      dummy.updateMatrix();
      pins.current!.setMatrixAt(i, dummy.matrix);
    }
    pins.current!.instanceMatrix.needsUpdate = true;
    pins.current!.computeBoundingSphere();
  }, []);

  useFrame((_, dt) => {
    if (still || !arm.current) return;
    const c = clock.current;
    c.wait += dt * (0.6 + focus.current);
    if (c.wait > 1.1) {
      c.wait = 0;
      c.tool += 7; // 31 asal olduğundan 7'şer adım bütün araçları gezer.
    }
    arm.current.rotation.y = MathUtils.lerp(arm.current.rotation.y, c.tool * TOOL_STEP, 1 - Math.exp(-6 * dt));
  });

  return (
    <>
      <mesh geometry={plate} material={m.petrol} />
      <Trim m={m} />
      <instancedMesh ref={pins} args={[pin, m.brass, TOOLS]} castShadow />
      <mesh material={m.ceramic} position-y={0.24} castShadow>
        <cylinderGeometry args={[0.3, 0.34, 0.17, 48]} />
      </mesh>
      <mesh material={m.brass} position-y={0.4}>
        <cylinderGeometry args={[0.1, 0.1, 0.18, 32]} />
      </mesh>
      <group ref={arm} position-y={0.42}>
        <mesh material={m.metal} position-x={0.42} castShadow>
          <boxGeometry args={[0.86, 0.045, 0.07]} />
        </mesh>
        <mesh material={m.signal} position={[0.84, -0.005, 0]}>
          <cylinderGeometry args={[0.062, 0.062, 0.08, 24]} />
        </mesh>
      </group>
    </>
  );
}

const MODULE = 0.048;
const MAIN = { teeth: 24, x: -0.26, z: -0.26 };
const FOLLOWERS = [
  { teeth: 12, phi: -Math.PI / 4 },
  { teeth: 8, phi: -Math.PI * 0.56 },
].map((g) => {
  const distance = ((MAIN.teeth + g.teeth) * MODULE) / 2;
  // XZ'ye yatırılan şekilde açı +x'ten -z'ye doğru büyür.
  return { ...g, x: MAIN.x + Math.cos(g.phi) * distance, z: MAIN.z - Math.sin(g.phi) * distance };
});

/** Seramik gövdede gerçekten kavrayan dişliler ve doğrulama kilidi. */
export function CoreLayer({ m, focus, still }: LayerProps) {
  const body = useMemo(() => slab(HALF, CORNER, 0.46, 0.03, 0.93), []);
  const floor = useMemo(() => slab(0.96, CORNER, 0.1, 0), []);
  const mainGear = useMemo(() => gear(MAIN.teeth, MODULE, 0.16, 0.1), []);
  const followerGears = useMemo(() => FOLLOWERS.map((g) => gear(g.teeth, MODULE, 0.16, 0.05)), []);
  const main = useRef<Mesh>(null);
  const followers = useRef<(Mesh | null)[]>([]);
  const angle = useRef(0);

  useFrame((_, dt) => {
    if (!still) angle.current += dt * (0.12 + focus.current * 0.5);
    if (main.current) main.current.rotation.y = angle.current;
    FOLLOWERS.forEach((g, i) => {
      const mesh = followers.current[i];
      if (mesh) mesh.rotation.y = meshAngle(angle.current, MAIN.teeth, g.teeth, g.phi);
    });
  });

  return (
    <>
      <mesh geometry={body} material={m.ceramic} castShadow receiveShadow />
      <mesh geometry={floor} material={m.ceramicDeep} receiveShadow />
      <Trim m={m} />
      <mesh ref={main} geometry={mainGear} material={m.brass} position={[MAIN.x, 0.16, MAIN.z]} castShadow />
      <mesh material={m.metal} position={[MAIN.x, 0.25, MAIN.z]}>
        <cylinderGeometry args={[0.09, 0.09, 0.3, 32]} />
      </mesh>
      {FOLLOWERS.map((g, i) => (
        <group key={g.teeth}>
          <mesh
            ref={(mesh) => void (followers.current[i] = mesh)}
            geometry={followerGears[i]}
            material={m.metal}
            position={[g.x, 0.16, g.z]}
            castShadow
          />
          <mesh material={m.brass} position={[g.x, 0.22, g.z]}>
            <cylinderGeometry args={[0.045, 0.045, 0.26, 24]} />
          </mesh>
        </group>
      ))}
      <group position={[0.58, 0.1, -0.56]}>
        <mesh material={m.metal} position-y={0.13} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.26, 40]} />
        </mesh>
        <mesh material={m.brass} position-y={0.27}>
          <cylinderGeometry args={[0.12, 0.12, 0.03, 32]} />
        </mesh>
        <mesh material={m.ceramicDeep} position-y={0.285}>
          <boxGeometry args={[0.03, 0.012, 0.15]} />
        </mesh>
      </group>
    </>
  );
}

const CARDS = 4;

/** Üç veri diski ve ray üzerinde kendi kendine ilerleyen belgeler. */
export function DataLayer({ m, focus, still }: LayerProps) {
  const plate = useMemo(() => slab(HALF, CORNER, 0.2), []);
  const cards = useRef<(Group | null)[]>([]);
  const travel = useRef(0.1);

  useFrame((_, dt) => {
    if (!still) travel.current += dt * (0.05 + focus.current * 0.13);
    cards.current.forEach((card, i) => {
      if (!card) return;
      const t = (travel.current + i / CARDS) % 1;
      card.position.x = MathUtils.lerp(-0.86, 0.86, t);
      card.scale.setScalar(Math.min(1, t * 9, (1 - t) * 9) || 0.001);
    });
  });

  return (
    <>
      <mesh geometry={plate} material={m.metal} receiveShadow />
      <Trim m={m} />
      {[-0.62, 0, 0.62].map((x, i) => (
        <group key={x} position={[x, 0.2, -0.42]}>
          {[0, 1, 2].map((k) => (
            <mesh key={k} material={k === 1 && i === 1 ? m.signal : m.ceramic} position-y={0.05 + k * 0.105} castShadow>
              <cylinderGeometry args={[0.26, 0.26, 0.08, 48]} />
            </mesh>
          ))}
          <mesh material={m.brass} position-y={0.165}>
            <cylinderGeometry args={[0.05, 0.05, 0.34, 24]} />
          </mesh>
        </group>
      ))}
      {[0.3, 0.72].map((z) => (
        <mesh key={z} material={m.brass} position={[0, 0.225, z]}>
          <boxGeometry args={[1.86, 0.05, 0.035]} />
        </mesh>
      ))}
      {Array.from({ length: CARDS }, (_, i) => (
        <group key={i} ref={(group) => void (cards.current[i] = group)} position={[0, 0.265, 0.51]}>
          <mesh material={m.ceramic} castShadow>
            <boxGeometry args={[0.28, 0.03, 0.42]} />
          </mesh>
          {[-0.1, 0, 0.1].map((z) => (
            <mesh key={z} material={z ? m.ceramicDeep : m.signal} position={[0, 0.018, z]}>
              <boxGeometry args={[0.18, 0.006, 0.03]} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
}
