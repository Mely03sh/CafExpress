import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, X, Check } from 'lucide-react';
import { PRODUCTS, type ProductCategory, type ProductItem } from '../data/catalog';

interface ProductCatalogProps {
  onQuoteProduct: (productName: string) => void;
}

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'todas', label: 'Todas las líneas' },
  { id: 'kioscos-retail', label: 'Kioscos y Retail' },
  { id: 'oficinas-clinicas', label: 'Oficinas y Clínicas' },
  { id: 'frios-especialidad', label: 'Fríos y Especialidad' },
];

function TechnicalSvgVisual({ variant }: { variant: 'express-compact' | 'telemetry-roast' }) {
  if (variant === 'express-compact') {
    return (
      <div className="flex aspect-[4/3] w-full flex-col justify-between bg-gradient-to-br from-[#190E09] via-[#2D1910] to-[#4A291B] p-6 text-white">
        <div className="flex items-center justify-between text-xs text-amber-300 font-mono-nums">
          <span>FORMATO COMPACTO</span>
          <span>0.6 M² · 110V</span>
        </div>
        <svg
          viewBox="0 0 320 130"
          className="my-2 w-full"
          role="img"
          aria-label="Diagrama técnico de módulo espresso compacto de 12 preparaciones"
        >
          <rect x="24" y="18" width="66" height="94" rx="6" fill="#2A1710" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="108" y="18" width="104" height="94" rx="6" fill="#3C2116" stroke="#FBBF24" strokeWidth="1.5" />
          <rect x="230" y="18" width="66" height="94" rx="6" fill="#2A1710" stroke="#F59E0B" strokeWidth="1.5" />
          <path d="M90 65 H108 M212 65 H230" stroke="#FCD34D" strokeWidth="2" strokeDasharray="3 3" />
          <text x="57" y="62" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="monospace">MOLINO</text>
          <text x="57" y="76" textAnchor="middle" fill="#D6D3D1" fontSize="8" fontFamily="monospace">2.2 KG</text>
          <text x="160" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="bold" fontFamily="monospace">EXTRACCIÓN 9 BAR</text>
          <text x="160" y="76" textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontFamily="monospace">12 RECETAS EN 35s</text>
          <text x="263" y="62" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="monospace">PAGO QR</text>
          <text x="263" y="76" textAnchor="middle" fill="#D6D3D1" fontSize="8" fontFamily="monospace">NEQUI/NFC</text>
        </svg>
        <p className="text-xs text-stone-200">
          Instalación sobre mostrador o mueble autónomo con tanque de 20L o red directa
        </p>
      </div>
    );
  }

  return (
    <div className="flex aspect-[4/3] w-full flex-col justify-between bg-gradient-to-br from-[#1B100B] via-[#341E14] to-[#522E1E] p-6 text-white">
      <div className="flex items-center justify-between text-xs text-amber-300 font-mono-nums">
        <span>DOBLE MÓDULO</span>
        <span>CAFÉ + SNACKS 24/7</span>
      </div>
      <svg
        viewBox="0 0 320 130"
        className="my-2 w-full"
        role="img"
        aria-label="Diagrama de estación dual de café recién molido y vitrina de panadería"
      >
        <rect x="24" y="14" width="128" height="102" rx="8" fill="#2A1710" stroke="#FBBF24" strokeWidth="1.5" />
        <rect x="168" y="14" width="128" height="102" rx="8" fill="#3B2015" stroke="#F59E0B" strokeWidth="1.5" />
        <rect x="44" y="34" width="88" height="46" rx="4" fill="#180D08" stroke="#F59E0B" strokeWidth="1" />
        <rect x="188" y="34" width="88" height="46" rx="4" fill="#180D08" stroke="#FBBF24" strokeWidth="1" />
        <text x="88" y="61" textAnchor="middle" fill="#FEF3C7" fontSize="10.5" fontWeight="bold" fontFamily="sans-serif">BARISTA QR</text>
        <text x="232" y="61" textAnchor="middle" fill="#FEF3C7" fontSize="10.5" fontWeight="bold" fontFamily="sans-serif">VITRINA FRÍA</text>
        <text x="88" y="99" textAnchor="middle" fill="#FCD34D" fontSize="9" fontFamily="monospace">ESPRESSO + LATTE</text>
        <text x="232" y="99" textAnchor="middle" fill="#FCD34D" fontSize="9" fontFamily="monospace">4 °C · CROISSANTS</text>
      </svg>
      <p className="text-xs text-stone-200">
        Pago unificado por QR y tarjeta para aumentar hasta 48% el ticket por cliente
      </p>
    </div>
  );
}

