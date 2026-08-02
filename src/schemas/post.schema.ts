import { z } from "zod";

export const postSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, "Title must be at least 3 characters")
        .max(200, "Title must be less than 200 characters"),

    description: z
        .string()
        .trim()
        .min(5, "Description must be at least 5 characters")
        .max(400, "Description must be less than 400 characters"),
    user_id: z.string().optional()
});

export type PostSchema = z.infer<typeof postSchema>;