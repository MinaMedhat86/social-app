import { useMutation } from "@tanstack/react-query";
import { authService } from "@/src/services/auth.service";
import { SignUpPayload } from "@/src/types";

export const useSignUp = () => {
    return useMutation({
        mutationFn: (payload: SignUpPayload) =>
            authService.signUp(payload),

    });

};