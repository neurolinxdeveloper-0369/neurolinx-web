import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Layers,
  Camera,
  Palette,
  Volume2,
  VolumeX,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { SwitchFinish, SWITCH_FINISHES } from '../utils/switchLogic.ts';

interface ControlDock3DProps {
  finish: SwitchFinish;
  onFinishChange: (f: SwitchFinish) => void;
  explodedFactor: number;
  onExplodedChange: (v: number) => void;
  cameraPreset: 'front' | 'isometric' | 'side' | 'macro';
  onCameraPresetChange: (p: 'front' | 'isometric' | 'side' | 'macro') => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onResetView: () => void;
  embedded?: boolean;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  children?: React.ReactNode;
  modulars?: React.ReactNode;
}

export const ControlDock3D: React.FC<ControlDock3DProps> = ({
  finish,
  onFinishChange,
  explodedFactor,
  onExplodedChange,
  cameraPreset,
  onCameraPresetChange,
  soundEnabled,
  onToggleSound,
  onResetView,
  embedded = false,
  collapsed,
  onCollapsedChange,
  children,
  modulars,
}) => {
  const [localCollapsed, setLocalCollapsed] = useState(false);
  const isCollapsed = collapsed ?? localCollapsed;
  const showReopenButton = embedded && isCollapsed;
  const [activeTab, setActiveTab] = useState<'explode' | 'finishes' | 'angles'>(embedded ? 'finishes' : 'explode');

  return (
    <div
      className={embedded ? 'embedded-control-dock relative z-40 w-full' : 'fixed z-40 transition-transform duration-300 pointer-events-auto'}
      style={embedded ? undefined : {
        bottom: '20px',
        left: '50%',
        transform: `translateX(-50%) translateY(${isCollapsed ? 'calc(100% - 32px)' : '0px'})`,
        maxWidth: 'min(940px, 94vw)',
        width: '100%',
      }}
    >
      {/* Collapse Toggle Handle */}
      <div className="flex justify-center mb-1">
        <button
          type="button"
          onClick={() => (onCollapsedChange ?? setLocalCollapsed)(!isCollapsed)}
          className={showReopenButton
            ? 'control-dock-reopen flex cursor-pointer items-center gap-2 rounded-full text-xs font-semibold'
            : 'flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-slate-900 border-t border-x border-slate-700/80 text-xs text-slate-300 hover:text-white shadow-lg cursor-pointer transition-colors'}
          aria-label={showReopenButton ? undefined : isCollapsed ? 'Show 3D Viewport Controls' : 'Hide 3D Viewport Controls'}
          aria-expanded={!isCollapsed}
        >
          {showReopenButton ? (
            <>
              <span>Click for 3D Controls</span>
              <span className="control-dock-reopen-icon" aria-hidden="true">
                <SlidersHorizontal className="h-4 w-4" />
              </span>
            </>
          ) : isCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-semibold text-[11px]">Show 3D Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-semibold text-[11px]">Hide 3D Controls</span>
            </>
          )}
        </button>
      </div>

      {/* Main Glassmorphic Dock Container - Uses solid rgba surface (no backdrop-filter over WebGL) */}
      <div hidden={isCollapsed && embedded} className="control-dock-surface bg-slate-900/95 border border-slate-700/80 rounded-2xl shadow-2xl p-3.5 text-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Navigation Tabs */}
          <div className="control-dock-tabs flex flex-wrap items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('explode')}
              aria-pressed={activeTab === 'explode'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'explode'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Exploded View</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('finishes')}
              aria-pressed={activeTab === 'finishes'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'finishes'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{modulars ? 'Modulars' : 'Faceplate Finishes'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('angles')}
              aria-pressed={activeTab === 'angles'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'angles'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Camera Presets</span>
            </button>
          </div>

          {/* Quick Utility Buttons (Audio & Reset View) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute click audio' : 'Unmute click audio'}
              className={`p-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                soundEnabled
                  ? 'bg-slate-800 text-cyan-400 border-slate-700'
                  : 'bg-slate-950 text-slate-500 border-slate-800'
              }`}
              title={soundEnabled ? 'Relay audio active' : 'Relay audio muted'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onResetView}
              aria-label="Reset 3D camera rotation"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Tab Content Panels */}
        <div className="mt-3 pt-3 border-t border-slate-800">
          {activeTab === 'explode' && (
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-slate-400 shrink-0">
                Layer Separation:
              </span>
              <input
                type="range"
                min="0"
                max="100"
                value={Math.round(explodedFactor * 100)}
                onChange={(e) => onExplodedChange(parseInt(e.target.value, 10) / 100)}
                aria-label="Exploded view layer separation slider"
                className="min-w-0 flex-1 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <span className="text-xs font-mono text-cyan-400 font-bold shrink-0 w-12 text-right">
                {Math.round(explodedFactor * 100)}%
              </span>
            </div>
          )}

          {activeTab === 'finishes' && (modulars ?? (
            <div className={embedded ? 'grid grid-cols-2 gap-2' : 'grid grid-cols-2 sm:grid-cols-4 gap-2'}>
              {Object.values(SWITCH_FINISHES).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onFinishChange(item.id)}
                  aria-pressed={finish === item.id}
                  className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                    finish === item.id
                      ? 'bg-cyan-500/10 border-cyan-500 text-white'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-white/20 shrink-0"
                    style={{ backgroundColor: `#${item.plateColor.toString(16).padStart(6, '0')}` }}
                  />
                  <span className={embedded ? 'text-xs font-semibold' : 'text-xs font-semibold truncate'}>{item.name}</span>
                </button>
              ))}
            </div>
          ))}

          {activeTab === 'angles' && (
            <div className={embedded ? 'grid grid-cols-2 gap-2' : 'grid grid-cols-2 sm:grid-cols-4 gap-2'}>
              {(
                [
                  { id: 'front', label: 'Front Ortho' },
                  { id: 'isometric', label: 'Luxury Isometric' },
                  { id: 'side', label: 'Side Chamfer' },
                  { id: 'macro', label: 'Macro Gang 01' },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onCameraPresetChange(preset.id)}
                  aria-pressed={cameraPreset === preset.id}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    cameraPreset === preset.id
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {children}
      </div>
    </div>
  );
};
