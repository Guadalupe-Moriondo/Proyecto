import * as yup from 'yup';

export const updateUserSchema = yup.object({
  nombre: yup.string().max(100).optional(),
  email: yup.string().email('Email inválido').optional(),
  password: yup.string().min(6).optional(),
  rol: yup.string().oneOf(['admin', 'user']).optional(),
});

export type UpdateUserDto = yup.InferType<typeof updateUserSchema>;
