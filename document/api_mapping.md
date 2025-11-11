# 🗺️ **COMPLETE API MAPPING FOR GAMING PLATFORM**

## 📋 **API OVERVIEW**

### **Base URL:** `http://localhost:3000/api`

---

## 🔐 **AUTHENTICATION API**

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/auth/signup` | User registration | No |
| `POST` | `/auth/signin` | User login | No |
| `POST` | `/auth/signout` | User logout | Yes |
| `GET` | `/auth/session` | Get current session | Yes |
| `PUT` | `/auth/profile` | Update user profile | Yes |
| `POST` | `/auth/change-password` | Change password | Yes |
| `POST` | `/auth/forgot-password` | Request password reset | No |
| `POST` | `/auth/reset-password` | Reset password | No |

---

## 👥 **USER MANAGEMENT API**

### **User CRUD Operations**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/users` | Get all users (with filters) | Yes (Admin) |
| `GET` | `/users/[id]` | Get user by ID | Yes |
| `PUT` | `/users/[id]` | Update user | Yes (Owner/Admin) |
| `DELETE` | `/users/[id]` | Delete user | Yes (Admin) |
| `POST` | `/users/[id]/ban` | Ban user | Yes (Admin) |
| `POST` | `/users/[id]/unban` | Unban user | Yes (Admin) |

### **User Profile & Statistics**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/users/[id]/profile` | Get complete profile | Yes |
| `GET` | `/users/[id]/statistics` | Get user stats | Yes |
| `GET` | `/users/[id]/achievements` | Get user achievements | Yes |
| `GET` | `/users/[id]/tournaments` | Get user tournament history | Yes |
| `GET` | `/users/[id]/matches` | Get user match history | Yes |
| `PUT` | `/users/[id]/avatar` | Upload avatar | Yes (Owner) |

---

## 🏆 **TOURNAMENT MANAGEMENT API**

### **Tournament CRUD Operations**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/tournaments` | Get all tournaments | No |
| `GET` | `/tournaments/[id]` | Get tournament by ID | No |
| `POST` | `/tournaments` | Create tournament | Yes |
| `PUT` | `/tournaments/[id]` | Update tournament | Yes (Creator/Admin) |
| `DELETE` | `/tournaments/[id]` | Delete tournament | Yes (Creator/Admin) |
| `POST` | `/tournaments/[id]/cancel` | Cancel tournament | Yes (Creator/Admin) |

### **Tournament Participation**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/tournaments/[id]/register` | Register for tournament | Yes |
| `POST` | `/tournaments/[id]/unregister` | Unregister from tournament | Yes |
| `GET` | `/tournaments/[id]/participants` | Get tournament participants | No |
| `GET` | `/tournaments/[id]/brackets` | Get tournament brackets | No |
| `GET` | `/tournaments/[id]/standings` | Get current standings | No |

### **Tournament Management**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/tournaments/[id]/start` | Start tournament | Yes (Creator/Admin) |
| `POST` | `/tournaments/[id]/end` | End tournament | Yes (Creator/Admin) |
| `PUT` | `/tournaments/[id]/status` | Update tournament status | Yes (Creator/Admin) |

---

## ⚔️ **MATCH MANAGEMENT API**

### **Match CRUD Operations**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/matches` | Get all matches | No |
| `GET` | `/matches/[id]` | Get match by ID | No |
| `POST` | `/matches` | Create match | Yes (Admin) |
| `PUT` | `/matches/[id]` | Update match | Yes (Admin) |
| `DELETE` | `/matches/[id]` | Delete match | Yes (Admin) |

### **Match Operations**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/matches/[id]/start` | Start match | Yes (Admin) |
| `POST` | `/matches/[id]/end` | End match | Yes (Admin) |
| `PUT` | `/matches/[id]/result` | Submit match result | Yes (Admin) |
| `GET` | `/matches/tournament/[id]` | Get tournament matches | No |
| `GET` | `/matches/user/[id]` | Get user matches | Yes |

---

## 📊 **LEADERBOARD API**

### **Leaderboard Operations**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/leaderboards` | Get all leaderboards | No |
| `GET` | `/leaderboards/global` | Get global leaderboard | No |
| `GET` | `/leaderboards/game/[gameType]` | Get game-specific leaderboard | No |
| `GET` | `/leaderboards/tournament/[id]` | Get tournament leaderboard | No |
| `POST` | `/leaderboards/score` | Submit score | Yes |
| `PUT` | `/leaderboards/recalculate` | Recalculate leaderboards | Yes (Admin) |

