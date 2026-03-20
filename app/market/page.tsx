"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, Clock, Zap, ShoppingBag, ArrowRight, Star, AlertTriangle, Menu, X, BookOpen, Video, Users, Loader2 } from "lucide-react";
import { purchaseAlbum } from "../actions/vault";

const DROPS = [
    {
        id: "ethereal-echoes",
        title: "ETHEREAL ECHOES [DELUXE VINYL]",
        artist: "ZARA KENTE",
        price: "$45.00",
        type: "180G COLORED VINYL + LORE CHIP",
        rarity: "ULTRA_RARE",
        stock: "12/100",
        image: "https://images.unsplash.com/photo-1627773755483-f47ff115a6d0?q=80&w=2070&auto=format&fit=crop",
        color: "#00F5FF",
        perks: ["SIGNED_AUTOBIOGRAPHY", "1V1_MEETING"]
    },
    {
        id: "lagos-nights-tape",
        title: "LAGOS NIGHTS [TAPE]",
        artist: "KWAME VOID",
        price: "$18.00",
        type: "CHROME CASSETTE + DIGITAL VOID",
        rarity: "RARE",
        stock: "45/200",
        image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop",
        color: "#7B5CFF",
        perks: ["SIGNED_AUTOBIOGRAPHY"]
    },
    {
        id: "kente-loom-print",
        title: "KENTE LOOM [MASTER PRINT]",
        artist: "ZARA KENTE",
        price: "$65.00",
        type: "GICLEE PRINT + SOUL HASH",
        rarity: "EXALTED",
        stock: "3/50",
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1974&auto=format&fit=crop",
        color: "#FF2E88",
        perks: ["SIGNED_AUTOBIOGRAPHY", "1V1_MEETING"]
    }
];

