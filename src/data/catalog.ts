import type { MachineModelId } from '../utils/roiCalculator';
import heroCoffeeKioskImg from '../assets/images/hero_coffee_kiosk_1797178943146.jpg';
import heroEspressoVendingImg from '../assets/images/hero_espresso_vending_1797178944977.jpg';
import productColdBrewImg from '../assets/images/product_cold_brew_station_1797178945430.jpg';
import productCorporateBaristaImg from '../assets/images/product_corporate_barista_1797178945741.jpg';
import testimonialBogotaImg from '../assets/images/testimonial_cafe_bogota_1797178945912.jpg';
import testimonialMedellinImg from '../assets/images/testimonial_cafe_medellin_1797178946700.jpg';

export type ProductCategory = 'todas' | 'kioscos-retail' | 'oficinas-clinicas' | 'frios-especialidad';

export interface HeroSlide {
  id: string;
  imageUrl: string;
  alt: string;
  tag: string;
  title: string;
  subtitle: string;
  metric: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-kiosco',
    imageUrl: heroCoffeeKioskImg,
    alt: 'Kiosco autónomo de café especial colombiano en atrio universitario y corporativo',
    tag: 'Formato Estrella en Colombia',
    title: 'Kiosco Barista Smart 24/7',
    subtitle: 'Molienda al instante, latte art automatizado y pago QR sin personal',
    metric: 'ROI 4–6 meses',
  },
  {
    id: 'slide-grano',
    imageUrl: heroEspressoVendingImg,
    alt: 'Estación automática bean-to-cup con tolvas de café tostado y lector QR',
    tag: 'Oficinas, Bancos y Torres Empresariales',
    title: 'Estación Grano en Origen Doble Molino',
    subtitle: 'Café de Huila y Eje Cafetero recién molido en 30 segundos por taza',
    metric: '100% Arábica',
  },
  {
    id: 'slide-cold-brew',
    imageUrl: productColdBrewImg,
    alt: 'Estación automática de cold brew y iced latte con iluminación ámbar en coworking',
    tag: 'Alta Rentabilidad · Gimnasios y Coworking',
    title: 'Estación Cold Brew & Bebidas Frías',
    subtitle: 'Iced latte, cold brew de especialidad y café helado con hielo dosificado',
    metric: '+38% margen neto',
  },
  {
    id: 'slide-corporativa',
    imageUrl: productCorporateBaristaImg,
    alt: 'Barra autónoma de espresso y capuchino para clínicas, hoteles y salas VIP',
    tag: 'Clínicas, Hoteles y Salas Ejecutivas',
    title: 'Barra Autónoma Corporativa y Clínicas',
    subtitle: 'Acabados en nogal y bronce con pantalla táctil de 18 recetas',
    metric: 'Hasta 240 tazas/día',
  },
];

