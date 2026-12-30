// apps-script/Code.gs: enquiry workflow. Saves each lead, emails Petro the details and emails the prospect a reply that fits what they asked for.
const OWNER = 'petrographics.adm@gmail.com', WA = 'https://wa.me/27813877744';
const NAME = 'Petro P. Malamule', PHONE = '+27 81 387 7744';
const TIMES = ['Flexible', 'Within 2 weeks', 'Within a month', 'In 1 to 3 months'];

// The reply each prospect gets, by service. ask: what helps Petro quote.
const TEMPLATES = {
  'Logo and brand': { title: 'Your brand enquiry is in.', intro: 'Thank you for asking about a logo or brand work.',
    ask: ['The business name exactly as it must appear, and any slogan.', 'What the business does and who it serves.', 'Colours or examples you like, and ones you do not.', 'Where the logo will be used first.'] },
  'Printing': { title: 'Your print enquiry is in.', intro: 'Thank you for asking about printed work.',
    ask: ['What you need printed, the size and the quantity.', 'Your logo and wording, or say if I must prepare them.', 'Paper or finish, if you have a preference.', 'Where it must be delivered or collected.'] },
  'Signage and apparel': { title: 'Your signage or clothing enquiry is in.', intro: 'Thank you for asking about signage or branded clothing.',
    ask: ['Photos of the wall, window, vehicle or garment.', 'Measurements, or quantities and sizes for clothing.', 'Your logo file in the best quality you have.', 'The town where it will be fitted or delivered.'] },
  'Interiors': { title: 'Your interior enquiry is in.', intro: 'Thank you for asking about a reception or waiting room.',
    ask: ['A few photos of the room as it is now.', 'Rough measurements.', 'Who uses the space and what must stay.', 'A budget range, if you have one.'] },
  'Website or app': { title: 'Your website or app enquiry is in.', intro: 'Thank you for asking about a website or app.',
    ask: ['What visitors or users must be able to do.', 'Your current website or system, if there is one.', 'Who will use it and on which devices.', 'Whether you already have a domain name and content.'] },
  'AI and automation': { title: 'Your automation enquiry is in.', intro: 'Thank you for asking about automating repeat work.',
    ask: ['The task that repeats, step by step.', 'How often it happens and how long it takes.', 'The tools you use for it now.', 'What a person must still approve.'] },
  'Tender and compliance': { title: 'Your tender enquiry is in.', intro: 'Thank you for asking about tenders or compliance.',
    ask: ['The tender number or advert, and the closing date.', 'Which compliance documents you already hold.', 'Please do not email ID copies or bank details yet.'] },
  'Something else': { title: 'Your enquiry is in.', intro: 'Thank you for getting in touch.',
    ask: ['What you want done.', 'Who it is for.', 'What finished looks like to you.'] },
};
const NEXT = ['I read your brief.', 'I reply within one day with questions or a time to talk.', 'You get a written scope and quote before any work starts.'];

// Run once by hand: creates the lead sheet and the hourly follow-up
function setup() {
  const ss = SpreadsheetApp.create('Portfolio enquiries');
  ss.getSheets()[0].appendRow(['Received','Status','Name','Email','Service','Timeline','Details','Company','Phone','Project','Checked in']);
  PropertiesService.getScriptProperties().setProperty('SHEET', ss.getId());
  ScriptApp.newTrigger('followUp').timeBased().everyHours(1).create();
}
const sheet = () => SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET')).getSheets()[0];
const clean = (v, n) => String(v || '').slice(0, n).replace(/^[=+\-@\t\r]/, "'$&");
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reply = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents) || {}; } catch (err) { return reply({ ok: false }); }
  const email = String(d.email || '').trim().toLowerCase();
  if (d.website || email.length > 120 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/.test(email) || !Object.keys(TEMPLATES).includes(d.service)) return reply({ ok: false });
  const cache = CacheService.getScriptCache(), count = Number(cache.get('count') || 0);
  if (count >= 30 || cache.get(email)) return reply({ ok: false, reason: 'wait' });   // abuse limit
  cache.put('count', String(count + 1), 21600); cache.put(email, '1', 600);
  const lead = { who: String(d.who || '').slice(0, 80), email: email, service: d.service, when: TIMES.includes(d.when) ? d.when : 'Flexible',
    about: String(d.about || '').slice(0, 2000), company: String(d.company || '').slice(0, 80), phone: String(d.phone || '').slice(0, 30), project: String(d.project || '').slice(0, 80) };
  sheet().appendRow([new Date(), 'New', clean(lead.who, 80), clean(email, 120), lead.service, lead.when, clean(lead.about, 2000), clean(lead.company, 80), clean(lead.phone, 30), clean(lead.project, 80), '']);
  // The lead is saved. A mail problem must not tell the visitor it was lost.
  let mailed = true;
  try { notifyOwner(lead); } catch (err) { console.error(err); }
  try { confirmClient(lead); } catch (err) { console.error(err); mailed = false; }
  return reply({ ok: true, mailed: mailed });
}

