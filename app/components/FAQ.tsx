"use client";

import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function FAQ() {
    const { t } = useLanguage();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-24 bg-storm-dark border-t border-storm-border/50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">{t.faq.title}</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-storm-secondary to-storm-accent mx-auto rounded-full"></div>
                </div>

                <div className="space-y-4">
                    {t.faq.items.map((item, index) => (
                        <div
                            key={index}
                            className={`border rounded-lg transition-all duration-300 ${openIndex === index ? 'bg-storm-card border-storm-accent/50 shadow-[0_0_15px_rgba(41,242,255,0.1)]' : 'bg-transparent border-storm-border hover:border-storm-border/80'}`}
                        >
                            <button
                                onClick={() => toggle(index)}
                                className="w-full text-left px-6 py-5 focus:outline-none flex justify-between items-center"
                            >
                                <span className={`text-lg font-medium ${openIndex === index ? 'text-white' : 'text-gray-300'}`}>
                                    {item.q}
                                </span>
                                <span className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-storm-accent' : 'text-gray-500'}`}>
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </span>
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-storm-border/30 pt-4">
                                    {item.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
