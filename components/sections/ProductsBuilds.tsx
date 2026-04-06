"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ExternalLink, Github } from "lucide-react";

const products = [
    {
        title: "Balance Pro",
        description: "Advanced battery management and device revival platform. Optimizing hardware lifespan through intelligent power systems.",
        tech: ["Hardware", "React", "Supabase", "Battery Management"],
        link: "https://semacolabs.com",
        github: null,
    },
    {
        title: "Freight Price Engine",
        description: "Logistics shipment comparison system consolidating multiple transporter API pricing matrices into a unified dashboard.",
        tech: ["Next.js", "Node", "Python", "API Integration"],
        link: "https://freightcompare.ai",
        github: "#",
    },
    {
        title: "Read Your Way",
        description: "An innovative open-source reading platform designed for a personalized and enhanced digital reading experience.",
        tech: ["React", "Netlify", "UI/UX"],
        link: "https://readyourway.netlify.app",
        github: null,
    },
    {
        title: "RetroPie Handheld Console",
        description: "Custom designed and 3D printed Raspberry Pi handheld gaming system with integrated battery management and custom LCD driver.",
        tech: ["Raspberry Pi", "Fusion360", "Linux", "Electronics"],
        link: null,
        github: "#",
    },
];

export function ProductsBuilds() {
    return (
        <Section id="projects" title="Featured Builds & Products" className="bg-near-black">
            <div className="grid gap-6 md:grid-cols-2">
                {products.map((product, index) => (
                    <motion.div
                        key={product.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ rotate: index % 2 === 0 ? 1 : -1, scale: 1.02 }}
                        className="h-full"
                    >
                        <Card className="flex h-full flex-col justify-between group">
                            <div>
                                <h3 className="mb-3 text-xl font-bold text-white group-hover:text-gray-300 transition-colors">
                                    {product.title}
                                </h3>
                                <p className="mb-6 text-gray-400">{product.description}</p>
                                <div className="mb-8 flex flex-wrap gap-2">
                                    {product.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-gray-400 border border-white/10"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-4">
                                {product.link && (
                                    <a href={product.link} className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-white transition-colors">
                                        <ExternalLink size={16} /> Live Demo
                                    </a>
                                )}
                                {product.github && (
                                    <a href={product.github} className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-white transition-colors">
                                        <Github size={16} /> Code
                                    </a>
                                )}
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
