# Backup, Restore & Security Guide — Student Productivity Hub

> **Simple Summary (Hinglish):** Ye humara **Safety & Backup Manual** hai. Real software teams sirf features nahi banati — woh verify karti hain ki **data kho na jaaye** aur **koi password/secret leak na ho!**

---

## 1. Local PostgreSQL Backup (`pg_dump`)

On Windows with PostgreSQL 19 installed, `pg_dump.exe` lives at:

```text
C:\Program Files\PostgreSQL\19\bin\pg_dump.exe
```

### Safe Backup Command (PowerShell)
Run this from the project root — it asks for your local `postgres` password securely (never stored in command history or GitHub!):

```powershell
mkdir -Force backups
& "C:\Program Files\PostgreSQL\19\bin\pg_dump.exe" -U postgres -h localhost -d student_hub -F c -f "backups\student_hub-$(Get-Date -Format 'yyyy-MM-dd').backup"
```

### Restore Command (Into a Test or Fresh Database)
Never overwrite your main DB blindly! Test restoring into a fresh database first:

```powershell
& "C:\Program Files\PostgreSQL\19\bin\createdb.exe" -U postgres -h localhost student_hub_restore_test
& "C:\Program Files\PostgreSQL\19\bin\pg_restore.exe" -U postgres -h localhost -d student_hub_restore_test "backups\student_hub-YYYY-MM-DD.backup"
```

> **Safety Rule:** `.gitignore` automatically blocks **`backups/`**, **`*.backup`**, **`*.dump`**, and **`*.local.sql`** so private student data never reaches GitHub!

---

## 2. Phase 5 Security Checklist

- [x] **Passwords hashed, never plain text:** Node.js built-in `crypto.scrypt` + random 16-byte salt + `timingSafeEqual`
- [x] **Safe login sessions:** HMAC-SHA256 signed **`HttpOnly; SameSite=Lax`** cookies (JavaScript cannot steal cookies via XSS)
- [x] **Per-user data isolation:** Every single database query filters by `WHERE user_id = $1`
- [x] **SQL Injection protection:** 100% parameterized queries (`$1`, `$2`, ...) — zero string concatenation
- [x] **CORS locked down:** Only `CLIENT_URL` allowed, with `credentials: true`
- [x] **Secrets hidden:** `server/.env` blocked by `.gitignore` (only fake-value `.env.example` committed)
- [x] **Input validation & clean errors:** Friendly `400`/`401`/`404`/`409` JSON replies — no raw stack traces leaked!
- [x] **Dependency audit (`npm audit`):** Verified clean in both `client/` and `server/`
- [ ] **Production `SESSION_SECRET` & `NODE_ENV=production`:** Set on host dashboard in **Phase 7 Deployment**
