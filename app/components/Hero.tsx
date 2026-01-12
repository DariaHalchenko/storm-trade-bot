"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-storm-secondary/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-storm-accent/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-storm-accent/30 bg-storm-accent/5 backdrop-blur-sm">
                    <span className="text-storm-accent text-sm font-semibold tracking-wide uppercase">
                        Start Trading on TON
                    </span>
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
                        {t.hero.title}
                    </span>
                </h1>

                <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10 leading-relaxed">
                    {t.hero.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button className="px-8 py-4 bg-storm-accent text-black font-bold rounded-lg hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(41,242,255,0.4)] hover:scale-105">
                        {t.hero.cta}
                    </button>
                    <a href="#about" className="px-8 py-4 border border-storm-border bg-storm-card/50 text-white font-semibold rounded-lg hover:bg-storm-card hover:border-storm-accent transition-all duration-300">
                        {t.hero.secondaryCta}
                    </a>
                </div>

                {/* Visual Element */}
                <div className="mt-20 relative mx-auto w-full max-w-4xl h-64 md:h-96 animate-float">
                    <div className="absolute inset-0 bg-gradient-to-b from-storm-card to-transparent border border-storm-border/50 rounded-2xl flex items-center justify-center p-8 backdrop-blur-sm">
                        <div className="text-center space-y-4">
                            <div className="text-6xl md:text-8xl font-bold text-gray-800 select-none">STORM</div>
                            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-storm-accent to-transparent"></div>
                            <div className="text-sm text-storm-accent font-mono">SYSTEM STATUS: ONLINE</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
