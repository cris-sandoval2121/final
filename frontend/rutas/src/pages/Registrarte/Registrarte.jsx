import { useState } from "react";
import Nav from "../../components/Header/Nav/Nav";
import "./Login.css";
import {register} from "../../utils/auth.js"
import { useNavigate } from "react-router-dom";

function Registrarte() {

    const navigate = useNavigate();

    const [registerData, setRegisterData] = useState({
        username: '',
        email:'',
        password:'',
        passwordrepeat: '', 
    });
    const [error, setError] = useState("");

    const handleChange=(e)=>{
        const {name , value} = e.target;
        setRegisterData({...registerData, [name]: value})
    }

 const submit= async (e)=>{
    e.preventDefault();

    const valores = {
        username: registerData.username,
        email: registerData.email,
        password: registerData.password,
        passwordrepeat: registerData.passwordrepeat,
    }

    try {
        setError("");
        await register(valores);
        navigate("/login")
    } catch (error) {
        console.error("Error al registrar:", error);
        setError(error.message || "No se pudo completar el registro");
    }
 }

    return ( 
      
    <div className="login-page">
  <Nav/> 

    <div className="login-page__content">
        <div className="login-page__intro">
            <h1 className="login-page__title">Registrate</h1>
            <p className="login-page__text">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime, veritatis aperiam! Inventore velit similique cum dolorum non, harum sequi enim at </p>
        </div>

        <form className="login-page__form" onSubmit={(e)=>submit(e)}>
            <input
                className="login-page__input"
                id="username"
                type="text"
                placeholder="elige un nombre de usuario"
                name="username"
                minLength={3}
                maxLength={20}
                pattern="[A-Za-z0-9_]{3,20}"
                autoComplete="username"
                required
                onChange={handleChange}
            />
            <label className="login-page__label" htmlFor="username">nombre de usuario</label>
            <input className="login-page__input" type="text" placeholder="ingresa tu Gmail" name="email" onChange={handleChange}></input>
            <label className="login-page__label">email</label>
            <input className="login-page__input" type="password"  placeholder="ingresa tu password" name="password" onChange={handleChange}></input>
            <label className="login-page__label">password</label>
            <input className="login-page__input" type="password"  placeholder="verifica tu password" name="passwordrepeat" onChange={handleChange}></input>
            
            {error && <p className="login-page__error" role="alert">{error}</p>}
            <button className="login-page__submit" type="submit">enviar</button>
        </form>

    </div>
    </div>);
}

export default Registrarte;