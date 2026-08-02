// schemas/login.schema.ts

import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .min(1, "Email is required")
        .email("Please enter a valid email address."),


    password: z
        .string()
        .min(1, "password is required")
    //     .regex(
    //         /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
    //         "Invalid email or password."
    // ),
});

export type LoginSchema = z.infer<typeof loginSchema>;