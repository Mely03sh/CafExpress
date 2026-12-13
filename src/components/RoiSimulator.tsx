import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  calculateRoi,
  formatCop,
  MACHINE_ECONOMICS,
  type MachineModelId,
  type ZoneTier,
} from '../utils/roiCalculator';

interface RoiSimulatorProps {
  onSelectScenario: (modelName: string) => void;
}

const MODEL_OPTIONS: { id: MachineModelId; shortLabel: string }[] = [
  { id: 'kiosco-express', shortLabel: 'Kiosco Barista 24/7' },
  { id: 'doble-molino', shortLabel: 'Doble Molino' },
  { id: 'cold-brew', shortLabel: 'Cold Brew Frío' },
  { id: 'torre-corporativa', shortLabel: 'Barra Corporativa' },
];

const ZONE_OPTIONS: { id: ZoneTier; label: string; hint: string }[] = [
  { id: 'oficinas-clinicas', label: 'Oficinas / Clínicas', hint: 'Consumo laboral constante' },
  { id: 'universidad-gym', label: 'Universidades / Gym', hint: '+14% rotación diaria' },
  { id: 'centro-comercial', label: 'Centro Comercial', hint: '+26% tráfico peatonal' },
];

export function RoiSimulator({ onSelectScenario }: RoiSimulatorProps) {
  const [modelId, setModelId] = useState<MachineModelId>('kiosco-express');
  const [dailyUnits, setDailyUnits] = useState<number>(
    MACHINE_ECONOMICS['kiosco-express'].defaultDailyUnits
  );
  const [zone, setZone] = useState<ZoneTier>('universidad-gym');
  const [digitalPaymentsEnabled, setDigitalPaymentsEnabled] = useState<boolean>(true);

  const econ = MACHINE_ECONOMICS[modelId];

  const handleModelChange = (nextModel: MachineModelId) => {
    setModelId(nextModel);
    setDailyUnits(MACHINE_ECONOMICS[nextModel].defaultDailyUnits);
  };

  const result = useMemo(
    () =>
      calculateRoi({
        modelId,
        dailyUnits,
        zone,
        digitalPaymentsEnabled,
      }),
    [modelId, dailyUnits, zone, digitalPaymentsEnabled]
  );

  return (
    <section
      id="simulador"
      className="scroll-mt-20 border-b border-stone-200 bg-stone-50 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-wide text-amber-700">
            Proyección financiera transparente
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1E110B] sm:text-4xl text-balance">
            Simula tus ingresos mensuales en pesos colombianos
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Ajusta el formato de estación de café, la ubicación en tu ciudad y las tazas diarias para calcular tu utilidad neta después de grano tostado, leche, vasos y energía.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <span className="block text-sm font-semibold text-[#1E110B]">
                1. Elige la estación automática de café
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {MODEL_OPTIONS.map((opt) => {
                  const active = modelId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleModelChange(opt.id)}
                      aria-pressed={active}
                      className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'border-amber-700 bg-amber-50 text-amber-950'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-amber-400 hover:bg-stone-50'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="daily-units-range"
                  className="text-sm font-semibold text-[#1E110B]"
                >
                  2. Demanda base estimada
                </label>
                <span className="font-mono-nums text-sm font-semibold text-amber-800">
                  {dailyUnits} {econ.unitLabel}
                </span>
              </div>
              <input
                id="daily-units-range"
                type="range"
                min={econ.minDailyUnits}
                max={econ.maxDailyUnits}
                value={dailyUnits}
                onChange={(e) => setDailyUnits(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-stone-200 accent-amber-700"
              />
              <div className="mt-1.5 flex justify-between text-xs text-stone-500 font-mono-nums">
                <span>{econ.minDailyUnits} mín.</span>
                <span>Ticket promedio: {formatCop(econ.pricePerUnitCop)}</span>
                <span>{econ.maxDailyUnits} máx.</span>
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#1E110B]">
                3. Tipo de ubicación en tu ciudad
              </span>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {ZONE_OPTIONS.map((z) => {
                  const active = zone === z.id;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZone(z.id)}
                      aria-pressed={active}
                      className={`rounded-lg border p-3 text-left transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-amber-700 bg-amber-50 text-amber-950'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-amber-400 hover:bg-stone-50'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{z.label}</span>
                      <span className="mt-0.5 block text-[11px] text-stone-500">{z.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3.5">
              <div>
                <p className="text-sm font-semibold text-[#1E110B]">
                  Incluir lector QR Nequi / Daviplata y Contactless
                </p>
                <p className="text-xs text-stone-600">
                  Aumenta hasta un 16% los consumos impulsivos en oficinas, universidades y plazas
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={digitalPaymentsEnabled}
                aria-label="Incluir lector QR Nequi y Daviplata"
                onClick={() => setDigitalPaymentsEnabled((prev) => !prev)}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 ${
                  digitalPaymentsEnabled ? 'bg-amber-700' : 'bg-stone-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-150 ${
                    digitalPaymentsEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#1A0E09] to-[#361D13] p-6 text-white sm:p-7 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-amber-300">
                Resultado estimado · {result.modelName}
              </p>

              <div className="mt-4">
                <p className="text-xs text-stone-200">Utilidad neta mensual estimada</p>
                <p
                  data-testid="roi-monthly-net"
                  className="mt-1 font-mono-nums text-3xl font-bold tracking-tight text-white sm:text-4xl"
                >
                  {formatCop(result.monthlyNetCop)}
                </p>
                <p className="mt-1 text-xs text-stone-300">
                  Basado en {result.effectiveDailyUnits} {result.unitLabel} efectivos
                </p>
              </div>

              <dl className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-stone-200">Venta bruta mensual</dt>
                  <dd className="font-mono-nums font-semibold text-white">
                    {formatCop(result.monthlyGrossCop)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-stone-200">Grano, insumos y energía</dt>
                  <dd className="font-mono-nums text-stone-300">
                    -{formatCop(result.monthlyCostCop)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-white/15 pt-3">
                  <dt className="text-stone-200">Inversión equipo llave en mano</dt>
                  <dd className="font-mono-nums font-medium text-white">
                    {formatCop(result.investmentCop)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-stone-200">Retorno estimado de capital</dt>
                  <dd
                    data-testid="roi-payback"
                    className="font-mono-nums font-bold text-amber-300"
                  >
                    {result.paybackMonths} meses
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onSelectScenario(result.modelName)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 transition-colors duration-150 hover:bg-amber-300 cursor-pointer whitespace-nowrap"
              >
                Cotizar este escenario
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-2.5 text-center text-[11px] text-stone-300/80">
                Cifras referenciales para Colombia. El estudio final valida flujo peatonal y punto de instalación.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
