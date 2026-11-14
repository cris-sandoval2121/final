import express from "express";
import {
    postPublicaciones,
    getPublicaciones,
    deletePublicacion,
    putPublicacion,
} from "../controllers/publicaciones.js";
import checkToke from "../middleware/checkToken.js";
const Router = express.Router();

Router.post("/publicaciones",checkToke, postPublicaciones);
Router.get("/publicaciones", checkToke, getPublicaciones);
Router.delete("/publicaciones/:id", checkToke, deletePublicacion);
Router.put("/publicaciones/:id",checkToke, putPublicacion);

export default Router;
