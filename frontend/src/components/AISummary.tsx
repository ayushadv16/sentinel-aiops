import { useEffect, useState } from "react";
import axios from "axios";

export default function AISummary() {
  const [analysis, setAnalysis] = useState("Loading AI analysis...");
  const [time, setTime] = useState("");

  async function loadSummary() {
    try {
      const res = await axios.get("http://127.0.0.1:8000/ai/analyze");

      setAnalysis(res.data.analysis);
      setTime(new Date().toLocaleTimeString());
    } catch {
      setAnalysis("Unable to load AI summary.");
    }
  }

  useEffect(() => {
    loadSummary();

    const interval = setInterval(loadSummary, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl">

      <h2 className="text-xl font-bold mb-4">
        🤖 AI Infrastructure Summary
      </h2>

      <pre className="whitespace-pre-wrap text-slate-300 leading-7">
        {analysis}
      </pre>

      <div className="mt-6 text-xs text-slate-500">
        Last Updated: {time}
      </div>

    </div>
  );
}