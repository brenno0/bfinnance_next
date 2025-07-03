import { z as zod } from 'zod';

export const firstStepSchema = zod.object({
    email: zod.string().email({ message:"E-mail inválido" }),
})


export const secondStepSchema = zod.object({
    otpToken: zod.string().length(6),
})

export const thirdStepSchema = zod.object({
  password: zod
    .string()
    .min(8, { message: "Sua senha deve conter ao menos 8 caracteres" })
    .refine((val) => /[A-Z]/.test(val), {
      message: "A senha deve conter ao menos uma letra maiúscula",
    })
    .refine((val) => /[0-9]/.test(val), {
      message: "A senha deve conter ao menos um número",
    })
    .refine((val) => /[!@#$%^&*(),.?":{}|<>]/.test(val), {
      message: "A senha deve conter ao menos um caractere especial",
    }),

  repeatPassword: zod.string(),

}).refine((data) => data.password === data.repeatPassword, {
  message: "As senhas devem ser iguais",
  path: ["repeatPassword"],
});
