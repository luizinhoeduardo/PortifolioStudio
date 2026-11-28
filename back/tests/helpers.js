// Ajudas para testar os controllers sem MySQL e sem pasta public:
// os models e o multer são trocados por versões de mentira (mock).
import { mock } from "node:test"
import path from "node:path"
import { pathToFileURL, fileURLToPath } from "node:url"

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src")
const url = (relativo) => pathToFileURL(path.join(src, relativo)).href

export function criarMocks() {
    const m = {
        alunoModel: { findOne: mock.fn(), create: mock.fn() },
        registroModel: { findAll: mock.fn(), findByPk: mock.fn(), create: mock.fn() },
        imagemModel: { findByPk: mock.fn(), create: mock.fn(), destroy: mock.fn() },
        arquivoModel: { findByPk: mock.fn(), create: mock.fn(), destroy: mock.fn() },
        apagarDaPasta: mock.fn(),
    }

    mock.module(url("models/alunoModel.js"), { namedExports: { alunoModel: m.alunoModel } })
    mock.module(url("models/registroModel.js"), { namedExports: { registroModel: m.registroModel } })
    mock.module(url("models/imagemModel.js"), { namedExports: { imagemModel: m.imagemModel } })
    mock.module(url("models/arquivoModel.js"), { namedExports: { arquivoModel: m.arquivoModel } })
    mock.module(url("config/multer.js"), {
        namedExports: { apagarDaPasta: m.apagarDaPasta, publicFolder: "/tmp/public", upload: {}, uploadImagem: {} },
    })

    // zera chamadas e comportamentos entre um teste e outro
    m.limpar = () => {
        const todos = [
            ...Object.values(m.alunoModel),
            ...Object.values(m.registroModel),
            ...Object.values(m.imagemModel),
            ...Object.values(m.arquivoModel),
            m.apagarDaPasta,
        ]
        todos.forEach((f) => {
            f.mock.resetCalls()
            f.mock.mockImplementation(() => undefined)
        })
    }
    m.limpar()
    return m
}

// importa o controller (depois dos mocks)
export const importarControllers = (nome) => import(url(`controllers/${nome}.js`))

export function criarResposta() {
    const res = { statusCode: null, body: undefined }
    res.status = (codigo) => { res.statusCode = codigo; return res }
    res.json = (corpo) => { res.body = corpo; return res }
    return res
}

// os controllers fazem console.log(error) quando algo dá errado; isso deixa o terminal limpo
export const silenciarLog = () => mock.method(console, "log", () => {})

// um "registro" de mentira, com update/destroy como o Sequelize tem
export function registroFalso(extra = {}) {
    return {
        id: 1, curso: "sesi", secao: "a.b", bimestre: 0, campos: {}, imagens: [], arquivos: [],
        update: mock.fn(async function () { return this }),
        destroy: mock.fn(async () => undefined),
        ...extra,
    }
}
