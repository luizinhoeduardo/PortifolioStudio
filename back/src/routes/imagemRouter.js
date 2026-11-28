import { Router } from "express";
import { createImagem, updateImagem, deleteImagem } from "../controllers/imagemController.js";
import { uploadImagem } from "../config/multer.js";

const router = Router()

router.post("/", uploadImagem.single("imagem"), createImagem)
router.put("/:id", uploadImagem.single("imagem"), updateImagem)
router.delete("/:id", deleteImagem)

export default router
