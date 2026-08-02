import { PostSchema } from "../schemas/post.schema"
import { PostsResponse } from "../types"
import { api } from "./api"


// --------------- Get All Posts --------------------
export const getAllPosts = async () => {
    const response = await api.get<PostsResponse>('/posts')
    return response.data
}


// ------------- add post --------------------
export const addPost = async (payload: PostSchema) => {
    const response = await api.post('/posts', payload)
    return response
}


// ------------- update post --------------------
export const updatePost = async ({ id, payload }: { id: number; payload: { title: string; description: string } }) => {
    const response = await api.put(`/posts/${id}`, payload)
    return response
}


// ------------- delete post --------------------
export const deletePost = async (id: number) => {
    const response = await api.delete(`/posts/${id}`)
    return response
}


// ------------- get user posts --------------------
export const getUserPosts = async (userId: string | number) => {
    const response = await api.get<PostsResponse>(`/posts/userPosts/${userId}`)
    return response.data
}

