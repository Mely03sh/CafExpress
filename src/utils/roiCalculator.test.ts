import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateRoi,
  formatCop,
  normalizeColombianPhone,
  validateLeadForm,
} from './roiCalculator';

test('calculateRoi computes higher net profit with shopping mall traffic and QR digital payments', () => {
  const baseline = calculateRoi({
    modelId: 'kiosco-express',
    dailyUnits: 90,
    zone: 'oficinas-clinicas',
    digitalPaymentsEnabled: false,
  });

  const boosted = calculateRoi({
    modelId: 'kiosco-express',
    dailyUnits: 90,
    zone: 'centro-comercial',
    digitalPaymentsEnabled: true,
  });

  assert.equal(baseline.effectiveDailyUnits, 90);
  assert.ok(boosted.monthlyNetCop > baseline.monthlyNetCop);
  assert.ok(boosted.paybackMonths < baseline.paybackMonths);
});

test('calculateRoi supports cold brew and corporate coffee tower models cleanly', () => {
  const coldBrew = calculateRoi({
    modelId: 'cold-brew',
    dailyUnits: 65,
    zone: 'universidad-gym',
    digitalPaymentsEnabled: true,
  });

  const corporate = calculateRoi({
    modelId: 'torre-corporativa',
    dailyUnits: 115,
    zone: 'centro-comercial',
    digitalPaymentsEnabled: true,
  });

  assert.ok(coldBrew.monthlyNetCop > 6000000);
  assert.ok(corporate.paybackMonths < 8);
});

test('calculateRoi clamps out-of-range daily cups to model boundaries', () => {
  const low = calculateRoi({
    modelId: 'doble-molino',
    dailyUnits: 3,
    zone: 'oficinas-clinicas',
    digitalPaymentsEnabled: false,
  });

  assert.equal(low.effectiveDailyUnits, 30);
  assert.ok(low.paybackMonths > 0);
});

test('normalizeColombianPhone strips +57 country prefix cleanly', () => {
  assert.equal(normalizeColombianPhone('+57 310 456 7890'), '3104567890');
  assert.equal(normalizeColombianPhone('300-123-4567'), '3001234567');
});

test('validateLeadForm flags invalid inputs and accepts valid Colombian coffee station lead', () => {
  const invalid = validateLeadForm({
    solution: '',
    fullName: 'Al',
    phone: '12345',
    city: '',
  });

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.solution);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.city);

  const valid = validateLeadForm({
    solution: 'Kiosco Barista Smart 24/7',
    fullName: 'Camila Andrea Restrepo',
    phone: '+57 315 890 1234',
    city: 'Medellín, Antioquia',
  });

  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
  assert.equal(valid.normalizedPhone, '3158901234');
});

test('formatCop formats Colombian pesos without decimals', () => {
  const formatted = formatCop(6500000);
  assert.ok(formatted.includes('6.500.000') || formatted.includes('6,500,000'));
});
