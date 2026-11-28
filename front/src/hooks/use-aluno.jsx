import { useContext } from "react";
import { AlunoContext } from "@/lib/AlunoContext";

export function useAluno() {
  return useContext(AlunoContext);
}
