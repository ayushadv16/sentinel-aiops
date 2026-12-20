import {
  ShieldCheck,
  Server,
  Brain,
  Database,
  Clock,
} from "lucide-react";

export default function Header() {

  const now = new Date().toLocaleTimeString();

  return (
    <header className="h-24 border-b border-slate-800 bg-slate-950 px-8 flex items-center justify-between">

      <div>

        <h1 className="text-3xl font-bold">
          👋 Welcome back, Ayush
        </h1>

        <p className="text-slate-400 mt-1">
          Intelligent Infrastructure Monitoring Platform
        </p>

      </div>

      <div className="flex gap-8">

        <Status
          icon={<Server size={18} />}
          title="Backend"
          value="Online"
        />

        <Status
          icon={<Database size={18} />}
          title="Prometheus"
          value="Running"
        />

        <Status
          icon={<Brain size={18} />}
          title="AI"
          value="Connected"
        />

        <div className="text-right">

          <div className="flex items-center gap-2 justify-end">

            <Clock size={18} />

            <span className="text-slate-300">
              {now}
            </span>

          </div>

          <div className="flex items-center gap-2 mt-2 justify-end">

            <ShieldCheck
              className="text-green-400"
              size={18}
            />

            <span className="text-green-400">
              Infrastructure Healthy
            </span>

          </div>

        </div>

      </div>

    </header>
  );
}

function Status({
  icon,
  title,
  value,
}: any) {
  return (
    <div className="text-center">

      <div className="flex items-center justify-center gap-2 text-slate-400">

        {icon}

        {title}

      </div>

      <div className="text-green-400 font-semibold mt-2">

        {value}

      </div>

    </div>
  );
}