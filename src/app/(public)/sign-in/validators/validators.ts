import { REQUIRED_FIELDS } from "@/lib/validators/messages/generics";
import { z } from "zod";

export const signInValidator = z.object({
    email:z.string().nonempty(REQUIRED_FIELDS).email("Invalid e-mail"),
    password:z.string().nonempty(REQUIRED_FIELDS),
})