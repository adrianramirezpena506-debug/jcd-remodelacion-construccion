import type { BusinessInfo, MediaAsset, Project, Service } from "./types";

export const business: BusinessInfo = {
  name: "JCD Remodelación y Construcción",
  location: "Mercedes Norte, Heredia, Costa Rica",
  phone: "50664688598",
  phoneDisplay: "+506 6468-8598",
  facebook: "https://www.facebook.com/jcdremodelingconstrucion/?locale=es_LA",
};

const jcd = (src: string, alt: string, sourceUrl: string): MediaAsset => ({ src, alt, source: "jcd", sourceUrl });
const reference = (src: string, alt: string, sourceUrl: string): MediaAsset => ({ src, alt, source: "reference", sourceUrl });

export const media = {
  roofWork: jcd(
    "/images/projects/jcd-estructura-techo.webp",
    "Trabajador instalando una estructura metálica para techo en una propiedad",
    "https://www.facebook.com/photo.php?fbid=518485916946523&type=3",
  ),
  blockWall: jcd(
    "/images/projects/jcd-muro-bloques.webp",
    "Muro de bloques en proceso de construcción",
    "https://www.facebook.com/photo.php?fbid=335175143975028&type=3",
  ),
  metalRoof: jcd(
    "/images/projects/jcd-cubierta-metalica.webp",
    "Cubierta metálica instalada sobre estructura de soporte",
    "https://www.facebook.com/photo.php?fbid=335175100641699&type=3",
  ),
  foundation: jcd(
    "/images/projects/jcd-cimentacion.webp",
    "Cimentación lineal con refuerzo de acero en proceso",
    "https://www.facebook.com/photo.php?fbid=335175063975036&type=3",
  ),
  interior: jcd(
    "/images/projects/jcd-interior-terminado.webp",
    "Interior terminado con piso cerámico y acabados en paredes",
    "https://www.facebook.com/photo.php?fbid=335175020641707&type=3",
  ),
  carpentry: reference(
    "/images/services/referencia-carpinteria.webp",
    "Imagen de referencia de una persona trabajando madera en un taller",
    "https://unsplash.com/photos/carpenter-working-on-wood-in-workshop-VMMoVcgTnbA",
  ),
  electricity: reference(
    "/images/services/referencia-electricidad.webp",
    "Imagen de referencia de un técnico realizando trabajo eléctrico",
    "https://unsplash.com/s/photos/electricians",
  ),
  plumbing: reference(
    "/images/services/referencia-fontaneria.webp",
    "Imagen de referencia de un sistema de tuberías instalado",
    "https://unsplash.com/s/photos/plumbing-pipes",
  ),
  welding: reference(
    "/images/services/referencia-soldadura.webp",
    "Imagen de referencia de un trabajo de soldadura con protección",
    "https://unsplash.com/s/photos/welding-sparks",
  ),
  gypsum: reference(
    "/images/services/referencia-gypsum.webp",
    "Imagen de referencia de una superficie con acabado de yeso",
    "https://unsplash.com/s/photos/drywall",
  ),
};

