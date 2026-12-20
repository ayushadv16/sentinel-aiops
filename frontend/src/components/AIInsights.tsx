import { Brain, Sparkles } from "lucide-react";

export default function AIInsights() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <div className="flex items-center gap-3 mb-5">

        <Brain className="text-violet-400" />

        <h2 className="text-xl font-bold">
          AI Insights
        </h2>

      </div>

      <div className="space-y-4">

        <Insight
          color="green"
          title="Infrastructure Healthy"
          text="CPU, Memory and Disk usage are stable. No anomalies detected."
        />

        <Insight
          color="blue"
          title="Performance"
          text="Average response time remains within acceptable limits."
        />

        <Insight
          color="orange"
          title="Recommendation"
          text="Continue monitoring. No action required."
        />

      </div>

      <div className="mt-6 flex items-center gap-2 text-violet-400">

        <Sparkles size={18} />

        AI Confidence

        <span className="font-bold ml-auto">
          99%
        </span>

      </div>

    </div>
  );
}

function Insight({
  title,
  text,
  color,
}: any) {

  const colors: any = {
    green: "bg-green-500",
    blue: "bg-blue-500",
    orange: "bg-orange-500",
    red: "bg-red-500",
  };

  return (
    <div className="flex gap-4">

      <div
        className={`w-2 rounded-full ${colors[color]}`}
      />

      <div>

        <h4 className="font-semibold">
          {title}
        </h4>

        <p className="text-slate-400 text-sm mt-1">
          {text}
        </p>

      </div>

    </div>
  );
}