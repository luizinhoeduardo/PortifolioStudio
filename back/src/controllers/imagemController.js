import { registroModel } from "../models/registroModel.js"
import { imagemModel } from "../models/imagemModel.js"
import { apagarDaPasta } from "../config/multer.js"
import { buscarRegistroCompleto } from "./registroController.js"

// adiciona uma imagem em um registro
export const createImagem = async (request, response) => {
    try {
        const { registroId } = request.body

        const imagem = request.file ? request.file.filename : null

        if (!imagem) {
            return response.status(400).json({ message: "Envie um arquivo de imagem (png, jpg, webp...)" })
        }

        const registro = await registroModel.findByPk(registroId)
        if (!registro) {
            apagarDaPasta(imagem)
            return response.status(404).json({ message: "Registro não encontrado" })
        }

        await imagemModel.create({ imagem, registroId })
        response.status(201).json(await buscarRegistroCompleto(registroId))
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao enviar imagem", error: error.message })
    }
}

// substitui uma imagem por outra
export const updateImagem = async (request, response) => {
    try {
        const { id } = request.params

        const novaImagem = request.file ? request.file.filename : null

        if (!novaImagem) {
            return response.status(400).json({ message: "Envie um arquivo de imagem (png, jpg, webp...)" })
        }

        const imagem = await imagemModel.findByPk(id)
        if (!imagem) {
            apagarDaPasta(novaImagem)
            return response.status(404).json({ message: "Imagem não encontrada" })
        }

        apagarDaPasta(imagem.imagem)
        await imagem.update({ imagem: novaImagem })
        response.status(200).json(await buscarRegistroCompleto(imagem.registroId))
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao substituir imagem", error: error.message })
    }
}

export const deleteImagem = async (request, response) => {
    try {
        const { id } = request.params

        const imagem = await imagemModel.findByPk(id)
        if (!imagem) {
            return response.status(404).json({ message: "Imagem não encontrada" })
        }

        apagarDaPasta(imagem.imagem)
        await imagem.destroy()
        response.status(200).json(await buscarRegistroCompleto(imagem.registroId))
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao excluir imagem", error: error.message })
    }
}
