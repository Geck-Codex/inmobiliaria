export interface Agent {
  id: string;
  name: string;
  role: string;
  specialty: string;
  phone: string;
  sales: number;
  rating: number;
  photo: string;
  bio: string;
}

const face = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=70`;

export const agents: Agent[] = [
  {
    id: 'a1',
    name: 'Valeria Montes',
    role: 'Broker · Realtor®',
    specialty: 'Primer comprador y crédito ITIN',
    phone: '+1 (305) 555-0142',
    sales: 142,
    rating: 4.9,
    photo: face('photo-1573496359142-b8d87734a5a2'),
    bio: 'Más de 12 años ayudando a familias latinas a comprar su primera casa en EE.UU., con o sin seguro social.',
  },
  {
    id: 'a2',
    name: 'Diego Herrera',
    role: 'Asesor senior',
    specialty: 'Inversión y multifamiliares',
    phone: '+1 (713) 555-0198',
    sales: 98,
    rating: 4.8,
    photo: face('photo-1560250097-0b93528c311a'),
    bio: 'Especialista en hacer crecer tu patrimonio en EE.UU. Te explica cada paso en español, claro y sin letras chiquitas.',
  },
  {
    id: 'a3',
    name: 'Mariana López',
    role: 'Asesora de rentas',
    specialty: 'Rentas y reubicación',
    phone: '+1 (323) 555-0176',
    sales: 76,
    rating: 5.0,
    photo: face('photo-1580489944761-15a19d654956'),
    bio: 'Conoce los barrios latinos de cada ciudad y encuentra el lugar perfecto para tu familia recién llegada.',
  },
  {
    id: 'a4',
    name: 'Andrés Vega',
    role: 'Especialista en crédito',
    specialty: 'ITIN, FHA y trámites',
    phone: '+1 (210) 555-0123',
    sales: 64,
    rating: 4.7,
    photo: face('photo-1507003211169-0a1dd7228f2d'),
    bio: 'Te conecta con prestamistas que aceptan ITIN y te acompaña en todo el papeleo, sin estrés.',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  photo: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Fernanda Ruiz',
    location: 'Hialeah, Miami · 🇨🇺',
    rating: 5,
    text: 'Compramos nuestra primera casa con ITIN, sin seguro social. Nos explicaron todo en español y nunca nos sentimos perdidos. ¡Gracias por hacer realidad nuestro sueño!',
    photo: face('photo-1494790108377-be9c29b29330'),
  },
  {
    id: 't2',
    name: 'Roberto Salas',
    location: 'Pilsen, Chicago · 🇲🇽',
    rating: 5,
    text: 'Llegué hace 6 años y pensé que comprar casa era imposible para mí. Me consiguieron un préstamo con enganche bajo y hoy soy dueño. Súper recomendados.',
    photo: face('photo-1500648767791-00dcc994a43e'),
  },
  {
    id: 't3',
    name: 'Lucía Ortega',
    location: 'Oak Cliff, Dallas · 🇸🇻',
    rating: 5,
    text: 'El comparador me ayudó a decidir entre tres casas sin estrés. Trato cercano, como de familia. Me sentí cuidada en cada paso.',
    photo: face('photo-1438761681033-6461ffad8d80'),
  },
  {
    id: 't4',
    name: 'Carlos Mendoza',
    location: 'Kissimmee, Orlando · 🇵🇷',
    rating: 4,
    text: 'La calculadora me dio claridad total sobre el pago mensual antes de firmar. Asesoría honesta y en mi idioma. Por fin alguien que nos entiende.',
    photo: face('photo-1506794778202-cad84cf45f1d'),
  },
];

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Conversamos',
    description:
      'Entendemos qué buscas, tu presupuesto y tus tiempos. Sin compromisos, solo claridad.',
  },
  {
    step: 2,
    title: 'Seleccionamos',
    description:
      'Te mostramos solo propiedades que encajan contigo, con tours y datos reales.',
  },
  {
    step: 3,
    title: 'Visitamos',
    description:
      'Coordinamos las visitas que importan y resolvemos cada duda en persona.',
  },
  {
    step: 4,
    title: 'Cerramos',
    description:
      'Gestionamos avalúo, trámites y firma. Tú solo recibes las llaves.',
  },
];

export const services = [
  {
    key: 'comprar',
    title: 'Comprar',
    description: 'Encuentra el hogar ideal con asesoría experta en cada paso.',
  },
  {
    key: 'vender',
    title: 'Vender',
    description: 'Maximiza el valor de tu propiedad con marketing profesional.',
  },
  {
    key: 'rentar',
    title: 'Rentar',
    description: 'Opciones verificadas para mudarte sin complicaciones.',
  },
  {
    key: 'avaluo',
    title: 'Avalúo',
    description: 'Conoce el valor real de mercado con un avalúo certificado.',
  },
];
