// Ajuda para simular o servidor: troca o fetch do Node por uma resposta de mentira.
import { mock } from "node:test"

export function simularFetch({ status = 200, corpo = null, texto } = {}) {
  const resposta = () => {
    const conteudo = texto !== undefined ? texto : corpo === null ? "" : JSON.stringify(corpo)
    return { ok: status >= 200 && status < 300, status, text: async () => conteudo }
  }
  return mock.method(globalThis, "fetch", async () => resposta())
}

// devolve [url, opções] da chamada de número n
export const chamada = (f, n = 0) => f.mock.calls[n].arguments
