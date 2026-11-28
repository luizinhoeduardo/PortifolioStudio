import express from "express"
import cors from "cors"
import { publicFolder } from "./config/multer.js"

//ROTAS
import alunoRouter from "./routes/alunoRouter.js"
import registroRouter from "./routes/registroRouter.js"
import imagemRouter from "./routes/imagemRouter.js"
import arquivoRouter from "./routes/arquivoRouter.js"

const app = express()

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
}))

//1º Para imagem, permitir que a API receba arquivos
app.use(express.urlencoded({ extended: true }))

app.use(express.json())

// deixa as imagens e arquivos enviados acessíveis: http://localhost:3333/public/imagem-123.png
app.use("/public", express.static(publicFolder))

app.use("/api/aluno", alunoRouter)
app.use("/api/registros", registroRouter)
app.use("/api/imagens", imagemRouter)
app.use("/api/arquivos", arquivoRouter)

app.use((request, response) => {
    response.status(404).json({ message: "Rota não encontrada" })
})

// erros do upload (ex.: arquivo grande demais)
app.use((error, request, response, next) => {
    response.status(400).json({ message: error.message })
})

export default app
