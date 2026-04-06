"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Github, Linkedin, Mail } from "lucide-react";

export function Contact() {
    return (
        <Section id="contact" className="bg-near-black py-32">
            <div className="mx-auto max-w-2xl text-center flex flex-col items-center">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
                >
                    Always <span className="text-gray-300">building.</span> Always <span className="text-gray-500">learning.</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mb-12 text-lg text-gray-400"
                >
                    Interested in discussing a hardware project, a software collaboration, or just trading engineering insights?
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-6"
                >
                    <a
                        href="mailto:singhabhudaya7@gmail.com"
                        className="group flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-6 py-3 shadow-sm transition-colors hover:border-white hover:bg-white/10"
                    >
                        <Mail className="h-5 w-5 text-gray-400 group-hover:text-white" />
                        <span className="font-semibold text-gray-300 group-hover:text-white">Email Me</span>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/abhudaya-singh-675b461b9/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-6 py-3 shadow-sm transition-colors hover:border-white hover:bg-white/10"
                    >
                        <Linkedin className="h-5 w-5 text-gray-400 group-hover:text-white" />
                        <span className="font-semibold text-gray-300 group-hover:text-white">LinkedIn</span>
                    </a>
                    <a
                        href="https://github.com/singhabhudaya7-eng"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-6 py-3 shadow-sm transition-colors hover:border-white hover:bg-white/10"
                    >
                        <Github className="h-5 w-5 text-gray-400 group-hover:text-white" />
                        <span className="font-semibold text-gray-300 group-hover:text-white">GitHub</span>
                    </a>
                </motion.div>
            </div>

            <div className="mt-32 border-t border-white/10 pt-8 text-center text-sm text-gray-600">
                <p>© {new Date().getFullYear()} Abhudaya Singh. All rights reserved.</p>
                <p className="mt-2 text-xs">Press `~` or type `cmd` anywhere on this page.</p>
            </div>
        </Section>
    );
}
