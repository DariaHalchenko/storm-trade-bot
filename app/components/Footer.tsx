"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-black border-t border-storm-border py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2 space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-storm-secondary to-storm-accent"></div>
                            <span className="text-xl font-bold tracking-wider text-white">STORM BOT</span>
                        </div>
                        <p className="text-gray-500 max-w-xs">{t.hero.subtitle}</p>
                        <div className="flex gap-4 pt-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-storm-card border border-storm-border flex items-center justify-center hover:bg-storm-accent hover:text-black transition-colors">
                                {/* Twitter Icon */}
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-storm-card border border-storm-border flex items-center justify-center hover:bg-storm-accent hover:text-black transition-colors">
                                {/* Telegram Icon */}
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2.033 16.01c-.564 0-.819-.228-1.156-.549l-.022-.023-2.569-2.112c-.524-.448-.125-1.137.592-1.432l9.049-3.722c.843-.339 1.597.18 1.309 1.144l-1.928 8.486c-.15.656-.814.773-1.428.497l-3.847-1.289z" /></svg>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Product</h4>
                        <ul className="space-y-3 text-gray-500 text-sm">
                            <li><a href="#features" className="hover:text-storm-accent transition-colors">Features</a></li>
                            <li><a href="#how-it-works" className="hover:text-storm-accent transition-colors">How it works</a></li>
                            <li><a href="#advantages" className="hover:text-storm-accent transition-colors">Advantages</a></li>
                            <li><a href="#" className="hover:text-storm-accent transition-colors">Pricing</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Support</h4>
                        <ul className="space-y-3 text-gray-500 text-sm">
                            <li><a href="#faq" className="hover:text-storm-accent transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-storm-accent transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-storm-accent transition-colors">Documentation</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-storm-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
                    <p>{t.footer.rights}</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
                        <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
