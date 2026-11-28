import React from "react";
import { NavLink } from "react-router-dom";
import { cursos } from "@/conteudo";
import { cn } from "@/lib/utils";

// As duas abas principais do começo da tela: SESI e SENAI.
export default function AbasCurso() {
  return (
    <nav className="bg-card border-b">
      <div className="max-w-5xl mx-auto px-4 flex gap-2">
        {cursos.map((c) => (
          <NavLink
            key={c.id}
            to={`/curso/${c.id}`}
            className={({ isActive }) =>
              cn(
                "px-6 py-3 text-sm font-bold border-b-4 transition-colors",
                isActive
                  ? c.id === "sesi" ? "border-sesi text-sesi" : "border-senai text-senai"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )
            }
          >
            {c.nome}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
