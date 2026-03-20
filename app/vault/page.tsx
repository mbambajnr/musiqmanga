"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Hexagon, Zap, Star, LayoutGrid, List, ArrowUpRight, Lock, Share2, X, Menu, Calendar, Users, BookOpen, User, LogOut } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { useEffect } from "react";
import { signOut } from "../auth/actions";
import { getOwnedArtifacts } from "../actions/vault";

const OWNED_ARTIFACTS = [
    {
        id: "ethereal-echoes",
        title: "ETHEREAL ECHOES",
        artist: "ARIA LUNA",
        type: "MASTER_LP",
        rarity: "LEGENDARY",
        color: "#00F5FF",
        image: "/ethereal_echoes.png",
        serial: "MM-001-A",
        perks: ["SIGNED_AUTOBIOGRAPHY", "1V1_MEETING"]
    },
    {
        id: "midnight-solitude",
        title: "MIDNIGHT SOLITUDE",
        artist: "ARIA LUNA",
        type: "LIMITED_DROP",
        rarity: "RARE",
        color: "#7B5CFF",
        image: "/album_mockup.png",
        serial: "MM-042-B",
        perks: ["SIGNED_AUTOBIOGRAPHY"]
    }
];

const BADGES = [
    { name: "EARLY SUPPORTER", icon: Zap, status: "UNLOCKED", color: "#FF2E88" },
    { name: "MASTER COLLECTOR", icon: Shield, status: "UNLOCKED", color: "#00F5FF" },
    { name: "LORE SEEKER", icon: Hexagon, status: "LOCKED", color: "#333" },
    { name: "VINYL PROPHET", icon: Star, status: "LOCKED", color: "#333" },
];

