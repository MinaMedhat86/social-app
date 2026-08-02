// src/services/api.ts

const BASE_URL = "https://social-app-chi-ashen.vercel.app/api";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface RequestOptions {
  endpoint: string;
  method?: HttpMethod;
  body?: unknown;
  headers?: HeadersInit;
}

async function request<T>({
  endpoint,
  method = "GET",
  body,
  headers,
}: RequestOptions): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    let errorMessage = "Something went wrong";

    try {
      const error = await response.json();
      errorMessage = error.message || errorMessage;
    } catch {
      // Ignore parsing errors
    }

    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  get<T>(endpoint: string, headers?: HeadersInit) {
    return request<T>({
      endpoint,
      method: "GET",
      headers,
    });
  },

  post<T>(endpoint: string, body?: unknown, headers?: HeadersInit) {
    return request<T>({
      endpoint,
      method: "POST",
      body,
      headers,
    });
  },

  put<T>(endpoint: string, body?: unknown, headers?: HeadersInit) {
    return request<T>({
      endpoint,
      method: "PUT",
      body,
      headers,
    });
  },

  patch<T>(endpoint: string, body?: unknown, headers?: HeadersInit) {
    return request<T>({
      endpoint,
      method: "PATCH",
      body,
      headers,
    });
  },

  delete<T>(endpoint: string, headers?: HeadersInit) {
    return request<T>({
      endpoint,
      method: "DELETE",
      headers,
    });
  },
};