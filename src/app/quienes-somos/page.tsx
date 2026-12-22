"use client";

import Link from "next/link";
import Pic from "@/components/Pic";
import { CtaWhatsapp, GalleryBlock, PageHero, Section, WideVideo } from "@/components/Sections";
import { useData } from "@/lib/store";

/** Retrato completo: el marco usa la misma proporción de la foto (4:5) para no recortar nada. */
function SidePhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto w-full max-w-[380px] self-center overflow-hidden rounded-[2rem] border-[3px] border-dotted border-cafe/35 bg-lila-200 p-2">
      <Pic src={src} alt={alt} className="aspect-[4/5] w-full rounded-[1.5rem]" />
    </div>
  );
}

export default function QuienesSomos() {
  const { settings } = useData();
  const facts = [
    settings.customers ? [settings.customers, "clientes felices"] : null,
    ["Neiva, Huila", "nuestro taller"],
    ["A mano", "pieza por pieza"],
  ].filter(Boolean) as string[][];

  return (
    <>
      <PageHero
        emoji="💜"
        title="Quiénes somos"
        subtitle="Una historia pequeña, hecha con muchas manos… bueno, con dos."
      />

      <Section title="Nuestra historia">
        <div className="grid gap-8 md:grid-cols-[minmax(0,380px)_1fr] md:items-stretch">
          <SidePhoto src="/fotos/144.jpg" alt="Fundadora de HERARESIN en su taller" />
          <div className="flex flex-col justify-center gap-5 text-lila-900/80">
            <p className="text-lg leading-relaxed">{settings.aboutStory}</p>
            {settings.aboutSince && (
              <p>
                Creamos desde <strong className="text-lila-700">{settings.aboutSince}</strong>, siempre con la idea
                de que cada pieza cuente algo de quien la recibe.
              </p>
            )}
            <ul className="grid gap-3 sm:grid-cols-3">
              {facts.map(([n, l]) => (
                <li key={l} className="rounded-[1.5rem] border-[3px] border-dotted border-cafe/25 bg-lila-50 p-4 text-center">
                  <p className="font-display text-xl font-semibold text-lila-700">{n}</p>
                  <p className="text-sm text-lila-900/65">{l}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Lo que hacemos" tint>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["💎", "Resina", "Recordatorios, llaveros, cuadros, agendas y piezas únicas, una por una.", "/fotos/nuevas/taller-piezas-2.jpg"],
            ["🎨", "Sublimación", "Diseños a todo color en tazas, botellas y forros.", "/fotos/027.jpg"],
            ["📓", "Papelería creativa", "Agendas, libretas, calendarios y lapiceros con tu estilo.", "/fotos/nuevas/libreta-resina-jesus.jpg"],
          ].map(([icon, t, d, img]) => (
            <div key={t} className="overflow-hidden rounded-[1.75rem] border-[3px] border-dotted border-cafe/25 bg-white p-2 text-center">
              <Pic src={img} alt={t} className="aspect-[4/3] w-full rounded-[1.3rem]" />
              <div className="px-5 pb-5 pt-4">
                <h3 className="font-display text-xl font-semibold text-lila-800">{icon} {t}</h3>
                <p className="mt-1 text-sm text-lila-900/70">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Mi taller">
        <div className="grid gap-8 md:grid-cols-[1fr_minmax(0,420px)] md:items-stretch">
          <div className="flex flex-col justify-center gap-5 text-lila-900/80">
            <p className="text-lg leading-relaxed">{settings.aboutWorkshop}</p>
            <ul className="space-y-2.5">
              {[
                "Moldes, pigmentos y una mesa de trabajo pensada para cada pedido.",
                "Curado de 24 horas en cada pieza para lograr el brillo perfecto.",
                "Cursos presenciales para quienes quieren aprender y emprender.",
              ].map((t) => (
                <li key={t} className="flex gap-3 rounded-[1.5rem] bg-lila-50 px-4 py-3">
                  <span className="text-lila-500">✦</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <WideVideo
              src="/video/taller.mp4"
              poster="/video/taller.jpg"
              label="Recorrido por el taller de HERARESIN: organizadores de dijes, letras y colores"
            />
            <p className="text-center text-sm font-semibold text-lila-700">✦ Así se ve nuestro taller por dentro ✦</p>
          </div>
        </div>
      </Section>

      <Section script="Aquí te esperamos" title="Conoce el local">
        <div className="grid gap-6 md:grid-cols-[minmax(0,300px)_1fr] md:items-center">
          <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[2rem] border-[3px] border-dotted border-cafe/35 bg-lila-200 p-2">
            <Pic src="/fotos/nuevas/fachada.jpg" alt="Fachada del local de HERARESIN con el letrero de la muñeca" className="aspect-[3/4] w-full rounded-[1.5rem]" />
          </div>
          <div className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-[2rem] border-[3px] border-dotted border-cafe/35 bg-lila-200 p-2">
              <Pic src="/fotos/nuevas/calle.jpg" alt="La calle del local de HERARESIN, con el letrero colgando del poste" className="aspect-video w-full rounded-[1.5rem]" />
            </div>
            <p className="text-lg leading-relaxed text-lila-900/80">
              Busca el letrero de la muñeca colgado del poste: ahí estamos, en el barrio Aldebarán de Berdez, en Neiva. Puedes pasar a conocernos, ver las piezas y acordar tu pedido en persona.
            </p>
            <div>
              <Link href="/contacto" className="btn btn-primary">Ver cómo llegar</Link>
            </div>
          </div>
        </div>
      </Section>

      <Section script="Detrás de cada pieza" title="Dentro del taller" tint>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {[
            ["/fotos/nuevas/taller-disenando.jpg", "Diseñamos cada pedido"],
            ["/fotos/nuevas/taller-organizador-1.jpg", "Dijes y detalles a elegir"],
            ["/fotos/nuevas/taller-moldes.jpg", "Moldes listos para verter"],
            ["/fotos/nuevas/taller-piezas-1.jpg", "Piezas recién desmoldadas"],
            ["/fotos/nuevas/taller-organizador-3.jpg", "Letras para tu nombre"],
            ["/fotos/nuevas/taller-piezas-2.jpg", "Cada una, con su degradé"],
          ].map(([src, label]) => (
            <li key={label} className="overflow-hidden rounded-[1.75rem] border-[3px] border-dotted border-cafe/30 bg-white p-1.5">
              <Pic src={src} alt={label} className="aspect-[4/5] w-full rounded-[1.3rem]" />
              <p className="px-2 py-2 text-center font-heading text-sm font-semibold text-lila-800 md:text-base">{label}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Lo que nos define" tint>
        <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {[
            ["🤲", "Hecho a mano", "Cada pedido se trabaja de forma individual.", "/video/mezcla.jpg"],
            ["🎯", "A tu medida", "Tú decides el diseño, los colores y los detalles.", "/fotos/nuevas/taller-organizador-2.jpg"],
            ["💬", "Trato cercano", "Hablamos contigo por WhatsApp en todo el proceso.", "/fotos/nuevas/taller-disenando.jpg"],
            ["✅", "Calidad", "Revisamos cada pieza antes de entregarla.", "/fotos/012.jpg"],
          ].map(([icon, t, d, img]) => (
            <div key={t} className="overflow-hidden rounded-[1.75rem] border-[3px] border-dotted border-cafe/25 bg-white p-2 text-center">
              <Pic src={img} alt={t} className="aspect-square w-full rounded-[1.3rem]" />
              <div className="px-2 pb-3 pt-3 md:px-4">
                <h3 className="font-heading font-semibold text-lila-800">{icon} {t}</h3>
                <p className="mt-1 text-sm text-lila-900/70">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <GalleryBlock />
      <CtaWhatsapp text="Hagamos algo único juntos" />
    </>
  );
}
