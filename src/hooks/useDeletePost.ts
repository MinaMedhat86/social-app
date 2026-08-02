import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "@/src/services/posts.services";
import { toast } from "sonner";

export const useDeletePost = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deletePost,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] });
            toast.success("Post deleted successfully");
        },
        onError: (error: Error) => {
            toast.error(error.message);
            console.error(error);
        },
    });
};
