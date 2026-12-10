import { useEffect, useState } from "react";
import { ImagePlus, Trash2, X } from "lucide-react";
import Nav from "../../components/Header/Nav/Nav";
import { isValidImageUrl } from "../../utils/imageUrlValidation.js";
import { getGaleria, postGaleria, deleteGaleria } from "../../utils/Api.js";

function Galeria() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [imageUrl, setImageUrl] = useState("");
    const [validationError, setValidationError] = useState("");
    const [imagenPopup, setImagenPopup] = useState(null);

  const [galeria, setGaleria] = useState([]);
  const [isLoadingGaleria, setIsLoadingGaleria] = useState(true);

    useEffect(() => {
        const cargarGaleria = async () => {
            setIsLoadingGaleria(true);

            try {
                const data = await getGaleria();
                setGaleria([...data.imagen].reverse()); //datos significa que asi es como lo estoy guardando en el backend server linia 141
            } catch (error) {
                console.error(`algo salio mal en la galeria `, error);
            } finally {
                setIsLoadingGaleria(false);
            }
        }

        cargarGaleria();
    }, []);

    console.log(galeria)

    const postGaleriaImagen = async (imagenGaleria) => {


        const imagen = {
            imagenGaleria: imagenGaleria,
        }
   setIsLoadingGaleria(true);
        try {
            const dataSubida = await postGaleria(imagen);
            setGaleria((prevGaleria)=>[dataSubida.datos, ...prevGaleria]);
     

        } catch (error) {
            console.error(error);
        }finally{
        setIsLoadingGaleria(false);

        }
    }

    const borrarImagen = async(photo)=>{
        try {
             const eliminar = await deleteGaleria(photo._id);
        
            setGaleria((prevGaleria) => 
            prevGaleria.filter((p)=> p._id !== eliminar.borrar._id));

        } catch (error) {
            console.log(error, 'error al elimianr en galkeria')
        }

    }




    useEffect(() => {
        if (!isFormOpen) return;

        function handleKeyDown(event) {
            if (event.key === "Escape") {
                setIsFormOpen(false);
                setImageUrl("");
                setValidationError("");
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isFormOpen]);

    function closeForm() {
        setIsFormOpen(false);
        setImageUrl("");
        setValidationError("");
    }

   async function handleSubmit(event) {
        event.preventDefault();
        const trimmedUrl = imageUrl.trim();

        if (!isValidImageUrl(trimmedUrl)) {
            setValidationError(
                "Usa una URL http(s) terminada en .jpg, .jpeg, .png, .webp, .gif, .avif, .bmp o .svg.",
            );
            return;
        }

        if (galeria.some((photo) => photo.imagenGaleria === trimmedUrl)) {
            setValidationError("Esta imagen ya está en la galería.");
            return;
        }

        try {
             await postGaleriaImagen(trimmedUrl);  

        } catch (error) {
            console.error(error);
            
        }
    
        closeForm();
    }

    function handleImageClick(imageUrl) {
        setImagenPopup(imageUrl);
        console.log(imagenPopup);
    }

   useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setImagenPopup(null)
      };
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [imagenPopup]);

// console.log(galeria[0].usuario.username)
    return (
        <div className="page">
            <Nav />
           
           

            <main className="gallery">
                <header className="gallery__heading">
                    <div>
                        <h1 className="gallery__title">Galería {galeria[0]?.usuario.username}</h1> 
                        <p className="gallery__subtitle">Tu colección de imágenes</p>
                    </div>

                    <div className="gallery__tools">
                        <p className="gallery__count" aria-live="polite">
                            {galeria.length} {galeria.length === 1 ? "foto" : "fotos"}
                        </p>
                        <button
                            className="gallery__add-button"
                            type="button"
                            onClick={() => setIsFormOpen(true)}
                        >
                            <ImagePlus size={18} aria-hidden="true" />
                            Agregar foto
                        </button>
                    </div>
                </header>

                {isLoadingGaleria ? (
                    <p className="popup__gallery-cargando">Cargando galería...</p>
                ) : galeria.length === 0 ? (
                    <section className="gallery__empty">
                        <ImagePlus size={36} aria-hidden="true" />
                        <h2>La galería está vacía</h2>
                        <button
                            className="gallery__add-button"
                            type="button"
                            onClick={() => setIsFormOpen(true)}
                        >
                            Agregar primera foto
                        </button>
                    </section>
                ) : (
                    <div className="gallery__grid">
                        {galeria.map((photo) => (
                            <article
                                className="gallery__item"
                                key={photo.imagenGaleria}
                            >
                                <img
                                    className="gallery__image"
                                    src={photo.imagenGaleria}
                                    alt={`Foto de la galería`}
                                    loading="lazy"
                                    onClick={()=>handleImageClick(photo.imagenGaleria)}
                                />
                                <button
                                    className="gallery__remove-button"
                                    type="button"
                                    aria-label={`Eliminar foto `}
                                    title="Eliminar foto"
                                    onClick={()=> borrarImagen(photo)}

                                >
                                    <Trash2 size={17} aria-hidden="true" />
                                </button>
                            </article>
                        ))}
                    </div>
                )}
            </main>

            {isFormOpen && (
                <div className="popup">
                    <div className="popup__overlay" onClick={closeForm} />
                    <section
                        className="popup__container gallery__dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="gallery-form-title"
                    >
                        <div className="popup__header">
                            <h2 className="popup__title" id="gallery-form-title">
                                Agregar foto
                            </h2>
                            <button
                                className="popup__close"
                                type="button"
                                aria-label="Cerrar formulario"
                                onClick={closeForm}
                            >
                                <X size={20} aria-hidden="true" />
                            </button>
                        </div>

                        <form className="popup__form" noValidate onSubmit={handleSubmit}>
                            <label className="gallery__label" htmlFor="gallery-image-url">
                                URL de la imagen
                                <input
                                    className="gallery__input"
                                    id="gallery-image-url"
                                    type="url"
                                    inputMode="url"
                                    placeholder="https://ejemplo.com/foto.jpg"
                                    value={imageUrl}
                                    autoFocus
                                    onChange={(event) => {
                                        setImageUrl(event.target.value);
                                        setValidationError("");
                                    }}
                                />
                            </label>

                            {isValidImageUrl(imageUrl) && (
                                <img
                                    className="gallery__preview"
                                    src={imageUrl.trim() }
                                    alt="Vista previa de la imagen"
                                />
                            )}

                            {validationError && (
                                <p className="popup__validation-error" role="alert">
                                    {validationError}
                                </p>
                            )}

                            {isLoadingGaleria? <p className="popup__gallery-cargando">cargando...</p> :  <div className="popup__bottom">
                                <button className="popup__publish" type="submit">
                                    <ImagePlus size={18} aria-hidden="true" />
                                    Agregar a la galería
                                
                                </button>
                            </div>}

                        </form>
                    </section>
                </div>
            )}


            {imagenPopup && (
                <div className="popup__imagen-over" onClick={()=>setImagenPopup(null)}>
                    
                       <div className="popup__imagen-container" onClick={(e)=>e.stopPropagation()}>

                    <button className="popup__imagen-btn-close"onClick={()=> setImagenPopup(null)}>X</button>
                    <div className="popup__card">
                        <img className="popup__imagen" src={imagenPopup} alt="imagen"></img>
                    </div>
                </div>
                </div>
             
            )}

        </div>
    );
}

export default Galeria;