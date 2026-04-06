"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Circle, Briefcase, Zap, Cpu, Building } from "lucide-react";

const milestones = [
    {
        year: "2019",
        title: "Started Electronics Experimentation",
        desc: "Began tearing down household electronics, learning circuit design, and programming microcontrollers.",
        icon: Zap,
        color: "text-gray-300",
        bg: "bg-white/5",
        dotColor: "bg-gray-400"
    },
    {
        year: "2021",
        title: "Built Surveillance Camera System",
        desc: "Prototyped a 360-degree camera system using ESP32, integrating hardware layout with networking protocols.",
        icon: Cpu,
        color: "text-gray-300",
        bg: "bg-white/5",
        dotColor: "bg-gray-300"
    },
    {
        year: "2023",
        title: "Developed Logistics Pricing Engine",
        desc: "Shifted to software scale, architecting an aggregation engine that normalized multiple transporter API matrices.",
        icon: Briefcase,
        color: "text-gray-300",
        bg: "bg-white/5",
        dotColor: "bg-white"
    },
    {
        year: "2024",
        title: "Founded Enflo Labs",
        desc: "Combined hardware intuition and software architecture to build a company focused on battery innovation and system optimization.",
        icon: Building,
        color: "text-white",
        bg: "bg-white/10",
        dotColor: "bg-white shadow-[0_0_10px_#ffffff]"
    },
];

export function Timeline() {
    return (
        <Section id="timeline" title="Journey & Milestones" className="bg-near-black">
            <div className="relative mx-auto mt-12 max-w-3xl">
                {/* Vertical Line */}
                <div className="absolute bottom-0 left-[20px] top-0 w-px bg-white/10 md:left-1/2 md:-ml-px"></div>

                <div className="space-y-16">
                    {milestones.map((milestone, idx) => {
                        const Icon = milestone.icon;
                        const isEven = idx % 2 === 0;

                        return (
                            <motion.div
                                key={milestone.title}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6 }}
                                className={`relative flex flex-col md:flex-row ${isEven ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Center Node */}
                                <div className="absolute left-[20px] top-4 z-10 -ml-[10px] flex h-5 w-5 items-center justify-center rounded-full bg-near-black shadow-none ring-2 ring-white/20 md:left-1/2 md:static md:ml-0 md:-translate-x-1/2">
                                    <motion.div
                                        whileInView={{ scale: [0, 1.2, 1] }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ delay: 0.2, duration: 0.4 }}
                                        className={`h-2.5 w-2.5 rounded-full ${milestone.dotColor}`}
                                    />
                                </div>

                                {/* Content Card */}
                                <div className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? "md:pl-16" : "md:pr-16"} mt-0`}>
                                    <div className={`group rounded-2xl border border-white/5 bg-deep-navy/40 p-6 shadow-sm transition-colors hover:border-white/20 hover:bg-deep-navy/80`}>
                                        <div className="mb-2 flex items-center justify-between">
                                            <span className={`text-sm font-bold ${milestone.color}`}>
                                                {milestone.year}
                                            </span>
                                            <div className={`rounded-full p-2 ${milestone.bg}`}>
                                                <Icon size={16} className={milestone.color} />
                                            </div>
                                        </div>
                                        <h3 className="mb-2 text-xl font-bold text-gray-300 group-hover:text-white transition-colors">
                                            {milestone.title}
                                        </h3>
                                        <p className="text-gray-500">
                                            {milestone.desc}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
}
