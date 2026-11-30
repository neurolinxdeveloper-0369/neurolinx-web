import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Switch3DScene, type FaceplateOverlay } from './components/Switch3DScene.tsx';
import { ControlDock3D } from './components/ControlDock3D.tsx';
import { playSwitchClickSound } from './utils/audioFeedback.ts';
import type { SwitchFinish } from './utils/switchLogic.ts';
import { INITIAL_GANGS, toggleGangState } from './utils/switchLogic.ts';
import './index.css';

function SmartGangPanel() {
  const [gangs, setGangs] = useState(INITIAL_GANGS);
  const [finish, setFinish] = useState<SwitchFinish>('obsidian');
  const [explodedFactor, setExplodedFactor] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<'front' | 'isometric' | 'side' | 'macro'>('isometric');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const [controlsCollapsed, setControlsCollapsed] = useState(() => window.innerWidth < 460);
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
      controlsCollapsed ? '' : 'min-[700px]:grid min-[700px]:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] min-[700px]:grid-rows-[minmax(0,1fr)] min-[700px]:gap-4'
    }`}>
      <div className="min-h-0 min-w-0 flex-1">
        <Switch3DScene
          gangs={gangs}
          onToggleGang={toggleGang}
          finish={finish}
          explodedFactor={explodedFactor}
          cameraPreset={cameraPreset}
          soundEnabled={soundEnabled}
          transparentBackdrop
          iconsOnly
          expandedView={controlsCollapsed}
          faceplateArtwork={canUseArtwork ? artwork?.image : undefined}
          faceplateOverlay={faceplateOverlay}
          resetVersion={resetVersion}
        />
      </div>
      <div className={controlsCollapsed
        ? 'absolute top-1 right-1 z-40'
        : 'min-w-0 self-center min-[700px]:max-h-full min-[700px]:overflow-y-auto'}>
        <ControlDock3D
          embedded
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
