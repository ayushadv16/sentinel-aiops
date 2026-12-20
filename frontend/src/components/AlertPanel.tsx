interface Props {
  cpu: number;
  memory: number;
  disk: number;
}

export default function AlertPanel({
  cpu,
  memory,
  disk,
}: Props) {

  const alerts = [];

  if (cpu > 80)
    alerts.push("🔴 CPU usage is very high");

  if (memory > 80)
    alerts.push("🟡 Memory usage is increasing");

  if (disk > 90)
    alerts.push("🔴 Disk almost full");

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-700 p-6">

      <h2 className="text-xl font-bold mb-4">
        🚨 Active Alerts
      </h2>

      {alerts.length === 0 ? (
        <p className="text-green-400">
          ✅ No alerts detected
        </p>
      ) : (
        alerts.map((alert, i) => (
          <div key={i} className="mb-2">
            {alert}
          </div>
        ))
      )}

    </div>
  );
}