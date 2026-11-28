import React, { useEffect, useState } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { listRegistros, apagarRegistro, urlArquivo } from "@/lib/portifolioApi";
import { aceitaVarios, textoDaSecao } from "@/lib/dados";
import FormRegistro from "@/components/FormRegistro";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Carrega do banco os registros de uma seção/bimestre.
// Seção com um registro só (varios = false) mostra direto o formulário;
// seção com vários registros mostra a lista com Novo / Editar / Apagar.
export default function ListaRegistros({ cursoId, chave, secao, bimestre }) {
  const [registros, setRegistros] = useState(null);
  const [editando, setEditando] = useState(null); // null = lista, {} = novo, registro = editando
  const [erro, setErro] = useState("");

  useEffect(() => {
    listRegistros(cursoId, chave, bimestre)
      .then(setRegistros)
      .catch(() => setErro("Não foi possível carregar. O back-end (npm start na pasta back) está rodando?"));
  }, [cursoId, chave, bimestre]);

  const atualizarNaLista = (salvo) => {
    setRegistros((lista) => (lista.some((r) => r.id === salvo.id) ? lista.map((r) => (r.id === salvo.id ? salvo : r)) : [...lista, salvo]));
  };

  const excluir = async (registro) => {
    if (!window.confirm("Deseja apagar este registro?")) return;
    await apagarRegistro(registro.id);
    setRegistros(registros.filter((r) => r.id !== registro.id));
  };

  if (erro) return <p className="text-sm text-destructive">{erro}</p>;
  if (!registros) return <p className="text-sm text-muted-foreground">Carregando...</p>;

  if (!aceitaVarios(secao)) {
    return <FormRegistro cursoId={cursoId} chave={chave} secao={secao} bimestre={bimestre} registro={registros[0]} textoInicial={textoDaSecao(secao, bimestre)} aoSalvar={atualizarNaLista} />;
  }

  if (editando) {
    return (
      <div className="space-y-4">
        <Button variant="secondary" size="sm" onClick={() => setEditando(null)}><ArrowLeft /> Voltar para a lista</Button>
        <FormRegistro key={editando.id || "novo"} cursoId={cursoId} chave={chave} secao={secao} bimestre={bimestre} registro={editando.id ? editando : null} aoSalvar={atualizarNaLista} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Button onClick={() => setEditando({})}><Plus /> Novo registro</Button>
      {registros.length === 0 && <p className="text-sm text-muted-foreground">Nenhum registro ainda. Clique em "Novo registro" para começar.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {registros.map((r) => {
          const imagem = r.imagens[0];
          return (
            <Card key={r.id} className="overflow-hidden">
              {imagem && <img src={urlArquivo(imagem.imagem)} alt="" className="w-full aspect-video object-cover" />}
              <div className="p-4 space-y-1">
                <p className="text-sm line-clamp-4 whitespace-pre-line">{r.campos.texto || r.campos.titulo || "Sem texto"}</p>
                <p className="text-xs text-muted-foreground">{r.imagens.length} imagem(ns) · {r.arquivos.length} arquivo(s)/link(s)</p>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" onClick={() => setEditando(r)}>Editar</Button>
                  <Button size="sm" variant="secondary" onClick={() => excluir(r)}>Apagar</Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
