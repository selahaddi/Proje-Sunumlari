import { lazy, useState, type ReactNode } from 'react';
import type { L10n } from '../../data/types';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { useTheme } from '../../hooks/useTheme';
import { useLang } from '../../i18n/LangProvider';
import { cutList, holeCount, type PartKey } from '../../three/cabinet/model';
import { hasWebGL } from '../../three/shared/webgl';
import { SceneStage } from '../../three/shared/SceneStage';

const CabinetScene = lazy(() => import('../../three/cabinet/CabinetScene'));

const copy = {
  width: { tr: 'Genişlik', en: 'Width' },
  shelves: { tr: 'Raf sayısı', en: 'Shelves' },
  xray: { tr: 'Röntgen: Sistem 32 delikleri', en: 'X-ray: System 32 holes' },
  open: { tr: 'Kapakları aç', en: 'Open the doors' },
  list: { tr: 'Kesim listesi (mm)', en: 'Cut list (mm)' },
  part: { tr: 'Parça', en: 'Part' },
  size: { tr: 'Ölçü', en: 'Size' },
  count: { tr: 'Adet', en: 'Qty' },
  holes: { tr: 'raf deliği', en: 'shelf holes' },
  note: {
    tr: 'Tarayıcıda hesaplanan sadeleştirilmiş örnek; bant düşümü ve birleşim delikleri uygulamanın kendisinde.',
    en: 'A simplified sample computed in the browser; edge-band deductions and joinery holes live in the app itself.',
  },
  drag: { tr: 'Döndürmek için sürükleyin.', en: 'Drag to rotate.' },
  noScene: {
    tr: '3B görünüm bu cihazda açılamadı. Kesim listesi yine de ölçülerle birlikte değişir.',
    en: 'The 3D view is unavailable on this device. The cut list still follows the dimensions.',
  },
} satisfies Record<string, L10n>;

const partNames: Record<PartKey, L10n> = {
  side: { tr: 'Yan panel', en: 'Side panel' },
  horizontal: { tr: 'Alt ve üst', en: 'Top and bottom' },
  shelf: { tr: 'Raf', en: 'Shelf' },
  back: { tr: 'Arkalık', en: 'Back panel' },
  door: { tr: 'Kapak', en: 'Door' },
};

function Range(props: { label: string; value: number; min: number; max: number; step: number; unit?: string; onChange: (value: number) => void }) {
  return (
    <label className="block">
      <span className="flex justify-between font-medium">
        {props.label}
        <span className="font-mono tabular-nums text-petrol">
          {props.value}
          {props.unit}
        </span>
      </span>
      <input
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        className="mt-2 h-6 w-full accent-[var(--petrol)]"
      />
    </label>
  );
}

function Check({ checked, onChange, children }: { checked: boolean; onChange: (value: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 font-medium">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-[var(--petrol)]" />
      {children}
    </label>
  );
}

export function CabinetStudio() {
  const { t } = useLang();
  const { dark } = useTheme();
  const still = useReducedMotion();
  const [width, setWidth] = useState(800);
  const [shelves, setShelves] = useState(2);
  const [xray, setXray] = useState(false);
  const [open, setOpen] = useState(true);

  return (
    <div className="grid overflow-hidden rounded-xl border border-line bg-panel lg:grid-cols-[1.55fr_1fr]">
      <div className="relative">
        <SceneStage
          className="h-[24rem] md:h-[32rem] lg:h-full lg:min-h-[38rem]"
          fallback={<p className="grid h-full place-items-center p-8 text-center text-ink-soft">{t(copy.noScene)}</p>}
        >
          {() => <CabinetScene view={{ width, shelves, xray, open }} dark={dark} still={still} />}
        </SceneStage>
        {hasWebGL() && <p className="pointer-events-none absolute bottom-3 left-4 text-sm text-ink-soft">{t(copy.drag)}</p>}
      </div>
      <div className="space-y-5 border-t border-line p-5 md:p-7 lg:border-l lg:border-t-0">
        <Range label={t(copy.width)} value={width} min={500} max={1200} step={10} unit=" mm" onChange={setWidth} />
        <Range label={t(copy.shelves)} value={shelves} min={0} max={4} step={1} onChange={setShelves} />
        <Check checked={xray} onChange={setXray}>
          {t(copy.xray)}
        </Check>
        <Check checked={open} onChange={setOpen}>
          {t(copy.open)}
        </Check>
        <table className="w-full text-left">
          <caption className="pb-2 text-left font-display text-lg font-semibold">{t(copy.list)}</caption>
          <thead className="text-sm text-ink-soft">
            <tr className="border-b border-line">
              <th className="py-1.5 font-medium">{t(copy.part)}</th>
              <th className="py-1.5 text-right font-medium">{t(copy.size)}</th>
              <th className="py-1.5 pl-4 text-right font-medium">{t(copy.count)}</th>
            </tr>
          </thead>
          <tbody>
            {cutList({ width, shelves }).map((part) => (
              <tr key={part.key} className="border-b border-line">
                <td className="py-1.5">{t(partNames[part.key])}</td>
                <td className="py-1.5 text-right font-mono text-sm tabular-nums">
                  {[part.length, part.width, part.thickness].join(' × ')}
                </td>
                <td className="py-1.5 pl-4 text-right font-mono text-sm tabular-nums">{part.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm leading-relaxed text-ink-soft">
          {holeCount} {t(copy.holes)}, Ø5 / 32 mm. {t(copy.note)}
        </p>
      </div>
    </div>
  );
}
