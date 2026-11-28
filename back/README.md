# Back-end — Portfólio Digital SESI / SENAI

Node + Express + Sequelize + MySQL (mesmo padrão do projeto-imagem).

1. Crie o banco no MySQL (se ainda não existir): `CREATE DATABASE portifolio;`
2. Confira usuário e senha em `src/config/conn.js`
3. `npm i`
4. `npm run dev`  (API em http://localhost:3333; as tabelas são criadas sozinhas)

Imagens, vídeos e documentos enviados ficam na pasta `public/` (no banco fica só o nome do arquivo).

## Rotas
- `GET/POST /api/aluno`
- `GET /api/registros?curso=sesi&secao=linguagens.crit&bimestre=0` · `POST /api/registros` · `PUT/DELETE /api/registros/:id`
- Imagens: `POST /api/imagens` (campos `imagem` e `registroId`) · `PUT /api/imagens/:id` (substituir) · `DELETE /api/imagens/:id`
- Vídeos/documentos: `POST /api/arquivos` (campos `arquivo` e `registroId`) · `POST /api/arquivos/link` · `DELETE /api/arquivos/:id`
- Arquivos enviados: `GET /public/<nome-do-arquivo>`

## Testes
`npm test` (Node 22 ou mais novo). Não precisa de MySQL nem de internet: os models e o multer são simulados.
Cobre os 4 controllers (aluno, registro, imagem, arquivo): validações, 404, 500, criação/edição/exclusão e limpeza dos arquivos da pasta `public/`.
Ficam em `tests/`.
