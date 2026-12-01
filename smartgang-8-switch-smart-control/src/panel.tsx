import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Switch3DScene, type FaceplateOverlay } from './components/Switch3DScene.tsx';
import { ControlDock3D } from './components/ControlDock3D.tsx';
import { playSwitchClickSound } from './utils/audioFeedback.ts';
import { getPanelIconPath } from './utils/proceduralTextures.ts';
import type { SwitchFinish } from './utils/switchLogic.ts';
import { INITIAL_GANGS, toggleGangState } from './utils/switchLogic.ts';
import './index.css';
import appPreview from './touch-panel-app.jpg';

const MODULE_DIMENSIONS = {
  '2M': [85, 85, 25],
  '4M': [144, 89, 25],
  '8M Horizontal': [235, 85, 25],
  '8M Square': [145, 145, 25],
  '16M': [235, 160, 25],
} as const;
type Module = keyof typeof MODULE_DIMENSIONS | 'Custom';
type Dimensions = readonly [number, number, number];

const APP_SWITCHES = [
  { name: 'Light 1', icon: 'lightbulb' },
  { name: 'TV', icon: 'tv' },
  { name: 'Fan 1', icon: 'fan' },
  { name: 'Light 2', icon: 'lightbulb' },
  { name: 'Pendant', icon: 'lamp' },
  { name: 'Light 3', icon: 'lightbulb' },
  { name: 'Chandelier', icon: 'sparkles' },
  { name: 'Fan 2', icon: 'fan' },
] as const;
const MODULE_SWITCH_COUNTS = { '2M': 2, '4M': 4, '8M Horizontal': 8, '8M Square': 8, '16M': 16 } as const;

