import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { precargarRuta } from "./paginas";
import { sostenerSeccionDelEnlace } from "./utils/irAlInicio";
import "./styles/globals.css";

function montar() {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  sostenerSeccionDelEnlace();
}

// El HTML de la ruta ya está en pantalla. Se espera el archivo de la página
// antes de montar React para no reemplazarlo un instante por el cargador. Si
// la descarga falla, se monta igual y <Suspense> se encarga.
precargarRuta(window.location.pathname).then(montar, montar);
