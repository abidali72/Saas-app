"use client";
import { motion } from "framer-motion";
import { Server, Database, Cpu, Wifi, HardDrive, Activity, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  { name: "Web Server", status: "operational", icon: Server, uptime: "99.99%", latency: "45ms" },
  { name: "Database", status: "operational", icon: Database, uptime: "99.97%", latency: "12ms" },
  { name: "AI Service", status: "operational", icon: Cpu, uptime: "99.95%", latency: "230ms" },
  { name: "CDN", status: "operational", icon: Wifi, uptime: "100%", latency: "8ms" },
  { name: "Storage", status: "operational", icon: HardDrive, uptime: "99.99%", latency: "34ms" },
  { name: "Queue Worker", status: "degraded", icon: Activity, uptime: "98.5%", latency: "120ms" },
];

const recentLogs = [
  { level: "error", message: "Rate limit exceeded for /api/posts", time: "2 min ago", ip: "192.168.1.42" },
  { level: "warn", message: "Database query slow (>500ms): SELECT * FROM posts", time: "15 min ago", ip: "-" },
  { level: "info", message: "New deployment v2.4.1 rolled out", time: "1 hour ago", ip: "-" },
  { level: "error", message: "OAuth token refresh failed for Twitter", time: "3 hours ago", ip: "-" },
  { level: "info", message: "Cache cleared for analytics endpoint", time: "5 hours ago", ip: "-" },
  { level: "warn", message: "High memory usage on worker-3 (82%)", time: "8 hours ago", ip: "-" },
  { level: "info", message: "SSL certificate renewed (expires in 89 days)", time: "12 hours ago", ip: "-" },
];

const levelColors: Record<string, string> = {
  error: "text-red-400 bg-red-500/10",
  warn: "text-amber-400 bg-amber-500/10",
  info: "text-blue-400 bg-blue-500/10",
};

export default function DevSystemPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">System Health</h1>
        <p className="text-zinc-400 mt-1">Monitor services, performance, and logs</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((svc, i) => {
          const Icon = svc.icon;
          const isOk = svc.status === "operational";
          return (
            <motion.div
              key={svc.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "rounded-2xl p-4 border transition-all",
                isOk ? "bg-zinc-900 border-zinc-800" : "bg-zinc-900 border-amber-500/30"
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center", isOk ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400")}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-zinc-200">{svc.name}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      {isOk ? <CheckCircle className="w-3 h-3 text-emerald-400" /> : <AlertTriangle className="w-3 h-3 text-amber-400" />}
                      <span className={cn("text-xs capitalize", isOk ? "text-emerald-400" : "text-amber-400")}>{svc.status}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-zinc-800 rounded-xl p-2.5">
                  <p className="text-zinc-500">Uptime</p>
                  <p className="font-medium text-zinc-200">{svc.uptime}</p>
                </div>
                <div className="bg-zinc-800 rounded-xl p-2.5">
                  <p className="text-zinc-500">Latency</p>
                  <p className="font-medium text-zinc-200">{svc.latency}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-5">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-400" />
            Resource Usage
          </h3>
          <div className="space-y-4">
            {[
              { label: "CPU", used: 45, total: 100, color: "emerald" },
              { label: "Memory", used: 6.2, total: 16, unit: "GB", color: "blue" },
              { label: "Disk", used: 120, total: 500, unit: "GB", color: "amber" },
              { label: "Bandwidth", used: 2.1, total: 10, unit: "TB", color: "violet" },
            ].map((resource) => {
              const pct = (resource.used / resource.total) * 100;
              const colorMap: Record<string, string> = {
                emerald: "bg-emerald-500",
                blue: "bg-blue-500",
                amber: "bg-amber-500",
                violet: "bg-violet-500",
              };
              return (
                <div key={resource.label}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-zinc-400">{resource.label}</span>
                    <span className="text-zinc-200">{resource.used}{resource.unit || "%"} / {resource.total}{resource.unit || "%"}</span>
                  </div>
                  <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full transition-all", colorMap[resource.color])} style={{ width: `${Math.min(pct, 100)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-5">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Recent Logs
          </h3>
          <div className="space-y-0">
            {recentLogs.map((log, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-zinc-800 last:border-0">
                <span className={cn("text-xs px-1.5 py-0.5 rounded font-mono uppercase flex-shrink-0", levelColors[log.level])}>
                  {log.level}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-zinc-300 truncate">{log.message}</p>
                  {log.ip !== "-" && <p className="text-[10px] text-zinc-600 mt-0.5">{log.ip}</p>}
                </div>
                <span className="text-[10px] text-zinc-600 flex-shrink-0">{log.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
