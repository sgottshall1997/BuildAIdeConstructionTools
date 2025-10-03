import { professionalTools } from "@/mock-data";
import { SectionHeader } from "../section-header";
import { ToolCard } from "../tool-card/tool-card";
import {
    Calculator,
    FileCheck,
    Building,
    DollarSign,
    Bot,
    Users,
    Target,
    Hammer,
} from "lucide-react";


export const ProfessionalToolsSection = () => (
    <div className="mb-16">
        <SectionHeader
            title="🔧 Professional Tools"
            subtitle="Advanced features for contractors, builders, and construction professionals"
            icon={<Hammer className="w-6 h-6 text-orange-600" />}
            iconClass="bg-orange-100"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {professionalTools.map((tool, index) => (
                <ToolCard
                    key={index}
                    href={tool.href}
                    Icon={tool.icon}
                    title={tool.title}
                    className={tool.class}
                    description={tool.description}
                    cardClass="border-orange-500 min-h-[150px]"
                    badgeText={tool.badgeText}
                />
            ))}
        </div>
    </div>
);
