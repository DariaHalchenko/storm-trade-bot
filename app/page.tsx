"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Advantages from "./components/Advantages";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-storm-accent selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <HowItWorks />
      <Advantages />
      <FAQ />
      <Footer />
    </main>
  );
}
