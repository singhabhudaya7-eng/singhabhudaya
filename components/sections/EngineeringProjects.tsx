"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Database, Server, Smartphone, Cpu } from "lucide-react";

export function EngineeringProjects() {
    return (
        <Section id="engineering" title="Engineering Deep Dives" className="bg-near-black">
            <div className="space-y-24">

                {/* Project 1 */}
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                    <div>
                        <h3 className="mb-4 text-3xl font-bold text-white">Logistics Freight Engine Architecture</h3>
                        <p className="mb-6 text-lg text-gray-400">
                            A high-performance aggregation layer that continuously queries, normalizes, and compares pricing metrics across multiple regional transporter APIs to provide unified shipping costs in under 200ms.
                        </p>
                        <div className="mb-8 flex flex-wrap gap-2">
                            {["Next.js", "Node", "Redis Cache", "PostgreSQL"].map((t) => (
                                <span key={t} className="rounded border border-white/20 bg-white/5 px-3 py-1 text-xs text-gray-300">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="relative h-80 rounded-2xl border border-white/10 bg-deep-navy p-6 overflow-hidden">
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

                        <div className="relative z-10 flex h-full items-center justify-around">
                            {/* Architecture Nodes */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="flex flex-col items-center gap-2"
                            >
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                                    <Smartphone className="text-gray-300" />
                                </div>
                                <span className="text-xs text-gray-400">Client UI</span>
                            </motion.div>

                            <div className="h-px w-12 bg-white/20 relative">
                                <motion.div
                                    animate={{ left: ["0%", "100%", "0%"] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="absolute top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_#ffffff]"
                                />
                            </div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="flex flex-col items-center gap-2"
                            >
                                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                                    <Server className="text-white h-8 w-8" />
                                </div>
                                <span className="text-xs font-semibold text-white">Aggregator Node</span>
                            </motion.div>

                            <div className="h-px w-12 bg-white/20 relative">
                                <motion.div
                                    animate={{ left: ["100%", "0%", "100%"] }}
                                    transition={{ duration: 2.5, repeat: Infinity }}
                                    className="absolute top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_#ffffff]"
                                />
                            </div>

                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                                className="flex flex-col items-center gap-2"
                            >
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                                    <Database className="text-gray-300" />
                                </div>
                                <span className="text-xs text-gray-400">Transporter APIs</span>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Project 2 */}
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center flex-col-reverse lg:flex-row-reverse">
                    <div className="lg:col-start-2">
                        <h3 className="mb-4 text-3xl font-bold text-white">ESP32 360° Surveillance Streaming</h3>
                        <p className="mb-6 text-lg text-gray-400">
                            A bespoke hardware and software solution that stitches and streams wide-angle video data over WebSocket. Custom PCB layout reduces interference and stabilizes power delivery for continuous uptime.
                        </p>
                        <div className="mb-8 flex flex-wrap gap-2">
                            {["C++", "FreeRTOS", "WebSockets", "PCB Design"].map((t) => (
                                <span key={t} className="rounded border border-white/20 bg-white/5 px-3 py-1 text-xs text-gray-300">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="relative h-80 lg:col-start-1 rounded-2xl border border-white/10 bg-deep-navy p-6 overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0,transparent_70%)]"></div>

                        <div className="relative z-10 flex h-full items-center justify-center">
                            <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/10">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 rounded-full border-t border-r border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                                />
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-4 rounded-full border-b border-l border-white/10"
                                />
                                <Cpu className="h-10 w-10 text-white" />
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </Section>
    );
}
