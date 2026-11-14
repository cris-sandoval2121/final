import { useState } from "react";
import Nav from "../../components/Header/Nav/Nav";
import "./Login.css";
import {register} from "../../utils/auth.js"
import { useNavigate } from "react-router-dom";

function Registrarte() {

    const navigate = useNavigate();

    const [registerData, setRegisterData] = useState({
        email:'',
        password:'',
        passwordrepeat: '', 
    });

    const handleChange=(e)=>{
        const {name , value} = e.target;
        setRegisterData({...registerData, [name]: value})
    }

 const submit= async (e)=>{
    e.preventDefault();

    const valores = {
        email: registerData.email,
        password: registerData.password,
        passwordrepeat: registerData.passwordrepeat,
    }

    try {
     await register(valores);

       
        navigate("/login")

       
    } catch (error) {
        console.error(error, 'error al registrar');
    }
 }

 console.log(registerData)
    

    return ( 
      
    <div className="login-page">
  <Nav/> 

    <div className="login-page__content">
        <div className="login-page__intro">
            <h1 className="login-page__title">Registrate</h1>
            <p className="login-page__text">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime, veritatis aperiam! Inventore velit similique cum dolorum non, harum sequi enim at </p>
        </div>

        <form className="login-page__form" onSubmit={(e)=>submit(e)}>
            <input className="login-page__input" type="text" placeholder="ingresa tu Gmail" name="email" onChange={handleChange}></input>
            <label className="login-page__label">email</label>
            <input className="login-page__input" type="password"  placeholder="ingresa tu password" name="password" onChange={handleChange}></input>
            <label className="login-page__label">password</label>
            <input className="login-page__input" type="password"  placeholder="verifica tu password" name="passwordrepeat" onChange={handleChange}></input>
            

            <button className="login-page__submit" type="submit">enviar</button>
        </form>

    </div>
    </div>);
}

export default Registrarte;