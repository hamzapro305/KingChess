import Link from "next/link";

export default function LandingPage() {
    return (
        <div className="bg-surface-container-lowest text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
            {/* ── HEADER ── */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(0,0,0,0.4)]">
                <div className="h-20 w-full px-margin flex items-center justify-between">
                    <div className="flex items-center gap-space-lg">
                        <Link
                            className="flex items-center gap-space-sm group"
                            href="/play"
                        >
                            <img
                                alt="Grandmaster logo"
                                className="h-8 w-auto object-contain"
                                src="https://lh3.googleusercontent.com/aida/AEtjO1XSHcXySEDgU6lQwTunWEMa5lMLcsTu9rI3bbypEIXgn0ndFvsbHCvDgF5UoYqBo-IR1yHE89aXrKH_NJ28PEYLG_zOGVqN6ekJlnnNyf3Gj50uT6zp01gs7X7WLEU4EpVJTKm9L9bxBYx4O8fqrZaeNlvDDfLO4Rw5sfPQOGuJY04b36DErNYWmNhjEmFKCLkQG1XGRp_No8ys3wsu4x8leZzE_LlF9thGwvOVxnnlkNTzl6fTrnTdho31"
                            />
                            <div className="flex flex-col">
                                <span className="font-title-lg text-title-lg tracking-wider text-on-surface uppercase">
                                    GRANDMASTER
                                </span>
                                <span className="font-label-sm text-label-sm uppercase tracking-widest text-outline">
                                    Championship Precision
                                </span>
                            </div>
                        </Link>
                        <div className="h-6 w-px bg-surface-container-highest hidden xl:block" />
                        <nav className="hidden lg:flex items-center gap-space-lg">
                            <Link
                                className="transition-colors uppercase tracking-wider text-primary font-title-md text-title-md font-semibold"
                                href="/play"
                            >
                                Arena
                            </Link>
                            <a className="font-title-md text-title-md text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-wider" href="#about">About</a>
                            <a className="font-title-md text-title-md text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-wider" href="#features">Features</a>
                            <a className="font-title-md text-title-md text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-wider" href="#fair-play">Fair Play</a>
                            <a className="font-title-md text-title-md text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-wider" href="#tournaments">Tournaments</a>
                            <a className="font-title-md text-title-md text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-wider" href="#download">App</a>
                            <a className="font-title-md text-title-md text-on-surface-variant hover:text-on-surface transition-colors uppercase tracking-wider" href="#faq">FAQ</a>
                        </nav>
                    </div>
                    <div className="flex items-center gap-space-md">
                        <Link
                            className="font-title-md text-title-md text-on-surface-variant hover:text-on-surface transition-colors tracking-wide px-space-md py-space-sm hidden sm:inline-block"
                            href="/login"
                        >
                            Member Sign In
                        </Link>
                        <Link
                            className="inline-flex items-center justify-center font-title-md text-title-md bg-primary-container hover:bg-primary text-on-primary-container px-space-lg py-space-sm rounded-lg transition-all tracking-wider shadow-[0_0_24px_rgba(212,175,55,0.2)] hover:shadow-[0_0_32px_rgba(212,175,55,0.35)]"
                            href="/play"
                        >
                            ENTER ARENA
                        </Link>
                    </div>
                </div>
            </header>

            {/* ── MAIN ── */}
            <main className="w-full pt-20 bg-surface-container-lowest min-h-screen">
                <div className="flex flex-col w-full">
                    {/* Top Ambient Glow */}
                    <div className="relative w-full overflow-hidden">
                        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-primary/10 via-primary/3 to-transparent blur-3xl pointer-events-none -z-10" />

                        {/* ── 1. HERO SECTION ── */}
                        <section className="relative w-full px-margin-mobile md:px-margin pt-space-lg md:pt-space-xl pb-space-xl">
                            <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
                                {/* Eyebrow Badge */}
                                <div className="inline-flex items-center gap-space-sm px-space-md py-space-xs rounded-full bg-surface-container-low border border-primary/20 shadow-[0_0_20px_rgba(212,175,55,0.08)] mb-space-lg">
                                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed">
                                        SANCTIONED GRANDMASTER TOURNAMENT INFRASTRUCTURE
                                    </span>
                                </div>

                                {/* Hero Headline */}
                                <h1 className="font-headline-xl text-headline-xl md:text-[56px] md:leading-[64px] text-on-surface tracking-tight max-w-4xl font-semibold mb-space-md">
                                    The Precision of Royalty.
                                    <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-fixed to-on-surface">
                                        The Speed of Modern Mastery.
                                    </span>
                                </h1>

                                {/* Subtitle */}
                                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-space-lg leading-relaxed">
                                    Experience ultra-low latency real-time chess engineered for titled players, international contenders, and discerning tactical minds. Governed by Stockfish 17 Neural Evaluation and FIDE-standard cryptographic arbitration.
                                </p>

                                {/* CTA Row */}
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-space-md mb-space-xl w-full sm:w-auto">
                                    <Link
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-space-sm font-title-md text-title-md bg-primary hover:bg-primary-fixed text-on-primary font-semibold px-space-xl py-space-md rounded-lg shadow-[0_0_32px_rgba(212,175,55,0.35)] hover:shadow-[0_0_48px_rgba(212,175,55,0.5)] transition-all"
                                        href="/play"
                                    >
                                        <span className="material-symbols-outlined text-[20px]">sports_esports</span>
                                        <span>ENTER THE ARENA</span>
                                    </Link>
                                    <a
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-space-sm font-title-md text-title-md bg-surface-container-low hover:bg-surface-container text-on-surface px-space-lg py-space-md rounded-lg border border-outline-variant/50 hover:border-primary/40 transition-all"
                                        href="#features"
                                    >
                                        <span className="material-symbols-outlined text-outline text-[20px]">verified</span>
                                        <span>EXPLORE PROTOCOL &amp; FEATURES</span>
                                    </a>
                                </div>

                                {/* Live Telemetry Status Bar */}
                                <div className="flex flex-wrap items-center justify-center gap-space-md sm:gap-space-lg text-outline mb-space-xl">
                                    <div className="flex items-center gap-space-xs font-label-md text-label-md">
                                        <span className="inline-block w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(78,222,163,0.8)]" />
                                        <span className="text-on-surface font-semibold">48,912</span>
                                        <span className="text-on-surface-variant">Masters Online</span>
                                    </div>
                                    <span className="text-surface-container-highest hidden sm:inline">&bull;</span>
                                    <div className="flex items-center gap-space-xs font-label-md text-label-md">
                                        <span className="material-symbols-outlined text-[16px] text-primary">speed</span>
                                        <span className="text-on-surface font-semibold">0.8ms</span>
                                        <span className="text-on-surface-variant">Clock Latency</span>
                                    </div>
                                    <span className="text-surface-container-highest hidden sm:inline">&bull;</span>
                                    <div className="flex items-center gap-space-xs font-label-md text-label-md">
                                        <span className="material-symbols-outlined text-[16px] text-secondary">security</span>
                                        <span className="text-on-surface-variant">Arbitration Core:</span>
                                        <span className="text-secondary font-medium">V.4.8 Encrypted</span>
                                    </div>
                                </div>

                                {/* Cinematic Hero Visual */}
                                <div className="relative w-full max-w-5xl group">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/5 to-secondary/15 rounded-xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity" />
                                    <div className="relative rounded-xl overflow-hidden bg-surface-container-low border border-primary/20 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)]">
                                        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-surface-container-lowest">
                                            <img
                                                className="w-full h-full object-cover transform scale-100 group-hover:scale-[1.02] transition-transform duration-700"
                                                alt="Cinematic chess pieces on luxury board"
                                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQNBRbsIF5-oBdHulRN7RrotJoekoCs_pRAlu2ZZ1P_3OvVtoiOd2TzgFYQni9qlgZcVAm8w1WReb9pRYLdev5bHcDurtoHGh1RMYDLdNedGIp9L9AZU1pM9tF9vYp_1O6NVx_V19HtKZgqbqDvfdbh7UygNj3tfRB8M8cXvWs6PHuFwjCodKWdLzWGohHw-s9G9-7W9P8MzmKTUF9Yu40ggZSpwUH5ZGrW2C3p7Pknb950J1KGq49XQ"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent" />
                                        </div>
                                        {/* Overlay Stat Badges */}
                                        <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-space-sm pointer-events-none">
                                            <div className="flex items-center gap-space-xs bg-surface-container-lowest/80 backdrop-blur-md px-space-md py-space-xs rounded-lg border border-primary/20 shadow-lg">
                                                <span className="material-symbols-outlined text-primary text-[18px]">military_tech</span>
                                                <span className="font-label-sm text-label-sm text-on-surface font-semibold tracking-wider uppercase">Top 100 Titled Grandmasters Active</span>
                                            </div>
                                            <div className="flex items-center gap-space-xs bg-surface-container-lowest/80 backdrop-blur-md px-space-md py-space-xs rounded-lg border border-outline-variant/40 shadow-lg">
                                                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                                <span className="font-label-sm text-label-sm text-on-surface font-semibold tracking-wider uppercase">Stockfish 17 Depth 24 Neural</span>
                                            </div>
                                        </div>
                                        {/* Lower Action Overlay */}
                                        <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm bg-surface-container-lowest/90 backdrop-blur-xl p-space-md rounded-lg border border-outline-variant/30">
                                            <div className="flex items-center gap-space-md">
                                                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center border border-primary/30">
                                                    <span className="material-symbols-outlined text-primary text-[22px]">shield</span>
                                                </div>
                                                <div>
                                                    <p className="font-title-md text-title-md text-on-surface font-semibold">Hardware Arbitration Shield v4.8</p>
                                                    <p className="font-body-sm text-body-sm text-outline">Real-time biometric &amp; memory-space parity detection on every ply.</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-space-xs px-space-md py-space-xs rounded bg-surface-container text-secondary font-label-md text-label-md">
                                                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                                                <span>Active Protection</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── 2. TELEMETRY BAR ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-lg bg-surface-container-low/50 border-y border-outline-variant/20">
                            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
                                <MetricCard
                                    label="Engine Latency"
                                    icon="bolt"
                                    iconColor="text-secondary"
                                    value="0.8"
                                    unit="ms"
                                    valueColor="text-primary"
                                    description="Zero-lag WebAssembly WebSocket protocol with clock rollback deterrence."
                                />
                                <MetricCard
                                    label="Neural Benchmark"
                                    icon="psychology"
                                    iconColor="text-primary"
                                    value="3,200"
                                    unit="+"
                                    unitColor="text-primary"
                                    description="Stockfish 17 NNUE evaluation depth measuring 120 million positions/sec."
                                />
                                <MetricCard
                                    label="Weekly Guaranteed"
                                    icon="workspace_premium"
                                    iconColor="text-primary"
                                    value="$250K"
                                    unit="+"
                                    valueColor="text-primary-fixed"
                                    description="Sanctioned cash purses escrowed with immediate automated payouts."
                                />
                                <MetricCard
                                    label="Fair Play Guarantee"
                                    icon="verified_user"
                                    iconColor="text-secondary"
                                    value="100"
                                    unit="%"
                                    valueColor="text-secondary"
                                    unitColor="text-secondary-fixed-dim"
                                    description="Hardware-attested anti-engine arbitration vetted by FIDE Grandmasters."
                                />
                            </div>
                        </section>

                        {/* ── 3. CORE ECOSYSTEM SHOWCASE ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-xl">
                            <div className="max-w-7xl mx-auto">
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
                                    <div>
                                        <SectionEyebrow text="Proprietary Ecosystem Architecture" />
                                        <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">
                                            Engineered for Absolute Competitive Sovereignty
                                        </h2>
                                    </div>
                                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                                        Every millimeter of the board, each tick of the quantum clock, and all neural calculations are rendered in pure basalt elegance.
                                    </p>
                                </div>

                                {/* Bento Grid */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
                                    {/* Card A: The Competitive Arena */}
                                    <div className="lg:col-span-7 flex flex-col justify-between p-space-lg md:p-space-xl rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-primary/30 transition-all relative overflow-hidden group">
                                        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
                                        <div>
                                            <div className="flex items-center justify-between mb-space-md">
                                                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary px-space-sm py-space-xs bg-surface-container rounded border border-primary/20">Card 01 &bull; Dynamic Board</span>
                                                <span className="material-symbols-outlined text-outline">grid_on</span>
                                            </div>
                                            <h3 className="font-headline-md text-headline-md text-on-surface font-semibold mb-space-xs">The Competitive Arena</h3>
                                            <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg max-w-xl">
                                                Ultra-responsive 8x8 tournament canvas rendered with high-precision vector pieces, sub-pixel move snapping, dynamic pawn promotion drawers, and ambient player spotlighting.
                                            </p>
                                        </div>
                                        {/* Mini Board Preview */}
                                        <MiniBoardPreview />
                                    </div>

                                    {/* Right Column */}
                                    <div className="lg:col-span-5 flex flex-col gap-space-lg">
                                        {/* Card B: Matchmaking Hub */}
                                        <div className="p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-primary/30 transition-all flex flex-col justify-between flex-1">
                                            <div>
                                                <div className="flex items-center justify-between mb-space-sm">
                                                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary px-space-sm py-space-xs bg-surface-container rounded border border-secondary/20">Card 02 &bull; High Stakes</span>
                                                    <span className="material-symbols-outlined text-outline">tune</span>
                                                </div>
                                                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold mb-space-xs">Grandmaster Matchmaking Hub</h3>
                                                <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                                                    Instantaneous queue pairings based on strict FIDE title verification and tight ELO divergence tolerances (&lt; 25 points).
                                                </p>
                                            </div>
                                            <div className="grid grid-cols-3 gap-space-sm">
                                                <TimeControl time="3 + 0" label="Super Blitz" pool="1,420 in pool" active />
                                                <TimeControl time="3 + 2" label="FIDE Blitz" pool="890 in pool" />
                                                <TimeControl time="1 + 0" label="Bullet War" pool="2,110 in pool" />
                                            </div>
                                        </div>

                                        {/* Card C: Neural Telemetry */}
                                        <div className="p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/30 hover:border-primary/30 transition-all flex flex-col justify-between flex-1">
                                            <div>
                                                <div className="flex items-center justify-between mb-space-sm">
                                                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary px-space-sm py-space-xs bg-surface-container rounded border border-primary/20">Card 03 &bull; Deep Engine</span>
                                                    <span className="material-symbols-outlined text-outline">analytics</span>
                                                </div>
                                                <h3 className="font-headline-md text-headline-md text-on-surface font-semibold mb-space-xs">Neural Telemetry &amp; Post-Mortem</h3>
                                                <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                                                    Frame-by-frame move evaluation bar, centipawn swing telemetry, and multi-threaded opening tree diagnostics.
                                                </p>
                                            </div>
                                            <div className="bg-surface-container p-space-md rounded-lg border border-outline-variant/20">
                                                <div className="flex items-center justify-between mb-space-xs font-label-sm text-label-sm">
                                                    <span className="text-secondary font-semibold">WHITE ACCURACY: 94.2%</span>
                                                    <span className="text-outline font-semibold">BLACK ACCURACY: 91.8%</span>
                                                </div>
                                                <div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden flex mb-space-xs">
                                                    <div className="bg-primary h-full" style={{ width: "58%" }} />
                                                    <div className="bg-surface-container-lowest h-full" style={{ width: "42%" }} />
                                                </div>
                                                <div className="flex items-center justify-between font-label-sm text-label-sm text-outline">
                                                    <span>Eval: <strong className="text-primary">+1.42 (Advantage White)</strong></span>
                                                    <span>Depth 26/42 &bull; 18 plies looked</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── ABOUT SECTION ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-xl bg-surface-container-low/30 border-t border-outline-variant/20" id="about">
                            <div className="max-w-7xl mx-auto">
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
                                    <div className="lg:col-span-7 flex flex-col">
                                        <SectionEyebrow text="Sanctioned Heritage, Uncompromising Architecture" />
                                        <h2 className="font-headline-lg text-headline-lg md:text-[36px] md:leading-[44px] text-on-surface font-semibold tracking-tight mb-space-md">
                                            Conceived at the Intersection of Grandmaster Mastery &amp; High-Frequency Engineering
                                        </h2>
                                        <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-md leading-relaxed">
                                            Obsidian Grandmaster was founded by international grandmasters alongside veteran high-frequency algorithmic systems architects. Frustrated by erratic packet loss, phantom premove drops, and opaque arbitration during high-stakes online championships, our syndicate engineered a board built from the ground up on verifiable deterministic state-machines.
                                        </p>
                                        <p className="font-body-md text-body-md text-outline mb-space-lg leading-relaxed">
                                            Every piece movement is synchronized across a distributed, ultra-low latency WebSocket fabric hosted in Zurich, Frankfurt, Tokyo, and New York, ensuring true physical parity between thought and execution.
                                        </p>
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md pt-space-md border-t border-outline-variant/20">
                                            <AboutPillar icon="timer" color="text-primary" label="Zero-Jitter" description="Clock rollback deterrence guarantees zero elapsed tick variance." />
                                            <AboutPillar icon="gavel" color="text-secondary" label="Peer Governance" description="Titled FIDE committee arbitrates contested matches directly." />
                                            <AboutPillar icon="lock" color="text-primary-fixed" label="Enclave Security" description="Cryptographically attestation keeps every move tamper-proof." />
                                        </div>
                                    </div>
                                    <div className="lg:col-span-5">
                                        <div className="p-space-xl rounded-xl bg-surface-container border border-primary/30 relative overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.7)]">
                                            <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
                                            <div className="flex items-center justify-between pb-space-sm border-b border-surface-container-high mb-space-md">
                                                <div className="flex items-center gap-space-xs">
                                                    <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                                                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface font-semibold">Founding Syndicate</span>
                                                </div>
                                                <span className="font-label-sm text-label-sm text-outline bg-surface-container-low px-space-sm py-0.5 rounded">EST. 2023</span>
                                            </div>
                                            <blockquote className="font-body-lg text-body-lg text-on-surface italic leading-relaxed mb-space-lg">
                                                &ldquo;We did not seek to replicate another consumer chess website. We constructed an immutable competitive sanctuary worthy of titled royalty.&rdquo;
                                            </blockquote>
                                            <div className="flex items-center gap-space-md">
                                                <div className="w-12 h-12 rounded-full bg-primary/20 text-primary border border-primary/40 flex items-center justify-center font-title-lg font-bold">OG</div>
                                                <div>
                                                    <div className="font-title-md text-title-md text-on-surface font-semibold">The Grandmaster Consortium</div>
                                                    <div className="font-label-sm text-label-sm text-outline">Zurich &bull; London &bull; New York</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── FEATURES SECTION ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-xl bg-surface-container-lowest border-t border-outline-variant/20" id="features">
                            <div className="max-w-7xl mx-auto">
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
                                    <div>
                                        <SectionEyebrow text="Technical Excellence & Player Utility" />
                                        <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">Engineered for the Modern Grandmaster</h2>
                                    </div>
                                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                                        Built with zero legacy overhead. Every capability is purposefully calibrated for master-tier competition and razor-sharp analysis.
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
                                    <FeatureCard icon="bolt" title="Sub-Millisecond Pipelining" description="Binary protocol over dedicated WebSockets guarantees zero pre-move latency and instant piece registration down to 0.8ms." footerLeft="Protocol: Binary WS-v2" footerRight="0.8ms Ping" footerRightColor="text-secondary" />
                                    <FeatureCard icon="psychology" title="Stockfish 17 Neural Depth 24" description="Multi-PV live centipawn calculations with opening book diagnostics, deep blunder attribution, and theoretical divergence trees." footerLeft="120M Positions/sec" footerRight="NNUE v17" footerRightColor="text-primary" />
                                    <FeatureCard icon="palette" title="Dynamic Board Personalization" description="Obsidian basalt, Venetian walnut, and tournament green slate canvases matched with high-fidelity acoustic piece strike audio." footerLeft="Acoustic Sampling" footerRight="4K Vector Assets" />
                                    <FeatureCard icon="payments" title="Automated Prize Escrow" description="Smart-escrowed prize purses deposited instantaneously via SWIFT or digital assets immediately following biometric arbitration clearance." footerLeft="$250K+ Escrowed Weekly" footerRight="Instant Clearance" footerRightColor="text-secondary" />
                                    <FeatureCard icon="podium" title="Live Spectator Grandstand" description="Synchronized grandstand with multi-angle GM commentary, win-probability graphs, and real-time tactical prediction heatmaps." footerLeft="Real-time Chat & Audio" footerRight="0s Broadcast Delay" footerRightColor="text-primary" />
                                    <FeatureCard icon="sync" title="Multi-Device Cross-Sync" description="Transition mid-tournament from high-refresh desktop monitors to tablet without session invalidation or timer reset." footerLeft="macOS · Windows · Mobile" footerRight="State Preserved" footerRightColor="text-secondary" />
                                </div>
                            </div>
                        </section>

                        {/* ── FAIR PLAY SECTION ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-xl bg-surface-container-lowest border-t border-outline-variant/20" id="fair-play">
                            <div className="max-w-7xl mx-auto">
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
                                    <div>
                                        <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-space-xs">
                                            <span className="material-symbols-outlined text-secondary text-[16px]">verified_user</span>
                                            <span>Absolute Tournament Integrity</span>
                                        </div>
                                        <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">The Hardware Arbitration Shield</h2>
                                    </div>
                                    <div className="flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container border border-secondary/30">
                                        <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
                                        <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold tracking-wider">100% Guaranteed Competitive Purity</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
                                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                                        <FairPlayCard icon="fingerprint" title="Biometric Input Entropy" description="Monitors micro-movements, mouse trajectory curvature, and click-down dwell times against organic human neuromuscular signatures to detect robotic synthesis." />
                                        <FairPlayCard icon="memory" title="Neural Pattern Differential" description="Continuous dual-layer model comparing competitor move selection against top engine variance thresholds and documented grandmaster instincts." />
                                        <FairPlayCard icon="security" title="Kernel Memory Attestation" description="Zero-rootkit sandbox parity inspection compliant with strict international privacy mandates and approved by European grandmaster arbiters." />
                                        <FairPlayCard icon="gavel" title="Multi-GM Arbitration Panel" description="All anomalies above 0.05% trigger immediate peer review with anonymous split voting prior to any prize disbursement or public ruling." />
                                    </div>
                                    <div className="lg:col-span-4 flex flex-col justify-between p-space-lg rounded-xl bg-surface-container border border-secondary/20 shadow-xl">
                                        <div className="space-y-space-md">
                                            <div className="flex items-center justify-between pb-space-sm border-b border-surface-container-high">
                                                <span className="font-label-sm text-label-sm uppercase tracking-widest text-outline">Shield Status</span>
                                                <span className="font-label-sm text-label-sm text-secondary font-semibold bg-secondary/10 px-2 py-0.5 rounded border border-secondary/20">ACTIVE &amp; ENFORCED</span>
                                            </div>
                                            <div className="space-y-space-sm">
                                                <ShieldStat label="Total Monitored Moves" value="41,892,104" />
                                                <ShieldStat label="False Positive Ratio" value="< 0.0001%" valueColor="text-secondary" />
                                                <ShieldStat label="Certified Compliance" value="FIDE Annex A §4" />
                                            </div>
                                            <div className="p-space-md bg-surface-container-low rounded-lg border border-outline-variant/30">
                                                <div className="flex items-center gap-space-xs text-primary mb-1">
                                                    <span className="material-symbols-outlined text-[18px]">verified</span>
                                                    <span className="font-title-md text-title-md font-semibold text-on-surface">Independent Audit Passed</span>
                                                </div>
                                                <p className="font-body-sm text-body-sm text-outline">Audited by CyberSec Alpine AG (Zurich) &amp; FIDE Senior International Arbiters.</p>
                                            </div>
                                        </div>
                                        <a className="mt-space-lg w-full inline-flex items-center justify-center gap-space-xs font-title-md text-title-md bg-surface-container-high hover:bg-surface-bright text-on-surface py-space-sm rounded-lg border border-outline-variant/40 transition-colors" href="#">
                                            <span className="material-symbols-outlined text-[18px]">description</span>
                                            <span>Read Fair Play Protocol Whitepaper</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── APP DOWNLOAD SECTION ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-xl bg-surface-container-low/40 border-t border-outline-variant/20" id="download">
                            <div className="max-w-7xl mx-auto">
                                <div className="p-space-lg md:p-space-xl rounded-2xl bg-surface-container border border-primary/20 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                                    <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
                                        <div className="lg:col-span-7">
                                            <div className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-primary uppercase tracking-widest mb-space-xs">
                                                <span className="material-symbols-outlined text-[16px]">devices</span>
                                                <span>Obsidian Client Ecosystem</span>
                                            </div>
                                            <h2 className="font-headline-lg text-headline-lg md:text-[36px] md:leading-[44px] text-on-surface font-semibold tracking-tight mb-space-md">
                                                Grandmaster Precision in Your Pocket and on Your Rig
                                            </h2>
                                            <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-lg leading-relaxed">
                                                Native C++ WebAssembly and Metal/DirectX rendering pipelines crafted for macOS, Windows, iOS, and Android. Experience haptic piece confirmation, local offline Stockfish 17 tactical suites, and instant tournament call notifications.
                                            </p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md mb-space-lg">
                                                <div className="flex items-start gap-space-xs">
                                                    <span className="material-symbols-outlined text-primary text-[18px] mt-1">check_circle</span>
                                                    <div>
                                                        <h4 className="font-title-md text-title-md text-on-surface font-semibold">Offline Tactical Puzzles</h4>
                                                        <p className="font-body-sm text-body-sm text-outline">Over 50,000 titled grandmaster puzzles solved locally with zero latency.</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-space-xs">
                                                    <span className="material-symbols-outlined text-primary text-[18px] mt-1">check_circle</span>
                                                    <div>
                                                        <h4 className="font-title-md text-title-md text-on-surface font-semibold">Tactile Haptic Snapping</h4>
                                                        <p className="font-body-sm text-body-sm text-outline">Hardware vibration feedback on successful legal moves and checks.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex flex-wrap gap-space-md">
                                                <a className="inline-flex items-center gap-space-sm bg-primary hover:bg-primary-fixed text-on-primary font-title-md px-space-lg py-space-sm rounded-lg shadow-[0_0_24px_rgba(212,175,55,0.3)] transition-all font-semibold" href="#">
                                                    <span className="material-symbols-outlined text-[20px]">laptop_mac</span>
                                                    <div className="flex flex-col text-left">
                                                        <span className="text-[14px] leading-tight">macOS Client</span>
                                                        <span className="font-label-sm text-[10px] opacity-80 uppercase">Universal Binary v2.4.0</span>
                                                    </div>
                                                </a>
                                                <a className="inline-flex items-center gap-space-sm bg-surface-container-high hover:bg-surface-bright text-on-surface font-title-md px-space-lg py-space-sm rounded-lg border border-outline-variant/50 transition-all font-semibold" href="#">
                                                    <span className="material-symbols-outlined text-[20px]">desktop_windows</span>
                                                    <div className="flex flex-col text-left">
                                                        <span className="text-[14px] leading-tight">Windows 64-bit</span>
                                                        <span className="font-label-sm text-[10px] text-outline uppercase">DirectX 12 Build v2.4.0</span>
                                                    </div>
                                                </a>
                                                <a className="inline-flex items-center gap-space-sm bg-surface-container-high hover:bg-surface-bright text-on-surface font-title-md px-space-md py-space-sm rounded-lg border border-outline-variant/50 transition-all" href="#">
                                                    <span className="material-symbols-outlined text-[20px]">phone_iphone</span>
                                                    <div className="flex flex-col text-left">
                                                        <span className="text-[14px] leading-tight">iOS &amp; iPadOS</span>
                                                        <span className="font-label-sm text-[10px] text-outline uppercase">App Store</span>
                                                    </div>
                                                </a>
                                                <a className="inline-flex items-center gap-space-sm bg-surface-container-high hover:bg-surface-bright text-on-surface font-title-md px-space-md py-space-sm rounded-lg border border-outline-variant/50 transition-all" href="#">
                                                    <span className="material-symbols-outlined text-[20px]">android</span>
                                                    <div className="flex flex-col text-left">
                                                        <span className="text-[14px] leading-tight">Android</span>
                                                        <span className="font-label-sm text-[10px] text-outline uppercase">Google Play</span>
                                                    </div>
                                                </a>
                                            </div>
                                        </div>
                                        <div className="lg:col-span-5 flex justify-center">
                                            <div className="w-full max-w-sm p-space-md rounded-xl bg-surface-container-lowest border border-primary/20 shadow-2xl">
                                                <div className="flex items-center justify-between pb-space-xs border-b border-surface-container-high mb-space-sm font-label-sm text-label-sm text-outline">
                                                    <span>CURRENT VERSION</span>
                                                    <span className="text-secondary font-mono">v2.4.0-RELEASE</span>
                                                </div>
                                                <div className="aspect-square rounded-lg bg-surface-container-high flex flex-col items-center justify-center p-space-lg text-center border border-outline-variant/20">
                                                    <span className="material-symbols-outlined text-[48px] text-primary mb-space-xs">terminal</span>
                                                    <p className="font-title-md text-title-md text-on-surface font-semibold mb-1">Obsidian CLI &amp; Engine Connector</p>
                                                    <p className="font-body-sm text-body-sm text-outline mb-space-md">For tournament organizers and live Twitch/FIDE broadcast telemetry feeds.</p>
                                                    <span className="font-mono text-label-sm text-primary bg-surface-container px-space-sm py-1 rounded border border-primary/20">curl -sL obsidian.gm/install | sh</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── FAQ SECTION ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-xl bg-surface-container-lowest border-t border-outline-variant/20" id="faq">
                            <div className="max-w-5xl mx-auto">
                                <div className="text-center mb-space-xl">
                                    <div className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-primary uppercase tracking-widest mb-space-xs">
                                        <span className="material-symbols-outlined text-primary text-[16px]">help</span>
                                        <span>Technical &amp; Tournament Clarifications</span>
                                    </div>
                                    <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold">Frequently Asked Inquiries</h2>
                                </div>
                                <div className="space-y-space-md">
                                    <FaqItem icon="schedule" question="How does the zero-latency clock rollback work?" answer="Obsidian leverages bidirectional server-authoritative monotonic nanosecond timestamps. Client pre-moves and drag releases are timestamped locally via hardware counters and validated against network transmission trip time. Any network packet jitter up to 150ms is seamlessly compensated with zero lost clock milliseconds." />
                                    <FaqItem icon="group" question="Is Obsidian Grandmaster open to players of all ratings?" answer="Yes. While our primary architecture is calibrated for titled grandmaster play, our matchmaking pools welcome competitive tacticians from 800 to 3000+ ELO. Strict rating isolation brackets ensure titled arenas remain exclusive while open arenas offer fair, balanced pairings." />
                                    <FaqItem icon="account_balance_wallet" question="How are tournament prize purses escrowed and paid out?" answer="All guaranteed tournament prize pools are pre-funded into Swiss banking escrow accounts prior to tournament launch. Following automatic anti-cheat algorithmic clearance (typically 12 minutes after the final round), winners receive direct automated payouts via SEPA wire, ACH, or USDC." />
                                    <FaqItem icon="badge" question="Can I link my FIDE or national federation ID?" answer="Yes. Members can link their official FIDE, USCF, or ECF rating cards during profile onboarding. Verified GM, WGM, IM, FM, and CM titles receive permanent champagne gold credentials and automatic entry permissions into titled invitational tournaments." />
                                    <FaqItem icon="lock_clock" question="What hardware anti-cheat measures are enforced?" answer="We use non-intrusive WebAssembly memory sandboxing and behavioral micro-motion entropy capture. We do NOT install invasive kernel drivers or rootkits. All checks operate strictly within standard sandboxed operating system permissions." />
                                </div>
                            </div>
                        </section>

                        {/* ── TOURNAMENTS SECTION ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-xl bg-surface-container-lowest" id="tournaments">
                            <div className="max-w-7xl mx-auto">
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
                                    <div>
                                        <SectionEyebrow text="Sanctioned High-Stakes Arenas" />
                                        <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold tracking-tight">Live Tournament Circuit</h2>
                                    </div>
                                    <a className="inline-flex items-center gap-space-xs font-title-md text-title-md text-primary hover:text-primary-fixed transition-colors" href="#">
                                        <span>View All Sanctioned Cups</span>
                                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                                    </a>
                                </div>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
                                    {/* Tournament 1 */}
                                    <div className="p-space-lg md:p-space-xl rounded-xl bg-surface-container-low border border-primary/30 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
                                        <div className="flex items-center justify-between mb-space-md">
                                            <div className="flex items-center gap-space-sm">
                                                <span className="w-2.5 h-2.5 rounded-full bg-error animate-ping" />
                                                <span className="font-label-sm text-label-sm text-error uppercase font-bold tracking-widest">LIVE IN 14M</span>
                                            </div>
                                            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider bg-surface-container px-space-sm py-0.5 rounded">Blitz 3+0 &bull; 11 Rounds</span>
                                        </div>
                                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-space-xs mb-space-md">
                                            <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Titled Arena #42: Zurich Masters</h3>
                                            <div className="font-headline-md text-headline-md text-primary font-bold">$10,000 USD</div>
                                        </div>
                                        <div className="p-space-md rounded-lg bg-surface-container border border-outline-variant/20 mb-space-lg flex items-center justify-between gap-space-md">
                                            <div className="flex items-center gap-space-md">
                                                <img alt="GM Kai Vance" className="w-12 h-12 rounded-full object-cover border border-primary/40 shadow" src="https://lh3.googleusercontent.com/aida/AEtjO1VE9Cnlnm5OkfzVI7rPP_qfaMZJ2gHz2O9qX-y3hJA2DnwA6-7E-KbeEWA-H7VbowPa2gdjkSMU2uNjm_y6ZW4iTBLDvOJcllQ9P2DBjzHXMlawGzMKCvu1RuTW79XN7WDwrUJrDkJ2PXGKhKEJX0r4RTPkYfZKfxAHSJhlMEo7CKeDxT2s8kFuLKmBwNHVpC_S_ctZGXw3pMGVqfASEtBINDIiNmHH8FOqeQTjdqLDjE9KlfUj1CUe688c" />
                                                <div>
                                                    <div className="flex items-center gap-space-xs">
                                                        <span className="font-label-sm text-label-sm px-1 rounded bg-primary text-on-primary font-bold">GM</span>
                                                        <span className="font-title-md text-title-md text-on-surface font-semibold">Kai Vance</span>
                                                    </div>
                                                    <span className="font-body-sm text-body-sm text-outline">Seed #1 &bull; Rating 2842</span>
                                                </div>
                                            </div>
                                            <div className="font-label-sm text-label-sm text-on-surface-variant font-mono text-center">VS</div>
                                            <div className="flex items-center gap-space-md text-right">
                                                <div>
                                                    <div className="flex items-center justify-end gap-space-xs">
                                                        <span className="font-title-md text-title-md text-on-surface font-semibold">Alireza F.</span>
                                                        <span className="font-label-sm text-label-sm px-1 rounded bg-secondary text-on-secondary font-bold">GM</span>
                                                    </div>
                                                    <span className="font-body-sm text-body-sm text-outline">Seed #2 &bull; Rating 2825</span>
                                                </div>
                                                <div className="w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center font-title-md font-bold text-on-surface">AF</div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between pt-space-sm border-t border-surface-container-highest">
                                            <span className="font-body-sm text-body-sm text-on-surface-variant">128 Titled Masters Checked In</span>
                                            <a className="inline-flex items-center gap-space-xs font-label-md text-label-md text-on-primary bg-primary hover:bg-primary-fixed px-space-md py-space-xs rounded transition-colors font-semibold" href="#">
                                                <span>ENTER BRACKET</span>
                                                <span className="material-symbols-outlined text-[16px]">lock_open</span>
                                            </a>
                                        </div>
                                    </div>

                                    {/* Tournament 2 */}
                                    <div className="p-space-lg md:p-space-xl rounded-xl bg-surface-container-low border border-outline-variant/30 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
                                        <div className="flex items-center justify-between mb-space-md">
                                            <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-widest">INVITATIONAL REGISTRATION</span>
                                            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider bg-surface-container px-space-sm py-0.5 rounded">Rapid 15+10 &bull; Double Round</span>
                                        </div>
                                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-space-xs mb-space-md">
                                            <h3 className="font-headline-md text-headline-md text-on-surface font-semibold">Candidates High Roller Open</h3>
                                            <div className="font-headline-md text-headline-md text-primary font-bold">$50,000 USD</div>
                                        </div>
                                        <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                                            Closed-circuit round-robin for FIDE 2700+ super-grandmasters and qualified qualifier champions. Full hardware-level biometric verification required.
                                        </p>
                                        <div className="grid grid-cols-3 gap-space-sm mb-space-lg">
                                            <div className="bg-surface-container p-space-sm rounded text-center">
                                                <span className="font-label-sm text-label-sm text-outline block">Seats</span>
                                                <strong className="font-title-md text-title-md text-on-surface">16 / 16</strong>
                                            </div>
                                            <div className="bg-surface-container p-space-sm rounded text-center">
                                                <span className="font-label-sm text-label-sm text-outline block">Avg Rating</span>
                                                <strong className="font-title-md text-title-md text-primary">2794 ELO</strong>
                                            </div>
                                            <div className="bg-surface-container p-space-sm rounded text-center">
                                                <span className="font-label-sm text-label-sm text-outline block">Format</span>
                                                <strong className="font-title-md text-title-md text-on-surface">Classical</strong>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between pt-space-sm border-t border-surface-container-highest">
                                            <span className="font-body-sm text-body-sm text-on-surface-variant">Spectator pass includes GM commentary</span>
                                            <a className="inline-flex items-center gap-space-xs font-label-md text-label-md text-on-surface bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 px-space-md py-space-xs rounded transition-colors" href="#">
                                                <span>RESERVE SPECTATOR SEAT</span>
                                                <span className="material-symbols-outlined text-[16px]">visibility</span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── TESTIMONIALS SECTION ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-xl bg-surface-container-low/30 border-t border-outline-variant/20">
                            <div className="max-w-5xl mx-auto">
                                <div className="text-center mb-space-xl">
                                    <div className="inline-flex items-center gap-space-xs font-label-sm text-label-sm text-primary uppercase tracking-widest mb-space-xs">
                                        <span className="material-symbols-outlined text-primary text-[16px]">format_quote</span>
                                        <span>Uncompromising Player Feedback</span>
                                    </div>
                                    <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold">Built by Champions. Endorsed by Grandmasters.</h2>
                                </div>

                                {/* Hero Quote */}
                                <div className="p-space-lg md:p-space-xl rounded-xl bg-surface-container border border-primary/20 shadow-xl relative overflow-hidden">
                                    <div className="flex flex-col md:flex-row items-center gap-space-xl">
                                        <div className="relative shrink-0">
                                            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-primary/40 shadow-[0_0_24px_rgba(212,175,55,0.25)]">
                                                <img alt="Chess Grandmaster" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/AEtjO1VE9Cnlnm5OkfzVI7rPP_qfaMZJ2gHz2O9qX-y3hJA2DnwA6-7E-KbeEWA-H7VbowPa2gdjkSMU2uNjm_y6ZW4iTBLDvOJcllQ9P2DBjzHXMlawGzMKCvu1RuTW79XN7WDwrUJrDkJ2PXGKhKEJX0r4RTPkYfZKfxAHSJhlMEo7CKeDxT2s8kFuLKmBwNHVpC_S_ctZGXw3pMGVqfASEtBINDIiNmHH8FOqeQTjdqLDjE9KlfUj1CUe688c" />
                                            </div>
                                            <span className="absolute bottom-0 right-0 font-label-sm text-label-sm font-bold bg-primary text-on-primary px-2 py-0.5 rounded-full uppercase shadow">GM 2842</span>
                                        </div>
                                        <div className="flex-1 text-center md:text-left">
                                            <p className="font-headline-md text-headline-md text-on-surface font-medium italic leading-snug mb-space-md">
                                                &ldquo;In bullet and 3-minute blitz, a latency differential of five milliseconds is the difference between a queen fork and a flag fall. Obsidian is the only platform where the piece physically lands on the square the exact microsecond my finger commands it.&rdquo;
                                            </p>
                                            <div>
                                                <h4 className="font-title-lg text-title-lg text-on-surface font-semibold">Grandmaster Kai Vance</h4>
                                                <p className="font-body-sm text-body-sm text-outline">Two-time World Blitz Finalist &bull; Ranked #7 Worldwide</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Supporting Testimonials */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg mt-space-lg">
                                    <div className="p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/20">
                                        <p className="font-body-lg text-body-lg text-on-surface-variant italic mb-space-md">
                                            &ldquo;The post-mortem telemetry matches the depth of our dedicated supercomputer clusters in Norway. I analyze all my tournament prep directly inside Obsidian.&rdquo;
                                        </p>
                                        <div className="flex items-center gap-space-sm">
                                            <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center font-label-sm font-bold text-primary">IM</div>
                                            <div>
                                                <span className="font-title-md text-title-md text-on-surface font-semibold block">Sofia Lindqvist</span>
                                                <span className="font-label-sm text-label-sm text-outline">IM &bull; European Blitz Champion</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/20">
                                        <p className="font-body-lg text-body-lg text-on-surface-variant italic mb-space-md">
                                            &ldquo;The dark basalt palette relieves eye fatigue during 12-hour marathon tournaments. It&apos;s quiet, serious, and fundamentally respects the sacred gravity of the game.&rdquo;
                                        </p>
                                        <div className="flex items-center gap-space-sm">
                                            <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center font-label-sm font-bold text-secondary">GM</div>
                                            <div>
                                                <span className="font-title-md text-title-md text-on-surface font-semibold block">Alexander Thorne</span>
                                                <span className="font-label-sm text-label-sm text-outline">GM &bull; Superbet Classic Winner</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── CTA FOOTER ── */}
                        <section className="w-full px-margin-mobile md:px-margin py-space-xl bg-gradient-to-b from-surface-container-low to-surface-container-lowest relative overflow-hidden">
                            <div className="absolute inset-x-0 bottom-0 h-96 bg-primary/5 blur-3xl pointer-events-none" />
                            <div className="max-w-4xl mx-auto text-center relative z-10 py-space-lg">
                                <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-space-sm block">YOUR BOARD AWAITS</span>
                                <h2 className="font-headline-xl text-headline-xl md:text-[50px] md:leading-[58px] text-on-surface font-bold tracking-tight mb-space-md">
                                    Take Your Place Among The Masters.
                                </h2>
                                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto mb-space-xl">
                                    Join over 150,000 titled masters and competitive tacticians globally. No latency compromises. Pure chess sovereignty.
                                </p>
                                <div className="flex flex-col items-center gap-space-md">
                                    <Link
                                        className="inline-flex items-center justify-center gap-space-sm font-title-lg text-title-lg bg-primary hover:bg-primary-fixed text-on-primary font-bold px-space-xl py-space-lg rounded-xl shadow-[0_0_36px_rgba(212,175,55,0.4)] hover:shadow-[0_0_54px_rgba(212,175,55,0.6)] transition-all transform hover:-translate-y-0.5"
                                        href="/play"
                                    >
                                        <span className="material-symbols-outlined text-[24px]">flag</span>
                                        <span>ENTER ARENA NOW — FREE TO PLAY</span>
                                    </Link>
                                    <div className="flex flex-wrap items-center justify-center gap-space-md text-outline font-label-md text-label-md mt-space-sm">
                                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-primary">check</span> No credit card required</span>
                                        <span>&bull;</span>
                                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-primary">check</span> Instant browser play</span>
                                        <span>&bull;</span>
                                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px] text-primary">check</span> Cross-platform sync</span>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>

            {/* ── FOOTER ── */}
            <footer className="w-full bg-surface-container-lowest shadow-[0_-1px_16px_rgba(0,0,0,0.5)] pt-space-xl pb-space-lg">
                <div className="w-full px-margin">
                    <div className="flex flex-wrap items-center justify-between gap-space-lg pb-space-lg mb-space-lg">
                        <div className="flex flex-wrap items-center gap-space-lg">
                            <div className="flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low">
                                <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
                                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Stockfish 17 Neural Engine Active</span>
                            </div>
                            <div className="flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low">
                                <span className="material-symbols-outlined text-outline text-[16px]">speed</span>
                                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Ping 14ms &bull; Z&uuml;rich Core</span>
                            </div>
                            <div className="flex items-center gap-space-sm px-space-md py-space-xs rounded-lg bg-surface-container-low">
                                <span className="material-symbols-outlined text-primary text-[16px]">verified</span>
                                <span className="font-label-sm text-label-sm uppercase tracking-widest text-outline">FIDE Protocol Compliant V.4.8</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-space-md">
                            <span className="font-label-sm text-label-sm uppercase tracking-widest text-outline">Tournament Latency Telemetry Sync</span>
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary" />
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row items-center justify-between gap-space-md pt-space-sm">
                        <div className="flex items-center gap-space-sm">
                            <span className="font-body-sm text-body-sm text-outline">&copy; 2025 Obsidian Grandmaster Inc. Championship Precision Platform.</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-space-md">
                            <a className="font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors uppercase tracking-wider" href="#fair-play">Fair Play</a>
                            <span className="text-outline-variant">&middot;</span>
                            <a className="font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors uppercase tracking-wider" href="#">Anticheat Protocol</a>
                            <span className="text-outline-variant">&middot;</span>
                            <a className="font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors uppercase tracking-wider" href="#">API</a>
                            <span className="text-outline-variant">&middot;</span>
                            <a className="font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors uppercase tracking-wider" href="#">Whitepaper</a>
                            <span className="text-outline-variant">&middot;</span>
                            <a className="font-label-sm text-label-sm text-outline hover:text-on-surface transition-colors uppercase tracking-wider" href="#">Terms</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

/* ── HELPER COMPONENTS ── */

function SectionEyebrow({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-primary uppercase tracking-widest mb-space-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>{text}</span>
        </div>
    );
}

function MetricCard({
    label, icon, iconColor, value, unit, valueColor, unitColor, description,
}: {
    label: string; icon: string; iconColor: string; value: string; unit: string;
    valueColor?: string; unitColor?: string; description: string;
}) {
    return (
        <div className="flex flex-col p-space-lg rounded-lg bg-surface-container-low border border-outline-variant/20 hover:border-primary/30 transition-colors">
            <div className="flex items-center justify-between mb-space-sm">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-outline">{label}</span>
                <span className={`material-symbols-outlined ${iconColor} text-[20px]`}>{icon}</span>
            </div>
            <div className={`font-clock-display text-clock-display font-bold tracking-tight mb-space-xs ${valueColor || "text-on-surface"}`}>
                {value}<span className={`text-title-lg font-normal ${unitColor || "text-outline-variant"}`}>{unit}</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">{description}</p>
        </div>
    );
}

function TimeControl({ time, label, pool, active }: { time: string; label: string; pool: string; active?: boolean }) {
    return (
        <div className={`p-space-sm bg-surface-container rounded-lg border ${active ? "border-primary/30" : "border-outline-variant/30"} text-center hover:bg-surface-container-high transition-colors cursor-pointer`}>
            <div className={`font-title-md text-title-md ${active ? "text-primary" : "text-on-surface"} font-bold`}>{time}</div>
            <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">{label}</div>
            <div className={`font-label-sm text-label-sm ${active ? "text-secondary" : "text-outline"} mt-1`}>{pool}</div>
        </div>
    );
}

function FeatureCard({
    icon, title, description, footerLeft, footerRight, footerRightColor,
}: {
    icon: string; title: string; description: string;
    footerLeft: string; footerRight: string; footerRightColor?: string;
}) {
    return (
        <div className="p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/20 hover:border-primary/40 transition-all flex flex-col justify-between group">
            <div className="mb-space-md">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md border border-primary/20 group-hover:scale-[1.02] transition-transform">
                    <span className="material-symbols-outlined text-[22px]">{icon}</span>
                </div>
                <h3 className="font-title-lg text-title-lg text-on-surface font-semibold mb-space-xs">{title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{description}</p>
            </div>
            <div className="pt-space-sm border-t border-outline-variant/20 flex items-center justify-between text-outline font-label-sm text-label-sm">
                <span>{footerLeft}</span>
                <span className={footerRightColor || "text-on-surface-variant"}>{footerRight}</span>
            </div>
        </div>
    );
}

function FairPlayCard({ icon, title, description }: { icon: string; title: string; description: string }) {
    return (
        <div className="p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/20 hover:border-secondary/30 transition-colors">
            <div className="flex items-center gap-space-xs text-secondary mb-space-sm">
                <span className="material-symbols-outlined text-[22px]">{icon}</span>
                <h4 className="font-title-md text-title-md text-on-surface font-semibold">{title}</h4>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{description}</p>
        </div>
    );
}

function ShieldStat({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
    return (
        <div className="flex justify-between text-body-sm font-label-md">
            <span className="text-on-surface-variant">{label}</span>
            <span className={`${valueColor || "text-on-surface"} font-semibold`}>{value}</span>
        </div>
    );
}

function AboutPillar({ icon, color, label, description }: { icon: string; color: string; label: string; description: string }) {
    return (
        <div className="flex flex-col">
            <div className={`flex items-center gap-space-xs ${color} mb-1`}>
                <span className="material-symbols-outlined text-[18px]">{icon}</span>
                <span className="font-label-sm text-label-sm font-semibold uppercase tracking-wider">{label}</span>
            </div>
            <p className="font-body-sm text-body-sm text-outline">{description}</p>
        </div>
    );
}

function FaqItem({ icon, question, answer }: { icon: string; question: string; answer: string }) {
    return (
        <div className="p-space-lg rounded-xl bg-surface-container-low border border-outline-variant/20 hover:border-primary/30 transition-colors">
            <h3 className="font-title-lg text-title-lg text-on-surface font-semibold mb-space-xs flex items-center justify-between">
                <span>{question}</span>
                <span className="material-symbols-outlined text-primary text-[20px]">{icon}</span>
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{answer}</p>
        </div>
    );
}

function MiniBoardPreview() {
    const darkSq = "bg-[#282a2d]";
    const lightSq = "bg-[#1e2023]";
    const blackPiece = "font-title-lg text-outline";
    const whitePiece = "font-title-lg text-primary";

    const row8 = ["♜","♞","♝","♛","♚","♝","♞","♜"];
    const row7 = ["♟","♟","♟","♟","♟","♟","♟","♟"];
    const row2pieces = ["♙","♙","","♙","♙","♙","♙","♙"];
    const row1 = ["♖","","♗","♕","♔","♗","♘","♖"];

    return (
        <div className="w-full bg-surface-container-lowest p-space-md rounded-lg border border-outline-variant/20 shadow-inner">
            {/* Player Top (Black) */}
            <div className="flex items-center justify-between pb-space-sm border-b border-surface-container-high mb-space-sm">
                <div className="flex items-center gap-space-sm">
                    <div className="w-7 h-7 rounded-full bg-surface-container-high flex items-center justify-center font-label-sm text-outline font-bold">GM</div>
                    <span className="font-title-md text-title-md text-on-surface">Carlsen, Magnus</span>
                    <span className="font-label-sm text-label-sm text-outline">2882</span>
                </div>
                <div className="font-clock-display text-on-surface-variant font-mono text-[20px] bg-surface-container px-space-sm py-0.5 rounded">03:14</div>
            </div>

            {/* Board */}
            <div className="grid grid-cols-8 gap-0.5 aspect-square max-w-[340px] mx-auto bg-surface-container-high p-1 rounded">
                {/* Row 8 */}
                {row8.map((p, i) => (
                    <div key={`r8-${i}`} className={`aspect-square ${i % 2 === 0 ? darkSq : lightSq} flex items-center justify-center ${blackPiece}`}>{p}</div>
                ))}
                {/* Row 7 */}
                {row7.map((p, i) => (
                    <div key={`r7-${i}`} className={`aspect-square ${i % 2 === 1 ? darkSq : lightSq} flex items-center justify-center ${blackPiece}`}>{p}</div>
                ))}
                {/* Row 6 - empty */}
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={`r6-${i}`} className={`aspect-square ${i % 2 === 0 ? darkSq : lightSq}`} />
                ))}
                {/* Row 5 - move indicator */}
                {Array.from({ length: 8 }).map((_, i) => {
                    const sq = i % 2 === 1 ? darkSq : lightSq;
                    if (i === 2) return <div key={`r5-${i}`} className={`aspect-square ${lightSq} flex items-center justify-center`}><span className="w-2.5 h-2.5 rounded-full bg-primary/40 ring-2 ring-primary/60" /></div>;
                    return <div key={`r5-${i}`} className={`aspect-square ${sq}`} />;
                })}
                {/* Row 4 - knight moved */}
                {Array.from({ length: 8 }).map((_, i) => {
                    const sq = i % 2 === 0 ? darkSq : lightSq;
                    if (i === 2) return <div key={`r4-${i}`} className={`aspect-square ${darkSq} flex items-center justify-center ${whitePiece}`}>♙</div>;
                    if (i === 4) return <div key={`r4-${i}`} className={`aspect-square ${darkSq} bg-primary/20 flex items-center justify-center ${whitePiece}`}>♘</div>;
                    return <div key={`r4-${i}`} className={`aspect-square ${sq}`} />;
                })}
                {/* Row 3 - empty */}
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={`r3-${i}`} className={`aspect-square ${i % 2 === 1 ? darkSq : lightSq}`} />
                ))}
                {/* Row 2 - white pawns */}
                {row2pieces.map((p, i) => (
                    <div key={`r2-${i}`} className={`aspect-square ${i % 2 === 0 ? darkSq : lightSq} flex items-center justify-center ${whitePiece}`}>{p}</div>
                ))}
                {/* Row 1 - white back rank */}
                {row1.map((p, i) => (
                    <div key={`r1-${i}`} className={`aspect-square ${i % 2 === 1 ? darkSq : lightSq} flex items-center justify-center ${whitePiece}`}>{p}</div>
                ))}
            </div>

            {/* Player Bottom (White - Active) */}
            <div className="flex items-center justify-between pt-space-sm border-t border-surface-container-high mt-space-sm">
                <div className="flex items-center gap-space-sm">
                    <div className="w-7 h-7 rounded-full bg-primary/20 text-primary border border-primary/40 flex items-center justify-center font-label-sm font-bold">GM</div>
                    <span className="font-title-md text-title-md text-on-surface font-semibold">Nakamura, Hikaru</span>
                    <span className="font-label-sm text-label-sm text-primary">2875</span>
                </div>
                <div className="font-clock-display text-on-primary-container font-mono text-[20px] bg-primary px-space-sm py-0.5 rounded shadow-[0_0_12px_rgba(212,175,55,0.4)]">02:48</div>
            </div>
        </div>
    );
}
