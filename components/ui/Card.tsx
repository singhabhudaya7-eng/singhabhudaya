"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    glowOnHover?: boolean;
}

export function Card({ children, className, glowOnHover = true }: CardProps) {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.01 }}
            className={cn(
                "relative overflow-hidden rounded-2xl border border-white/10 bg-deep-navy/40 p-6 backdrop-blur-sm transition-all duration-300 shadow-sm",
                glowOnHover && "hover:border-white/30 hover:shadow-[0_0_25px_rgba(255,255,255,0.08)]",
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}
