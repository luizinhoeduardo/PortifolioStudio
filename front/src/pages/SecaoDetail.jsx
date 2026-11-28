import React, { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { bimestres } from "@/conteudo";
import { chaveSecao, getArea, getCurso, getSecao, numeroBimestre } from "@/lib/dados";
import ConteudoSecao from "@/components/ConteudoSecao";
import FormAluno from "@/components/FormAluno";
import ListaRegistros from "@/components/ListaRegistros";
import SectionTitle from "@/components/SectionTitle";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

function Conteudo({ curso, area, secao }) {
  const [bimestre, setBimestre] = useState(1);
  const bimestral = secao.tipo === "Bimestral";

  return (
    <div className="space-y-5">
      <Link to={`/curso/${curso.id}/${area.id}`} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-4 h-4" /> Voltar para {area.nome}
      </Link>

      <SectionTitle rotulo={`${curso.nome} · ${area.nome}`} titulo={secao.titulo} selo={secao.tipo} />

      {secao.id === "quem" && <FormAluno />}

      {bimestral && (
        <Tabs value={String(bimestre)} onValueChange={(v) => setBimestre(Number(v))}>
          <TabsList>
            {bimestres.map((nome, i) => (
              <TabsTrigger key={nome} value={String(i + 1)}>{nome}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      {/* o que foi escrito em src/conteudo.js */}
      <ConteudoSecao secao={secao} bimestre={bimestre} />

      {/* o que o aluno escreve no site */}
      <ListaRegistros
        key={numeroBimestre(secao, bimestre)}
        cursoId={curso.id}
        chave={chaveSecao(area.id, secao.id)}
        secao={secao}
        bimestre={numeroBimestre(secao, bimestre)}
      />
    </div>
  );
}

// Página de uma atividade: texto, bimestres, imagens e arquivos.
export default function SecaoDetail() {
  const { cursoId, areaId, secaoId } = useParams();
  const curso = getCurso(cursoId);
  const area = getArea(cursoId, areaId);
  const secao = getSecao(cursoId, areaId, secaoId);
  if (!curso || !area || !secao) return <Navigate to="/" replace />;
  // a key reinicia o estado ao trocar de atividade
  return <Conteudo key={cursoId + areaId + secaoId} curso={curso} area={area} secao={secao} />;
}
