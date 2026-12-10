/**
 * RMCL contact form → Brevo email, run by nginx itself (njs module): no Node.js, no extra process, no idle RAM.
 * nginx-rmcl.conf sends POST /api/contact here. The Brevo key and addresses come from contact-keys.conf
 * (nginx variables), so they never reach the browser. Installed on the server as /etc/nginx/njs/rmcl-contact.js.
 * Written for njs 0.8 (Ubuntu 24.04): plain ES5-style syntax plus async/await.
 *
 * Safety: anything that goes wrong here only affects /api/contact, never the rest of the site; every path
 * answers with JSON. Only same-site JSON posts are accepted; line breaks and control characters are stripped
 * from single-line fields (no email header injection); everything shown in the email is HTML-escaped.
 */

var SITE = 'https://rm-consultants.asia'
var LIMITS = { fullName: 200, organization: 300, email: 254, phone: 50, subject: 300, message: 10000 }
var REQUIRED = { fullName: 'Full name is required', organization: 'Organization is required', subject: 'Subject is required', message: 'Message is required' }
// A plain address: no spaces, quotes, angle brackets or commas, a dotted domain
var EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/
var FAILED = 'Could not send your message. Please try again or email info@rm-consultants.asia directly.'
var NOT_SET_UP = 'The contact form is not set up yet. Please email info@rm-consultants.asia directly.'

/** Single-line text: control characters (line breaks, tabs, NUL...) become spaces, runs of spaces collapse. */
function oneLine(s) {
  return s.replace(/[\u0000-\u001F\u007F\u2028\u2029]+/g, ' ').replace(/\s{2,}/g, ' ').trim()
}

/** The message keeps its line breaks; other control characters go. */
function multiLine(s) {
  return s.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim()
}

function validate(data) {
  var f = {}
  var keys = Object.keys(LIMITS)
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i]
    var raw = data[k]
    if (raw !== undefined && raw !== null && typeof raw !== 'string') return { error: 'Invalid request.' }
    var v = typeof raw === 'string' ? (k === 'message' ? multiLine(raw) : oneLine(raw)) : ''
    if (v.length > LIMITS[k]) return { error: 'Please shorten the ' + k + ' field.' }
    f[k] = v
  }
  var req = Object.keys(REQUIRED)
  for (var j = 0; j < req.length; j++) if (!f[req[j]]) return { error: REQUIRED[req[j]] }
  if (!EMAIL.test(f.email)) return { error: 'Invalid email' }
  return { fields: f }
}

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

function emailText(f) {
  return [
    'New inquiry from the RMCL website contact form',
    '',
    'Full Name: ' + f.fullName,
    'Organization: ' + f.organization,
    'Email: ' + f.email,
    'Phone: ' + (f.phone || '(not provided)'),
    'Subject: ' + f.subject,
    '',
    'Message:',
    f.message,
  ].join('\n')
}

function emailHtml(f) {
  function row(label, value) {
    return '<tr><td style="padding:8px 16px 8px 0;vertical-align:top;color:#64748b;">' + label + '</td><td style="padding:8px 0;">' + value + '</td></tr>'
  }
  return (
    '<p style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.5;color:#0f172a;"><strong>New inquiry</strong> from the RMCL website contact form.</p>' +
    '<table style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px;margin-top:16px;">' +
    row('Full Name', '<strong>' + esc(f.fullName) + '</strong>') +
    row('Organization', esc(f.organization)) +
    row('Email', '<a href="mailto:' + esc(f.email) + '">' + esc(f.email) + '</a>') +
    row('Phone', esc(f.phone || '(not provided)')) +
    row('Subject', esc(f.subject)) +
    '</table>' +
    '<p style="font-family:system-ui,sans-serif;font-size:14px;margin-top:20px;color:#64748b;">Message</p>' +
    '<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6;color:#0f172a;white-space:pre-wrap;border-left:3px solid #38BDF8;padding-left:12px;">' +
    esc(f.message) +
    '</div>'
  )
}

/** The Brevo request for a valid form, or null when the keys file is missing, unfilled or invalid. */
function brevoRequest(f, cfg) {
  var key = typeof cfg.key === 'string' ? cfg.key : ''
  if (!/^xkeysib-[A-Za-z0-9-]{20,}$/.test(key) || key.indexOf('PASTE') !== -1) return null
  if (!EMAIL.test(cfg.sender || '') || !EMAIL.test(cfg.receiver || '')) return null
  return {
    url: 'https://api.brevo.com/v3/smtp/email',
    options: {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'api-key': key },
      body: JSON.stringify({
        sender: { name: 'RMCL Website', email: cfg.sender },
        to: [{ email: cfg.receiver }],
        replyTo: { email: f.email, name: f.fullName },
        subject: 'New RMCL Website Inquiry – ' + f.subject,
        textContent: emailText(f),
        htmlContent: emailHtml(f),
      }),
    },
  }
}

function reply(r, code, obj) {
  r.headersOut['Content-Type'] = 'application/json'
  r.headersOut['Cache-Control'] = 'no-store'
  r.headersOut['X-Content-Type-Options'] = 'nosniff'
  r.return(code, JSON.stringify(obj))
}

/** Requests from another website's page are refused (a browser always sends Origin on a cross-site POST). */
function sameSite(r) {
  var origin = r.headersIn.Origin
  return !origin || origin === SITE
}

async function handle(r) {
  if (r.method !== 'POST') return reply(r, 405, { error: 'Method not allowed.' })
  if (!sameSite(r)) return reply(r, 403, { error: 'Not allowed.' })
  if (String(r.headersIn['Content-Type'] || '').toLowerCase().indexOf('application/json') !== 0) return reply(r, 415, { error: 'Invalid request.' })

  var data
  try {
    data = JSON.parse(r.requestText || '')
  } catch (e) {
    return reply(r, 400, { error: 'Invalid request.' })
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(r, 400, { error: 'Invalid request.' })

  // Honeypot: bots fill the hidden field; pretend it worked
  if (typeof data._gotcha === 'string' && data._gotcha.trim()) return reply(r, 200, { ok: true })

  var checked = validate(data)
  if (checked.error) return reply(r, 400, { error: checked.error })

  var req = brevoRequest(checked.fields, {
    key: r.variables.rmcl_brevo_api_key,
    sender: r.variables.rmcl_sender_email,
    receiver: r.variables.rmcl_receiver_email,
  })
  if (!req) return reply(r, 503, { error: NOT_SET_UP })

  var res = await ngx.fetch(req.url, req.options)
  if (!res.ok) {
    var detail = String(await res.text()).slice(0, 300)
    ngx.log(ngx.ERR, 'rmcl contact: Brevo replied ' + res.status + ' ' + detail)
    return reply(r, 502, { error: FAILED })
  }
  return reply(r, 200, { ok: true })
}

/** Entry point (js_content). Any unexpected error still answers with JSON, and never touches other pages. */
async function send(r) {
  try {
    await handle(r)
  } catch (e) {
    ngx.log(ngx.ERR, 'rmcl contact: ' + e)
    try {
      reply(r, 502, { error: FAILED })
    } catch (ignored) {
      // the response was already sent
    }
  }
}

export default { send, validate, brevoRequest }
