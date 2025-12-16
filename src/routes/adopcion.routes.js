import { Router } from "express";
import AdopcionController from "../controllers/AdopcionController.js";

const router = Router();

router.get("/", AdopcionController.getAll);
router.get("/:id", AdopcionController.getById);
router.post("/", AdopcionController.create);
router.put("/:id", AdopcionController.update);
router.delete("/:id", AdopcionController.delete);

export default router;
