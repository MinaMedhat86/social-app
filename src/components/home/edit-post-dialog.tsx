"use client";

import { useEffect } from "react";
import { Loader2, FileText, AlignLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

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

import { useUpdatePost } from "@/src/hooks/useUpdatePost";

const editPostSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, "Title must be at least 3 characters")
        .max(200, "Title must be less than 200 characters"),
    description: z
        .string()
        .trim()
        .min(5, "Description must be at least 5 characters")
        .max(400, "Description must be less than 400 characters"),
});

type EditPostSchema = z.infer<typeof editPostSchema>;

interface EditPostDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    postId: number;
    initialTitle: string;
    initialDescription: string;
}

export default function EditPostDialog({
    open,
    onOpenChange,
    postId,
    initialTitle,
    initialDescription,
}: EditPostDialogProps) {

    const { mutate, isPending } = useUpdatePost();

    const form = useForm<EditPostSchema>({
        resolver: zodResolver(editPostSchema),
        defaultValues: {
            title: initialTitle,
            description: initialDescription,
        },
    });

    // Reset form values whenever the dialog opens with new post data
    useEffect(() => {
        if (open) {
            form.reset({ title: initialTitle, description: initialDescription });
        }
    }, [open, initialTitle, initialDescription, form]);

    const { handleSubmit, control, reset } = form;

    const onSubmit = (values: EditPostSchema) => {
        mutate(
            { id: postId, payload: values },
            {
                onSuccess: () => {
                    reset();
                    onOpenChange(false);
                },
            }
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-0 shadow-2xl sm:max-w-xl">

                <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-8 py-6 text-white">
                    <DialogHeader>
                        <DialogTitle className="text-3xl font-bold">
                            Edit Post
                        </DialogTitle>
                        <DialogDescription className="mt-2 text-emerald-100">
                            Make changes to your post below.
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
                                                className="h-12 rounded-xl border-slate-200 bg-slate-50 pl-11 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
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
                                                className="resize-none rounded-xl border-slate-200 bg-slate-50 pl-11 pt-4 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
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
                                className="h-11 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-6"
                            >
                                {isPending ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    "Save Changes"
                                )}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
