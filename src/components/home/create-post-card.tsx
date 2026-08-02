"use client";

import { CirclePlus, UserCircle2 } from "lucide-react";

interface CreatePostCardProps {
    onClick?: () => void;
}

export default function CreatePostCard({
    onClick,
}: CreatePostCardProps) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">

            <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                    <UserCircle2
                        size={36}
                        className="text-slate-500"
                    />
                </div>

                <button
                    onClick={onClick}
                    className="flex h-12 flex-1 items-center rounded-full border border-slate-200 bg-slate-50 px-5 text-left text-sm text-slate-500 transition hover:bg-slate-100"
                >
                    What's on your mind?
                </button>

            </div>

            <div className="my-5 border-t border-slate-100" />

            <button
                onClick={onClick}
                className="flex cursor-pointer h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 font-semibold text-white transition hover:scale-[1.01] hover:shadow-lg active:scale-[0.99]"
            >
                <CirclePlus size={20} />
                Create Post
            </button>

        </div>
    );
}