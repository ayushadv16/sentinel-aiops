import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Props {
  title: string;
  data: {
    time: string;
    value: number;
  }[];
  color: string;
}

export default function MetricChart({
  title,
  data,
  color,
}: Props) {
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
    "
    >
      <h2 className="text-xl font-bold mb-5 text-white">
        {title}
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id={title} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor={color}
                stopOpacity={0.6}
              />
              <stop
                offset="95%"
                stopColor={color}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#334155"
          />

          <XAxis
            dataKey="time"
            tick={{ fill: "#94a3b8" }}
          />

          <YAxis
            tick={{ fill: "#94a3b8" }}
          />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            fill={`url(#${title})`}
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}