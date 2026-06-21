export type Operation = 'comprar' | 'rentar';
export type PropertyType = 'casa' | 'departamento' | 'terreno' | 'oficina';
export type Badge = 'Nuevo' | 'Rebajado' | 'Exclusiva' | 'Tour 360°';

export interface Property {
  id: string;
  title: string;
  operation: Operation;
  type: PropertyType;
  price: number; // USD
  oldPrice?: number; // para "Rebajado"
  colonia: string; // barrio / neighborhood
  city: string; // ciudad, estado (EE.UU.)
  lat: number;
  lng: number;
  beds: number;
  baths: number;
  area: number; // ft²
  parking: number;
  badges: Badge[];
  daysOnMarket: number;
  itinEligible: boolean; // apto para préstamo con ITIN (sin SSN)
  sold?: boolean;
  soldDate?: string;
  has360: boolean;
  description: string;
  images: string[];
}

// Imágenes desde Unsplash (parámetros de tamaño para carga ligera).
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=70`;

export const properties: Property[] = [
  {
    id: 'p1',
    title: 'Casa familiar con patio grande',
    operation: 'comprar',
    type: 'casa',
    price: 389_000,
    colonia: 'Hialeah',
    city: 'Miami, FL',
    lat: 25.8576,
    lng: -80.2781,
    beds: 4,
    baths: 3,
    area: 2150,
    parking: 2,
    badges: ['Nuevo'],
    daysOnMarket: 9,
    itinEligible: true,
    has360: true,
    description:
      'Casa ideal para la familia en el corazón de Hialeah, a pasos de mercados, iglesias y escuelas. Patio amplio para reuniones, cocina renovada y techo nuevo. Apta para préstamo con ITIN.',
    images: [
      img('photo-1568605114967-8130f3a36994'),
      img('photo-1570129477492-45c003edd2be'),
      img('photo-1600585154340-be6161a56a0c'),
      img('photo-1600607687939-ce8a6c25118c'),
    ],
  },
  {
    id: 'p2',
    title: 'Condo moderno cerca de Brickell',
    operation: 'comprar',
    type: 'departamento',
    price: 465_000,
    oldPrice: 499_000,
    colonia: 'Little Havana',
    city: 'Miami, FL',
    lat: 25.7657,
    lng: -80.2197,
    beds: 2,
    baths: 2,
    area: 1080,
    parking: 1,
    badges: ['Rebajado', 'Tour 360°'],
    daysOnMarket: 24,
    itinEligible: true,
    has360: true,
    description:
      'Condominio con amenidades a minutos de Brickell y la Calle Ocho. Piscina, gimnasio y seguridad. Excelente para inversión o primera compra. Financiamiento flexible con ITIN.',
    images: [
      img('photo-1512917774080-9991f1c4c750'),
      img('photo-1600596542815-ffad4c1539a9'),
      img('photo-1600566753086-00f18fb6b3ea'),
      img('photo-1600585152220-90363fe7e115'),
    ],
  },
  {
    id: 'p3',
    title: 'Townhouse para estrenar',
    operation: 'rentar',
    type: 'departamento',
    price: 2450,
    colonia: 'East End',
    city: 'Houston, TX',
    lat: 29.74,
    lng: -95.33,
    beds: 3,
    baths: 2,
    area: 1450,
    parking: 2,
    badges: ['Nuevo'],
    daysOnMarket: 5,
    itinEligible: false,
    has360: false,
    description:
      'Townhouse nuevo en el East End de Houston, comunidad en crecimiento con sabor latino. Pisos de madera, cocina con isla y garaje. Aceptan mascotas.',
    images: [
      img('photo-1502672260266-1c1ef2d93688'),
      img('photo-1493809842364-78817add7ffb'),
      img('photo-1484154218962-a197022b5858'),
    ],
  },
  {
    id: 'p4',
    title: 'Bungalow con encanto remodelado',
    operation: 'comprar',
    type: 'casa',
    price: 295_000,
    colonia: 'Oak Cliff',
    city: 'Dallas, TX',
    lat: 32.7,
    lng: -96.83,
    beds: 3,
    baths: 2,
    area: 1320,
    parking: 1,
    badges: ['Exclusiva'],
    daysOnMarket: 12,
    itinEligible: true,
    has360: true,
    description:
      'Bungalow clásico totalmente remodelado en Oak Cliff, zona vibrante y muy latina. Porche delantero, jardín y a minutos del Bishop Arts District. Ideal primer comprador.',
    images: [
      img('photo-1536376072261-38c75010e6c9'),
      img('photo-1522708323590-d24dbb6b0267'),
      img('photo-1505691938895-1758d7feb511'),
    ],
  },
  {
    id: 'p5',
    title: 'Casa amplia con garaje doble',
    operation: 'comprar',
    type: 'casa',
    price: 342_000,
    colonia: 'Maryvale',
    city: 'Phoenix, AZ',
    lat: 33.497,
    lng: -112.169,
    beds: 4,
    baths: 2,
    area: 1980,
    parking: 2,
    badges: ['Nuevo'],
    daysOnMarket: 7,
    itinEligible: true,
    has360: false,
    description:
      'Casa de un piso en Maryvale con espacio para toda la familia. Cocina abierta, clima central y patio con espacio para asador. Comunidad cercana y servicios en español.',
    images: [
      img('photo-1564013799919-ab600027ffc6'),
      img('photo-1576941089067-2de3c901e126'),
      img('photo-1583608205776-bfd35f0d9f83'),
    ],
  },
  {
    id: 'p6',
    title: 'Casa de dos pisos en Pilsen',
    operation: 'comprar',
    type: 'casa',
    price: 528_000,
    oldPrice: 559_000,
    colonia: 'Pilsen',
    city: 'Chicago, IL',
    lat: 41.857,
    lng: -87.656,
    beds: 3,
    baths: 3,
    area: 2240,
    parking: 1,
    badges: ['Rebajado'],
    daysOnMarket: 28,
    itinEligible: true,
    has360: false,
    description:
      'Hermosa casa de ladrillo en Pilsen, cuna de la cultura mexicana en Chicago. Murales, taquerías y galerías a la vuelta. Sótano terminado y rendimiento como renta.',
    images: [
      img('photo-1600047509807-ba8f99d2cdde'),
      img('photo-1600566753190-17f0baa2a6c3'),
      img('photo-1600210492486-724fe5c67fb0'),
    ],
  },
  {
    id: 'p7',
    title: 'Departamento con amenidades',
    operation: 'rentar',
    type: 'departamento',
    price: 1950,
    colonia: 'Boyle Heights',
    city: 'Los Ángeles, CA',
    lat: 34.0339,
    lng: -118.21,
    beds: 2,
    baths: 1,
    area: 920,
    parking: 1,
    badges: ['Exclusiva', 'Tour 360°'],
    daysOnMarket: 6,
    itinEligible: false,
    has360: true,
    description:
      'Apartamento renovado en Boyle Heights, barrio con historia y orgullo latino. Cerca del Mariachi Plaza y transporte. Lavandería en el edificio y servicios incluidos.',
    images: [
      img('photo-1545324418-cc1a3fa10c00'),
      img('photo-1551361415-69c87624334f'),
      img('photo-1554995207-c18c203602cb'),
    ],
  },
  {
    id: 'p8',
    title: 'Lote residencial para construir',
    operation: 'comprar',
    type: 'terreno',
    price: 145_000,
    colonia: 'South Side',
    city: 'San Antonio, TX',
    lat: 29.3741,
    lng: -98.4936,
    beds: 0,
    baths: 0,
    area: 8200,
    parking: 0,
    badges: ['Nuevo'],
    daysOnMarket: 18,
    itinEligible: true,
    has360: false,
    description:
      'Terreno listo para construir tu casa propia en el South Side de San Antonio. Servicios disponibles y zonificación residencial. Buena oportunidad para crecer tu patrimonio.',
    images: [
      img('photo-1500382017468-9049fed747ef'),
      img('photo-1416879595882-3373a0480b5b'),
    ],
  },
  {
    id: 'p9',
    title: 'Local comercial sobre avenida',
    operation: 'rentar',
    type: 'oficina',
    price: 3200,
    colonia: 'Little Village',
    city: 'Chicago, IL',
    lat: 41.8445,
    lng: -87.7,
    beds: 0,
    baths: 1,
    area: 1600,
    parking: 3,
    badges: ['Exclusiva'],
    daysOnMarket: 14,
    itinEligible: false,
    has360: false,
    description:
      'Local con vitrina sobre la 26th Street, uno de los corredores comerciales latinos más activos del país. Ideal para negocio familiar, oficina o consultorio.',
    images: [
      img('photo-1497366216548-37526070297c'),
      img('photo-1497366811353-6870744d04b2'),
      img('photo-1604328698692-f76ea9498e76'),
    ],
  },
  {
    id: 'p10',
    title: 'Casa nueva en comunidad cerrada',
    operation: 'comprar',
    type: 'casa',
    price: 415_000,
    colonia: 'Kissimmee',
    city: 'Orlando, FL',
    lat: 28.2919,
    lng: -81.4076,
    beds: 4,
    baths: 3,
    area: 2380,
    parking: 2,
    badges: ['Tour 360°'],
    daysOnMarket: 21,
    itinEligible: true,
    has360: true,
    description:
      'Casa de obra nueva en comunidad con piscina y áreas verdes, cerca de Disney y de la creciente comunidad puertorriqueña de Orlando. Garantía de constructor.',
    images: [
      img('photo-1518780664697-55e3ad937233'),
      img('photo-1505691938895-1758d7feb511'),
      img('photo-1449844908441-8829872d2607'),
    ],
  },
  {
    id: 'p11',
    title: 'Condo para inversión cerca del Strip',
    operation: 'comprar',
    type: 'departamento',
    price: 268_000,
    colonia: 'East Las Vegas',
    city: 'Las Vegas, NV',
    lat: 36.1699,
    lng: -115.1098,
    beds: 1,
    baths: 1,
    area: 720,
    parking: 1,
    badges: ['Nuevo'],
    daysOnMarket: 4,
    itinEligible: true,
    has360: false,
    description:
      'Condominio listo para rentar a minutos del Strip, alta demanda turística. Perfecto para empezar a invertir con poco enganche. Apto para compra con ITIN.',
    images: [
      img('photo-1554995207-c18c203602cb'),
      img('photo-1502005229762-cf1b2da7c5d6'),
    ],
  },
  {
    id: 'p12',
    title: 'Residencia de lujo frente al agua',
    operation: 'comprar',
    type: 'casa',
    price: 1_650_000,
    colonia: 'Doral',
    city: 'Miami, FL',
    lat: 25.8195,
    lng: -80.3553,
    beds: 5,
    baths: 5,
    area: 4200,
    parking: 3,
    badges: ['Exclusiva', 'Tour 360°'],
    daysOnMarket: 22,
    itinEligible: false,
    has360: true,
    description:
      'Residencia premium en Doral con muelle privado, piscina infinity y acabados de primera. Comunidad guardada y excelentes escuelas. El sueño americano, hecho realidad.',
    images: [
      img('photo-1499793983690-e29da59ef1c2'),
      img('photo-1613490493576-7fde63acd811'),
      img('photo-1582268611958-ebfd161ef9cf'),
    ],
  },
];

// Algunas propiedades "recién vendidas" para la sección de tendencias.
export const recentlySold: Property[] = [
  {
    ...properties[0],
    id: 'sold1',
    sold: true,
    soldDate: 'Mayo 2026',
    daysOnMarket: 27,
    badges: [],
  },
  {
    ...properties[3],
    id: 'sold2',
    sold: true,
    soldDate: 'Abril 2026',
    daysOnMarket: 19,
    badges: [],
  },
  {
    ...properties[5],
    id: 'sold3',
    sold: true,
    soldDate: 'Marzo 2026',
    daysOnMarket: 41,
    badges: [],
  },
];

export const cities = [...new Set(properties.map((p) => p.city))];
export const colonias = [...new Set(properties.map((p) => p.colonia))];
