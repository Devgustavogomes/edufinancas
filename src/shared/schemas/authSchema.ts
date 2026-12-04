import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Informe um nome valido.'),
  email: z.string().trim().toLowerCase().email('Informe um e-mail valido.'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres.')
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Informe um e-mail valido.'),
  password: z.string().min(1, 'Informe a senha.')
});
