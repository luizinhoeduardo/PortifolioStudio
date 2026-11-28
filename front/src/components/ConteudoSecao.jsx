import React from "react";
import { Card } from "@/components/ui/card";
import { aceitaVarios, textoDaSecao } from "@/lib/dados";

// Transforma links (https://...) escritos no texto em links clicáveis.
function Texto({ texto }) {
  return (
    <p className="whitespace-pre-line leading-relaxed">
      {texto.split(/(https?:\/\/[^\s]+)/g).map((parte, i) =>
        /^https?:\/\//.test(parte)
          ? <a key={i} href={parte} target="_blank" rel="noreferrer" className="text-primary underline break-all">{parte}</a>
          : parte
      )}
    </p>
  );
}

// "foto.png" vira "/imagens/foto.png" (pasta front/public/imagens). Endereços completos ficam como estão.
const caminhoImagem = (src) => (/^(https?:)?\/\//.test(src) || src.startsWith("/") ? src : `/imagens/${src}`);

// Mostra o que foi escrito em src/conteudo.js para a seção. Não mostra nada se estiver vazio.
// - seção de um registro só: o texto vai para dentro da caixa "Sua resposta" (FormRegistro); aqui ficam só as imagens
// - seção "Registros" (vários): texto e imagens aparecem aqui, acima da lista
export default function ConteudoSecao({ secao, bimestre }) {
  const texto = aceitaVarios(secao) ? textoDaSecao(secao, bimestre) : "";
  const imagens = secao.imagens || [];
  if (!texto && imagens.length === 0) return null;

  return (
    <Card className="p-5 space-y-4">
      {texto && <Texto texto={texto} />}
      {imagens.length > 0 && (
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
          {imagens.map((src) => (
            <a key={src} href={caminhoImagem(src)} target="_blank" rel="noreferrer" className="rounded-lg border overflow-hidden bg-card">
              <img src={caminhoImagem(src)} alt={secao.titulo} className="w-full aspect-square object-cover" />
            </a>
          ))}
        </div>
      )}
    </Card>
  );
}
