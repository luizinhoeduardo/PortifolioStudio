import { test, describe, before, beforeEach } from "node:test"
import assert from "node:assert/strict"
import { criarMocks, importarControllers, criarResposta, silenciarLog, registroFalso } from "./helpers.js"

const m = criarMocks()
let c

before(async () => {
    silenciarLog()
    c = await importarControllers("arquivoController")
})
beforeEach(() => m.limpar())

const registroCompleto = async (id) => ({ id, imagens: [], arquivos: [] })

describe("createArquivo", () => {
    test("sem arquivo responde 400", async () => {
        const res = criarResposta()
        await c.createArquivo({ body: { registroId: 1 } }, res)
        assert.equal(res.statusCode, 400)
        assert.equal(res.body.message, "Nenhum arquivo enviado")
    })

    test("registro inexistente responde 404 e apaga o arquivo enviado", async () => {
        const res = criarResposta()
        const file = { filename: "arquivo-1.pdf", mimetype: "application/pdf", originalname: "a.pdf" }
        await c.createArquivo({ body: { registroId: 99 }, file }, res)
        assert.equal(res.statusCode, 404)
        assert.deepEqual(m.apagarDaPasta.mock.calls[0].arguments, ["arquivo-1.pdf"])
        assert.equal(m.arquivoModel.create.mock.callCount(), 0)
    })

    test("vídeo é salvo com tipo 'video' (201)", async () => {
        m.registroModel.findByPk.mock.mockImplementation(registroCompleto)
        const res = criarResposta()
        const file = { filename: "arquivo-2.mp4", mimetype: "video/mp4", originalname: "aula.mp4" }
        await c.createArquivo({ body: { registroId: 1 }, file }, res)
        assert.equal(res.statusCode, 201)
        assert.deepEqual(m.arquivoModel.create.mock.calls[0].arguments[0], {
            registroId: 1, tipo: "video", nome: "aula.mp4", caminho: "arquivo-2.mp4",
        })
    })

    test("qualquer outro formato é salvo com tipo 'documento'", async () => {
        m.registroModel.findByPk.mock.mockImplementation(registroCompleto)
        const file = { filename: "arquivo-3.zip", mimetype: "application/zip", originalname: "codigo.zip" }
        await c.createArquivo({ body: { registroId: 1 }, file }, criarResposta())
        assert.equal(m.arquivoModel.create.mock.calls[0].arguments[0].tipo, "documento")
    })

    test("corrige acentos no nome do arquivo (latin1 → utf8)", async () => {
        m.registroModel.findByPk.mock.mockImplementation(registroCompleto)
        const nomeQueChegaDoMulter = Buffer.from("relatório.pdf", "utf8").toString("latin1")
        const file = { filename: "arquivo-4.pdf", mimetype: "application/pdf", originalname: nomeQueChegaDoMulter }
        await c.createArquivo({ body: { registroId: 1 }, file }, criarResposta())
        assert.equal(m.arquivoModel.create.mock.calls[0].arguments[0].nome, "relatório.pdf")
    })

    test("erro no banco responde 500", async () => {
        m.registroModel.findByPk.mock.mockImplementation(async () => { throw new Error("falhou") })
        const res = criarResposta()
        const file = { filename: "x", mimetype: "application/pdf", originalname: "x.pdf" }
        await c.createArquivo({ body: { registroId: 1 }, file }, res)
        assert.equal(res.statusCode, 500)
        assert.equal(res.body.message, "Erro ao enviar arquivo")
    })
})

describe("createLink", () => {
    test("recusa link vazio ou sem http/https (400)", async () => {
        for (const url of [undefined, "", "exemplo.com", "ftp://exemplo.com", "javascript:alert(1)"]) {
            const res = criarResposta()
            await c.createLink({ body: { registroId: 1, url } }, res)
            assert.equal(res.statusCode, 400, `deveria recusar: ${url}`)
            assert.match(res.body.message, /http:\/\/ ou https:\/\//)
        }
        assert.equal(m.arquivoModel.create.mock.callCount(), 0)
    })

    test("registro inexistente responde 404", async () => {
        const res = criarResposta()
        await c.createLink({ body: { registroId: 9, url: "https://exemplo.com" } }, res)
        assert.equal(res.statusCode, 404)
    })

    test("salva o link com o nome informado (201)", async () => {
        m.registroModel.findByPk.mock.mockImplementation(registroCompleto)
        const res = criarResposta()
        await c.createLink({ body: { registroId: 1, url: "https://exemplo.com", nome: "Meu site" } }, res)
        assert.equal(res.statusCode, 201)
        assert.deepEqual(m.arquivoModel.create.mock.calls[0].arguments[0], {
            registroId: 1, tipo: "link", nome: "Meu site", caminho: "https://exemplo.com",
        })
    })

    test("aceita http maiúsculo e usa a própria URL como nome quando não há nome", async () => {
        m.registroModel.findByPk.mock.mockImplementation(registroCompleto)
        await c.createLink({ body: { registroId: 1, url: "HTTP://exemplo.com" } }, criarResposta())
        assert.equal(m.arquivoModel.create.mock.calls[0].arguments[0].nome, "HTTP://exemplo.com")
    })
})

describe("deleteArquivo", () => {
    test("arquivo inexistente responde 404", async () => {
        const res = criarResposta()
        await c.deleteArquivo({ params: { id: "9" } }, res)
        assert.equal(res.statusCode, 404)
        assert.equal(res.body.message, "Arquivo não encontrado")
    })

    test("apaga o arquivo da pasta e o registro dele", async () => {
        const arquivo = registroFalso({ tipo: "video", caminho: "arquivo-1.mp4", registroId: 1 })
        m.arquivoModel.findByPk.mock.mockImplementation(async () => arquivo)
        m.registroModel.findByPk.mock.mockImplementation(registroCompleto)
        const res = criarResposta()
        await c.deleteArquivo({ params: { id: "1" } }, res)
        assert.equal(res.statusCode, 200)
        assert.deepEqual(m.apagarDaPasta.mock.calls[0].arguments, ["arquivo-1.mp4"])
        assert.equal(arquivo.destroy.mock.callCount(), 1)
    })

    test("link não mexe na pasta public", async () => {
        const link = registroFalso({ tipo: "link", caminho: "https://exemplo.com", registroId: 1 })
        m.arquivoModel.findByPk.mock.mockImplementation(async () => link)
        m.registroModel.findByPk.mock.mockImplementation(registroCompleto)
        await c.deleteArquivo({ params: { id: "1" } }, criarResposta())
        assert.equal(m.apagarDaPasta.mock.callCount(), 0)
        assert.equal(link.destroy.mock.callCount(), 1)
    })

    test("erro no banco responde 500", async () => {
        m.arquivoModel.findByPk.mock.mockImplementation(async () => { throw new Error("falhou") })
        const res = criarResposta()
        await c.deleteArquivo({ params: { id: "1" } }, res)
        assert.equal(res.statusCode, 500)
        assert.equal(res.body.message, "Erro ao apagar arquivo")
    })
})
