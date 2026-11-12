import Nav from "../../components/Header/Nav/Nav";
import "./Login.css";

function Registrarte() {

    

    return ( 
      
    <div className="login-page">
  <Nav/> 

    <div className="login-page__content">
        <div className="login-page__intro">
            <h1 className="login-page__title">Registrate</h1>
            <p className="login-page__text">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime, veritatis aperiam! Inventore velit similique cum dolorum non, harum sequi enim at </p>
        </div>

        <form className="login-page__form">
            <input className="login-page__input" type="text" placeholder="ingresa tu Gmail"></input>
            <label className="login-page__label">email</label>
               <input className="login-page__input" type="password"  placeholder="password"></input>
            <label className="login-page__label">email</label>

            <button className="login-page__submit" type="submit">enviar</button>
        </form>

    </div>
    </div>);
}

export default Registrarte;