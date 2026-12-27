import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { LinearFilter, MathUtils, SRGBColorSpace, Texture, type Group } from 'three';

const SPACING = 4.1;
const FRAME_W = 3.36;
const FRAME_H = 1.89;

/** AutoRaten'in Gündüz/Gece atölyesi (CarGallery src/index.css renkleri). */
const atelier = {
  day: { wall: '#efece6', floor: '#ddd8ce', frame: '#111110', brass: '#8f754f', beam: 0.0 },
  night: { wall: '#0b0b0a', floor: '#161513', frame: '#25231f', brass: '#c8b28e', beam: 0.1 },
} as const;

/** Slaytı GPU'ya küçültülmüş yükler; sahne sökülünce belleği bırakır. */
function useSlide(url: string, wanted: boolean) {
  const [texture, setTexture] = useState<Texture | null>(null);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!wanted) return;
    const abort = new AbortController();
    let made: Texture | null = null;
    (async () => {
      const response = await fetch(url, { signal: abort.signal });
      const bitmap = await createImageBitmap(await response.blob(), {
        resizeWidth: 1280,
        resizeHeight: 720,
        resizeQuality: 'high',
        imageOrientation: 'flipY',
      });
      if (abort.signal.aborted) return bitmap.close();
      made = new Texture(bitmap);
      made.flipY = false;
      made.colorSpace = SRGBColorSpace;
      made.minFilter = LinearFilter;
      made.generateMipmaps = false;
      made.needsUpdate = true;
      setTexture(made);
      invalidate();
    })().catch((error: unknown) => {
      if (!abort.signal.aborted) console.warn('Slayt yüklenemedi:', url, error);
    });
    return () => {
      abort.abort();
      made?.dispose();
      setTexture(null);
    };
  }, [url, wanted, invalidate]);
  return texture;
}

function Frame({ url, index, position, dark }: { url: string; index: number; position: { current: number }; dark: boolean }) {
  const colors = atelier[dark ? 'night' : 'day'];
  const group = useRef<Group>(null);
  const [near, setNear] = useState(false);
  const texture = useSlide(url, near);
  useFrame(() => {
    const offset = index - position.current;
    const close = Math.abs(offset) < 2.2;
    if (close !== near) setNear(close);
    if (!group.current) return;
    const side = MathUtils.clamp(offset, -1, 1);
    // Bakılan kare öne gelir, komşuları duvara doğru döner.
    group.current.position.set(offset * SPACING - side * 0.55, 0, -Math.min(1, Math.abs(offset)) * 1.7);
    group.current.rotation.y = -side * 0.5;
    group.current.visible = Math.abs(offset) < 3;
  });
  return (
    <group ref={group}>
      <mesh position-z={-0.05}>
        <boxGeometry args={[FRAME_W + 0.14, FRAME_H + 0.14, 0.08]} />
        <meshStandardMaterial color={colors.frame} roughness={0.5} />
      </mesh>
      <mesh position-z={-0.004}>
        <planeGeometry args={[FRAME_W + 0.05, FRAME_H + 0.05]} />
        <meshBasicMaterial color={colors.brass} />
      </mesh>
      {texture && (
        <mesh>
          <planeGeometry args={[FRAME_W, FRAME_H]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      )}
      {/* Müze lambası */}
      <mesh position={[0, FRAME_H / 2 + 0.24, 0.22]} rotation-z={Math.PI / 2}>
        <capsuleGeometry args={[0.035, 0.9, 6, 12]} />
        <meshBasicMaterial color={dark ? '#f4e6c9' : colors.brass} />
      </mesh>
      <mesh position={[0, FRAME_H / 2 + 0.15, 0.1]} rotation-x={0.9}>
        <boxGeometry args={[0.03, 0.3, 0.03]} />
        <meshStandardMaterial color={colors.brass} metalness={0.8} roughness={0.4} />
      </mesh>
      {/* Zemindeki yansıma */}
      {texture && (
        <mesh position-y={-FRAME_H - 0.52} scale-y={-1}>
          <planeGeometry args={[FRAME_W, FRAME_H]} />
          <meshBasicMaterial map={texture} toneMapped={false} transparent opacity={dark ? 0.12 : 0.1} />
        </mesh>
      )}
    </group>
  );
}

function Walk({ urls, index, dark, still }: { urls: readonly string[]; index: number; dark: boolean; still: boolean }) {
  const position = useRef(index);
  const { camera, size, invalidate } = useThree();
  useEffect(() => invalidate(), [index, invalidate]);
  useFrame((_, dt) => {
    position.current = still ? index : MathUtils.lerp(position.current, index, 1 - Math.exp(-5 * Math.min(dt, 0.05)));
    if (Math.abs(position.current - index) < 0.001) position.current = index;
    else invalidate();
    // Dar ekranda ortadaki kare tam sığar, genişte komşular görünür.
    const aspect = size.width / size.height;
    camera.position.set(0, 0.1, Math.max(5.6, 7.6 / aspect));
    camera.lookAt(0, -0.05, 0);
  }, -1);
  const colors = atelier[dark ? 'night' : 'day'];
  return (
    <>
      <color attach="background" args={[colors.wall]} />
      <fog attach="fog" args={[colors.wall, 7, 15]} />
      <ambientLight intensity={1.4} />
      <directionalLight position={[0, 4, 6]} intensity={1.6} />
      <mesh rotation-x={-Math.PI / 2} position-y={-FRAME_H / 2 - 0.27}>
        <planeGeometry args={[40, 14]} />
        <meshStandardMaterial color={colors.floor} roughness={0.9} transparent opacity={0.86} />
      </mesh>
      {urls.map((url, i) => (
        <Frame key={url} url={url} index={i} position={position} dark={dark} />
      ))}
    </>
  );
}

export default function GalleryScene(props: { urls: readonly string[]; index: number; dark: boolean; still: boolean }) {
  return (
    <Canvas aria-hidden="true" frameloop="demand" dpr={[1, 1.75]} camera={{ fov: 32 }} style={{ pointerEvents: 'none' }}>
      <Walk {...props} />
    </Canvas>
  );
}
