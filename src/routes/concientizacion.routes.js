import { Router } from "express";
import solicitudesConcientizacionController from "../controllers/solicitudesConcientizacionController.js";

const router = Router();

router.get("/", solicitudesConcientizacionController.getAll);
router.get("/:id", solicitudesConcientizacionController.getById);
router.post("/", solicitudesConcientizacionController.create);
router.put("/:id", solicitudesConcientizacionController.update);
router.delete("/:id", solicitudesConcientizacionController.delete);

export default router;
