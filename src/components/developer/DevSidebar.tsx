"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Users, FileText, Globe, CreditCard,
  Key, Activity, BarChart3, Settings, ChevronLeft, ChevronRight,
  Code2, X, Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/developer", label: "Overview", icon: LayoutDashboard },
  { href: "/developer/users", label: "Users", icon: Users },
  { href: "/developer/posts", label: "Posts", icon: FileText },
  { href: "/developer/platforms", label: "Platforms", icon: Globe },
  { href: "/developer/subscriptions", label: "Subscriptions", icon: CreditCard },
  { href: "/developer/api-keys", label: "API Keys", icon: Key },
  { href: "/developer/system", label: "System", icon: Activity },
  { href: "/developer/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/developer/settings", label: "Settings", icon: Settings },
];

interface DevSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function DevSidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: DevSidebarProps) {
  const pathname = usePathname();

  const sidebarContent = (
    <div className={cn(
      "flex flex-col h-full bg-zinc-900 text-zinc-100",
      "lg:border-r lg:border-zinc-800"
    )}>
      <div className={cn(
        "flex items-center h-16 border-b border-zinc-800 flex-shrink-0",
        collapsed ? "justify-center px-0" : "gap-3 px-4"
      )}>
        <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-500/20">
          <Code2 className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="font-bold text-lg"
          >
            Developer
          </motion.span>
        )}
        {mobileOpen && (
          <button onClick={onMobileClose} className="lg:hidden ml-auto p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} onClick={onMobileClose}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all relative cursor-pointer",
                  isActive
                    ? "text-emerald-400"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="devActiveNav"
                    className="absolute inset-0 bg-emerald-500/10 rounded-xl border border-emerald-500/20"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className="w-5 h-5 relative z-10 flex-shrink-0" />
                {!collapsed && (
                  <span className="text-sm font-medium relative z-10">{item.label}</span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-2 border-t border-zinc-800 hidden lg:block">
        <Link href="/dashboard">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300 transition-all cursor-pointer">
            <Shield className="w-5 h-5" />
            {!collapsed && <span className="text-sm">User Panel</span>}
          </div>
        </Link>
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-3 px-3 py-2.5 rounded-xl text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300 transition-all mt-0.5"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          {!collapsed && <span className="text-sm">Collapse</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "fixed left-0 top-0 h-full z-50 transition-all duration-300 hidden lg:block",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={onMobileClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-full w-64 z-50 lg:hidden shadow-2xl"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