export interface ProductItem {
  id: string;
  roiModelId?: MachineModelId;
  category: Exclude<ProductCategory, 'todas'>;
  categoryLabel: string;
  name: string;
  tagline: string;
  description: string;
  monthlyProfitCop: string;
  spaceRequired: string;
  keyCapacity: string;
  specs: string[];
  imageUrl?: string;
  svgVariant?: 'express-compact' | 'telemetry-roast';
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'kiosco-express',
    roiModelId: 'kiosco-express',
    category: 'kioscos-retail',
    categoryLabel: 'Kioscos y Retail',
    name: 'Kiosco Barista Smart 24/7',
    tagline: 'Molienda suiza · Pantalla táctil 21" · QR Nequi, Daviplata y tarjetas',
    description:
      'Nuestro formato insignia para universidades, centros comerciales y terminales. Prepara espresso, americano, capuchino, mocaccino y chocolate santafereño en menos de 40 segundos sin nómina.',
    monthlyProfitCop: '$8.2M – $13.5M COP/mes',
    spaceRequired: '2.0 m²',
    keyCapacity: 'Hasta 320 bebidas/día',
    imageUrl: heroCoffeeKioskImg,
    specs: [
      'Doble molino cerámico profesional con ajuste automático de molienda',
      'Dispensador automático de vasos con tapa integrada libre de contacto',
      'Cobro con código QR Nequi / Daviplata, tarjetas contactless y billetero',
      'Control remoto de inventarios de café, leche y azúcar desde app móvil',
    ],
  },
  {
    id: 'doble-molino',
    roiModelId: 'doble-molino',
    category: 'oficinas-clinicas',
    categoryLabel: 'Oficinas y Clínicas',
    name: 'Estación Grano en Origen Doble Molino',
    tagline: 'Doble tolva visible · Café 100% colombiano · Leche fresca o en polvo',
    description:
      'Diseñada para recepciones de edificios corporativos, concesionarios y lobbies de coworking. Combina granos de dos orígenes colombianos con extracción de 9 bares y espuma cremosa.',
    monthlyProfitCop: '$6.4M – $10.8M COP/mes',
    spaceRequired: '1.0 m²',
    keyCapacity: 'Hasta 200 tazas/día',
    imageUrl: heroEspressoVendingImg,
    specs: [
      'Tolvas transparentes de 2.4 kg para exhibir grano tostado de origen',
      'Sistema de autolimpieza programable de boquillas con agua caliente',
      'Sensor de taza reutilizable con descuento configurable para programas verdes',
      'Retorno promedio estimado entre 4.5 y 6.5 meses en horario laboral',
    ],
  },
  {
    id: 'cold-brew',
    roiModelId: 'cold-brew',
    category: 'frios-especialidad',
    categoryLabel: 'Fríos y Especialidad',
    name: 'Estación Cold Brew & Bebidas Frías',
    tagline: 'Ice maker interno · Cold brew infusionado · Iced latte y chai',
    description:
      'Pensada para clima cálido (Barranquilla, Cali, Medellín, Cartagena), gimnasios y campus modernos. Dosifica cubos de hielo cristalino y extrae café frío de especialidad al instante.',
    monthlyProfitCop: '$7.5M – $12.4M COP/mes',
    spaceRequired: '1.6 m²',
    keyCapacity: 'Hasta 220 vasos fríos/día',
    imageUrl: productColdBrewImg,
    specs: [
      'Generador interno de hielo cristalino purificado con reservorio térmico',
      '3 líneas refrigeradas para leche entera, bebida vegetal de almendras y siropes',
      'Vitrina frontal iluminada en ámbar cálido para máximo atractivo visual',
      'Ticket promedio superior a $7.500 COP por bebida fría de especialidad',
    ],
  },
  {
    id: 'torre-corporativa',
    roiModelId: 'torre-corporativa',
    category: 'oficinas-clinicas',
    categoryLabel: 'Oficinas y Clínicas',
    name: 'Barra Autónoma Corporativa y Clínicas',
    tagline: 'Diseño arquitectónico · 18 recetas · Operación silenciosa',
    description:
      'Pensada para salas de espera médicas, hoteles boutique, universidades privadas y pisos ejecutivos. Acabados en nogal y bronce oscuro que elevan la imagen del espacio.',
    monthlyProfitCop: '$7.8M – $13.0M COP/mes',
    spaceRequired: '1.4 m²',
    keyCapacity: 'Hasta 260 tazas/día',
    imageUrl: productCorporateBaristaImg,
    specs: [
      'Grupo erogador metálico de grado comercial con caldera dual independiente',
      'Módulo de bajo ruido (< 52 dB) apto para bibliotecas y clínicas',
      'Modo venta abierta con QR o modo suscripción por tarjeta de empleado',
      'Incluye kit inicial de 25 kg de café especial colombiano tostado',
    ],
  },
  {
    id: 'modulo-express-compacto',
    category: 'oficinas-clinicas',
    categoryLabel: 'Oficinas y Clínicas',
    name: 'Módulo Espresso Express Compacto',
    tagline: 'Formato mesa / mueble 0.6 m² · Inversión inicial accesible',
    description:
      'Ideal para farmacias, notarías, droguerías de barrio, peluquerías y minimercados. Se instala sobre mostrador o pedestal propio con toma eléctrica estándar de 110V.',
    monthlyProfitCop: '$3.8M – $6.2M COP/mes',
    spaceRequired: '0.6 m²',
    keyCapacity: 'Hasta 110 tazas/día',
    svgVariant: 'express-compact',
    specs: [
      'Solo requiere 60 cm de frente y conexión eléctrica estándar 110V',
      'Tanque interno autónomo o conexión directa a punto de agua filtrada',
      '12 preparaciones calientes: tinto, espresso, perico, latte y aromática',
      'Excelente puerta de entrada para escalar a 3 o más puntos en tu ciudad',
    ],
  },
  {
    id: 'estacion-combo-especial',
    category: 'kioscos-retail',
    categoryLabel: 'Kioscos y Retail',
    name: 'Estación Dual Café + Panadería Sellada',
    tagline: 'Doble módulo sincronizado · Cross-selling automático 24/7',
    description:
      'Une una torre de espresso en grano recién molido con una vitrina refrigerada inteligente para croissants, tortas y pasabocas en un solo pago unificado QR.',
    monthlyProfitCop: '$9.4M – $15.2M COP/mes',
    spaceRequired: '2.4 m²',
    keyCapacity: 'Café + 180 snacks/día',
    svgVariant: 'telemetry-roast',
    specs: [
      'Un solo terminal de cobro QR Nequi / Daviplata y tarjeta para combo café + snack',
      'Refrigeración inteligente de 4 °C a 8 °C con vidrio antiempañante',
      'Aumenta el ticket promedio por cliente hasta un 48% en horas pico',
      'Alertas de reposición y conteo de inventario en tiempo real vía celular',
    ],
  },
];

