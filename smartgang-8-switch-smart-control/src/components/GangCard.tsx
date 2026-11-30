import React from 'react';
import {
  Lightbulb,
  Fan,
  Tv,
  Snowflake,
  Sparkles,
  Lamp,
  Coffee,
  Power,
  SlidersHorizontal,
  Clock,
} from 'lucide-react';
import { GangSwitch } from '../utils/switchLogic.ts';

interface GangCardProps {
  gang: GangSwitch;
  onToggle: (id: number) => void;
  onBrightnessChange: (id: number, value: number) => void;
  onOpenSettings: (gang: GangSwitch) => void;
}

const ICON_MAP = {
  lightbulb: Lightbulb,
  fan: Fan,
  tv: Tv,
  snowflake: Snowflake,
  sparkles: Sparkles,
  lamp: Lamp,
  coffee: Coffee,
  power: Power,
};

export const GangCard: React.FC<GangCardProps> = ({
  gang,
  onToggle,
  onBrightnessChange,
  onOpenSettings,
}) => {
  const IconComponent = ICON_MAP[gang.icon] || Lightbulb;

  // Calculate live power draw
  const currentWatts = gang.isOn
    ? gang.isDimmable
      ? Math.round(gang.wattage * (0.2 + 0.8 * (gang.brightness / 100)))
      : gang.wattage
    : 0;

  return (
    <div
      className={`group relative rounded-2xl p-3.5 transition-all duration-200 border ${
        gang.isOn
          ? 'bg-slate-900/90 border-cyan-500/40 shadow-lg shadow-cyan-950/30'
          : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700/80'
      }`}
    >
      {/* Top row: Icon, Gang # chip, Power toggle button */}
      <div className="flex items-center justify-between gap-1.5 mb-2.5 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center transition-colors ${
              gang.isOn
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'bg-slate-800/70 text-slate-400 border border-slate-700/40'
            }`}
          >
            <IconComponent className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[9px] font-mono tracking-wider text-slate-400 uppercase font-semibold block">
              GANG 0{gang.id}
            </span>
            <h4 className="text-xs font-semibold text-slate-100 truncate">
              {gang.name}
            </h4>
          </div>
        </div>

        {/* Tactile Toggle Button */}
        <button
          type="button"
          onClick={() => onToggle(gang.id)}
          aria-label={`Toggle Gang 0${gang.id} ${gang.name}`}
          className={`relative w-10.5 h-6 shrink-0 rounded-full transition-colors duration-200 p-0.5 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 cursor-pointer ${
            gang.isOn ? 'bg-cyan-500' : 'bg-slate-800'
          }`}
        >
          <div
            className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
              gang.isOn ? 'translate-x-4.5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Middle row: Live power telemetry & active countdown timer badge */}
      <div className="flex items-center justify-between text-xs py-1 px-1 border-t border-slate-800/50 mb-2">
        <span className="font-mono text-slate-400 flex items-center gap-1">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              gang.isOn ? 'bg-cyan-400' : 'bg-slate-600'
            }`}
          />
          {gang.isOn ? `${currentWatts} W` : '0 W'}
        </span>

        {gang.timerSecondsLeft !== null && gang.timerSecondsLeft > 0 ? (
          <span className="text-[10px] font-mono text-amber-400 bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-500/30 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {Math.floor(gang.timerSecondsLeft / 60)}m
          </span>
        ) : (
          <span className="text-[10px] text-slate-400 font-medium">
            {gang.room}
          </span>
        )}
      </div>

      {/* Dimmer slider if dimmable load */}
      {gang.isDimmable && (
        <div className="space-y-1 pt-1">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>{gang.icon === 'fan' ? 'Speed' : 'Brightness'}</span>
            <span className={gang.isOn ? 'text-cyan-400 font-semibold' : 'text-slate-400'}>
              {gang.brightness}%
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            value={gang.brightness}
            onChange={(e) => onBrightnessChange(gang.id, parseInt(e.target.value, 10))}
            aria-label={`${gang.name} ${gang.icon === 'fan' ? 'Speed' : 'Brightness'} slider`}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
        </div>
      )}

      {/* Card Footer: Configure Button */}
      <div className="flex justify-end pt-1">
        <button
          type="button"
          onClick={() => onOpenSettings(gang)}
          aria-label={`Configure Gang 0${gang.id} ${gang.name}`}
          className="text-slate-400 hover:text-slate-200 text-[11px] font-medium flex items-center gap-1 py-0.5 px-1.5 rounded hover:bg-slate-800/60 transition-colors"
        >
          <SlidersHorizontal className="w-3 h-3" />
          <span>Config</span>
        </button>
      </div>
    </div>
  );
};
