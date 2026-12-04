import { z } from 'zod';

export const createTransactionSchema = z.object({
  description: z.string().trim().min(1, 'Informe uma descricao para o lancamento.'),
  amount: z.coerce.number().positive('O valor deve ser maior que zero.'),
  kind: z.enum(['expense', 'income'], { message: 'Tipo de lancamento invalido.' }),
  category: z.string().trim().min(1).default('Outros'),
  date: z.string().trim().optional()
});

export const updateTransactionSchema = createTransactionSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo para atualizar.'
  });
