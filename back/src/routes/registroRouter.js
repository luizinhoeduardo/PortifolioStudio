import { Router } from "express";
import { getRegistros, createRegistro, updateRegistro, deleteRegistro } from "../controllers/registroController.js";

const router = Router()

router.get("/", getRegistros)
router.post("/", createRegistro)
router.put("/:id", updateRegistro)
router.delete("/:id", deleteRegistro)

export default router