### **Time-based Leaderboards**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/leaderboards/daily` | Daily leaderboard | No |
| `GET` | `/leaderboards/weekly` | Weekly leaderboard | No |
| `GET` | `/leaderboards/monthly` | Monthly leaderboard | No |
| `GET` | `/leaderboards/all-time` | All-time leaderboard | No |

---

## 🏅 **CUPS & COMPETITIONS API**

### **Cup Management**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/cups` | Get all cups | No |
| `GET` | `/cups/[id]` | Get cup by ID | No |
| `POST` | `/cups` | Create cup | Yes (Admin) |
| `PUT` | `/cups/[id]` | Update cup | Yes (Admin) |
| `DELETE` | `/cups/[id]` | Delete cup | Yes (Admin) |
| `POST` | `/cups/[id]/join` | Join cup | Yes |
| `POST` | `/cups/[id]/leave` | Leave cup | Yes |
| `GET` | `/cups/[id]/participants` | Get cup participants | No |
| `GET` | `/cups/[id]/leaderboard` | Get cup leaderboard | No |
| `POST` | `/cups/[id]/submit-score` | Submit cup score | Yes |

---

## 🎯 **ACHIEVEMENTS API**

### **Achievement System**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/achievements` | Get all achievements | Yes |
| `GET` | `/achievements/[id]` | Get achievement by ID | Yes |
| `POST` | `/achievements` | Create achievement | Yes (Admin) |
| `PUT` | `/achievements/[id]` | Update achievement | Yes (Admin) |
| `DELETE` | `/achievements/[id]` | Delete achievement | Yes (Admin) |
| `GET` | `/users/[id]/achievements` | Get user achievements | Yes |
| `POST` | `/achievements/[id]/unlock` | Unlock achievement | Yes (Admin) |

---

## 📈 **ANALYTICS & DASHBOARD API**

### **Dashboard Analytics**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/analytics/overview` | Dashboard overview | Yes (Admin) |
| `GET` | `/analytics/users` | User analytics | Yes (Admin) |
| `GET` | `/analytics/tournaments` | Tournament analytics | Yes (Admin) |
| `GET` | `/analytics/financial` | Financial analytics | Yes (Admin) |
| `GET` | `/analytics/real-time` | Real-time metrics | Yes (Admin) |

### **User Analytics**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/analytics/user-growth` | User growth statistics | Yes (Admin) |
| `GET` | `/analytics/user-engagement` | User engagement metrics | Yes (Admin) |
| `GET` | `/analytics/user-retention` | User retention data | Yes (Admin) |

---

## ⚙️ **SYSTEM & ADMIN API**

### **System Management**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/admin/users` | Admin user management | Yes (Admin) |
| `GET` | `/admin/tournaments` | Admin tournament management | Yes (Admin) |
| `GET` | `/admin/system/stats` | System statistics | Yes (Admin) |
| `GET` | `/admin/audit-logs` | Audit logs | Yes (Admin) |
| `PUT` | `/admin/system/settings` | Update system settings | Yes (Admin) |
| `POST` | `/admin/system/maintenance` | Toggle maintenance mode | Yes (Admin) |

### **Content Management**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/content/news` | Get platform news | No |
| `POST` | `/content/news` | Create news | Yes (Admin) |
| `PUT` | `/content/news/[id]` | Update news | Yes (Admin) |
| `DELETE` | `/content/news/[id]` | Delete news | Yes (Admin) |

---

## 🔔 **NOTIFICATIONS API**

### **Notification System**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/notifications` | Get user notifications | Yes |
| `GET` | `/notifications/unread` | Get unread notifications | Yes |
| `PUT` | `/notifications/[id]/read` | Mark as read | Yes |
| `PUT` | `/notifications/read-all` | Mark all as read | Yes |
| `POST` | `/notifications` | Send notification | Yes (Admin) |

---

## 🤝 **SOCIAL FEATURES API**

### **Friends & Social**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/friends` | Get friends list | Yes |
| `POST` | `/friends/request` | Send friend request | Yes |
| `POST` | `/friends/request/[id]/accept` | Accept friend request | Yes |
| `POST` | `/friends/request/[id]/reject` | Reject friend request | Yes |
| `DELETE` | `/friends/[id]` | Remove friend | Yes |
| `GET` | `/friends/requests` | Get pending requests | Yes |

### **Teams & Clans**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/teams` | Get all teams | No |
| `POST` | `/teams` | Create team | Yes |
| `GET` | `/teams/[id]` | Get team details | No |
| `PUT` | `/teams/[id]` | Update team | Yes (Leader) |
| `POST` | `/teams/[id]/join` | Join team | Yes |
| `POST` | `/teams/[id]/leave` | Leave team | Yes |

