import { z } from 'zod'

export const ongStep1Schema = z.object({
  nomeOng: z
    .string()
    .min(3, 'Nome da ONG deve ter no mínimo 3 caracteres'),
  responsavel: z
    .string()
    .min(1, 'Nome do responsável é obrigatório')
    .refine(
      (val) => val.trim().split(/\s+/).length >= 2,
      'Informe nome e sobrenome do responsável'
    ),
  emailInst: z
    .string()
    .min(1, 'E-mail é obrigatório')
    .email('E-mail inválido'),
  telefone: z
    .string()
    .min(1, 'Telefone é obrigatório')
    .refine((val) => {
      const digits = val.replace(/\D/g, '')
      return digits.length >= 10 && digits.length <= 11
    }, 'Telefone inválido (10 ou 11 dígitos)'),
  cidade: z
    .string()
    .min(1, 'Selecione uma cidade'),
  tipoCausa: z
    .string()
    .min(1, 'Selecione um tipo de causa'),
})

export const ongStep2Schema = z.object({
  cnpj: z
    .string()
    .min(1, 'CNPJ é obrigatório')
    .refine((val) => {
      const digits = val.replace(/\D/g, '')
      return digits.length === 14
    }, 'CNPJ deve ter 14 dígitos'),
  endereco: z
    .string()
    .min(5, 'Endereço deve ter no mínimo 5 caracteres'),
  descricao: z
    .string()
    .min(20, 'Descrição deve ter no mínimo 20 caracteres'),
})

export const ongStep3Schema = z.object({
  pixTipo: z
    .string()
    .min(1, 'Selecione o tipo de chave'),
  pixChave: z
    .string()
    .min(5, 'Chave Pix é obrigatória'),
  senha: z
    .string()
    .min(8, 'A senha deve ter no mínimo 8 caracteres'),
  dataCriacao: z
    .string()
    .min(1, 'Data de criação é obrigatória'),
  termos: z
    .boolean()
    .refine((val) => val === true, 'Você deve aceitar os termos'),
})
