import React from "react";
import { Navigate, useParams } from "react-router-dom";
import { getCurso } from "@/lib/dados";
import AreaCard from "@/components/AreaCard";
import SectionTitle from "@/components/SectionTitle";

// Lista as áreas do conhecimento (SESI) ou as matérias (SENAI).
export default function Curso() {
  const { cursoId } = useParams();
  const curso = getCurso(cursoId);
  if (!curso) return <Navigate to="/" replace />;

  return (
    <div>
      <SectionTitle rotulo={curso.nome} titulo={curso.tituloAreas} />
      {curso.descricao && <p className="text-muted-foreground whitespace-pre-line -mt-3 mb-5">{curso.descricao}</p>}
      <div className="grid gap-3 md:grid-cols-2">
        {curso.areas.map((a) => (
          <AreaCard key={a.id} cursoId={curso.id} area={a} />
        ))}
      </div>
    </div>
  );
}
