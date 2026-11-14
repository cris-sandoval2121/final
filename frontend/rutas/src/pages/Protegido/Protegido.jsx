import { Navigate } from "react-router-dom";

function Protegido({children}) {

    const token = localStorage.getItem("dommy");

    if(!token){
        return <Navigate to="/login" replace />;
    }
    return children;
}

export default Protegido;