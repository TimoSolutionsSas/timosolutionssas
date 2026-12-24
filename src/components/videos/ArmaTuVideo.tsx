import { useId, useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import { ClipEnBucle } from "@/components/common/ClipEnBucle";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { ESTILOS, OCASIONES, VOCES } from "@/data/videos";
import { cn } from "@/utils/cn";
import { useVoz } from "./useVoz";

interface OpcionProps {
  grupo: string;
  valor: string;
  marcada: boolean;
  onElegir: () => void;
}

function Opcion({ grupo, valor, marcada, onElegir }: OpcionProps) {
  return (
    <label
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center rounded-[10px] border px-4 text-[16px] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
        marcada
          ? "border-action bg-action text-white"
          : "border-foreground/25 hover:border-primary hover:text-primary"
      )}
    >
      <input type="radio" name={grupo} value={valor} checked={marcada} onChange={onElegir} className="sr-only" />
      {valor}
    </label>
  );
}

/**
 * La persona escoge para qué es, el estilo y la voz, ve y oye la muestra, y
 * envía todo por WhatsApp en un mensaje ya escrito.
 */
export function ArmaTuVideo() {
  const id = useId();
  const [ocasion, setOcasion] = useState(OCASIONES[0]);
  const [estilo, setEstilo] = useState(ESTILOS[0]);
  const [voz, setVoz] = useState(VOCES[1]);
  const { sonando, alternar } = useVoz();
  const suena = sonando === voz.id;

  const mensaje = `Hola, quiero cotizar un video hecho con IA. Es para: ${ocasion.toLowerCase()}. Estilo: ${estilo.nombre.toLowerCase()}. Voz: ${voz.nombre.toLowerCase()}.`;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
      <div className="flex flex-col gap-9">
        <fieldset>
          <legend className="titulo-3 mb-4">¿Para qué es?</legend>
          <div className="flex flex-wrap gap-2.5">
            {OCASIONES.map((o) => (
              <Opcion key={o} grupo={`${id}-ocasion`} valor={o} marcada={o === ocasion} onElegir={() => setOcasion(o)} />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="titulo-3 mb-4">¿Qué estilo te gusta?</legend>
          <div className="flex flex-wrap gap-2.5">
            {ESTILOS.map((e) => (
              <Opcion
                key={e.id}
                grupo={`${id}-estilo`}
                valor={e.nombre}
                marcada={e.id === estilo.id}
                onElegir={() => setEstilo(e)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="titulo-3 mb-4">¿Con qué voz?</legend>
          <div className="flex flex-wrap gap-2.5">
            {VOCES.map((v) => (
              <Opcion
                key={v.id}
                grupo={`${id}-voz`}
                valor={v.nombre}
                marcada={v.id === voz.id}
                onElegir={() => {
                  setVoz(v);
                  if (sonando !== v.id) alternar(v.id);
                }}
              />
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col gap-6 sm:flex-row lg:flex-col xl:flex-row">
        <div className="relative aspect-[9/16] w-full max-w-[240px] shrink-0 overflow-hidden rounded-[18px] bg-background">
          <div
            key={estilo.id}
            style={{ "--punto-x": "50%", "--punto-y": "50%" } as React.CSSProperties}
            className="se-abre h-full"
          >
            <ClipEnBucle
              src={`/videos/estilos/${estilo.id}.mp4`}
              poster={`/images/posters/estilo-${estilo.id}.webp`}
              descripcion={`Muestra del estilo ${estilo.nombre}`}
            />
          </div>
        </div>
        <div aria-live="polite" className="flex flex-col items-start">
          <h3 className="titulo-3">Tu video</h3>
          <dl className="mt-4 grid gap-3">
            {[
              ["Para", ocasion],
              ["Estilo", estilo.nombre],
              ["Voz", voz.nombre],
            ].map(([dato, valor]) => (
              <div key={dato}>
                <dt className="text-[15px] text-foreground-muted">{dato}</dt>
                <dd className="font-semibold leading-snug">{valor}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={() => alternar(voz.id)}
            className="focus-ring mt-4 inline-flex min-h-11 items-center gap-2.5 font-semibold text-primary"
          >
            {suena ? <FiPause size={18} aria-hidden /> : <FiPlay size={18} aria-hidden />}
            {suena ? "Detener la voz" : "Escuchar la voz"}
          </button>
          <EnlaceWhatsApp mensaje={mensaje} size="md" className="mt-5">
            Pedir este video
          </EnlaceWhatsApp>
        </div>
      </div>
    </div>
  );
}
