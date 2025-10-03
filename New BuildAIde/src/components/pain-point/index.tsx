import { AlertTriangle, Clock, DollarSign } from "lucide-react";

export default function PainPointsSection() {
  const painPoints = [
    {
      icon: <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />,
      title: "No More Underbidding",
      description:
        "Stop losing money on projects that cost more than you quoted. Our AI prevents the estimation errors that kill profit margins.",
    },
    {
      icon: <Clock className="w-8 h-8 text-red-600 dark:text-red-400" />,
      title: "No More Permit Surprises",
      description:
        "Avoid project delays and unexpected fees. Get permit requirements upfront so you can plan and budget accurately from day one.",
    },
    {
      icon: <DollarSign className="w-8 h-8 text-red-600 dark:text-red-400" />,
      title: "No More Material Waste",
      description:
        "Stop over-ordering materials and eating into profits. Smart recommendations ensure you buy exactly what you need, when you need it.",
    },
  ];

  return (
    <section className="bg-red-50 dark:bg-slate-800 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
            Stop These Costly Mistakes Before They Happen
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            The hidden costs that are killing your profits right now
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white dark:bg-slate-700 rounded-xl shadow-sm"
            >
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
                {point.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {point.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
