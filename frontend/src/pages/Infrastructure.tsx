import { useEffect, useState } from "react";
import {
  Server,
  ShieldCheck,
  Globe,
  Brain,
} from "lucide-react";

import { getStatus } from "../api/status";
import InfrastructureTopology from "../components/InfrastructureTopology";
import InfrastructureInventory from "../components/InfrastructureInventory";


export default function Infrastructure() {
  const [status, setStatus] = useState<any>(null);
  const [lastSync, setLastSync] = useState("");

  async function loadStatus() {
    try {
      const res = await getStatus();

      setStatus(res.data);

      setLastSync(new Date().toLocaleTimeString());
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadStatus();

    const interval = setInterval(loadStatus, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      {/* Header */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-4xl font-bold">
            Infrastructure
          </h1>

          <p className="text-slate-400 mt-2">
            Live infrastructure monitoring
          </p>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-3">

          <p className="text-slate-400 text-sm">
            Last Sync
          </p>

          <p className="text-green-400 font-semibold">
            {lastSync || "--"}
          </p>

        </div>

      </div>

      {/* Service Health */}

      {status && (

        <div className="grid md:grid-cols-4 gap-6">

          <StatusCard
            title={status.backend.name}
            status={status.backend.status}
            healthy={status.backend.healthy}
            port={status.backend.port}
            icon={<Server />}
          />

          <StatusCard
            title={status.prometheus.name}
            status={status.prometheus.status}
            healthy={status.prometheus.healthy}
            port={status.prometheus.port}
            icon={<ShieldCheck />}
          />

          <StatusCard
            title={status.grafana.name}
            status={status.grafana.status}
            healthy={status.grafana.healthy}
            port={status.grafana.port}
            icon={<Globe />}
          />

          <StatusCard
            title={status.groq.name}
            status={status.groq.status}
            healthy={status.groq.healthy}
            icon={<Brain />}
          />

        </div>

      )}

      {/* Infrastructure Statistics */}

      <div className="grid md:grid-cols-4 gap-6 mt-10">

        <Info title="Servers" value="1" />

        <Info title="Services" value="4" />

        <Info title="Containers" value="3" />

        <Info title="Refresh Interval" value="5 sec" />

      </div>

      {/* Live Topology */}

      <div className="mt-10">

        <InfrastructureTopology />

      </div>

      {/* Managed Infrastructure Inventory */}

      <div className="mt-10">

        <InfrastructureInventory />

      </div>

      {/* Monitoring Overview */}

      <div className="mt-10 bg-slate-900 rounded-3xl border border-slate-800 p-8">

        <h2 className="text-2xl font-bold mb-6">
          Monitoring Overview
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <Info
            title="Environment"
            value="Development"
          />

          <Info
            title="Monitoring"
            value="Prometheus"
          />

          <Info
            title="Visualization"
            value="Grafana"
          />

          <Info
            title="AI Engine"
            value="Groq Llama"
          />

        </div>

      </div>

    </div>
  );
}

function StatusCard({
  title,
  status,
  healthy,
  port,
  icon,
}: any) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500 transition-all">

      <div className="flex justify-between items-center">

        {icon}

        <div
          className={`h-3 w-3 rounded-full ${
            healthy
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        />

      </div>

      <h3 className="mt-5 font-semibold text-lg">
        {title}
      </h3>

      <p
        className={`mt-3 font-bold ${
          healthy
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        {status}
      </p>

      {port && (

        <p className="text-slate-400 mt-2">
          Port {port}
        </p>

      )}

    </div>
  );
}

function Info({
  title,
  value,
}: any) {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5">

      <p className="text-slate-400 text-sm">
        {title}
      </p>

      <h3 className="text-2xl font-bold mt-3 text-emerald-400">
        {value}
      </h3>

    </div>
  );
}