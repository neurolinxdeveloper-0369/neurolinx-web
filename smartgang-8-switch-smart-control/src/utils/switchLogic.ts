/**
 * Pure switch logic and energy calculation helpers for the 8-gang smart switch.
 */

export interface GangSwitch {
  id: number;
  name: string;
  icon: 'lightbulb' | 'fan' | 'tv' | 'snowflake' | 'sparkles' | 'lamp' | 'coffee' | 'power';
  isOn: boolean;
  isDimmable: boolean;
  brightness: number; // 1-100%
  wattage: number; // Max rated wattage
  loadType: 'lighting' | 'motor' | 'appliance' | 'ambient';
  timerSecondsLeft: number | null; // countdown timer
  room: string;
}

export type SwitchFinish = 'obsidian' | 'polar_white' | 'champagne_gold' | 'space_titanium';

export interface SwitchFinishConfig {
  id: SwitchFinish;
  name: string;
  plateColor: number;
  plateRoughness: number;
  plateMetalness: number;
  bezelColor: number;
  bezelRoughness: number;
  bezelMetalness: number;
  rockerColor: number;
  rockerRoughness: number;
  rockerMetalness: number;
  accentColor: string;
}

export const SWITCH_FINISHES: Record<SwitchFinish, SwitchFinishConfig> = {
  obsidian: {
    id: 'obsidian',
    name: 'Obsidian Black',
    plateColor: 0x14171d,
    plateRoughness: 0.12,
    plateMetalness: 0.85,
    bezelColor: 0x22262f,
    bezelRoughness: 0.2,
    bezelMetalness: 0.9,
    rockerColor: 0x1a1e26,
    rockerRoughness: 0.18,
    rockerMetalness: 0.75,
    accentColor: '#38bdf8',
  },
  polar_white: {
    id: 'polar_white',
    name: 'Polar Architectural White',
    plateColor: 0xf3f5f8,
    plateRoughness: 0.15,
    plateMetalness: 0.1,
    bezelColor: 0xd8dde4,
    bezelRoughness: 0.25,
    bezelMetalness: 0.3,
    rockerColor: 0xffffff,
    rockerRoughness: 0.2,
    rockerMetalness: 0.05,
    accentColor: '#0ea5e9',
  },
  champagne_gold: {
    id: 'champagne_gold',
    name: 'Brushed Champagne Gold',
    plateColor: 0xcdb284,
    plateRoughness: 0.28,
    plateMetalness: 0.92,
    bezelColor: 0xb5996b,
    bezelRoughness: 0.25,
    bezelMetalness: 0.95,
    rockerColor: 0xd8c298,
    rockerRoughness: 0.22,
    rockerMetalness: 0.88,
    accentColor: '#f59e0b',
  },
  space_titanium: {
    id: 'space_titanium',
    name: 'Space Grey Titanium',
    plateColor: 0x474c55,
    plateRoughness: 0.24,
    plateMetalness: 0.88,
    bezelColor: 0x33373e,
    bezelRoughness: 0.2,
    bezelMetalness: 0.92,
    rockerColor: 0x515661,
    rockerRoughness: 0.22,
    rockerMetalness: 0.85,
    accentColor: '#06b6d4',
  },
};

export const INITIAL_GANGS: GangSwitch[] = [
  {
    id: 1,
    name: 'Main Chandelier',
    icon: 'sparkles',
    isOn: true,
    isDimmable: true,
    brightness: 80,
    wattage: 75,
    loadType: 'lighting',
    timerSecondsLeft: null,
    room: 'Living Room',
  },
  {
    id: 2,
    name: 'Ceiling Fan',
    icon: 'fan',
    isOn: true,
    isDimmable: true, // fan speed
    brightness: 60,
    wattage: 65,
    loadType: 'motor',
    timerSecondsLeft: null,
    room: 'Living Room',
  },
  {
    id: 3,
    name: 'Recessed Spots',
    icon: 'lightbulb',
    isOn: false,
    isDimmable: true,
    brightness: 100,
    wattage: 50,
    loadType: 'lighting',
    timerSecondsLeft: null,
    room: 'Living Room',
  },
  {
    id: 4,
    name: 'Cove Ambient LED',
    icon: 'lamp',
    isOn: true,
    isDimmable: true,
    brightness: 45,
    wattage: 30,
    loadType: 'ambient',
    timerSecondsLeft: null,
    room: 'Living Room',
  },
  {
    id: 5,
    name: 'Entertainment Bar',
    icon: 'tv',
    isOn: false,
    isDimmable: false,
    brightness: 100,
    wattage: 120,
    loadType: 'appliance',
    timerSecondsLeft: null,
    room: 'Living Room',
  },
  {
    id: 6,
    name: 'Air Conditioner',
    icon: 'snowflake',
    isOn: true,
    isDimmable: false,
    brightness: 100,
    wattage: 850,
    loadType: 'motor',
    timerSecondsLeft: null,
    room: 'Living Room',
  },
  {
    id: 7,
    name: 'Balcony Lights',
    icon: 'lightbulb',
    isOn: false,
    isDimmable: false,
    brightness: 100,
    wattage: 25,
    loadType: 'lighting',
    timerSecondsLeft: null,
    room: 'Balcony',
  },
  {
    id: 8,
    name: 'Barista Espresso',
    icon: 'coffee',
    isOn: false,
    isDimmable: false,
    brightness: 100,
    wattage: 1100,
    loadType: 'appliance',
    timerSecondsLeft: null,
    room: 'Dining',
  },
];

