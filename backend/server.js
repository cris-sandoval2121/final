import express from "express";
import perfilRoutes from "./routes/perfilRoutes.js";
import galeriaRoutes from "./routes/galeriaRoutes.js";
import publicacionesRoutes from "./routes/publicacionesRoutes.js";
import guardadosRoutes from "./routes/guardadosRoutes.js";
import authRoutes from "./routes/authRoutes.js";

import connectDB from "./db.js";
import cors from "cors";
import dotenv from "dotenv";

const app = express();
dotenv.config();
const PORT = 3110;
// const PORT = process.env.PORT || 3110;
app.use(cors());

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET no está configurado");
}
await connectDB();
app.use(express.json());

app.use("/", authRoutes);
app.use("/", perfilRoutes);
app.use("/", galeriaRoutes);
app.use("/", publicacionesRoutes);
app.use("/", guardadosRoutes);

app.listen(PORT, "0.0.0.0", () => {
    console.log(`escuchando desde el puerto http://localhost:${PORT}`);
});
