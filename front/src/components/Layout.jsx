import React from "react";
import { Outlet } from "react-router-dom";
import AppHeader from "@/components/AppHeader";
import AbasCurso from "@/components/AbasCurso";
import { site } from "@/conteudo";

// Layout do app — cabeçalho + abas SESI/SENAI + conteúdo da página.
export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <AbasCurso />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>
      <footer className="border-t py-4 text-center text-xs text-muted-foreground">
        {site.rodape}
      </footer>
    </div>
  );
}
