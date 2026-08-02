import { useQuery } from "@tanstack/react-query"
import { getAllPosts } from "@/src/services/posts.services"

export const useGetAllPosts = () => {
    return useQuery({
        queryKey: ["posts"],
        queryFn: getAllPosts,
    })
}