function SmartGangPanel() {
  const bottomDock = new URLSearchParams(window.location.search).get('layout') === 'bottom';
  const [gangs, setGangs] = useState(() => bottomDock ? [...INITIAL_GANGS, ...INITIAL_GANGS].map((gang, index) => {
    const { name, icon } = APP_SWITCHES[index % APP_SWITCHES.length];
    return { ...gang, id: index + 1, name: index < APP_SWITCHES.length ? name : `${name} B`, icon, isOn: false };
  }) : INITIAL_GANGS);
  const [moduleSize, setModuleSize] = useState<Module>('8M Horizontal');
  const [minimumModule, setMinimumModule] = useState<Exclude<Module, 'Custom'>>('8M Horizontal');
  const [customDimensions, setCustomDimensions] = useState(['235', '85']);
  const [appliedDimensions, setAppliedDimensions] = useState<Dimensions>(MODULE_DIMENSIONS['8M Horizontal']);
  const [dimensionError, setDimensionError] = useState('');
  const [minWidth, minHeight, fixedDepth] = MODULE_DIMENSIONS[minimumModule];
  const dimensions = moduleSize === 'Custom' ? appliedDimensions : MODULE_DIMENSIONS[moduleSize];
  const switchCount = bottomDock ? MODULE_SWITCH_COUNTS[minimumModule] : INITIAL_GANGS.length;
  const visibleGangs = gangs.slice(0, switchCount);
  const [width, height] = dimensions;
  const activeCount = visibleGangs.filter((gang) => gang.isOn).length;
  const [finish, setFinish] = useState<SwitchFinish>('obsidian');
  const [explodedFactor, setExplodedFactor] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<'front' | 'isometric' | 'side' | 'macro'>('isometric');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const [zoomPercent, setZoomPercent] = useState(100);
  const [controlsCollapsed, setControlsCollapsed] = useState(() => bottomDock || window.innerWidth < 460);
  const [artwork, setArtwork] = useState<{ image: HTMLImageElement; name: string } | null>(null);
  const [artworkError, setArtworkError] = useState('');
  const [faceplateOverlay, setFaceplateOverlay] = useState<FaceplateOverlay>('dark');
  const artworkSelection = useRef(0);
  const canUseArtwork = finish === 'obsidian';

  async function selectArtwork(file: File) {
    const selection = ++artworkSelection.current;
    setArtworkError('');
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (selection === artworkSelection.current) setArtwork({ image, name: file.name });
    } catch {
      if (selection === artworkSelection.current) setArtworkError('Could not open that image. Try a PNG, JPEG, or WebP file.');
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function toggleGang(id: number) {
    const gang = gangs.find((item) => item.id === id);
    if (!gang) return;
    playSwitchClickSound(!gang.isOn, soundEnabled);
    setGangs((current) => toggleGangState(current, id));
  }

  return (
    <main className={`relative flex h-full flex-col gap-2 p-1 font-sans ${
      bottomDock ? 'modular-showcase' : controlsCollapsed ? '' : 'min-[700px]:grid min-[700px]:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] min-[700px]:grid-rows-[minmax(0,1fr)] min-[700px]:gap-4'
    }`}>
      <div className={bottomDock ? 'modular-preview min-h-0 flex-1' : 'min-h-0 min-w-0 flex-1'}>
        <div className="relative h-full min-h-0 min-w-0">
          <Switch3DScene
            key={switchCount}
            gangs={visibleGangs}
            onToggleGang={toggleGang}
            finish={finish}
            explodedFactor={explodedFactor}
            cameraPreset={cameraPreset}
            soundEnabled={soundEnabled}
            transparentBackdrop
            iconsOnly
            expandedView={bottomDock || controlsCollapsed}
            faceplateArtwork={canUseArtwork ? artwork?.image : undefined}
            faceplateOverlay={faceplateOverlay}
            resetVersion={resetVersion}
            zoom={zoomPercent / 100}
            assemblyScale={bottomDock ? [minWidth / 235, minHeight / (235 * 2.36 / 4.56), fixedDepth / 25] : undefined}
            faceplateScale={bottomDock ? [width / minWidth, height / minHeight] : undefined}
          />
          {bottomDock && (
            <div className="touch-panel-zoom" role="group" aria-label="Touch panel zoom">
              <button type="button" aria-label="Zoom out" disabled={zoomPercent === 60}
                onClick={() => setZoomPercent((value) => value - 20)}>−</button>
              <output aria-label="Zoom level">{zoomPercent}%</output>
              <button type="button" aria-label="Zoom in" disabled={zoomPercent === 180}
                onClick={() => setZoomPercent((value) => value + 20)}>+</button>
            </div>
          )}
        </div>
        {bottomDock && (
          <div className="modular-app-preview">
            <div className="modular-android-phone">
              <div className="modular-app-screen">
                <img src={appPreview} alt="" width="417" height="872" />
                <span className="app-preview-location app-preview-location-nav" aria-hidden="true">Living Area</span>
                <span className="app-preview-location app-preview-location-title">Living Area</span>
                <span className="app-preview-module-label">TP{switchCount}</span>
                <div className="app-preview-switches" data-count={switchCount} role="group" aria-label={`${switchCount}-switch touch panel in the mobile app`}>
                  {visibleGangs.map(({ id, name, isOn }) => (
                    <button key={id} className="app-preview-switch" type="button"
                      aria-pressed={isOn} onClick={() => toggleGang(id)}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d={getPanelIconPath(id)} fill="currentColor" fillRule="evenodd" />
                      </svg>
                      <span className="app-preview-switch-label">{name}</span>
                    </button>
                  ))}
                </div>
                <button className="app-preview-all-off" type="button"
                  onClick={() => setGangs((current) => current.map((gang) => gang.isOn ? toggleGangState([gang], gang.id)[0] : gang))}>
                  All off
                </button>
                <span className="app-preview-count" aria-live="polite">{activeCount} / {switchCount} ON</span>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className={bottomDock
        ? 'bottom-control-dock'
        : controlsCollapsed
        ? 'absolute top-1 right-1 z-40'
        : 'min-w-0 self-center min-[700px]:max-h-full min-[700px]:overflow-y-auto'}>
        <ControlDock3D
          embedded
          modulars={bottomDock ? (
            <div className="module-dimensions">
              <div className="modular-options" role="group" aria-label="Module size">
                {([...Object.keys(MODULE_DIMENSIONS), 'Custom'] as Module[]).map((size) => (
                  <button key={size} type="button" aria-pressed={moduleSize === size} onClick={() => {
                    if (size === moduleSize) return;
                    setModuleSize(size);
                    setDimensionError('');
                    if (size === 'Custom') {
                      setCustomDimensions([String(minWidth), String(minHeight)]);
                      setAppliedDimensions(MODULE_DIMENSIONS[minimumModule]);
                    } else {
                      setMinimumModule(size);
                    }
                  }}>
                    {size}
                  </button>
                ))}
              </div>
              {moduleSize === 'Custom' && (
                <form className="module-custom" noValidate onSubmit={(event) => {
                  event.preventDefault();
                  const [w, h] = customDimensions.map(Number);
                  if (!Number.isFinite(w) || !Number.isFinite(h) || w < minWidth || h < minHeight) {
                    setDimensionError(`${minimumModule} requires at least ${minWidth} mm width and ${minHeight} mm height. Depth is fixed at ${fixedDepth} mm.`);
                    return;
                  }
                  setDimensionError('');
                  setAppliedDimensions([w, h, fixedDepth]);
                }}>
                  {['Width', 'Height'].map((label, index) => (
                    <label key={label}>{label}
                      <input type="number" min={index === 0 ? minWidth : minHeight} step="any" required value={customDimensions[index]}
                        onChange={(event) => setCustomDimensions((current) => current.map((value, i) => i === index ? event.target.value : value))} />
                    </label>
                  ))}
                  <span>Depth {fixedDepth} mm</span>
                  <button type="submit">Apply</button>
                  {dimensionError && <p className="module-dimension-error" role="alert">{dimensionError}</p>}
                </form>
              )}
              <output aria-label="Panel dimensions in millimeters">{moduleSize === '2M' ? '~' : ''}{dimensions.join(' × ')} mm</output>
            </div>
          ) : undefined}
          collapsed={controlsCollapsed}
          onCollapsedChange={setControlsCollapsed}
          finish={finish}
          onFinishChange={setFinish}
          explodedFactor={explodedFactor}
          onExplodedChange={setExplodedFactor}
          cameraPreset={cameraPreset}
          onCameraPresetChange={setCameraPreset}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((enabled) => !enabled)}
          onResetView={() => {
            setZoomPercent(100);
            setExplodedFactor(0);
            setCameraPreset('isometric');
            setResetVersion((version) => version + 1);
          }}
        >
          <div className={canUseArtwork ? 'mt-3 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3 text-xs' : 'hidden'}>
            <label className="cursor-pointer rounded-lg border border-slate-700 px-3 py-1.5 font-semibold hover:bg-slate-800">
              Choose Faceplate Image
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];
                  if (file) void selectArtwork(file);
                  event.currentTarget.value = '';
                }}
              />
            </label>
            {artwork && (
              <label className="flex items-center gap-2">
                Overlay
                <select
                  className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5"
                  value={faceplateOverlay}
                  onChange={(event) => setFaceplateOverlay(event.currentTarget.value as FaceplateOverlay)}
                >
                  <option value="none">None</option>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="black">Black</option>
                </select>
              </label>
            )}
            {artwork && (
              <button
                type="button"
                className="rounded-lg px-2 py-1.5 text-slate-300 hover:bg-slate-800"
                onClick={() => {
                  artworkSelection.current++;
                  setArtwork(null);
                  setFaceplateOverlay('dark');
                  setArtworkError('');
                }}
              >
                Remove Image
              </button>
            )}
            <span role="status" className="min-w-0 truncate text-slate-300">{artworkError || artwork?.name}</span>
          </div>
        </ControlDock3D>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<SmartGangPanel />);
