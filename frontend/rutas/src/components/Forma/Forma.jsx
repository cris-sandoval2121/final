import { useState } from "react";
import { subirPost, getPerfil, editarPutPerfil } from '../Forma/mongoApi';
import { useEffect } from "react";

function Forma({ closeForma }) {
    const [valores, setValores] = useState({
        nombre: '',
        avatar: '',
        description: '',
        banner: '',
    })

    const [perfilesForm, setPerfilesForm] = useState([]);

    // console.log(perfilesForm.perfil.avatar);



    const handleChange = (e) => {
        const { name, value } = e.target;

        setValores({
            ...valores,
            [name]: value,
        })

    }

    useEffect(() => {
        const cargarPerfiles = async () => {
            try {
                const data = await getPerfil();
                setPerfilesForm(data.perfiles);

            } catch (error) {
                console.error(error, 'cargar perfiles fallo');
            }
        }
        cargarPerfiles();
    }, [])



    const handlesubmit = async (e) => {
        e.preventDefault()



        if (valores.nombre === '')
            return;

        try {
            if (perfilesForm.length === 0) {
                // La lista está vacía: crear con POST
                await subirPost(valores);
            } else {
                // Ya hay uno: editar el primero con PUT
                const perfilExistente = perfilesForm[0];
                await editarPutPerfil(perfilExistente, valores);
            }
            closeForma();
        } catch (error) {
            console.error("Error al guardar el perfil:", error);
        }



        console.log(valores)
    }


    return (
        <div className="formaPerfil">

            <img src={perfilesForm[0]?.avatar} className="form__imagen" alt="Avatar del perfil" />
            <h1>{perfilesForm[0]?.nombre}</h1>

            <div className="cerrar__forma" onClick={() => closeForma()}>X</div>
            <form className="form" onSubmit={handlesubmit}>
                <input type="text"
                    name="nombre"
                    className="input__text"
                    placeholder="nombre"
                    onChange={handleChange}
                >
                </input>

                <input type="text"
                    name="avatar"
                    className="input__text"
                    placeholder="avatar"
                    onChange={handleChange}
                >

                </input>
                <input type="text"
                    name="description"
                    className="input__text"
                    placeholder="description"
                    onChange={handleChange}
                >

                </input>
                <input type="text"
                    name="banner"
                    className="input__text"
                    placeholder="banner imagen"
                    onChange={handleChange}
                ></input>
                <input type="submit" placeholder="enviar"></input>
            </form>


        </div>
    );
}

export default Forma;