export default function Marketplace() {
    const [timeLeft, setTimeLeft] = useState({ hours: 24, minutes: 59, seconds: 59 });
    const [isMinting, setIsMinting] = useState(false);
    const [mintStep, setMintStep] = useState(0);
    const [pendingItem, setPendingItem] = useState<any>(null);

    const MINT_STEPS = [
        "INITIALIZING_BOND",
        "GENERATING_SOUL_HASH",
        "BINDING_TO_IDENTITY",
        "ENCRYPTING_LORE_KEYS",
        "VERIFYING_ON_CHAIN",
        "ARTIFACT_SECURED"
    ];

    const [purchaseError, setPurchaseError] = useState<string | null>(null);

    const startMinting = async (item: any) => {
        setPurchaseError(null);
        setPendingItem(item);
        setIsMinting(true);
        setMintStep(0);

        // Call server action immediately
        const result = await purchaseAlbum(item.id);

        if (result.error) {
            if (result.error.includes('sign in')) {
                setIsMinting(false);
                window.location.href = '/auth'; // Use window.location for simpler redirect in this complex state
                return;
            }
            setPurchaseError(result.error);
            return;
        }

        // Proceed with animation if success
        let step = 0;
        const interval = setInterval(() => {
            step++;
            if (step < MINT_STEPS.length) {
                setMintStep(step);
            } else {
                clearInterval(interval);
            }
        }, 800);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-brand-bg text-white musiq-grid selection:bg-brand-cyan overflow-x-hidden">
            {/* Navigation */}
            <nav className="fixed top-0 z-[100] w-full bg-brand-bg/80 backdrop-blur-xl border-b-2 border-white/5 px-6 md:px-16 py-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-brand-purple border-2 border-white shadow-[4px_4px_0px_#FF2E88]"></div>
                    <span className="font-manga text-2xl md:text-3xl tracking-wider text-white uppercase italic">MUSIQ_MARKET</span>
                </Link>
                <div className="hidden lg:flex items-center gap-10 font-display text-[11px] font-black tracking-[0.3em] uppercase">
                    <Link href="/" className="hover:text-brand-cyan transition-colors">HOME</Link>
                    <Link href="/artist/aria-luna" className="hover:text-brand-purple transition-colors">WORLDS</Link>
                    <span className="text-brand-cyan border-b-2 border-brand-cyan">MARKET</span>
                    <Link href="/vault" className="hover:text-brand-pink transition-colors">VAULT</Link>
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-3 border-2 border-white hover:bg-brand-cyan hover:text-black transition-all">
                        <ShoppingBag size={20} />
                    </button>
                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden w-10 h-10 flex items-center justify-center border-2 border-white/20 text-white"
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="fixed inset-0 z-[99] bg-brand-bg flex flex-col items-center justify-center p-8 lg:hidden animate-in fade-in slide-in-from-top duration-300">
                        <div className="flex flex-col gap-8 text-center">
                            <Link onClick={() => setIsMenuOpen(false)} href="/" className="font-manga text-5xl hover:text-brand-cyan transition-colors italic">HOME</Link>
                            <Link onClick={() => setIsMenuOpen(false)} href="/artist/aria-luna" className="font-manga text-5xl hover:text-brand-cyan transition-colors italic">WORLDS</Link>
                            <Link onClick={() => setIsMenuOpen(false)} href="/market" className="font-manga text-5xl hover:text-brand-purple transition-colors italic">MARKET</Link>
                            <Link onClick={() => setIsMenuOpen(false)} href="/vault" className="font-manga text-5xl hover:text-brand-pink transition-colors italic">VAULT</Link>
                        </div>
                    </div>
                )}
            </nav>

            <main className="pt-32 pb-40 px-8 md:px-16 max-w-7xl mx-auto space-y-32">

                {/* Marketplace Hero & Countdown */}
                <section className="relative h-[60vh] flex flex-col justify-center items-center text-center space-y-12">
                    <div className="absolute inset-0 bg-brand-purple/10 blur-[120px] rounded-full animate-pulse"></div>

                    <div className="space-y-4 relative z-10">
                        <div className="inline-flex items-center gap-2 py-1 px-4 bg-brand-pink font-display text-[10px] font-black tracking-widest uppercase italic">
                            <Zap size={12} className="animate-bounce" /> Next Drop Incoming
                        </div>
                        <h1 className="text-7xl md:text-[10vw] font-manga leading-[0.8] tracking-tighter uppercase italic drop-shadow-[12px_12px_0px_#00F5FF]">
                            THE <br /> MARKET.
                        </h1>
                    </div>

                    {/* Glitchy Countdown HUD */}
                    <div className="relative z-10 bg-white text-black p-6 md:p-12 manga-panel shadow-[10px_10px_0px_#7B5CFF] md:shadow-[15px_15px_0px_#7B5CFF] min-w-full md:min-w-[320px]">
                        <div className="text-[10px] font-black tracking-widest uppercase mb-4 opacity-40">System_Time_Remaining</div>
                        <div className="flex items-center justify-center gap-4 md:gap-8 font-manga text-5xl md:text-8xl italic leading-none">
                            <div className="flex flex-col">
                                <span>{String(timeLeft.hours).padStart(2, '0')}</span>
                                <span className="text-[8px] md:text-[10px] uppercase font-black tracking-widest">Hrs</span>
                            </div>
                            <span className="animate-pulse">:</span>
                            <div className="flex flex-col">
                                <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
                                <span className="text-[8px] md:text-[10px] uppercase font-black tracking-widest">Min</span>
                            </div>
                            <span className="animate-pulse">:</span>
                            <div className="flex flex-col">
                                <span className="text-brand-pink">{String(timeLeft.seconds).padStart(2, '0')}</span>
                                <span className="text-[8px] md:text-[10px] uppercase font-black tracking-widest">Sec</span>
                            </div>
                        </div>
                        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-black uppercase tracking-tighter text-zinc-400">
                            <span>Drop_Status: ZARA_KENTE_SOLAR_V1</span>
                            <span>Security: VERIFIED_OWNER</span>
                        </div>
                    </div>
                </section>

                {/* Drops Grid */}
                <section className="space-y-16">
                    <div className="flex items-center gap-6">
                        <h2 className="text-4xl md:text-6xl font-manga uppercase italic tracking-tighter">ACTIVE_DROPS</h2>
                        <div className="flex-1 h-[2px] bg-white/5"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {DROPS.map((drop) => (
                            <div key={drop.id} className="group manga-panel bg-white overflow-hidden flex flex-col">
                                {/* Image Container */}
                                <div className="relative aspect-square bg-zinc-900 border-b-4 border-black group-hover:bg-zinc-800 transition-colors">
                                    <Image src={drop.image} alt={drop.title} fill className="object-cover grayscale group-hover:grayscale-0 group-active:grayscale-0 transition-grayscale duration-700" />

                                    {/* Rarity Tag */}
                                    <div className="absolute top-4 left-4 bg-black text-white px-2 py-1 text-[9px] font-black uppercase tracking-[0.2em] italic border-2 border-white/10" style={{ boxShadow: `4px 4px 0px ${drop.color}` }}>
                                        {drop.rarity}
                                    </div>

                                    {/* Progress Stock Bar */}
                                    <div className="absolute bottom-0 left-0 w-full h-1.5 bg-zinc-800 overflow-hidden">
                                        <motion.div
                                            className="h-full bg-brand-cyan"
                                            initial={{ width: "0%" }}
                                            animate={{ width: "70%" }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                        />
                                    </div>
                                </div>

                                {/* Info Container */}
                                <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                                    <div className="space-y-3 text-black text-center md:text-left">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{drop.type}</div>
                                        <h3 className="text-3xl font-manga uppercase leading-none italic">{drop.title}</h3>
                                        <div className="text-sm font-bold uppercase text-brand-purple">{drop.artist}</div>
                                    </div>

                                    {/* Perks Preview */}
                                    <div className="bg-zinc-50 p-2 border-2 border-black/5 flex gap-2">
                                        {drop.perks?.includes("SIGNED_AUTOBIOGRAPHY") && (
                                            <div title="Signed Autobiography Magazine attached" className="w-8 h-8 flex items-center justify-center bg-brand-cyan text-black">
                                                <BookOpen size={16} />
                                            </div>
                                        )}
                                        {drop.perks?.includes("1V1_MEETING") && (
                                            <div title="1v1 Artist Meeting access" className="w-8 h-8 flex items-center justify-center bg-brand-pink text-white">
                                                <Users size={16} />
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-baseline border-b-2 border-zinc-100 pb-2 text-black">
                                            <span className="font-manga text-3xl">{drop.price}</span>
                                            <span className="text-[10px] font-black tracking-widest uppercase">Stock: {drop.stock}</span>
                                        </div>
                                        <button
                                            onClick={() => startMinting(drop)}
                                            className="w-full py-4 bg-black text-white font-manga text-2xl hover:bg-brand-purple transition-all shadow-[6px_6px_0px_#fff] group-hover:shadow-[8px_8px_0px_#00F5FF]"
                                        >
                                            SECURE DROP
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Out of Stock / Teaser */}
                        <div className="manga-panel bg-zinc-900 flex flex-col items-center justify-center p-12 text-center text-zinc-600 space-y-6 opacity-60">
                            <Ticket size={48} className="rotate-12" />
                            <div className="space-y-2">
                                <h3 className="font-manga text-3xl uppercase">SOLD OUT</h3>
                                <p className="font-display font-black text-[10px] uppercase tracking-widest">Restocking_Q3_2026</p>
                            </div>
                            <button className="px-8 py-3 border-2 border-zinc-700 font-manga text-xl hover:bg-zinc-800 transition-all cursor-not-allowed">NOTIFY_ME</button>
                        </div>
                    </div>
                </section>

                {/* Minting Portal Overlay */}
                <AnimatePresence>
                    {isMinting && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-6 overflow-hidden"
                        >
                            {/* Matrix-style background pulse */}
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.15)_0,transparent_70%)]"></div>

                            <motion.div
                                initial={{ scale: 0.8, y: 50 }}
                                animate={{ scale: 1, y: 0 }}
                                className="max-w-2xl w-full space-y-12 relative z-10"
                            >
                                {/* Artifact Preview in HUD */}
                                <div className="flex flex-col items-center space-y-8">
                                    <div className="relative w-64 aspect-square manga-panel border-4 border-brand-cyan shadow-[0_0_50px_rgba(0,245,255,0.2)]">
                                        <Image src={pendingItem?.image} alt="Minting" fill className={`object-cover ${mintStep < 5 ? 'grayscale brightness-50' : 'grayscale-0'}`} />
                                        <div className="absolute inset-0 bg-brand-cyan/10 animate-pulse"></div>
                                        {/* Scanning Line */}
                                        {mintStep < 5 && (
                                            <motion.div
                                                animate={{ top: ["0%", "100%"] }}
                                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                                className="absolute inset-x-0 h-1 bg-brand-cyan shadow-[0_0_15px_#00F5FF] z-20"
                                            />
                                        )}
                                    </div>
                                    <h2 className="text-4xl font-manga text-white uppercase italic text-center leading-none">
                                        BINDING: <span className="text-brand-cyan">{pendingItem?.title}</span>
                                    </h2>
                                </div>

                                {/* Progress Bar & Status Text */}
                                <div className="space-y-6">
                                    <div className="flex justify-between items-end text-[10px] font-black uppercase tracking-[0.3em]">
                                        <span className="text-brand-cyan">System_Sequence_{mintStep + 1}/6</span>
                                        <span className="text-white">{MINT_STEPS[mintStep]}</span>
                                    </div>
                                    <div className="h-4 bg-zinc-900 border-2 border-white/10 relative overflow-hidden">
                                        <motion.div
                                            initial={{ width: "0%" }}
                                            animate={{ width: `${((mintStep + 1) / MINT_STEPS.length) * 100}%` }}
                                            className="h-full bg-brand-cyan shadow-[0_0_20px_#00F5FF]"
                                        />
                                    </div>
                                    {/* Console Log */}
                                    <div className="bg-zinc-900/50 p-6 font-display text-[9px] text-zinc-500 uppercase leading-relaxed border-l-2 border-brand-purple">
                                        <div className="animate-pulse">{'>'} IDENT_KEY: 0x8842...FF92</div>
                                        <div className={mintStep > 1 ? "text-brand-cyan" : ""}>{'>'} SOUL_HASH: {mintStep > 1 ? "GEN_SUCCESS_0192" : "PENDING..."}</div>
                                        <div className={mintStep > 4 ? "text-brand-pink" : ""}>{'>'} PROVENANCE: {mintStep > 4 ? "BLOCK_VERIFIED_74421" : "WAITING_FOR_CHAIN..."}</div>
                                    </div>
                                </div>

                                {/* Actions */}
                                {purchaseError ? (
                                    <div className="flex flex-col gap-6 text-center">
                                        <div className="text-brand-pink font-manga text-xl">{purchaseError}</div>
                                        <button
                                            onClick={() => setIsMinting(false)}
                                            className="px-10 py-4 border-2 border-white text-white font-manga text-xl"
                                        >
                                            RETRY_SIGNAL
                                        </button>
                                    </div>
                                ) : mintStep === 5 ? (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex flex-col gap-6"
                                    >
                                        <Link href="/vault" className="w-full">
                                            <button className="w-full py-6 bg-brand-cyan text-black font-manga text-3xl shadow-[8px_8px_0px_#fff] hover:bg-white transition-all uppercase">
                                                VIEW IN VAULT_01
                                            </button>
                                        </Link>
                                        <button
                                            onClick={() => setIsMinting(false)}
                                            className="text-[10px] font-black uppercase text-zinc-500 hover:text-white transition-colors"
                                        >
                                            Return_to_Market
                                        </button>
                                    </motion.div>
                                ) : (
                                    <div className="flex justify-center italic text-brand-pink font-manga text-xl animate-pulse">
                                        BINDING_IDENTITY_TO_SOUL...
                                    </div>
                                )}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Culture / FAQ Section */}
                <section className="bg-white p-12 md:p-24 manga-panel grid grid-cols-1 md:grid-cols-2 gap-20">
                    <div className="space-y-10">
                        <h2 className="text-6xl font-manga text-black uppercase leading-[0.8] tracking-tighter italic">MARKET <br /><span className="text-brand-pink underline decoration-black underline-offset-8">MANIFESTO.</span></h2>
                        <div className="space-y-6 font-display font-black text-[10px] uppercase tracking-widest text-zinc-500 leading-loose">
                            <p className="flex items-start gap-3"><Zap size={14} className="text-brand-cyan flex-shrink-0" /> Every drop is a master artifact. No streaming dilution.</p>
                            <p className="flex items-start gap-3"><Zap size={14} className="text-brand-cyan flex-shrink-0" /> Serial numbered digital souls. Permanent ownership.</p>
                            <p className="flex items-start gap-3"><Zap size={14} className="text-brand-cyan flex-shrink-0" /> Resale value protected by the culture. No rental fees.</p>
                        </div>
                    </div>
                    <div className="relative group cursor-help">
                        <div className="absolute inset-0 bg-brand-cyan/20 blur-[80px] group-hover:bg-brand-pink/20 transition-all"></div>
                        <div className="relative manga-panel border-black bg-white p-10 flex flex-col items-center justify-center space-y-6">
                            <AlertTriangle size={64} className="text-brand-pink animate-pulse" />
                            <h3 className="font-manga text-4xl text-black uppercase italic">ANTI_RENT_POLICY</h3>
                            <p className="text-xs font-bold text-black uppercase tracking-tight text-center">We do not provide access. <br /> We provide ownership. <br /> Read the full protocol in our Discord.</p>
                            <button className="w-full py-4 bg-brand-cyan text-black font-manga text-xl border-2 border-black hover:bg-black hover:text-white transition-all">ENTER DISCORD</button>
                        </div>
                    </div>
                </section>

            </main>

            {/* Floating Network HUD */}
            <footer className="fixed bottom-0 left-0 w-full z-50 bg-brand-bg/90 backdrop-blur-2xl border-t-2 border-brand-purple p-4 px-6 md:px-8 flex items-center justify-between">
                <div className="flex items-center gap-4 md:gap-6">
                    <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-brand-cyan animate-pulse"></div>
                    <span className="font-display font-black text-[8px] md:text-[9px] uppercase tracking-widest text-zinc-500">Node_Musiq_Market_v01_Stable</span>
                </div>
                <div className="hidden sm:flex items-center gap-6 md:gap-12 font-manga text-lg md:text-xl italic text-white/40">
                    <span>TX_GATEWAY: [ONLINE]</span>
                    <span className="hidden md:inline">Uptime: 99.99%</span>
                </div>
            </footer>
        </div>
    );
}
