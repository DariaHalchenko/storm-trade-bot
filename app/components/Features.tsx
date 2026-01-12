"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Features() {
    const { t } = useLanguage();

    return (
        <section id="features" className="py-20 bg-black relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">{t.features.title}</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-storm-secondary to-storm-accent mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {t.features.items.map((item, index) => (
                        <div
                            key={index}
                            className="group p-6 rounded-2xl bg-storm-card border border-storm-border hover:border-storm-accent transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(41,242,255,0.15)]"
                        >
                            <div className="w-12 h-12 mb-6 rounded-lg bg-storm-dark border border-storm-border flex items-center justify-center group-hover:bg-storm-accent group-hover:text-black transition-colors">
                                <span className="text-xl font-bold text-white group-hover:text-black">{index + 1}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
