import multer from "multer";
import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// pasta onde ficam as imagens e arquivos enviados (back/public)
export const publicFolder = path.resolve(__dirname, "../../public")
fs.mkdirSync(publicFolder, { recursive: true })

const storage = multer.diskStorage({
    destination: (request, file, cb) => {
        cb(null, publicFolder)
    },
    filename: (request, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.random(Math.random() * 987456321)
        const extensao = path.extname(file.originalname)
        cb(null, `${file.fieldname}-${uniqueSuffix}${extensao}`)
    }
})

// middleware para vídeos, documentos (até 100 MB)
export const upload = multer({ storage, limits: { fileSize: 100 * 1024 * 1024 } })

// middleware só para imagens (até 10 MB) - ignora arquivos que não são imagem
export const uploadImagem = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (request, file, cb) => {
        cb(null, file.mimetype.startsWith("image/"))
    }
})

// apaga um arquivo da pasta public
export const apagarDaPasta = (nomeArquivo) => {
    fs.rmSync(path.join(publicFolder, path.basename(nomeArquivo)), { force: true })
}
