import { Router } from "express";
import usuariosRoutes from "./usuarios.routes.js";

const router = Router();

// Aquí registras todas las rutas principales
router.use("/usuarios", usuariosRoutes);

export default router;
