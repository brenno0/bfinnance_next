import { INVALID_EMAIL } from "@/lib/validators/messages/email";
import { REQUIRED_FIELDS } from "@/lib/validators/messages/generics";
import { AT_LEAST_EIGHT_CHARS, AT_LEAST_ONE_NUMBER, AT_LEAST_ONE_SPECIAL_CHAR, CAPITAL_LETTERS } from "@/lib/validators/messages/password";
import { atLeastOneNumber, atLeastOneSpecialCharacter, capitalLetters } from "@/lib/validators/password";
import { z } from "zod";

export const signInValidator = z.object({
    name: z
    .preprocess((val) => (val?.toString() ?? '').trim(), z.string()
      .nonempty(REQUIRED_FIELDS)
      .refine((value) => value.includes(' '), {
        message: "Type your full name.",
      })
    ),
    email: z
    .preprocess((val) => (val?.toString() ?? '').trim(), z.string()
      .nonempty(REQUIRED_FIELDS)
      .email(INVALID_EMAIL)
    ),
      password: z
      .preprocess((val) => (val?.toString() ?? ''), z.string()
        .nonempty(REQUIRED_FIELDS)
        .min(8, { message: AT_LEAST_EIGHT_CHARS })
        .refine((val) => capitalLetters(val), { message: CAPITAL_LETTERS })
        .refine((val) => atLeastOneNumber(val), { message: AT_LEAST_ONE_NUMBER })
        .refine((val) => atLeastOneSpecialCharacter(val), { message: AT_LEAST_ONE_SPECIAL_CHAR })
      ),
  
    confirmPassword: z.preprocess((val) => (val?.toString() ?? ''), z.string().nonempty(REQUIRED_FIELDS)),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords are mismatching",
    path: ["confirmPassword"],
  });