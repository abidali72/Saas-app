"use client";
import { cn } from "@/lib/utils";
import { CheckCircle, XCircle, Loader2, Info, AlertTriangle } from "lucide-react";

interface AgentLogFeedProps {
  compact?: boolean;
}

const mockLogs = Array.from({ length: 15 }, (_, i) => ({
  id: `log_${i}`,
  platform: ["facebook", "instagram", "twitter", "linkedin", "tiktok", "telegram", "discord"][i % 7],
  action: ["Browser launched", "Navigating to page", "Logging in", "Uploading media", "Typing content", "Publishing", "Verifying"][i % 7],
  status: ["success", "success", "success", "success", "info", "warning", "success"][i % 7] as "success" | "error" | "info" | "warning",
  timestamp: new Date(Date.now() - i * 300000).toISOString(),
}));

const statusConfig: Record<string, { icon: any; color: string }> = {
  success: { icon: CheckCircle, color: "text-emerald-500" },
  error: { icon: XCircle, color: "text-red-500" },
  info: { icon: Info, color: "text-blue-500" },
  warning: { icon: AlertTriangle, color: "text-amber-500" },
  running: { icon: Loader2, color: "text-violet-500" },
};

export default function AgentLogFeed({ compact = false }: AgentLogFeedProps) {
  const logs = compact ? mockLogs.slice(0, 5) : mockLogs;

  return (
    <div className={cn("bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800", !compact && "p-5")}>
      {!compact && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Agent Activity Log</h3>
          <button className="text-xs text-violet-500 hover:text-violet-600 font-medium">Clear Log</button>
        </div>
      )}
      <div className={cn("space-y-1", compact ? "p-3 max-h-48 overflow-y-auto" : "max-h-96 overflow-y-auto")}>
        {logs.map((log) => {
          const config = statusConfig[log.status] || statusConfig.info;
          const Icon = config.icon;
      return (
        <div key={log.id} className={cn(
          "flex items-center gap-3 py-2",
          compact ? "px-1" : "px-3 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
        )}>
          <Icon className={cn("w-3.5 h-3.5 flex-shrink-0", config.color)} />
              <span className={cn("text-xs text-zinc-400 flex-shrink-0 w-14")}>
                {new Date(log.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
              <span className="text-xs text-zinc-500 flex-shrink-0 w-16 font-medium uppercase">{log.platform}</span>
              {!compact && <span className="text-xs flex-1 min-w-0 truncate">{log.action}</span>}
              <span className={cn("text-[10px] font-medium capitalize", config.color)}>{log.status}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
