import React from 'react';
import { Gauge, Activity, Thermometer, ShieldCheck } from 'lucide-react';
import { formatWattage } from '../utils/switchLogic.ts';

interface EnergyAnalyticsProps {
  totalWatts: number;
  maxCapacityWatts?: number;
}

export const EnergyAnalytics: React.FC<EnergyAnalyticsProps> = ({
  totalWatts,
  maxCapacityWatts = 2500,
}) => {
  const percentage = Math.min(100, Math.round((totalWatts / maxCapacityWatts) * 100));

  // Determine load status color
  const statusColor =
    percentage > 85 ? 'text-rose-400' : percentage > 60 ? 'text-amber-400' : 'text-emerald-400';

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3.5">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
            <Gauge className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-slate-200">Load Telemetry</span>
        </div>
        <span className={`text-xs font-mono font-semibold ${statusColor}`}>
          {percentage}% LOAD
        </span>
      </div>

      {/* Main Wattage Gauge Bar */}
      <div>
        <div className="flex items-baseline justify-between mb-1.5">
          <span className="text-2xl font-bold font-mono text-slate-100 tracking-tight">
            {formatWattage(totalWatts)}
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            / {formatWattage(maxCapacityWatts)} MAX
          </span>
        </div>

        {/* Progress track */}
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 rounded-full ${
              percentage > 85
                ? 'bg-rose-500'
                : percentage > 60
                ? 'bg-amber-400'
                : 'bg-gradient-to-r from-cyan-500 to-emerald-400'
            }`}
            style={{ width: `${Math.max(2, percentage)}%` }}
          />
        </div>
      </div>

      {/* Secondary Sensor Readouts */}
      <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-800/60 text-center">
        <div className="p-2 rounded-xl bg-slate-950/50 border border-slate-800/80">
          <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 font-medium mb-0.5">
            <Activity className="w-3 h-3 text-cyan-400" />
            <span>Line Volts</span>
          </div>
          <span className="font-mono text-xs font-bold text-slate-200">230.2 V</span>
        </div>

        <div className="p-2 rounded-xl bg-slate-950/50 border border-slate-800/80">
          <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 font-medium mb-0.5">
            <Thermometer className="w-3 h-3 text-amber-400" />
            <span>Temp</span>
          </div>
          <span className="font-mono text-xs font-bold text-slate-200">32.8 °C</span>
        </div>

        <div className="p-2 rounded-xl bg-slate-950/50 border border-slate-800/80">
          <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 font-medium mb-0.5">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Relays</span>
          </div>
          <span className="font-mono text-xs font-bold text-emerald-400">NORMAL</span>
        </div>
      </div>
    </div>
  );
};
