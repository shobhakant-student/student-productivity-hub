# Free Live Deployment Guide (Phase 7) — Student Productivity Hub

> **Simple Summary (Hinglish):** Ab tak hamara app sirf aapke laptop (`localhost`) par chal raha tha. Phase 7 mein hum isse **internet par LIVE** laayenge — taaki aap apne phone, laptop, ya kisi friend ko **ek real link** bhej sako — **₹0 / \$0 mein!**

*(Provider free-tier policies change over time — always double-check free-plan limits and ensure no paid add-on is toggled on before clicking Create!)*

---

## 1. Visual Deployment Map (3 Free Parts)

```mermaid
flowchart LR
    U["Student's Phone / Laptop"] --> FE["Frontend: Vercel / Netlify / Cloudflare Pages"]
    FE -- "HTTPS API + Cookie" --> BE["Backend: Render Free Web Service"]
    BE -- "SSL SQL" --> DB[("Database: Neon / Supabase Free PostgreSQL")]
    GH["GitHub (main branch)"] -- "Auto CI Check + Auto Deploy" --> FE
    GH --> BE
```

---

## 2. Step-by-Step Free Launch Checklist

### Step 1 — Free Cloud PostgreSQL Database (Neon or Supabase)
1. Sign up free on **Neon** (https://neon.tech) or **Supabase** (https://supabase.com).
2. Create a new **free project** named `student-hub`.
3. Copy the **PostgreSQL Connection String** (`postgresql://...`) — keep it **SECRET** (never paste in chat or GitHub!).
4. Run our schema once against the cloud DB from your local `server/` terminal:
   ```powershell
   $env:DATABASE_URL="PASTE_YOUR_CLOUD_DATABASE_URL_HERE"
   $env:DATABASE_SSL="true"
   npm run db:init
   Remove-Item Env:DATABASE_URL
   Remove-Item Env:DATABASE_SSL
   ```
   *(You should see: `SUCCESS: All Student Productivity Hub tables and indexes are ready!`)*

### Step 2 — Deploy Backend (`server/`) on Render (Free Web Service)
1. Sign up free on **Render** (https://render.com) and connect your GitHub account.
2. Click **New → Web Service** → select **`shobhakant-student/student-productivity-hub`**.
3. Settings:
   - **Root Directory:** `server`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** **Free** *(note: sleeps after idle time and wakes in ~30–60 sec on first request — totally normal for free tier!)*
4. Add these **Environment Variables** in Render's dashboard (NEVER in code!):
   - `NODE_ENV` = `production`
   - `DATABASE_URL` = *(your cloud PostgreSQL URL from Step 1)*
   - `DATABASE_SSL` = `true`
   - `CROSS_SITE_COOKIES` = `true`
   - `SESSION_SECRET` = *(generate one locally with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`, never share it!)*
   - `CLIENT_URL` = *(temporary placeholder for now; update in Step 4!)*
5. Click **Deploy** → open `https://YOUR-BACKEND.onrender.com/api/health` → confirm `"status": "ok"` and `"database": "connected"`!

### Step 3 — Deploy Frontend (`client/`) on Vercel (Free Hobby) or Cloudflare Pages / Netlify
1. Sign up free on **Vercel** (https://vercel.com) → **Add New → Project** → pick **`student-productivity-hub`**.
2. Settings:
   - **Root Directory:** `client`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add **Environment Variable**:
   - `VITE_API_URL` = `https://YOUR-BACKEND.onrender.com/api` *(no trailing slash!)*
4. Click **Deploy** → copy your live frontend URL (e.g., `https://student-productivity-hub.vercel.app`)!

### Step 4 — Connect CORS (`CLIENT_URL`)
1. Go back to **Render → Environment Variables**.
2. Set `CLIENT_URL` to your exact live Frontend URL (e.g., `https://student-productivity-hub.vercel.app`, no trailing slash).
3. Save & let Render redeploy!

---

## 3. Live Application Smoke Test Checklist

Test on **both** your laptop and phone:
- [ ] Open live URL → Landing Page loads cleanly (no console errors)
- [ ] Click **Get Started — Free** → Sign Up with a real email + strong password
- [ ] Add 1 Subject (`DSA`), 1 Task, 1 Note (with & without Chapter), and 1 Calendar Event
- [ ] **Refresh the browser** → confirm you stay logged in AND all data stays saved!
- [ ] Check **Dashboard** & **Analytics** live stats update when ticking a task
- [ ] Open **Profile** → test **Export My Data (JSON)** & **Change Password**
- [ ] Click **Log Out** → Log back in with new password → everything still safe!

---

## 4. Beginner Concept Box (Why Our Production Cookie Fix Matters!)

### Cross-Site Cookies (`SameSite=None; Secure`)
1. **What:** Browser security setting jo batati hai ki login cookie doosre domain ke backend tak ja sakti hai ya nahi.
2. **Why:** Localhost par sab local hai, par live mein Frontend (`vercel.app`) aur Backend (`onrender.com`) alag domains par honge!
3. **How:** `NODE_ENV=production` + `CROSS_SITE_COOKIES=true` hone par server `SameSite=None; Secure` bhejta hai (sirf HTTPS par!).
4. **Where:** `getCookieOptions()` inside [server/src/utils/auth.js](./server/src/utils/auth.js).
5. **Real-life example:** Ek school building se doosri connected building mein jaane ke liye stamped **inter-campus pass**!

### Reverse Proxy (`app.set('trust proxy', 1)`)
1. **What:** Cloud platforms (like Render) HTTPS handle karke request ko andar Express tak HTTP mein bhejte hain.
2. **Why:** Bina `trust proxy` ke Express sochta hai request HTTP hai aur `Secure` cookie set karne se mana kar sakta hai!
3. **How:** `app.set('trust proxy', 1)` Express ko batata hai ki cloud ke first HTTPS proxy par bharosa karo.
4. **Where:** [server/src/app.js](./server/src/app.js).
5. **Real-life example:** Reception desk par security ne ID check kar li hai — office andar guard us stamp par trust kar leta hai!
