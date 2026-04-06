interface SectionProps {
    children: React.ReactNode;
    id?: string;
    className?: string;
    title?: string;
}

export function Section({ children, id, className, title }: SectionProps) {
    return (
        <section id={id} className={`py-24 ${className || ""}`}>
            <div className="mx-auto max-w-6xl px-6 md:px-12">
                {title && (
                    <h2 className="mb-12 text-3xl font-bold tracking-tight md:text-4xl text-white">
                        {title}
                    </h2>
                )}
                {children}
            </div>
        </section>
    );
}
