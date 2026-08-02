import { useQuery } from "@tanstack/react-query";
import { getUserPosts } from "@/src/services/posts.services";

export const useGetUserPosts = (userId: string | number | null) => {
    return useQuery({
        queryKey: ["posts", "user", userId],
        queryFn: () => getUserPosts(userId!),
        enabled: !!userId,
    });
};
