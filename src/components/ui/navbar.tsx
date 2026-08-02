"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CircleUserRound, LogOut, AlertTriangle } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function Navbar() {
    const [logoutOpen, setLogoutOpen] = useState(false);
    const router = useRouter();

    const handleLogout = () => {
        localStorage.clear();
        setLogoutOpen(false);
        router.push("/login");
    };

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="text-2xl font-extrabold tracking-tight"
                    >
                        <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                            Social App
                        </span>
                    </Link>

                    {/* Actions */}
                    <div className="flex items-center gap-3">

                        <Link
                            href="/profile"
                            className="cursor-pointer flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 transition hover:bg-slate-200"
                        >
                            <CircleUserRound size={24} />
                        </Link>

                        <button
                            onClick={() => setLogoutOpen(true)}
                            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-100"
                        >
                            <LogOut size={20} />
                        </button>

                    </div>

                </div>
            </header>

            {/* Logout Confirmation Dialog */}
            <Dialog open={logoutOpen} onOpenChange={setLogoutOpen}>
                <DialogContent className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-0 shadow-2xl sm:max-w-md">

                    {/* Header */}
                    <div className="bg-gradient-to-r from-slate-700 to-slate-900 px-8 py-6 text-white">
                        <DialogHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                                    <LogOut size={20} className="text-white" />
                                </div>
                                <div>
                                    <DialogTitle className="text-2xl font-bold">
                                        Log Out
                                    </DialogTitle>
                                    <DialogDescription className="mt-1 text-slate-300">
                                        You will be redirected to the login page.
                                    </DialogDescription>
                                </div>
                            </div>
                        </DialogHeader>
                    </div>

                    {/* Body */}
                    <div className="px-8 py-6">
                        <p className="text-slate-600 leading-relaxed">
                            Are you sure you want to log out? Your session will be cleared.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <Button
                                variant="outline"
                                onClick={() => setLogoutOpen(false)}
                                className="h-11 rounded-xl px-6"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleLogout}
                                className="h-11 rounded-xl bg-gradient-to-r from-slate-700 to-slate-900 px-6 text-white hover:from-slate-800 hover:to-black"
                            >
                                Yes, Log Out
                            </Button>
                        </div>
                    </div>

                </DialogContent>
            </Dialog>
        </>
    );
}