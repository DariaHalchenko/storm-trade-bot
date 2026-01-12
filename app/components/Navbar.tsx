"use client";

import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
    const { t, language, setLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);

    const toggleLang = () => {
        setLanguage(language === "en" ? "ru" : "en");
    };

    return (
        <nav className="fixed w-full z-50 top-0 left-0 border-b border-storm-border bg-storm-dark/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-storm-secondary to-storm-accent box-glow"></div>
                            <span className="text-xl font-bold tracking-wider text-white">
                                STORM <span className="text-storm-accent">BOT</span>
                            </span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <a href="#about" className="text-gray-300 hover:text-storm-accent transition-colors px-3 py-2 rounded-md text-sm font-medium">{t.nav.about}</a>
                            <a href="#features" className="text-gray-300 hover:text-storm-accent transition-colors px-3 py-2 rounded-md text-sm font-medium">{t.nav.features}</a>
                            <a href="#how-it-works" className="text-gray-300 hover:text-storm-accent transition-colors px-3 py-2 rounded-md text-sm font-medium">{t.nav.howItWorks}</a>
                            <a href="#advantages" className="text-gray-300 hover:text-storm-accent transition-colors px-3 py-2 rounded-md text-sm font-medium">{t.nav.advantages}</a>
                            <a href="#faq" className="text-gray-300 hover:text-storm-accent transition-colors px-3 py-2 rounded-md text-sm font-medium">{t.nav.faq}</a>
                        </div>
                    </div>

                    {/* Right Side: Lang & Button */}
                    <div className="hidden md:flex items-center gap-6">
                        <button
                            onClick={toggleLang}
                            className="text-sm font-semibold text-gray-400 hover:text-white transition-colors uppercase tracking-wider border border-storm-border px-2 py-1 rounded"
                        >
                            {language}
                        </button>
                        <button className="bg-white text-black font-bold py-2 px-6 rounded-full hover:bg-storm-accent transition-all duration-300 hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                            {t.nav.launch}
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                <path className={isOpen ? "hidden" : "inline-flex"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                <path className={isOpen ? "inline-flex" : "hidden"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-storm-card border-b border-storm-border">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#about" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">{t.nav.about}</a>
                        <a href="#features" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">{t.nav.features}</a>
                        <a href="#how-it-works" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">{t.nav.howItWorks}</a>
                        <a href="#advantages" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">{t.nav.advantages}</a>
                        <a href="#faq" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">{t.nav.faq}</a>
                    </div>
                    <div className="pt-4 pb-4 border-t border-gray-700">
                        <div className="flex items-center px-5 gap-4">
                            <button
                                onClick={toggleLang}
                                className="text-sm font-semibold text-gray-400 hover:text-white uppercase border border-storm-border px-3 py-1 rounded"
                            >
                                {language === "en" ? "Switch to RU" : "Switch to EN"}
                            </button>
                            <button className="bg-storm-accent text-black font-bold py-2 px-4 rounded-full w-full">
                                {t.nav.launch}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
