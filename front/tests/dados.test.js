// Funções de busca sobre o conteúdo (src/lib/dados.js)
import { test, describe } from "node:test"
import assert from "node:assert/strict"
import { getCurso, getArea, getSecao, chaveSecao, numeroBimestre, aceitaVarios, textoDaSecao } from "../src/lib/dados.js"

describe("dados.js — busca", () => {
  test("getCurso acha SESI e SENAI e devolve undefined para o que não existe", () => {
    assert.equal(getCurso("sesi").nome, "SESI")
    assert.equal(getCurso("senai").nome, "SENAI")
    assert.equal(getCurso("outro"), undefined)
  })

  test("getArea acha a área dentro do curso certo", () => {
    assert.equal(getArea("sesi", "linguagens").nome, "Linguagens e suas Tecnologias")
    assert.equal(getArea("senai", "teste-front").nome, "Teste de Front-end")
  })

  test("getArea não mistura cursos nem quebra com curso inexistente", () => {
    assert.equal(getArea("senai", "linguagens"), undefined)
    assert.equal(getArea("curso-falso", "linguagens"), undefined)
  })

  test("getSecao acha a seção dentro da área", () => {
    assert.equal(getSecao("sesi", "linguagens", "quem").titulo, "Quem Sou Eu?")
    assert.equal(getSecao("senai", "teste-front", "autoavaliacao").tipo, "Anual")
  })

  test("getSecao devolve undefined para área ou seção inexistente", () => {
    assert.equal(getSecao("sesi", "linguagens", "nao-existe"), undefined)
    assert.equal(getSecao("sesi", "area-falsa", "quem"), undefined)
    assert.equal(getSecao("curso-falso", "linguagens", "quem"), undefined)
  })
})

describe("dados.js — regras das seções", () => {
  test("chaveSecao junta área e seção como o banco guarda (area.secao)", () => {
    assert.equal(chaveSecao("linguagens", "crit"), "linguagens.crit")
  })

  test("numeroBimestre: bimestral usa 1 a 4, as outras usam 0", () => {
    assert.equal(numeroBimestre({ tipo: "Bimestral" }, 3), 3)
    assert.equal(numeroBimestre({ tipo: "Anual" }, 3), 0)
    assert.equal(numeroBimestre({ tipo: "Registros" }, 2), 0)
  })

  test("aceitaVarios só é verdadeiro para 'Registros'", () => {
    assert.equal(aceitaVarios({ tipo: "Registros" }), true)
    assert.equal(aceitaVarios({ tipo: "Anual" }), false)
    assert.equal(aceitaVarios({ tipo: "Bimestral" }), false)
  })
})

describe("dados.js — textoDaSecao", () => {
  const bimestral = { conteudo: ["um", "dois", "tres", "quatro"] }

  test("lista: devolve o texto do bimestre pedido", () => {
    assert.equal(textoDaSecao(bimestral, 1), "um")
    assert.equal(textoDaSecao(bimestral, 4), "quatro")
  })

  test("lista com bimestre 0 cai no 1º bimestre", () => {
    assert.equal(textoDaSecao(bimestral, 0), "um")
  })

  test("texto simples vale para qualquer bimestre", () => {
    assert.equal(textoDaSecao({ conteudo: "meu texto" }, 0), "meu texto")
    assert.equal(textoDaSecao({ conteudo: "meu texto" }, 2), "meu texto")
  })

  test("sem conteúdo ou bimestre fora da lista devolve texto vazio", () => {
    assert.equal(textoDaSecao({ conteudo: "" }, 0), "")
    assert.equal(textoDaSecao({}, 0), "")
    assert.equal(textoDaSecao(bimestral, 9), "")
  })
})
