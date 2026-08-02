export interface LoginPayload {
    email: string;
    password: string;
}

export interface LoginResponse {
    message: string;
    userId: number;
}

export interface SignUpPayload {
    name: string;
    email: string;
    password: string;
}

export interface SignUpResponse {
    message: string;
    data: {
        name: string;
        email: string;
        password: string;
    };
}

export interface Post {
    post_id: number;
    title: string;
    description: string;
    name: string;
    user_id: number;
}

export interface PostsResponse {
    message: string;
    data: Post[];
}