---

## 💰 **PAYMENTS & WALLET API**

### **Wallet System**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/wallet` | Get user wallet | Yes |
| `GET` | `/wallet/transactions` | Get transaction history | Yes |
| `POST` | `/wallet/deposit` | Deposit funds | Yes |
| `POST` | `/wallet/withdraw` | Withdraw funds | Yes |
| `POST` | `/wallet/transfer` | Transfer to user | Yes |

### **Payment Processing**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/payments/tournament/[id]` | Pay tournament entry | Yes |
| `GET` | `/payments/history` | Payment history | Yes |

---

## 📱 **REAL-TIME API (WebSocket Events)**

### **Real-time Events**
| Event | Description | Data |
|-------|-------------|------|
| `match:start` | Match started | Match details |
| `match:update` | Match score update | Score data |
| `match:end` | Match ended | Final results |
| `tournament:update` | Tournament status changed | Tournament data |
| `leaderboard:update` | Leaderboard updated | Ranking data |
| `notification:new` | New notification | Notification data |
| `user:online` | User came online | User ID |
| `user:offline` | User went offline | User ID |

---

## 🔍 **SEARCH API**

### **Global Search**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/search` | Global search | No |
| `GET` | `/search/users` | Search users | No |
| `GET` | `/search/tournaments` | Search tournaments | No |
| `GET` | `/search/teams` | Search teams | No |

---

## 📄 **EXPORT & REPORTS API**

### **Data Export**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/export/users` | Export users data | Yes (Admin) |
| `GET` | `/export/tournaments` | Export tournaments data | Yes (Admin) |
| `GET` | `/export/leaderboards` | Export leaderboards data | Yes (Admin) |
| `GET` | `/reports/performance` | Performance reports | Yes (Admin) |

---

## 🛡️ **HEALTH & MONITORING API**

### **System Health**
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `GET` | `/health` | API health check | No |
| `GET` | `/health/database` | Database health | Yes (Admin) |
| `GET` | `/health/redis` | Redis health | Yes (Admin) |
| `GET` | `/metrics` | System metrics | Yes (Admin) |

---

## 📚 **API RESPONSE FORMAT**

### **Success Response**
```typescript
{
  success: true,
  data: { /* response data */ },
  message?: "Operation successful",
  pagination?: {
    page: 1,
    limit: 20,
    total: 100,
    pages: 5
  }
}
```

### **Error Response**
```typescript
{
  success: false,
  error: {
    code: "VALIDATION_ERROR",
    message: "Invalid input data",
    details: [ /* validation errors */ ]
  }
}
```

---

## 🔄 **API VERSIONING**

All APIs are versioned. Current version: **v1**

**Example:** `GET /api/v1/users`

---

## 📖 **QUERY PARAMETERS**

### **Common Query Parameters**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `page` | number | Page number | `?page=1` |
| `limit` | number | Items per page | `?limit=20` |
| `search` | string | Search term | `?search=pro` |
| `sortBy` | string | Sort field | `?sortBy=createdAt` |
| `sortOrder` | string | Sort direction | `?sortOrder=desc` |
| `status` | string | Filter by status | `?status=active` |
| `gameType` | string | Filter by game | `?gameType=fps` |

---

## 🔐 **AUTHENTICATION HEADERS**

```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

---

## 🎯 **API USAGE EXAMPLES**

### **1. User Registration**
```http
POST /api/auth/signup
Content-Type: application/json

{
  "username": "pro_gamer",
  "email": "gamer@example.com",
  "password": "securepassword123",
  "displayName": "Pro Gamer"
}
```

### **2. Create Tournament**
```http
POST /api/tournaments
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Weekly FPS Championship",
  "description": "Compete for the top prize",
  "gameType": "fps",
  "maxParticipants": 64,
  "entryFee": 25.00,
  "startDate": "2024-01-20T18:00:00Z"
}
```

### **3. Submit Match Result**
```http
PUT /api/matches/abc123/result
Authorization: Bearer <token>
Content-Type: application/json

{
  "participants": [
    { "userId": "user1", "score": 1500, "position": 1 },
    { "userId": "user2", "score": 1200, "position": 2 }
  ],
  "winnerId": "user1"
}
```

### **4. Get Leaderboard**
```http
GET /api/leaderboards/global?gameType=fps&limit=10&page=1
```

This complete API mapping provides a robust foundation for your gaming platform with all necessary endpoints for user management, tournaments, matches, leaderboards, and administrative functions! 🚀