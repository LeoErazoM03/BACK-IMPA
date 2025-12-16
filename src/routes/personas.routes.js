import { Router } from "express";
import personaController from "../controllers/personaController.js";

const router = Router();

router.get("/", personaController.getAll);
router.get("/:id", personaController.getById);
router.post("/", personaController.create);
router.put("/:id", personaController.update);
router.delete("/:id", personaController.delete);

export default router;
