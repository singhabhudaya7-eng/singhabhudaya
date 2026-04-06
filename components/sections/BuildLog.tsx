"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ArrowRight, Calendar, Terminal } from "lucide-react";

const logs = [
    {
        title: "Unlocking Locked Hardware Systems",
        date: "Feb 2024",
        readTime: "5 min",
        excerpt: "Reverse-engineering proprietary firmware locks to repurpose discarded corporate hardware and reduce electronic waste.",
    },
    {
        title: "Building a Logistics Price Engine",
        date: "Dec 2023",
        readTime: "8 min",
        excerpt: "Architecting a high-speed aggregation layer in Node.js to normalize real-time shipping quotes across 5 distinct carrier APIs.",
    },
    {
        title: "Creating a Raspberry Pi Handheld",
        date: "Sep 2023",
        readTime: "12 min",
        excerpt: "From CAD mocking in Fusion360 to writing custom display drivers for an SPI LCD screen in Linux.",
    },
    {
        title: "Designing Battery Upgrade Systems",
        date: "Jul 2023",
        readTime: "6 min",
        excerpt: "How Enflo Labs approaches safe Li-ion cell replacement and BMS (Battery Management System) tuning for out-of-warranty devices.",
    },
];

export function BuildLog() {
    return (
        <Section id="log" title="Build Log" className="bg-near-black/50">
            <div className="flex flex-col gap-4">
                {logs.map((log, index) => (
                    <motion.div
                        key={log.title}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <Card glowOnHover={false} className="group cursor-pointer hover:bg-white/5 border-white/5">
                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                <div className="flex-1">
                                    <div className="mb-2 flex items-center gap-4 text-xs font-medium text-gray-500">
                                        <span className="flex items-center gap-1"><Calendar size={14} /> {log.date}</span>
                                        <span className="flex items-center gap-1"><Terminal size={14} /> {log.readTime} read</span>
                                    </div>
                                    <h3 className="mb-2 text-xl font-bold text-gray-300 group-hover:text-white transition-colors">
                                        {log.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 group-hover:text-gray-400">
                                        {log.excerpt}
                                    </p>
                                </div>

                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 transition-colors group-hover:bg-white/10 flex-shrink-0">
                                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors -translate-x-1 group-hover:translate-x-0" />
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                <button className="text-sm font-semibold text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    View all logs <ArrowRight size={16} />
                </button>
            </div>
        </Section>
    );
}
