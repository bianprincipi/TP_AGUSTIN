import express from "express";
import cors from "cors";
import morgan from "morgan";

import { router as authRoutes } from "./routes/auth.routes.js";
import { router as productosRoutes } from "./routes/productos.routes.js";
import { router as usuariosRoutes } from "./routes/usuarios.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/auth", authRoutes);
app.use("/productos", productosRoutes);
app.use("/usuarios", usuariosRoutes);

app.get("/", (_req, res) => res.json({ ok: true, message: "API funcionando 🚀" }));

export default app;
