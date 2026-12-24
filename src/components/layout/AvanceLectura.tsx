import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useSinMovimiento } from "@/utils/movimiento";

/** El punto recorre el borde del menú y marca por dónde va la página. */
export function AvanceLectura() {
  const quieto = useSinMovimiento();
  const { scrollYProgress } = useScroll();
  const suave = useSpring(scrollYProgress, { stiffness: 220, damping: 34 });
  const avance = quieto ? scrollYProgress : suave;
  const x = useTransform(avance, (p) => `${p * 100}%`);
  const opacity = useTransform(avance, [0, 0.015], [0, 1]);

  return (
    <motion.span aria-hidden style={{ opacity }} className="pointer-events-none absolute inset-x-0 -bottom-[7px] h-3.5 overflow-hidden">
      <motion.span style={{ scaleX: avance }} className="absolute inset-x-0 top-1.5 h-0.5 origin-left bg-primary" />
      <motion.span style={{ x }} className="absolute inset-0">
        <span className="absolute -left-1.5 top-px h-3 w-3 rounded-full bg-primary" />
      </motion.span>
    </motion.span>
  );
}
