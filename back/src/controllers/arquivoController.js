import { registroModel } from "../models/registroModel.js"
import { arquivoModel } from "../models/arquivoModel.js"
import { apagarDaPasta } from "../config/multer.js"
import { buscarRegistroCompleto } from "./registroController.js"

const tipoDoArquivo = (mimetype) => {
    if (mimetype.startsWith("video/")) return "video"
    return "documento"
}

// envia um vídeo ou documento
export const createArquivo = async (request, response) => {
    try {
        const { registroId } = request.body

        if (!request.file) {
            return response.status(400).json({ message: "Nenhum arquivo enviado" })
        }

        const registro = await registroModel.findByPk(registroId)
        if (!registro) {
            apagarDaPasta(request.file.filename)
            return response.status(404).json({ message: "Registro não encontrado" })
        }

        await arquivoModel.create({
            registroId,
            tipo: tipoDoArquivo(request.file.mimetype),
            nome: Buffer.from(request.file.originalname, "latin1").toString("utf8"),
            caminho: request.file.filename
        })
        response.status(201).json(await buscarRegistroCompleto(registroId))
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao enviar arquivo", error: error.message })
    }
}

export const createLink = async (request, response) => {
    try {
        const { registroId, url, nome } = request.body

        if (!url || !/^https?:\/\//i.test(url)) {
            return response.status(400).json({ message: "O link precisa começar com http:// ou https://" })
        }

        const registro = await registroModel.findByPk(registroId)
        if (!registro) {
            return response.status(404).json({ message: "Registro não encontrado" })
        }

        await arquivoModel.create({ registroId, tipo: "link", nome: nome || url, caminho: url })
        response.status(201).json(await buscarRegistroCompleto(registroId))
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao adicionar link", error: error.message })
    }
}

export const deleteArquivo = async (request, response) => {
    try {
        const { id } = request.params

        const arquivo = await arquivoModel.findByPk(id)
        if (!arquivo) {
            return response.status(404).json({ message: "Arquivo não encontrado" })
        }

        if (arquivo.tipo !== "link") apagarDaPasta(arquivo.caminho)
        await arquivo.destroy()
        response.status(200).json(await buscarRegistroCompleto(arquivo.registroId))
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao apagar arquivo", error: error.message })
    }
}
