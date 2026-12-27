import { Environment, Lightformer } from '@react-three/drei';

/** HDR indirmeden, küçük bir ortam haritasıyla yumuşak stüdyo ışığı. */
export function StudioLight({ dark, rim = '#4f9dbb' }: { dark: boolean; rim?: string }) {
  return (
    <>
      <directionalLight position={[4, 7, 6]} intensity={dark ? 1.4 : 1.9} />
      <directionalLight position={[-6, 3, -3]} color={rim} intensity={dark ? 1.6 : 0.8} />
      <Environment key={String(dark)} frames={1} resolution={64} environmentIntensity={dark ? 0.6 : 0.9}>
        <color attach="background" args={[dark ? '#585b5a' : '#b9b9b4']} />
        <Lightformer form="rect" intensity={3} position={[0, 6, 2]} scale={[9, 6, 1]} />
        <Lightformer form="rect" intensity={2} position={[6, 2, 4]} scale={[5, 5, 1]} />
        <Lightformer form="rect" color="#fff3df" intensity={1.6} position={[1, 3.4, -6]} scale={[9, 4, 1]} />
      </Environment>
    </>
  );
}
