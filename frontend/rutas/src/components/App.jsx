// import Header from "./Header/Header.jsx";
import Main from "./Main/Main.jsx";
// import Post from "./Post/Post.jsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Guardados from "../pages/Guardados/Guardados.jsx";
import Buscar from "../pages/Buscar/Buscar.jsx";
import Galeria from "../pages/Galeria/Galeria.jsx";
import Registrarte from "../pages/Registrarte/Registrarte.jsx"
import Protegido from "../pages/Protegido/Protegido.jsx"
import Login from "../pages/Login/Login.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<div className="page">
                    <Protegido>
                        <Main />
                    </Protegido>
                </div>} />

                <Route path="/guardados" element={
                    <Protegido>
                        
                    <Guardados />
                    </Protegido>

                } />

                <Route path="/buscar" element={
                    <Protegido>
                        <Buscar />
                    </Protegido>

                } />

                <Route path="/galeria" element={
                    <Protegido>
                        <Galeria />
                    </Protegido>
                } />

                <Route path="/Protegido" element={
                    <Protegido>
                        <Protegido />
                    </Protegido>

                } />

                <Route path="/login" element={<Login />} />

                <Route path="/Registrarte" element={<Registrarte />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
