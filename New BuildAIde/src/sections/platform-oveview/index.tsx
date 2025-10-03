import { featureCards } from "@/mock-data";
import { FeatureCard } from "@/components/feature-card";

export const PlatformOverviewSection = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Everything You Need in One Platform
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                From first estimate to final inspection, we've got the tools that actually work.
            </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featureCards.map((card: any) => (
                <FeatureCard
                    key={card.title}
                    icon={
                        <div className={`w-12 h-12 ${card.iconBg} rounded-lg flex items-center justify-center`}>
                            <card.Icon className={card.className} />
                        </div>
                    }
                    title={card.title}
                    description={card.description}
                    hoverBorderColor={card.hoverBorderColor}
                />
            ))}
        </div>
    </div>
);
