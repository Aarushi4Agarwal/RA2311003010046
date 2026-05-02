# Stage 1 - Notification System Design

## Priority Logic
Notifications are prioritized as:
Placement > Result > Event

## Sorting Strategy
Notifications are sorted based on:
1. Priority (higher first)
2. Timestamp (latest first)

## Efficiency
Instead of sorting repeatedly:
- A priority-based approach is used
- Future improvement: Use a priority queue (heap)

## Logging
A custom logging middleware is used:
- Logs at function start and end
- Logs API responses and errors
- Uses structured JSON logs

## Scalability
For large datasets:
- Heap-based priority system can be used
- Streaming updates can be handled efficiently