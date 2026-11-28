import React, { useEffect, useRef, useState } from "react";
import { ImagePlus, RefreshCw, Trash2, X } from "lucide-react";
import { enviarImagem, substituirImagem, apagarImagem, urlArquivo } from "@/lib/portifolioApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Upload de imagens de uma atividade:
// 1) escolhe uma ou mais imagens do computador/celular, 2) vê a prévia, 3) envia para o servidor.
// As imagens enviadas ficam salvas e podem ser substituídas ou excluídas.
export default function ImagensRegistro({ registro, aoMudar }) {
  const [escolhidas, setEscolhidas] = useState([]); // [{ arquivo, previa }] ainda não enviadas
  const [enviando, setEnviando] = useState(false);
  const [msg, setMsg] = useState("");
  const trocarId = useRef(null);
  const inputTrocar = useRef(null);

  // libera as prévias da memória quando o componente sai da tela
  useEffect(() => {
    return () => escolhidas.forEach((e) => URL.revokeObjectURL(e.previa));
  }, [escolhidas]);

  const escolherImagens = (e) => {
    const novas = Array.from(e.target.files).map((arquivo) => ({ arquivo, previa: URL.createObjectURL(arquivo) }));
    e.target.value = "";
    setMsg("");
    setEscolhidas((lista) => [...lista, ...novas]);
  };

  const tirarDaLista = (indice) => {
    setEscolhidas((lista) => lista.filter((_, i) => i !== indice));
  };

  const enviarEscolhidas = async () => {
    setEnviando(true);
    setMsg("");
    try {
      let atualizado = registro;
      for (const item of escolhidas) {
        atualizado = await enviarImagem(registro.id, item.arquivo);
      }
      setEscolhidas([]);
      aoMudar(atualizado);
      setMsg("Imagens salvas ✓");
    } catch (erro) {
      setMsg(erro.message);
    } finally {
      setEnviando(false);
    }
  };

  const excluir = async (imagem) => {
    if (!window.confirm("Deseja excluir esta imagem?")) return;
    try {
      aoMudar(await apagarImagem(imagem.id));
    } catch (erro) {
      setMsg(erro.message);
    }
  };

  const clicarSubstituir = (imagem) => {
    trocarId.current = imagem.id;
    inputTrocar.current.click();
  };

  const substituir = async (e) => {
    const arquivo = e.target.files[0];
    e.target.value = "";
    if (!arquivo) return;
    try {
      aoMudar(await substituirImagem(trocarId.current, arquivo));
      setMsg("Imagem substituída ✓");
    } catch (erro) {
      setMsg(erro.message);
    }
  };

  return (
    <div className="mt-6 pt-4 border-t border-dashed space-y-4">
      <h4 className="font-semibold text-primary">Imagens</h4>

      {/* imagens que já estão salvas */}
      {registro.imagens.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma imagem adicionada ainda.</p>}
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
        {registro.imagens.map((img) => (
          <div key={img.id} className="rounded-lg border overflow-hidden bg-card">
            <a href={urlArquivo(img.imagem)} target="_blank" rel="noreferrer">
              <img src={urlArquivo(img.imagem)} alt="Imagem da atividade" className="w-full aspect-square object-cover" />
            </a>
            <div className="flex gap-1 p-2">
              <Button type="button" size="sm" variant="secondary" className="flex-1" onClick={() => clicarSubstituir(img)}>
                <RefreshCw /> Trocar
              </Button>
              <Button type="button" size="sm" variant="destructive" onClick={() => excluir(img)} title="Excluir imagem">
                <Trash2 />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <input ref={inputTrocar} type="file" accept="image/*" className="hidden" onChange={substituir} />

      {/* escolher novas imagens */}
      <div className="space-y-1.5">
        <Label htmlFor="imagens">Adicionar imagens</Label>
        <Input id="imagens" type="file" accept="image/*" multiple onChange={escolherImagens} />
      </div>

      {/* prévia antes de enviar */}
      {escolhidas.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Prévia — estas imagens ainda não foram salvas:</p>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
            {escolhidas.map((item, i) => (
              <div key={item.previa} className="relative rounded-lg border overflow-hidden">
                <img src={item.previa} alt={item.arquivo.name} className="w-full aspect-square object-cover" />
                <button
                  type="button"
                  onClick={() => tirarDaLista(i)}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60 text-white grid place-items-center"
                  title="Tirar da lista"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <Button type="button" onClick={enviarEscolhidas} disabled={enviando}>
            <ImagePlus /> {enviando ? "Enviando..." : `Salvar ${escolhidas.length} imagem(ns)`}
          </Button>
        </div>
      )}

      {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
    </div>
  );
}
