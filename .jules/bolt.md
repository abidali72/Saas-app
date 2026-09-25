## 2025-09-25 - Grouping list items by date key for calendar views
**Learning:** Filtering arrays on every calendar cell iteration creates an O(N * M) bottleneck, where N is the number of grid days (35-42) and M is total posts. Pre-indexing elements into a Map by date key (`yyyy-MM-dd`) in `useMemo` drops time complexity to O(N + M).
**Action:** When rendering calendar or grid-based structures displaying items with dates, group items by date string in a Map before rendering grid cells.
