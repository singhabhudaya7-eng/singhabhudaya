"use client";

import { motion } from "framer-motion";
import { ParticleNetwork } from "@/components/ui/ParticleNetwork";

export function Hero() {
    return (
        <section className="relative flex min-h-screen items-center overflow-hidden bg-near-black">
            <ParticleNetwork />

            <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl">
                        Abhudaya <span className="text-gray-500">Singh</span>
                    </h1>

                    <div className="mt-8 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-gray-400">
                        <span>Systems Engineer</span>
                        <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-white/50" />
                        <span>Product Builder</span>
                        <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-white/50" />
                        <span className="text-white">Founder @ Enflo Labs</span>
                    </div>

                    <p className="mt-8 max-w-2xl text-lg text-gray-400 md:text-xl font-light leading-relaxed">
                        I specialize in building complete, end-to-end products. From custom PCB design and embedded firmware to architecting scalable cloud infrastructure and clean web interfaces.
                    </p>

                    <div className="flex flex-col sm:flex-row items-start gap-4 mt-12">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#projects"
                            className="glow-accent rounded-full border border-white bg-white px-8 py-3.5 text-sm font-bold tracking-widest text-black transition-all hover:bg-gray-200"
                        >
                            VIEW WORK
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#about"
                            className="rounded-full border border-white/20 bg-transparent px-8 py-3.5 text-sm font-bold tracking-widest text-white transition-all hover:bg-white/10"
                        >
                            ABOUT ME
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-12 hidden md:flex flex-col items-center"
            >
                <div className="h-16 w-px bg-gradient-to-b from-white/0 via-white/40 to-white/0" />
                <span className="mt-4 text-xs font-medium tracking-widest text-gray-500 [writing-mode:vertical-lr] rotate-180">
                    SCROLL
                </span>
            </motion.div>
        </section>
    );
}
