export type Season = {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** Foto principal (kits antiguos); los kits nuevos usan `images`. */
  image: string;
  emoji: string;
  order: number;
  /** Fotos del kit (la primera es la principal). */
  images?: string[];
  /** Valor del kit en COP. 0 = por cotizar. */
  price?: number;
  /** Productos que lleva el kit; si no existe se usan los que tenían esta temporada. */
  itemIds?: string[];
};

/** Subcategoría dentro de una categoría; `group` las agrupa bajo un título (ej. «Camisetas»). */
export type Subcategory = { id: string; name: string; group: string };

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  emoji: string;
  order: number;
  /** Si no existe (categorías antiguas) se usan las de ejemplo; `[]` = sin subcategorías. */
  subcategories?: Subcategory[];
  /** Texto aparte, ej. «Marcamos en: DTF textil, DTF UV». */
  note?: string;
};

export type Policy = { icon: string; title: string; text: string };

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  images: string[];
  /** Formas de personalizar: "Nombre", "Foto", "Frase", "Color"... */
  options: string[];
  categoryId: string;
  /** Subcategoría dentro de la categoría (opcional). */
  subcategoryId?: string;
  seasonIds: string[];
  featured: boolean;
  active: boolean;
  /** Precio en COP. 0 = por definir (se muestra «cotiza por WhatsApp»). */
  price: number;
  /** Video corto del producto (ruta o URL .mp4); aparece como última miniatura de la ficha. */
  video?: string;
};

export type Course = {
  enabled: boolean;
  title: string;
  description: string;
  topics: string[];
  note: string;
  image: string;
};

export type Testimonial = { name: string; text: string };
export type Faq = { q: string; a: string };

export type SeasonPopup = {
  enabled: boolean;
  seasonId: string;
  title: string;
  text: string;
  image: string;
  startsAt: string;
  endsAt: string;
};

export type SiteSettings = {
  whatsapp: string;
  instagramUrl: string;
  instagramHandle: string;
  email: string;
  city: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutStory: string;
  aboutSince: string;
  aboutWorkshop: string;
  gallery: string[];
  /** Códigos o enlaces de reels de Instagram para incrustar. */
  reels: string[];
  customers: string;
  address: string;
  /** Imagen de la muñeca con la cruz para la sección «Caminando con Jesús». */
  faithImage?: string;
  /** Dirección que busca el mapa; si está vacía se usa la dirección del taller. */
  mapQuery?: string;
  course: Course;
  testimonials: Testimonial[];
  faq: Faq[];
  policies: Policy[];
  popup: SeasonPopup;
};
