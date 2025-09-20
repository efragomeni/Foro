import "./navBar.css";
import reactLogo from "../../assets/react.svg";
import { useState } from "react";

export const NavBar = () => {
  const [logeado, setLogeado] = useState(false);
  
  if (logeado) {
    return (
      <nav>
        <img src={reactLogo} alt="Logo" />
        <button>Personita</button>
      </nav>
    );
  } else {
    return (
      <nav>
        <img src={reactLogo} alt="Logo" />
        <button>Iniciar sesion</button>
      </nav>
    );
  }
};
