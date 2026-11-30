import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toggleGangState,
  setGangBrightness,
  setAllGangs,
  calculateTotalWattage,
  countActiveGangs,
  applyScenePreset,
  formatWattage,
  validateGangName,
  INITIAL_GANGS,
} from './switchLogic.ts';

test('toggleGangState toggles target switch correctly without mutating others', () => {
  const initial = [...INITIAL_GANGS];
  const gang1InitialState = initial[0].isOn;
  const updated = toggleGangState(initial, 1);
  assert.equal(updated[0].isOn, !gang1InitialState);
  assert.equal(updated[1].isOn, initial[1].isOn);
});

test('setGangBrightness clamps between 1 and 100', () => {
  const updatedHigh = setGangBrightness(INITIAL_GANGS, 1, 150);
  assert.equal(updatedHigh[0].brightness, 100);

  const updatedLow = setGangBrightness(INITIAL_GANGS, 1, -10);
  assert.equal(updatedLow[0].brightness, 1);
});

test('setAllGangs turns all switches ON or OFF', () => {
  const allOff = setAllGangs(INITIAL_GANGS, false);
  assert.equal(countActiveGangs(allOff), 0);
  assert.equal(calculateTotalWattage(allOff), 0);

  const allOn = setAllGangs(INITIAL_GANGS, true);
  assert.equal(countActiveGangs(allOn), 8);
  assert.ok(calculateTotalWattage(allOn) > 1000);
});

test('calculateTotalWattage calculates dimming-weighted wattage', () => {
  const singleGang = [
    {
      id: 1,
      name: 'Test Bulb',
      icon: 'lightbulb' as const,
      isOn: true,
      isDimmable: true,
      brightness: 50,
      wattage: 100,
      loadType: 'lighting' as const,
      timerSecondsLeft: null,
      room: 'Living Room',
    },
  ];
  // 100 * (0.2 + 0.8 * 0.5) = 100 * 0.6 = 60W
  assert.equal(calculateTotalWattage(singleGang), 60);
});

test('applyScenePreset applies goodnight mode with only ambient', () => {
  const night = applyScenePreset(INITIAL_GANGS, 'goodnight');
  const activeIds = night.filter((g) => g.isOn).map((g) => g.id);
  assert.ok(activeIds.includes(4), 'Cove ambient should be kept for gentle night glow');
  assert.ok(!activeIds.includes(1), 'Main chandelier must be off');
  assert.ok(!activeIds.includes(6), 'High wattage AC/appliances must be off');
});

test('formatWattage formats watts and kilowatts cleanly', () => {
  assert.equal(formatWattage(350), '350 W');
  assert.equal(formatWattage(1250), '1.25 kW');
});

test('validateGangName enforces proper character limits', () => {
  assert.equal(validateGangName('A').valid, false);
  assert.equal(validateGangName('   ').valid, false);
  assert.equal(validateGangName('Master Chandelier').valid, true);
  assert.equal(validateGangName('Super Long Excessive Gang Title Over Limit').valid, false);
});
