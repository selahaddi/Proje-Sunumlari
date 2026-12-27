import { useEffect, useMemo } from 'react';
import { MeshPhysicalMaterial, MeshStandardMaterial } from 'three';

export const sceneColors = {
  light: { background: '#e6ecee', key: '#ffffff', rim: '#4f9dbb', wall: '#b9b9b4' },
  dark: { background: '#0b1518', key: '#eaf4f7', rim: '#57b6d6', wall: '#585b5a' },
} as const;

/** Gerçek kırılma (transmission) yalnızca masaüstünde ve tek katmanda: sahneyi ikinci kez çizdirir. */
export function useMaterials(dark: boolean, refractive: boolean) {
  const materials = useMemo(
    () => ({
      glass: refractive
        ? new MeshPhysicalMaterial({
            color: dark ? '#cfe6ee' : '#f4fbfd',
            transmission: 1,
            roughness: 0.3,
            thickness: 0.5,
            ior: 1.35,
            attenuationColor: '#a9cbd6',
            attenuationDistance: 3,
            // Koyu zeminde cam yalnızca siyahı kırar; hafif iç ışık gövdesini görünür tutar.
            emissive: dark ? '#1d4350' : '#000000',
            specularIntensity: 0.9,
          })
        : new MeshPhysicalMaterial({
            color: dark ? '#a9cfdc' : '#d9ecf2',
            transparent: true,
            opacity: 0.5,
            roughness: 0.25,
            depthWrite: false,
          }),
      petrol: new MeshPhysicalMaterial({
        color: dark ? '#2f8fb0' : '#1c6e8c',
        transparent: true,
        opacity: 0.78,
        roughness: 0.22,
        clearcoat: 0.6,
      }),
      ceramic: new MeshStandardMaterial({ color: dark ? '#c9d3d5' : '#f2f3f0', roughness: 0.85 }),
      ceramicDeep: new MeshStandardMaterial({ color: dark ? '#7f9197' : '#c5ced0', roughness: 0.9 }),
      metal: new MeshPhysicalMaterial({
        color: dark ? '#8d9a9f' : '#a9b4b8',
        metalness: 1,
        roughness: 0.38,
        anisotropy: 0.7,
      }),
      brass: new MeshStandardMaterial({ color: '#e3b873', metalness: 1, roughness: 0.32 }),
      signal: new MeshStandardMaterial({
        color: dark ? '#57b6d6' : '#2f87a6',
        emissive: '#1c6e8c',
        emissiveIntensity: dark ? 0.9 : 0.25,
        roughness: 0.4,
      }),
    }),
    [dark, refractive],
  );

  useEffect(() => () => Object.values(materials).forEach((m) => m.dispose()), [materials]);
  return materials;
}

export type Materials = ReturnType<typeof useMaterials>;
