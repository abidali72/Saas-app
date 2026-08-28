"use client";
import { useState, useMemo } from "react";
import { addMonths, subMonths } from "date-fns";
import CalendarToolbar from "@/components/calendar/CalendarToolbar";
import CalendarGrid from "@/components/calendar/CalendarGrid";
import { PlatformId } from "@/lib/constants";

const mockPosts = [
  { id: "1", content: "Excited to announce our new feature launch! 🚀", platform: "twitter" as PlatformId, scheduledAt: new Date(Date.now() + 86400000) },
  { id: "2", content: "Behind the scenes of our latest photoshoot", platform: "instagram" as PlatformId, scheduledAt: new Date(Date.now() + 172800000) },
  { id: "3", content: "Weekly industry insights newsletter", platform: "linkedin" as PlatformId, scheduledAt: new Date(Date.now() + 259200000) },
  { id: "4", content: "Product update: What's new this month", platform: "facebook" as PlatformId, scheduledAt: new Date(Date.now() + 345600000) },
  { id: "5", content: "Quick tip for better engagement", platform: "twitter" as PlatformId, scheduledAt: new Date(Date.now() + 432000000) },
  { id: "6", content: "Customer success story", platform: "linkedin" as PlatformId, scheduledAt: new Date(Date.now() + 518400000) },
  { id: "7", content: "Behind the brand video", platform: "instagram" as PlatformId, scheduledAt: new Date(Date.now() + 604800000) },
  { id: "8", content: "Throwback Thursday post", platform: "facebook" as PlatformId, scheduledAt: new Date(Date.now() + 691200000) },
];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<"month" | "week" | "day">("month");
  const [platformFilter, setPlatformFilter] = useState<PlatformId | "all">("all");

  const filteredPosts = useMemo(() => {
    return mockPosts.filter((p) => platformFilter === "all" || p.platform === platformFilter);
  }, [platformFilter]);

  return (
    <div>
      <CalendarToolbar
        currentDate={currentDate}
        view={view}
        onViewChange={setView}
        onPrev={() => setCurrentDate(subMonths(currentDate, 1))}
        onNext={() => setCurrentDate(addMonths(currentDate, 1))}
        platformFilter={platformFilter}
        onPlatformFilterChange={setPlatformFilter}
      />
      <CalendarGrid currentDate={currentDate} posts={filteredPosts} onDateClick={() => {}} />
    </div>
  );
}
