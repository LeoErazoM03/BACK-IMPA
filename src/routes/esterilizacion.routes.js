import { Router } from "express";
import solicitudesEsterilizacionController from "../controllers/solicitudesEsterilizacionController.js";

const router = Router();

router.get("/", solicitudesEsterilizacionController.getAll);
router.get("/:id", solicitudesEsterilizacionController.getById);
router.post("/", solicitudesEsterilizacionController.create);
router.put("/:id", solicitudesEsterilizacionController.update);
router.delete("/:id", solicitudesEsterilizacionController.delete);

export default router;
