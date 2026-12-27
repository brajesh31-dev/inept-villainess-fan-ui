# Use Garden Gathering

Open [the source demo](index.html) from fresh state; use invented nonprivate records.

1. click `#add` → `#summary` text `1 ACTIVITIES`.
2. fill `#activity` with `Paper display` → `#summary` text `1 ACTIVITIES`.
3. fill `#time` with `14:00` → `#summary` text `1 ACTIVITIES`.
4. click `#add` → `#events .card:first-child strong` text `14:00 · Paper display`.
5. named `Remove Paper display` → `#summary` text `1 ACTIVITIES`.

Add requires trimmed activity and nonempty native time; stores separate objects and sorts display by time string, equal times/duplicates allowed. Remove deletes selected object identity, field values retained. Invalid input silently adds nothing. No conflict check, actual gathering, invitations or reminders.

No actual service booking, correspondence or external actions. [Testing](TESTING.md)
