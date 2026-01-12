"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-20 bg-storm-dark relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            {t.about.title}
                        </h2>
                        <p className="text-lg text-gray-400 leading-relaxed">
                            {t.about.description}
                        </p>
                        <div className="w-20 h-1 bg-storm-secondary rounded-full"></div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-storm-secondary to-storm-accent rounded-xl blur-lg opacity-30"></div>
                        <div className="relative bg-storm-card border border-storm-border p-8 rounded-xl backdrop-blur-sm">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-storm-dark p-4 rounded-lg border border-storm-border text-center">
                                    <div className="text-storm-accent text-3xl font-bold mb-1">24/7</div>
                                    <div className="text-gray-500 text-xs uppercase tracking-wide">Operation</div>
                                </div>
                                <div className="bg-storm-dark p-4 rounded-lg border border-storm-border text-center">
                                    <div className="text-storm-secondary text-3xl font-bold mb-1">100%</div>
                                    <div className="text-gray-500 text-xs uppercase tracking-wide">Automated</div>
                                </div>
                                <div className="col-span-2 bg-storm-dark p-4 rounded-lg border border-storm-border text-center">
                                    <div className="text-white text-3xl font-bold mb-1">TON</div>
                                    <div className="text-gray-500 text-xs uppercase tracking-wide">Ecosystem Optimized</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
