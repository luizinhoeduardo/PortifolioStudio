import React from "react";
import { Badge } from "@/components/ui/badge";

export default function SectionTitle({ rotulo, titulo, selo }) {
  return (
    <div className="mb-5">
      {rotulo && <p className="text-xs font-semibold uppercase tracking-wider text-destructive">{rotulo}</p>}
      <div className="flex items-center gap-2 mt-1">
        <h2 className="text-2xl font-bold">{titulo}</h2>
        {selo && <Badge variant="secondary">{selo}</Badge>}
      </div>
    </div>
  );
}
