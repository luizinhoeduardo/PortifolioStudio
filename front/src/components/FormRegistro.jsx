import React, { useState } from "react";
import { criarRegistro, editarRegistro } from "@/lib/portifolioApi";
import { aceitaVarios } from "@/lib/dados";
import ArquivosRegistro from "@/components/ArquivosRegistro";
import ImagensRegistro from "@/components/ImagensRegistro";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Formulário de um registro do portfólio (cria um novo ou edita um que já existe).
// chave = nome da atividade salvo no banco (area.atividade)
// textoInicial = texto escrito em src/conteudo.js; aparece na caixa "Sua resposta" enquanto nada foi salvo no site
export default function FormRegistro({ cursoId, chave, secao, bimestre, registro, textoInicial = "", aoSalvar }) {
  const [texto, setTexto] = useState(registro?.campos?.texto || textoInicial);
  const [atual, setAtual] = useState(registro || null);
  const [msg, setMsg] = useState("");

  const salvar = async (e) => {
    e.preventDefault();
    try {
      const salvo = atual
        ? await editarRegistro(atual.id, { texto })
        : await criarRegistro({ curso: cursoId, secao: chave, bimestre, campos: { texto } });
      setAtual(salvo);
      aoSalvar(salvo);
      setMsg("Salvo ✓");
    } catch (erro) {
      setMsg(erro.message);
    }
  };

  // Limpar: apaga o texto salvo no site e volta para o que está escrito em src/conteudo.js
  const limpar = async () => {
    if (atual && !window.confirm("Apagar o texto salvo no site?")) return;
    try {
      if (atual) {
        const salvo = await editarRegistro(atual.id, { texto: "" });
        setAtual(salvo);
        aoSalvar(salvo);
      }
      setTexto(textoInicial);
      setMsg("Texto limpo ✓");
    } catch (erro) {
      setMsg(erro.message);
    }
  };

  return (
    <Card className="p-5">
      <form onSubmit={salvar} className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="texto">Sua resposta</Label>
          <Textarea id="texto" rows={12} value={texto} onChange={(e) => setTexto(e.target.value)} />
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit">Salvar</Button>
          <Button type="button" variant="secondary" onClick={limpar}>Limpar</Button>
          {msg && <span className="text-sm text-muted-foreground">{msg}</span>}
        </div>
      </form>

      {atual ? (
        <>
          <ImagensRegistro registro={atual} aoMudar={(novo) => { setAtual(novo); aoSalvar(novo); }} />
          {aceitaVarios(secao) && <ArquivosRegistro registro={atual} tipos={["video", "documento", "link"]} aoMudar={(novo) => { setAtual(novo); aoSalvar(novo); }} />}
        </>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">Salve o texto primeiro para poder adicionar imagens{aceitaVarios(secao) ? " e arquivos" : ""}.</p>
      )}
    </Card>
  );
}
