// Cliente que fala com a API (src/api/portifolioClient.js)
import { test, describe, afterEach } from "node:test"
import assert from "node:assert/strict"
import { mock } from "node:test"
import { db } from "../src/api/portifolioClient.js"
import { simularFetch, chamada } from "./helpers.js"

afterEach(() => mock.restoreAll())

describe("portifolioClient — aluno", () => {
  test("get chama GET /api/aluno com JSON", async () => {
    const f = simularFetch({ corpo: { id: 1, nome: "Luiz" } })
    const aluno = await db.aluno.get()
    const [url, opcoes] = chamada(f)
    assert.equal(url, "/api/aluno")
    assert.equal(opcoes.headers["Content-Type"], "application/json")
    assert.deepEqual(aluno, { id: 1, nome: "Luiz" })
  })

  test("save manda POST com o aluno no corpo", async () => {
    const f = simularFetch({ corpo: { id: 1 } })
    await db.aluno.save({ nome: "Luiz", serie: "3º" })
    const [url, opcoes] = chamada(f)
    assert.equal(url, "/api/aluno")
    assert.equal(opcoes.method, "POST")
    assert.deepEqual(JSON.parse(opcoes.body), { nome: "Luiz", serie: "3º" })
  })
})

describe("portifolioClient — registros", () => {
  test("filter monta a consulta com curso, seção e bimestre", async () => {
    const f = simularFetch({ corpo: [] })
    await db.registros.filter("sesi", "linguagens.quem", 2)
    assert.equal(chamada(f)[0], "/api/registros?curso=sesi&secao=linguagens.quem&bimestre=2")
  })

  test("filter protege caracteres especiais na URL", async () => {
    const f = simularFetch({ corpo: [] })
    await db.registros.filter("sesi", "a b&c", 0)
    assert.equal(chamada(f)[0], "/api/registros?curso=sesi&secao=a%20b%26c&bimestre=0")
  })

  test("create manda POST com o registro", async () => {
    const f = simularFetch({ corpo: { id: 5 } })
    await db.registros.create({ curso: "senai", secao: "x.y", bimestre: 0, campos: {} })
    const [url, opcoes] = chamada(f)
    assert.equal(url, "/api/registros")
    assert.equal(opcoes.method, "POST")
    assert.equal(JSON.parse(opcoes.body).curso, "senai")
  })

  test("update manda PUT só com os campos", async () => {
    const f = simularFetch({ corpo: { id: 5 } })
    await db.registros.update(5, { texto: "oi" })
    const [url, opcoes] = chamada(f)
    assert.equal(url, "/api/registros/5")
    assert.equal(opcoes.method, "PUT")
    assert.deepEqual(JSON.parse(opcoes.body), { campos: { texto: "oi" } })
  })

  test("delete manda DELETE", async () => {
    const f = simularFetch({ corpo: { message: "Registro apagado" } })
    await db.registros.delete(5)
    const [url, opcoes] = chamada(f)
    assert.equal(url, "/api/registros/5")
    assert.equal(opcoes.method, "DELETE")
  })
})

describe("portifolioClient — imagens e arquivos", () => {
  test("imagens.upload envia FormData (sem Content-Type JSON) com registroId e imagem", async () => {
    const f = simularFetch({ corpo: { id: 1 } })
    const arquivo = new Blob(["abc"], { type: "image/png" })
    await db.imagens.upload(7, arquivo)
    const [url, opcoes] = chamada(f)
    assert.equal(url, "/api/imagens")
    assert.equal(opcoes.method, "POST")
    assert.ok(opcoes.body instanceof FormData)
    assert.equal(opcoes.body.get("registroId"), "7")
    assert.ok(opcoes.body.get("imagem"))
    assert.deepEqual(opcoes.headers, {})
  })

  test("imagens.replace manda PUT com a nova imagem", async () => {
    const f = simularFetch({ corpo: { id: 1 } })
    await db.imagens.replace(3, new Blob(["x"], { type: "image/png" }))
    const [url, opcoes] = chamada(f)
    assert.equal(url, "/api/imagens/3")
    assert.equal(opcoes.method, "PUT")
    assert.ok(opcoes.body.get("imagem"))
  })

  test("imagens.delete manda DELETE", async () => {
    const f = simularFetch({ corpo: { id: 1 } })
    await db.imagens.delete(3)
    assert.deepEqual([chamada(f)[0], chamada(f)[1].method], ["/api/imagens/3", "DELETE"])
  })

  test("arquivos.upload envia o campo 'arquivo'", async () => {
    const f = simularFetch({ corpo: { id: 1 } })
    await db.arquivos.upload(9, new Blob(["v"], { type: "video/mp4" }))
    const [url, opcoes] = chamada(f)
    assert.equal(url, "/api/arquivos")
    assert.equal(opcoes.body.get("registroId"), "9")
    assert.ok(opcoes.body.get("arquivo"))
  })

  test("arquivos.addLink manda registroId, url e nome em JSON", async () => {
    const f = simularFetch({ corpo: { id: 1 } })
    await db.arquivos.addLink(9, "https://exemplo.com", "Meu site")
    const [url, opcoes] = chamada(f)
    assert.equal(url, "/api/arquivos/link")
    assert.deepEqual(JSON.parse(opcoes.body), { registroId: 9, url: "https://exemplo.com", nome: "Meu site" })
  })

  test("arquivos.delete manda DELETE", async () => {
    const f = simularFetch({ corpo: { id: 1 } })
    await db.arquivos.delete(4)
    assert.deepEqual([chamada(f)[0], chamada(f)[1].method], ["/api/arquivos/4", "DELETE"])
  })
})

describe("portifolioClient — respostas e erros", () => {
  test("corpo vazio vira null", async () => {
    simularFetch({ status: 200, texto: "" })
    assert.equal(await db.aluno.get(), null)
  })

  test("erro usa a mensagem que o back-end mandou", async () => {
    simularFetch({ status: 400, corpo: { message: "Informe o nome do aluno" } })
    await assert.rejects(db.aluno.save({}), { message: "Informe o nome do aluno" })
  })

  test("erro sem mensagem usa um texto padrão com o status", async () => {
    simularFetch({ status: 500, texto: "<html>falhou</html>" })
    await assert.rejects(db.aluno.get(), { message: "Erro 500 ao falar com o servidor" })
  })

  test("resposta que não é JSON mas está ok volta como texto", async () => {
    simularFetch({ status: 200, texto: "ok" })
    assert.equal(await db.aluno.get(), "ok")
  })
})
