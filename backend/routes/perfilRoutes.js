import express from "express";
import { postPerfil, putPerfil, getPerfil } from "../controllers/perfil.js";
import checkToke from "../middleware/checkToken.js";
const Router = express.Router();

Router.post("/perfil",checkToke, postPerfil);
Router.put("/perfil/:id", checkToke,  putPerfil);
Router.get("/perfil", checkToke, getPerfil);

export default Router;