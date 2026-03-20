"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Play, Menu, X, ShoppingBag, User } from "lucide-react";
import DigitalMagazine from "@/components/artist/DigitalMagazine";
import { createClient } from "@/utils/supabase/client";
import { useEffect } from "react";

interface Artist {
    id: string;
    name: string;
    bio: string;
    genre: string;
    followers: string;
    heroImage: string;
    albums: { id: string; title: string; year: string; image: string; price: string }[];
    chapters: { id: string; title: string; excerpt: string; image: string }[];
}

const ARIA_LUNA: Artist = {
    id: "zara-kente",
    name: "ZARA KENTE",
    bio: "The pioneer of Neo-Afrobeats. Weaving digital rhythmic patterns into the future.",
    genre: "NEO-AFROBEATS",
    followers: "128K",
    heroImage: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1974&auto=format&fit=crop",
    albums: [
        { id: "bronze-spirits", title: "BRONZE SPIRITS", year: "2026", image: "https://images.unsplash.com/photo-1627773755483-f47ff115a6d0?q=80&w=2070&auto=format&fit=crop", price: "$12.00" },
        { id: "lagos-nights", title: "LAGOS NIGHTS", year: "2025", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop", price: "$15.00" },
    ],
    chapters: [
        { id: "01", title: "THE PATTERN", excerpt: "Finding rhythm in the digital looms of Accra...", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1974&auto=format&fit=crop" },
        { id: "02", title: "NEON LAGOS", excerpt: "The moment the analog met the digital void in Nigeria.", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop" },
        { id: "03", title: "VOID_ECHO", excerpt: "Building a universe where sound never dies.", image: "https://images.unsplash.com/photo-1627773755483-f47ff115a6d0?q=80&w=2070&auto=format&fit=crop" },
    ],
};

export default function ArtistProfile() {
    const artist = ARIA_LUNA;
    const [showMagazine, setShowMagazine] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const supabase = createClient();

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
        };
        getUser();
    }, [supabase]);

    const magazinePages = artist.chapters.map((chapter) => ({
        id: parseInt(chapter.id),
        image: chapter.image,
        title: chapter.title,
        subtitle: `VOLUME_01 // CH.${chapter.id}`,
        content: chapter.excerpt,
        targetUrl: chapter.id === "01" ? "/album/bronze-spirits" :
            chapter.id === "02" ? "/market" :
                "/vault"
    }));

    return (
        <div className="min-h-screen bg-brand-bg text-white selection:bg-brand-pink overflow-x-hidden musiq-grid">
            {/* Navigation */}
            <nav className="fixed top-0 z-[100] w-full bg-brand-bg/80 backdrop-blur-xl border-b-2 border-white/5 px-6 md:px-16 py-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-brand-purple border-2 border-white shadow-[4px_4px_0px_#FF2E88]"></div>
                    <span className="font-manga text-2xl md:text-3xl tracking-wider text-white uppercase italic">ARTIST_WORLD</span>
                </Link>
                <div className="hidden lg:flex items-center gap-10 font-display text-[11px] font-black tracking-[0.3em] uppercase">
                    <Link href="/" className="hover:text-brand-cyan transition-colors">HOME</Link>
                    <span className="text-brand-purple border-b-2 border-brand-purple">WORLDS</span>
                    <Link href="/market" className="hover:text-brand-cyan transition-colors">MARKET</Link>
                    <Link href="/vault" className="hover:text-brand-pink transition-colors">VAULT</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/market" className="p-3 border-2 border-white hover:bg-brand-cyan hover:text-black transition-all">
                        <ShoppingBag size={20} />
                    </Link>
                    {user && (
                        <Link href="/vault" className="hidden sm:flex w-10 h-10 bg-zinc-900 border-2 border-white shadow-[4px_4px_0px_#7B5CFF] items-center justify-center">
                            <User size={20} className="text-white" />
                        </Link>
                    )}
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
                            <Link onClick={() => setIsMenuOpen(false)} href={user ? "/vault" : "/auth"}>
                                <button
                                    className="mt-12 px-10 py-4 bg-brand-cyan text-black font-manga text-2xl shadow-[8px_8px_0px_#fff]"
                                >
                                    {user ? "ENTER VAULT" : "SIGN IN"}
                                </button>
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
            {/* Immersive Hero */}
            <section className="relative h-screen w-full flex items-center justify-center p-6 md:p-12">
                <div className="absolute inset-0 z-0 opacity-40 grayscale contrast-150">
                    <Image src={artist.heroImage} alt={artist.name} fill className="object-cover" priority />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-brand-bg/50"></div>
                </div>

                <div className="relative z-10 text-center space-y-6 md:space-y-8 px-4">
                    <div className="manga-panel inline-block bg-brand-cyan px-3 py-1.5 md:px-4 md:py-2 rotate-2 animate-pulse">
                        <span className="text-black font-manga text-lg md:text-xl">{artist.genre}</span>
                    </div>
                    <h1 className="text-6xl sm:text-8xl md:text-[15vw] font-manga leading-[0.9] tracking-tighter uppercase italic drop-shadow-[6px_6px_0px_#7B5CFF] md:drop-shadow-[10px_10px_0px_#7B5CFF]">
                        {artist.name}
                    </h1>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 pt-4 md:pt-8">
                        <button
                            onClick={() => setShowMagazine(true)}
                            className="w-full md:w-auto px-8 md:px-12 py-4 md:py-5 bg-white text-black font-manga text-2xl md:text-3xl shadow-[8px_8px_0px_#FF2E88] md:shadow-[10px_10px_0px_#FF2E88] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group"
                        >
                            READ LORE <span className="group-hover:translate-x-2 transition-transform inline-block ml-4">→</span>
                        </button>
                        <div className="text-center md:text-left">
                            <div className="text-4xl md:text-5xl font-manga text-brand-cyan leading-none">{artist.followers}</div>
                            <div className="text-[10px] font-black tracking-widest uppercase text-zinc-500 italic">COLLECTORS</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modern App UI - Content Tabs */}
            <nav className="sticky top-0 z-50 w-full bg-brand-bg border-b-2 md:border-b-4 border-white px-6 md:px-12 flex gap-8 md:gap-12 text-sm font-black tracking-widest uppercase overflow-x-auto no-scrollbar whitespace-nowrap">
                {['Music', 'The Lore', 'Drops', 'Vault'].map((tab, i) => (
                    <Link key={tab} href={tab === 'Vault' ? "/vault" : tab === 'Drops' ? "/market" : "#"}>
                        <button
                            className={`py-6 md:py-8 font-display border-b-4 transition-all ${i === 0 ? 'border-brand-cyan text-brand-cyan' : 'border-transparent text-zinc-600 hover:text-white'}`}
                        >
                            {tab}
                        </button>
                    </Link>
                ))}
            </nav>

            <main className="max-w-7xl mx-auto px-6 md:px-12 py-40 space-y-60">

                {/* Vinyl Music Section */}
                <section className="space-y-20">
                    <div className="flex justify-between items-baseline">
                        <h2 className="text-6xl md:text-9xl font-manga uppercase italic tracking-tighter">THE CATALOG</h2>
                        <span className="font-display font-black text-xs text-zinc-500 p-2 border-2 border-white/5 uppercase">RECORDED_WORKS_V3.0</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                        {artist.albums.map((album) => (
                            <div key={album.title} className="group relative flex flex-col md:flex-row items-center gap-12 bg-white/5 p-10 manga-panel hover:manga-panel-hover">
                                <div className="relative w-full md:w-64 aspect-square bg-white shadow-xl overflow-hidden grayscale group-hover:grayscale-0 group-active:grayscale-0 transition-all duration-700">
                                    <Image src={album.image} alt={album.title} fill className="object-cover" />
                                    <div className="absolute inset-0 bg-brand-purple/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <div className="w-12 h-12 bg-black text-white hover:bg-brand-cyan transition-colors flex items-center justify-center -rotate-45">
                                            <svg className="w-6 h-6 fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-6 text-center md:text-left flex-1">
                                    <h3 className="text-4xl md:text-6xl font-manga uppercase leading-none">{album.title}</h3>
                                    <div className="flex flex-col md:flex-row md:items-center gap-4 text-xs font-black uppercase text-zinc-500">
                                        <span className="bg-zinc-800 text-zinc-400 px-2 py-1">{album.year} DIGITAL LP</span>
                                        <span className="text-brand-pink">{album.price}</span>
                                    </div>
                                    <Link href={`/album/${album.id}`} className="w-full md:w-auto">
                                        <button className="w-full px-8 py-3 bg-black text-white font-manga text-xl border-2 border-white hover:bg-brand-purple transition-all shadow-[4px_4px_0px_#fff] active:shadow-none active:translate-x-1 active:translate-y-1">
                                            EXPLORE WORLD
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Manga Story Lore */}
                <section className="space-y-20">
                    <h2 className="text-6xl md:text-9xl font-manga uppercase text-right italic text-brand-cyan">THE LORE</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {artist.chapters.map((chapter) => (
                            <div key={chapter.id} className="space-y-8 group">
                                <div className="manga-panel aspect-[3/4] relative bg-white overflow-hidden">
                                    <Image src={chapter.image} alt={chapter.title} fill className="object-cover grayscale group-hover:grayscale-0 group-active:grayscale-0 transition-opacity duration-1000" />
                                    <div className="absolute top-0 right-0 bg-black text-white px-4 py-2 font-manga text-2xl uppercase italic">CH.{chapter.id}</div>
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-4xl font-manga uppercase text-white group-hover:text-brand-pink transition-colors">{chapter.title}</h3>
                                    <p className="text-sm font-bold uppercase text-zinc-500 italic">"{chapter.excerpt}"</p>
                                    <button className="text-[10px] font-black tracking-widest uppercase border-b-2 border-brand-cyan hover:border-brand-pink transition-all">READ CHAPTER</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Exclusive Drops Portal */}
                <section className="bg-brand-pink p-12 md:p-24 manga-panel relative overflow-hidden group">
                    <div className="absolute top-0 right-0 font-manga text-[20vw] text-white/10 leading-none group-hover:text-white/20 transition-all italic">VAULT</div>
                    <div className="relative z-10 space-y-10 max-w-2xl">
                        <span className="px-3 py-1 bg-white text-black text-[10px] font-black tracking-widest uppercase italic">The Secret Dossier</span>
                        <h2 className="text-6xl md:text-9xl font-manga text-white uppercase leading-none tracking-tighter">UNLOCKED <br /> CONTENT.</h2>
                        <p className="text-xl font-bold uppercase text-black leading-tight italic">
                            Unlock the 'lost tapes' and behind-the-scenes film grain sessions by owning the 'Ethereal Echoes' Master Artifact.
                        </p>
                        <button className="px-12 py-5 bg-black text-white font-manga text-3xl shadow-[10px_10px_0px_#fff] hover:scale-105 transition-all">
                            ENTER THE ARCHIVE
                        </button>
                    </div>
                </section>
            </main>

            {/* Vinyl Static Player */}
            <div className="fixed bottom-0 left-0 w-full z-50 bg-black/95 backdrop-blur-3xl border-t-4 md:border-t-8 border-brand-purple p-4 md:p-6 px-6 md:px-12 flex items-center justify-between">
                <div className="flex items-center gap-4 md:gap-8 group max-w-[60%] md:max-w-none">
                    <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-full bg-zinc-900 border-2 border-white/20 vinyl-spin overflow-hidden shadow-2xl flex-shrink-0">
                        <Image src="https://images.unsplash.com/photo-1627773755483-f47ff115a6d0?q=80&w=2070&auto=format&fit=crop" alt="Vinyl" fill className="object-cover opacity-60" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-brand-bg border-2 md:border-4 border-white/20"></div>
                        </div>
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="text-[8px] md:text-[10px] font-black text-brand-cyan uppercase tracking-widest italic truncate">Now Experience</span>
                        <h4 className="text-lg md:text-xl font-manga uppercase text-white truncate">BRONZE_SPIRITS_V01</h4>
                    </div>
                </div>

                <div className="hidden lg:flex flex-col items-center gap-4">
                    <div className="flex items-center gap-16">
                        <button className="text-zinc-600 hover:text-white transition-colors transform hover:rotate-12 cursor-pointer">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" /></svg>
                        </button>
                        <button className="w-14 h-14 bg-white text-black flex items-center justify-center hover:bg-brand-cyan transition-all shadow-[6px_6px_0px_#7B5CFF] hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
                            <svg className="w-8 h-8 fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                        </button>
                        <button className="text-zinc-600 hover:text-white transition-colors transform hover:-rotate-12 cursor-pointer">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" /></svg>
                        </button>
                    </div>
                    <div className="flex items-center gap-4 w-[600px]">
                        <span className="text-[10px] font-black tabular-nums text-zinc-700 italic">00:00</span>
                        <div className="flex-1 h-3 bg-zinc-900 border-2 border-white overflow-hidden relative">
                            <div className="absolute inset-y-0 left-0 bg-brand-pink w-[15%] shadow-[0_0_10px_#FF2E88]"></div>
                        </div>
                        <span className="text-[10px] font-black tabular-nums text-zinc-700 italic tracking-widest underline decoration-brand-cyan underline-offset-4">MASTER_AUDIO</span>
                    </div>
                </div>

                <div className="flex items-center gap-4 md:gap-6">
                    <button className="hidden sm:block px-6 md:px-8 py-3 bg-brand-cyan text-black font-manga text-lg md:text-xl shadow-[4px_4px_0px_#fff] hover:scale-105 transition-all">
                        OWN LP
                    </button>
                    <button className="w-12 h-12 md:w-14 md:h-14 bg-white text-black rounded-full flex items-center justify-center hover:bg-brand-pink hover:text-white transition-all shadow-[4px_4px_0px_#FF2E88] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
                        <Play size={24} fill="currentColor" className="ml-1" />
                    </button>
                </div>
            </div>

            {/* Digital Magazine Modal Overlay */}
            {showMagazine && (
                <DigitalMagazine
                    artistName={artist.name}
                    pages={magazinePages}
                    onClose={() => setShowMagazine(false)}
                />
            )}
        </div>
    );
}
