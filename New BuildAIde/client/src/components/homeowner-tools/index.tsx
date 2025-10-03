import {
    Home,
} from "lucide-react";

import { ToolCard } from "../tool-card/tool-card";
import { SectionHeader } from "../section-header";
import { homeownerTools } from "@/mock-data";


export const HomeownerToolsSection = () => (
    <div className="mb-16">
        <SectionHeader
            icon={<Home className="w-6 h-6 text-blue-600" />}
            iconClass="bg-blue-100"
            title="🏠 Homeowner Tools"
            subtitle="Smart planning tools for homeowners, investors, and DIY enthusiasts"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeownerTools.map((tool, i) => (
                <ToolCard
                    key={i}
                    href={tool.href}
                    Icon={tool.icon}
                    title={tool.title}
                    className={tool.class}
                    description={tool.description}
                    cardClass="border-blue-500 min-h-[180px]"
                    badgeText={tool.badgeText}
                />
            ))}
        </div>
    </div>
);
