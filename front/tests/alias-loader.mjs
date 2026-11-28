// Faz o Node entender o atalho "@/" (= pasta src/) usado nos imports do projeto,
// do mesmo jeito que o vite.config.js faz para o site.
import path from "node:path"
import fs from "node:fs"
import { pathToFileURL, fileURLToPath } from "node:url"

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src")

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    let alvo = path.join(src, specifier.slice(2))
    if (!path.extname(alvo) && fs.existsSync(alvo + ".js")) alvo += ".js"
    return nextResolve(pathToFileURL(alvo).href, context)
  }
  return nextResolve(specifier, context)
}
