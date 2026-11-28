import React, { useState } from "react";
import { FileText, Link2 } from "lucide-react";
import { enviarArquivo, enviarLink, apagarArquivo, urlArquivo } from "@/lib/portifolioApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const filtroArquivo = { video: "video/*", documento: ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.zip" };
const nomeTipo = { video: "vídeo", documento: "documento" };

// Imagens, vídeos, documentos e links de um registro.
// Vídeos, documentos e links. tipos = o que a atividade permite anexar (video, documento, link)
export default function ArquivosRegistro({ registro, tipos, aoMudar }) {
  const [url, setUrl] = useState("");
  const [nomeLink, setNomeLink] = useState("");
  const [msg, setMsg] = useState("");

  const executar = async (acao) => {
    try {
      setMsg("");
      aoMudar(await acao());
    } catch (erro) {
      setMsg(erro.message);
    }
  };

  const escolherArquivo = (e) => {
    const arquivo = e.target.files[0];
    e.target.value = "";
    if (arquivo) executar(() => enviarArquivo(registro.id, arquivo));
  };

  const adicionarLink = () => {
    executar(async () => {
      const novo = await enviarLink(registro.id, url, nomeLink);
      setUrl("");
      setNomeLink("");
      return novo;
    });
  };

  const tiposArquivo = tipos.filter((t) => t !== "link");

  return (
    <div className="mt-6 pt-4 border-t border-dashed space-y-4">
      <h4 className="font-semibold text-primary">Vídeos, documentos e links</h4>

      <div className="grid gap-3">
        {registro.arquivos.length === 0 && <p className="text-sm text-muted-foreground">Nenhum arquivo adicionado ainda.</p>}
        {registro.arquivos.map((a) => (
          <div key={a.id} className="grid gap-1 justify-items-start">
            {a.tipo === "video" && <video src={urlArquivo(a.caminho)} controls className="max-w-full max-h-64 rounded-lg" />}
            {a.tipo === "documento" && <a href={urlArquivo(a.caminho)} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-primary underline"><FileText className="w-4 h-4" /> {a.nome}</a>}
            {a.tipo === "link" && <a href={a.caminho} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-primary underline"><Link2 className="w-4 h-4" /> {a.nome}</a>}
            <button type="button" className="text-xs text-destructive hover:underline" onClick={() => executar(() => apagarArquivo(a.id))}>Remover</button>
          </div>
        ))}
      </div>

      {tiposArquivo.length > 0 && (
        <div className="space-y-1.5">
          <Label htmlFor="arquivo">Adicionar {tiposArquivo.map((t) => nomeTipo[t]).join(" / ")}</Label>
          <Input id="arquivo" type="file" accept={tiposArquivo.map((t) => filtroArquivo[t]).join(",")} onChange={escolherArquivo} />
        </div>
      )}

      {tipos.includes("link") && (
        <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <Input placeholder="https://..." value={url} onChange={(e) => setUrl(e.target.value)} />
          <Input placeholder="Nome do link (opcional)" value={nomeLink} onChange={(e) => setNomeLink(e.target.value)} />
          <Button type="button" onClick={adicionarLink}>Adicionar link</Button>
        </div>
      )}
      {msg && <p className="text-sm text-destructive">{msg}</p>}
    </div>
  );
}
