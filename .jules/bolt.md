## 2025-05-18 - Calendar Grid Date Grouping Optimization
**Learning:** Linear array filtering (`posts.filter(p => isSameDay(p.scheduledAt, day))`) inside grid/matrix render loops creates an O(N * M) performance bottleneck with heavy Date object allocations. Grouping items upfront into a Map using `useMemo` reduces per-render lookup to O(N + M) and prevents frame drops during interactions or state updates.
**Action:** When rendering multi-cell components like calendar grids, charts, or matrix views, always index items by date/category into a Map before iterating over grid cells.
