"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Play, Maximize2, Volume2, ChevronRight, ChevronLeft, Zap, Layers } from "lucide-react";

interface PreviewVideo {
    id: string;
    title: string;
    artist: string;
    videoUrl: string;
    poster: string;
    tag: string;
    description: string;
}

const PREVIEWS: PreviewVideo[] = [
    {
        id: "zara-dance",
        title: "KENTE RHYTHM",
        artist: "ZARA KENTE",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stylized-woman-with-neon-lights-22769-preview.mp4",
        poster: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1974&auto=format&fit=crop",
        tag: "LIVE_NOW",
        description: "Weaving digital rhythmic patterns into the future of sound."
    },
    {
        id: "kwame-pulse",
        title: "LAGOS VOID",
        artist: "KWAME VOID",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-animation-of-a-futuristic-city-34351-preview.mp4",
        poster: "https://images.unsplash.com/photo-1523413363574-c3c444adfc99?q=80&w=1974&auto=format&fit=crop",
        tag: "DROP_SOON",
        description: "Street culture meets digital artifacts in the heart of Lagos 3000."
    },
    {
        id: "nneka-soul",
        title: "ANCESTRAL LOOP",
        artist: "NNEKA DREAM",
        videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-digital-glitch-effects-9742-preview.mp4",
        poster: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1974&auto=format&fit=crop",
        tag: "VAULT_ONLY",
        description: "Ancestral frequencies echoing through a digital void."
    }
];

