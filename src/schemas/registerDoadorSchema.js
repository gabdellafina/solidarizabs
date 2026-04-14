import { z } from 'zod'
import { differenceInYears, parseISO } from 'date-fns'

export const registerDoadorSchema = z.object({
  nome: z
    .string()
    .min(1, 'Nome é obrigatório')
    .refine(
      (val) => val.trim().split(/\s+/).length >= 2,
      'Informe nome e sobrenome'
    ),
  email: z
    .string()
    .min(1, 'E-mail é obrigatório')
    .email('E-mail inválido'),
  senha: z
    .string()
    .min(8, 'A senha deve ter no mínimo 8 caracteres'),
  nascimento: z
    .string()
    .min(1, 'Data de nascimento é obrigatória')
    .refine((val) => {
      try {
        const age = differenceInYears(new Date(), parseISO(val))
        return age >= 16
      } catch {
        return false
      }
    }, 'Você precisa ter pelo menos 16 anos'),
  termos: z
    .boolean()
    .refine((val) => val === true, 'Você deve aceitar os termos'),
})
