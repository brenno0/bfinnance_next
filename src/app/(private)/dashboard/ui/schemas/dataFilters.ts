import z from "zod";

export const dataFiltersSchema = z.object({
    bank:z.string().optional().nullable(),
    amount:z.string().optional().nullable(),
    startDate:z.date().optional().nullable(),
    finalDate:z.date().optional().nullable(),
})