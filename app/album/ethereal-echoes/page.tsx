"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, SkipBack, SkipForward, Info, Mic2, Disc, ArrowLeft, Heart, Share2, Layers, Loader2 } from "lucide-react";
import { purchaseAlbum } from "../../actions/vault";
import { useRouter } from "next/navigation";

const ALBUM = {
    id: "ethereal-echoes",
    title: "ETHEREAL ECHOES",
    artist: "ZARA KENTE",
    year: "2026",
    genre: "NEO-AFROBEATS / DIGITAL-KENTE",
    cover: "https://images.unsplash.com/photo-1627773755483-f47ff115a6d0?q=80&w=2070&auto=format&fit=crop",
    tracks: [
        { id: "01", title: "MIST_RESONANCE", duration: "04:12", lyrics: "Cold fog on the window sill / Rhythm breaks in a digital chill / I found your heartbeat in the code / Between the static, a heavy load...", commentary: "This track was recorded during a rainstorm in Hackney. I wanted the beat to feel like heavy raindrops hitting a vinyl record." },
        { id: "02", title: "CELESTIAL_VOID", duration: "03:45", lyrics: "Floating in the purple light / No more stars in the digital night / We are the echoes of the sun / Before the morning has begun...", commentary: "I used a synthesized 1970s analog bass for this. It represents the grounding force in a drifting universe." },
        { id: "03", title: "URBAN_ARTIFACT_V1", duration: "05:10", lyrics: "Street lights humming a low-fi tune / Waiting for the manga moon / Asphalt whispers, neon sighs / Looking through electric eyes...", commentary: "The 'manga moon' is a metaphor for the way art can light up the city at night when everything feels cold and industrial." },
    ]
};

