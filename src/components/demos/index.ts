import type { ComponentType } from "react";
import type { ServicioSlug } from "@/data/servicios";
import { DemoAgenteCorta } from "./DemoAgente";
import { DemoApp } from "./DemoApp";
import { DemoVideo } from "./DemoVideo";
import { DemoWeb } from "./DemoWeb";

/** Qué se muestra de cada servicio. */
export const DEMOS: Record<ServicioSlug, ComponentType> = {
  "paginas-web": DemoWeb,
  "aplicativos-a-la-medida": DemoApp,
  "agentes-de-ia": DemoAgenteCorta,
  "videos-con-ia": DemoVideo,
};
