import { db } from "@/api/portifolioClient";

// Camada que as telas usam para falar com o back-end.

// --- Aluno -----------------------------------------------------------------
export const getAluno = () => db.aluno.get();
export const salvarAluno = (aluno) => db.aluno.save(aluno);

// --- Registros (SESI e SENAI) ------------------------------------------------
export const listRegistros = (curso, secao, bimestre) => db.registros.filter(curso, secao, bimestre);
export const criarRegistro = (registro) => db.registros.create(registro);
export const editarRegistro = (id, campos) => db.registros.update(id, campos);
export const apagarRegistro = (id) => db.registros.delete(id);

// --- Imagens (cada função devolve o registro atualizado) ----------------------
export const enviarImagem = (registroId, arquivo) => db.imagens.upload(registroId, arquivo);
export const substituirImagem = (id, arquivo) => db.imagens.replace(id, arquivo);
export const apagarImagem = (id) => db.imagens.delete(id);

// --- Vídeos, documentos e links (cada função devolve o registro atualizado) ---
export const enviarArquivo = (registroId, arquivo) => db.arquivos.upload(registroId, arquivo);
export const enviarLink = (registroId, url, nome) => db.arquivos.addLink(registroId, url, nome);
export const apagarArquivo = (id) => db.arquivos.delete(id);

// endereço de um arquivo/imagem enviado (fica na pasta public do back-end)
export const urlArquivo = (nomeArquivo) => `/public/${nomeArquivo}`;
