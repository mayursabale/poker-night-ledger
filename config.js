// Poker Night Ledger — Configuration
// Leave firebase.apiKey empty to run in local demo/offline mode.
// Once configured, push to GitHub Pages / Netlify / Cloudflare Pages / Vercel.

window.POKER_CONFIG = {
  // App title shown in header & emails
  appName: 'Poker Night Ledger',

  // Data retention in days (6 months = 180 days)
  // Expired nights are hidden automatically and purged from Firestore by admins.
  retentionDays: 180,

  // Private room URL access:
  // When true, visitors must open a link with ?room=<secret-code> (or enter the code).
  // Keep your room code long and random (e.g. "maple-aces-8k3p9x2m") and only share it in your group chat.
  requireRoomCode: true,
  defaultRoomHint: 'Enter the private room code shared by your host.',

  // Emails allowed to edit scores, save nights, delete nights, and send/resend emails.
  // Must match the emails you list in firestore.rules!
  adminEmails: [
    // 'yourname@gmail.com',
  ],

  // Firebase Web Config (Free Spark Plan — no credit card required)
  // Get this from: Firebase Console -> Project Settings -> Your Apps -> Web App
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
  },

  // Email sending provider for "Send / Resend Results":
  //   'apps-script' — Recommended! Free Gmail mailer (email-mailer.gs, 100 emails/day, no domain needed)
  //   'emailjs'     — Free EmailJS plan (200 emails/month, browser SDK via REST API)
  //   'mailto'      — Opens user's email app pre-filled (works immediately with zero setup)
  emailProvider: 'mailto',

  // If emailProvider === 'apps-script': paste your deployed Google Apps Script Web App URL
  appsScriptUrl: '',
  // Optional: If true, asks the admin for the mailer passcode (stored only in that browser, never committed here)
  appsScriptRequiresPasscode: true,

  // If emailProvider === 'emailjs': paste your EmailJS IDs
  emailjs: {
    serviceId: '',
    templateId: '',
    publicKey: '',
  },
};
