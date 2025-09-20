import "./App.css";

import { NavBar } from "./components/NavBar/NavBar";
import { Tema } from "./components/Tema/Tema";

function App() {
  return (
    <>
      <NavBar></NavBar>
      {/* Todo esto de aca abajo lo tenemos q mandar a una pagina y armar un router */}

      {/*.*.*.*.*.*.*.*.**.*.*.*.*.*/}
      {/*.*.*.*.*.* Home *.*.*.*.*.*/}
      {/*.*.*.*.*.*.*.*.**.*.*.*.*.*/}

      <div className="contenedor-principal">
        <div className="contenedor-principal-general">
          <h2>GENERAL</h2>
          <div className="contenedor-general">
            <Tema></Tema>
            <Tema></Tema>
            <Tema></Tema>
          </div>
        </div>
        <div className="contenedor-principal-trending">
          <div className="contenedor-trending-titulo">
            <h2>TRENDING</h2>
            <h3>Los temas del momento</h3> 
          </div>
          <Tema></Tema>
          <Tema></Tema>
          <Tema></Tema>
        </div>
      </div>

      {/*.*.*.*.*.*.*.*.**.*.*.*.*.*/}
      {/*.*.*.*.*.* Login*.*.*.*.*.*/}
      {/*.*.*.*.*.*.*.*.**.*.*.*.*.*/}
      {/* <div className="contenedor-general-login">
        <div className="contenedor-login">
          <h3>Iniciar sesión:</h3>
          <input className="login-input" type="text" placeholder="usuario" />
          <input className="login-input" type="text" placeholder="contraseña" />
          <label htmlFor="recuerdame">
            Recuerdame
            <input type="checkbox" name="Recuerdame" id="recuerdame" />
          </label>

          <div className="contenedor-login-botones">
            <button> Iniciar sesión</button>
            <button>Registrarse</button>
          </div>
          <span>
            ¿Olvidaste tu contraseña? <a href="#">Hace click aquí</a>
          </span>
        </div>
      </div> */}
    </>
  );
}

export default App;
