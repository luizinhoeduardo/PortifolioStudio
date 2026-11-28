import { test, describe, before, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { criarMocks, importarControllers, criarResposta, silenciarLog, registroFalso } from "./helpers.js"

const m = criarMocks()
let c

before(async () => {
    silenciarLog()
    c = await importarControllers("imagemController")
})
beforeEach(() => m.limpar())

const registroComImagens = (id = 1) => ({ id, imagens: [{ id: 1, imagem: "imagem-1.png" }], arquivos: [] })

describe("createImagem", () => {
    test("sem arquivo de imagem responde 400", async () => {
        const res = criarResposta()
        await c.createImagem({ body: { registroId: 1 } }, res)
        assert.equal(res.statusCode, 400)
        assert.match(res.body.message, /Envie um arquivo de imagem/)
    })

    test("registro inexistente responde 404 e apaga a imagem que acabou de ser enviada", async () => {
        const res = criarResposta()
        await c.createImagem({ body: { registroId: 99 }, file: { filename: "imagem-9.png" } }, res)
        assert.equal(res.statusCode, 404)
        assert.equal(res.body.message, "Registro não encontrado")
        assert.deepEqual(m.apagarDaPasta.mock.calls[0].arguments, ["imagem-9.png"])
        assert.equal(m.imagemModel.create.mock.callCount(), 0)
    })

    test("salva a imagem e devolve o registro atualizado (201)", async () => {
        m.registroModel.findByPk.mock.mockImplementation(async (id) => registroComImagens(id))
        const res = criarResposta()
        await c.createImagem({ body: { registroId: 1 }, file: { filename: "imagem-2.png" } }, res)
        assert.equal(res.statusCode, 201)
        assert.deepEqual(m.imagemModel.create.mock.calls[0].arguments[0], { imagem: "imagem-2.png", registroId: 1 })
        assert.equal(res.body.id, 1)
    })

    test("erro no banco responde 500", async () => {
        m.registroModel.findByPk.mock.mockImplementation(async () => { throw new Error("falhou") })
        const res = criarResposta()
        await c.createImagem({ body: { registroId: 1 }, file: { filename: "x.png" } }, res)
        assert.equal(res.statusCode, 500)
        assert.equal(res.body.message, "Erro ao enviar imagem")
    })
})

describe("updateImagem", () => {
    test("sem arquivo responde 400", async () => {
        const res = criarResposta()
        await c.updateImagem({ params: { id: "1" } }, res)
        assert.equal(res.statusCode, 400)
    })

    test("imagem inexistente responde 404 e apaga o arquivo novo", async () => {
        const res = criarResposta()
        await c.updateImagem({ params: { id: "9" }, file: { filename: "imagem-novo.png" } }, res)
        assert.equal(res.statusCode, 404)
        assert.equal(res.body.message, "Imagem não encontrada")
        assert.deepEqual(m.apagarDaPasta.mock.calls[0].arguments, ["imagem-novo.png"])
    })

    test("troca o arquivo: apaga o antigo, grava o novo e devolve o registro", async () => {
        const imagem = registroFalso({ imagem: "imagem-velha.png", registroId: 1 })
        m.imagemModel.findByPk.mock.mockImplementation(async () => imagem)
        m.registroModel.findByPk.mock.mockImplementation(async (id) => registroComImagens(id))
        const res = criarResposta()
        await c.updateImagem({ params: { id: "1" }, file: { filename: "imagem-nova.png" } }, res)
        assert.equal(res.statusCode, 200)
        assert.deepEqual(m.apagarDaPasta.mock.calls[0].arguments, ["imagem-velha.png"])
        assert.deepEqual(imagem.update.mock.calls[0].arguments[0], { imagem: "imagem-nova.png" })
    })
})

describe("deleteImagem", () => {
    test("imagem inexistente responde 404", async () => {
        const res = criarResposta()
        await c.deleteImagem({ params: { id: "9" } }, res)
        assert.equal(res.statusCode, 404)
        assert.equal(res.body.message, "Imagem não encontrada")
    })

    test("apaga o arquivo e o registro da imagem, e devolve o registro atualizado", async () => {
        const imagem = registroFalso({ imagem: "imagem-1.png", registroId: 1 })
        m.imagemModel.findByPk.mock.mockImplementation(async () => imagem)
        m.registroModel.findByPk.mock.mockImplementation(async (id) => registroComImagens(id))
        const res = criarResposta()
        await c.deleteImagem({ params: { id: "1" } }, res)
        assert.equal(res.statusCode, 200)
        assert.deepEqual(m.apagarDaPasta.mock.calls[0].arguments, ["imagem-1.png"])
        assert.equal(imagem.destroy.mock.callCount(), 1)
        assert.equal(res.body.id, 1)
    })

    test("erro no banco responde 500", async () => {
        m.imagemModel.findByPk.mock.mockImplementation(async () => { throw new Error("falhou") })
        const res = criarResposta()
        await c.deleteImagem({ params: { id: "1" } }, res)
        assert.equal(res.statusCode, 500)
        assert.equal(res.body.message, "Erro ao excluir imagem")
    })
})
