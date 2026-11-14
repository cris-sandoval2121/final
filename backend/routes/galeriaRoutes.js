import express from "express";
const Router = express.Router();
import { getGaleria , postGaleria, deleteGaleria} from "../controllers/getGaleria.js";
import checkToke from "../middleware/checkToken.js";


//galeria
Router.post("/galeria",checkToke, postGaleria);
Router.get("/galeria", checkToke, getGaleria);
Router.delete("/galeria/:id", checkToke, deleteGaleria );

export default Router;
