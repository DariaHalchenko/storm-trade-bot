"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function HowItWorks() {
    const { t } = useLanguage();

    return (
        <section id="how-it-works" className="py-24 bg-storm-dark relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">{t.howItWorks.title}</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-storm-secondary to-storm-accent mx-auto rounded-full"></div>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-storm-secondary via-storm-accent to-storm-secondary opacity-30 -translate-y-1/2"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-center">
                        {t.howItWorks.steps.map((step, index) => (
                            <div key={index} className="relative z-10 group">
                                <div className="w-20 h-20 mx-auto bg-storm-card border-2 border-storm-border rounded-full flex items-center justify-center mb-6 group-hover:border-storm-accent group-hover:shadow-[0_0_20px_rgba(41,242,255,0.3)] transition-all duration-300">
                                    <span className="text-3xl font-bold text-white">{step.step}</span>
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-storm-accent transition-colors">
                                    {step.title}
                                </h3>
                                <p className="text-gray-400 px-4">
                                    {step.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
