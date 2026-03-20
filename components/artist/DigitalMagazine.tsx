"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2, BookOpen } from "lucide-react";

interface MagazinePage {
    id: number;
    image: string;
    title: string;
    subtitle: string;
    content: string;
    targetUrl?: string;
}

interface DigitalMagazineProps {
    artistName: string;
    pages: MagazinePage[];
    onClose: () => void;
}

export default function DigitalMagazine({ artistName, pages, onClose }: DigitalMagazineProps) {
    const [currentPage, setCurrentPage] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    const next = () => setCurrentPage((prev) => Math.min(pages.length - 1, prev + 1));
    const prev = () => setCurrentPage((prev) => Math.max(0, prev - 1));

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-4 md:p-12 overflow-hidden"
        >
            {/* Background Decorative HUD */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                <div className="absolute top-10 left-10 font-display text-[10px] text-brand-purple vertical-text tracking-[1em]">
                    DATA_STREAM_ALPHA_01
                </div>
                <div className="absolute bottom-10 right-10 font-display text-[10px] text-brand-cyan vertical-text tracking-[1em]">
                    MAGAZINE_RENDER_ACTIVE
                </div>
                {/* Scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,4px_100%]" />
            </div>

            {/* Header HUD */}
            <div className="absolute top-0 w-full p-4 md:p-6 flex justify-between items-center z-50">
                <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white text-black flex items-center justify-center font-manga text-xl md:text-2xl shadow-[3px_3px_0px_#7B5CFF] md:shadow-[4px_4px_0px_#7B5CFF]">
                        M
                    </div>
                    <div>
                        <h2 className="font-manga text-lg md:text-xl tracking-tighter text-white uppercase italic truncate max-w-[150px] md:max-w-none">{artistName}</h2>
                        <p className="font-display font-black text-[8px] md:text-[9px] text-zinc-500 tracking-[0.2em] uppercase">ISSUE #001 // DIGITAL_ARTIFACT</p>
                    </div>
                </div>

                <button
                    onClick={onClose}
                    className="w-10 h-10 md:w-12 md:h-12 border-2 border-white/20 text-white flex items-center justify-center hover:bg-brand-pink hover:border-brand-pink transition-all group"
                >
                    <X size={20} className="group-hover:rotate-90 transition-transform" />
                </button>
            </div>

            {/* Magazine Reader */}
            <div className="relative w-full max-w-6xl aspect-[4/3] md:aspect-[16/9] flex items-center justify-center gap-8 md:gap-12">
                {/* Navigation Buttons */}
                <button
                    onClick={prev}
                    disabled={currentPage === 0}
                    className={`hidden md:flex w-16 h-16 border-4 border-white items-center justify-center text-white hover:bg-white hover:text-black transition-all ${currentPage === 0 ? 'opacity-20 cursor-not-allowed' : 'opacity-100'}`}
                >
                    <ChevronLeft size={32} />
                </button>

                <div className="flex-1 w-full md:h-full relative group max-h-[70vh] md:max-h-none">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentPage}
                            initial={{ opacity: 0, scale: 0.95, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 1.05, x: -20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="absolute inset-0 bg-white shadow-[10px_10px_0px_rgba(123,92,255,0.5)] md:shadow-[20px_20px_0px_rgba(123,92,255,0.5)] flex flex-col lg:grid lg:grid-cols-2 overflow-y-auto lg:overflow-hidden no-scrollbar"
                        >
                            {/* Image Side */}
                            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-black flex-shrink-0">
                                <Image
                                    src={pages[currentPage].image}
                                    alt={pages[currentPage].title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden" />
                                <div className="absolute top-4 left-4 md:top-8 md:left-8 bg-brand-pink text-white px-3 py-1 md:px-4 md:py-2 font-manga text-xl md:text-3xl rotate-[-2deg]">
                                    PAGE_0{pages[currentPage].id}
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="relative bg-white p-6 md:p-12 flex flex-col justify-center gap-4 md:gap-8 text-black border-l-0 lg:border-l-8 border-black">
                                <div className="space-y-2">
                                    <span className="font-display font-black text-[10px] md:text-xs text-brand-purple tracking-widest uppercase italic underline decoration-4 underline-offset-4">
                                        {pages[currentPage].subtitle}
                                    </span>
                                    <h3 className="text-4xl md:text-7xl font-manga uppercase tracking-tighter italic leading-none">
                                        {pages[currentPage].title}
                                    </h3>
                                </div>
                                <p className="text-base md:text-lg font-bold uppercase tracking-tight text-zinc-500 leading-snug">
                                    {pages[currentPage].content}
                                </p>
                                <div className="mt-4 md:mt-8 flex gap-4 md:gap-6">
                                    <a
                                        href={pages[currentPage].targetUrl || "/market"}
                                        className="flex-1 py-3 md:py-4 bg-black text-white font-manga text-lg md:text-xl shadow-[6px_6px_0px_#00F5FF] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center cursor-pointer"
                                    >
                                        GET ARTIFACT
                                    </a>
                                    <button className="hidden sm:flex w-12 h-12 md:w-16 md:h-16 border-2 md:border-4 border-black items-center justify-center hover:bg-zinc-100 transition-colors">
                                        <Maximize2 size={24} />
                                    </button>
                                </div>

                                {/* Texture Overlay */}
                                <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <button
                    onClick={next}
                    disabled={currentPage === pages.length - 1}
                    className={`hidden md:flex w-16 h-16 border-4 border-white items-center justify-center text-white hover:bg-white hover:text-black transition-all ${currentPage === pages.length - 1 ? 'opacity-20 cursor-not-allowed' : 'opacity-100'}`}
                >
                    <ChevronRight size={32} />
                </button>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden flex gap-8 mt-12 pb-12">
                <button onClick={prev} disabled={currentPage === 0} className="w-12 h-12 border-2 border-white flex items-center justify-center text-white">
                    <ChevronLeft size={24} />
                </button>
                <button onClick={next} disabled={currentPage === pages.length - 1} className="w-12 h-12 border-2 border-white flex items-center justify-center text-white">
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Progress HUD */}
            <div className="mt-auto pb-12 w-full max-w-xl flex flex-col gap-4">
                <div className="flex justify-between text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">
                    <span>INDEX_0{pages[0].id}</span>
                    <span>INDEX_0{pages[pages.length - 1].id}</span>
                </div>
                <div className="h-1 bg-zinc-900 overflow-hidden relative border border-white/10">
                    <motion.div
                        className="absolute inset-y-0 left-0 bg-brand-cyan"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentPage + 1) / pages.length) * 100}%` }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    />
                </div>
            </div>
        </motion.div>
    );
}
