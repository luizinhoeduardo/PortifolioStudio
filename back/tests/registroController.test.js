import { test, describe, before, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { criarMocks, importarControllers, criarResposta, silenciarLog, registroFalso } from "./helpers.js"

const m = criarMocks()
let c

before(async () => {
    silenciarLog()
    c = await importarControllers("registroController")
})
beforeEach(() => m.limpar())

describe("getRegistros", () => {
    test("recusa curso inválido (400)", async () => {
        const res = criarResposta()
        await c.getRegistros({ query: { curso: "outro", secao: "a.b" } }, res)
        assert.equal(res.statusCode, 400)
        assert.deepEqual(res.body, { message: "Curso inválido" })
        assert.equal(m.registroModel.findAll.mock.callCount(), 0)
    })

    test("busca por curso, seção e bimestre (convertido para número)", async () => {
        m.registroModel.findAll.mock.mockImplementation(async () => [{ id: 1 }])
        const res = criarResposta()
        await c.getRegistros({ query: { curso: "sesi", secao: "linguagens.quem", bimestre: "3" } }, res)
        assert.equal(res.statusCode, 200)
        assert.deepEqual(res.body, [{ id: 1 }])
        assert.deepEqual(m.registroModel.findAll.mock.calls[0].arguments[0].where, {
            curso: "sesi", secao: "linguagens.quem", bimestre: 3,
        })
    })

    test("bimestre ausente ou inválido vira 0 (seção anual)", async () => {
        for (const bimestre of [undefined, "abc", ""]) {
            m.registroModel.findAll.mock.resetCalls()
            await c.getRegistros({ query: { curso: "senai", secao: "x.y", bimestre } }, criarResposta())
            assert.equal(m.registroModel.findAll.mock.calls[0].arguments[0].where.bimestre, 0)
        }
    })

    test("inclui imagens e arquivos na busca", async () => {
        await c.getRegistros({ query: { curso: "sesi", secao: "a.b" } }, criarResposta())
        const { include } = m.registroModel.findAll.mock.calls[0].arguments[0]
        assert.deepEqual(include.map((i) => i.as), ["arquivos", "imagens"])
    })

    test("erro no banco responde 500", async () => {
        m.registroModel.findAll.mock.mockImplementation(async () => { throw new Error("falhou") })
        const res = criarResposta()
        await c.getRegistros({ query: { curso: "sesi", secao: "a.b" } }, res)
        assert.equal(res.statusCode, 500)
        assert.equal(res.body.message, "Erro ao buscar registros")
    })
})

describe("createRegistro", () => {
    test("recusa curso inválido (400)", async () => {
        const res = criarResposta()
        await c.createRegistro({ body: { curso: "x", secao: "a.b" } }, res)
        assert.equal(res.statusCode, 400)
        assert.equal(res.body.message, "Curso inválido")
    })

    test("recusa quando falta a seção (400)", async () => {
        const res = criarResposta()
        await c.createRegistro({ body: { curso: "sesi" } }, res)
        assert.equal(res.statusCode, 400)
        assert.equal(res.body.message, "Informe a seção")
        assert.equal(m.registroModel.create.mock.callCount(), 0)
    })

    test("cria o registro com bimestre numérico e devolve o registro completo (201)", async () => {
        m.registroModel.create.mock.mockImplementation(async () => ({ id: 10 }))
        m.registroModel.findByPk.mock.mockImplementation(async (id) => ({ id, imagens: [], arquivos: [] }))
        const res = criarResposta()
        await c.createRegistro({ body: { curso: "sesi", secao: "a.b", bimestre: "2", campos: { texto: "oi" } } }, res)
        assert.equal(res.statusCode, 201)
        assert.deepEqual(m.registroModel.create.mock.calls[0].arguments[0], {
            curso: "sesi", secao: "a.b", bimestre: 2, campos: { texto: "oi" },
        })
        assert.equal(m.registroModel.findByPk.mock.calls[0].arguments[0], 10)
        assert.equal(res.body.id, 10)
    })

    test("sem bimestre e sem campos usa 0 e {}", async () => {
        m.registroModel.create.mock.mockImplementation(async () => ({ id: 1 }))
        await c.createRegistro({ body: { curso: "senai", secao: "a.b" } }, criarResposta())
        const dados = m.registroModel.create.mock.calls[0].arguments[0]
        assert.equal(dados.bimestre, 0)
        assert.deepEqual(dados.campos, {})
    })

    test("erro no banco responde 500", async () => {
        m.registroModel.create.mock.mockImplementation(async () => { throw new Error("falhou") })
        const res = criarResposta()
        await c.createRegistro({ body: { curso: "sesi", secao: "a.b" } }, res)
        assert.equal(res.statusCode, 500)
        assert.equal(res.body.message, "Erro ao criar registro")
    })
})

describe("updateRegistro", () => {
    test("registro inexistente responde 404", async () => {
        const res = criarResposta()
        await c.updateRegistro({ params: { id: "9" }, body: { campos: {} } }, res)
        assert.equal(res.statusCode, 404)
        assert.equal(res.body.message, "Registro não encontrado")
    })

    test("atualiza os campos e devolve o registro completo", async () => {
        const registro = registroFalso()
        m.registroModel.findByPk.mock.mockImplementation(async () => registro)
        const res = criarResposta()
        await c.updateRegistro({ params: { id: "1" }, body: { campos: { texto: "novo" } } }, res)
        assert.equal(res.statusCode, 200)
        assert.deepEqual(registro.update.mock.calls[0].arguments[0], { campos: { texto: "novo" } })
    })

    test("sem campos grava {}", async () => {
        const registro = registroFalso()
        m.registroModel.findByPk.mock.mockImplementation(async () => registro)
        await c.updateRegistro({ params: { id: "1" }, body: {} }, criarResposta())
        assert.deepEqual(registro.update.mock.calls[0].arguments[0], { campos: {} })
    })
})

describe("deleteRegistro", () => {
    test("registro inexistente responde 404 e não apaga nada", async () => {
        const res = criarResposta()
        await c.deleteRegistro({ params: { id: "9" } }, res)
        assert.equal(res.statusCode, 404)
        assert.equal(m.apagarDaPasta.mock.callCount(), 0)
    })

    test("apaga imagens e arquivos da pasta (menos links) e depois o registro", async () => {
        const registro = registroFalso({
            imagens: [{ imagem: "imagem-1.png" }, { imagem: "imagem-2.png" }],
            arquivos: [
                { tipo: "video", caminho: "arquivo-1.mp4" },
                { tipo: "link", caminho: "https://exemplo.com" },
                { tipo: "documento", caminho: "arquivo-2.pdf" },
            ],
        })
        m.registroModel.findByPk.mock.mockImplementation(async () => registro)
        const res = criarResposta()
        await c.deleteRegistro({ params: { id: "1" } }, res)

        const apagados = m.apagarDaPasta.mock.calls.map((x) => x.arguments[0])
        assert.deepEqual(apagados, ["imagem-1.png", "imagem-2.png", "arquivo-1.mp4", "arquivo-2.pdf"])
        assert.deepEqual(m.imagemModel.destroy.mock.calls[0].arguments[0], { where: { registroId: "1" } })
        assert.deepEqual(m.arquivoModel.destroy.mock.calls[0].arguments[0], { where: { registroId: "1" } })
        assert.equal(registro.destroy.mock.callCount(), 1)
        assert.equal(res.statusCode, 200)
        assert.deepEqual(res.body, { message: "Registro apagado" })
    })

    test("erro no banco responde 500", async () => {
        m.registroModel.findByPk.mock.mockImplementation(async () => { throw new Error("falhou") })
        const res = criarResposta()
        await c.deleteRegistro({ params: { id: "1" } }, res)
        assert.equal(res.statusCode, 500)
        assert.equal(res.body.message, "Erro ao apagar registro")
    })
})
