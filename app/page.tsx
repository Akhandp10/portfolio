import { Suspense } from 'react';
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="relative z-0 bg-primary">
            <div className="relative z-0">
                {/* Navbar would go here */}
                <Hero />
            </div>

            <About />
            <Skills />
            <Projects />
            <div className="relative z-0">
                <Contact />
            </div>
        </main>
    );
}
