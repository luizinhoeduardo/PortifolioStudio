import { Router } from "express";
import { getAluno, saveAluno } from "../controllers/alunoController.js";

const router = Router()

router.get("/", getAluno)
router.post("/", saveAluno)

export default router
