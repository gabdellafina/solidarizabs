import { z } from 'zod'

export const campanhaSchema = z.object({
  titulo: z
    .string()
    .min(3, 'Título deve ter no mínimo 3 caracteres'),
  descricao: z
    .string()
    .min(10, 'Descrição deve ter no mínimo 10 caracteres'),
  meta: z
    .coerce
    .number({ invalid_type_error: 'Valor inválido' })
    .positive('A meta deve ser maior que zero'),
})
