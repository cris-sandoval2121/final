import { useState } from "react";
import { Trash2, LoaderCircle, MessageCircleHeart, Bookmark } from "lucide-react";
import Loader from "../Loader/Loader";

function Post({
  perfil,
  posts,
  onDeletePost,
  handlePopupImagen,
  error,
  isLoading,
  isLoadingBorrando,
  onLike,
  isLoadingLike,
  onGuardado,
  guardados,
  isLoadingGuardado
}) {
  const perfilDefault2 =
    "https://i.pinimg.com/736x/37/a6/2f/37a62f1efd07210aee6cf44312f08a95.jpg";

  const nombre = perfil?.nombre || "Usuario";
  const imagenPerfil = perfil?.avatar;






  return (
    <div className="postCon contenedordos">
      <div className="post__header">
        <h2 className="post__heading">Publicaciones</h2>

        <button className="post__agregar-btn">!</button>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <p>{error}</p>
      ) : posts.length === 0 ? (
        <p className="error">no se encontraron los posts</p>
      ) : (
        posts.map((post) => (
          <PostIndividual
            key={post._id}
            post={post}
            nombre={nombre}
            imagenPerfil={imagenPerfil}
            perfilDefault2={perfilDefault2}
            onDeletePost={onDeletePost}
            handlePopupImagen={handlePopupImagen}
            isLoadingBorrando={isLoadingBorrando}
            onLike={onLike}
            onGuardado={onGuardado}
            isLoading={isLoading}
            guardados={guardados}
            isLoadingLike={isLoadingLike}
            isLoadingGuardado={isLoadingGuardado}
          />
        ))
      )}
    </div>
  );
}

function PostIndividual({
  post,
  nombre,
  imagenPerfil,
  perfilDefault2,
  onDeletePost,
  handlePopupImagen,
  isLoadingBorrando,
  onLike,
  onGuardado,
  guardados,
  // isLoading,
  isLoadingLike,
  isLoadingGuardado

}) {
  const [mostrarCompleto, setMostrarCompleto] = useState(false);
    


  const limit = 300;
  const textoLargo = post.text.length > limit;
  const textoMostrar =
    mostrarCompleto || !textoLargo
      ? post.text
      : post.text.slice(0, limit) + "...";

  const estaGuardado = guardados.some((guardado) => {
    const publicacionId =
        typeof guardado.publicacion === "object"
            ? guardado.publicacion?._id
            : guardado.publicacion;

    return String(publicacionId) === String(post._id);
});
    
  return (
    <article className="post" id={`post-${post._id}`}>

    {estaGuardado? <button className="post__guardado-bookmark"><Bookmark></Bookmark></button> : ''}
      <div className="post__usuario">
        <div className="post__usuario-info">
          <img
            className="post__usuario-imagen"
            src={imagenPerfil || perfilDefault2}
            alt="Foto de perfil"
          />

          <h2 className="post__usuario-nombre">{nombre || "Usuario"}</h2>
        </div>
      </div>

      <div className="post__imagen-contenedor">
        <img
          className="post__imagen"
          src={post.imagen}
          alt="Publicación"
          onClick={() => handlePopupImagen(post.imagen, post.text)}
        />
        <div className="post__acciones">
          {isLoadingLike === post._id ? (
            <LoaderCircle className="post__like-loader" />
          ) : (
            <button
              className={
                post.likes ? "post__boton-likeado" : "post__boton"
              }
              type="button"
              onClick={() => onLike(post)}
              aria-label={post.likes ? "Quitar me gusta" : "Dar me gusta"}
            >
              <MessageCircleHeart />
            </button>
          )}

          <button
            className={`post__guardar ${estaGuardado ? "post__boton-guardado" : "post__boton"}`}
            type="button"
            onClick={() => onGuardado(post)}
            disabled={isLoadingGuardado != null}
            aria-label={estaGuardado ? "Quitar de guardados" : "Guardar"}
          >
            {isLoadingGuardado === post._id ? (
              <LoaderCircle className="post__guardado-loader" size={18} />
            ) : (
              estaGuardado ? "guardado" : "guardar"
            )}
          </button>

          <button
            className="post__boton post__boton--eliminar"
            type="button"
            aria-label="Eliminar publicación"
            title="Eliminar publicación"
            onClick={() => onDeletePost(post._id)}
          >
            {isLoadingBorrando === post._id ? (
              <LoaderCircle />
            ) : (
              <Trash2 size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="post__contenido">
        <p className="post__comentario">
          {textoMostrar}

          {textoLargo && (
            <button
              className="post__read-more"
              type="button"
              onClick={() => setMostrarCompleto(!mostrarCompleto)}
            >
              `{mostrarCompleto ? "Ver menos" : "Ver más"}`
            </button>
          )}
        </p>
      </div>
    </article>
  );
}

export default Post;