export interface CityCoverage {
  id: string;
  name: string;
  regionLabel: string;
  activePoints: number;
  responseSla: string;
  showroomAddress: string;
  highlights: string[];
  mapX: number;
  mapY: number;
}

export const COLOMBIA_CITIES: CityCoverage[] = [
  {
    id: 'bogota',
    name: 'Bogotá D.C. y Sabana',
    regionLabel: 'Hub Central · Tostadora y Showroom',
    activePoints: 340,
    responseSla: 'Menos de 24 horas',
    showroomAddress: 'Calle 93B # 15-34, Chapinero / Chicó, Bogotá',
    highlights: ['Zona T y Chicó', 'Salitre Empresarial', 'Centro Internacional', 'Chapinero', 'Chía'],
    mapX: 46,
    mapY: 46,
  },
  {
    id: 'medellin',
    name: 'Medellín y Valle de Aburrá',
    regionLabel: 'Hub Antioquia · Showroom Activo',
    activePoints: 265,
    responseSla: 'Menos de 24 horas',
    showroomAddress: 'Carrera 43A # 14-57, El Poblado, Medellín',
    highlights: ['El Poblado', 'Laureles', 'Ciudad del Río', 'Envigado', 'Sabaneta', 'Rionegro'],
    mapX: 35,
    mapY: 38,
  },
  {
    id: 'cali',
    name: 'Cali y Valle del Cauca',
    regionLabel: 'Hub Pacífico · Línea Fría y Caliente',
    activePoints: 145,
    responseSla: '24 a 36 horas',
    showroomAddress: 'Avenida 6N # 28-40, Barrio Santa Mónica, Cali',
    highlights: ['Norte de Cali', 'Ciudad Jardín', 'Universidades Sur', 'Palmira', 'Yumbo'],
    mapX: 28,
    mapY: 57,
  },
  {
    id: 'barranquilla',
    name: 'Barranquilla, Cartagena y Costa',
    regionLabel: 'Hub Caribe · Especialistas Cold Brew',
    activePoints: 160,
    responseSla: '24 a 48 horas',
    showroomAddress: 'Carrera 53 # 76-239, Alto Prado, Barranquilla',
    highlights: ['Alto Prado', 'Buenavista', 'Bocagrande Cartagena', 'Santa Marta', 'Montería'],
    mapX: 38,
    mapY: 16,
  },
  {
    id: 'bucaramanga',
    name: 'Bucaramanga y Santanderes',
    regionLabel: 'Hub Nororiente',
    activePoints: 95,
    responseSla: '24 a 48 horas',
    showroomAddress: 'Calle 48 # 32-18, Cabecera del Llano, Bucaramanga',
    highlights: ['Cabecera', 'Cañaveral', 'Floridablanca', 'Piedecuesta', 'Cúcuta'],
    mapX: 54,
    mapY: 32,
  },
  {
    id: 'eje-cafetero',
    name: 'Eje Cafetero',
    regionLabel: 'Origen Directo · Pereira · Manizales · Armenia',
    activePoints: 120,
    responseSla: 'Menos de 24 horas',
    showroomAddress: 'Av. Circunvalar # 10-42, Pereira, Risaralda',
    highlights: ['Pereira Circunvalar', 'Manizales Cable', 'Armenia Norte', 'Dosquebradas'],
    mapX: 35,
    mapY: 47,
  },
];

