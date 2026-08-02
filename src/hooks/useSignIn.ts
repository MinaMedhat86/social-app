import { useMutation } from "@tanstack/react-query";
import { authService } from "@/src/services/auth.service";
import { LoginPayload } from "@/src/types";
import { toast } from "sonner";

export const useSignIn = () => {
    return useMutation({
        mutationFn: (payload: LoginPayload) =>
            authService.signIn(payload),

    });

};