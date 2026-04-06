"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Hammer, BatteryCharging, TrendingUp, MonitorPlay, Droplets } from "lucide-react";

const ongoingWork = [
    {
        title: "Enflo Labs",
        desc: "Battery innovation and advanced power systems research.",
        icon: BatteryCharging,
        color: "text-gray-300",
    },
    {
        title: "Logistics Optimization",
        desc: "Refining the price comparison engine with advanced predictive algorithms.",
        icon: TrendingUp,
        color: "text-gray-400",
    },
    {
        title: "DIY LCD Drivers",
        desc: "Custom boards for repurposing high-resolution displays.",
        icon: MonitorPlay,
        color: "text-gray-500",
    },
    {
        title: "Smart Dispenser",
        desc: "Automated premix drink system utilizing ESP32 and flow sensors.",
        icon: Droplets,
        color: "text-gray-300",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, filter: "blur(10px)" },
    show: {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        transition: { type: "spring", stiffness: 200, damping: 20 }
    },
};

export function CurrentlyBuilding() {
    return (
        <Section id="building" title="Currently Building" className="bg-near-black/50 relative">
            <div className="flex items-center gap-3 mb-8">
                <Hammer className="animate-pulse text-gray-500" size={24} />
                <span className="text-gray-500 font-medium uppercase tracking-wider text-sm">Active Lab Projects</span>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
                {ongoingWork.map((work) => {
                    const Icon = work.icon;
                    return (
                        <motion.div
                            key={work.title}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="group relative overflow-hidden rounded-xl border border-white/5 bg-deep-navy/30 p-6 transition-all hover:border-white/20 hover:bg-deep-navy/70 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                            <div className="relative z-10">
                                <Icon className={`mb-4 h-8 w-8 ${work.color}`} />
                                <h3 className="mb-2 font-bold text-white group-hover:text-white transition-colors">{work.title}</h3>
                                <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">{work.desc}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </Section>
    );
}
