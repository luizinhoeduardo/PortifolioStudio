// Camada que as telas usam (src/lib/portifolioApi.js): confere se cada função chega na rota certa
import { test, afterEach } from "node:test"
import assert from "node:assert/strict"
import { mock } from "node:test"
import * as api from "../src/lib/portifolioApi.js"
import { simularFetch, chamada } from "./helpers.js"

afterEach(() => mock.restoreAll())

const rotaEMetodo = (f) => [chamada(f)[0], chamada(f)[1].method || "GET"]

test("urlArquivo aponta para a pasta public do back-end", () => {
  assert.equal(api.urlArquivo("imagem-1.png"), "/public/imagem-1.png")
})

test("aluno: getAluno e salvarAluno", async () => {
  let f = simularFetch({ corpo: {} })
  await api.getAluno()
  assert.deepEqual(rotaEMetodo(f), ["/api/aluno", "GET"])
  mock.restoreAll()
  f = simularFetch({ corpo: {} })
  await api.salvarAluno({ nome: "Ana" })
  assert.deepEqual(rotaEMetodo(f), ["/api/aluno", "POST"])
})

test("registros: listar, criar, editar e apagar", async () => {
  const casos = [
    [() => api.listRegistros("sesi", "a.b", 1), "/api/registros?curso=sesi&secao=a.b&bimestre=1", "GET"],
    [() => api.criarRegistro({ curso: "sesi", secao: "a.b" }), "/api/registros", "POST"],
    [() => api.editarRegistro(2, {}), "/api/registros/2", "PUT"],
    [() => api.apagarRegistro(2), "/api/registros/2", "DELETE"],
  ]
  for (const [executar, rota, metodo] of casos) {
    const f = simularFetch({ corpo: {} })
    await executar()
    assert.deepEqual(rotaEMetodo(f), [rota, metodo])
    mock.restoreAll()
  }
})

test("imagens, arquivos e links chegam nas rotas certas", async () => {
  const blob = new Blob(["x"])
  const casos = [
    [() => api.enviarImagem(1, blob), "/api/imagens", "POST"],
    [() => api.substituirImagem(1, blob), "/api/imagens/1", "PUT"],
    [() => api.apagarImagem(1), "/api/imagens/1", "DELETE"],
    [() => api.enviarArquivo(1, blob), "/api/arquivos", "POST"],
    [() => api.enviarLink(1, "https://x.com", "x"), "/api/arquivos/link", "POST"],
    [() => api.apagarArquivo(1), "/api/arquivos/1", "DELETE"],
  ]
  for (const [executar, rota, metodo] of casos) {
    const f = simularFetch({ corpo: {} })
    await executar()
    assert.deepEqual(rotaEMetodo(f), [rota, metodo])
    mock.restoreAll()
  }
})
