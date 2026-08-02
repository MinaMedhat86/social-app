import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addPost } from "@/src/services/posts.services";
import { toast } from "sonner";

export const useAddPost = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addPost,
        onSuccess: () => {

            // Invalidate the posts query to trigger a refetch
            queryClient.invalidateQueries({ queryKey: ["posts"] });
            toast.success("Post added successfully");

        },
        onError: (error) => {
            toast.error(error.message)
            console.error(error);
        },
    });
};