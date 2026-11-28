// 22.11.26: הכנסת טיוטה לתור מבחוץ (לקלוד קוד) — יוצר טיוטה וקובץ בתיבת הכניסה; העוזרת מכניסה אותו לתור בבטחה בסבב הבא
// שימוש: node tools/queue-add.js '<json: {name, phone, chat_jid?, alias?, text, alt?, alt2?, clientText?, title?, front?, notBefore?}>'
// 28.11.26: notBefore: "YYYY-MM-DD HH:MM" (שעון ישראל) = טיוטה מתוזמנת. מוצגת לאביאל רק מהזמן הזה, לא פגה לפני, ולא נמחקת לבד גם אם דיבר עם המתאמן
const path = require('path'), fs = require('fs'), d = require('../drafts')
const a = JSON.parse(process.argv[2] || '{}'); if (!a.name || !a.text || !(a.phone || a.chat_jid)) { console.error('חסר name/text/phone'); process.exit(1) }
const pn = String(a.phone || '').replace(/\D/g, '').replace(/^0/, '972')
// "YYYY-MM-DD HH:MM" בשעון ישראל → אלפיות שנייה (מחשב את ההפרש מ-UTC לאותו רגע, כולל שעון קיץ)
const ilMs = (str) => { const m = String(str).match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})$/); if (!m) return 0
  const utc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]); const il = new Date(new Date(utc).toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' })), u = new Date(new Date(utc).toLocaleString('en-US', { timeZone: 'UTC' }))
  return utc - (il - u) }
const nb = a.notBefore ? (typeof a.notBefore === 'number' ? a.notBefore : ilMs(a.notBefore)) : 0
if (a.notBefore && !nb) { console.error('notBefore לא תקין — הפורמט: "YYYY-MM-DD HH:MM"'); process.exit(1) }
const id = d.add({ chat_jid: a.chat_jid || pn + '@s.whatsapp.net', phone: pn, name: a.name, alias: a.alias || a.name.split(' ')[0], text: a.text, alt: a.alt || '', alt2: a.alt2 || '', clientText: a.clientText || '', keepUntil: nb ? nb + 36 * 3600e3 : 0 })
const k = a.alias || a.name.split(' ')[0], said = a.clientText ? a.clientText.split('\n').map((l) => '> ' + l).join('\n') + '\n\n' : ''
const body = a.alt ? `*1.*\n${a.text}\n\n*2.*\n${a.alt}` + (a.alt2 ? `\n\n*3.*\n${a.alt2}` : '') : a.text
const text = `*${a.name}${a.title ? ': ' + a.title : ''}* (#${id})\n${said}${body}\n\n${d.approvalHint(id, k, !!a.alt, !!a.alt2)}`
fs.mkdirSync(path.join(__dirname, '..', 'queue-inbox'), { recursive: true })
fs.writeFileSync(path.join(__dirname, '..', 'queue-inbox', `${Date.now()}-${id}.json`), JSON.stringify(nb ? { id, text, front: false, notBefore: nb, keep: true } : { id, text, front: a.front !== false }))
console.log('נוסף לתיבת הכניסה, טיוטה #' + id + (nb ? ' · תוצג מ-' + new Date(nb).toLocaleString('he-IL', { timeZone: 'Asia/Jerusalem' }) : ''))
