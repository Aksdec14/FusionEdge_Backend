# Clerk Backend

Minimal Next.js 15 backend that holds your Clerk keys securely.
Deploy to Vercel → use the URL in your Plesk website.

---

## Deploy to Vercel (5 minutes)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "init"
git remote add origin https://github.com/YOUR_USERNAME/clerk-backend.git
git push -u origin main
```

### Step 2 — Import on Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repo
3. Under **Environment Variables**, add:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | `pk_test_...` |
| `CLERK_SECRET_KEY` | `sk_test_...` |
| `ALLOWED_ORIGIN` | `https://your-plesk-site.com` |

4. Click **Deploy**

Your backend URL will be: `https://clerk-backend-xxx.vercel.app`

---

## API Endpoints

### `GET /api/health` — public
```
https://your-backend.vercel.app/api/health
→ { "ok": true }
```

### `POST /api/auth/token` — public
Verify a session token from your Plesk frontend.
```js
fetch("https://your-backend.vercel.app/api/auth/token", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ token: clerkSessionToken }),
})
```
Returns: `{ valid: true, userId: "user_xxx", sessionId: "sess_xxx" }`

### `GET /api/user/me` — protected
Get the logged-in user's profile. Requires `Authorization: Bearer <token>`.
```js
fetch("https://your-backend.vercel.app/api/user/me", {
  headers: { Authorization: `Bearer ${clerkSessionToken}` },
})
```
Returns: `{ id, email, firstName, lastName, imageUrl }`

---

## Use in your Plesk website

Load Clerk on your Plesk page, then call this backend:

```html
<script
  async
  crossorigin="anonymous"
  data-clerk-publishable-key="pk_test_YOUR_KEY"
  src="https://YOUR_FRONTEND_API.clerk.accounts.dev/npm/@clerk/clerk-js@latest/dist/clerk.browser.js"
></script>

<script>
  const BACKEND = "https://your-backend.vercel.app";

  window.addEventListener("load", async () => {
    await Clerk.load();

    if (Clerk.session) {
      // Get token from Clerk
      const token = await Clerk.session.getToken();

      // Option A: just verify it
      const res = await fetch(`${BACKEND}/api/auth/token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const { valid, userId } = await res.json();
      console.log("Logged in:", valid, userId);

      // Option B: get full user profile
      const profile = await fetch(`${BACKEND}/api/user/me`, {
        headers: { Authorization: `Bearer ${token}` },
      }).then(r => r.json());
      console.log("User:", profile.email);
    }
  });
</script>
```
