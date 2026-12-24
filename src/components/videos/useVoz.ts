import { useCallback, useEffect, useRef, useState } from "react";
import { assetUrl } from "@/utils/assetUrl";

/** Reproduce las muestras de voz, una a la vez. */
export function useVoz() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [sonando, setSonando] = useState<string | null>(null);

  useEffect(() => () => audio.current?.pause(), []);

  const alternar = useCallback(
    (id: string) => {
      audio.current?.pause();
      if (sonando === id) {
        setSonando(null);
        return;
      }
      const nuevo = new Audio(assetUrl(`/audio/voces/${id}.mp3`));
      const terminar = () => setSonando((actual) => (actual === id ? null : actual));
      nuevo.addEventListener("ended", terminar);
      nuevo.addEventListener("error", terminar);
      audio.current = nuevo;
      setSonando(id);
      nuevo.play().catch(terminar);
    },
    [sonando]
  );

  return { sonando, alternar };
}
