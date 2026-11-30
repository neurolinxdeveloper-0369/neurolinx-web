import React from 'react';
import { Film, Briefcase, Moon, Leaf, Zap, PowerOff } from 'lucide-react';
import { ScenePreset } from '../utils/switchLogic.ts';

interface SceneBarProps {
  onApplyScene: (scene: ScenePreset) => void;
  onAllOn: () => void;
  onAllOff: () => void;
  activeCount: number;
}

export const SceneBar: React.FC<SceneBarProps> = ({
  onApplyScene,
  onAllOn,
  onAllOff,
  activeCount,
}) => {
  return (
    <div className="space-y-3">
      {/* Master Action Strip */}
      <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center gap-2 px-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-xs font-semibold text-slate-200">
            {activeCount} of 8 Gangs Active
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onAllOff}
            aria-label="Turn All Off"
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-slate-700/60 hover:border-rose-500/40 transition-colors"
          >
            <PowerOff className="w-3.5 h-3.5" />
            <span>All Off</span>
          </button>
          <button
            type="button"
            onClick={onAllOn}
            aria-label="Turn All On"
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-colors"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>All On</span>
          </button>
        </div>
      </div>

      {/* Smart Scene Presets */}
      <div>
        <div className="flex items-center justify-between mb-1.5 px-1">
          <span className="text-[11px] font-mono tracking-wider uppercase text-slate-400 font-semibold">
            Scene Presets
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => onApplyScene('movie')}
            aria-label="Activate Movie Night Scene"
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-900/80 hover:bg-indigo-950/40 border border-slate-800 hover:border-indigo-500/40 text-slate-300 transition-colors group cursor-pointer"
          >
            <Film className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform mb-1" />
            <span className="text-[11px] font-semibold">Cinema</span>
          </button>

          <button
            type="button"
            onClick={() => onApplyScene('focus')}
            aria-label="Activate Focus Work Scene"
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-900/80 hover:bg-amber-950/40 border border-slate-800 hover:border-amber-500/40 text-slate-300 transition-colors group cursor-pointer"
          >
            <Briefcase className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform mb-1" />
            <span className="text-[11px] font-semibold">Focus</span>
          </button>

          <button
            type="button"
            onClick={() => onApplyScene('goodnight')}
            aria-label="Activate Good Night Scene"
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-900/80 hover:bg-purple-950/40 border border-slate-800 hover:border-purple-500/40 text-slate-300 transition-colors group cursor-pointer"
          >
            <Moon className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform mb-1" />
            <span className="text-[11px] font-semibold">Night</span>
          </button>

          <button
            type="button"
            onClick={() => onApplyScene('eco')}
            aria-label="Activate Eco Mode Scene"
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-slate-900/80 hover:bg-emerald-950/40 border border-slate-800 hover:border-emerald-500/40 text-slate-300 transition-colors group cursor-pointer"
          >
            <Leaf className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform mb-1" />
            <span className="text-[11px] font-semibold">Eco 50%</span>
          </button>
        </div>
      </div>
    </div>
  );
};
