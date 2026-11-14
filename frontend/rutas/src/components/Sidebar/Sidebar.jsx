import AboutMe from "./AboutMe";
import FeaturedPhotos from "./FeaturedPhotos";
import Statistics from "./Statistics";
import ProfileCard from "./ProfileCard";
import "./Sidebar.css";

function Sidebar({  publicacionesCuenta , perfil , handlePopup }, ) {
  return (
    <aside className="sidebar" aria-label="Información del perfil">
      <AboutMe perfil={perfil} handlePopup={handlePopup} />
      <Statistics publicacionesCuenta={publicacionesCuenta} />
      <FeaturedPhotos />
      <ProfileCard perfil={perfil}/>
    </aside>
  );
}

export default Sidebar;
