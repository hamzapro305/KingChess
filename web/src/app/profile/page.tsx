"use client";

import { useSession, signOut } from "next-auth/react";
import Header from "@/WebComponents/Header";

export default function ProfilePage() {
    const { data: session } = useSession();

    const email = session?.user?.email ?? "";
    const displayName = session?.user?.name ?? email.split("@")[0];
    const initial = email.charAt(0).toUpperCase() || "?";

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
            <Header />

            <main className="flex-1 flex items-center justify-center p-4">
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-10 backdrop-blur-md w-full max-w-md">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-3xl font-bold text-slate-950 mb-4">
                            {initial}
                        </div>
                        <h1 className="text-xl font-bold text-white">{displayName}</h1>
                        <p className="text-sm text-slate-400 mt-1">{email}</p>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between bg-slate-800/40 border border-slate-700/40 rounded-xl px-4 py-3">
                            <span className="text-sm text-slate-400">Email</span>
                            <span className="text-sm text-white font-medium">{email}</span>
                        </div>
                        <div className="flex items-center justify-between bg-slate-800/40 border border-slate-700/40 rounded-xl px-4 py-3">
                            <span className="text-sm text-slate-400">Display Name</span>
                            <span className="text-sm text-white font-medium">{displayName}</span>
                        </div>
                        <div className="flex items-center justify-between bg-slate-800/40 border border-slate-700/40 rounded-xl px-4 py-3">
                            <span className="text-sm text-slate-400">Account Type</span>
                            <span className="text-sm text-emerald-400 font-medium">Player</span>
                        </div>
                    </div>

                    <button
                        onClick={() => signOut({ callbackUrl: "/login" })}
                        className="mt-8 w-full py-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 hover:bg-rose-500/20 text-sm font-medium transition-all duration-200 cursor-pointer"
                    >
                        Sign out
                    </button>
                </div>
            </main>
        </div>
    );
}