export const services: Service[] = [
  {
    id: "remodelaciones",
    name: "Remodelaciones generales",
    description: "Renovación y transformación de espacios residenciales y comerciales según las necesidades de cada proyecto.",
    includes: ["Reparación", "Renovación", "Mejoras integrales"],
    image: media.interior,
    icon: "hammer",
  },
  {
    id: "carpinteria",
    name: "Carpintería",
    description: "Fabricación, reparación e instalación de elementos de madera para interiores y exteriores.",
    includes: ["Fabricación", "Reparación", "Instalación"],
    image: media.carpentry,
    icon: "tree",
  },
  {
    id: "pisos",
    name: "Pisos",
    description: "Instalación de porcelanato y piso laminado con acabados limpios y una correcta preparación de la superficie.",
    includes: ["Porcelanato", "Piso laminado", "Preparación de superficie"],
    image: media.interior,
    icon: "layers",
  },
  {
    id: "electricidad",
    name: "Electricidad",
    description: "Trabajos eléctricos asociados con remodelaciones, mejoras y mantenimiento de propiedades.",
    includes: ["Remodelaciones", "Mejoras", "Mantenimiento"],
    image: media.electricity,
    icon: "zap",
  },
  {
    id: "fontaneria",
    name: "Fontanería",
    description: "Instalación, reparación y modificación de sistemas de agua y tuberías.",
    includes: ["Instalación", "Reparación", "Modificación"],
    image: media.plumbing,
    icon: "droplets",
  },
  {
    id: "techos",
    name: "Techos",
    description: "Construcción, reparación y mantenimiento de techos nacionales y de estilo norteamericano.",
    includes: ["Techos nacionales", "Estilo norteamericano", "Mantenimiento"],
    image: media.roofWork,
    icon: "home",
  },
  {
    id: "gypsum",
    name: "Gypsum y fibra de vidrio",
    description: "Soluciones para cielos, divisiones, acabados y elementos especiales.",
    includes: ["Instalación de gypsum", "Fibra de vidrio", "Acabados"],
    image: media.gypsum,
    icon: "panels",
  },
  {
    id: "obra-gris",
    name: "Obra gris",
    description: "Construcción y preparación estructural de espacios antes de la etapa de acabados.",
    includes: ["Preparación estructural", "Muros", "Cimentación"],
    image: media.blockWall,
    icon: "bricks",
  },
  {
    id: "estructuras",
    name: "Estructuras en hierro",
    description: "Fabricación e instalación de estructuras metálicas para diferentes tipos de proyectos.",
    includes: ["Fabricación", "Instalación", "Soporte metálico"],
    image: media.metalRoof,
    icon: "ruler",
  },
  {
    id: "soldadura",
    name: "Soldadura",
    description: "Soldadura en distintos tipos de metales y trabajos estructurales.",
    includes: ["Todo tipo de metales", "Soldadura estructural", "Reparaciones"],
    image: media.welding,
    icon: "flame",
  },
];

export const confirmedServices = [
  "Remodelaciones generales",
  "Carpintería",
  "Instalación de pisos de porcelanato",
  "Instalación de pisos laminados",
  "Electricidad",
  "Fontanería",
  "Techos nacionales",
  "Techos de estilo norteamericano",
  "Instalación de gypsum",
  "Trabajos en fibra de vidrio",
  "Obra gris",
  "Estructuras en hierro",
  "Soldadura en todo tipo de metales",
  "Soldadura estructural",
];

export const projects: Project[] = [
  {
    title: "Estructura de techo en proceso",
    category: "Techos y estructuras",
    description: "Montaje visible de una estructura metálica elevada para una cubierta.",
    image: media.roofWork,
  },
  {
    title: "Cubierta sobre estructura metálica",
    category: "Estructuras metálicas",
    description: "Sistema de columnas, vigas y cubierta metálica observado durante la obra.",
    image: media.metalRoof,
  },
  {
    title: "Construcción de muro",
    category: "Obra gris",
    description: "Levantamiento de un muro de bloques como parte de una intervención constructiva.",
    image: media.blockWall,
  },
  {
    title: "Cimentación reforzada",
    category: "Obra gris",
    description: "Preparación de una cimentación lineal con refuerzo de acero visible.",
    image: media.foundation,
  },
  {
    title: "Interior con acabados",
    category: "Remodelación",
    description: "Espacio interior terminado con piso instalado y superficies renovadas.",
    image: media.interior,
  },
];

export const processSteps = [
  { number: "01", title: "Nos cuenta qué necesita", text: "Envíenos la ubicación, fotografías y una explicación general del trabajo." },
  { number: "02", title: "Revisamos el proyecto", text: "Analizamos el alcance y coordinamos una visita cuando sea necesaria." },
  { number: "03", title: "Preparamos la propuesta", text: "Definimos los trabajos, materiales, plazo y condiciones de la cotización." },
  { number: "04", title: "Ejecutamos el trabajo", text: "Coordinamos la obra y desarrollamos cada etapa según el alcance acordado." },
];
