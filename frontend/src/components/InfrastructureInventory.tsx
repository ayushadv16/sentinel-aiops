import { useEffect, useState } from "react";
import {
  Monitor,
  Cloud,
  CheckCircle2,
  XCircle,
  Cpu,
  Network,
} from "lucide-react";

import { getServers } from "../api/servers";

type ServerType = {
  id: number;
  name: string;
  role: string;
  os: string;
  status: string;
  type: string;
  ip: string;
  monitoring: string;
};

export default function InfrastructureInventory() {
  const [servers, setServers] = useState<ServerType[]>([]);

  async function loadServers() {
    try {
      const res = await getServers();
      setServers(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadServers();

    const interval = setInterval(loadServers, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h2 className="text-2xl font-bold">
            Managed Infrastructure
          </h2>

          <p className="text-slate-400 mt-1">
            Live monitored infrastructure nodes
          </p>

        </div>

        <div className="bg-slate-800 px-4 py-2 rounded-xl">

          <span className="text-emerald-400 font-semibold">
            {servers.length} Server{servers.length !== 1 ? "s" : ""}
          </span>

        </div>

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        {servers.map((server) => (

          <ServerCard
            key={server.id}
            server={server}
          />

        ))}

      </div>

    </div>
  );
}

function ServerCard({
  server,
}: {
  server: ServerType;
}) {

  const online = server.status === "online";

  return (

    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-emerald-500 transition-all duration-300 hover:scale-[1.02] cursor-pointer">

      <div className="flex justify-between items-start">

        <div className="flex items-center gap-4">

          <div className="bg-slate-900 p-3 rounded-xl">

            {server.type === "local" ? (

              <Monitor
                className="text-sky-400"
                size={24}
              />

            ) : (

              <Cloud
                className="text-orange-400"
                size={24}
              />

            )}

          </div>

          <div>

            <h3 className="text-lg font-semibold">
              {server.name}
            </h3>

            <p className="text-slate-400">
              {server.role}
            </p>

          </div>

        </div>

        {online ? (

          <div className="flex items-center gap-2 text-green-400">

            <CheckCircle2 size={18} />

            <span className="text-sm font-medium">
              Online
            </span>

          </div>

        ) : (

          <div className="flex items-center gap-2 text-red-400">

            <XCircle size={18} />

            <span className="text-sm font-medium">
              Offline
            </span>

          </div>

        )}

      </div>

      <div className="grid grid-cols-2 gap-5 mt-8">

        <Info
          icon={<Cpu size={16} />}
          title="Operating System"
          value={server.os}
        />

        <Info
          icon={<Network size={16} />}
          title="Monitoring"
          value={server.monitoring}
        />

        <Info
          icon={<Monitor size={16} />}
          title="IP Address"
          value={server.ip}
        />

        <Info
          icon={<Cloud size={16} />}
          title="Infrastructure"
          value={
            server.type === "local"
              ? "Local"
              : "AWS EC2"
          }
        />

      </div>

    </div>

  );
}

function Info({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="bg-slate-900 rounded-xl p-4">

      <div className="flex items-center gap-2 text-slate-400 text-sm">

        {icon}

        {title}

      </div>

      <p className="mt-3 text-white font-semibold">
        {value}
      </p>

    </div>
  );
}