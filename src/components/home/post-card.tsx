"use client";

import { useState } from "react";
import { MoreHorizontal, UserCircle2, Pencil, Trash2, AlertTriangle, Loader2 } from "lucide-react";
import { useDeletePost } from "@/src/hooks/useDeletePost";
import EditPostDialog from "./edit-post-dialog";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface PostCardProps {
    postId: number;
    name: string;
    title: string;
    content: string;
    createdAt: string;
    isOwner?: boolean;
}

export default function PostCard({
    postId,
    name,
    title,
    content,
    createdAt,
    isOwner = false,
}: PostCardProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    const { mutate: deletePost, isPending: isDeleting } = useDeletePost();

    const handleConfirmDelete = () => {
        deletePost(postId, {
            onSuccess: () => setDeleteOpen(false),
        });
    };

    return (
        <>
            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-lg">

                {/* Header */}
                <div className="flex items-start justify-between">

                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                            <UserCircle2 size={38} className="text-slate-500" />
                        </div>

                        <div>
                            <h2 className="text-base font-bold text-slate-900">{name}</h2>
                            <p className="text-sm text-slate-500">{createdAt}</p>
                        </div>
                    </div>

                    {/* Owner actions menu */}
                    {isOwner && (
                        <div className="relative">
                            <button
                                onClick={() => setMenuOpen((prev) => !prev)}
                                className="rounded-full p-2 transition hover:bg-slate-100"
                            >
                                <MoreHorizontal size={20} />
                            </button>

                            {menuOpen && (
                                <>
                                    {/* Overlay to close menu on outside click */}
                                    <div
                                        className="fixed inset-0 z-10"
                                        onClick={() => setMenuOpen(false)}
                                    />
                                    <div className="absolute right-0 top-10 z-20 w-44 rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                                        <button
                                            onClick={() => {
                                                setEditOpen(true);
                                                setMenuOpen(false);
                                            }}
                                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                                        >
                                            <Pencil size={15} />
                                            Edit Post
                                        </button>
                                        <button
                                            onClick={() => {
                                                setDeleteOpen(true);
                                                setMenuOpen(false);
                                            }}
                                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50"
                                        >
                                            <Trash2 size={15} />
                                            Delete Post
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>

                {/* Title */}
                {title && (
                    <h3 className="mt-4 text-base font-semibold text-slate-800">{title}</h3>
                )}

                {/* Content */}
                <div className="mt-3">
                    <p className="whitespace-pre-wrap text-[15px] leading-7 text-slate-700">
                        {content}
                    </p>
                </div>

            </article>

            {/* Edit Dialog */}
            <EditPostDialog
                open={editOpen}
                onOpenChange={setEditOpen}
                postId={postId}
                initialTitle={title}
                initialDescription={content}
            />

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
                <DialogContent className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-0 shadow-2xl sm:max-w-md">

                    {/* Red header strip */}
                    <div className="bg-gradient-to-r from-red-500 to-rose-600 px-8 py-6 text-white">
                        <DialogHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                                    <AlertTriangle size={20} className="text-white" />
                                </div>
                                <div>
                                    <DialogTitle className="text-2xl font-bold">
                                        Delete Post
                                    </DialogTitle>
                                    <DialogDescription className="mt-1 text-red-100">
                                        This action cannot be undone.
                                    </DialogDescription>
                                </div>
                            </div>
                        </DialogHeader>
                    </div>

                    {/* Body */}
                    <div className="px-8 py-6">
                        <p className="text-slate-600 leading-relaxed">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-slate-800">"{title}"</span>?
                            This will permanently remove the post and all its data.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <Button
                                variant="outline"
                                onClick={() => setDeleteOpen(false)}
                                disabled={isDeleting}
                                className="h-11 rounded-xl px-6"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleConfirmDelete}
                                disabled={isDeleting}
                                className="h-11 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 px-6 text-white hover:from-red-600 hover:to-rose-700"
                            >
                                {isDeleting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Deleting...
                                    </>
                                ) : (
                                    "Yes, Delete"
                                )}
                            </Button>
                        </div>
                    </div>

                </DialogContent>
            </Dialog>
        </>
    );
}