export type MachineModelId =
  | 'kiosco-express'
  | 'doble-molino'
  | 'cold-brew'
  | 'torre-corporativa';

export type ZoneTier = 'oficinas-clinicas' | 'universidad-gym' | 'centro-comercial';

export interface RoiInput {
  modelId: MachineModelId;
  dailyUnits: number;
  zone: ZoneTier;
  digitalPaymentsEnabled: boolean;
}

export interface RoiResult {
  modelName: string;
  unitLabel: string;
  pricePerUnitCop: number;
  effectiveDailyUnits: number;
  monthlyGrossCop: number;
  monthlyCostCop: number;
  monthlyNetCop: number;
  investmentCop: number;
  paybackMonths: number;
}

export interface MachineEconomics {
  id: MachineModelId;
  name: string;
  unitLabel: string;
  defaultDailyUnits: number;
  minDailyUnits: number;
  maxDailyUnits: number;
  pricePerUnitCop: number;
  variableCostRatio: number;
  fixedMonthlyOverheadCop: number;
  investmentCop: number;
}

export const MACHINE_ECONOMICS: Record<MachineModelId, MachineEconomics> = {
  'kiosco-express': {
    id: 'kiosco-express',
    name: 'Kiosco Barista Smart 24/7',
    unitLabel: 'bebidas / día',
    defaultDailyUnits: 90,
    minDailyUnits: 40,
    maxDailyUnits: 180,
    pricePerUnitCop: 5500,
    variableCostRatio: 0.26,
    fixedMonthlyOverheadCop: 520000,
    investmentCop: 34900000,
  },
  'doble-molino': {
    id: 'doble-molino',
    name: 'Estación Grano en Origen Doble Molino',
    unitLabel: 'tazas gourmet / día',
    defaultDailyUnits: 70,
    minDailyUnits: 30,
    maxDailyUnits: 150,
    pricePerUnitCop: 6200,
    variableCostRatio: 0.27,
    fixedMonthlyOverheadCop: 480000,
    investmentCop: 29800000,
  },
  'cold-brew': {
    id: 'cold-brew',
    name: 'Estación Cold Brew & Bebidas Frías',
    unitLabel: 'vasos fríos / día',
    defaultDailyUnits: 65,
    minDailyUnits: 25,
    maxDailyUnits: 140,
    pricePerUnitCop: 7500,
    variableCostRatio: 0.29,
    fixedMonthlyOverheadCop: 590000,
    investmentCop: 36500000,
  },
  'torre-corporativa': {
    id: 'torre-corporativa',
    name: 'Barra Autónoma Corporativa y Clínicas',
    unitLabel: 'espressos y lattes / día',
    defaultDailyUnits: 115,
    minDailyUnits: 50,
    maxDailyUnits: 240,
    pricePerUnitCop: 4800,
    variableCostRatio: 0.24,
    fixedMonthlyOverheadCop: 460000,
    investmentCop: 31500000,
  },
};

const ZONE_MULTIPLIER: Record<ZoneTier, number> = {
  'oficinas-clinicas': 1.0,
  'universidad-gym': 1.14,
  'centro-comercial': 1.26,
};

export function calculateRoi(input: RoiInput): RoiResult {
  const econ = MACHINE_ECONOMICS[input.modelId];
  const clampedUnits = Math.max(
    econ.minDailyUnits,
    Math.min(econ.maxDailyUnits, Math.round(input.dailyUnits))
  );
  const zoneFactor = ZONE_MULTIPLIER[input.zone];
  const digitalBoost = input.digitalPaymentsEnabled ? 1.16 : 1.0;

  const effectiveDailyUnits = Math.round(clampedUnits * zoneFactor * digitalBoost);
  const monthlyGrossCop = effectiveDailyUnits * 30 * econ.pricePerUnitCop;
  const variableCostCop = Math.round(monthlyGrossCop * econ.variableCostRatio);
  const monthlyCostCop = variableCostCop + econ.fixedMonthlyOverheadCop;
  const monthlyNetCop = Math.max(0, monthlyGrossCop - monthlyCostCop);

  const paybackMonths =
    monthlyNetCop > 0
      ? Number((econ.investmentCop / monthlyNetCop).toFixed(1))
      : 99;

  return {
    modelName: econ.name,
    unitLabel: econ.unitLabel,
    pricePerUnitCop: econ.pricePerUnitCop,
    effectiveDailyUnits,
    monthlyGrossCop,
    monthlyCostCop,
    monthlyNetCop,
    investmentCop: econ.investmentCop,
    paybackMonths,
  };
}

export function formatCop(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount);
}

export interface LeadFormPayload {
  solution: string;
  fullName: string;
  phone: string;
  city: string;
}

export interface LeadValidationErrors {
  solution?: string;
  fullName?: string;
  phone?: string;
  city?: string;
}

export function normalizeColombianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('57') && digits.length === 12) {
    return digits.slice(2);
  }
  return digits;
}

export function validateLeadForm(payload: LeadFormPayload): {
  valid: boolean;
  errors: LeadValidationErrors;
  normalizedPhone: string;
} {
  const errors: LeadValidationErrors = {};
  const trimmedName = payload.fullName.trim();
  const normalizedPhone = normalizeColombianPhone(payload.phone);

  if (!payload.solution.trim()) {
    errors.solution = 'Selecciona la estación de café que te interesa.';
  }

  if (trimmedName.length < 3) {
    errors.fullName = 'Ingresa tu nombre completo (mínimo 3 caracteres).';
  }

  if (!/^3\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Ingresa un celular colombiano válido de 10 dígitos (ej. 310 456 7890).';
  }

  if (!payload.city.trim()) {
    errors.city = 'Selecciona tu ciudad o departamento en Colombia.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone,
  };
}
