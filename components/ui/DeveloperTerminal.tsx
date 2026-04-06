"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";

interface CommandOutput {
    command: string;
    output: React.ReactNode;
}

export function DeveloperTerminal() {
    const [isOpen, setIsOpen] = useState(false);
    const [inputTitle, setInputTitle] = useState("");
    const [history, setHistory] = useState<CommandOutput[]>([
        {
            command: "welcome",
            output: (
                <div className="text-gray-300">
                    EnfloOS v2.4.1 initialized.<br />
                    Type 'help' to see available commands.
                </div>
            )
        }
    ]);

    const inputRef = useRef<HTMLInputElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let keyBuffer = "";

        const handleKeyDown = (e: KeyboardEvent) => {
            // Toggle on backtick or tilde
            if (e.key === "`" || e.key === "~") {
                e.preventDefault();
                setIsOpen((prev) => !prev);
                return;
            }

            // Toggle on typing "cmd"
            if (!isOpen && e.key.length === 1) {
                keyBuffer += e.key;
                if (keyBuffer.length > 3) keyBuffer = keyBuffer.slice(1);
                if (keyBuffer === "cmd") {
                    setIsOpen(true);
                    keyBuffer = "";
                }
            }

            if (e.key === "Escape" && isOpen) {
                setIsOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [history]);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        const cmd = inputTitle.trim().toLowerCase();
        if (!cmd) return;

        let output: React.ReactNode = "";

        switch (cmd) {
            case "help":
                output = (
                    <div className="text-gray-400">
                        Available commands:<br />
                        <span className="text-white font-semibold">whoami</span>   - Display profile info<br />
                        <span className="text-white font-semibold">projects</span> - List current active projects<br />
                        <span className="text-white font-semibold">contact</span>  - Get contact information<br />
                        <span className="text-white font-semibold">clear</span>    - Clear terminal output<br />
                        <span className="text-white font-semibold">exit</span>     - Close terminal
                    </div>
                );
                break;
            case "whoami":
                output = "Abhudaya Singh - Hardware & Software Systems Engineer. Founder at Enflo Labs.";
                break;
            case "projects":
                output = (
                    <ul className="list-inside list-disc">
                        <li>Enflo Revive (Battery Tech)</li>
                        <li>Freight Price Engine (Logistics API)</li>
                        <li>ESP32 360 Camera</li>
                        <li>Raspberry Pi Console</li>
                    </ul>
                );
                break;
            case "contact":
                output = (
                    <div>
                        Email: <a href="mailto:example@example.com" className="text-gray-300 hover:text-white hover:underline">example@example.com</a><br />
                        GitHub: <a href="https://github.com/Abhudaya-Singh" target="_blank" className="text-gray-300 hover:text-white hover:underline">github.com/Abhudaya-Singh</a>
                    </div>
                );
                break;
            case "clear":
                setHistory([]);
                setInputTitle("");
                return;
            case "exit":
                setIsOpen(false);
                setInputTitle("");
                return;
            default:
                output = <span className="text-red-400">Command not found: {cmd}</span>;
        }

        setHistory((prev) => [...prev, { command: cmd, output }]);
        setInputTitle("");
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ duration: 0.2 }}
                    className="fixed bottom-4 right-4 z-50 w-[90vw] max-w-lg overflow-hidden rounded-xl border border-white/20 bg-near-black/95 shadow-2xl backdrop-blur-md sm:bottom-10 sm:right-10"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                            <TerminalIcon size={14} />
                            <span>developer_terminal ~ root</span>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="rounded-full p-1 text-gray-400 hover:bg-white/10 hover:text-white"
                        >
                            <X size={16} />
                        </button>
                    </div>

                    {/* Terminal Body */}
                    <div className="h-64 overflow-y-auto p-4 font-mono text-sm text-gray-300" onClick={() => inputRef.current?.focus()}>
                        {history.map((item, i) => (
                            <div key={i} className="mb-3">
                                <div className="flex gap-2 text-green-400 font-semibold">
                                    <span>➜</span>
                                    <span>~</span>
                                    <span className="text-white">{item.command}</span>
                                </div>
                                <div className="mt-1 pl-4 text-gray-400">{item.output}</div>
                            </div>
                        ))}

                        <form onSubmit={handleCommand} className="flex gap-2 text-green-400 font-semibold mt-2">
                            <span>➜</span>
                            <span>~</span>
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputTitle}
                                onChange={(e) => setInputTitle(e.target.value)}
                                className="flex-1 bg-transparent text-white outline-none"
                                autoComplete="off"
                                spellCheck="false"
                            />
                        </form>
                        <div ref={bottomRef} />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
