import { ExtrudeGeometry, Path, Shape } from 'three';

function traceRoundedSquare(path: Path, half: number, r: number) {
  path.moveTo(-half + r, -half);
  path.lineTo(half - r, -half).absarc(half - r, -half + r, r, -Math.PI / 2, 0, false);
  path.lineTo(half, half - r).absarc(half - r, half - r, r, 0, Math.PI / 2, false);
  path.lineTo(-half + r, half).absarc(-half + r, half - r, r, Math.PI / 2, Math.PI, false);
  path.lineTo(-half, -half + r).absarc(-half + r, -half + r, r, Math.PI, Math.PI * 1.5, false);
}

/** Şekli XZ düzlemine yatırır; tabanı y = 0'da durur. */
function extrudeUp(shape: Shape, height: number, bevel: number) {
  const geometry = new ExtrudeGeometry(shape, {
    depth: height - bevel * 2,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelOffset: -bevel,
    bevelSegments: 3,
    curveSegments: 10,
  });
  return geometry.translate(0, 0, bevel).rotateX(-Math.PI / 2);
}

export function slab(half: number, radius: number, height: number, bevel = 0.025, holeHalf?: number) {
  const shape = new Shape();
  traceRoundedSquare(shape, half, radius);
  if (holeHalf) {
    const hole = new Path();
    traceRoundedSquare(hole, holeHalf, radius * 0.9);
    shape.holes.push(hole);
  }
  return extrudeUp(shape, height, bevel);
}

/** Yamuk dişli; bölüm dairesi yarıçapı modül × diş / 2. */
export function gear(teeth: number, module: number, height: number, bore: number) {
  const pitch = (teeth * module) / 2;
  const tip = pitch + module * 0.9;
  const root = pitch - module * 1.1;
  const step = (Math.PI * 2) / teeth;
  const shape = new Shape();
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const points: [number, number][] = [
      [root, a - step * 0.33],
      [tip, a - step * 0.13],
      [tip, a + step * 0.13],
      [root, a + step * 0.33],
    ];
    for (const [r, angle] of points) {
      if (i === 0 && angle === a - step * 0.33) shape.moveTo(r * Math.cos(angle), r * Math.sin(angle));
      else shape.lineTo(r * Math.cos(angle), r * Math.sin(angle));
    }
  }
  shape.closePath();
  shape.holes.push(new Path().absarc(0, 0, bore, 0, Math.PI * 2, true));
  return extrudeUp(shape, height, 0.008);
}

/** A dişlisi `rotA` açısındayken, ondan `phi` yönünde duran B dişlisinin tam kavrayan açısı. */
export const meshAngle = (rotA: number, teethA: number, teethB: number, phi: number) =>
  phi + Math.PI - Math.PI / teethB + ((phi - rotA) * teethA) / teethB;
