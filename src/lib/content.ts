import { images } from "@/lib/images";
import type { RequestTypeId } from "@/lib/requests";

export const homeServices = [
  {
    title: "Alquiler de maquinaria",
    text: "Equipos y maquinaria para proyectos y operaciones industriales.",
    href: "/alquiler",
    tipo: "alquiler" as RequestTypeId,
    image: images.alquiler,
  },
  {
    title: "Repuestos y suministros",
    text: "Componentes, herramientas y suministros para el sector industrial y petrolero.",
    href: "/suministros",
    tipo: "repuestos" as RequestTypeId,
    image: images.suministros,
  },
  {
    title: "Equipos de protección personal",
    text: "EPP y soluciones de seguridad para trabajadores y operaciones.",
    href: "/epp",
    tipo: "epp" as RequestTypeId,
    image: images.epp,
  },
  {
    title: "Venta de equipos",
    text: "Maquinaria y equipos para producción, mantenimiento y refinación.",
    href: "/maquinaria",
    tipo: "equipos" as RequestTypeId,
    image: images.venta,
  },
  {
    title: "Servicios en sitio",
    text: "Asistencia técnica y soporte especializado directamente en las instalaciones del cliente.",
    href: "/servicios",
    tipo: "servicios" as RequestTypeId,
    image: images.servicios,
  },
] as const;

export const differentiators = [
  {
    title: "Atención comercial personalizada",
    text: "Cada solicitud se revisa con el contexto de la operación y la urgencia del sitio en el oriente.",
  },
  {
    title: "Soluciones integrales",
    text: "Alquiler, procura, EPP y soporte en campo desde un mismo interlocutor comercial.",
  },
  {
    title: "Suministros industriales",
    text: "Repuestos, consumibles y materiales; originales cuando la especificación lo exige.",
  },
  {
    title: "Soporte orientado a operaciones",
    text: "Prioridad HSE, entrega en sitio y coordinación para que el trabajo no se detenga.",
  },
] as const;

/** Catálogo completo (landings / referencia). */
export const products = [
  {
    name: "Camiones vacuum y cisternas",
    text: "Manejo, transporte y disposición de efluentes e hidrocarburos.",
    tipo: "alquiler" as RequestTypeId,
    href: "/alquiler/vacuum-cisternas",
    image: images.vacuum,
  },
  {
    name: "Grúas industriales",
    text: "Izaje de carga pesada con operador certificado.",
    tipo: "alquiler" as RequestTypeId,
    href: "/alquiler/gruas",
    image: images.gruas,
  },
  {
    name: "Pickup 4x4",
    text: "Unidades 4x4 para traslado de personal y apoyo en operaciones de campo.",
    tipo: "alquiler" as RequestTypeId,
    href: "/alquiler/transporte",
    image: images.pickup,
  },
  {
    name: "Retroexcavadora",
    text: "Excavación, zanjas y movimiento de tierra en obra e instalaciones.",
    tipo: "alquiler" as RequestTypeId,
    href: "/alquiler",
    image: images.retroexcavadora,
  },
  {
    name: "Pala cargadora",
    text: "Carga y movimiento de materiales en patio, planta y operación de campo.",
    tipo: "alquiler" as RequestTypeId,
    href: "/alquiler",
    image: images.pala,
  },
  {
    name: "Camiones de carga",
    text: "Transporte de materiales y equipos hacia el sitio de la operación.",
    tipo: "alquiler" as RequestTypeId,
    href: "/alquiler/transporte",
    image: images.camionCarga,
  },
  {
    name: "Campamentos móviles",
    text: "Tráilers y campamentos para permanencia del personal en sitio.",
    tipo: "alquiler" as RequestTypeId,
    href: "/alquiler/transporte",
    image: images.campamentos,
  },
  {
    name: "Suministros energéticos",
    text: "Repuestos, consumibles e insumos para operaciones energéticas y petroleras.",
    tipo: "repuestos" as RequestTypeId,
    href: "/suministros",
    image: images.suministrosEnergeticos,
  },
  {
    name: "Máquinas de soldar 300A–400A+",
    text: "Equipos de alta capacidad para tubería y estructura.",
    tipo: "alquiler" as RequestTypeId,
    href: "/alquiler/soldadura",
    image: images.soldadura,
  },
  {
    name: "Indumentaria ignífuga",
    text: "Ropa de protección para frentes industriales y petroleros.",
    tipo: "epp" as RequestTypeId,
    href: "/epp",
    image: images.epp,
  },
  {
    name: "Calzado de seguridad",
    text: "Calzado industrial para dotación de personal.",
    tipo: "epp" as RequestTypeId,
    href: "/epp",
    image: images.calzado,
  },
  {
    name: "Detección de gases",
    text: "Equipos para monitoreo y prevención en operaciones de riesgo.",
    tipo: "epp" as RequestTypeId,
    href: "/epp",
    image: images.gases,
  },
  {
    name: "Líneas de vida",
    text: "Sistemas de protección contra caídas en altura.",
    tipo: "epp" as RequestTypeId,
    href: "/epp",
    image: images.gases,
  },
  {
    name: "Protección respiratoria",
    text: "Equipos de protección respiratoria, visual y auditiva.",
    tipo: "epp" as RequestTypeId,
    href: "/epp",
    image: images.epp,
  },
  {
    name: "Repuestos y consumibles",
    text: "Materiales para producción, mantenimiento y refinación.",
    tipo: "repuestos" as RequestTypeId,
    href: "/suministros",
    image: images.suministros,
  },
  {
    name: "Contingencias ambientales",
    text: "Insumos para prevención y atención de contingencias.",
    tipo: "epp" as RequestTypeId,
    href: "/epp",
    image: images.about,
  },
] as const;

/** Flagships en home: maquinaria de campo + suministros energéticos. */
export const homeFeaturedProducts = [
  products[0], // vacuum
  products[1], // grúas
  products[2], // pickup 4x4
  products[3], // retroexcavadora
  products[4], // pala cargadora
  products[5], // camiones de carga
  products[6], // campamentos
  products[7], // suministros energéticos
] as const;

/** Alianza comercial: vender / alquilar flota / buscar maquinaria. */
export const partnerPaths = [
  {
    title: "Vender equipos",
    text: "Tiene maquinaria para oferta o liquidación.",
    producto: "Vender equipos",
  },
  {
    title: "Alquilar su flota",
    text: "Quiere poner equipos en alquiler con nosotros.",
    producto: "Alquilar su flota",
  },
  {
    title: "Buscar maquinaria",
    text: "Necesita un equipo concreto; lo cotizamos.",
    producto: "Buscar maquinaria",
  },
] as const;
