import { Router } from "express";
import HistorialMedicoController from "../controllers/HistorialMedicoController.js";

const router = Router();

router.get("/", HistorialMedicoController.getAll);
router.get("/:id", HistorialMedicoController.getById);
router.post("/", HistorialMedicoController.create);
router.put("/:id", HistorialMedicoController.update);
router.delete("/:id", HistorialMedicoController.delete);

export default router;
