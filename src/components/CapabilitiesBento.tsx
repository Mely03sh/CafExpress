import { motion } from 'motion/react';

export function CapabilitiesBento() {
  return (
    <section className="border-b border-stone-200 bg-stone-50 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-wide text-amber-700">
            Respaldo integral llave en mano
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1E110B] sm:text-4xl text-balance">
            Tecnología barista pensada para operar sin complicaciones desde el día uno
          </h2>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3 }}
            className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <p className="font-mono-nums text-xs font-semibold text-amber-700">
              01. Control de insumos y ventas desde tu celular
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#1E110B]">
              Telemetría en tiempo real y cobro con Nequi, Daviplata y tarjeta
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Cada estación reporta bebidas preparadas, bebida más vendida por horario, nivel de grano en tolvas, vasos disponibles y recaudo en vivo a tu panel móvil. Recibes alertas anticipadas antes de que un insumo se agote.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-stone-100 pt-5 text-xs">
              <div>
                <span className="block text-stone-500">Medios de pago</span>
                <span className="mt-1 block font-semibold text-[#1E110B]">
                  QR + Contactless + Efectivo
                </span>
              </div>
              <div>
                <span className="block text-stone-500">Calibración</span>
                <span className="mt-1 block font-semibold text-[#1E110B]">
                  9 bares constantes
                </span>
              </div>
              <div>
                <span className="block text-stone-500">Supervisión</span>
                <span className="mt-1 block font-semibold text-[#1E110B]">
                  App móvil 24/7
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="rounded-xl border border-stone-800/30 bg-gradient-to-br from-[#1A0E09] to-[#3B2015] p-6 text-white sm:p-8 lg:col-span-5"
          >
            <p className="font-mono-nums text-xs font-semibold text-amber-300">
              02. Garantía y mantenimiento preventivo
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              Plan técnico nacional con respuesta en menos de 48 horas
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-200">
              Entregamos instalación, calibración de molienda para perfil colombiano, capacitación operativa en sitio y stock permanente de repuestos y filtros en Bogotá, Medellín y ciudades principales.
            </p>
            <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-xs text-stone-200">
              <li>· Garantía directa de 12 meses en grupo erogador y electrónica</li>
              <li>· Ciclo automático diario de limpieza higiénica sin desarme</li>
              <li>· Asesoría para negociación de espacio en edificios y clínicas</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: 0.08 }}
            className="rounded-xl border border-stone-200 bg-white p-6 sm:p-7 lg:col-span-5"
          >
            <p className="font-mono-nums text-xs font-semibold text-amber-700">
              03. Café especial 100% colombiano
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#1E110B]">
              Alianza directa con tostadoras del Huila y Eje Cafetero
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
              A diferencia del café soluble de máquinas antiguas, nuestros equipos muelen grano Arábica fresco en cada servicio, logrando crema densa y aroma natural en segundos.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: 0.12 }}
            className="rounded-xl border border-stone-200 bg-white p-6 sm:p-7 lg:col-span-7"
          >
            <p className="font-mono-nums text-xs font-semibold text-amber-700">
              04. Modelo propio sin franquicia ni regalías
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#1E110B]">
              El 100% de la utilidad de tu estación se queda en tu cuenta
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
              Eres dueño total de la máquina desde el primer día. Puedes escalar de 1 a 5 puntos en tu ciudad, elegir tu proveedor de café y fijar tus precios sin pagar licencias ni comisiones mensuales.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
