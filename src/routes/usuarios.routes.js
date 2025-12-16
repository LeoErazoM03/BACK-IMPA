import { Router } from "express";
import usuariosController from "../controllers/usuariosController.js";

const router = Router();

router.get("/", usuariosController.getAll);
router.get("/:id", usuariosController.getById);
router.post("/", usuariosController.create);
router.put("/:id", usuariosController.update);
router.delete("/:id", usuariosController.delete);

export default router;