const frame = (inner) => '<div style="max-width:560px;margin:auto;font-family:Arial,sans-serif;color:#101a2e;line-height:1.6">'
  + '<div style="height:6px;background:#6e1e33"></div>' + inner + '</div>';
const button = (href, label) => '<a href="' + esc(href) + '" style="display:inline-block;background:#101a2e;color:#fff;padding:12px 22px;border-radius:12px;text-decoration:none;margin:0 8px 8px 0">' + label + '</a>';
const list = (items) => '<ul>' + items.map((s) => '<li>' + s + '</li>').join('') + '</ul>';

// To Petro: everything the visitor sent, with one tap replies
function notifyOwner(l) {
  const rows = [['Service', l.service], ['Timeline', l.when], ['Name', l.who], ['Email', l.email], ['Phone', l.phone], ['Company', l.company], ['Asked about', l.project]].filter((r) => r[1]);
  const digits = l.phone.replace(/\D/g, '').replace(/^0/, '27');
  MailApp.sendEmail({ to: OWNER, replyTo: l.email, name: 'Portfolio enquiry', subject: l.service + ' enquiry: ' + l.who.replace(/\s+/g, ' '),
    body: rows.map((r) => r[0] + ': ' + r[1]).join('\n') + '\n\n' + l.about,
    htmlBody: frame('<h2>' + esc(l.service) + ' enquiry</h2><table cellpadding="4">' + rows.map((r) => '<tr><td style="color:#4f586b">' + r[0] + '</td><td>' + esc(r[1]) + '</td></tr>').join('')
      + '</table><p style="white-space:pre-wrap;border-left:3px solid #6e1e33;padding-left:12px">' + esc(l.about) + '</p>'
      + button('mailto:' + l.email + '?subject=' + encodeURIComponent('Your ' + l.service + ' enquiry'), 'Reply by email')
      + (digits.length > 9 ? button('https://wa.me/' + digits, 'WhatsApp them') : '')) });
}

// To the prospect. Only fixed text and our own list values: nothing they typed is echoed back.
function send(to, subject, title, intro, sections) {
  const html = frame('<h1 style="font-size:24px">' + title + '</h1><p>' + intro + '</p>'
    + sections.map((s) => '<h3>' + s[0] + '</h3>' + list(s[1])).join('')
    + '<p>' + button(WA, 'WhatsApp Petro') + '</p>'
    + '<p>' + NAME + '<br>' + PHONE + '<br>' + OWNER + '</p>'
    + '<p style="font-size:12px;color:#4f586b">You received this because this address was entered on my enquiry form. Not you? Reply and I will delete it.</p>');
  const text = title + '\n\n' + intro.replace(/<[^>]+>/g, '') + '\n\n' + sections.map((s) => s[0] + ':\n- ' + s[1].join('\n- ')).join('\n\n') + '\n\nWhatsApp: ' + WA + '\n' + NAME;
  MailApp.sendEmail({ to: to, replyTo: OWNER, name: NAME, subject: subject, body: text, htmlBody: html });
}
function confirmClient(l) {
  const t = TEMPLATES[l.service];
  send(l.email, t.title.replace(/\.$/, ''), t.title, t.intro + ' You asked about <b>' + l.service + '</b>, timeline: <b>' + l.when + '</b>.',
    [['To quote accurately, reply to this email with', t.ask], ['What happens next', NEXT]]);
}

// Hourly: if Status is still "New" after a day, remind Petro and check in with the client once
function followUp() {
  const s = sheet(), rows = s.getDataRange().getValues();
  rows.slice(1).forEach((r, i) => {
    if (r[1] !== 'New' || r[10] || Date.now() - new Date(r[0]).getTime() < 864e5) return;
    send(r[3], 'Still on my list', 'Your enquiry is still with me.', 'I have not replied yet, and I do not want you left waiting.',
      [['What you can do', ['Send a WhatsApp for the fastest answer.', 'Or reply to this email with a good time to talk.']]]);
    MailApp.sendEmail(OWNER, 'Overdue enquiry: ' + r[4], r[2] + ' ' + r[3] + ' has waited a day. Change Status in the sheet once you reply.');
    s.getRange(i + 2, 11).setValue(new Date());
  });
}
