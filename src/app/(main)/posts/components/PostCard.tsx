"use client"

import CreatePostCard from "@/src/components/home/create-post-card";
import CreatePostDialog from "@/src/components/home/create-post-dialog";
import PostCard from "@/src/components/home/post-card";
import { useGetAllPosts } from "@/src/hooks/getAllPosts";
import { Circle } from "lucide-react";
import { useState } from "react";

export default function PostCardd() {
    const { data, error, isLoading } = useGetAllPosts();
    const [open, setOpen] = useState(false);
    if (isLoading) return <>
        <div className="flex items-center justify-center h-full">
            <Circle size={40} className="animate-spin" />

        </div>
    </>
    if (error) return <>error</>

    console.log(data);


    return <>

        <CreatePostCard
            onClick={() => setOpen(true)}

        />
        <CreatePostDialog
            open={open}
            onOpenChange={setOpen}
        />
        {data?.map((post) => {
            return (
                <PostCard
                    key={post.post_id}
                    postId={post.post_id}
                    name={post?.name}
                    title={post?.title}
                    content={post?.description}
                    createdAt="2 hours ago"
                    isOwner={Number(localStorage.getItem("userId")) === post?.user_id}
                />
            )
        })}
    </>
}