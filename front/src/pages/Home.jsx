import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Wrench, ChevronRight } from "lucide-react";
import { useAluno } from "@/hooks/use-aluno";
import { cursos, site } from "@/conteudo";
import { Card } from "@/components/ui/card";

const icones = { sesi: GraduationCap, senai: Wrench };

// Tela inicial: boas-vindas e os dois portfólios (SESI e SENAI).
export default function Home() {
  const { aluno } = useAluno();
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-2xl font-bold">Olá{aluno ? `, ${aluno.nome.split(" ")[0]}` : ""}!</h2>
        {site.boasVindas && <p className="text-muted-foreground whitespace-pre-line">{site.boasVindas}</p>}
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {cursos.map((c) => {
          const Icone = icones[c.id];
          return (
            <Link key={c.id} to={`/curso/${c.id}`}>
              <Card className="p-6 h-full hover:border-primary transition-colors">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl grid place-items-center text-white ${c.id === "sesi" ? "bg-sesi" : "bg-senai"}`}>
                    <Icone className="w-6 h-6" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
                <h3 className="mt-4 text-xl font-bold">Portfólio {c.nome}</h3>
                {c.descricao && <p className="text-sm text-muted-foreground mt-1">{c.descricao}</p>}
                <p className="text-xs text-muted-foreground mt-3">{c.areas.length} {c.tituloAreas.toLowerCase()}</p>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
