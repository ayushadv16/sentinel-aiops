import {
  LayoutDashboard,
  Brain,
  Bell,
  Server,
  Settings,
  Shield,
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-slate-950 border-r border-slate-800 p-6">

      <div className="flex items-center gap-3 mb-12">

        <div className="bg-emerald-500 p-3 rounded-xl">
          <Shield size={28} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-white">
            Sentinel
          </h1>

          <p className="text-slate-400 text-sm">
            AI Ops Platform
          </p>
        </div>

      </div>

      <nav className="space-y-3">

        <MenuItem
          to="/"
          icon={<LayoutDashboard size={20} />}
          text="Dashboard"
        />

        <MenuItem
          to="/infrastructure"
          icon={<Server size={20} />}
          text="Infrastructure"
        />

        <MenuItem
          to="/assistant"
          icon={<Brain size={20} />}
          text="AI Assistant"
        />

        <MenuItem
          to="/alerts"
          icon={<Bell size={20} />}
          text="Alerts"
        />

        <MenuItem
          to="/settings"
          icon={<Settings size={20} />}
          text="Settings"
        />

      </nav>

    </aside>
  );
}

function MenuItem({
  to,
  icon,
  text,
}: {
  to: string;
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `w-full flex items-center gap-4 rounded-xl p-4 transition-all ${
          isActive
            ? "bg-emerald-500 text-white shadow-lg"
            : "text-slate-400 hover:bg-slate-800 hover:text-white"
        }`
      }
    >
      {icon}
      {text}
    </NavLink>
  );
}