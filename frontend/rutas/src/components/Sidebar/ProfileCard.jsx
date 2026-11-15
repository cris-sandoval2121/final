

function ProfileCard({
 perfil
}) {
  return (
    <section className="profile-card">
      <div className="profile-card__banner-container">
        <img
          className="profile-card__banner"
          src={perfil?.banner}
          alt="Banner del perfil"
        />

        <button
          className="profile-card__edit-button"
          type="button"
          // onClick={}
          aria-label="Editar perfil"
        >
          ✎
        </button>
      </div>

      <div className="profile-card__content">
        <img
          className="profile-card__avatar"
          src={perfil?.avatar}
          alt={`Foto de perfil de ${name}`}
        />

        <div className="profile-card__info">
          <h2 className="profile-card__name">{perfil?.nombre}</h2>

          <p className="profile-card__description">
            {perfil?.description}
          </p>
        </div>

        <button
          className="profile-card__view-button"
          type="button"
          // onClick={onViewProfile}
          aria-label="Ver perfil completo"
        >
          →
        </button>
      </div>
    </section>
  );
}

export default ProfileCard;
