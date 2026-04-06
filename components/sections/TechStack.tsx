"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Code2, Cpu, Wrench } from "lucide-react";

type Category = "Software" | "Hardware" | "Tools";

const techStack: Record<Category, { name: string; projects: string }[]> = {
    Software: [
        { name: "React", projects: "Enflo Revive, Web Apps" },
        { name: "Next.js", projects: "Freight Price Engine, Portfolio" },
        { name: "Supabase", projects: "Enflo Revive Backend" },
        { name: "Node", projects: "API Integrations, Backend Services" },
        { name: "Python", projects: "Data Scripts, Machine Learning" },
    ],
    Hardware: [
        { name: "ESP32", projects: "360° Camera, Smart Dispenser" },
        { name: "Raspberry Pi", projects: "Handheld Console" },
        { name: "Embedded Electronics", projects: "Custom PCBs, Sensors" },
        { name: "Battery Systems", projects: "Enflo Revive Power Units" },
    ],
    Tools: [
        { name: "Git", projects: "Version Control" },
        { name: "Fusion360", projects: "3D Printed Enclosures" },
        { name: "Figma", projects: "Product Prototyping, UI/UX" },
        { name: "DIALux", projects: "Lighting Design Systems" },
    ],
};

const categoryIcons = {
    Software: Code2,
    Hardware: Cpu,
    Tools: Wrench,
};

export function TechStack() {
    const [hoveredTech, setHoveredTech] = useState<string | null>(null);

    return (
        <Section id="stack" title="Technology Stack" className="bg-near-black">
            <div className="grid gap-8 md:grid-cols-3">
                {(Object.keys(techStack) as Category[]).map((category, idx) => {
                    const Icon = categoryIcons[category];

                    return (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="rounded-2xl border border-white/5 bg-deep-navy/40 p-6 shadow-sm"
                        >
                            <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
                                <Icon className="h-6 w-6 text-white" />
                                <h3 className="text-xl font-semibold text-white">{category}</h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {techStack[category].map((tech) => (
                                    <div
                                        key={tech.name}
                                        className="relative"
                                        onMouseEnter={() => setHoveredTech(tech.name)}
                                        onMouseLeave={() => setHoveredTech(null)}
                                    >
                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            className={`cursor-crosshair rounded-full border px-4 py-2 text-sm transition-all duration-300 ${hoveredTech === tech.name
                                                ? "border-white/40 bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                                                : "border-white/10 bg-white/5 text-gray-400 hover:text-gray-200 hover:border-white/20"
                                                }`}
                                        >
                                            {tech.name}
                                        </motion.div>

                                        <AnimatePresence>
                                            {hoveredTech === tech.name && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                                                    transition={{ duration: 0.15 }}
                                                    className="absolute bottom-full left-1/2 z-20 mb-2 w-max -translate-x-1/2 rounded-lg border border-white/20 bg-deep-navy p-2 text-xs text-gray-300 shadow-xl"
                                                >
                                                    <span className="font-semibold text-white">Used in:</span> {tech.projects}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </Section>
    );
}
