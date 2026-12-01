# Banco de dados — PortifolioStudio

A pasta `banco` contém os arquivos SQL com a estrutura e as informações já cadastradas no meu portfólio. Eles estão divididos em quatro arquivos:

- `portifolio_alunos.sql`: dados do aluno.
- `portifolio_registros.sql`: textos e registros do portfólio, separados por curso, seção e bimestre.
- `portifolio_imagens.sql`: relação das imagens com os registros.
- `portifolio_arquivos.sql`: documentos, vídeos e outros arquivos relacionados aos registros.

## 1. Importar o banco pelo MySQL Workbench

1. Abra o **MySQL Workbench** e conecte ao seu servidor MySQL.
2. Crie o banco de dados executando este comando em uma nova aba SQL:

   ```sql
   CREATE DATABASE IF NOT EXISTS portifolio;
   USE portifolio;
   ```

3. Na pasta `banco`, abra e execute os arquivos SQL nesta ordem:
   1. `portifolio_alunos.sql`
   2. `portifolio_registros.sql`
   3. `portifolio_imagens.sql`
   4. `portifolio_arquivos.sql`

   Para cada arquivo, use **File > Open SQL Script**, confira se o schema `portifolio` está selecionado e clique no botão de executar (ícone de raio). A ordem é importante porque imagens e arquivos fazem referência aos registros.

4. Atualize a lista de schemas e confira se as tabelas `alunos`, `registros`, `imagens` e `arquivos` aparecem dentro de `portifolio`.

**Atenção:** os scripts recriam as respectivas tabelas e inserem os dados do backup. Se já houver informações nessas tabelas, elas poderão ser substituídas. Faça backup antes de executar em um banco que já esteja em uso.

## 2. Configurar e iniciar pelo Visual Studio Code

1. Abra a pasta `PortifolioStudio-main` no Visual Studio Code.
2. Abra o arquivo `back/src/config/conn.js`.
3. Confira o usuário e a senha do MySQL. No projeto, a conexão está configurada assim:

   ```js
   export const conn = new Sequelize('portifolio', 'root', '123456789', {
       host: 'localhost',
       dialect: 'mysql'
   });
   ```

   Se o seu MySQL Workbench usa outra senha ou outro usuário, altere esses valores para os dados da sua instalação. O nome do banco deve continuar `portifolio`.

4. Abra o terminal do VS Code, entre na pasta `back` e instale as dependências:

   ```bash
   cd back
   npm install
   ```

5. Inicie a API:

   ```bash
   npm run dev
   ```

6. Se a conexão estiver correta, o terminal mostrará que o banco foi conectado e que o servidor iniciou em `http://localhost:3333`.

Depois, execute o front-end em outro terminal, se necessário, seguindo as instruções do arquivo `front/README.md`.

## Observações

- É necessário ter o MySQL Server instalado e em execução. O Workbench é a ferramenta usada para administrar o banco.
- Os arquivos SQL guardam os dados e a estrutura do banco. Já imagens, vídeos e documentos enviados pelo sistema precisam estar disponíveis na pasta `back/public` para que os caminhos salvos no banco funcionem.
- Não compartilhe publicamente esses arquivos SQL, pois eles contêm informações pessoais e conteúdos do portfólio.
