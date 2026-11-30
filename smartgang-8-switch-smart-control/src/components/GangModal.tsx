import React, { useState } from 'react';
import { X, Check, Clock, AlertCircle } from 'lucide-react';
import { GangSwitch, validateGangName } from '../utils/switchLogic.ts';

interface GangModalProps {
  gang: GangSwitch | null;
  onClose: () => void;
  onSave: (updatedGang: GangSwitch) => void;
}

const AVAILABLE_ICONS: Array<{ id: GangSwitch['icon']; label: string }> = [
  { id: 'sparkles', label: 'Chandelier' },
  { id: 'lightbulb', label: 'Light' },
  { id: 'fan', label: 'Ceiling Fan' },
  { id: 'lamp', label: 'Ambient Lamp' },
  { id: 'tv', label: 'Television' },
  { id: 'snowflake', label: 'AC / Climate' },
  { id: 'coffee', label: 'Appliance' },
  { id: 'power', label: 'Power Outlet' },
];

const ROOM_OPTIONS = ['Living Room', 'Dining', 'Master Bedroom', 'Kitchen', 'Balcony', 'Corridor'];

export const GangModal: React.FC<GangModalProps> = ({ gang, onClose, onSave }) => {
  if (!gang) return null;

  const [name, setName] = useState(gang.name);
  const [icon, setIcon] = useState<GangSwitch['icon']>(gang.icon);
  const [room, setRoom] = useState(gang.room);
  const [isDimmable, setIsDimmable] = useState(gang.isDimmable);
  const [wattage, setWattage] = useState(gang.wattage);
  const [timerMinutes, setTimerMinutes] = useState<number | ''>(
    gang.timerSecondsLeft ? Math.ceil(gang.timerSecondsLeft / 60) : ''
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateGangName(name);
    if (!validation.valid) {
      setErrorMsg(validation.error || 'Invalid name');
      return;
    }

    const timerSecs =
      timerMinutes === '' || Number(timerMinutes) <= 0
        ? null
        : Math.round(Number(timerMinutes) * 60);

    onSave({
      ...gang,
      name: name.trim(),
      icon,
      room,
      isDimmable,
      wattage: Math.max(5, Math.min(3000, Number(wattage) || 50)),
      timerSecondsLeft: timerSecs,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gang-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
    >
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/40">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
              Gang 0{gang.id} Configuration
            </span>
            <h3 id="gang-modal-title" className="text-base font-bold text-slate-100">
              Edit Switch Settings
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-5 space-y-4 text-sm max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Name Input */}
          <div className="space-y-1.5">
            <label htmlFor="gang-name" className="block text-xs font-semibold text-slate-300">
              Gang Name / Label
            </label>
            <input
              id="gang-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              maxLength={25}
              required
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-500 text-sm"
              placeholder="e.g. Master Chandelier"
            />
          </div>

          {/* Room Selector */}
          <div className="space-y-1.5">
            <label htmlFor="gang-room" className="block text-xs font-semibold text-slate-300">
              Assigned Room / Zone
            </label>
            <select
              id="gang-room"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-500 text-sm"
            >
              {ROOM_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Icon Selection */}
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-300">Iconography</span>
            <div className="grid grid-cols-4 gap-2">
              {AVAILABLE_ICONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIcon(item.id)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border text-xs gap-1 transition-colors ${
                    icon === item.id
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[10px] truncate max-w-full font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Dimmable switch toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/50 border border-slate-800">
            <div>
              <span className="font-semibold text-slate-200 block text-xs">Dimming / Speed Control</span>
              <span className="text-[11px] text-slate-400">Enable slider for TRIAC dimmable lights & fans</span>
            </div>
            <button
              type="button"
              onClick={() => setIsDimmable(!isDimmable)}
              className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                isDimmable ? 'bg-cyan-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  isDimmable ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Rated Wattage */}
          <div className="space-y-1.5">
            <label htmlFor="gang-wattage" className="block text-xs font-semibold text-slate-300">
              Rated Appliance Load (Watts)
            </label>
            <input
              id="gang-wattage"
              type="number"
              min="5"
              max="3000"
              value={wattage}
              onChange={(e) => setWattage(parseInt(e.target.value, 10) || 0)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 font-mono text-sm focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Countdown Auto-Off Timer */}
          <div className="space-y-2 p-3 rounded-xl bg-slate-950/50 border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Auto-Off Countdown Timer</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="720"
                value={timerMinutes}
                onChange={(e) =>
                  setTimerMinutes(e.target.value === '' ? '' : parseInt(e.target.value, 10))
                }
                placeholder="Minutes (e.g. 15)"
                className="flex-1 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 font-mono text-xs focus:outline-none focus:border-amber-400"
              />
              <button
                type="button"
                onClick={() => setTimerMinutes('')}
                className="px-2 py-1.5 rounded bg-slate-800 text-slate-400 hover:text-white text-xs"
              >
                Clear
              </button>
            </div>
            {/* Quick preset buttons */}
            <div className="flex items-center gap-1.5 text-[11px]">
              {[5, 15, 30, 60].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTimerMinutes(m)}
                  className="px-2 py-1 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-mono"
                >
                  +{m}m
                </button>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Save Gang Settings</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
