import { FiPlay } from "react-icons/fi";
import { assetUrl } from "@/utils/assetUrl";
import type { VideoParaCine } from "./CineVideo";

/** Imagen fija de un video vertical, con el botón de ver y su duración. Va dentro de un CineVideo. */
export function MiniaturaVideo({ video }: { video: VideoParaCine & { duracion: string } }) {
  return (
    <span className="relative block aspect-[9/14] overflow-hidden rounded-[18px] bg-[#071d42] shadow-[0_36px_60px_-36px_rgba(7,29,66,0.9)]">
      <img
        src={assetUrl(video.poster)}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <span className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1668d6] text-white transition-transform duration-300 group-hover:scale-110">
        <FiPlay size={21} className="ml-0.5" aria-hidden />
      </span>
      <span className="absolute bottom-7 right-4 rounded-md bg-[#071d42]/85 px-2 py-0.5 font-sans text-[14px] font-semibold tabular-nums text-white">
        {video.duracion}
      </span>
    </span>
  );
}
