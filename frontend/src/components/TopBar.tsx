import {
  Bell,
  Circle,
  UserCircle2,
} from "lucide-react";

export default function TopBar() {
  return (
    <div className="flex justify-between items-center mb-8">

      <div>
        <h1 className="text-4xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-slate-400">
          Real-time infrastructure monitoring
        </p>
      </div>

      <div className="flex items-center gap-6">

        <div className="flex items-center gap-2 bg-slate-800 rounded-full px-4 py-2">

          <Circle
            size={10}
            className="fill-green-400 text-green-400"
          />

          <span className="text-green-400">
            Healthy
          </span>

        </div>

        <Bell className="text-white" />

        <UserCircle2
          size={38}
          className="text-slate-300"
        />

      </div>

    </div>
  );
}