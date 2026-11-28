import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";

// Card de uma área do conhecimento (SESI) ou de uma matéria (SENAI).
export default function AreaCard({ cursoId, area }) {
  return (
    <Link to={`/curso/${cursoId}/${area.id}`}>
      <Card className="p-5 flex items-center justify-between gap-3 hover:border-primary transition-colors h-full">
        <div className="min-w-0">
          <p className="font-bold">{area.nome}</p>
          <p className="text-xs text-muted-foreground mt-1">{area.secoes.length} atividades</p>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
      </Card>
    </Link>
  );
}
