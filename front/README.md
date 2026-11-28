# Front-end — Portfólio Digital SESI / SENAI

React + Vite + Tailwind + React Router (mesma estrutura do projeto de referência jes-lacegj).
Precisa do back-end rodando (pasta `../back`).

    npm i
    npm run dev      (abre em http://localhost:5173)

## Preencher o site pelo Visual Studio Code
Edite só `src/conteudo.js` e escreva dentro das aspas vazias `""`. O texto aparece dentro da caixa "Sua resposta" de cada seção (e pode ser editado no site).
O aluno continua podendo se identificar e escrever/anexar arquivos direto no site (salvo no banco).

## Estrutura de `src/`
- `api/`         → cliente que fala com a API (`portifolioClient.js`)
- `components/`  → Layout, AppHeader, AbasCurso (abas SESI/SENAI), formulários e `ui/` (componentes base)
- `hooks/`       → `use-aluno.jsx`
- `conteudo.js`  → **todo o conteúdo editável pelo VS Code (único arquivo de configuração)**
- `lib/`         → `dados.js` (busca no conteúdo), `portifolioApi.js`, `AlunoContext.jsx`, `utils.js`
- `pages/`       → Home, Curso (áreas/matérias), Area (atividades), SecaoDetail (texto, imagens e arquivos)
- `utils/`       → funções auxiliares

## Rotas
- `/` início · `/curso/sesi` · `/curso/senai` (áreas/matérias)
- `/curso/:cursoId/:areaId` (atividades) · `/curso/:cursoId/:areaId/:secaoId` (formulário, imagens e arquivos)

## Testes
`npm test` (Node 22 ou mais novo). Não precisa do back-end rodando.
- `tests/conteudo.test.js` → confere a estrutura do `src/conteudo.js` (ids, tipos, 4 bimestres, SESI e SENAI). **Rode depois de editar o conteúdo** para saber se quebrou algo.
- `tests/dados.test.js` → funções de busca em `src/lib/dados.js`
- `tests/portifolioClient.test.js` e `tests/portifolioApi.test.js` → chamadas à API (rotas, métodos, FormData, erros)
- `tests/utils.test.js` → `src/utils`
