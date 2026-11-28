import { test, describe, before, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { criarMocks, importarControllers, criarResposta, silenciarLog, registroFalso } from "./helpers.js"

const m = criarMocks()
let c

before(async () => {
    silenciarLog()
    c = await importarControllers("alunoController")
})
beforeEach(() => m.limpar())

describe("getAluno", () => {
    test("devolve o primeiro aluno cadastrado", async () => {
        m.alunoModel.findOne.mock.mockImplementation(async () => ({ id: 1, nome: "Luiz" }))
        const res = criarResposta()
        await c.getAluno({}, res)
        assert.equal(res.statusCode, 200)
        assert.deepEqual(res.body, { id: 1, nome: "Luiz" })
        assert.deepEqual(m.alunoModel.findOne.mock.calls[0].arguments[0], { order: [["id", "ASC"]] })
    })

    test("sem aluno cadastrado responde 200 com null", async () => {
        m.alunoModel.findOne.mock.mockImplementation(async () => null)
        const res = criarResposta()
        await c.getAluno({}, res)
        assert.equal(res.statusCode, 200)
        assert.equal(res.body, null)
    })

    test("erro no banco responde 500", async () => {
        m.alunoModel.findOne.mock.mockImplementation(async () => { throw new Error("banco caiu") })
        const res = criarResposta()
        await c.getAluno({}, res)
        assert.equal(res.statusCode, 500)
        assert.deepEqual(res.body, { message: "Erro ao buscar aluno", error: "banco caiu" })
    })
})

describe("saveAluno", () => {
    test("recusa nome ausente ou só com espaços (400)", async () => {
        for (const nome of [undefined, "", "   "]) {
            const res = criarResposta()
            await c.saveAluno({ body: { nome } }, res)
            assert.equal(res.statusCode, 400)
            assert.deepEqual(res.body, { message: "Informe o nome do aluno" })
        }
        assert.equal(m.alunoModel.create.mock.callCount(), 0)
    })

    test("cadastra o aluno na primeira vez", async () => {
        const dados = { nome: "Luiz", serie: "3º Ano", turma: "D", itinerario: "Informática" }
        m.alunoModel.findOne.mock.mockImplementation(async () => null)
        m.alunoModel.create.mock.mockImplementation(async (d) => ({ id: 1, ...d }))
        const res = criarResposta()
        await c.saveAluno({ body: dados }, res)
        assert.equal(res.statusCode, 200)
        assert.deepEqual(m.alunoModel.create.mock.calls[0].arguments[0], dados)
        assert.equal(res.body.id, 1)
    })

    test("edita o aluno que já existe, sem criar outro", async () => {
        const existente = registroFalso({ id: 1, nome: "Antigo" })
        m.alunoModel.findOne.mock.mockImplementation(async () => existente)
        const res = criarResposta()
        await c.saveAluno({ body: { nome: "Novo", serie: "3º", turma: "D", itinerario: "TI" } }, res)
        assert.equal(res.statusCode, 200)
        assert.equal(existente.update.mock.callCount(), 1)
        assert.deepEqual(existente.update.mock.calls[0].arguments[0], { nome: "Novo", serie: "3º", turma: "D", itinerario: "TI" })
        assert.equal(m.alunoModel.create.mock.callCount(), 0)
    })

    test("erro no banco responde 500", async () => {
        m.alunoModel.findOne.mock.mockImplementation(async () => { throw new Error("falhou") })
        const res = criarResposta()
        await c.saveAluno({ body: { nome: "Luiz" } }, res)
        assert.equal(res.statusCode, 500)
        assert.equal(res.body.message, "Erro ao salvar aluno")
    })
})
