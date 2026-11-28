import React, { useState } from "react";
import { salvarAluno } from "@/lib/portifolioApi";
import { useAluno } from "@/hooks/use-aluno";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Identificação do aluno (nome, série, itinerário formativo e turma) — salva na tabela alunos.
export default function FormAluno() {
  const { aluno, setAluno } = useAluno();
  const [form, setForm] = useState({
    nome: aluno?.nome || "", serie: aluno?.serie || "", itinerario: aluno?.itinerario || "", turma: aluno?.turma || "",
  });
  const [msg, setMsg] = useState("");

  const mudar = (campo, valor) => setForm({ ...form, [campo]: valor });

  const salvar = async (e) => {
    e.preventDefault();
    try {
      setAluno(await salvarAluno(form));
      setMsg("Dados salvos ✓");
    } catch (erro) {
      setMsg(erro.message);
    }
  };

  return (
    <Card className="p-5">
      <h3 className="font-semibold text-primary mb-4">Identificação</h3>
      <form onSubmit={salvar} className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="nome">Nome</Label>
          <Input id="nome" value={form.nome} onChange={(e) => mudar("nome", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="serie">Série</Label>
          <Input id="serie" placeholder="Ex.: 3ª Série" value={form.serie} onChange={(e) => mudar("serie", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="turma">Turma</Label>
          <Input id="turma" placeholder="Ex.: 3º D" value={form.turma} onChange={(e) => mudar("turma", e.target.value)} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="itinerario">Itinerário formativo</Label>
          <Input id="itinerario" value={form.itinerario} onChange={(e) => mudar("itinerario", e.target.value)} />
        </div>
        <div className="sm:col-span-2 flex items-center gap-3">
          <Button type="submit">Salvar identificação</Button>
          {msg && <span className="text-sm text-muted-foreground">{msg}</span>}
        </div>
      </form>
    </Card>
  );
}
