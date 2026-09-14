"use client";

import Link from "next/link";
import Header from "./Header";

export default function Dashboard({ userEmail }: { userEmail: string }) {
    const userName = userEmail.split("@")[0] || "Player";

    return (
        <div className="min-h-screen bg-surface-container-lowest text-on-surface">
            <Header />

            <main className="w-full pt-8 pb-16">
                <div className="max-w-6xl mx-auto px-margin-mobile md:px-margin">
                    {/* Welcome */}
                    <div className="mb-space-xl">
                        <h1 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight mb-space-xs">
                            Welcome back,{" "}
                            <span className="text-primary">{userName}</span>
                        </h1>
                        <p className="font-body-md text-body-md text-on-surface-variant">
                            Ready for your next match? Choose a mode and enter
                            the arena.
                        </p>
                    </div>

                    {/* Main CTA */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mb-space-xl">
                        {/* Play Card */}
                        <div className="lg:col-span-7 p-space-lg md:p-space-xl rounded-xl bg-surface-container-low border border-primary/20 relative overflow-hidden group">
                            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
                            <div className="relative">
                                <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-primary uppercase tracking-widest mb-space-md">
                                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                    <span>Players Online Now</span>
                                </div>
                                <h2 className="font-headline-xl text-headline-xl text-on-surface font-semibold tracking-tight mb-space-xs">
                                    Enter the Arena
                                </h2>
                                <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-lg max-w-xl">
                                    Choose your color, find an opponent, and
                                    play real-time chess with ultra-low latency.
                                </p>
                                <Link
                                    className="inline-flex items-center justify-center gap-space-sm font-title-md text-title-md bg-primary hover:bg-primary-fixed text-on-primary font-semibold px-space-xl py-space-md rounded-lg shadow-[0_0_32px_rgba(212,175,55,0.35)] hover:shadow-[0_0_48px_rgba(212,175,55,0.5)] transition-all"
                                    href="/play"
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        sports_esports
                                    </span>
                                    <span>PLAY NOW</span>
                                </Link>
                            </div>
                        </div>

                        {/* Quick Stats / Practice */}
                        <div className="lg:col-span-5 flex flex-col gap-space-lg">
                            {/* Offline Play */}
                            <div className="p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-primary/30 transition-all flex-1">
                                <div className="flex items-center justify-between mb-space-sm">
                                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary px-space-sm py-space-xs bg-surface-container rounded border border-secondary/20">
                                        Practice
                                    </span>
                                    <span className="material-symbols-outlined text-outline">
                                        psychology
                                    </span>
                                </div>
                                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold mb-space-xs">
                                    Offline Board
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                                    Play locally, analyze positions, and
                                    practice without a clock.
                                </p>
                                <Link
                                    className="inline-flex items-center gap-space-xs font-title-md text-title-md text-primary hover:text-primary-fixed transition-colors"
                                    href="/game"
                                >
                                    <span>Open Board</span>
                                    <span className="material-symbols-outlined text-[18px]">
                                        arrow_forward
                                    </span>
                                </Link>
                            </div>

                            {/* Profile */}
                            <div className="p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-primary/30 transition-all flex-1">
                                <div className="flex items-center justify-between mb-space-sm">
                                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary px-space-sm py-space-xs bg-surface-container rounded border border-primary/20">
                                        Account
                                    </span>
                                    <span className="material-symbols-outlined text-outline">
                                        person
                                    </span>
                                </div>
                                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold mb-space-xs">
                                    Your Profile
                                </h3>
                                <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                                    View your stats, match history, and account
                                    settings.
                                </p>
                                <Link
                                    className="inline-flex items-center gap-space-xs font-title-md text-title-md text-primary hover:text-primary-fixed transition-colors"
                                    href="/profile"
                                >
                                    <span>View Profile</span>
                                    <span className="material-symbols-outlined text-[18px]">
                                        arrow_forward
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Time Controls */}
                    <div className="mb-space-xl">
                        <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-primary uppercase tracking-widest mb-space-md">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span>Quick Match Time Controls</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md">
                            <TimeControlCard
                                time="1 + 0"
                                label="Bullet"
                                icon="electric_bolt"
                            />
                            <TimeControlCard
                                time="3 + 0"
                                label="Blitz"
                                icon="bolt"
                                featured
                            />
                            <TimeControlCard
                                time="3 + 2"
                                label="Blitz"
                                icon="timer"
                            />
                            <TimeControlCard
                                time="10 + 0"
                                label="Rapid"
                                icon="schedule"
                            />
                        </div>
                    </div>

                    {/* Platform Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
                        <InfoCard
                            icon="speed"
                            label="Engine Latency"
                            value="0.8ms"
                            color="text-primary"
                        />
                        <InfoCard
                            icon="security"
                            label="Fair Play"
                            value="Active"
                            color="text-secondary"
                        />
                        <InfoCard
                            icon="verified"
                            label="Protocol"
                            value="V.4.8"
                            color="text-primary"
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}

function TimeControlCard({
    time,
    label,
    icon,
    featured,
}: {
    time: string;
    label: string;
    icon: string;
    featured?: boolean;
}) {
    return (
        <Link
            href="/play"
            className={`p-space-lg rounded-xl border text-center transition-all hover:border-primary/40 group cursor-pointer ${
                featured
                    ? "bg-surface-container-low border-primary/30"
                    : "bg-surface-container-low border-outline-variant/20"
            }`}
        >
            <span
                className={`material-symbols-outlined text-[24px] mb-space-sm block ${featured ? "text-primary" : "text-outline"}`}
            >
                {icon}
            </span>
            <div
                className={`font-title-lg text-title-lg font-bold mb-1 ${featured ? "text-primary" : "text-on-surface"}`}
            >
                {time}
            </div>
            <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                {label}
            </div>
        </Link>
    );
}

function InfoCard({
    icon,
    label,
    value,
    color,
}: {
    icon: string;
    label: string;
    value: string;
    color: string;
}) {
    return (
        <div className="p-space-md rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center gap-space-md">
            <span
                className={`material-symbols-outlined text-[20px] ${color}`}
            >
                {icon}
            </span>
            <div>
                <div className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
                    {label}
                </div>
                <div className={`font-title-md text-title-md font-semibold ${color}`}>
                    {value}
                </div>
            </div>
        </div>
    );
}
