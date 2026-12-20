import { useEffect, useState } from "react";

import MetricCard from "../components/MetricCard";
import MetricChart from "../components/MetricChart";
import AIAssistant from "../components/AIAssistant";
import HealthScore from "../components/HealthScore";
import AlertPanel from "../components/AlertPanel";

import ActivityFeed from "../components/ActivityFeed";
import InfrastructureOverview from "../components/InfrastructureOverview";
import AIInsights from "../components/AIInsights";


import { getCPU, getMemory, getDisk } from "../api/metrics";

export default function Dashboard() {
  const [cpu, setCpu] = useState(0);
  const [memory, setMemory] = useState(0);
  const [disk, setDisk] = useState(0);

  const [cpuHistory, setCpuHistory] = useState<
    { time: string; value: number }[]
  >([]);

  const [memoryHistory, setMemoryHistory] = useState<
    { time: string; value: number }[]
  >([]);

  const [diskHistory, setDiskHistory] = useState<
    { time: string; value: number }[]
  >([]);

  async function loadMetrics() {
    try {
      const cpuRes = await getCPU();
      const memRes = await getMemory();
      const diskRes = await getDisk();

      const cpuValue = Number(cpuRes.data.data.result[0].value[1]);
      const memoryValue = Number(memRes.data.data.result[0].value[1]);
      const diskValue = Number(diskRes.data.data.result[0].value[1]);

      const time = new Date().toLocaleTimeString();

      setCpu(cpuValue);
      setMemory(memoryValue);
      setDisk(diskValue);

      setCpuHistory((prev) => [
        ...prev.slice(-19),
        { time, value: cpuValue },
      ]);

      setMemoryHistory((prev) => [
        ...prev.slice(-19),
        { time, value: memoryValue },
      ]);

      setDiskHistory((prev) => [
        ...prev.slice(-19),
        { time, value: diskValue },
      ]);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadMetrics();

    const interval = setInterval(loadMetrics, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-white">

      

      {/* Metric Cards */}

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        <MetricCard
          title="CPU Usage"
          value={cpu}
          color="text-green-400"
        />

        <MetricCard
          title="Memory Usage"
          value={memory}
          color="text-blue-400"
        />

        <MetricCard
          title="Disk Usage"
          value={disk}
          color="text-orange-400"
        />

      </div>
      <InfrastructureOverview />

      {/* Status Panel */}


      {/* Main Layout */}

      <div className="grid grid-cols-12 gap-6 mt-8">

        {/* Left */}

         <div className="col-span-8 space-y-6">

        <MetricChart
            title="CPU Usage"
            data={cpuHistory}
            color="#22c55e"
        />

        <MetricChart
            title="Memory Usage"
            data={memoryHistory}
            color="#3b82f6"
        />

        <MetricChart
            title="Disk Usage"
            data={diskHistory}
            color="#f97316"
        />

    </div>
        {/* Right */}

         <div className="col-span-4 space-y-6">

        <AIInsights />

        <ActivityFeed />

        <HealthScore
            cpu={cpu}
            memory={memory}
            disk={disk}
        />

        <AlertPanel
            cpu={cpu}
            memory={memory}
            disk={disk}
        />

    </div>

</div>

<div className="mt-8">

          <AIAssistant />

        </div>

      </div>

    
  );
}