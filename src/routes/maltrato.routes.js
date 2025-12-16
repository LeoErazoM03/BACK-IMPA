import { Router } from "express";
import reportesMaltratoController from "../controllers/reportesMaltratoController.js";

const router = Router();

router.get("/", reportesMaltratoController.getAll);
router.get("/:id", reportesMaltratoController.getById);
router.post("/", reportesMaltratoController.create);
router.put("/:id", reportesMaltratoController.update);
router.delete("/:id", reportesMaltratoController.delete);

export default router;
