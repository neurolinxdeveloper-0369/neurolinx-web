import React, { useState, useEffect } from 'react';
import {
  Smartphone,
  Maximize2,
  Columns,
  Volume2,
  VolumeX,
  Sparkles,
  Info,
} from 'lucide-react';
import {
  GangSwitch,
  SwitchFinish,
  INITIAL_GANGS,
  toggleGangState,
  setGangBrightness,
  setAllGangs,
  calculateTotalWattage,
  countActiveGangs,
  applyScenePreset,
  ScenePreset,
} from './utils/switchLogic.ts';
import { playSwitchClickSound } from './utils/audioFeedback.ts';
import { Switch3DScene } from './components/Switch3DScene.tsx';
import { ControlDock3D } from './components/ControlDock3D.tsx';
import { MobileAppView } from './components/MobileAppView.tsx';
import { GangModal } from './components/GangModal.tsx';

export default function App() {
  const [gangs, setGangs] = useState<GangSwitch[]>(INITIAL_GANGS);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [finish, setFinish] = useState<SwitchFinish>('obsidian');
  const [explodedFactor, setExplodedFactor] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<'front' | 'isometric' | 'side' | 'macro'>('isometric');
  const [activeModalGang, setActiveModalGang] = useState<GangSwitch | null>(null);
  const [viewMode, setViewMode] = useState<'dual' | '3d' | 'mobile'>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return 'mobile';
    }
    return 'dual';
  });
  const [showInfoBanner, setShowInfoBanner] = useState(true);

  // Active timer countdown ticker
  useEffect(() => {
    const handleWindowResize = () => {
      if (window.innerWidth < 768 && viewMode === 'dual') {
        setViewMode('mobile');
      }
    };
    window.addEventListener('resize', handleWindowResize);
    return () => window.removeEventListener('resize', handleWindowResize);
  }, [viewMode]);

  useEffect(() => {
    const timer = setInterval(() => {
      setGangs((prevGangs) => {
        let changed = false;
        const updated = prevGangs.map((g) => {
          if (g.timerSecondsLeft !== null && g.timerSecondsLeft > 0) {
            changed = true;
            const newSeconds = g.timerSecondsLeft - 1;
            if (newSeconds <= 0) {
              // Timer expired: switch off gang!
              playSwitchClickSound(false, soundEnabled);
              return { ...g, timerSecondsLeft: null, isOn: false };
            }
            return { ...g, timerSecondsLeft: newSeconds };
          }
          return g;
        });
        return changed ? updated : prevGangs;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [soundEnabled]);

  // Handler for toggling gang
  const handleToggleGang = (id: number) => {
    setGangs((prev) => {
      const target = prev.find((g) => g.id === id);
      const willBeOn = target ? !target.isOn : false;
      playSwitchClickSound(willBeOn, soundEnabled);
      return toggleGangState(prev, id);
    });
  };

  // Handler for brightness change
  const handleBrightnessChange = (id: number, value: number) => {
    setGangs((prev) => setGangBrightness(prev, id, value));
  };

  // Handler for scene preset
  const handleApplyScene = (scene: ScenePreset) => {
    playSwitchClickSound(true, soundEnabled);
    setGangs((prev) => applyScenePreset(prev, scene));
  };

  // Handler for all ON
  const handleAllOn = () => {
    playSwitchClickSound(true, soundEnabled);
    setGangs((prev) => setAllGangs(prev, true));
  };

  // Handler for all OFF
  const handleAllOff = () => {
    playSwitchClickSound(false, soundEnabled);
    setGangs((prev) => setAllGangs(prev, false));
  };

  // Save gang configuration from modal
  const handleSaveGangConfig = (updated: GangSwitch) => {
    setGangs((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
  };

  const totalWatts = calculateTotalWattage(gangs);
  const activeCount = countActiveGangs(gangs);

  return (
    <div className="relative w-screen h-screen bg-[#080b11] text-slate-100 overflow-hidden flex flex-col font-sans">
      {/* Top Application Header Bar */}
      <header className="h-14 border-b border-slate-800/80 bg-slate-950/80 px-4 flex items-center justify-between shrink-0 z-30 select-none">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-tight text-white flex items-center gap-1.5">
              <span>SMARTGANG</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                8-SWITCH GANG
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono hidden sm:block">
              Wall Gang Control & Interactive 3D Digital Twin
            </p>
          </div>
        </div>

        {/* Center Live Telemetry */}
        <div className="hidden md:flex items-center gap-4 bg-slate-900/80 px-3 py-1 rounded-full border border-slate-800 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="text-slate-300 font-semibold">{activeCount} / 8 Active</span>
          </div>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">Total Load:</span>
            <span className="text-cyan-300 font-bold">{totalWatts} W</span>
          </div>
        </div>

        {/* Right Controls: View mode switcher & Sound */}
        <div className="flex items-center gap-2">
          {/* Audio relay toggle */}
          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            aria-label={soundEnabled ? 'Mute click audio' : 'Unmute click audio'}
            className={`p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
              soundEnabled
                ? 'bg-slate-900 text-cyan-400 border-slate-700'
                : 'bg-slate-950 text-slate-500 border-slate-800'
            }`}
            title="Toggle mechanical relay audio feedback"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* View Mode Toggle Buttons */}
          <div className="flex items-center bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('dual')}
              aria-label="Dual View mode"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                viewMode === 'dual'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Dual View: Mobile App alongside 3D Switch"
            >
              <Columns className="w-3.5 h-3.5" />
              <span className="hidden lg:inline text-[11px]">Dual View</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              aria-label="Mobile App Only mode"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                viewMode === 'mobile'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Mobile App View"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden lg:inline text-[11px]">Mobile App</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('3d')}
              aria-label="3D Viewport Only mode"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                viewMode === '3d'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="3D Fullscreen Switch Viewport"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden lg:inline text-[11px]">3D Plate</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Area */}
      <main className="relative flex-1 w-full h-[calc(100vh-3.5rem)] overflow-hidden flex">
        {/* Helper Tip Banner (collapsible) in 3D Viewport */}
        {showInfoBanner && viewMode !== 'mobile' && (
          <div className="absolute top-3 right-4 z-20 flex items-center gap-2 bg-slate-900/90 border border-cyan-500/30 text-slate-300 text-xs px-3 py-1.5 rounded-xl shadow-lg">
            <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="text-[11px]">
              <strong>Pro Tip:</strong> Click any gang in 3D to toggle it with physical rocker tilt!
            </span>
            <button
              type="button"
              onClick={() => setShowInfoBanner(false)}
              className="ml-2 text-slate-400 hover:text-white font-bold cursor-pointer"
              aria-label="Dismiss tip"
            >
              ×
            </button>
          </div>
        )}

        {/* Floating Return Button when viewing 3D-only mode */}
        {viewMode === '3d' && (
          <div className="absolute top-3 left-4 z-20">
            <button
              type="button"
              onClick={() => setViewMode(window.innerWidth < 768 ? 'mobile' : 'dual')}
              aria-label="Return to mobile app"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 shadow-xl text-xs font-semibold cursor-pointer transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
              <span>Mobile App</span>
            </button>
          </div>
        )}

        {/* Left Side: Mobile App Shell */}
        {(viewMode === 'dual' || viewMode === 'mobile') && (
          <section
            aria-label="Smart Switch Mobile Application"
            className={`${
              viewMode === 'mobile'
                ? 'w-full flex items-center justify-center p-3'
                : 'w-[450px] shrink-0 p-3 hidden md:flex items-center justify-center border-r border-slate-800/80 bg-slate-950/40 z-20'
            }`}
          >
            <MobileAppView
              gangs={gangs}
              onToggleGang={handleToggleGang}
              onBrightnessChange={handleBrightnessChange}
              onOpenSettings={setActiveModalGang}
              onApplyScene={handleApplyScene}
              onAllOn={handleAllOn}
              onAllOff={handleAllOff}
              totalWatts={totalWatts}
              activeCount={activeCount}
              onSwitchTo3DView={() => setViewMode('3d')}
            />
          </section>
        )}

        {/* Right Side / Full Bleed: 3D Scene Viewport */}
        {(viewMode === 'dual' || viewMode === '3d') && (
          <section aria-label="3D Smart Switch Plate Viewport" className="relative flex-1 h-full w-full overflow-hidden">
            <Switch3DScene
              gangs={gangs}
              onToggleGang={handleToggleGang}
              finish={finish}
              explodedFactor={explodedFactor}
              cameraPreset={cameraPreset}
              soundEnabled={soundEnabled}
            />

            {/* Viewport-First Collapsible Bottom Control Dock */}
            <ControlDock3D
              finish={finish}
              onFinishChange={setFinish}
              explodedFactor={explodedFactor}
              onExplodedChange={setExplodedFactor}
              cameraPreset={cameraPreset}
              onCameraPresetChange={setCameraPreset}
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled(!soundEnabled)}
              onResetView={() => {
                setExplodedFactor(0);
                setCameraPreset('isometric');
              }}
            />
          </section>
        )}
      </main>

      {/* Gang Detail & Configuration Modal */}
      <GangModal
        gang={activeModalGang}
        onClose={() => setActiveModalGang(null)}
        onSave={handleSaveGangConfig}
      />
    </div>
  );
}
