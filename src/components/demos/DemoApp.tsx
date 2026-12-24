import { DsmAppWindow } from "@/components/declara/DsmAppWindow";
import { PantallaCruce } from "@/components/declara/DsmScreens";

/** Pantalla ilustrativa de DeclaraSinMiedo, la app propia de la empresa. */
export function DemoApp() {
  return (
    <div className="relative h-full overflow-hidden bg-[#0b2f6b] p-5 sm:p-8">
      <p className="mb-5 max-w-[40ch] text-[15px] leading-snug text-white/85">
        DeclaraSinMiedo, nuestra aplicación de escritorio. Pantalla ilustrativa con datos de ejemplo.
      </p>
      <div
        aria-hidden
        className="pointer-events-none w-[660px] origin-top-left scale-[0.62] select-none sm:scale-[0.86] lg:w-[860px] lg:scale-[0.74]"
      >
        <DsmAppWindow pasoActivo={5}>
          <PantallaCruce />
        </DsmAppWindow>
      </div>
    </div>
  );
}
