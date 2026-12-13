import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, ExternalLink } from 'lucide-react';
import { COLOMBIA_CITIES } from '../data/catalog';

export function ColombiaCoverage() {
  const [activeCityId, setActiveCityId] = useState<string>(COLOMBIA_CITIES[0].id);

  const activeCity =
    COLOMBIA_CITIES.find((c) => c.id === activeCityId) ?? COLOMBIA_CITIES[0];

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    activeCity.showroomAddress
  )}`;

  return (
    <section id="cobertura" className="scroll-mt-20 border-b border-stone-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-wide text-amber-700">
            Presencia nacional en Colombia
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1E110B] sm:text-4xl text-balance">
            Más de 1,125 estaciones activas con instalación y soporte regional
          </h2>
          <p className="mt-3 text-base text-stone-600">
            Selecciona una región para consultar puntos instalados, zonas de mayor rotación de café y tiempos de soporte técnico.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Region Selector & Detail Panel */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {COLOMBIA_CITIES.map((city) => {
                const selected = city.id === activeCity.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setActiveCityId(city.id)}
                    aria-pressed={selected}
                    className={`rounded-xl border p-3.5 text-left transition-colors duration-150 cursor-pointer ${
                      selected
                        ? 'border-amber-700 bg-amber-50 text-[#1E110B]'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-amber-400 hover:bg-stone-50'
                    }`}
                  >
                    <span className="block text-sm font-bold truncate">{city.name}</span>
                    <span className="mt-1 block font-mono-nums text-xs text-amber-800">
                      {city.activePoints} equipos activos
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              data-testid="coverage-detail"
              className="mt-6 rounded-xl border border-stone-200 bg-stone-50 p-6"
            >
              <p className="text-xs font-medium text-amber-700">{activeCity.regionLabel}</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#1E110B]">
                {activeCity.name}
              </h3>

              <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-stone-200 pt-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-stone-500">Estaciones instaladas</dt>
                  <dd className="mt-0.5 font-mono-nums text-lg font-bold text-[#1E110B]">
                    {activeCity.activePoints} equipos activos
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-stone-500">Atención técnica en sitio</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-stone-900">
                    {activeCity.responseSla}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-stone-200 pt-4">
                <p className="text-xs font-medium text-stone-500">
                  Zonas de alta rentabilidad
                </p>
                <p className="mt-1 text-sm font-medium text-stone-800">
                  {activeCity.highlights.join(' · ')}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
                <div className="flex items-start gap-2 text-xs text-stone-600">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>{activeCity.showroomAddress}</span>
                </div>
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-900 hover:underline whitespace-nowrap shrink-0"
                >
                  Ver en Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Vector Map of Colombia */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-800/30 bg-gradient-to-br from-[#140B07] to-[#3A2014] p-6 text-white lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-amber-300">
                Mapa de cobertura nacional
              </span>
              <span className="font-mono-nums text-xs text-stone-300">
                1,125+ Estaciones
              </span>
            </div>

            <div className="relative my-4 mx-auto aspect-[4/5] w-full max-w-[300px]">
              <svg
                viewBox="0 0 100 115"
                className="h-full w-full"
                role="img"
                aria-label="Mapa interactivo de cobertura de Cafexpress en Colombia"
              >
                <path
                  d="M37 8 L49 10 L56 16 L54 25 L62 32 L68 42 L79 47 L75 59 L68 68 L62 84 L55 98 L45 106 L37 92 L30 78 L22 68 L19 52 L24 38 L29 24 Z"
                  fill="#2C170F"
                  stroke="#F59E0B"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                {COLOMBIA_CITIES.map((city) => (
                  <line
                    key={`line-${city.id}`}
                    x1={46}
                    y1={46}
                    x2={city.mapX}
                    y2={city.mapY}
                    stroke="#FBBF24"
                    strokeOpacity="0.45"
                    strokeWidth="0.8"
                    strokeDasharray="2 2"
                  />
                ))}
              </svg>

              {COLOMBIA_CITIES.map((city) => {
                const selected = city.id === activeCity.id;
                return (
                  <button
                    key={`pin-${city.id}`}
                    type="button"
                    onClick={() => setActiveCityId(city.id)}
                    aria-label={`Seleccionar ${city.name}`}
                    style={{ left: `${city.mapX}%`, top: `${city.mapY}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      selected
                        ? 'z-10 h-5 w-5 scale-110 border-white bg-amber-400'
                        : 'h-3.5 w-3.5 border-amber-100 bg-amber-600 hover:scale-125'
                    }`}
                  />
                );
              })}
            </div>

            <p className="text-center text-xs text-stone-200">
              Foco actual: <strong className="text-white">{activeCity.name}</strong> ({activeCity.activePoints} equipos)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
