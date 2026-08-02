import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePost } from "@/src/services/posts.services";
import { toast } from "sonner";

export const useUpdatePost = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updatePost,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] });
            toast.success("Post updated successfully");
        },
        onError: (error: Error) => {
            toast.error(error.message);
            console.error(error);
        },
    });
};
