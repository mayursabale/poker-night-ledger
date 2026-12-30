# Poker Night Ledger (Online, Private & Free Forever)

A lightweight web app for monthly home poker games:
- **Private & not publicly searchable:** Includes `noindex, nofollow` meta tags, `robots.txt`, HTTP `X-Robots-Tag` headers (`_headers` and `vercel.json`), and unlisted secret room URLs (`?room=<secret-code>`).
- **Admin-only editing:** Anyone with the private link can view live results (read-only). Only verified admin email(s) listed in `config.js` and `firestore.rules` can edit scores, delete games, or send official emails.
- **6-month database retention:** Every saved night stores an `expiresAtMs` timestamp set **180 days (6 months)** ahead. Expired nights are automatically hidden from viewers and purged from Firestore by admins on load/save *(works on the 100% free Firebase Spark plan — no billing card required, unlike Firestore TTL which requires Blaze)*.
- **Email / Resend Results:** Prompts for email ID(s) (with saved player email chips + one-tap *Select All*), supports sending and resending results anytime, and logs who received each send.

---

## Using the mobile ledger

1. Open **Players**, add the people playing tonight and tap **Deal** once if everyone starts with one stack. The button uses the current player count and chip rate. For uneven stacks or late arrivals, record each stack from **Board** instead.
2. Select the lender under **From**, the borrower under **To**, and the number of chips. Only a transfer from **Board** adds new chips to the table. Tap a log row for its details or use **Undo last** for the latest individual entry.
3. Under **Cash out**, tap a count to replace it. Counts start at zero, so skip anyone who finished with no chips. The remaining total stays above the list. Payments appear when the totals match or you choose to split a difference. Crowns mark the best positive poker result after loans and adjustments, before food. Ties share the crown.
4. Open **•••** to save the night, start a new game, change the chip rate or manage access. Choose **Edit** next to a player to change their chip avatar or email. Regulars retain their chip when added again.

## Damage Report

After cash-out balances, expand **Damage Report** for one roast per player. Rankings use poker results after loans, before food. The host can choose English, Hinglish, Mixed, Bollywood or OTT & Cult and tap **Shuffle**. **Copy Damage Report** copies only the jokes and poker results. The payment summary and emails stay separate.

New nights rotate the jokes. Use **Save Night** after shuffling to keep that version in History. To browse all 600 jokes by situation, style or film, open [the roast bank](roast-bank.html) beside the app. It uses the same local catalogue and does not load any game data.

**Bollywood** and **OTT & Cult** pair 60 familiar dialogue cues with 240 original poker replies. The first line is a short cue in Romanized Hindi or English, sometimes shortened or paraphrased. The second is the poker joke. Both selections include *Gangs of Wasseypur*. Look under **OTT & Cult** for *Mirzapur* and *Panchayat*. In the Sholay recovery joke the numbers come from the actual roster and the number of distinct lenders. The catalogue uses example numbers. **Mixed** keeps the original English and Hinglish selection.

## Quick 10-Minute Free Setup

### 1. Create a Free Firebase Project (Database + Admin Login)
1. Go to [Firebase Console](https://console.firebase.google.com/) and click **Create project** (stay on the free **Spark plan** — no credit card).
2. **Authentication** → **Get started** → Enable **Google** sign-in.
3. **Firestore Database** → **Create database** → Start in **production mode** → Pick a region close to you (e.g. `northamerica-northeast1` / Montreal or `us-central1`).
4. Open the **Rules** tab, paste the contents of `firestore.rules`, replace `'REPLACE_WITH_ADMIN_EMAIL@gmail.com'` with your Google email (and optional backup co-host email), and click **Publish**.
5. **Project settings** (gear icon) → **Your apps** → **Web (`</>`)** → Register app and copy the `firebaseConfig` object into `config.js`.
6. Also put your admin email(s) into `config.js` → `adminEmails`.

### 2. Enable Real Email Sending (Choose One — All Free)

#### Option A: Google Apps Script (Recommended — Free Gmail, 100 emails/day, no domain needed)
1. Open [script.google.com](https://script.google.com/) → **New project**.
2. Paste `email-mailer.gs` into `Code.gs` and save.
3. **Project Settings** → **Script Properties** → Add:
   - Property: `PASSCODE`
   - Value: any secret password only you (and co-hosts) know
4. **Deploy** → **New deployment** → Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the Web App URL into `config.js`:
   ```js
   emailProvider: 'apps-script',
   appsScriptUrl: 'https://script.google.com/macros/s/.../exec',
   ```
   *(The passcode is NOT stored in `config.js` — the app asks the admin once and remembers it locally in their browser only.)*

#### Option B: EmailJS (Free 200 emails/month)
1. Create a free account at [emailjs.com](https://www.emailjs.com/) and connect Gmail/Outlook.
2. Create an email template with variables: `{{to_email}}`, `{{subject}}`, `{{message}}`, `{{html_message}}`.
3. Put `serviceId`, `templateId`, `publicKey` in `config.js` and set `emailProvider: 'emailjs'`.

#### Option C: Instant Draft (`mailto:`, default)
Works right away with zero setup—asks for email ID(s) and opens your default mail app pre-filled with the formatted results.

### 3. Host Online for Free (Not Searchable)
Upload this folder (no build step required!) to any free static host:
- **Cloudflare Pages** (recommended — honors `_headers` for `X-Robots-Tag: noindex`)
- **Netlify Drop** (drag & drop this folder; honors `_headers` and `robots.txt`)
- **Vercel** (honors `vercel.json` and `robots.txt`)
- **GitHub Pages** (honors `<meta name="robots" content="noindex">` and `robots.txt`; also add your hosting domain to Firebase → Authentication → Settings → **Authorized domains**!)

### 4. Share Your Private Group Link
Create a long random room code (e.g. `maple-poker-9k4m7p2x8r`) and share ONLY in your group chat:
```
https://your-site-url/?room=maple-poker-9k4m7p2x8r
```
- Everyone opening the link sees live scores (read-only).
- Only the admin clicks **Sign in as Admin** to edit, save, and email results.
- Every saved night auto-expires after **6 months (180 days)**.

---

## Optional: Keeping Data Safe Without Ever Paying
- Click **Export Backup** on the **History** tab anytime if you want a permanent personal archive past 6 months.
- Note on Google Apps Script privacy: `email-mailer.gs` sends with `to:` by default so everyone sees the thread. If you'd prefer hiding players' email addresses from one another, swap `to: recipients.join(',')` to `bcc: recipients.join(',')`.
