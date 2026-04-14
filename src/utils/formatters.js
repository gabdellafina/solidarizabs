import { format, parseISO, differenceInYears } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)

export const formatDate = (dateStr) => {
  try {
    return format(parseISO(dateStr), 'dd/MM/yyyy', { locale: ptBR })
  } catch {
    return dateStr
  }
}

export const formatDateLong = (dateStr) => {
  try {
    return format(parseISO(dateStr), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })
  } catch {
    return dateStr
  }
}

/**
 * Formata telefone: (XX)XXXXX-XXXX
 * Aceita no máximo 11 dígitos
 */
export const formatPhone = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 11)

  if (digits.length === 0) return ''
  if (digits.length <= 2) return `(${digits}`
  if (digits.length <= 7) return `(${digits.slice(0, 2)})${digits.slice(2)}`
  return `(${digits.slice(0, 2)})${digits.slice(2, 7)}-${digits.slice(7)}`
}

/**
 * Formata CNPJ: XX.XXX.XXX/XXXX-XX
 * Aceita no máximo 14 dígitos
 */
export const formatCNPJ = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 14)

  if (digits.length <= 2) return digits
  if (digits.length <= 5) return `${digits.slice(0, 2)}.${digits.slice(2)}`
  if (digits.length <= 8) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`
  if (digits.length <= 12) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`
  return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12)}`
}

/**
 * Calcula a idade a partir de uma data string
 */
export const getAge = (dateStr) => {
  try {
    return differenceInYears(new Date(), parseISO(dateStr))
  } catch {
    return 0
  }
}

/**
 * Gera URL de foto aleatória para ONGs novas (mock)
 */
export const generateOngPhoto = (id) =>
  `https://picsum.photos/seed/ong${id}-${Date.now()}/400/300`
