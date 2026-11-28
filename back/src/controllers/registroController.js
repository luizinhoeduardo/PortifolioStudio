import { registroModel } from "../models/registroModel.js"
import { arquivoModel } from "../models/arquivoModel.js"
import { imagemModel } from "../models/imagemModel.js"
import { apagarDaPasta } from "../config/multer.js"

const CURSOS = ["sesi", "senai"]

const include = [
    { model: arquivoModel, as: "arquivos" },
    { model: imagemModel, as: "imagens" }
]
const order = [
    ["id", "ASC"],
    [{ model: arquivoModel, as: "arquivos" }, "id", "ASC"],
    [{ model: imagemModel, as: "imagens" }, "id", "ASC"]
]

// busca o registro já com as imagens e arquivos (os outros controllers também usam)
export const buscarRegistroCompleto = async (id) => {
    return await registroModel.findByPk(id, { include, order })
}

export const getRegistros = async (request, response) => {
    try {
        const { curso, secao, bimestre } = request.query

        if (!CURSOS.includes(curso)) {
            return response.status(400).json({ message: "Curso inválido" })
        }

        const registros = await registroModel.findAll({
            where: { curso, secao, bimestre: Number(bimestre) || 0 },
            include,
            order
        })
        response.status(200).json(registros)
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao buscar registros", error: error.message })
    }
}

export const createRegistro = async (request, response) => {
    try {
        const { curso, secao, bimestre, campos } = request.body

        if (!CURSOS.includes(curso)) {
            return response.status(400).json({ message: "Curso inválido" })
        }
        if (!secao) {
            return response.status(400).json({ message: "Informe a seção" })
        }

        const registro = await registroModel.create({
            curso,
            secao,
            bimestre: Number(bimestre) || 0,
            campos: campos || {}
        })
        response.status(201).json(await buscarRegistroCompleto(registro.id))
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao criar registro", error: error.message })
    }
}

export const updateRegistro = async (request, response) => {
    try {
        const { id } = request.params
        const { campos } = request.body

        const registro = await registroModel.findByPk(id)
        if (!registro) {
            return response.status(404).json({ message: "Registro não encontrado" })
        }

        await registro.update({ campos: campos || {} })
        response.status(200).json(await buscarRegistroCompleto(id))
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao editar registro", error: error.message })
    }
}

// apaga o registro e também as imagens e arquivos dele que estão na pasta public
export const deleteRegistro = async (request, response) => {
    try {
        const { id } = request.params

        const registro = await buscarRegistroCompleto(id)
        if (!registro) {
            return response.status(404).json({ message: "Registro não encontrado" })
        }

        registro.imagens.forEach((img) => apagarDaPasta(img.imagem))
        registro.arquivos.forEach((arq) => {
            if (arq.tipo !== "link") apagarDaPasta(arq.caminho)
        })

        await imagemModel.destroy({ where: { registroId: id } })
        await arquivoModel.destroy({ where: { registroId: id } })
        await registro.destroy()
        response.status(200).json({ message: "Registro apagado" })
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao apagar registro", error: error.message })
    }
}
