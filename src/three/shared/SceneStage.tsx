import { Suspense, useRef, useState, type ReactNode } from 'react';
import { SceneBoundary } from '../../components/SceneBoundary';
import { useSceneSlot } from './useSceneSlot';
import { hasWebGL } from './webgl';

/** Sahneyi yaklaşınca kurar. WebGL yoksa veya sahne hata verirse `fallback` kalır. */
export function SceneStage({
  className,
  fallback,
  children,
}: {
  className: string;
  fallback: ReactNode;
  children: (active: boolean) => ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { near, active } = useSceneSlot(ref);
  const [failed, setFailed] = useState(() => !hasWebGL());
  return (
    <div ref={ref} className={`relative ${className}`}>
      {failed ? (
        fallback
      ) : (
        near && (
          <SceneBoundary onFail={() => setFailed(true)}>
            <Suspense fallback={null}>{children(active)}</Suspense>
          </SceneBoundary>
        )
      )}
    </div>
  );
}
