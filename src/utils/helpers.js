import { CATEGORIAS } from './constants'

export const getCategoriaStyle = (categoria) =>
  CATEGORIAS.find((c) => c.nome === categoria)?.cor || 'bg-gray-100 text-gray-800 border-gray-200'

export const getCategoriaBg = (categoria) =>
  CATEGORIAS.find((c) => c.nome === categoria)?.corBg || 'bg-gray-50'

export const pct = (arrecadado, meta) =>
  meta > 0 ? Math.min(100, Math.round((arrecadado / meta) * 100)) : 0

export const slugify = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const getInitials = (name) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
