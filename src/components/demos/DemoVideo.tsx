import { ClipEnBucle } from "@/components/common/ClipEnBucle";

const CLIPS = [
  { id: "papel", clase: "w-[30%] translate-y-6" },
  { id: "plastilina", clase: "w-[36%]" },
  { id: "producto", clase: "w-[30%] translate-y-10" },
];

/** Tres estilos lado a lado, en movimiento. */
export function DemoVideo() {
  return (
    <div className="flex h-full items-center justify-center gap-3 bg-secondary p-5 sm:gap-4 sm:p-8">
      {CLIPS.map(({ id, clase }) => (
        <div key={id} className={`aspect-[9/16] overflow-hidden rounded-[14px] bg-[#0b2f6b] ${clase}`}>
          <ClipEnBucle src={`/videos/estilos/${id}.mp4`} poster={`/images/posters/estilo-${id}.webp`} />
        </div>
      ))}
    </div>
  );
}
