import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import sequelize from "./src/config/db.js";
import "./src/models/index.js";

// Importar rutas
import adopcionRoutes from "./src/routes/adopcion.routes.js";
import animalesRoutes from "./src/routes/animales.routes.js";
import historialRoutes from "./src/routes/historial.routes.js";
import personasRoutes from "./src/routes/personas.routes.js";
import maltratoRoutes from "./src/routes/maltrato.routes.js";
import esterilizacionRoutes from "./src/routes/esterilizacion.routes.js";
import concientizacionRoutes from "./src/routes/concientizacion.routes.js";
import usuariosRoutes from "./src/routes/usuarios.routes.js";

// Manejo de errores (si lo tienes)
import errorHandler from "./src/middlewares/errorHandler.js";

dotenv.config();

const app = express();

// Seguridad
app.use(cors());
app.use(helmet());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 200, // Máximo de requests por IP
  })
);

app.use(express.json());

// Registrar rutas
app.use("/api/adopciones", adopcionRoutes);
app.use("/api/animales", animalesRoutes);
app.use("/api/historial", historialRoutes);
app.use("/api/personas", personasRoutes);
app.use("/api/maltrato", maltratoRoutes);
app.use("/api/esterilizacion", esterilizacionRoutes);
app.use("/api/concientizacion", concientizacionRoutes);
app.use("/api/usuarios", usuariosRoutes);

// Middleware global de errores
app.use(errorHandler);

// Sincronizar BD
sequelize
  .sync({ alter: true })
  .then(() => console.log("🟢 Tablas sincronizadas"))
  .catch((err) => console.error("❌ Error al sincronizar tablas:", err));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
