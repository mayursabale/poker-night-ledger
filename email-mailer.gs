/**
 * Poker Night Ledger — Free Gmail Mailer (Google Apps Script)
 *
 * Why this is great:
 * - 100% free forever (uses your normal Gmail quota: 100 emails/day)
 * - No credit card, no domain verification, sends to ANY email address
 * - Works straight from GitHub Pages / Netlify / Cloudflare Pages / Vercel
 *
 * Setup (3 minutes):
 * 1. Go to https://script.google.com -> New project
 * 2. Paste this entire file into Code.gs and save
 * 3. Click Project Settings (gear icon) -> Script Properties -> Add script property:
 *      Property: PASSCODE
 *      Value:    a-secret-passcode-only-admin-knows
 * 4. Click Deploy -> New deployment -> Select type: Web app
 *      Execute as: Me
 *      Who has access: Anyone
 * 5. Copy the Web app URL and paste it into config.js -> appsScriptUrl
 *    (Set emailProvider: 'apps-script' in config.js)
 */

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    // Optional shared passcode stored in Script Properties (not in public HTML)
    var requiredPasscode = PropertiesService.getScriptProperties().getProperty('PASSCODE');
    if (requiredPasscode && String(data.passcode || '') !== requiredPasscode) {
      return jsonResponse({ ok: false, error: 'Invalid mailer passcode.' });
    }

    var recipientsRaw = Array.isArray(data.to) ? data.to : String(data.to || '').split(/[,\s;]+/);
    var recipients = recipientsRaw
      .map(function (r) { return String(r || '').trim(); })
      .filter(function (r) { return r.length > 0 && isValidEmail(r); });

    // Deduplicate
    var unique = {};
    recipients = recipients.filter(function (r) {
      var k = r.toLowerCase();
      if (unique[k]) return false;
      unique[k] = true;
      return true;
    });

    if (recipients.length === 0) {
      return jsonResponse({ ok: false, error: 'Please provide at least one valid email address.' });
    }
    if (recipients.length > 30) {
      return jsonResponse({ ok: false, error: 'Too many recipients (max 30 per send).' });
    }

    var subject = String(data.subject || 'Poker Night Results').slice(0, 140);
    var textBody = String(data.textBody || '').slice(0, 40000);
    var htmlBody = String(data.htmlBody || '').slice(0, 60000);

    // Use BCC when sending to multiple players? To keeps everyone able to reply-all if desired.
    // Change to { bcc: recipients.join(',') } if you prefer hiding addresses from other recipients.
    MailApp.sendEmail({
      to: recipients.join(','),
      subject: subject,
      body: textBody,
      htmlBody: htmlBody || undefined,
      name: String(data.senderName || 'Poker Night Ledger').slice(0, 60),
    });

    return jsonResponse({
      ok: true,
      sentTo: recipients,
      remainingQuota: MailApp.getRemainingDailyQuota(),
      sentAt: new Date().toISOString(),
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: 'Poker Night Ledger Mailer' });
}
