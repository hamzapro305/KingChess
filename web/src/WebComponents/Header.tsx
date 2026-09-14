"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";

const HeaderNavItem = ({ content, href, active, icon }: { content: string; href: string; active?: boolean; icon?: string }) => {
    return (
        <li className="list-none">
            <a
                href={href}
                className={`flex items-center gap-space-xs px-4 py-2 rounded-lg font-title-md text-title-md font-medium transition-all duration-200 ${
                    active
                        ? "text-primary bg-primary/10 border border-primary/25"
                        : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50"
                }`}
            >
                {icon && <span className="material-symbols-outlined text-[18px]">{icon}</span>}
                {content}
            </a>
        </li>
    );
};

const Header = () => {
    const { data: session } = useSession();
    const pathname = usePathname();
    const [profileOpen, setProfileOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setProfileOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const userEmail = session?.user?.email ?? "";
    const userInitial = userEmail.charAt(0).toUpperCase() || "?";

    return (
        <header className="w-full bg-surface-container-lowest/80 backdrop-blur-md border-b border-outline-variant/20 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
            <a href="/" className="flex items-center gap-3 no-underline">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-primary-fixed flex items-center justify-center shadow-lg shadow-primary/20">
                    <span className="material-symbols-outlined text-[24px] text-on-primary">trophy</span>
                </div>
                <div>
                    <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight flex items-center gap-1.5 text-xl leading-none">
                        GRAND<span className="text-primary font-extrabold">MASTER</span>
                    </h1>
                    <p className="font-label-sm text-label-sm text-outline uppercase tracking-widest text-[10px]">Championship Chess</p>
                </div>
            </a>

            <nav className="flex items-center gap-4">
                <ul className="flex items-center gap-2 m-0 p-0">
                    <HeaderNavItem content="Play" href="/play" active={pathname === "/play"} icon="sports_esports" />
                    <HeaderNavItem content="Board" href="/game" active={pathname === "/game"} icon="grid_view" />
                </ul>

                {session?.user && (
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-container-high/50 transition-all duration-200 cursor-pointer"
                        >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-primary-fixed flex items-center justify-center text-sm font-bold text-on-primary">
                                {userInitial}
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-4 h-4 text-outline transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                            </svg>
                        </button>

                        {profileOpen && (
                            <div className="absolute right-0 mt-2 w-64 bg-surface-container-low border border-outline-variant/30 rounded-xl shadow-2xl shadow-black/40 overflow-hidden">
                                <div className="px-4 py-4 border-b border-outline-variant/20">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-primary-fixed flex items-center justify-center text-lg font-bold text-on-primary shrink-0">
                                            {userInitial}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-on-surface truncate">
                                                {session.user.name ?? userEmail.split("@")[0]}
                                            </p>
                                            <p className="text-xs text-outline truncate">{userEmail}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="py-1">
                                    <a
                                        href="/profile"
                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60 transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-[18px]">person</span>
                                        Profile
                                    </a>
                                    <button
                                        onClick={() => signOut({ callbackUrl: "/" })}
                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-error hover:text-error hover:bg-surface-container-high/60 transition-colors cursor-pointer"
                                    >
                                        <span className="material-symbols-outlined text-[18px]">logout</span>
                                        Sign out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
