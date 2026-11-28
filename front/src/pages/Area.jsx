import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getArea, getCurso } from "@/lib/dados";
import SecaoCard from "@/components/SecaoCard";
import SectionTitle from "@/components/SectionTitle";

// Lista as atividades do portfólio de uma área (ou matéria).
export default function Area() {
  const { cursoId, areaId } = useParams();
  const curso = getCurso(cursoId);
  const area = getArea(cursoId, areaId);
  if (!curso || !area) return <Navigate to="/" replace />;

  return (
    <div className="space-y-5">
      <Link to={`/curso/${curso.id}`} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="w-4 h-4" /> Voltar para {curso.tituloAreas.toLowerCase()}
      </Link>
      <SectionTitle rotulo={curso.nome} titulo={area.nome} />
      <div className="grid gap-3 md:grid-cols-2">
        {area.secoes.map((s, i) => (
          <SecaoCard key={s.id} cursoId={curso.id} areaId={area.id} secao={s} numero={i + 1} />
        ))}
      </div>
    </div>
  );
}
