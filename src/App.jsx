import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Gato from "./componentes/gato";
import Titulo from "./componentes/titulo";
import Formulario from "./componentes/formulario";
import Footer from "./componentes/footer";
import Departamentos from "./componentes/departamentos";
import ScrollToTopButton from "./componentes/ScrollToTopButton";
import Calendario from "./componentes/Calendario";

function App() {
  return (
    <>
      <Gato />
      <Titulo />
      <Departamentos />
      <Calendario />
      <Formulario />
      <ScrollToTopButton />
      <Footer />
    </>
  );
}

export default App;
