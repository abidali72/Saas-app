"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronLeft, ChevronRight, Shield, ShieldOff, Trash2, Ban, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  posts: number;
  platforms: number;
  createdAt: string;
  suspended: boolean;
}

const allUsers: User[] = Array.from({ length: 50 }, (_, i) => ({
  id: `${i + 1}`,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i === 0 ? "admin" : i % 10 === 0 ? "developer" : "user",
  plan: i % 3 === 0 ? "free" : i % 3 === 1 ? "pro" : "enterprise",
  posts: Math.floor(Math.random() * 200),
  platforms: Math.floor(Math.random() * 8),
  createdAt: new Date(Date.now() - Math.random() * 180 * 86400000).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
  suspended: i === 3 || i === 17,
}));

export default function DevUsersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const perPage = 12;

  const filtered = allUsers.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const matchesPlan = planFilter === "all" || u.plan === planFilter;
    return matchesSearch && matchesRole && matchesPlan;
  });

  const users = filtered.slice(page * perPage, (page + 1) * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const roleColors: Record<string, string> = {
    admin: "bg-rose-500/10 text-rose-400 border-rose-500/30",
    developer: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    user: "bg-zinc-500/10 text-zinc-400 border-zinc-500/30",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-zinc-400 mt-1">{filtered.length} total users</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="flex items-center gap-1"><Ban className="w-3 h-3 text-red-400" /> Suspended</span>
          <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-emerald-400" /> Active</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search users by name or email..."
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-100 placeholder-zinc-500"
          />
        </div>
        <select
          value={roleFilter}
          onChange={(e) => { setRoleFilter(e.target.value); setPage(0); }}
          className="px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-300"
        >
          <option value="all">All Roles</option>
          <option value="user">User</option>
          <option value="developer">Developer</option>
          <option value="admin">Admin</option>
        </select>
        <select
          value={planFilter}
          onChange={(e) => { setPlanFilter(e.target.value); setPage(0); }}
          className="px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-300"
        >
          <option value="all">All Plans</option>
          <option value="free">Free</option>
          <option value="pro">Pro</option>
          <option value="enterprise">Enterprise</option>
        </select>
      </div>

      <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-800/50">
                <th className="text-left py-3 px-4 font-medium text-zinc-400">User</th>
                <th className="text-left py-3 px-4 font-medium text-zinc-400">Email</th>
                <th className="text-left py-3 px-4 font-medium text-zinc-400">Role</th>
                <th className="text-left py-3 px-4 font-medium text-zinc-400">Plan</th>
                <th className="text-center py-3 px-4 font-medium text-zinc-400">Posts</th>
                <th className="text-center py-3 px-4 font-medium text-zinc-400">Platforms</th>
                <th className="text-left py-3 px-4 font-medium text-zinc-400">Joined</th>
                <th className="text-center py-3 px-4 font-medium text-zinc-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className={cn("border-b border-zinc-800 hover:bg-zinc-800/30 transition-all", user.suspended && "opacity-40")}>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {user.suspended && <Ban className="w-3.5 h-3.5 text-red-400" />}
                      <span className={cn("font-medium", user.suspended && "line-through")}>{user.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-zinc-400">{user.email}</td>
                  <td className="py-3 px-4">
                    <span className={cn("text-xs px-2 py-0.5 rounded-full border font-medium", roleColors[user.role] || roleColors.user)}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 capitalize text-zinc-300">{user.plan}</td>
                  <td className="py-3 px-4 text-center text-zinc-400">{user.posts}</td>
                  <td className="py-3 px-4 text-center text-zinc-400">{user.platforms}</td>
                  <td className="py-3 px-4 text-zinc-500">{user.createdAt}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-amber-400 transition-all" title={user.suspended ? "Unsuspend" : "Suspend"}>
                        {user.suspended ? <CheckCircle className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-violet-400 transition-all" title="Toggle admin role">
                        {user.role === "admin" || user.role === "developer" ? <ShieldOff className="w-4 h-4" /> : <Shield className="w-4 h-4" />}
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-red-950/30 text-zinc-500 hover:text-red-400 transition-all" title="Delete user">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 border-t border-zinc-800">
          <span className="text-xs text-zinc-500">Page {page + 1} of {totalPages}</span>
          <div className="flex items-center gap-2">
            <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="p-1.5 rounded-lg hover:bg-zinc-800 disabled:opacity-30 text-zinc-400">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1} className="p-1.5 rounded-lg hover:bg-zinc-800 disabled:opacity-30 text-zinc-400">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
