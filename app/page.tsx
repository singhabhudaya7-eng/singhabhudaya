import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ProductsBuilds } from "@/components/sections/ProductsBuilds";
import { CurrentlyBuilding } from "@/components/sections/CurrentlyBuilding";
import { TechStack } from "@/components/sections/TechStack";
import { EngineeringProjects } from "@/components/sections/EngineeringProjects";
import { BuildLog } from "@/components/sections/BuildLog";
import { Timeline } from "@/components/sections/Timeline";
import { Contact } from "@/components/sections/Contact";
import { DeveloperTerminal } from "@/components/ui/DeveloperTerminal";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col bg-near-black">
            <Hero />
            <About />
            <ProductsBuilds />
            <CurrentlyBuilding />
            <TechStack />
            <EngineeringProjects />
            <BuildLog />
            <Timeline />
            <Contact />
            <DeveloperTerminal />
        </main>
    );
}
