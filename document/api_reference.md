# Gaming Platform API Reference

This document describes the complete HTTP API for the Gaming Platform, grouped by domain, with authentication, roles, request/response shapes, and examples.

## Overview

- Base URL (local): `http://localhost:3000/api`
- Content-Type: `application/json`
- Authentication: Cookie session (`gp_session`) set by auth endpoints.
- Roles: `player` (default), `admin`.
- Versioning: Not versioned yet (planned `/api/v1`).

## Authentication

- Session cookie `gp_session` is set on successful signup/signin.
- Development header: `x-demo-user` may be used in non-production to simulate a session; value is a JSON string of a user object `{ id, email, username, role, name?, avatar? }`.

## Authorization Rules

- Admin-only endpoints are marked “Admin”.
- Owner-only endpoints require the authenticated user’s id to match the path param.
- Public endpoints require no session.

## Response Format

Successful response:
```
{ "success": true, "data": { ... }, "pagination?": { page, limit, total, pages } }
```
Error response:
```
{ "success": false, "error": "Message or description" }
```

## Pagination & Query

- Common query params: `page`, `limit`, `search`, `status`, `gameType`, `sortBy`, `sortOrder`.

---

## Authentication API

- POST `/auth/signup` – Register user (public).
- POST `/auth/signin` – Sign in (public).
- POST `/auth/signout` – Sign out (session).
- GET `/auth/session` – Get current session (session).
- PUT `/auth/profile` – Update profile fields (session).
- POST `/auth/change-password` – Change password (session).
- POST `/auth/forgot-password` – Request password reset (public).
- POST `/auth/reset-password` – Reset password (public).

Example: Sign in
```
POST /api/auth/signin
{ "email": "user@example.com", "password": "secret123" }
```

---

## User Management

- GET `/users` – List users with filters (Admin).
- POST `/users` – Create user (Admin).
- GET `/users/[id]` – Get user by id (Session).
- PUT `/users/[id]` – Update user (Owner/Admin).
- DELETE `/users/[id]` – Delete user (Admin).
- POST `/users/[id]/ban` – Ban user (Admin).
- POST `/users/[id]/unban` – Unban user (Admin).
- GET `/users/[id]/profile` – Full profile (Session).
- GET `/users/[id]/statistics` – Stats (Session).
- GET `/users/[id]/tournaments` – Tournament history (Session).
- GET `/users/[id]/matches` – Match history (Owner/Admin).
- PUT `/users/[id]/avatar` – Update avatar (Owner/Admin).
- GET `/users/[id]/achievements` – List unlocked achievements (Session).

---

## Tournament Management

- GET `/tournaments` – List tournaments (Public).
- GET `/tournaments/[id]` – Get tournament (Public).
- POST `/tournaments` – Create tournament (Session).
- PUT `/tournaments/[id]` – Update tournament (Session, Creator/Admin).
- DELETE `/tournaments/[id]` – Delete tournament (Session, Creator/Admin).
- POST `/tournaments/[id]/cancel` – Cancel (Session, Creator/Admin).

Participation:
- POST `/tournaments/[id]/register` – Register (Session).
- POST `/tournaments/[id]/unregister` – Unregister (Session).
- GET `/tournaments/[id]/participants` – Participants (Public).
- GET `/tournaments/[id]/brackets` – Brackets (Public).
- GET `/tournaments/[id]/standings` – Standings (Public).

Lifecycle:
- POST `/tournaments/[id]/start` – Start (Session, Creator/Admin).
- POST `/tournaments/[id]/end` – End (Session, Creator/Admin).
- PUT `/tournaments/[id]/status` – Update status (Session, Creator/Admin).

---

## Matches

- GET `/matches` – List matches (Public; filter by `tournamentId`).
- POST `/matches` – Create match (Session).
- GET `/matches/[id]` – Get one (Public).
- PUT `/matches/[id]` – Update (Session).
- DELETE `/matches/[id]` – Delete (Session).

Operations:
- POST `/matches/[id]/start` – Start (Session).
- POST `/matches/[id]/end` – End (Session).
- PUT `/matches/[id]/result` – Submit result (Session).
- GET `/matches/tournament/[id]` – List matches for a tournament (Public).
- GET `/matches/user/[id]` – List matches for a user (Owner/Admin).

---

## Leaderboards

- GET `/leaderboards` – List (optional `gameType`) (Public).
- GET `/leaderboards/global` – Global (Public).
- GET `/leaderboards/game/[gameType]` – Per game (Public).
- GET `/leaderboards/tournament/[id]` – Per tournament (Public).
- POST `/leaderboards/score` – Upsert score (Session).
- PUT `/leaderboards/recalculate` – Recompute scores from matches (Admin).

Time-based:
- GET `/leaderboards/daily` – Last 24h (Public).
- GET `/leaderboards/weekly` – Last 7d (Public).
- GET `/leaderboards/monthly` – Last 30d (Public).
- GET `/leaderboards/all-time` – All-time (Public).

---

## Cups & Competitions

- GET `/cups` – List cups (Public).
- POST `/cups` – Create cup (Admin).
- GET `/cups/[id]` – Get cup (Public).
- PUT `/cups/[id]` – Update (Admin).
- DELETE `/cups/[id]` – Delete (Admin).
- POST `/cups/[id]/join` – Join cup (Session).
- POST `/cups/[id]/leave` – Leave cup (Session).
- GET `/cups/[id]/participants` – List participants (Public).
- GET `/cups/[id]/leaderboard` – Cup leaderboard (Public).
- POST `/cups/[id]/submit-score` – Submit cup score (Session).