export default function VaultPage() {
    const [showShareModal, setShowShareModal] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [schedulingArtifact, setSchedulingArtifact] = useState<any>(null);
    const [user, setUser] = useState<any>(null);
    const [ownedArtifacts, setOwnedArtifacts] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        const loadData = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);

            if (user) {
                const artifacts = await getOwnedArtifacts();
                setOwnedArtifacts(artifacts);
            }
            setIsLoading(false);
        };
        loadData();
    }, [supabase]);

    return (
        <div className="min-h-screen bg-brand-bg text-white musiq-grid selection:bg-brand-pink overflow-x-hidden">
            {/* Background HUD Grid */}
            <div className="fixed inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

            {/* Navigation HUD */}
            <nav className="fixed top-0 z-[100] w-full bg-brand-bg/80 backdrop-blur-xl border-b-2 border-white/5 px-6 md:px-16 py-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 bg-brand-purple border-2 border-white shadow-[4px_4px_0px_#FF2E88]"></div>
                    <span className="font-manga text-2xl md:text-3xl tracking-wider text-white uppercase italic">MY_VAULT</span>
                </Link>
                <div className="hidden lg:flex items-center gap-10 font-display text-[11px] font-black tracking-[0.3em] uppercase">
                    <Link href="/" className="hover:text-brand-cyan transition-colors">HOME</Link>
                    <Link href="/artist/aria-luna" className="hover:text-brand-purple transition-colors">WORLDS</Link>
                    <Link href="/market" className="hover:text-brand-cyan transition-colors">MARKET</Link>
                    <span className="text-brand-pink border-b-2 border-brand-pink">VAULT</span>
                </div>
                <div className="flex items-center gap-4 md:gap-6">
                    <div className="hidden sm:flex flex-col items-end">
                        <span className="text-[10px] font-black text-zinc-500 uppercase">Collector_Level</span>
                        <span className="font-manga text-xl text-brand-cyan">RANK_S</span>
                    </div>
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-zinc-900 border-2 border-white shadow-[4px_4px_0px_#7B5CFF] flex items-center justify-center">
                        <User size={20} className="text-white" />
                    </div>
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

            <main className="relative pt-32 pb-40 px-8 md:px-16 max-w-7xl mx-auto space-y-32">

                {/* Header Section */}
                <header className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                    <div className="space-y-6">
                        <span className="inline-block py-1 px-3 bg-brand-pink font-display text-[10px] font-black tracking-widest uppercase italic">The Private Archive</span>
                        <h1 className="text-7xl md:text-9xl font-manga leading-[0.85] tracking-tighter uppercase italic drop-shadow-[8px_8px_0px_#7B5CFF]">
                            THE <br /> <span className="text-brand-cyan">VAULT.</span>
                        </h1>
                    </div>
                </header>

                {/* Share Modal Trigger */}
                <div className="flex justify-center -mt-10">
                    <button
                        onClick={() => setShowShareModal(true)}
                        className="w-full md:w-auto px-10 py-4 bg-brand-cyan text-black font-manga text-xl md:text-2xl shadow-[8px_8px_0px_#7B5CFF] hover:bg-white transition-all flex items-center justify-center gap-4"
                    >
                        <Share2 size={24} />
                        SHARE_MY_RANK_01
                    </button>
                </div>

                <AnimatePresence>
                    {showShareModal && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
                        >
                            <motion.div
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                className="max-w-md w-full manga-panel bg-white p-10 space-y-8 relative"
                            >
                                <button onClick={() => setShowShareModal(false)} className="absolute top-4 right-4 text-zinc-400 hover:text-black hover:rotate-90 transition-all">
                                    <X size={24} />
                                </button>

                                <div className="text-center space-y-4">
                                    <span className="text-[10px] font-black tracking-widest uppercase text-zinc-400">Gen_Social_Dossier</span>
                                    <h2 className="text-5xl font-manga text-black uppercase leading-none">RANK_S_COLLECTOR</h2>
                                </div>

                                {/* Preview Card */}
                                <div className="aspect-[4/5] bg-brand-bg manga-panel p-8 flex flex-col justify-between relative overflow-hidden musiq-grid">
                                    <div className="absolute top-0 right-0 p-4 font-manga text-brand-cyan text-4xl italic opacity-50">#881</div>

                                    <div className="space-y-4 relative z-10">
                                        <div className="w-16 h-1 bg-brand-pink"></div>
                                        <h3 className="text-5xl font-manga uppercase italic leading-none">MUSIQ_FAN</h3>
                                        <div className="flex gap-2">
                                            <Zap size={16} className="text-brand-cyan" />
                                            <Shield size={16} className="text-brand-purple" />
                                        </div>
                                    </div>

                                    <div className="space-y-4 relative z-10">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Top_Artifact</div>
                                        <div className="text-2xl font-manga text-brand-pink uppercase leading-none">ETHEREAL_ECHOES</div>
                                        <div className="h-2 bg-zinc-900 border border-white/10 relative">
                                            <div className="absolute inset-y-0 left-0 bg-brand-cyan w-[78%] shadow-[0_0_15px_#00F5FF]"></div>
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-white/10 flex justify-between items-center relative z-10">
                                        <div className="font-manga text-white text-2xl">MUSIQ<span className="text-brand-purple">M</span></div>
                                        <div className="text-[8px] font-black uppercase tracking-widest text-zinc-600">Verified_Culture</div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <button className="py-4 border-2 border-black font-manga text-xl hover:bg-brand-pink hover:text-white transition-all">STORY_MODE</button>
                                    <button className="py-4 border-2 border-black font-manga text-xl hover:bg-brand-cyan hover:text-black transition-all">X_STATUS</button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Scheduling Modal */}
                <AnimatePresence>
                    {schedulingArtifact && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6"
                        >
                            <motion.div
                                initial={{ scale: 0.9, y: 30 }}
                                animate={{ scale: 1, y: 0 }}
                                className="max-w-xl w-full bg-white text-black manga-panel p-6 md:p-10 space-y-6 md:space-y-8 relative overflow-hidden"
                            >
                                <div className="absolute -top-4 -right-4 font-manga text-[80px] md:text-[120px] text-black/[0.03] italic leading-none select-none pointer-events-none -rotate-12">SESSION_A</div>

                                <button onClick={() => setSchedulingArtifact(null)} className="absolute top-4 right-4 hover:rotate-90 transition-all font-black">
                                    <X size={24} />
                                </button>

                                <div className="space-y-4 relative z-10">
                                    <span className="bg-brand-pink text-white px-3 py-1 font-display text-[10px] font-black uppercase tracking-widest">Ownership_Perk_Level_03</span>
                                    <h2 className="text-4xl md:text-5xl font-manga uppercase italic leading-none">SCHEDULE_1V1_<span className="text-brand-purple">SESSION</span></h2>
                                    <p className="text-xs font-black text-zinc-400 uppercase tracking-widest">Connect with {schedulingArtifact.artist} for a private story dialogue.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                                    <div className="space-y-4">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Step_01: Select_Time_Tunnel</div>
                                        <div className="space-y-2">
                                            {["MARCH_12_14:00_PST", "MARCH_14_10:00_PST", "MARCH_18_16:00_PST"].map((time) => (
                                                <button key={time} className="w-full text-left py-3 px-4 border-2 border-zinc-100 font-manga text-lg md:text-xl hover:bg-brand-cyan transition-all flex justify-between items-center group">
                                                    {time}
                                                    <Calendar size={16} className="opacity-0 group-hover:opacity-100" />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Step_02: Context_Binding</div>
                                        <textarea className="w-full h-32 border-2 border-zinc-100 p-4 font-display text-xs focus:border-brand-purple outline-none" placeholder="What parts of my lore would you like to discuss?"></textarea>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setSchedulingArtifact(null)}
                                    className="w-full py-4 bg-black text-white font-manga text-2xl shadow-[6px_6px_0px_#7B5CFF] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                                >
                                    BOND_SESSION_NOW
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Collection Grid */}
                <section className="space-y-16">
                    <div className="flex items-center gap-6">
                        <h2 className="text-4xl font-manga uppercase italic tracking-tighter">MASTER ARTIFACTS</h2>
                        <div className="flex-1 h-[2px] bg-white/5"></div>
                        <span className="font-display font-black text-[10px] text-zinc-500">OWNED: {ownedArtifacts.length}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {isLoading ? (
                            <div className="col-span-full py-20 text-center font-manga text-2xl animate-pulse">CONNECTING_TO_DATABASE...</div>
                        ) : ownedArtifacts.length > 0 ? (
                            ownedArtifacts.map((vaultItem) => {
                                const artifact = vaultItem.album;
                                return (
                                    <Link key={vaultItem.id} href={`/album/${artifact.slug}`}>
                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            className="group manga-panel bg-white p-6 md:p-8 flex flex-col md:flex-row gap-10 items-center cursor-pointer relative overflow-hidden"
                                        >
                                            <div className="absolute top-0 right-0 font-manga text-[10vw] text-black/5 leading-none select-none pointer-events-none">{vaultItem.serial_number}</div>

                                            <div className="relative w-48 aspect-square bg-zinc-100 flex-shrink-0 group-hover:shadow-[0_0_30px_rgba(123,92,255,0.3)] transition-all">
                                                <Image src={artifact.cover_url || "/album_mockup.png"} alt={artifact.title} fill className="object-cover grayscale group-hover:grayscale-0 transition-grayscale duration-700" />
                                                <div className="absolute bottom-0 right-0 w-8 h-8 bg-black text-white flex items-center justify-center">
                                                    <ArrowUpRight size={16} />
                                                </div>
                                            </div>

                                            <div className="flex-1 space-y-4 text-black text-center md:text-left">
                                                <div className="flex flex-wrap justify-center md:justify-start gap-3 items-center">
                                                    <span className="py-1 px-3 bg-black text-white font-display text-[9px] font-black tracking-widest uppercase">MASTER_LP</span>
                                                    <span className="text-[9px] font-black tracking-widest uppercase italic text-brand-purple">{artifact.rarity_level}</span>
                                                </div>
                                                <h3 className="text-4xl md:text-5xl font-manga uppercase leading-none italic">{artifact.title}</h3>
                                                <div className="text-[10px] font-black uppercase tracking-tight text-zinc-400">
                                                    {artifact.artist?.name} • COLLECTED_{new Date(vaultItem.collected_at).getFullYear()}
                                                </div>
                                                <div className="pt-4 flex flex-wrap gap-4 justify-center md:justify-start">
                                                    <button className="flex items-center gap-2 px-3 py-2 bg-zinc-100 hover:bg-brand-cyan transition-all text-[9px] font-black uppercase tracking-widest border border-black/5">
                                                        <BookOpen size={14} /> READ_AUTOBIO
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </Link>
                                );
                            })
                        ) : (
                            <div className="col-span-full py-20 text-center space-y-6">
                                <div className="font-manga text-4xl text-zinc-700">VAULT_EMPTY</div>
                                <p className="text-sm font-black text-zinc-500 uppercase tracking-widest">You haven't bound any digital souls to your identity yet.</p>
                                <Link href="/market" className="inline-block px-12 py-4 bg-brand-cyan text-black font-manga text-2xl shadow-[8px_8px_0px_#fff]">ENTER MARKET</Link>
                            </div>
                        )}

                        {/* Empty Slot Placeholder */}
                        <div className="manga-panel border-4 border-dashed border-white/10 bg-transparent p-12 flex flex-col items-center justify-center text-zinc-700 space-y-6">
                            <div className="text-6xl font-manga">+</div>
                            <div className="font-manga text-2xl uppercase tracking-widest">Awaiting_Drop</div>
                            <Link href="/" className="px-6 py-2 border-2 border-zinc-700 text-xs font-black uppercase hover:text-white hover:border-white transition-all">Go to Store</Link>
                        </div>
                    </div>
                </section>

                {/* Achievements / Badges Section */}
                <section className="space-y-16">
                    <div className="flex items-center gap-6">
                        <h2 className="text-4xl font-manga uppercase italic tracking-tighter">REPUTATION_BADGES</h2>
                        <div className="flex-1 h-[2px] bg-white/5"></div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {BADGES.map((badge) => (
                            <div key={badge.name} className={`manga-panel flex flex-col items-center justify-center p-10 space-y-6 text-center transition-all ${badge.status === 'LOCKED' ? 'opacity-20 grayscale bg-black/40' : 'bg-white text-black'}`}>
                                <div className="relative">
                                    {badge.status === 'LOCKED' && <Lock className="absolute -top-4 -right-4 text-zinc-500" size={16} />}
                                    <badge.icon size={48} strokeWidth={2.5} style={{ color: badge.color }} />
                                </div>
                                <div className="space-y-1">
                                    <div className="font-manga text-xl leading-none">{badge.name}</div>
                                    <div className="text-[9px] font-black uppercase tracking-widest text-zinc-400">{badge.status}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Collector Stats HUD */}
                <section className="bg-brand-purple p-12 manga-panel grid grid-cols-2 md:grid-cols-4 gap-12">
                    {[
                        { label: "Universe_Reach", value: "14%" },
                        { label: "Lore_Chapters", value: "3/12" },
                        { label: "Master_Seconds", value: "1,240" },
                        { label: "Resale_Value", value: "$124.50" },
                    ].map((stat) => (
                        <div key={stat.label} className="space-y-2">
                            <div className="text-[10px] font-black text-white/60 uppercase tracking-widest">{stat.label}</div>
                            <div className="text-4xl md:text-6xl font-manga text-white">{stat.value}</div>
                        </div>
                    ))}
                </section>

            </main>

            {/* Floating Status Bar */}
            <div className="fixed bottom-0 left-0 w-full z-50 bg-black/90 backdrop-blur-2xl border-t-2 border-brand-cyan p-4 px-6 md:px-8 flex items-center justify-between text-[8px] md:text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] md:tracking-widest">
                <div className="flex items-center gap-4 md:gap-6">
                    <span className="flex items-center gap-2">STATUS: <span className="text-brand-cyan animate-pulse">ONLINE</span></span>
                    <span className="hidden lg:inline italic">Connection_Tunnel_MM_01</span>
                </div>
                <div className="flex items-center gap-4 md:gap-8 text-white">
                    <span className="text-brand-pink border-b-2 border-brand-pink uppercase">
                        {user?.email?.split('@')[0] || "MUSIQ_FAN"}
                    </span>
                    <div className="h-4 w-px bg-white/20"></div>
                    <button
                        onClick={() => signOut()}
                        className="text-brand-pink flex items-center gap-2 hover:brightness-125 transition-all"
                    >
                        EXIT <LogOut size={12} />
                    </button>
                </div>
            </div>
        </div >
    );
}
