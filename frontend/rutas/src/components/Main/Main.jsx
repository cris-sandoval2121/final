import Post from "../Post/Post";
import Header from "../Header/Header";
import Forma from "../Forma/Forma.jsx";
import PopupForm from "../PopupForm/PopupForm";
import CreatePost from "../CreatePost/CreatePost";
import { useState, useEffect } from "react";
import CreatePostPopup from "../CreatePostPopup/CreatePostPopup";
import Sidebar from "../Sidebar/Sidebar";
import PopupImagen from "../PopupImagen/PopupImagen";
import {
  getPublicaciones,
  createPublicacion,
  delatePublicacion,
  // updatePost,
  getPerfil,
  postPerfil,
  actualizarPerfil,
  postGuardado,
  getGuardados,
  deleteGuardado,
  updatePost,
} from "../../utils/Api";
// import { set } from "mongoose";
// import { set } from "mongoose";

function Main() {
  const [activePopup, setActivePopup] = useState(null);

  const [activee, setActive] = useState(null);
  const [activePopupImagen, setActivePopupImagen] = useState(null); //popup imagentexto

  const [posts, setPosts] = useState([]); //se crea la memoria  donde se guarda el array
  const [perfil, setPerfil] = useState([]);
  const [guardados, setGuardados] = useState([]);

      const [pagina, setPagina] = useState(1);
      const [hayMas, setHayMas] = useState(false);
  const [totalPost, setTotalPost]= useState();



  const [isProfileLoaded, setIsProfileLoaded] = useState(false);
  const [profileLoadError, setProfileLoadError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingBorrando, setIsLoadingBorrando] = useState(null);
  const [isLoadingLike, setIsLoadingLike] = useState(null);
  const [isLoadingGuardado, setIsLoadingGuardado] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const cargarPublicaciones = async () => {
      setError("");
      setIsLoading(true);
      try {
        const data = await getPublicaciones(pagina);

        if (!cancelled){
               setTotalPost(data.totalPublicaciones);
          setPosts(data.datos);
          setHayMas(data.hayMas);
     
        }

      } catch (error) {
        console.error(error);
        if (!cancelled) setError("No se pudieron cargar las publicaciones.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    cargarPublicaciones();

    return () => {
      cancelled = true;
    };
  }, [pagina]);

  useEffect(() => {
    const cargarBtnGuardados = async () => {
      try {
        const data = await getGuardados();
        setGuardados(data.obtenerGuardado);
      } catch (error) {
        console.error("error al cargar los guardados");
      }
    };
    cargarBtnGuardados();
  }, []);

  const postTextConect = async (text, imagen) => {
    //este es el POST
    //se crea la funsion donde se obtiene la info necesaria
    const nuevoPost = {
      text: text,
      imagen: imagen,
      // likes: false,
      // guardado: false
    };

    try {
      const postCreado = await createPublicacion(nuevoPost);
      setPosts((prevPosts) => [ postCreado.nuevoPost, ...prevPosts]);
      setTotalPost(totalPost=> totalPost + 1);
    } catch (error) {
      console.error(error);
    }
  };

  const deletePost = async (id) => {
    setIsLoadingBorrando(id);
    try {
      await delatePublicacion(id);
      setPosts((previousPosts) =>
        previousPosts.filter((post) => post._id !== id),
      );
      setTotalPost(totalPost=> totalPost - 1);

    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingBorrando(null);
    }
  };

  const onLike = async (post) => {
    const cambio = !post.likes;

    try {
    setIsLoadingLike(post._id);

      const updateLike = await updatePost(post, { likes: cambio });
      setPosts((prev) =>
        prev.map((prev) =>
          prev._id === updateLike.publicacionlikeada._id
            ? updateLike.publicacionlikeada
            : prev,
        ),
      );
    } catch (error) {
      console.error(error);
    }finally{
    setIsLoadingLike(false);

    }
  };


  const onGuardado = async (post) => {

    const existeId = guardados.find((guardado)=>{
       const publicacionId =
            typeof guardado.publicacion === "object"
                ? guardado.publicacion?._id
                : guardado.publicacion;
                return String(publicacionId) === String(post._id);

    });
    console.log(guardados);
    console.log(existeId);
    if (isLoadingGuardado != null) return;
    setIsLoadingGuardado(post._id);
    try {

      
      if (existeId) {
        await deleteGuardado(existeId._id) //se borra el guardado id o el id del post
        setGuardados((prev)=> prev.filter((item)=> item._id !== existeId._id))
      } else {
        const subir = {
          publicacion: post._id,
        };
        const guardar = await postGuardado(subir); /// separar 
        setGuardados((prev) => [ guardar.guardadodata, ...prev]);
      }

    } catch (error) {
      console.error("error al subir o elimianr");
    }finally{
      setIsLoadingGuardado(null)
    }
  };

// const deleteGuardado 
  /////////////////////////////////////

  useEffect(() => {
    let cancelled = false;

    const cargarPerfil = async () => {
      try {
        const data = await getPerfil();
        if (!cancelled) {
          setPerfil(data.perfiles);
          setIsProfileLoaded(true);
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) {
          setProfileLoadError(
            "No se pudo cargar el perfil. Recarga la página antes de editarlo.",
          );
        }
      }
    };

    cargarPerfil();
    return () => {
      cancelled = true;
    };
  }, []);

  const subirPerfil = async (nombre, avatar, description, banner) => {
    const perfilDatos = {
      //este es el objeto que se envia al backend
      nombre,
      avatar,
      description,
      banner,
    };

    try {
      let respuesta;

      if (perfil.length === 0) {
        respuesta = await postPerfil(perfilDatos);
      } else {
        respuesta = await actualizarPerfil(perfil[0], perfilDatos);
      }

      const resultado = respuesta.perfilActualizado ?? respuesta.nuevoPerfil;

      if (!resultado) {
        throw new Error("error al subir o actualizar perfil");
      }

      setPerfil([resultado]);
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  function handlePopupImagen(imagen, texto) {
    setActivePopupImagen({ imagen, texto });
  }

  function handlePopupCreatePost(popup) {
    setActive(popup);
  }

  function handlePopup(popup) {
    setActivePopup(popup);
  }

  function close() {
    setActivePopup(null);
    setActive(null);
    setActivePopupImagen(null);
  }


  const isProfileLoading = !isProfileLoaded && !profileLoadError;
  const publicacionesCuenta = totalPost;

  // const [ user, setUser] = useState({
  //   name: 'cris',
  //   settings:{
  //     theme: "light",
  //     notification: true,
  //   },
  // });


  // const togelTheme =()=>{
  //   setUser((prev)=>({
  //     ...prev,
  //     settings:{
  //       ...prev.settings,
  //       theme: prev.settings.theme === "dark"? "light": "dark"
  //     }
  //   }))
  // };

  // console.log(user)





  return (
    <>
    {/* <p>current theme:{user.settings.theme}</p>
    <button onClick={togelTheme}>click</button> */}
      <Header
        handlePopup={handlePopup}
        perfil={perfil}
        isProfileLoading={isProfileLoading}
      />

      {/* <div className="mostrar__input" onClick={()=> setVerForma(!null)}>!</div>

      {verForma && (<Forma closeForma={closeForma}/>)} */}

      <main className="main-layout">
        <div className="main-layout__feed">
          <CreatePost
            handlePopupCreatePost={handlePopupCreatePost}
            perfil={perfil[0]}
          />
          <Post
            perfil={perfil[0]}
            handlePopupImagen={handlePopupImagen}
            onDeletePost={deletePost}
            posts={posts}
            guardados={guardados}
            onGuardado={onGuardado}
            isLoading={isLoading}
            error={error}
            isLoadingBorrando={isLoadingBorrando}
            onLike={onLike}
            isLoadingLike={isLoadingLike}
            isLoadingGuardado={isLoadingGuardado}
          />

          <div className="main-layout__pagination" aria-label="Paginación de publicaciones">
            <button
              onClick={() => setPagina(p => Math.max(1, p - 1))}
              disabled={pagina === 1}
            >
              Anterior
            </button>

            <button
              onClick={() => setPagina(p => p + 1)}
              disabled={!hayMas}
            >
              Siguiente
            </button>
          </div>
        </div>



        <Sidebar
          publicacionesCuenta={publicacionesCuenta}
          perfil={perfil[0]}
          handlePopup={handlePopup}
        />

        
      </main>

      {activePopup && (
        <PopupForm
          key={`${activePopup}-${isProfileLoaded}`}
          close={close}
          type={activePopup}
          perfil={perfil[0]}
          isProfileLoaded={isProfileLoaded}
          profileLoadError={profileLoadError}
          subirPerfil={subirPerfil}
        />
      )}

      {activePopupImagen && (
        <PopupImagen
          activePopupImagen={activePopupImagen}
          close={close}
          perfil={perfil}
        />
      )}

      {activee && (
        <CreatePostPopup
          postTextConect={postTextConect}
          close={close}
        ></CreatePostPopup> // la function osea posttexconeccte la envia donde obntendra la info
      )}



    </>
  );
}

export default Main;
