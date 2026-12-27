// apps-script/Code.gs: enquiry workflow. Runs inside the petrographics Google account.
const OWNER = 'petrographics.adm@gmail.com', WA = 'https://wa.me/27813877744';
const SERVICES = ['Website or app','Logo and brand','Shop front or interior','Tender and compliance','AI and automation','Something else'];

// Run once by hand: creates the lead sheet and the hourly follow-up
function setup() {
  const ss = SpreadsheetApp.create('Portfolio enquiries');
  ss.getSheets()[0].appendRow(['Received','Status','Name','Email','Service','Timeline','Details','Company','Phone','Project','Checked in']);
  PropertiesService.getScriptProperties().setProperty('SHEET', ss.getId());
  ScriptApp.newTrigger('followUp').timeBased().everyHours(1).create();
}
const sheet = () => SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET')).getSheets()[0];
const clean = (v, n) => String(v || '').slice(0, n).replace(/^[=+\-@\t\r]/, "'$&");
const reply = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents) || {}; } catch (err) { return reply({ ok: false }); }
  const email = String(d.email || '').trim().toLowerCase();
  if (d.website || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/.test(email) || !SERVICES.includes(d.service)) return reply({ ok: false });
  const cache = CacheService.getScriptCache(), count = Number(cache.get('count') || 0);
  if (count >= 30 || cache.get(email)) return reply({ ok: false });   // abuse limit
  cache.put('count', String(count + 1), 21600); cache.put(email, '1', 3600);
  sheet().appendRow([new Date(), 'New', clean(d.who, 80), clean(email, 120), d.service, clean(d.when, 40), clean(d.about, 2000), clean(d.company, 80), clean(d.phone, 30), clean(d.project, 80), '']);
  MailApp.sendEmail({ to: OWNER, replyTo: email, subject: 'New enquiry: ' + d.service,
    body: [d.who, email, d.phone, d.company, d.when, d.project, '', d.about].join('\n') });
  send(email, 'I have your enquiry', 'Thank you. Your next project is in my inbox.',
    'You asked about: <b>' + d.service + '</b>.',
    ['I read your brief.', 'I reply within one day with questions or a time to talk.', 'You get a written scope and quote before any work starts.']);
  return reply({ ok: true });
}

// One branded template for every client email. The visitor's own text is never echoed back.
function send(to, subject, title, intro, steps) {
  const html = '<div style="max-width:560px;margin:auto;font-family:Arial,sans-serif;color:#101a2e;line-height:1.6">'
    + '<div style="height:6px;background:#6e1e33"></div><h1 style="font-size:24px">' + title + '</h1><p>' + intro + '</p>'
    + '<h3>What happens next</h3><ol>' + steps.map((s) => '<li>' + s + '</li>').join('') + '</ol>'
    + '<p>If you have not heard from me within a day, check your spam folder, then reply to this email or send me a WhatsApp.</p>'
    + '<p><a href="' + WA + '" style="background:#101a2e;color:#fff;padding:12px 22px;border-radius:99px;text-decoration:none">WhatsApp Petro</a></p>'
    + '<p>Petro P. Malamule<br>+27 81 387 7744<br>' + OWNER + '</p>'
    + '<p style="font-size:12px;color:#4f586b">You received this because this address was entered on my enquiry form. Not you? Reply and I will delete it.</p></div>';
  MailApp.sendEmail({ to: to, replyTo: OWNER, name: 'Petro P. Malamule', subject: subject, htmlBody: html });
}

// Hourly: if Status is still "New" after a day, remind Petro and check in with the client once
function followUp() {
  const s = sheet(), rows = s.getDataRange().getValues();
  rows.slice(1).forEach((r, i) => {
    if (r[1] !== 'New' || r[10] || Date.now() - new Date(r[0]).getTime() < 864e5) return;
    send(r[3], 'Still on my list', 'Your enquiry is still with me.', 'I have not replied yet, and I do not want you left waiting.',
      ['Send a WhatsApp for the fastest answer.', 'Or reply to this email with a good time to talk.']);
    MailApp.sendEmail(OWNER, 'Overdue enquiry: ' + r[4], r[2] + ' ' + r[3] + ' has waited a day. Change Status in the sheet once you reply.');
    s.getRange(i + 2, 11).setValue(new Date());
  });
}
