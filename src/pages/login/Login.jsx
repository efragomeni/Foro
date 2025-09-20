import "./login.css"

export const Login = () => {
  return (
    <div className="contenedor-general-login">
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
    </div>
  );
};
