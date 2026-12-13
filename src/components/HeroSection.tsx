import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { COLOMBIAN_CITIES_SELECT, HERO_SLIDES, PRODUCTS } from '../data/catalog';
import { validateLeadForm, type LeadValidationErrors } from '../utils/roiCalculator';

interface HeroSectionProps {
  selectedSolution: string;
  onSelectSolution: (value: string) => void;
  formRef: React.RefObject<HTMLDivElement | null>;
}

const SLIDE_INTERVAL_MS = 3000;

export function HeroSection({
  selectedSolution,
  onSelectSolution,
  formRef,
}: HeroSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [errors, setErrors] = useState<LeadValidationErrors>({});
  const [submittedLead, setSubmittedLead] = useState<{
    reference: string;
    fullName: string;
    solution: string;
    city: string;
    phone: string;
  } | null>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [slideImgErrors, setSlideImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedSolution) {
      setErrors((prev) => ({ ...prev, solution: undefined }));
    }
  }, [selectedSolution]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeSlide]);

  const goToPrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateLeadForm({
      solution: selectedSolution,
      fullName,
      phone,
      city,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const refNumber = `CFM-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedLead({
      reference: refNumber,
      fullName: fullName.trim(),
      solution: selectedSolution,
      city,
      phone: result.normalizedPhone,
    });
  };

  const whatsappUrl = submittedLead
    ? `https://api.whatsapp.com/send?phone=573104567890&text=${encodeURIComponent(
        `Hola CaféMática Colombia, mi referencia es ${submittedLead.reference}. Soy ${submittedLead.fullName} de ${submittedLead.city} y quiero cotizar: ${submittedLead.solution}.`
      )}`
    : 'https://api.whatsapp.com/send?phone=573104567890&text=Hola%20Caf%C3%A9M%C3%A1tica%20Colombia%2C%20quiero%20informaci%C3%B3n%20sobre%20kioscos%20y%20estaciones%20de%20caf%C3%A9.';

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-stone-800/40 bg-gradient-to-br from-[#140B07] via-[#28160E] to-[#3E2216] text-white"
    >
      {/* Subtle architectural roast-wave contours in background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full opacity-20"
      >
        <path
          d="M0,260 C240,180 480,320 720,240 C960,160 1200,290 1440,210 L1440,420 L0,420 Z"
          fill="#D97706"
        />
        <path
          d="M0,310 C320,230 620,370 960,280 C1180,220 1320,290 1440,260 L1440,420 L0,420 Z"
          fill="#F59E0B"
          fillOpacity="0.55"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 pt-7 pb-9 sm:px-6 lg:px-8 lg:pt-9 lg:pb-11">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 columns: Headline + Clean 3-Second Auto-Advancing Showcase Slider */}
          <div className="flex flex-col lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-amber-300">
                Operación nacional · Colombia · Café 100% Arábica recién molido
              </p>

              <h1 className="mt-2.5 max-w-2xl font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-tight text-white text-balance">
                Tu estación automática de café especial 24/7, sin nómina ni regalías
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-200 sm:text-base">
                Instala un kiosco autónomo de espresso, capuchino o cold brew en edificios, clínicas, universidades o centros comerciales de Colombia, cobra con Nequi, Daviplata y tarjeta y recupera tu inversión en 5 a 7 meses.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3.5">
                <a
                  href="#simulador"
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-950 transition-colors duration-150 hover:bg-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  Simular rentabilidad en COP
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#soluciones"
                  className="inline-flex items-center justify-center rounded-lg border border-amber-200/35 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/20 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explorar estaciones de café
                </a>
              </div>
            </div>

            {/* Clean 3-Second Auto-Advancing Slider: ONLY Back & Forward Buttons */}
            <div
              data-testid="hero-slider"
              data-active-slide={activeSlide}
              role="region"
              aria-roledescription="carrusel"
              aria-label="Galería automática de estaciones de café CaféMática"
              className="mt-6 overflow-hidden rounded-2xl border border-amber-200/25 bg-[#120A06] shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full max-h-[355px]">
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === activeSlide;
                  const imgFailed = slideImgErrors[slide.id];
                  return (
                    <div
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        isActive
                          ? 'opacity-100 scale-100 pointer-events-auto'
                          : 'opacity-0 scale-[1.03] pointer-events-none'
                      }`}
                    >
                      {!imgFailed ? (
                        <img
                          src={slide.imageUrl}
                          alt={slide.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setSlideImgErrors((prev) => ({ ...prev, [slide.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#28160E] to-[#4A281A] p-6 text-center">
                          <p className="font-display text-lg font-semibold text-white">
                            {slide.title}
                          </p>
                        </div>
                      )}

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F0805]/95 via-[#0F0805]/60 to-transparent px-5 pt-14 pb-4">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold tracking-wide text-amber-300">
                            {slide.tag} · {slide.metric}
                          </p>
                          <h2
                            data-testid="hero-slider-title"
                            className="mt-0.5 font-display text-base font-bold text-white sm:text-lg"
                          >
                            {slide.title}
                          </h2>
                          <p className="mt-0.5 hidden text-xs text-stone-200 sm:block">
                            {slide.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Strictly Back and Forward buttons only */}
                <button
                  type="button"
                  onClick={goToPrevSlide}
                  aria-label="Diapositiva anterior"
                  className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-stone-950/60 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-stone-950/85 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goToNextSlide}
                  aria-label="Siguiente diapositiva"
                  className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-stone-950/60 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-stone-950/85 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 columns: High-Contrast White Lead Capture Card */}
          <motion.div
            ref={formRef}
            id="cotizar"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 text-stone-900 shadow-2xl sm:p-7 lg:col-span-5"
          >
            {!submittedLead ? (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E110B]">
                    Solicita tu estudio de rentabilidad
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                    Un asesor técnico en Colombia te entrega proyección en COP, menú de bebidas y catálogo en menos de 24 horas.
                  </p>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="lead-solution"
                        className="block text-sm font-medium text-stone-800"
                      >
                        Estación de café que te interesa
                      </label>
                      <select
                        id="lead-solution"
                        value={selectedSolution}
                        onChange={(e) => {
                          onSelectSolution(e.target.value);
                          setErrors((prev) => ({ ...prev, solution: undefined }));
                        }}
                        className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                      >
                        <option value="">Selecciona una estación</option>
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                      {errors.solution && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                          {errors.solution}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-sm font-medium text-stone-800"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Ej. Carlos Alberto Rojas"
                        className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-sm font-medium text-stone-800"
                      >
                        Celular / WhatsApp (+57)
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="Ej. 310 456 7890"
                        className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-city"
                        className="block text-sm font-medium text-stone-800"
                      >
                        Ciudad o departamento
                      </label>
                      <select
                        id="lead-city"
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          setErrors((prev) => ({ ...prev, city: undefined }));
                        }}
                        className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
                      >
                        <option value="">Selecciona tu ciudad</option>
                        {COLOMBIAN_CITIES_SELECT.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      {errors.city && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                          {errors.city}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2A1710] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#3F2318] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
                  >
                    Recibir cotización y ficha técnica
                  </button>

                  <div className="mt-3 flex items-center justify-center gap-2 text-xs text-stone-500">
                    <ShieldCheck className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Conexión cifrada · Política de tratamiento de datos Ley 1581</span>
                  </div>
                </div>
              </form>
            ) : (
              <div className="flex flex-col py-2" data-testid="lead-confirmation">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-[#1E110B]">
                    Solicitud registrada
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    Gracias, <strong className="text-stone-900">{submittedLead.fullName}</strong>. Un especialista para <strong className="text-stone-900">{submittedLead.city}</strong> revisará tu solicitud sobre <strong className="text-stone-900">{submittedLead.solution}</strong>.
                  </p>

                  <dl className="mt-5 divide-y divide-stone-200 rounded-lg border border-stone-200 bg-stone-50 px-4 text-sm">
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-stone-600">Radicado</dt>
                      <dd className="font-mono-nums font-semibold text-stone-900">
                        {submittedLead.reference}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-stone-600">Celular registrado</dt>
                      <dd className="font-mono-nums text-stone-900">+57 {submittedLead.phone}</dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-stone-600">Tiempo de respuesta</dt>
                      <dd className="font-medium text-stone-900">&lt; 24 horas hábiles</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Adelantar por WhatsApp ahora
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedLead(null);
                      setFullName('');
                      setPhone('');
                      setCity('');
                    }}
                    className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-8 grid grid-cols-2 divide-y divide-white/15 rounded-xl border border-white/15 bg-white/10 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="px-5 py-4">
            <p className="font-mono-nums text-2xl font-bold text-amber-300">1,125+</p>
            <p className="mt-1 text-xs font-medium text-stone-200">
              Estaciones de café operando en Colombia
            </p>
          </div>
          <div className="px-5 py-4">
            <p className="font-mono-nums text-2xl font-bold text-amber-300">5–7 meses</p>
            <p className="mt-1 text-xs font-medium text-stone-200">
              Retorno de inversión estimado
            </p>
          </div>
          <div className="px-5 py-4">
            <p className="font-mono-nums text-2xl font-bold text-amber-300">24/7</p>
            <p className="mt-1 text-xs font-medium text-stone-200">
              Preparación al instante sin barista
            </p>
          </div>
          <div className="px-5 py-4">
            <p className="font-mono-nums text-2xl font-bold text-amber-300">0%</p>
            <p className="mt-1 text-xs font-medium text-stone-200">
              Regalías o comisiones por taza
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
