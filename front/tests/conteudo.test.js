// Confere se o arquivo src/conteudo.js (o único que você edita) continua com a estrutura
// que o site espera. Se você apagar uma vírgula ou mudar um "tipo", estes testes avisam.
import { test, describe } from "node:test"
import assert from "node:assert/strict"
import { site, bimestres, cursos } from "../src/conteudo.js"

const TIPOS = ["Anual", "Bimestral", "Registros"]
const todasSecoes = cursos.flatMap((c) => c.areas.flatMap((a) => a.secoes.map((s) => ({ curso: c, area: a, secao: s }))))

const repetidos = (lista) => lista.filter((item, i) => lista.indexOf(item) !== i)

describe("conteudo.js — textos gerais", () => {
  test("tem título e rodapé", () => {
    assert.equal(typeof site.titulo, "string")
    assert.ok(site.titulo.trim().length > 0)
    assert.equal(typeof site.rodape, "string")
    assert.equal(typeof site.boasVindas, "string")
  })

  test("tem os 4 bimestres", () => {
    assert.equal(bimestres.length, 4)
    bimestres.forEach((nome) => assert.equal(typeof nome, "string"))
  })
})

describe("conteudo.js — cursos", () => {
  test("existem SESI e SENAI, nessa ordem", () => {
    assert.deepEqual(cursos.map((c) => c.id), ["sesi", "senai"])
    assert.deepEqual(cursos.map((c) => c.nome), ["SESI", "SENAI"])
  })

  test("o SESI tem as 4 áreas do conhecimento", () => {
    const sesi = cursos.find((c) => c.id === "sesi")
    assert.equal(sesi.tituloAreas, "Áreas do conhecimento")
    assert.deepEqual(sesi.areas.map((a) => a.nome), [
      "Linguagens e suas Tecnologias",
      "Ciências da Natureza e suas Tecnologias",
      "Ciências Humanas e Sociais Aplicadas",
      "Matemática e suas Tecnologias",
    ])
  })

  test("o SENAI tem as 7 matérias", () => {
    const senai = cursos.find((c) => c.id === "senai")
    assert.equal(senai.tituloAreas, "Matérias")
    assert.deepEqual(senai.areas.map((a) => a.nome), [
      "Teste de Front-end",
      "Interação com APIs",
      "Projeto de Front-end",
      "Projeto de Back-end",
      "Desenvolvimento de APIs",
      "Codificação de Back-end",
      "Banco de Dados",
    ])
  })

  test("todo curso tem descrição (pode estar vazia)", () => {
    cursos.forEach((c) => assert.equal(typeof c.descricao, "string"))
  })
})

describe("conteudo.js — ids (viram parte do endereço e do banco)", () => {
  test("ids de curso não se repetem", () => {
    assert.deepEqual(repetidos(cursos.map((c) => c.id)), [])
  })

  test("ids de áreas não se repetem dentro de cada curso", () => {
    cursos.forEach((c) => assert.deepEqual(repetidos(c.areas.map((a) => a.id)), [], c.id))
  })

  test("ids de seções não se repetem dentro de cada área", () => {
    todasSecoes.forEach(({ area }) => {
      assert.deepEqual(repetidos(area.secoes.map((s) => s.id)), [], area.id)
    })
  })

  test("ids só usam letras minúsculas, números e hífen", () => {
    const valido = /^[a-z0-9-]+$/
    cursos.forEach((c) => {
      assert.match(c.id, valido)
      c.areas.forEach((a) => {
        assert.match(a.id, valido)
        a.secoes.forEach((s) => assert.match(s.id, valido))
      })
    })
  })
})

describe("conteudo.js — seções", () => {
  test("toda seção tem título e um tipo válido", () => {
    todasSecoes.forEach(({ secao }) => {
      assert.ok(secao.titulo && secao.titulo.trim(), `seção ${secao.id} sem título`)
      assert.ok(TIPOS.includes(secao.tipo), `seção ${secao.id} com tipo inválido: ${secao.tipo}`)
    })
  })

  test("seções 'Bimestral' têm um texto para cada bimestre", () => {
    todasSecoes
      .filter(({ secao }) => secao.tipo === "Bimestral")
      .forEach(({ area, secao }) => {
        assert.ok(Array.isArray(secao.conteudo), `${area.id}.${secao.id} deveria ser uma lista`)
        assert.equal(secao.conteudo.length, bimestres.length, `${area.id}.${secao.id}`)
        secao.conteudo.forEach((texto) => assert.equal(typeof texto, "string"))
      })
  })

  test("seções 'Anual' e 'Registros' têm o conteúdo em texto simples", () => {
    todasSecoes
      .filter(({ secao }) => secao.tipo !== "Bimestral")
      .forEach(({ area, secao }) => {
        assert.equal(typeof secao.conteudo, "string", `${area.id}.${secao.id}`)
      })
  })

  test("toda área do SESI tem as seções Anual e Bimestral e nenhuma 'Registros'", () => {
    const sesi = cursos.find((c) => c.id === "sesi")
    sesi.areas.forEach((a) => {
      const tipos = new Set(a.secoes.map((s) => s.tipo))
      assert.ok(tipos.has("Anual") && tipos.has("Bimestral"), a.id)
      assert.ok(!tipos.has("Registros"), a.id)
    })
  })

  test("toda matéria do SENAI usa 'Registros' e termina com a Autoavaliação anual", () => {
    const senai = cursos.find((c) => c.id === "senai")
    senai.areas.forEach((a) => {
      const ultima = a.secoes[a.secoes.length - 1]
      assert.equal(ultima.titulo, "Autoavaliação", a.id)
      assert.equal(ultima.tipo, "Anual", a.id)
      assert.ok(a.secoes.some((s) => s.tipo === "Registros"), a.id)
    })
  })

  test("imagens, quando existem, são uma lista de nomes de arquivo", () => {
    todasSecoes
      .filter(({ secao }) => secao.imagens !== undefined)
      .forEach(({ secao }) => {
        assert.ok(Array.isArray(secao.imagens))
        secao.imagens.forEach((img) => assert.equal(typeof img, "string"))
      })
  })
})
