import { useState } from 'react';
import { useDesktop, useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery';
import { hasWebGL } from '../../three/shared/webgl';
import { Opening, TechBand } from './Opening';
import { ScrollCube } from './ScrollCube';
import { StaticCube } from './StaticCube';

export function Hero() {
  const reduced = useReducedMotion();
  const desktop = useDesktop();
  // Yatay telefon gibi alçak ekranlarda sahne ve metin aynı anda sığmaz.
  const tallEnough = useMediaQuery('(min-height: 560px)');
  const [webgl, setWebgl] = useState(hasWebGL);
  const onFail = () => setWebgl(false);

  return (
    <>
      <Opening />
      <TechBand />
      {reduced || !webgl || !tallEnough ? (
        <StaticCube webgl={webgl} onFail={onFail} />
      ) : (
        <ScrollCube key={String(desktop)} desktop={desktop} onFail={onFail} />
      )}
    </>
  );
}
