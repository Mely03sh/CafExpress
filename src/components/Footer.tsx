import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#140B07] text-stone-200">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <p className="font-display text-xl font-bold text-white">CaféMática</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-300">
                Estaciones automáticas de café especial colombiano en grano, barras corporativas y kioscos de bebidas frías 24/7. Equipos llave en mano sin cobro de regalías mensuales.
              </p>
              <p className="mt-4 text-xs text-stone-400">
                Showroom Bogotá: Calle 93B # 15-34 · Medellín: Carrera 43A # 14-57
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Contacto Colombia</h3>
              <ul className="mt-3 space-y-2 text-sm text-stone-300">
                <li>
                  <a href="tel:+576017452010" className="hover:text-amber-300">
                    Bogotá: (601) 745 2010
                  </a>
                </li>
                <li>
                  <a href="tel:+573104567890" className="hover:text-amber-300">
                    WhatsApp: +57 310 456 7890
                  </a>
                </li>
                <li>
                  <a href="mailto:contacto@cafematica.co" className="hover:text-amber-300">
                    contacto@cafematica.co
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Navegación y Legal</h3>
              <ul className="mt-3 space-y-2 text-sm text-stone-300">
                <li>
                  <a href="#soluciones" className="hover:text-amber-300">
                    Estaciones de café 24/7
                  </a>
                </li>
                <li>
                  <a href="#simulador" className="hover:text-amber-300">
                    Simulador ROI en COP
                  </a>
                </li>
                <li>
                  <a href="#cobertura" className="hover:text-amber-300">
                    Cobertura nacional
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="text-left hover:text-amber-300 cursor-pointer"
                  >
                    Política de datos (Ley 1581)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-stone-400 sm:flex-row sm:items-center">
            <p>© 2026 CaféMática Colombia S.A.S. Todos los derechos reservados.</p>
            <p>Precios y proyecciones expresadas en pesos colombianos (COP).</p>
          </div>
        </div>
      </footer>

      {/* Compact single floating WhatsApp button */}
      <a
        href="https://api.whatsapp.com/send?phone=573104567890&text=Hola%20Caf%C3%A9M%C3%A1tica%20Colombia%2C%20quisiera%20recibir%20informaci%C3%B3n%20sobre%20kioscos%20de%20caf%C3%A9."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a CaféMática Colombia"
        title="Asesoría por WhatsApp"
        className="fixed right-5 bottom-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      </a>

      {/* Colombian Habeas Data / Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-4 backdrop-blur-sm"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 text-stone-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="privacy-modal-title" className="font-display text-xl font-bold text-[#1E110B]">
                Política de Tratamiento de Datos Personales
              </h3>
              <button
                type="button"
                aria-label="Cerrar aviso legal"
                onClick={() => setPrivacyOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-50 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              En cumplimiento de la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013 de la República de Colombia, los datos ingresados en los formularios de CaféMática Colombia serán utilizados exclusivamente para enviar cotizaciones comerciales, estudios de viabilidad y agendar asesorías técnicas. Puedes solicitar la actualización o supresión de tu información escribiendo a contacto@cafematica.co.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="rounded-lg bg-[#2A1710] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3F2318] cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
