"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import VideoSlider from "@/components/VideoSlider";
import { Menu, X, ArrowRight, User } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { useEffect } from "react";

const FEATURED_ARTISTS = [
  { id: "zara-kente", name: "ZARA KENTE", genre: "NEO-AFROBEATS", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1974&auto=format&fit=crop", bio: "Weaving digital rhythmic patterns into the future." },
  { id: "kwame-void", name: "KWAME VOID", genre: "GHANA-TECH", image: "https://images.unsplash.com/photo-1523413363574-c3c444adfc99?q=80&w=1974&auto=format&fit=crop", bio: "The sound of Lagos at year 3000." },
  { id: "nneka-dreamer", name: "NNEKA DREAM", genre: "LO-FI HIGHLIFE", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1974&auto=format&fit=crop", bio: "Ancestral frequencies in a digital loop." }
];

const DROPS = [
  { id: "kente-echoes", name: "BRONZE SPIRITS", type: "DIGITAL LP", image: "https://images.unsplash.com/photo-1627773755483-f47ff115a6d0?q=80&w=2070&auto=format&fit=crop", price: "$12" },
  { id: "lagos-nights", name: "LAGOS NIGHTS", type: "VINYL DROP", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop", price: "$35" },
];

export default function Home() {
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

  return (
    <div className="relative min-h-screen bg-brand-bg text-white overflow-x-hidden musiq-grid">
      {/* HUD Navigation */}
      <nav className="fixed top-0 z-[100] w-full bg-brand-bg/80 backdrop-blur-xl border-b border-white/5 px-6 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-purple border-2 border-white shadow-[4px_4px_0px_#FF2E88]"></div>
          <span className="font-manga text-2xl md:text-3xl tracking-wider text-white">MUSIQMANGA</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-12 font-display text-[11px] font-black tracking-[0.2em] uppercase">
          <Link href="/artist/zara-kente" className="hover:text-brand-cyan transition-colors">Worlds</Link>
          <Link href="/market" className="hover:text-brand-purple transition-colors">Drops</Link>
          <a href="#" className="hover:text-brand-pink transition-colors">Journal</a>
          <Link href="/vault" className="text-zinc-500 hover:text-white transition-colors">VAULT</Link>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <Link href={user ? "/vault" : "/auth"}>
            <button className="hidden sm:block px-6 py-2 bg-brand-cyan text-black font-manga text-xl hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0px_#fff]">
              {user ? "ENTER VAULT" : "GET STARTED"}
            </button>
          </Link>
          {user && (
            <div className="hidden sm:flex w-10 h-10 bg-zinc-900 border-2 border-white shadow-[4px_4px_0px_#7B5CFF] items-center justify-center">
              <User size={20} className="text-white" />
            </div>
          )}

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center border-2 border-white/20 text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-[99] bg-brand-bg flex flex-col items-center justify-center p-8 lg:hidden animate-in fade-in slide-in-from-top duration-300">
            <div className="flex flex-col gap-8 text-center">
              <Link onClick={() => setIsMenuOpen(false)} href="/artist/zara-kente" className="font-manga text-5xl hover:text-brand-cyan transition-colors italic">WORLDS</Link>
              <Link onClick={() => setIsMenuOpen(false)} href="/market" className="font-manga text-5xl hover:text-brand-purple transition-colors italic">DROPS</Link>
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

      <main className="pt-24 pb-40">
        {/* Massive Discovery Hero */}
        <section className="h-[80vh] px-6 md:px-12 flex items-center justify-center relative">
          <div className="absolute inset-0 bg-brand-purple/10 blur-[150px] opacity-20 animate-pulse"></div>
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <span className="inline-block py-1 px-3 bg-brand-purple font-display text-[10px] font-black tracking-widest uppercase italic animate-bounce">Artist of the Week</span>
              <h1 className="text-6xl md:text-8xl lg:text-[12vw] font-manga leading-[0.85] tracking-tight uppercase italic lg:-ml-4 drop-shadow-[8px_8px_0px_#7B5CFF]">
                OWN THE <br />
                <span className="cyan-gradient italic">MOMENT.</span>
              </h1>
              <p className="max-w-xl mx-auto lg:mx-0 text-zinc-400 font-bold uppercase tracking-tight text-sm md:text-base px-4 md:px-0">
                Don't just stream, build your digital record collection. Unlock exclusive artist lore and master-grade sound.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start pt-6 px-4 md:px-0">
                <Link href="/artist/zara-kente">
                  <button className="w-full sm:w-auto px-8 md:px-12 py-5 bg-white text-black font-manga text-xl md:text-2xl hover:bg-brand-cyan transition-colors shadow-[8px_8px_0px_#7B5CFF]">
                    ENTER WORLDS
                  </button>
                </Link>
                <Link href="/market">
                  <button className="w-full sm:w-auto px-8 md:px-12 py-5 border-4 border-white text-white font-manga text-xl md:text-2xl hover:bg-white/5 transition-all flex items-center justify-center gap-3 group">
                    VIEW DROPS <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 hidden lg:block">
              <div className="relative aspect-[3/4] manga-panel rotate-3 animate-[float-manga_4s_infinite]">
                <Image
                  src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1974&auto=format&fit=crop"
                  alt="Featured Artist"
                  fill
                  className="object-cover grayscale contrast-125"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-brand-pink p-4 flex justify-between items-center text-white">
                  <span className="font-manga text-xl text-white">NEW_DROP_V01</span>
                  <span className="font-display font-black text-xs text-white">AVAILABLE</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Captivating Video Previews */}
        <VideoSlider />

        {/* Music Worlds / Artist Cards */}
        <section className="px-6 md:px-12 py-40 space-y-20">
          <div className="flex items-center gap-6">
            <h2 className="text-5xl md:text-8xl font-manga uppercase italic tracking-tighter">DISCOVER WORLDS</h2>
            <div className="flex-1 h-[2px] bg-brand-cyan/20"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {FEATURED_ARTISTS.map((artist, i) => (
              <Link key={artist.name} href={`/artist/${artist.id}`} className={`group cursor-pointer manga-panel hover:manga-panel-hover overflow-hidden ${i % 2 === 1 ? '-rotate-1' : 'rotate-1'}`}>
                <div className="relative aspect-square overflow-hidden bg-zinc-900">
                  <Image src={artist.image} alt={artist.name} fill className="object-cover grayscale group-hover:grayscale-0 group-active:grayscale-0 transition-all duration-700" />
                  <div className="absolute top-4 left-4 bg-black text-white px-2 py-1 text-[10px] font-black uppercase tracking-widest">
                    {artist.genre}
                  </div>
                  <div className="absolute inset-0 bg-brand-purple/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-8 bg-white text-black space-y-4">
                  <h3 className="text-4xl font-manga uppercase">{artist.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-tight text-zinc-500">{artist.bio}</p>
                  <button className="w-full py-4 border-2 border-black font-manga text-xl group-hover:bg-brand-cyan transition-colors">
                    EXPLORE WORLD
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Trending Collectibles Carousel */}
        <section className="bg-brand-purple py-32 px-6 overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none"></div>
          <div className="max-w-7xl mx-auto space-y-20 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end gap-8">
              <h2 className="text-5xl md:text-[6vw] font-manga text-white leading-none uppercase italic">TRENDING <br /><span className="text-black text-neon">COLLECTIBLES</span></h2>
              <button className="font-manga text-2xl text-white underline underline-offset-8 decoration-brand-cyan hover:text-black">VIEW ALL DROPS</button>
            </div>
            <div className="flex gap-12 overflow-x-auto pb-10 no-scrollbar">
              {DROPS.map((drop) => (
                <Link key={drop.name} href={`/album/${drop.id}`} className="flex-none w-[350px] space-y-6 group cursor-pointer">
                  <div className="aspect-square bg-white p-4 manga-panel shadow-[15px_15px_0px_#00F5FF]">
                    <div className="relative w-full h-full">
                      <Image src={drop.image} alt={drop.name} fill className="object-cover grayscale group-hover:grayscale-0 group-active:grayscale-0 transition-all duration-700" />
                    </div>
                  </div>
                  <div className="text-white">
                    <span className="text-[10px] font-black uppercase tracking-tighter text-black/60">{drop.type}</span>
                    <h3 className="text-3xl font-manga uppercase text-white">{drop.name}</h3>
                    <span className="font-display font-black text-xl italic text-white">{drop.price}</span>
                  </div>
                </Link>
              ))}
              {/* Fake Drop Placeholder */}
              <div className="flex-none w-[350px] aspect-square flex flex-col items-center justify-center border-4 border-dashed border-white/20 text-white/20">
                <div className="font-manga text-8xl">?</div>
                <span className="font-manga text-2xl uppercase">SECRET DROP</span>
              </div>
            </div>
          </div>
        </section>

        {/* Journal Teaser */}
        <section className="px-6 md:px-12 py-40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-10 bg-brand-cyan/20 blur-[100px] rounded-full"></div>
              <Image src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop" alt="Journal" width={600} height={800} className="manga-panel relative bg-white" />
            </div>
            <div className="lg:col-span-7 space-y-10">
              <span className="underline decoration-brand-pink decoration-4 text-xs font-black uppercase tracking-widest text-brand-pink">Journal Issue #01</span>
              <h2 className="text-6xl md:text-[8vw] font-manga uppercase leading-[0.85] tracking-tighter italic">
                THE LORE <br />
                <span className="text-brand-cyan">BEHIND THE <br /></span>
                LOSSLESS.
              </h2>
              <p className="max-w-xl text-zinc-400 font-bold uppercase text-lg">
                Every digital album is a key. Unlocking 'Ethereal Soul' meant living in a mist for three months. Read the full Aria Luna dossier.
              </p>
              <button className="px-12 py-5 bg-brand-pink text-white font-manga text-2xl shadow-[8px_8px_0px_#fff] hover:bg-brand-purple transition-colors">
                READ THE STORY
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Culture Footer */}
      <footer className="border-t-8 border-brand-cyan bg-white text-black py-24 px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="space-y-8">
            <div className="font-manga text-5xl italic">MUSIQ<span className="text-brand-purple">M</span></div>
            <p className="font-display font-black uppercase text-xs tracking-tight text-zinc-500">Anime culture + Vinyl nostalgia. <br /> Built for the new era of ownership.</p>
          </div>
          <div className="flex flex-col gap-6 text-[11px] font-black uppercase tracking-widest">
            <h4 className="text-zinc-400">CONNECT</h4>
            <a href="#" className="hover:text-brand-purple transition-colors">Discord</a>
            <a href="#" className="hover:text-brand-pink transition-colors">TikTok</a>
            <a href="#" className="hover:text-brand-cyan transition-colors">Instagram</a>
          </div>
          <div className="flex flex-col gap-6 text-[11px] font-black uppercase tracking-widest">
            <h4 className="text-zinc-400">WORLD</h4>
            <a href="#" className="hover:text-brand-purple">All Artists</a>
            <a href="#" className="hover:text-brand-pink">Store</a>
            <a href="#" className="hover:text-brand-cyan">Manifesto</a>
          </div>
          <div className="space-y-4">
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-zinc-400 italic">OWN THE SOUND</h4>
            <div className="text-[10px] font-bold text-zinc-500">© 2026 MUSIQMANGA. <br />NOT A RECORD LABEL. <br />NOT A STREAMING SERVICE. <br />A CULTURE UNIVERSE.</div>
          </div>
        </div>
      </footer>
    </div >
  );
}
