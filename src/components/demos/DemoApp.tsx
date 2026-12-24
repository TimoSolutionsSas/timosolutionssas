import { DsmAppWindow } from "@/components/declara/DsmAppWindow";
import { PantallaCruce } from "@/components/declara/DsmScreens";

/** Pantalla ilustrativa de DeclaraSinMiedo, la app propia de la empresa. */
export function DemoApp() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#0b2f6b] p-5 pb-0 sm:p-8 sm:pb-0">
      <p className="mb-5 max-w-[40ch] text-[15px] leading-snug text-white/85">
        DeclaraSinMiedo, nuestra aplicación de escritorio. Pantalla ilustrativa con datos de ejemplo.
      </p>
      <div aria-hidden className="pointer-events-none min-h-0 flex-1 select-none overflow-hidden rounded-t-xl">
        <div className="w-[660px] origin-top-left scale-[0.62] sm:scale-[0.86] lg:w-[790px] lg:scale-[0.7]">
          <div className="recorre">
            <DsmAppWindow pasoActivo={5}>
              <PantallaCruce />
            </DsmAppWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
