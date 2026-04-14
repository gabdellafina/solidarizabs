import axios from 'axios'

// =============================================================================
// CONFIGURAÇÃO DA API
// =============================================================================
// Quando o backend estiver pronto, crie um arquivo .env na raiz do projeto:
//
//   VITE_API_URL=http://localhost:3001/api
//
// Em produção, altere para a URL do servidor:
//
//   VITE_API_URL=https://api.solidarizabs.com.br/api
//
// =============================================================================

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ---------------------------------------------------------------------------
// INTERCEPTOR DE REQUEST
// Adiciona o token JWT automaticamente em toda requisição
// ---------------------------------------------------------------------------
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('solidarizabs_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ---------------------------------------------------------------------------
// INTERCEPTOR DE RESPONSE
// Trata erros globais (401 = token expirado, 500 = erro no servidor)
// ---------------------------------------------------------------------------
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status

    if (status === 401) {
      // Token expirado ou inválido → limpa e redireciona
      localStorage.removeItem('solidarizabs_token')
      // Se quiser forçar redirect:
      // window.location.href = '/login'
    }

    if (status === 403) {
      console.error('Acesso negado: sem permissão para esta ação.')
    }

    if (status >= 500) {
      console.error('Erro no servidor. Tente novamente mais tarde.')
    }

    return Promise.reject(error)
  }
)

export default api

// =============================================================================
// HELPER PARA UPLOAD DE ARQUIVOS (multipart/form-data)
// =============================================================================
// Usar quando precisar enviar imagens ou documentos:
//
//   import { uploadFile } from '../services/api'
//   const response = await uploadFile('/ongs/foto', file, { ongId: 1 })
//
// =============================================================================
export const uploadFile = async (endpoint, file, extraFields = {}) => {
  const formData = new FormData()
  formData.append('file', file)

  Object.entries(extraFields).forEach(([key, value]) => {
    formData.append(key, value)
  })

  return api.post(endpoint, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}