export interface TestimonialCase {
  id: string;
  name: string;
  role: string;
  city: string;
  equipment: string;
  metricBadge: string;
  quote: string;
  imageUrl?: string;
}

export const TESTIMONIALS: TestimonialCase[] = [
  {
    id: 'case-bogota',
    name: 'Mateo Saldarriaga',
    role: 'Operador de 3 estaciones corporativas',
    city: 'Salitre, Bogotá',
    equipment: 'Estación Grano en Origen Doble Molino',
    metricBadge: '+$8.4M COP/mes netos · ROI en 4.8 meses',
    quote:
      'Instalamos el primer módulo en el lobby de un edificio de oficinas en Salitre y desde la semana dos superó 95 tazas diarias. El pago por QR hace que la fila fluya rapidísimo.',
    imageUrl: testimonialBogotaImg,
  },
  {
    id: 'case-medellin',
    name: 'Valentina Montoya',
    role: 'Inversionista independiente',
    city: 'El Poblado, Medellín',
    equipment: 'Estación Cold Brew & Bebidas Frías',
    metricBadge: '+$9.7M COP/mes netos · 108 bebidas/día',
    quote:
      'En el coworking los iced latte y cold brew se venden sin parar toda la tarde. Desde el celular reviso cuándo recargar grano y cuánto ha ingresado cada día.',
    imageUrl: testimonialMedellinImg,
  },
  {
    id: 'case-cali',
    name: 'Esteban Quintero',
    role: 'Socio comercial · Clínicas y Campus',
    city: 'Ciudad Jardín, Cali',
    equipment: 'Kiosco Barista Smart 24/7',
    metricBadge: '+$11.8M COP/mes netos · Turno nocturno activo',
    quote:
      'En clínicas y universidades el turno de noche y madrugada representa casi el 30% de la venta porque no hay cafeterías abiertas. Cero nómina y 100% de la utilidad para nosotros.',
  },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: '¿Cuánto capital necesito y en cuánto tiempo recupero la inversión?',
    answer:
      'Contamos con estaciones desde $29.800.000 COP llave en mano según capacidad y formato. En puntos corporativos, clínicas o universidades con 70 a 110 bebidas al día, el retorno de inversión se alcanza entre 4.5 y 7 meses.',
  },
  {
    question: '¿Debo pagar regalías mensuales o comprar insumos atados a una franquicia?',
    answer:
      'No. No cobramos regalías ni cuotas de franquicia: el 100% de las ventas netas son tuyas. Además, puedes usar nuestra red de café especial tostado en Huila y Eje Cafetero con precio mayorista o trabajar con tu propia marca de grano.',
  },
  {
    question: '¿Qué espacio y conexiones necesita una estación de café?',
    answer:
      'Solo necesitas entre 0.6 m² y 2.0 m², toma eléctrica estándar de 110V con polo a tierra y acceso cercano a punto de agua (o puedes operar con bomba de bidón interno de 20L en ubicaciones sin tubería).',
  },
  {
    question: '¿Acepta Nequi, Daviplata, tarjetas sin contacto y efectivo?',
    answer:
      'Sí. Todos los kioscos integran lector QR dinámico compatible con Nequi y Daviplata, datáfono contactless para tarjetas débito/crédito y billetero/monedero opcional con entrega automática de cambio.',
  },
  {
    question: '¿Cómo funciona la garantía, el soporte técnico y el abastecimiento?',
    answer:
      'Incluimos 12 meses de garantía directa, capacitación en limpieza y calibración de molinos, repuestos en Bogotá y Medellín y atención técnica en sitio en menos de 24 a 48 horas según la ciudad.',
  },
];

export const COLOMBIAN_CITIES_SELECT = [
  'Bogotá D.C.',
  'Medellín, Antioquia',
  'Cali, Valle del Cauca',
  'Barranquilla, Atlántico',
  'Cartagena, Bolívar',
  'Bucaramanga, Santander',
  'Pereira / Eje Cafetero',
  'Manizales / Armenia',
  'Otra ciudad en Colombia',
];
