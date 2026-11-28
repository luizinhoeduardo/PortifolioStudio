import { Router } from "express";
import { createArquivo, createLink, deleteArquivo } from "../controllers/arquivoController.js";
import { upload } from "../config/multer.js";

const router = Router()

router.post("/", upload.single("arquivo"), createArquivo)
router.post("/link", createLink)
router.delete("/:id", deleteArquivo)

export default router
