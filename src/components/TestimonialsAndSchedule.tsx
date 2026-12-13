import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Clock } from 'lucide-react';
import { TESTIMONIALS } from '../data/catalog';

const MODALITIES = [
  'Videollamada (Toda Colombia)',
  'Showroom Bogotá (Calle 93B)',
  'Showroom Medellín (Poblado)',
];

const TIME_SLOTS = ['09:00 a.m.', '11:00 a.m.', '02:30 p.m.', '04:30 p.m.'];

export function TestimonialsAndSchedule() {
  const [modality, setModality] = useState(MODALITIES[0]);
  const [date, setDate] = useState('2026-12-16');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [contactEmailOrPhone, setContactEmailOrPhone] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [bookedInfo, setBookedInfo] = useState<{
    modality: string;
    date: string;
    timeSlot: string;
    contact: string;
  } | null>(null);
  const [brokenAvatars, setBrokenAvatars] = useState<Record<string, boolean>>({});

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (contactEmailOrPhone.trim().length < 6) {
      setBookingError('Ingresa tu correo o número celular para enviarte el recordatorio.');
      return;
    }
    setBookingError('');
    setBookedInfo({
      modality,
      date,
      timeSlot,
      contact: contactEmailOrPhone.trim(),
    });
  };

  return (
    <section
      id="casos"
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
            Operadores reales en Colombia
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1E110B] sm:text-4xl text-balance">
            Resultados documentados en operación diaria
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => {
            const imgBroken = brokenAvatars[item.id];
            return (
              <motion.article
                key={item.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <p className="font-mono-nums text-xs font-semibold text-amber-700">
                    {item.metricBadge}
                  </p>
                  <blockquote className="mt-4 text-sm leading-relaxed text-stone-700">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-stone-100 pt-4">
                  {item.imageUrl && !imgBroken ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenAvatars((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="h-12 w-12 shrink-0 rounded-full object-cover border border-stone-200"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2A1710] font-display text-sm font-bold text-white"
                    >
                      {item.name
                        .split(' ')
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join('')}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#1E110B]">{item.name}</p>
                    <p className="truncate text-xs text-stone-600">
                      {item.role} · {item.city}
                    </p>
                    <p className="truncate text-[11px] font-medium text-amber-700">
                      {item.equipment}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Built-in Showroom & Video Call Scheduler */}
        <div
          id="agenda"
          className="mt-14 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-amber-700">
                Demostración y cata en vivo
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#1E110B] sm:text-3xl text-balance">
                Agenda una visita a nuestros showrooms o videollamada técnica
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                Prueba la extracción de nuestro espresso recién molido, revisa el panel de telemetría por dentro y resuelve tus dudas financieras en horario de Colombia (COT).
              </p>
              <dl className="mt-6 space-y-2 text-xs text-stone-600">
                <div>
                  <dt className="inline font-semibold text-[#1E110B]">Showroom Bogotá: </dt>
                  <dd className="inline">Calle 93B # 15-34, Chicó</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#1E110B]">Showroom Medellín: </dt>
                  <dd className="inline">Carrera 43A # 14-57, El Poblado</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[#1E110B]">Horario: </dt>
                  <dd className="inline">Lunes a sábado · 8:30 a.m. – 5:30 p.m. COT</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              {!bookedInfo ? (
                <form
                  onSubmit={handleBook}
                  noValidate
                  className="rounded-xl border border-stone-200 bg-stone-50 p-5 sm:p-6"
                >
                  <div className="space-y-4">
                    <div>
                      <span className="block text-xs font-semibold text-[#1E110B]">
                        Modalidad de atención
                      </span>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {MODALITIES.map((mod) => {
                          const active = modality === mod;
                          return (
                            <button
                              key={mod}
                              type="button"
                              onClick={() => setModality(mod)}
                              aria-pressed={active}
                              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'border-amber-700 bg-white text-amber-950 shadow-xs'
                                  : 'border-stone-200 bg-white/70 text-stone-700 hover:bg-white'
                              }`}
                            >
                              {mod}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="flex items-center gap-1.5 text-xs font-semibold text-[#1E110B]"
                        >
                          <Calendar className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                          Fecha preferida
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          value={date}
                          min="2026-12-13"
                          onChange={(e) => setDate(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                        />
                      </div>

                      <div>
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#1E110B]">
                          <Clock className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                          Hora (COT)
                        </span>
                        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                          {TIME_SLOTS.map((slot) => {
                            const active = timeSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setTimeSlot(slot)}
                                aria-pressed={active}
                                className={`rounded-lg border px-2 py-2 text-xs font-mono-nums font-medium cursor-pointer ${
                                  active
                                    ? 'border-amber-700 bg-amber-700 text-white'
                                    : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-contact"
                        className="block text-xs font-semibold text-[#1E110B]"
                      >
                        Correo electrónico o WhatsApp para confirmar cita
                      </label>
                      <input
                        id="booking-contact"
                        type="text"
                        value={contactEmailOrPhone}
                        onChange={(e) => {
                          setContactEmailOrPhone(e.target.value);
                          setBookingError('');
                        }}
                        placeholder="Ej. nombre@correo.co o 312 345 6789"
                        className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
                      />
                      {bookingError && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                          {bookingError}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-lg bg-[#2A1710] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3F2318] cursor-pointer"
                    >
                      Confirmar espacio de asesoría
                    </button>
                  </div>
                </form>
              ) : (
                <div
                  data-testid="booking-confirmation"
                  className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6"
                >
                  <div className="flex items-center gap-2.5 text-emerald-800">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <h4 className="font-display text-lg font-bold">
                      Cita agendada correctamente
                    </h4>
                  </div>
                  <p className="mt-2 text-sm text-stone-700">
                    Te enviamos la confirmación a <strong>{bookedInfo.contact}</strong> para el día{' '}
                    <strong className="font-mono-nums">{bookedInfo.date}</strong> a las{' '}
                    <strong className="font-mono-nums">{bookedInfo.timeSlot} (COT)</strong> en modalidad{' '}
                    <strong>{bookedInfo.modality}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookedInfo(null)}
                    className="mt-4 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
                  >
                    Modificar horario
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
