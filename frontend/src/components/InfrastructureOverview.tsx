import {
  Server,
  Database,
 Brain,
  Monitor,
  Cpu,
} from "lucide-react";

const services = [
  {
    name: "Backend API",
    icon: <Server size={18} />,
    status: "Online",
    latency: "15 ms",
    health: "99.9%",
  },
  {
    name: "Prometheus",
    icon: <Database size={18} />,
    status: "Running",
    latency: "28 ms",
    health: "Healthy",
  },
  {
    name: "Node Exporter",
    icon: <Cpu size={18} />,
    status: "Active",
    latency: "8 ms",
    health: "Healthy",
  },
  {
    name: "Grafana",
    icon: <Monitor size={18} />,
    status: "Running",
    latency: "19 ms",
    health: "Healthy",
  },
  {
    name: "AI Engine",
    icon: <Brain size={18} />,
    status: "Connected",
    latency: "61 ms",
    health: "Ready",
  },
];

export default function InfrastructureOverview() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mt-8">

      <div className="flex justify-between items-center mb-5">

        <h2 className="text-xl font-bold">
          Infrastructure Overview
        </h2>

        <span className="text-green-400 font-semibold">
          ● Live
        </span>

      </div>

      <table className="w-full">

        <thead>

          <tr className="text-slate-400 text-left border-b border-slate-700">

            <th className="pb-3">Service</th>

            <th>Status</th>

            <th>Latency</th>

            <th>Health</th>

          </tr>

        </thead>

        <tbody>

          {services.map((service) => (

            <tr
              key={service.name}
              className="border-b border-slate-800 hover:bg-slate-800/40"
            >

              <td className="py-4 flex items-center gap-3">

                {service.icon}

                {service.name}

              </td>

              <td>

                <span className="text-green-400">
                  ● {service.status}
                </span>

              </td>

              <td className="text-cyan-400">
                {service.latency}
              </td>

              <td>{service.health}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}