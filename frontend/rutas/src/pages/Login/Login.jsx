import { Link } from "react-router-dom";
import Nav from "../../components/Header/Nav/Nav.jsx";
import "../Registrarte/Login.css";
import {login, register} from '../../utils/auth.js'
import { useState } from "react";
import { useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate();

    const [errorLogin , setErrorLogin] = useState(null);

  const [form, setform]= useState({
    email: "",
    password: "",
  })

  function handleChange(e){
    const {name, value} = e.target;

    setform((prev)=>
      ({
        ...prev, 
        [name]: value}))
      }
      

  const submit = async(e)=>{
    e.preventDefault();

    setErrorLogin(null)
    try {
      const valores = {
        email: form.email,
        password: form.password,
      };

       const data = await login(valores);
      if (!data.token) {
  throw new Error("El servidor no devolvió un token");
}

localStorage.setItem("dommy", data.token);
navigate("/");
       console.log(data);

      
    } catch (error) {
      console.error(error, 'error login')
      setErrorLogin(error.message);
    }

  }


  return (
    <div className="login-page">
      <Nav />

      <main className="login-page__content">
        <div className="login-page__intro">
          <h1 className="login-page__title">Inicia sesión</h1>
          <p className="login-page__text">
            Ingresa a tu cuenta para continuar compartiendo y descubriendo
            publicaciones.
          </p>
        </div>

        <form className="login-page__form" onSubmit={(e)=>submit(e)}>
          <label className="login-page__label" htmlFor="login-email">
            Correo electrónico
          </label>
                 {errorLogin? <span className="loginError"> {errorLogin}</span> : ''}
          
          <input
            className="login-page__input"
            id="login-email"
            name="email"
            type="email"
            placeholder="Ingresa tu correo"
            autoComplete="email"
            required
            onChange={handleChange}
            
          />

          <label className="login-page__label" htmlFor="login-password">
            Contraseña
          </label>
                 {errorLogin? <span className="loginError"> {errorLogin}</span> : ''}
          <input
            className="login-page__input"
            id="login-password"
            name="password"
            type="password"
            placeholder="Ingresa tu contraseña"
            autoComplete="current-password"
            required
            onChange={handleChange}

          />

          <button className="login-page__submit" type="submit">
            Iniciar sesión
          </button>
          <p className="login-page__text">
            ¿No tienes cuenta? <Link to="/Registrarte">Regístrate</Link>
          </p>
        </form>
      </main>

      <p>cambio de prueba x:D</p>
    </div>
  );
}

export default Login;
