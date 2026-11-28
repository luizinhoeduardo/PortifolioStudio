// Funções de apoio sobre o conteúdo de src/conteudo.js (você não precisa editar este arquivo).
import { cursos } from "@/conteudo";

export const getCurso = (id) => cursos.find((c) => c.id === id);
export const getArea = (cursoId, areaId) => getCurso(cursoId)?.areas.find((a) => a.id === areaId);
export const getSecao = (cursoId, areaId, secaoId) => getArea(cursoId, areaId)?.secoes.find((s) => s.id === secaoId);

// nome da atividade salvo no banco (campo secao): "area.atividade"
export const chaveSecao = (areaId, secaoId) => `${areaId}.${secaoId}`;

// seções anuais usam bimestre 0; as bimestrais usam 1 a 4
export const numeroBimestre = (secao, bimestre) => (secao.tipo === "Bimestral" ? bimestre : 0);

// seções do tipo 'Registros' aceitam vários registros (com vídeos, documentos e links)
export const aceitaVarios = (secao) => secao.tipo === "Registros";

// texto escrito em src/conteudo.js para a seção (ou para o bimestre, quando conteudo é uma lista)
export const textoDaSecao = (secao, bimestre) =>
  (Array.isArray(secao.conteudo) ? secao.conteudo[Math.max(bimestre, 1) - 1] : secao.conteudo) || "";
