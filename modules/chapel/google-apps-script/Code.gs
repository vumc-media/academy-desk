const CHAPEL_RECIPIENTS = [
  'worship@versaillesumc.org',
  'theacademyvumc@gmail.com'
];

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, app: 'Chapel Planner Email Service' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.action !== 'emailPlan' || !data.plan) {
      throw new Error('Invalid request.');
    }

    sendChapelPlan_(data);
    return json_({ ok: true });
  } catch (error) {
    console.error(error);
    return json_({ ok: false, error: String(error.message || error) });
  }
}

function sendChapelPlan_(data) {
  const plan = data.plan || {};
  const sender = clean_(data.sender) || 'Chapel Planner Team Member';
  const personalMessage = clean_(data.message);
  const subject = `Chapel Plan: ${clean_(plan.theme) || 'Thursday Chapel'} — ${clean_(plan.formattedDate)}`;

  MailApp.sendEmail({
    to: CHAPEL_RECIPIENTS.join(','),
    subject,
    htmlBody: buildHtml_(plan, sender, personalMessage),
    body: buildText_(plan, sender, personalMessage),
    name: 'Chapel Planner'
  });
}

function buildHtml_(plan, sender, personalMessage) {
  const media = Array.isArray(plan.media) ? plan.media : [];
  const resources = Array.isArray(plan.resources) ? plan.resources : [];
  const comments = Array.isArray(plan.comments) ? plan.comments : [];

  const mediaHtml = media.length
    ? media.map(item => cardLink_(item.type || 'Media', item.title, item.url)).join('')
    : empty_('No songs or videos have been added.');

  const resourceHtml = resources.length
    ? resources.map(item => cardLink_(item.type || 'Resource', item.title, item.url, item.notes, item.folder)).join('')
    : empty_('No lesson resources have been added.');

  const commentsHtml = comments.length
    ? comments.map(item => `<div style="padding:10px 0;border-bottom:1px solid #e5e7eb"><strong>${h_(item.name)}</strong><div>${nl_(item.text)}</div><small style="color:#64748b">${h_(item.when)}</small></div>`).join('')
    : empty_('No team comments have been posted.');

  return `<!doctype html><html><body style="margin:0;background:#f1f5f9;font-family:Arial,sans-serif;color:#172033">
  <div style="max-width:760px;margin:0 auto;padding:24px">
    <div style="background:#203a5f;color:#fff;padding:24px;border-radius:16px 16px 0 0">
      <div style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.8">Thursday Chapel • ${h_(plan.chapelTime)}</div>
      <h1 style="margin:8px 0 4px;font-size:30px">${h_(plan.theme)}</h1>
      <div>${h_(plan.formattedDate)} • Status: ${h_(plan.status)}</div>
    </div>
    <div style="background:#fff;padding:24px;border-radius:0 0 16px 16px;box-shadow:0 8px 24px rgba(15,23,42,.08)">
      ${personalMessage ? `<div style="background:#f5f3ff;border-left:5px solid #7c3aed;padding:14px 16px;border-radius:8px;margin-bottom:22px"><strong>Message from ${h_(sender)}</strong><div style="margin-top:6px">${nl_(personalMessage)}</div></div>` : `<p style="color:#64748b">Sent by ${h_(sender)}.</p>`}
      ${section_('Bible Story', `${h_(plan.story)}${plan.scripture ? `<br><span style="color:#64748b">${h_(plan.scripture)}</span>` : ''}`)}
      ${section_('Big Idea', nl_(plan.bigIdea))}
      ${section_('Memory Verse', nl_(plan.memory))}
      ${section_('Game or Activity', nl_(plan.game))}
      ${section_('Supplies Needed', nl_(plan.supplies))}
      <h2 style="font-size:20px;margin:26px 0 10px">Songs & Bible Videos</h2>${mediaHtml}
      <h2 style="font-size:20px;margin:26px 0 10px">Lesson Resources</h2>${resourceHtml}
      ${section_('Leader Notes', nl_(plan.notes))}
      <h2 style="font-size:20px;margin:26px 0 10px">Team Comments</h2>${commentsHtml}
    </div>
  </div></body></html>`;
}

function buildText_(plan, sender, personalMessage) {
  const media = (plan.media || []).map(x => `- ${x.type}: ${x.title}${x.url ? `\n  ${x.url}` : ''}`).join('\n') || 'None added';
  const resources = (plan.resources || []).map(x => `- ${x.type}: ${x.title}${x.url ? `\n  ${x.url}` : ''}`).join('\n') || 'None added';
  return `CHAPEL PLAN\n${plan.formattedDate} at ${plan.chapelTime}\nStatus: ${plan.status}\n\nTheme: ${plan.theme}\nBible Story: ${plan.story}\nScripture: ${plan.scripture}\nBig Idea: ${plan.bigIdea}\nMemory Verse: ${plan.memory}\n\nGame/Activity:\n${plan.game}\n\nSupplies:\n${plan.supplies}\n\nSongs & Videos:\n${media}\n\nLesson Resources:\n${resources}\n\nLeader Notes:\n${plan.notes}\n\n${personalMessage ? `Message from ${sender}:\n${personalMessage}` : `Sent by ${sender}.`}`;
}

function section_(title, body) {
  if (!body) return '';
  return `<h2 style="font-size:20px;margin:24px 0 8px">${h_(title)}</h2><div style="line-height:1.6">${body}</div>`;
}
function cardLink_(type, title, url, notes, folder) {
  const safeUrl = /^https?:\/\//i.test(String(url || '')) ? String(url) : '';
  return `<div style="border:1px solid #dbe3ee;border-radius:10px;padding:12px 14px;margin:8px 0">
    ${folder ? `<div style="font-size:12px;color:#7c3aed;font-weight:bold;text-transform:uppercase">${h_(folder)}</div>` : ''}
    <strong>${h_(type)}: ${h_(title || 'Untitled')}</strong>
    ${notes ? `<div style="margin-top:5px;color:#475569">${nl_(notes)}</div>` : ''}
    ${safeUrl ? `<div style="margin-top:8px"><a href="${h_(safeUrl)}" style="color:#2563eb;font-weight:bold">Open link</a></div>` : ''}
  </div>`;
}
function empty_(message) { return `<div style="color:#64748b;font-style:italic">${h_(message)}</div>`; }
function clean_(value) { return String(value || '').trim(); }
function h_(value) { return clean_(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function nl_(value) { return h_(value).replace(/\n/g, '<br>'); }
function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
