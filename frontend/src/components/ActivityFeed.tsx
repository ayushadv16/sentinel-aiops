import { useEffect, useState } from "react";

interface Activity {
  time: string;
  message: string;
}

export default function ActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    const events = [
      "CPU metrics updated",
      "Memory metrics updated",
      "Disk metrics updated",
      "AI analyzed infrastructure",
      "Prometheus synchronized",
      "Node Exporter responded",
      "Health score recalculated",
      "Monitoring heartbeat received",
    ];

    const interval = setInterval(() => {
      const event =
        events[Math.floor(Math.random() * events.length)];

      const time = new Date().toLocaleTimeString();

      setActivities((prev) => [
        { time, message: event },
        ...prev.slice(0, 7),
      ]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl h-[420px]">

      <h2 className="text-xl font-bold mb-5">
        📡 Live Activity Feed
      </h2>

      <div className="space-y-4 overflow-y-auto h-[320px]">

        {activities.length === 0 && (
          <p className="text-slate-400">
            Waiting for activity...
          </p>
        )}

        {activities.map((item, index) => (
          <div
            key={index}
            className="flex justify-between bg-slate-800/60 rounded-xl p-3"
          >
            <span>{item.message}</span>

            <span className="text-slate-400 text-sm">
              {item.time}
            </span>
          </div>
        ))}

      </div>

    </div>
  );
}