---

## Achievements

- GET `/achievements` – List (Session).
- POST `/achievements` – Create (Admin).
- GET `/achievements/[id]` – Get (Session).
- PUT `/achievements/[id]` – Update (Admin).
- DELETE `/achievements/[id]` – Delete (Admin).
- POST `/achievements/[id]/unlock` – Unlock for current user (Admin).

---

## Analytics & Reports

- GET `/analytics/overview` – Overview (Admin).
- GET `/analytics/users` – User stats (Admin).
- GET `/analytics/tournaments` – Tournament stats (Admin).
- GET `/analytics/financial` – Financial aggregates (Admin).
- GET `/analytics/real-time` – Real-time channels + maintenance (Admin).
- GET `/analytics/user-growth` – Growth last 30 days (Admin).
- GET `/analytics/user-engagement` – Engagement last 30 days (Admin).
- GET `/analytics/user-retention` – Retention estimate (Admin).
- GET `/reports/performance` – Platform counts (Admin).

---

## System & Admin

- GET `/admin/users` – Admin view users (Admin).
- GET `/admin/tournaments` – Admin view tournaments (Admin).
- GET `/admin/system/stats` – System stats (Admin).
- GET `/admin/system/settings` – Get settings (Admin).
- PUT `/admin/system/settings` – Update settings (Admin).
- POST `/admin/system/maintenance` – Toggle maintenance mode (Admin).
- GET `/admin/audit-logs` – Audit logs (placeholder) (Admin).

---

## Content Management

- GET `/content/news` – List news (Public).
- POST `/content/news` – Create news (Admin).
- PUT `/content/news/[id]` – Update news (Admin).
- DELETE `/content/news/[id]` – Delete news (Admin).

---

## Notifications

- GET `/notifications` – User notifications (Session).
- GET `/notifications/unread` – Unread notifications (Session).
- PUT `/notifications/read-all` – Mark all read (Session).
- PUT `/notifications/[id]/read` – Mark single read (Session).
- POST `/notifications` – Send notification (Admin).

---

## Social: Friends

- GET `/friends` – Friend ids for current user (Session).
- POST `/friends` – Send friend request (Session). Body: `{ toUserId }`.
- GET `/friends/requests` – Incoming pending requests (Session).
- POST `/friends/request` – Send friend request (Session). Body: `{ toUserId }`.
- POST `/friends/request/[id]/accept` – Accept request (Session, receiver).
- POST `/friends/request/[id]/reject` – Reject request (Session, receiver).
- DELETE `/friends/[id]` – Remove friend (Session).

---

## Social: Teams

- GET `/teams` – List teams with members (Public).
- POST `/teams` – Create team (Session; creator becomes leader).
- GET `/teams/[id]` – Team details with members (Public).
- PUT `/teams/[id]` – Update name (Leader only).
- POST `/teams/[id]/join` – Join (Session).
- POST `/teams/[id]/leave` – Leave (Session).

---

## Wallet & Payments

- GET `/wallet` – Get balance (Session).
- GET `/wallet/transactions` – Transaction history (Session).
- POST `/wallet/deposit` – Deposit amount (Session). Body: `{ amount }`.
- POST `/wallet/withdraw` – Withdraw amount (Session). Body: `{ amount }`.
- POST `/wallet/transfer` – Transfer to user (Session). Body: `{ toUserId, amount }`.
- POST `/payments/tournament/[id]` – Pay tournament entry (Session).
- GET `/payments/history` – Payment history (Session).

---

## Search

- GET `/search` – Global search for users and tournaments (Public).
- GET `/search/users` – Search users (Public).
- GET `/search/tournaments` – Search tournaments (Public).
- GET `/search/teams` – Search teams (Public).

---

## Export & Data

- GET `/export/users` – Export users (Admin).
- GET `/export/tournaments` – Export tournaments (Admin).
- GET `/export/leaderboards` – Export leaderboards (Admin).

---

## Health & Monitoring

- GET `/health` – API health (Public).
- GET `/health/database` – Database health (Admin).
- GET `/health/redis` – Redis health (Admin; not configured returns 503).
- GET `/metrics` – Process metrics (Admin).

---

## Server-Sent Events (Real-time)

- GET `/sse/leaderboard` – Subscribe to leaderboard updates.
- GET `/sse/tournaments` – Subscribe to tournament updates.

Event format:
```
data: {"type":"upsert","gameType":"fps","userId":"u1","score":1200}

```

---

## Examples

Create Tournament
```
POST /api/tournaments
{ "name":"Weekly Cup","gameType":"fps","maxParticipants":64,"entryFee":5,"prizePool":1000,"startDate":"2025-01-20T18:00:00Z" }
```

Submit Match Result
```
PUT /api/matches/abc123/result
{ "participants":[{"userId":"u1","score":1500,"position":1},{"userId":"u2","score":1200,"position":2}] }
```

Deposit to Wallet
```
POST /api/wallet/deposit
{ "amount": 50 }
```

Unlock Achievement (Admin)
```
POST /api/achievements/ach123/unlock
```

---

## Notes

- Most write endpoints validate authentication and role. Ensure the `gp_session` cookie is present.
- Development testing can use `x-demo-user` header to impersonate a session in non-production environments.

