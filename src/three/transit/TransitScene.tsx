import { Line } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { AdditiveBlending, Color, MathUtils, type Group, type Mesh } from 'three';
import { BINARY_PERIOD, COMPANION_R, PLANET_A, PLANET_PERIOD, PLANET_R, PRIMARY_R, positionsAt, type Vec3 } from './model';

const starVertex = /* glsl */ `
  varying vec3 vNormal; varying vec3 vView;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal); vView = normalize(-p.xyz);
    gl_Position = projectionMatrix * p;
  }`;
/** Kenar kararması: diskin merkezi parlak, kenarı daha sönük. */
const starFragment = /* glsl */ `
  uniform vec3 uColor; uniform vec3 uEdge; varying vec3 vNormal; varying vec3 vView;
  void main() {
    float mu = clamp(dot(vNormal, vView), 0.0, 1.0);
    gl_FragColor = vec4(mix(uEdge, uColor, pow(mu, 0.6)), 1.0);
    #include <colorspace_fragment>
  }`;
const glowVertex = /* glsl */ `varying vec2 vUv; void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const glowFragment = /* glsl */ `
  uniform vec3 uColor; varying vec2 vUv;
  void main() {
    float d = length(vUv);
    gl_FragColor = vec4(uColor, pow(max(0.0, 1.0 - d), 2.6) * 0.55);
    #include <colorspace_fragment>
  }`;

function Star({ radius, color, edge }: { radius: number; color: string; edge: string }) {
  const surface = useMemo(() => ({ uColor: { value: new Color(color) }, uEdge: { value: new Color(edge) } }), [color, edge]);
  const glow = useMemo(() => ({ uColor: { value: new Color(edge) } }), [edge]);
  const halo = useRef<Mesh>(null);
  useFrame(({ camera }) => halo.current?.quaternion.copy(camera.quaternion));
  return (
    <>
      <mesh>
        <sphereGeometry args={[radius, 48, 32]} />
        <shaderMaterial uniforms={surface} vertexShader={starVertex} fragmentShader={starFragment} />
      </mesh>
      <mesh ref={halo} renderOrder={-1}>
        <planeGeometry args={[radius * 6.4, radius * 6.4]} />
        <shaderMaterial uniforms={glow} vertexShader={glowVertex} fragmentShader={glowFragment} transparent depthWrite={false} blending={AdditiveBlending} />
      </mesh>
    </>
  );
}

const path = (at: (t: number) => Vec3, period: number) => Array.from({ length: 97 }, (_, i) => at((i / 96) * period));

function System({ clock, moment, above, still }: { clock: RefObject<number>; moment: number; above: boolean; still: boolean }) {
  const { camera, size, invalidate } = useThree();
  const primary = useRef<Group>(null);
  const companion = useRef<Group>(null);
  const planet = useRef<Mesh>(null);
  const elevation = useRef(above ? 1 : 0);
  const orbits = useMemo(
    () => ({
      primary: path((t) => positionsAt(t).primary, BINARY_PERIOD),
      companion: path((t) => positionsAt(t).companion, BINARY_PERIOD),
      planet: path((t) => {
        const phase = (2 * Math.PI * t) / PLANET_PERIOD;
        return [PLANET_A * Math.sin(phase), PLANET_A * Math.cos(phase) * 0.09, PLANET_A * Math.cos(phase)];
      }, PLANET_PERIOD),
    }),
    [],
  );
  useEffect(() => invalidate(), [above, moment, invalidate]);

  useFrame((_, dt) => {
    const p = positionsAt(clock.current);
    primary.current?.position.set(...p.primary);
    companion.current?.position.set(...p.companion);
    planet.current?.position.set(...p.relative);
    elevation.current = still ? Number(above) : MathUtils.lerp(elevation.current, Number(above), 1 - Math.exp(-3.5 * Math.min(dt, 0.05)));
    const angle = elevation.current * 0.95;
    // Karşıdan yatay açıklık, yukarıdan ise bütün yörünge kadrajı belirler.
    const front = Math.max(35, 76 / (size.width / size.height));
    const distance = MathUtils.lerp(front, Math.max(front, 76), elevation.current);
    camera.position.set(0, Math.sin(angle) * distance, Math.cos(angle) * distance);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <Line points={orbits.primary} color="#7a6a45" lineWidth={1} transparent opacity={0.6} />
      <Line points={orbits.companion} color="#8a4a3a" lineWidth={1} transparent opacity={0.6} />
      <group ref={primary}>
        <Star radius={PRIMARY_R} color="#fff6dc" edge="#f0b04e" />
        <Line points={orbits.planet} color="#57b6d6" lineWidth={1} transparent opacity={0.45} />
        <mesh ref={planet}>
          <sphereGeometry args={[PLANET_R, 24, 16]} />
          <meshStandardMaterial color="#6f93a0" emissive="#0a1a20" roughness={1} />
        </mesh>
        <pointLight intensity={14} color="#ffe2a8" />
      </group>
      <group ref={companion}>
        <Star radius={COMPANION_R} color="#ffd2b0" edge="#d9643a" />
      </group>
    </>
  );
}

interface TransitSceneProps {
  clock: RefObject<number>;
  /** Çubukla seçilen an; sürekli çizim kapalıyken yeni kare ister. */
  moment: number;
  above: boolean;
  active: boolean;
  still: boolean;
}

export default function TransitScene({ clock, moment, above, active, still }: TransitSceneProps) {
  return (
    <Canvas aria-hidden="true" frameloop={still ? 'demand' : active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ fov: 6, near: 10, far: 200 }} style={{ pointerEvents: 'none' }}>
      <color attach="background" args={['#081114']} />
      <System clock={clock} moment={moment} above={above} still={still} />
    </Canvas>
  );
}
