"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Advantages() {
    const { t } = useLanguage();

    return (
        <section id="advantages" className="py-20 bg-black relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-storm-secondary/10 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                            {t.advantages.title}
                        </h2>
                        <div className="space-y-6">
                            {t.advantages.items.map((item, index) => (
                                <div key={index} className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-full bg-storm-dark border border-storm-border flex items-center justify-center group-hover:border-storm-accent transition-colors">
                                        <svg className="w-5 h-5 text-storm-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-xl font-medium text-gray-300 group-hover:text-white transition-colors">{item}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-10">
                            <button className="px-8 py-3 rounded-full border border-storm-accent text-storm-accent hover:bg-storm-accent hover:text-black transition-all duration-300">
                                Explore More
                            </button>
                        </div>
                    </div>

                    {/* Visual Representation */}
                    <div className="relative bg-storm-card border border-storm-border rounded-xl p-6 md:p-10 shadow-2xl">
                        <div className="absolute top-4 right-4 animate-pulse">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>

                        {/* Mock Chart */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-end h-40 gap-2">
                                <div className="w-full bg-storm-dark rounded-t-lg h-[40%] animate-[pulse_3s_ease-in-out_infinite]"></div>
                                <div className="w-full bg-storm-dark rounded-t-lg h-[60%] animate-[pulse_2.5s_ease-in-out_infinite]"></div>
                                <div className="w-full bg-storm-secondary/50 rounded-t-lg h-[30%]"></div>
                                <div className="w-full bg-storm-accent rounded-t-lg h-[80%] box-glow"></div>
                                <div className="w-full bg-storm-dark rounded-t-lg h-[50%]"></div>
                            </div>
                            <div className="h-px bg-storm-border w-full"></div>
                            <div className="flex justify-between text-xs text-gray-500 font-mono">
                                <span>00:00</span>
                                <span>06:00</span>
                                <span>12:00</span>
                                <span>18:00</span>
                                <span>24:00</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
