import { Router } from "express";
import animalController from "../controllers/animalController.js";

const router = Router();

router.get("/", animalController.getAll);
router.get("/:id", animalController.getById);
router.post("/", animalController.create);
router.put("/:id", animalController.update);
router.delete("/:id", animalController.delete);

export default router;
