import { SectionHeaderProps } from "@/types";


export const SectionHeader = ({ title, subtitle, icon, className, iconClass }: SectionHeaderProps) => (
    <div className={`text-center mb-8 ${className}`}>
        {icon && <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${iconClass}`}>{icon}</div>}
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
        <p className="text-lg text-slate-600 dark:text-slate-300">{subtitle}</p>
    </div>
);
