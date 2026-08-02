import { LoginPayload, LoginResponse, SignUpPayload, SignUpResponse } from "../types";

const BASE_URL = "https://social-app-chi-ashen.vercel.app";


export const authService = {
    async signIn(payload: LoginPayload): Promise<LoginResponse> {
        const response = await fetch(`${BASE_URL}/api/auth/signin`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const data: LoginResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        return data;
    },

    async signUp(payload: SignUpPayload): Promise<SignUpResponse> {
        const response = await fetch(`${BASE_URL}/api/auth/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const data: SignUpResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Sign Up failed");
        }

        return data;
    },
};

