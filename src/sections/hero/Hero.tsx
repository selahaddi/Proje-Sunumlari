import { useState } from 'react';
import { useDesktop, useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery';
import { HeroFacts } from './HeroFacts';
import { ScrollHero } from './ScrollHero';
import { StaticHero } from './StaticHero';

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function Hero() {
  const reduced = useReducedMotion();
  const desktop = useDesktop();
  // Yatay telefon gibi alçak ekranlarda sahne ve metin aynı anda sığmaz.
  const tallEnough = useMediaQuery('(min-height: 560px)');
  const [webgl, setWebgl] = useState(hasWebGL);
  const onFail = () => setWebgl(false);

  return (
    <>
      {reduced || !webgl || !tallEnough ? (
        <StaticHero webgl={webgl} onFail={onFail} />
      ) : (
        <ScrollHero key={String(desktop)} desktop={desktop} onFail={onFail} />
      )}
      <HeroFacts />
    </>
  );
}
