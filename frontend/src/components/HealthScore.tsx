interface Props {
  cpu: number;
  memory: number;
  disk: number;
}

export default function HealthScore({
  cpu,
  memory,
  disk,
}: Props) {

  const score = Math.max(
    0,
    Math.round(
      100 - (cpu * 0.4 + memory * 0.35 + disk * 0.25)
    )
  );

  let color = "text-green-400";

  if (score < 70) color = "text-yellow-400";

  if (score < 50) color = "text-red-500";

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-700 p-6">

      <h3 className="text-slate-400">
        Infrastructure Health
      </h3>

      <div className={`text-7xl font-bold mt-5 ${color}`}>
        {score}
      </div>

      <p className="text-slate-400 mt-2">
        /100
      </p>

    </div>
  );
}