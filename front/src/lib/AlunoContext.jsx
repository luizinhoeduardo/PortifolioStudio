import React, { createContext, useEffect, useState } from "react";
import { getAluno } from "@/lib/portifolioApi";

// Guarda os dados do aluno para o cabeçalho e as telas usarem (carrega uma vez do banco).
export const AlunoContext = createContext(null);

export function AlunoProvider({ children }) {
  const [aluno, setAluno] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    getAluno()
      .then(setAluno)
      .catch(() => setAluno(null))
      .finally(() => setCarregando(false));
  }, []);

  return <AlunoContext.Provider value={{ aluno, setAluno, carregando }}>{children}</AlunoContext.Provider>;
}