export function ProductCatalog({ onQuoteProduct }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('todas');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProducts =
    activeCategory === 'todas'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="soluciones" className="scroll-mt-20 border-b border-stone-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-amber-700">
              Catálogo comercial 2026
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1E110B] sm:text-4xl text-balance">
              Estaciones diseñadas para cada tipo de tráfico en Colombia
            </h2>
            <p className="mt-3 text-base text-stone-600">
              Cada equipo incluye molino de grado comercial, lectura QR Nequi/Daviplata, telemetría remota y respaldo técnico nacional.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filtrar líneas de producto"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-stone-200 bg-stone-100 p-1 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#1E110B] shadow-sm'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="product-grid"
          className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProducts.map((product) => {
            const imgFailed = brokenImages[product.id];
            return (
              <motion.article
                key={product.id}
                layout
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm"
              >
                <div>
                  <div className="overflow-hidden border-b border-stone-200 bg-stone-100">
                    {product.imageUrl && !imgFailed ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                    ) : product.svgVariant ? (
                      <TechnicalSvgVisual variant={product.svgVariant} />
                    ) : (
                      <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#1E110B] p-6 text-center text-white">
                        <span className="font-display text-lg font-semibold">
                          {product.name}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-medium text-amber-700">
                      {product.categoryLabel} · {product.spaceRequired}
                    </p>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#1E110B]">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-stone-500">
                      {product.tagline}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-stone-600">
                      {product.description}
                    </p>

                    <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-stone-100 pt-4 text-xs">
                      <div>
                        <dt className="text-stone-500">Utilidad estimada</dt>
                        <dd className="mt-0.5 font-mono-nums text-sm font-bold text-[#1E110B]">
                          {product.monthlyProfitCop}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-stone-500">Capacidad</dt>
                        <dd className="mt-0.5 font-mono-nums text-sm font-semibold text-stone-800">
                          {product.keyCapacity}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-stone-200 bg-stone-50 px-6 py-3.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="text-xs font-semibold text-stone-800 hover:text-amber-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ver ficha técnica
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuoteProduct(product.name)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#2A1710] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3F2318] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Cotizar equipo
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Product Technical Sheet Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-stone-200 bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-amber-700">
                  {selectedProduct.categoryLabel} · Espacio {selectedProduct.spaceRequired}
                </p>
                <h3
                  id="modal-product-title"
                  className="mt-1 font-display text-2xl font-bold text-[#1E110B]"
                >
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Cerrar ficha técnica"
                onClick={() => setSelectedProduct(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-50 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              {selectedProduct.description}
            </p>

            <div className="mt-5 rounded-xl border border-stone-200 bg-stone-50 p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="block text-xs text-stone-500">Utilidad neta mensual</span>
                  <span className="font-mono-nums font-bold text-[#1E110B]">
                    {selectedProduct.monthlyProfitCop}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-stone-500">Capacidad operativa</span>
                  <span className="font-mono-nums font-semibold text-[#1E110B]">
                    {selectedProduct.keyCapacity}
                  </span>
                </div>
              </div>
            </div>

            <h4 className="mt-6 text-sm font-semibold text-[#1E110B]">
              Especificaciones incluidas
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-stone-700">
              {selectedProduct.specs.map((spec) => (
                <li key={spec} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-stone-200 pt-5">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  const name = selectedProduct.name;
                  setSelectedProduct(null);
                  onQuoteProduct(name);
                }}
                className="rounded-lg bg-[#2A1710] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3F2318] cursor-pointer"
              >
                Cotizar este equipo
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
