"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Cpu, Layers, LayoutTemplate, Workflow, Zap } from "lucide-react";

export function About() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
    };

    return (
        <Section id="about" title="Engineering Mindset" className="bg-near-black">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="mb-6 text-lg leading-relaxed text-gray-400">
                        I am an Electrical and Electronics Engineer bridging the gap between hardware and software. My work revolves around creating tangible, high-quality products from the ground up.
                    </p>
                    <p className="mb-6 text-lg leading-relaxed text-gray-400">
                        Rather than just writing code or soldering components, I focus on <strong className="text-white font-semibold glow-text">systems thinking</strong>. This means understanding how every layer connects—from the power supply logic to the frontend user interface.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-400">
                        As the founder of <span className="text-white font-semibold">Enflo Labs</span>, my mission is continuous innovation in power systems and hardware optimization.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid gap-4 sm:grid-cols-2"
                >
                    <motion.div variants={item}>
                        <Card className="flex flex-col items-center p-6 text-center">
                            <Cpu className="mb-4 h-8 w-8 text-gray-300" />
                            <h3 className="mb-2 font-semibold text-white">Real Systems</h3>
                            <p className="text-sm text-gray-500">Building solutions that interact with the physical world.</p>
                        </Card>
                    </motion.div>

                    <motion.div variants={item}>
                        <Card className="flex flex-col items-center p-6 text-center">
                            <Layers className="mb-4 h-8 w-8 text-gray-300" />
                            <h3 className="mb-2 font-semibold text-white">Full-Stack</h3>
                            <p className="text-sm text-gray-500">Developing across hardware, firmware, and modern web apps.</p>
                        </Card>
                    </motion.div>

                    <motion.div variants={item}>
                        <Card className="flex flex-col items-center p-6 text-center">
                            <LayoutTemplate className="mb-4 h-8 w-8 text-gray-300" />
                            <h3 className="mb-2 font-semibold text-white">Product Thinking</h3>
                            <p className="text-sm text-gray-500">Designing with user experience and market viability in mind.</p>
                        </Card>
                    </motion.div>

                    <motion.div variants={item}>
                        <Card className="flex flex-col items-center p-6 text-center">
                            <Zap className="mb-4 h-8 w-8 text-gray-300" />
                            <h3 className="mb-2 font-semibold text-white">Rapid Prototyping</h3>
                            <p className="text-sm text-gray-500">Quickly validating ideas from breadboards to cloud deployment.</p>
                        </Card>
                    </motion.div>
                </motion.div>
            </div>
        </Section>
    );
}
