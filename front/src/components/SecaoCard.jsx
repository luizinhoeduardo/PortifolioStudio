import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Card de uma seção do portfólio (aparece na lista do curso).
export default function SecaoCard({ cursoId, areaId, secao, numero }) {
  return (
    <Link to={`/curso/${cursoId}/${areaId}/${secao.id}`}>
      <Card className="p-4 flex items-center justify-between gap-3 hover:border-primary transition-colors">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground grid place-items-center text-sm font-bold shrink-0">{numero}</span>
          <div className="min-w-0">
            <p className="font-semibold truncate">{secao.titulo}</p>
            <Badge variant="outline" className="mt-1">{secao.tipo}</Badge>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
      </Card>
    </Link>
  );
}
