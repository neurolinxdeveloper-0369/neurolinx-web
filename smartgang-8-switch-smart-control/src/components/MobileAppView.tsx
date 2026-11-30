import React, { useState } from 'react';
import {
  Wifi,
  Battery,
  ShieldCheck,
  Grid,
  Zap,
  Clock,
  Sparkles,
  Smartphone,
  Eye,
  Sliders,
} from 'lucide-react';
import { GangSwitch, ScenePreset } from '../utils/switchLogic.ts';
import { GangCard } from './GangCard.tsx';
import { SceneBar } from './SceneBar.tsx';
import { EnergyAnalytics } from './EnergyAnalytics.tsx';

interface MobileAppViewProps {
  gangs: GangSwitch[];
  onToggleGang: (id: number) => void;
  onBrightnessChange: (id: number, value: number) => void;
  onOpenSettings: (gang: GangSwitch) => void;
  onApplyScene: (scene: ScenePreset) => void;
  onAllOn: () => void;
  onAllOff: () => void;
  totalWatts: number;
  activeCount: number;
  onSwitchTo3DView?: () => void;
}

export const MobileAppView: React.FC<MobileAppViewProps> = ({
  gangs,
  onToggleGang,
  onBrightnessChange,
  onOpenSettings,
  onApplyScene,
  onAllOn,
  onAllOff,
  totalWatts,
  activeCount,
  onSwitchTo3DView,
}) => {
  const [activeTab, setActiveTab] = useState<'gangs' | 'energy' | 'automation'>('gangs');

  return (
    <div className="w-full max-w-[420px] mx-auto bg-slate-950 text-slate-100 rounded-none sm:rounded-[36px] border-0 sm:border-4 sm:border-slate-800 shadow-2xl flex flex-col overflow-hidden relative h-full max-h-full sm:h-[calc(100vh-5rem)] sm:max-h-[820px]">
      {/* Mobile Smartphone Status Bar */}
      <div className="pt-3 px-6 pb-2 flex items-center justify-between text-xs text-slate-400 select-none bg-slate-950 z-20">
        <span className="font-semibold text-slate-200 font-mono text-[11px]">9:41</span>
        {/* Dynamic Island Pill */}
        <div className="w-24 h-4.5 bg-black rounded-full flex items-center justify-center gap-1.5 border border-slate-800/80">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span className="text-[9px] font-mono text-cyan-300">8-GANG ON</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-300">
          <Wifi className="w-3.5 h-3.5" />
          <Battery className="w-4 h-4" />
        </div>
      </div>

      {/* App Header */}
      <div className="px-5 py-3 border-b border-slate-900 bg-slate-950/90 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
              SMARTGANG HUB
            </span>
            <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.2 rounded font-mono">
              v2.4
            </span>
          </div>
          <h2 className="text-base font-bold text-white tracking-tight">
            Living Room 8-Gang
          </h2>
        </div>

        {onSwitchTo3DView && (
          <button
            type="button"
            onClick={onSwitchTo3DView}
            aria-label="View interactive 3D switch plate"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>3D View</span>
          </button>
        )}
      </div>

      {/* Scrollable Content Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'gangs' && (
          <>
            {/* Quick Scenes & Master Action Bar */}
            <SceneBar
              onApplyScene={onApplyScene}
              onAllOn={onAllOn}
              onAllOff={onAllOff}
              activeCount={activeCount}
            />

            {/* Quick Wattage Summary Pill */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">
                    Current Load
                  </span>
                  <span className="text-sm font-bold font-mono text-cyan-300">
                    {totalWatts} W
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full inline-block">
                  Wi-Fi & Zigbee 3.0 Connected
                </span>
              </div>
            </div>

            {/* 8 Gang Control Cards (2 Columns) */}
            <div>
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="text-xs font-bold text-slate-300 uppercase font-mono tracking-wider">
                  Individual Gang Channels
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Tap card or 3D plate
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {gangs.map((gang) => (
                  <GangCard
                    key={gang.id}
                    gang={gang}
                    onToggle={onToggleGang}
                    onBrightnessChange={onBrightnessChange}
                    onOpenSettings={onOpenSettings}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'energy' && (
          <div className="space-y-4">
            <EnergyAnalytics totalWatts={totalWatts} />

            {/* Power Distribution breakdown per Gang */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
              <h4 className="text-xs font-bold text-slate-200 uppercase font-mono">
                Circuit Breakdown
              </h4>
              <div className="space-y-2">
                {gangs.map((g) => {
                  const draw = g.isOn
                    ? g.isDimmable
                      ? Math.round(g.wattage * (0.2 + 0.8 * (g.brightness / 100)))
                      : g.wattage
                    : 0;
                  const pct = totalWatts > 0 ? Math.round((draw / totalWatts) * 100) : 0;
                  return (
                    <div key={g.id} className="text-xs">
                      <div className="flex items-center justify-between text-slate-300 mb-1">
                        <span className="truncate max-w-[150px]">
                          0{g.id} {g.name}
                        </span>
                        <span className="font-mono text-slate-400 font-semibold">
                          {draw} W ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            g.isOn ? 'bg-cyan-400' : 'bg-transparent'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'automation' && (
          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-cyan-400">
                <Sparkles className="w-4 h-4" />
                <h4 className="text-xs font-bold uppercase font-mono text-slate-200">
                  Active Schedules & Timers
                </h4>
              </div>
              <p className="text-xs text-slate-400">
                Automations automatically switch individual relays based on time, presence, or timers.
              </p>
            </div>

            {/* Gangs with timers */}
            <div className="space-y-2">
              {gangs.map((g) => (
                <div
                  key={g.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/70 border border-slate-800"
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold ${
                        g.isOn
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      0{g.id}
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">
                        {g.name}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {g.timerSecondsLeft !== null && g.timerSecondsLeft > 0
                          ? `Auto-off in ${Math.ceil(g.timerSecondsLeft / 60)} mins`
                          : 'No countdown timer'}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenSettings(g)}
                    className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold px-2 py-1 rounded-lg bg-cyan-950/50 border border-cyan-500/20"
                  >
                    Set Timer
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Mobile Navigation Bar */}
      <div className="px-6 py-2.5 border-t border-slate-900 bg-slate-950 flex items-center justify-around z-20">
        <button
          type="button"
          onClick={() => setActiveTab('gangs')}
          aria-label="Gangs tab"
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors cursor-pointer ${
            activeTab === 'gangs' ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span>Gangs</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('energy')}
          aria-label="Energy tab"
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors cursor-pointer ${
            activeTab === 'energy' ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Zap className="w-5 h-5" />
          <span>Energy</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('automation')}
          aria-label="Automation tab"
          className={`flex flex-col items-center gap-1 text-[10px] font-semibold transition-colors cursor-pointer ${
            activeTab === 'automation' ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="w-5 h-5" />
          <span>Timers</span>
        </button>
      </div>

      {/* Home Indicator bar */}
      <div className="pb-1.5 flex justify-center bg-slate-950">
        <div className="w-32 h-1 bg-slate-700 rounded-full" />
      </div>
    </div>
  );
};
