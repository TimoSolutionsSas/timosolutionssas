/** Estilos, voces y ocasiones que se pueden pedir en un video. */

export interface EstiloVideo {
  id: string;
  nombre: string;
  idealPara: string;
}

/** Cada id tiene public/videos/estilos/<id>.mp4 y public/images/posters/estilo-<id>.webp */
export const ESTILOS: EstiloVideo[] = [
  { id: "producto", nombre: "Producto en 3D", idealPara: "Comida, productos y comerciales" },
  { id: "papel", nombre: "Papel recortado", idealPara: "Bodas, grados e invitaciones" },
  { id: "plastilina", nombre: "Plastilina en 3D", idealPara: "Cuentos y público infantil" },
  { id: "explicativo", nombre: "Maqueta explicativa", idealPara: "Empresas y servicios técnicos" },
  { id: "cartel", nombre: "Cartel animado", idealPara: "Ofertas y promociones" },
  { id: "dibujo", nombre: "Dibujo a mano", idealPara: "Historias cercanas y clases" },
  { id: "personajes", nombre: "Personajes planos", idealPara: "Historias cotidianas y tutoriales" },
  { id: "cuento", nombre: "Ilustración de cuento", idealPara: "Relatos y mensajes familiares" },
  { id: "neon", nombre: "Neón", idealPara: "Conciertos, fiestas y lanzamientos" },
];

export interface VozVideo {
  id: string;
  nombre: string;
  uso: string;
  frase: string;
}

/** Cada id tiene public/audio/voces/<id>.mp3 */
export const VOCES: VozVideo[] = [
  { id: "cercana", nombre: "Cercana", uso: "Para narrar", frase: "La de doña Rosa empezó con un pandebono." },
  { id: "elegante", nombre: "Elegante", uso: "Para un comercial", frase: "Dorado por fuera. Suavecito por dentro." },
  { id: "alegre", nombre: "Alegre", uso: "Para una promoción", frase: "¡Hoy hay pandebono calientico!" },
  { id: "dulce", nombre: "Dulce", uso: "Para una invitación", frase: "Sábado, cinco de la tarde, bajo los árboles." },
  { id: "tierna", nombre: "Tierna", uso: "Para un cuento", frase: "Había una vez un dragón que no echaba fuego." },
  { id: "clara", nombre: "Clara", uso: "Para tu empresa", frase: "El panel recibe el sol." },
];

export const OCASIONES = [
  "Promocionar mi negocio",
  "Presentar mi empresa",
  "Invitar a un evento",
  "Explicar un producto o servicio",
  "Contar una historia",
];

/** Qué hace la empresa, en una sola historia: los cuatro servicios. */
export const VIDEO_EMPRESA = {
  src: "/videos/caballero-del-chiguiro.mp4",
  poster: "/images/posters/caballero-del-chiguiro.webp",
  titulo: "El caballero del chigüiro",
  resumen: "Una página web, un aplicativo, un agente de IA y varios videos, contados en una aventura.",
  duracion: "1:23",
  duracionIso: "PT1M23S",
  fecha: "2026-12-27",
};

/** La Ley 2646 y lo que hace DeclaraSinMiedo. Si cambia la UVT 2027 propuesta, hay que revisarlo. */
export const VIDEO_REFORMA = {
  src: "/videos/dsm-la-reforma-ya-es-ley.mp4",
  poster: "/images/posters/dsm-la-reforma-ya-es-ley.webp",
  titulo: "La reforma, paso a paso",
  resumen: "El ejemplo de una empleada, con cifras, y todo lo que hace DeclaraSinMiedo por ti.",
  duracion: "1:24",
  duracionIso: "PT1M24S",
  fecha: "2026-12-27",
};

/** Cómo se descarga la exógena en el portal de la DIAN. Si la DIAN cambia sus pantallas, hay que revisarlo. */
export const VIDEO_EXOGENA = {
  src: "/videos/dsm-descarga-tu-exogena.mp4",
  poster: "/images/posters/dsm-descarga-tu-exogena.webp",
  titulo: "Descarga tu exógena",
  resumen: "Qué necesitas y cómo bajar de la DIAN el Excel con lo que otros le reportaron sobre ti.",
  duracion: "1:26",
  duracionIso: "PT1M26S",
  fecha: "2026-12-29",
};

export const VIDEO_PRINCIPAL = {
  src: "/videos/todo-empieza-con-un-punto.mp4",
  poster: "/images/posters/todo-empieza-con-un-punto.webp",
  titulo: "Todo empieza con un punto",
  duracion: "1:44",
  duracionIso: "PT1M44S",
  fecha: "2026-12-24",
  resumen:
    "La historia de un barrio contada en varios estilos de video: dibujo a mano, 3D de producto, papel recortado, plastilina y maqueta explicativa.",
};

export const VIDEOS_DECLARA = [
  {
    src: "/videos/dsm-caja-de-zapatos.mp4",
    poster: "/images/posters/dsm-caja-de-zapatos.webp",
    titulo: "La caja de papeles",
    resumen: "Qué pasa cuando sale la caja con todos los certificados.",
    duracion: "0:40",
    duracionIso: "PT40S",
    fecha: "2026-12-24",
  },
  {
    src: "/videos/dsm-la-dian-ya-sabe.mp4",
    poster: "/images/posters/dsm-la-dian-ya-sabe.webp",
    titulo: "Lo que la DIAN ya sabe",
    resumen: "Para qué sirve comparar tus papeles con la información exógena.",
    duracion: "0:36",
    duracionIso: "PT36S",
    fecha: "2026-12-24",
  },
  {
    src: "/videos/dsm-tus-datos-en-casa.mp4",
    poster: "/images/posters/dsm-tus-datos-en-casa.webp",
    titulo: "Tus datos se quedan en casa",
    resumen: "Dónde queda tu información cuando haces la declaración.",
    duracion: "0:39",
    duracionIso: "PT39S",
    fecha: "2026-12-24",
  },
];
