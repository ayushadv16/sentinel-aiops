import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface Props {
  data: {
    time: string;
    cpu: number;
  }[];
}

export default function CpuChart({ data }: Props) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 mt-8 shadow-lg border border-slate-700">
      <h2 className="text-2xl font-bold mb-6">
        Live CPU Usage
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="time" />

          <YAxis domain={[0, 100]} />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="cpu"
            stroke="#22c55e"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}