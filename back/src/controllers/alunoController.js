import { alunoModel } from "../models/alunoModel.js"

export const getAluno = async (request, response) => {
    try {
        const aluno = await alunoModel.findOne({ order: [["id", "ASC"]] })
        response.status(200).json(aluno)
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao buscar aluno", error: error.message })
    }
}

// cadastra o aluno na primeira vez e edita nas próximas
export const saveAluno = async (request, response) => {
    try {
        const { nome, serie, turma, itinerario } = request.body

        if (!nome || !nome.trim()) {
            return response.status(400).json({ message: "Informe o nome do aluno" })
        }

        let aluno = await alunoModel.findOne({ order: [["id", "ASC"]] })
        if (aluno) {
            await aluno.update({ nome, serie, turma, itinerario })
        } else {
            aluno = await alunoModel.create({ nome, serie, turma, itinerario })
        }
        response.status(200).json(aluno)
    } catch (error) {
        console.log(error)
        response.status(500).json({ message: "Erro ao salvar aluno", error: error.message })
    }
}
