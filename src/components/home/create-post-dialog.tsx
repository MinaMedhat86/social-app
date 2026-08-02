"use client";

import { Loader2, FileText, AlignLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { postSchema, PostSchema } from "@/src/schemas/post.schema";
import { useAddPost } from "@/src/hooks/useAddPost";

interface CreatePostDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function CreatePostDialog({
    open,
    onOpenChange,
}: CreatePostDialogProps) {

    const { mutate, isPending } = useAddPost();

    const form = useForm<PostSchema>({
        resolver: zodResolver(postSchema),
        defaultValues: {
            title: "",
            description: "",
            // user_id: localStorage.getItem("user_id") || ""
        },
    });

    const {
        handleSubmit,
        control,
        reset,
    } = form;

    const onSubmit = (values: PostSchema) => {
        const userId = localStorage.getItem("userId");
        
        if (!userId) {
            toast.error("User ID not found. Please log in again.");
            return;
        }

        const payload = {
            ...values,
            user_id: userId
        };

        mutate(payload, {
            onSuccess: () => {
                reset();
                onOpenChange(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-0 shadow-2xl sm:max-w-xl">

                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-8 py-6 text-white">

                    <DialogHeader>
                        <DialogTitle className="text-3xl font-bold">
                            Create New Post
                        </DialogTitle>

                        <DialogDescription className="mt-2 text-blue-100">
                            Share your thoughts with everyone.
                        </DialogDescription>
                    </DialogHeader>

                </div>

                <Form {...form}>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6 p-8"
                    >

                        <FormField
                            control={control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>

                                    <FormLabel>Title</FormLabel>

                                    <FormControl>
                                        <div className="relative">

                                            <FileText
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            />

                                            <Input
                                                placeholder="Enter post title"
                                                className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-11 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                                {...field}
                                            />

                                        </div>
                                    </FormControl>

                                    <FormMessage className="text-red-500" />

                                </FormItem>
                            )}
                        />

                        <FormField
                            control={control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>

                                    <FormLabel>Post</FormLabel>

                                    <FormControl>

                                        <div className="relative">

                                            <AlignLeft
                                                size={18}
                                                className="absolute left-4 top-5 text-slate-400"
                                            />

                                            <Textarea
                                                rows={7}
                                                placeholder="What's on your mind?"
                                                className="resize-none rounded-xl border-slate-200 bg-slate-50 pl-11 pt-4 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                                {...field}
                                            />

                                        </div>

                                    </FormControl>

                                    <FormMessage className="text-red-500" />

                                </FormItem>
                            )}
                        />

                        <div className="flex justify-end gap-3">

                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                                className="h-11 rounded-xl px-6"
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                disabled={isPending}
                                className="h-11 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6"
                            >
                                {isPending ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Publishing...
                                    </>
                                ) : (
                                    "Publish Post"
                                )}
                            </Button>

                        </div>

                    </form>

                </Form>

            </DialogContent>
        </Dialog>
    );
}