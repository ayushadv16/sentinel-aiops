import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

interface MetricCardProps {
  title: string;
  value: number;
  color: string;
}

export default function MetricCard({
  title,
  value,
  color,
}: MetricCardProps) {
  const status =
    value > 85
      ? "Critical"
      : value > 60
      ? "Warning"
      : "Healthy";

  const statusColor =
    value > 85
      ? "text-red-400"
      : value > 60
      ? "text-yellow-400"
      : "text-green-400";

  return (
    <div
      className="
      backdrop-blur-xl
      bg-white/5
      border
      border-white/10
      rounded-3xl
      p-6
      shadow-xl
      hover:scale-[1.03]
      transition-all
      duration-300
    "
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-semibold text-white">
          {title}
        </h2>

        <span className={`text-sm font-semibold ${statusColor}`}>
          {status}
        </span>
      </div>

      <div className="w-36 h-36 mx-auto">
        <CircularProgressbar
          value={value}
          text={`${value.toFixed(1)}%`}
          styles={buildStyles({
            textColor: "#fff",
            pathColor:
  color === "text-green-400"
    ? "#22c55e"
    : color === "text-blue-400"
    ? "#3b82f6"
    : "#f97316",
            trailColor: "#1e293b",
          })}
        />
      </div>

      <div className="mt-6">

        <div className="flex justify-between text-sm">

          <span className="text-slate-400">
            Usage
          </span>

          <span className="text-white">
            {value.toFixed(1)}%
          </span>

        </div>

        <div className="mt-3 h-2 rounded-full bg-slate-700 overflow-hidden">

          <div
            className="h-full rounded-full bg-emerald-400 transition-all duration-700"
            style={{
              width: `${Math.min(value, 100)}%`,
            }}
          />

        </div>

      </div>

    </div>
  );
}