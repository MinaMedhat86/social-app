"use client";

import { useEffect, useState } from "react";
import { Circle, UserCircle2, FileText, User } from "lucide-react";
import { useGetUserPosts } from "@/src/hooks/useGetUserPosts";
import PostCard from "@/src/components/home/post-card";
import { Card, CardContent } from "@/components/ui/card";

export default function ProfilePage() {
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        setUserId(localStorage.getItem("userId"));
    }, []);

    const { data, error, isLoading } = useGetUserPosts(userId);

    // Support both { message, data: [...] } and array structures
    const posts =  data?.data|| (Array.isArray(data) ? data : []);
    const userName = posts[0]?.name || "User Profile";

    return (
        <main className="min-h-screen bg-slate-100 py-8">
            <div className="mx-auto max-w-2xl space-y-6 px-4">

                {/* Profile Info Card */}
                <Card className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-8 py-8 text-white">
                        <div className="flex items-center gap-5">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-inner">
                                <UserCircle2 size={64} className="text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">{userName}</h1>
                                <p className="mt-1 text-sm text-blue-100 flex items-center gap-1.5 opacity-90">
                                    <User size={14} /> ID: {userId || "—"}
                                </p>
                            </div>
                        </div>
                    </div>

                    <CardContent className="flex items-center justify-around p-5 bg-slate-50/50">
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                <FileText size={14} /> Total Posts
                            </div>
                            <p className="mt-1 text-2xl font-extrabold text-slate-900">
                                {isLoading ? "..." : posts.length}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* User's Posts Section */}
                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-slate-900 px-1">Your Posts</h2>

                    {isLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <Circle size={36} className="animate-spin text-blue-600" />
                        </div>
                    ) : error ? (
                        <div className="rounded-2xl bg-red-50 p-6 text-center text-sm font-medium text-red-600 border border-red-200">
                            Failed to load user posts.
                        </div>
                    ) : posts.length === 0 ? (
                        <div className="rounded-2xl bg-white p-8 text-center text-slate-500 border border-slate-200">
                            You haven't created any posts yet.
                        </div>
                    ) : (
                        posts.map((post: any) => (
                            <PostCard
                                key={post.post_id}
                                postId={post.post_id}
                                name={post.name}
                                title={post.title}
                                content={post.description}
                                createdAt="2 hours ago"
                                isOwner={true}
                            />
                        ))
                    )}
                </div>

            </div>
        </main>
    );
}
