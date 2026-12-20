import {
  Globe,
  Server,
  Brain,
  Database,
  Cpu,
  Monitor,
} from "lucide-react";

function Node({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex flex-col items-center">

      <div className="relative">

        <div className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-30"></div>

        <div className="relative bg-slate-800 border border-slate-700 rounded-2xl p-4">

          {icon}

        </div>

      </div>

      <p className="mt-2 text-sm text-center">
        {title}
      </p>

      <span className="text-green-400 text-xs">
        ● Healthy
      </span>

    </div>
  );
}

export default function InfrastructureTopology() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

      <h2 className="text-2xl font-bold mb-10">
        Infrastructure Topology
      </h2>

      <div className="flex flex-col items-center space-y-8">

        <Node
          icon={<Globe size={34} />}
          title="Internet"
        />

        <div className="w-px h-10 bg-slate-600"></div>

        <Node
          icon={<Monitor size={34} />}
          title="Load Balancer"
        />

        <div className="w-px h-10 bg-slate-600"></div>

        <div className="flex justify-center gap-28">

          <Node
            icon={<Server size={34} />}
            title="Backend API"
          />

          <Node
            icon={<Brain size={34} />}
            title="AI Engine"
          />

        </div>

        <div className="w-px h-10 bg-slate-600"></div>

        <Node
          icon={<Database size={34} />}
          title="Prometheus"
        />

        <div className="w-px h-10 bg-slate-600"></div>

        <Node
          icon={<Cpu size={34} />}
          title="Node Exporter"
        />

      </div>

    </div>
  );
}