import { ContactShadows, Edges, OrbitControls } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { MathUtils, NeutralToneMapping, Object3D, type Group, type InstancedMesh } from 'three';
import { StudioLight } from '../shared/StudioLight';
import {
  BACK,
  DEPTH,
  HEIGHT,
  HOLE_DIAMETER,
  HOLE_INSET,
  THICKNESS,
  doorGap,
  holeCount,
  holeHeights,
  shelfHeights,
  shelfWidth,
  type CabinetParams,
} from './model';

const MM = 1 / 400;
const OPEN_ANGLE = 1.75;

export interface CabinetView extends CabinetParams {
  xray: boolean;
  open: boolean;
}

type Box = [x: number, y: number, z: number, w: number, h: number, d: number];

function Panel({ box, color, xray, dark }: { box: Box; color: string; xray: boolean; dark: boolean }) {
  const [x, y, z, w, h, d] = box;
  return (
    <mesh position={[x * MM, y * MM, z * MM]} scale={[w * MM, h * MM, d * MM]}>
      <boxGeometry />
      <meshStandardMaterial
        key={String(xray)}
        color={xray ? '#57a9c4' : color}
        roughness={0.7}
        transparent={xray}
        opacity={xray ? 0.13 : 1}
        depthWrite={!xray}
      />
      <Edges color={xray ? (dark ? '#8fd2ea' : '#1c6e8c') : '#6d4a2d'} />
    </mesh>
  );
}

const hole = new Object3D();

function Holes({ width, xray }: { width: number; xray: boolean }) {
  const mesh = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    let i = 0;
    for (const side of [-1, 1]) {
      for (const z of [DEPTH / 2 - HOLE_INSET, -DEPTH / 2 + HOLE_INSET]) {
        for (const y of holeHeights) {
          // Delik derinliği 13 mm; panelin iç yüzünden başlar.
          hole.position.set(side * (width / 2 - THICKNESS + 6) * MM, (y - HEIGHT / 2) * MM, z * MM);
          hole.rotation.z = Math.PI / 2;
          hole.updateMatrix();
          mesh.current!.setMatrixAt(i++, hole.matrix);
        }
      }
    }
    mesh.current!.instanceMatrix.needsUpdate = true;
    mesh.current!.computeBoundingSphere();
  }, [width]);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, holeCount]}>
      <cylinderGeometry args={[(HOLE_DIAMETER / 2) * MM * 1.5, (HOLE_DIAMETER / 2) * MM * 1.5, 13.4 * MM, 12]} />
      <meshStandardMaterial key={String(xray)} color={xray ? '#d99a3d' : '#3a2616'} roughness={0.5} />
    </instancedMesh>
  );
}

function Cabinet({ width, shelves, xray, open, dark, still }: CabinetView & { dark: boolean; still: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  const doors = useRef<(Group | null)[]>([]);
  const angle = useRef(open ? OPEN_ANGLE : 0);
  useEffect(() => invalidate(), [open, invalidate]);
  useFrame((_, dt) => {
    const target = open ? OPEN_ANGLE : 0;
    angle.current = still ? target : MathUtils.lerp(angle.current, target, 1 - Math.exp(-7 * Math.min(dt, 0.05)));
    if (Math.abs(target - angle.current) < 0.002) angle.current = target;
    else invalidate();
    doors.current.forEach((door, i) => door && (door.rotation.y = (i ? 1 : -1) * angle.current));
  });

  const boxes = useMemo(() => {
    const inner = width - THICKNESS * 2;
    const list: Box[] = [
      [-(width - THICKNESS) / 2, 0, 0, THICKNESS, HEIGHT, DEPTH],
      [(width - THICKNESS) / 2, 0, 0, THICKNESS, HEIGHT, DEPTH],
      [0, (HEIGHT - THICKNESS) / 2, 0, inner, THICKNESS, DEPTH],
      [0, -(HEIGHT - THICKNESS) / 2, 0, inner, THICKNESS, DEPTH],
      [0, 0, -(DEPTH - BACK) / 2, inner, HEIGHT - THICKNESS * 2, BACK],
    ];
    for (const y of shelfHeights(shelves)) list.push([0, y + THICKNESS / 2 - HEIGHT / 2, 0, inner, THICKNESS, shelfWidth - 20]);
    return list;
  }, [width, shelves]);
  const doorWidth = width / 2 - doorGap * 1.5;

  return (
    <group>
      {boxes.map((box, i) => (
        <Panel key={i} box={box} color={i > 4 ? '#d9b48a' : '#c99a6b'} xray={xray} dark={dark} />
      ))}
      <Holes width={width} xray={xray} />
      {[-1, 1].map((side, i) => (
        <group
          key={side}
          ref={(group) => void (doors.current[i] = group)}
          position={[((side * width) / 2) * MM, 0, (DEPTH / 2) * MM]}
        >
          <Panel
            box={[-side * (doorWidth / 2 + doorGap / 2), 0, THICKNESS / 2 + 1, doorWidth, HEIGHT - doorGap * 2, THICKNESS]}
            color="#e9e4da"
            xray={xray}
            dark={dark}
          />
          <mesh position={[-side * (doorWidth - 34) * MM, 90 * MM, (THICKNESS + 14) * MM]}>
            <boxGeometry args={[10 * MM, 150 * MM, 14 * MM]} />
            <meshStandardMaterial color="#b98f4e" metalness={1} roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Controls() {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    // Denetleyici dokunmayı tümüyle kapatır; dikey kaydırma sayfaya kalsın.
    gl.domElement.style.touchAction = 'pan-y';
  });
  return (
    <OrbitControls
      enableZoom={false}
      enablePan={false}
      enableDamping={false}
      minPolarAngle={0.7}
      maxPolarAngle={1.65}
      minAzimuthAngle={-1.3}
      maxAzimuthAngle={1.3}
    />
  );
}

function FitCamera() {
  const { camera, size } = useThree();
  useLayoutEffect(() => {
    // En geniş dolap ve açık kapaklar dar ekranda da sığsın.
    const distance = 9.4 * Math.max(1, 1.22 / (size.width / size.height));
    camera.position.setLength(distance);
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

export default function CabinetScene({ view, dark, still }: { view: CabinetView; dark: boolean; still: boolean }) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop="demand"
      dpr={[1, 1.75]}
      camera={{ fov: 26, position: [-3.6, 2.6, 7.6] }}
      onCreated={({ gl }) => {
        gl.toneMapping = NeutralToneMapping;
      }}
      className="cursor-grab active:cursor-grabbing"
    >
      <color attach="background" args={[dark ? '#122024' : '#f3f6f7']} />
      <StudioLight dark={dark} rim="#a9b6b8" />
      <FitCamera />
      <Cabinet {...view} dark={dark} still={still} />
      <ContactShadows position-y={(-HEIGHT / 2) * MM - 0.004} scale={8} far={1.2} blur={2.2} resolution={256} opacity={dark ? 0.7 : 0.42} />
      <Controls />
    </Canvas>
  );
}