export default function AlbumWorld() {
    const [activeTab, setActiveTab] = useState<"lyrics" | "commentary" | "art">("lyrics");
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isPurchasing, setIsPurchasing] = useState(false);
    const router = useRouter();

    const currentTrack = ALBUM.tracks[currentTrackIndex];

    const handleNext = () => setCurrentTrackIndex((prev) => (prev + 1) % ALBUM.tracks.length);
    const handlePrev = () => setCurrentTrackIndex((prev) => (prev - 1 + ALBUM.tracks.length) % ALBUM.tracks.length);

    const handlePurchase = async () => {
        setIsPurchasing(true);
        const result = await purchaseAlbum(ALBUM.id);

        if (result.success) {
            router.push('/vault');
        } else if (result.error) {
            if (result.error.includes('sign in')) {
                router.push('/auth');
            } else {
                alert(result.error);
            }
        }
        setIsPurchasing(false);
    };

    return (
        <div className="min-h-screen bg-brand-bg text-white overflow-hidden relative selection:bg-brand-cyan selection:text-black">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(123,92,255,0.1)_0%,_transparent_100%)] pointer-events-none"></div>

            {/* Header HUD */}
            <header className="fixed top-0 z-[60] w-full px-8 py-6 flex items-center justify-between pointer-events-none">
                <a href="/artist/aria-luna" className="pointer-events-auto flex items-center gap-2 group">
                    <div className="w-8 h-8 flex items-center justify-center bg-white text-black rotate-45 group-hover:rotate-0 transition-transform">
                        <ArrowLeft size={16} className="-rotate-45 group-hover:rotate-0 transition-transform" />
                    </div>
                    <span className="font-manga text-[10px] tracking-widest text-zinc-500 group-hover:text-white uppercase">Back to World</span>
                </a>
                <div className="pointer-events-auto flex gap-4">
                    <button className="w-10 h-10 flex items-center justify-center glass border border-white/10 hover:border-brand-pink transition-colors">
                        <Heart size={16} />
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center glass border border-white/10 hover:border-brand-cyan transition-colors">
                        <Share2 size={16} />
                    </button>
                </div>
            </header>

            {/* Main World Content */}
            <main className="min-h-screen w-full flex flex-col lg:flex-row items-center justify-center px-8 lg:px-20 pt-32 pb-40 gap-12 lg:gap-24 relative z-10">

                {/* Left Aspect: The Artifact (Vinyl Mode) */}
                <section className="lg:w-1/2 flex flex-col items-center justify-center space-y-12 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-brand-bg/80 backdrop-blur-xl px-4 py-2 border-2 border-brand-cyan/30 manga-panel -rotate-2 text-[10px] font-black tracking-widest uppercase flex items-center gap-3 absolute top-0 lg:top-10 z-20 shadow-[0_0_20px_rgba(0,245,255,0.1)]"
                    >
                        <span className="text-brand-cyan">Master_Artifact</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse"></span>
                        <span>Serial: 2026-AE-001</span>
                    </motion.div>
                    <motion.div
                        className="relative group cursor-pointer"
                        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        {/* Glow Aura */}
                        <div className="absolute -inset-20 bg-brand-purple/20 blur-[150px] rounded-full group-hover:bg-brand-pink/20 transition-all duration-1000"></div>

                        {/* Spinning Vinyl Visual */}
                        <div className="relative">
                            {/* Vinyl Ring with Outer Depth */}
                            <div className="relative aspect-square w-[320px] md:w-[480px] bg-[#050505] rounded-full ring-8 ring-white/5 shadow-[0_0_100px_rgba(0,0,0,0.9),0_0_40px_rgba(123,92,255,0.2)] flex items-center justify-center overflow-hidden">

                                {/* Realistic Vinyl Grooves (Animate Slightly) */}
                                <motion.div
                                    className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_center,_#111_0%,_#050505_2px,_#111_4px)] opacity-40"
                                    animate={{ rotate: isPlaying ? [0, 1] : 0 }}
                                    transition={{ duration: 0.1, repeat: Infinity, ease: "linear" }}
                                />

                                {/* THE ALBUM COVER (Stuck to the vinyl) */}
                                <motion.div
                                    className="relative w-[280px] md:w-[420px] aspect-square rounded-full z-10 overflow-hidden shadow-inner border border-white/10"
                                    animate={{ rotate: isPlaying ? 360 : 0 }}
                                    transition={{ duration: 6, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
                                >
                                    <Image src={ALBUM.cover} alt="Vinyl Cover" fill className="object-cover contrast-125 brightness-75 mix-blend-screen" />

                                    {/* Vinyl Reflections / Highlights */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-30"></div>
                                    <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-transparent to-black/40"></div>

                                    {/* Middle Spindle Hole */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-6 h-6 bg-brand-bg rounded-full border-4 border-[#111] shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] z-20"></div>
                                    </div>
                                </motion.div>

                                {/* Surface Specular Highlight (Static) */}
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(255,255,255,0.05)_0%,_transparent_60%)] pointer-events-none z-30"></div>
                            </div>

                            {/* Stylized Tonearm / Needle */}
                            <motion.div
                                className="absolute -top-10 -right-4 w-4 h-64 bg-zinc-800 rounded-full z-40 origin-top shadow-xl border-l border-white/5"
                                animate={{ rotate: isPlaying ? [25, 27, 25] : 15 }}
                                transition={{ duration: 4, repeat: isPlaying ? Infinity : 0, ease: "easeInOut" }}
                            >
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-10 bg-zinc-700 rounded-sm border border-white/10 shadow-lg">
                                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-zinc-400"></div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Album Cinematic Title Overlay (Manga Style) */}
                        <div className="absolute -bottom-10 -left-10 md:-bottom-20 md:-left-20">
                            <h2 className="text-6xl md:text-9xl font-manga uppercase italic tracking-tighter text-white drop-shadow-[10px_10px_0px_#7B5CFF] whitespace-nowrap -rotate-2">
                                {ALBUM.title}
                            </h2>
                        </div>
                    </motion.div>

                    <div className="text-center space-y-2 opacity-60">
                        <div className="font-display font-black text-xs tracking-[0.2em]">{ALBUM.artist}</div>
                        <div className="font-manga text-xl tracking-widest italic">{ALBUM.genre}</div>
                    </div>
                </section>

                {/* Right Aspect: The Liner Notes / Interface */}
                <section className="lg:w-1/2 w-full max-w-2xl flex flex-col gap-8">
                    {/* Tab Control (Manga Style HUD) */}
                    <nav className="flex items-center gap-4 mb-4">
                        {[
                            { id: "lyrics", label: "LYRICS", icon: Mic2 },
                            { id: "commentary", label: "LORE", icon: Info },
                            { id: "art", label: "ARTIFACTS", icon: Layers }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`flex-1 flex items-center justify-center gap-3 py-4 border-2 font-display font-black text-[10px] tracking-widest transition-all ${activeTab === tab.id
                                    ? "bg-brand-cyan text-black border-black shadow-[4px_4px_0px_#FF2E88] -translate-y-1"
                                    : "bg-white/5 text-zinc-500 border-white/10 hover:bg-white/10"
                                    }`}
                            >
                                <tab.icon size={12} />
                                {tab.label}
                            </button>
                        ))}
                    </nav>

                    {/* Content Box (Manga Panel) */}
                    <div className="flex-1 manga-panel bg-white p-8 md:p-12 min-h-[400px] flex flex-col justify-between group">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab + currentTrackIndex}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="space-y-2">
                                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Track_{currentTrack.id}</span>
                                    <h3 className="text-4xl md:text-5xl font-manga text-black uppercase leading-none italic">{currentTrack.title}</h3>
                                </div>

                                <div className="h-[200px] overflow-y-auto no-scrollbar pr-4 text-black border-l-4 border-brand-purple/10 pl-6">
                                    {activeTab === "lyrics" && (
                                        <p className="text-xl md:text-2xl font-bold uppercase tracking-tight leading-[1.6] whitespace-pre-line italic">
                                            {currentTrack.lyrics}
                                        </p>
                                    )}
                                    {activeTab === "commentary" && (
                                        <div className="space-y-4">
                                            <span className="font-manga text-sm text-brand-purple underline decoration-brand-pink underline-offset-4 decoration-2">ARIA_NARRATION:</span>
                                            <p className="text-lg font-bold italic leading-relaxed">
                                                "{currentTrack.commentary}"
                                            </p>
                                        </div>
                                    )}
                                    {activeTab === "art" && (
                                        <div className="grid grid-cols-2 gap-4">
                                            {[1, 2, 3, 4].map(i => (
                                                <div key={i} className="aspect-square bg-zinc-100 border-2 border-black flex items-center justify-center group-hover:bg-brand-cyan/20 transition-colors">
                                                    <Image src={ALBUM.cover} alt="Art piece" width={150} height={150} className="grayscale mix-blend-multiply opacity-50" />
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Secondary Track Visualizer HUD */}
                        <div className="pt-8 border-t-2 border-zinc-100 flex items-center justify-between text-black">
                            <div className="flex items-center gap-4">
                                <div className="flex gap-1">
                                    {[0.2, 0.8, 0.4, 1.0, 0.6].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            className="w-1 bg-brand-pink"
                                            animate={{ height: isPlaying ? [10, 30, 10] : 10 }}
                                            transition={{ duration: 0.5 + i * 0.1, repeat: Infinity }}
                                        />
                                    ))}
                                </div>
                                <span className="font-display font-black text-[10px] tracking-widest uppercase text-zinc-400">Audio_Master_Flux</span>
                            </div>
                            <div className="font-display font-black text-[10px] tracking-widest uppercase italic bg-zinc-100 px-3 py-1">
                                {ALBUM.tracks.length - currentTrackIndex} Tracks Remaining
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Tactile Player Footer HUD */}
            <footer className="fixed bottom-0 z-50 w-full bg-brand-bg/80 backdrop-blur-3xl border-t-4 border-white p-6 px-12 md:px-24 flex items-center justify-between">
                <div className="flex items-center gap-12 flex-1">
                    <div className="flex flex-col">
                        <span className="text-brand-pink font-black text-[10px] tracking-[0.3em] uppercase underline decoration-white underline-offset-4">Now Exploring Universe</span>
                        <h4 className="text-3xl font-manga uppercase tracking-tighter italic">{ALBUM.title}</h4>
                    </div>

                    <div className="hidden lg:flex items-center gap-10 flex-1 px-12">
                        <button onClick={handlePrev} className="text-zinc-500 hover:text-white transition-all transform hover:-translate-x-1"><SkipBack size={24} /></button>
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-16 h-16 bg-white text-black flex items-center justify-center hover:bg-brand-cyan transition-all shadow-[8px_8px_0px_#7B5CFF] hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                        >
                            {isPlaying ? <Disc className="animate-spin" size={32} /> : <Play fill="currentColor" size={32} />}
                        </button>
                        <button onClick={handleNext} className="text-zinc-500 hover:text-white transition-all transform hover:translate-x-1"><SkipForward size={24} /></button>

                        <div className="flex-1 flex flex-col gap-2">
                            <div className="flex justify-between text-[8px] font-black text-zinc-600 uppercase tracking-widest">
                                <span>Frequency Start</span>
                                <span>Master Artifact Quality</span>
                                <span>Universe End</span>
                            </div>
                            <div className="h-4 bg-zinc-900 border-2 border-white overflow-hidden relative group">
                                <motion.div
                                    className="absolute inset-y-0 left-0 bg-brand-cyan shadow-[0_0_20px_#00F5FF]"
                                    animate={{ width: isPlaying ? "100%" : "30%" }}
                                    transition={{ duration: 250, ease: "linear" }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-8 ml-12">
                    <button
                        onClick={handlePurchase}
                        disabled={isPurchasing}
                        className="px-10 py-4 bg-brand-purple text-white font-manga text-3xl shadow-[8px_8px_0px_#fff] hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
                    >
                        {isPurchasing ? <Loader2 className="animate-spin" size={24} /> : "BUY ARTIFACT"}
                    </button>
                </div>
            </footer>
        </div>
    );
}
