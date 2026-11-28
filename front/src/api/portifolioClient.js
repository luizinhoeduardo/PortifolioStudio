// Cliente da API do back-end (o Vite redireciona /api e /public para http://localhost:3333)
const API_BASE = '/api';

async function request(path, options = {}) {
  const isForm = options.body instanceof FormData;
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: isForm ? {} : { 'Content-Type': 'application/json', ...(options.headers || {}) },
  });
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) {
    throw new Error(data?.message || `Erro ${response.status} ao falar com o servidor`);
  }
  return data;
}

const enviarArquivoForm = (campo, arquivo, registroId) => {
  const form = new FormData();
  form.append('registroId', registroId);
  form.append(campo, arquivo);
  return form;
};

export const db = {
  aluno: {
    get: () => request('/aluno'),
    save: (aluno) => request('/aluno', { method: 'POST', body: JSON.stringify(aluno) }),
  },
  registros: {
    filter: (curso, secao, bimestre) =>
      request(`/registros?curso=${encodeURIComponent(curso)}&secao=${encodeURIComponent(secao)}&bimestre=${bimestre}`),
    create: (registro) => request('/registros', { method: 'POST', body: JSON.stringify(registro) }),
    update: (id, campos) => request(`/registros/${id}`, { method: 'PUT', body: JSON.stringify({ campos }) }),
    delete: (id) => request(`/registros/${id}`, { method: 'DELETE' }),
  },
  // imagens: cada chamada devolve o registro atualizado
  imagens: {
    upload: (registroId, arquivo) =>
      request('/imagens', { method: 'POST', body: enviarArquivoForm('imagem', arquivo, registroId) }),
    replace: (id, arquivo) => {
      const form = new FormData();
      form.append('imagem', arquivo);
      return request(`/imagens/${id}`, { method: 'PUT', body: form });
    },
    delete: (id) => request(`/imagens/${id}`, { method: 'DELETE' }),
  },
  // vídeos, documentos e links
  arquivos: {
    upload: (registroId, arquivo) =>
      request('/arquivos', { method: 'POST', body: enviarArquivoForm('arquivo', arquivo, registroId) }),
    addLink: (registroId, url, nome) =>
      request('/arquivos/link', { method: 'POST', body: JSON.stringify({ registroId, url, nome }) }),
    delete: (id) => request(`/arquivos/${id}`, { method: 'DELETE' }),
  },
};

export default db;
