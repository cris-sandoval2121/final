import express from "express";
import { postGuardado, getGuardados, deleteGuardado } from "../controllers/guardados.js";
import checkToke from "../middleware/checkToken.js";
const Router = express.Router();

Router.post("/guardados", checkToke, postGuardado);
Router.get("/guardados",checkToke , getGuardados);
Router.delete("/guardados/:id", checkToke, deleteGuardado);

export default Router;
