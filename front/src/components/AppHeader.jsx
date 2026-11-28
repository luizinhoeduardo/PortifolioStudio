import React from "react";
import { Link } from "react-router-dom";
import { UserRound } from "lucide-react";
import { useAluno } from "@/hooks/use-aluno";
import { Button } from "@/components/ui/button";
import { site } from "@/conteudo";

// Cabeçalho do portfólio — logo, nome do aluno e atalho para o cadastro.
export default function AppHeader() {
  const { aluno } = useAluno();
  return (
    <header className="bg-card border-b">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground grid place-items-center font-bold shrink-0">
            {aluno ? aluno.nome.charAt(0).toUpperCase() : "P"}
          </div>
          <div className="min-w-0">
            <h1 className="text-lg font-bold leading-tight">{site.titulo}</h1>
            <p className="text-xs text-muted-foreground truncate">
              {aluno ? `${aluno.nome} · ${aluno.serie || ""} ${aluno.turma || ""}` : "Cadastre seus dados para começar"}
            </p>
          </div>
        </Link>
        <Button asChild variant="destructive" size="sm">
          <Link to="/curso/sesi/linguagens/quem"><UserRound /> {aluno ? "Editar meus dados" : "Cadastrar meus dados"}</Link>
        </Button>
      </div>
    </header>
  );
}
