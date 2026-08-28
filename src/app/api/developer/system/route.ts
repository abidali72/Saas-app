import { NextResponse } from "next/server";

export async function GET() {
  const services = [
    { name: "Web Server", status: "operational", uptime: "99.99%", latency: "45ms" },
    { name: "Database", status: "operational", uptime: "99.97%", latency: "12ms" },
    { name: "AI Service", status: "operational", uptime: "99.95%", latency: "230ms" },
    { name: "CDN", status: "operational", uptime: "100%", latency: "8ms" },
    { name: "Storage", status: "operational", uptime: "99.99%", latency: "34ms" },
    { name: "Queue Worker", status: "degraded", uptime: "98.5%", latency: "120ms" },
  ];

  const resources = {
    cpu: { used: 45, total: 100 },
    memory: { used: 6.2, total: 16, unit: "GB" },
    disk: { used: 120, total: 500, unit: "GB" },
    bandwidth: { used: 2.1, total: 10, unit: "TB" },
  };

  return NextResponse.json({ services, resources });
}