export function toggleGangState(gangs: GangSwitch[], id: number): GangSwitch[] {
  return gangs.map((g) => {
    if (g.id === id) {
      return { ...g, isOn: !g.isOn };
    }
    return g;
  });
}

export function setGangBrightness(gangs: GangSwitch[], id: number, brightness: number): GangSwitch[] {
  const clamped = Math.max(1, Math.min(100, Math.round(brightness)));
  return gangs.map((g) => {
    if (g.id === id) {
      return {
        ...g,
        brightness: clamped,
        isOn: clamped > 0 ? true : g.isOn,
      };
    }
    return g;
  });
}

export function setAllGangs(gangs: GangSwitch[], targetState: boolean): GangSwitch[] {
  return gangs.map((g) => ({
    ...g,
    isOn: targetState,
  }));
}

export function calculateTotalWattage(gangs: GangSwitch[]): number {
  return gangs.reduce((total, g) => {
    if (!g.isOn) return total;
    if (g.isDimmable) {
      // Dimmable load draws power scaled by brightness factor
      const effectiveWatt = Math.round(g.wattage * (0.2 + 0.8 * (g.brightness / 100)));
      return total + effectiveWatt;
    }
    return total + g.wattage;
  }, 0);
}

export function countActiveGangs(gangs: GangSwitch[]): number {
  return gangs.filter((g) => g.isOn).length;
}

export type ScenePreset = 'movie' | 'focus' | 'goodnight' | 'all_on' | 'eco';

export function applyScenePreset(gangs: GangSwitch[], scene: ScenePreset): GangSwitch[] {
  switch (scene) {
    case 'movie':
      // Dims chandelier, ambient on low, TV on, AC on, spots off
      return gangs.map((g) => {
        if (g.id === 1) return { ...g, isOn: false };
        if (g.id === 2) return { ...g, isOn: true, brightness: 40 }; // fan quiet
        if (g.id === 3) return { ...g, isOn: false };
        if (g.id === 4) return { ...g, isOn: true, brightness: 20 }; // dim cove
        if (g.id === 5) return { ...g, isOn: true }; // TV on
        if (g.id === 6) return { ...g, isOn: true }; // AC on
        if (g.id === 7) return { ...g, isOn: false };
        if (g.id === 8) return { ...g, isOn: false };
        return g;
      });

    case 'focus':
      // Bright task spots and main chandelier, AC comfortable, coffee on
      return gangs.map((g) => {
        if (g.id === 1) return { ...g, isOn: true, brightness: 90 };
        if (g.id === 2) return { ...g, isOn: true, brightness: 70 };
        if (g.id === 3) return { ...g, isOn: true, brightness: 100 };
        if (g.id === 4) return { ...g, isOn: false };
        if (g.id === 5) return { ...g, isOn: false };
        if (g.id === 6) return { ...g, isOn: true };
        if (g.id === 7) return { ...g, isOn: false };
        if (g.id === 8) return { ...g, isOn: true };
        return g;
      });

    case 'goodnight':
      // Turn off everything except soft ambient at 10%
      return gangs.map((g) => {
        if (g.id === 4) return { ...g, isOn: true, brightness: 10 };
        if (g.id === 2) return { ...g, isOn: true, brightness: 40 }; // fan whisper
        return { ...g, isOn: false };
      });

    case 'eco':
      // Max energy saving: turn off high-drain appliances, dim lights to 50%
      return gangs.map((g) => {
        if (g.loadType === 'appliance') return { ...g, isOn: false };
        if (g.id === 6) return { ...g, isOn: false }; // AC off in eco
        if (g.isDimmable) return { ...g, isOn: g.isOn, brightness: Math.min(g.brightness, 50) };
        return g;
      });

    case 'all_on':
      return gangs.map((g) => ({ ...g, isOn: true }));

    default:
      return gangs;
  }
}

export function formatWattage(watts: number): string {
  if (watts >= 1000) {
    return `${(watts / 1000).toFixed(2)} kW`;
  }
  return `${watts} W`;
}

export function validateGangName(name: string): { valid: boolean; error?: string } {
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters long' };
  }
  if (trimmed.length > 25) {
    return { valid: false, error: 'Name cannot exceed 25 characters' };
  }
  return { valid: true };
}