export default function VideoSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState<string | null>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const next = () => setActiveIndex((prev) => (prev + 1) % PREVIEWS.length);
    const prev = () => setActiveIndex((prev) => (prev - 1 + PREVIEWS.length) % PREVIEWS.length);

    return (
        <section className="relative py-24 md:py-40 overflow-hidden bg-brand-bg musiq-grid">
            {/* Animated Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-1/4 -left-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-brand-purple/30 rounded-full blur-[80px] md:blur-[120px] animate-pulse" />
                <div className="absolute bottom-1/4 -right-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-brand-cyan/20 rounded-full blur-[80px] md:blur-[120px] animate-pulse delay-1000" />
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-12 md:mb-20">
                    <div className="space-y-4 md:space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full"
                        >
                            <Zap size={14} className="text-brand-cyan animate-pulse" />
                            <span className="font-display font-black text-[10px] tracking-[0.2em] uppercase text-white/80">
                                WORLD_PREVIEWS_v3.0
                            </span>
                        </motion.div>
                        <h2 className="text-5xl md:text-[8vw] font-manga uppercase italic leading-[0.85] tracking-tighter">
                            THE <span className="cyan-gradient">SIGHTS</span> <br /> OF THE VOID
                        </h2>
                    </div>

                    <div className="flex gap-4 p-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl self-start md:self-auto">
                        <button
                            onClick={prev}
                            className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white hover:text-black transition-all group"
                        >
                            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={next}
                            className="w-14 h-14 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white hover:text-black transition-all group"
                        >
                            <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>

                <div className="relative h-[400px] md:h-[600px] flex items-center justify-center">
                    <AnimatePresence mode="popLayout">
                        {PREVIEWS.map((preview, i) => {
                            const offset = (i - activeIndex + PREVIEWS.length) % PREVIEWS.length;
                            const isActive = offset === 0;
                            const isPrev = offset === PREVIEWS.length - 1;
                            const isNext = offset === 1;

                            if (!isActive && !isPrev && !isNext) return null;

                            const xOffset = isMobile ? 80 : 350;

                            return (
                                <motion.div
                                    key={preview.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.8, x: isNext ? xOffset : -xOffset }}
                                    animate={{
                                        opacity: isActive ? 1 : 0.4,
                                        scale: isActive ? 1.05 : 0.85,
                                        x: isActive ? 0 : isNext ? xOffset : -xOffset,
                                        zIndex: isActive ? 30 : 10,
                                        filter: isActive ? "grayscale(0%)" : "grayscale(100%) blur(4px)",
                                    }}
                                    exit={{ opacity: 0, scale: 0.8, x: isPrev ? -xOffset : xOffset }}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    className="absolute w-full max-w-[90vw] md:max-w-[800px] aspect-video cursor-pointer"
                                    onClick={() => !isActive && setActiveIndex(i)}
                                    onMouseEnter={() => setIsHovered(preview.id)}
                                    onMouseLeave={() => setIsHovered(null)}
                                >
                                    {/* High-End Panel Container */}
                                    <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-4 border-white shadow-[0_40px_100px_rgba(0,0,0,0.8)] transition-all group">

                                        {/* Video/Image Background */}
                                        <div className="absolute inset-0 bg-zinc-900">
                                            <video
                                                src={preview.videoUrl}
                                                poster={preview.poster}
                                                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[2s]"
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

                                            {/* Advanced Scanlines */}
                                            <div className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-overlay">
                                                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]" />
                                            </div>
                                        </div>

                                        {/* HUD Elements */}
                                        <div className="absolute inset-0 p-8 flex flex-col justify-between z-20 pointer-events-none">
                                            <div className="flex justify-between items-start">
                                                <div className="flex flex-col gap-2">
                                                    <span className="px-3 py-1 bg-brand-pink font-display font-black text-[9px] tracking-widest text-white rounded-sm self-start">
                                                        {preview.tag}
                                                    </span>
                                                    {isActive && (
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: "100%" }}
                                                            className="h-1 bg-brand-cyan/50 rounded-full"
                                                        />
                                                    )}
                                                </div>
                                                <div className="flex gap-2">
                                                    <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white pointer-events-auto hover:bg-brand-cyan hover:text-black transition-colors">
                                                        <Maximize2 size={16} />
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <div className="flex items-end justify-between">
                                                    <div>
                                                        <motion.h3
                                                            animate={{ y: isActive ? 0 : 20, opacity: isActive ? 1 : 0 }}
                                                            className="text-5xl md:text-7xl font-manga text-white tracking-widest leading-none mb-2"
                                                        >
                                                            {preview.title}
                                                        </motion.h3>
                                                        <motion.p
                                                            animate={{ y: isActive ? 0 : 20, opacity: isActive ? 0.8 : 0 }}
                                                            className="font-display font-black text-xs text-brand-cyan uppercase tracking-tighter"
                                                        >
                                                            ARTIFACT_HOLDER // {preview.artist}
                                                        </motion.p>
                                                    </div>
                                                    <motion.button
                                                        animate={{ scale: isActive ? 1 : 0.8, opacity: isActive ? 1 : 0 }}
                                                        className="pointer-events-auto w-20 h-20 rounded-full bg-white text-black flex items-center justify-center hover:bg-brand-pink transition-colors shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                                                    >
                                                        <Play size={32} fill="currentColor" className="ml-1" />
                                                    </motion.button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Kente Pattern Accent Border (Only on Hover/Active) */}
                                        <div className={`absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-brand-pink via-brand-purple to-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity`} />
                                    </div>

                                    {/* Backdrop for 3D depth */}
                                    {isActive && (
                                        <div className="absolute -inset-10 bg-brand-cyan/20 blur-[80px] -z-10 rounded-full animate-pulse" />
                                    )}
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Modern Navigation / Info */}
                <div className="mt-32 grid grid-cols-1 md:grid-cols-3 items-center gap-12">
                    <div className="flex items-center gap-6">
                        <div className="text-6xl font-manga text-brand-cyan tabular-nums leading-none">
                            0{activeIndex + 1}
                        </div>
                        <div className="h-0.5 flex-1 bg-white/10 relative overflow-hidden">
                            <motion.div
                                className="absolute inset-y-0 left-0 bg-brand-cyan"
                                initial={{ width: "0%" }}
                                animate={{ width: `${((activeIndex + 1) / PREVIEWS.length) * 100}%` }}
                                transition={{ type: "spring", stiffness: 100 }}
                            />
                        </div>
                        <div className="text-2xl font-manga text-white/20 tabular-nums">
                            0{PREVIEWS.length}
                        </div>
                    </div>

                    <div className="text-center font-display font-black text-[10px] text-zinc-500 uppercase tracking-[0.5em] animate-pulse">
                        STREAMING_LORE_BUFFER_ACTIVE
                    </div>

                    <div className="flex justify-end gap-3">
                        {PREVIEWS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveIndex(i)}
                                className={`w-3 h-3 rounded-full transition-all duration-500 border-2 ${i === activeIndex ? 'w-10 bg-brand-cyan border-brand-cyan' : 'bg-transparent border-white/20 hover:border-white'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Vertical Decorative HUD */}
            <div className="absolute top-1/2 left-8 -translate-y-1/2 hidden lg:flex flex-col gap-20 opacity-30">
                <div className="vertical-text font-display text-[9px] font-black uppercase tracking-[1em] text-white">
                    // SENSOR_DETECTION_O5
                </div>
                <div className="flex flex-col gap-1 items-center">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className={`w-1 h-8 bg-brand-cyan ${i === 2 ? 'animate-pulse' : 'opacity-20'}`} />
                    ))}
                </div>
            </div>
        </section>
    );
}
