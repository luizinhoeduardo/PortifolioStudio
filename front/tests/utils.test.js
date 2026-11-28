import { test } from "node:test"
import assert from "node:assert/strict"
import { createPageUrl } from "../src/utils/index.js"

test("createPageUrl troca espaços por hífen e começa com /", () => {
  assert.equal(createPageUrl("Home"), "/Home")
  assert.equal(createPageUrl("Minha Pagina Nova"), "/Minha-Pagina-Nova")
})
