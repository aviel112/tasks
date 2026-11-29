// 29.11.26 (אביאל בחר: "הודעת בוקר אחת"): כל מה שמגיע בבוקר כמידע — הודעה אחת לכל קבוצה, 08:30 א'–ו'.
// מתאמנים → קבוצת המתאמנים, לידים/תוכן → עסק, הלוז והתזכורות → אישי. טיוטות לאישור נשארות בתור (לא כאן).
// סעיף ריק לא מופיע. סעיף שיש בו שאלה (תשובה במספר/אות/ציטוט) תמיד בסוף ההודעה.
// כל קבוצה נרשמת ב-job-runs.json לפני השליחה (morning-coach / morning-biz / morning-personal) — אחרי אתחול לא נשלח פעמיים.
// לכבות ולחזור להודעות הנפרדות: קובץ morning-off.flag בתיקייה (בלי לגעת בקוד או ב-config.json).
// גם "פתוח להיום" לסיכום הערב: מי מהמתאמנים כתב היום לעסקי ועוד לא קיבל תשובה, וכמה טיוטות מחכות.
const fs = require('fs')
const path = require('path')

const OFF_FLAG = path.join(__dirname, 'morning-off.flag')
const DAYS = [0, 1, 2, 3, 4, 5] // ראשון–שישי. בשבת הכל נשאר כמו קודם
const AT = 8 * 60 + 30, UNTIL = 12 * 60 // 08:30; השלמה אחרי אתחול/שינה עד 12:00
const CRON = '30 8 * * 0-5'
const GROUPS = ['personal', 'biz', 'coach'] // המתאמנים אחרונים: שם ההודעה יכולה לחכות (hold.js) עד שאביאל מטפל בטיוטה שמוצגת
const enabled = () => !fs.existsSync(OFF_FLAG)
// האם היום ההודעות הנפרדות של הבוקר מאוחדות (ולכן ה-cron הישן שלהן לא שולח)
const merged = (dow) => enabled() && DAYS.includes(dow)

const clean = (t) => String(t == null ? '' : t).replace(/^[​‎‏\s]+/, '').replace(/^[•\-–—]\s*/, '').replace(/\s+$/, '')

// sections: [{ title, lines: [], question?: true }] — ריקים נופלים, שאלות בסוף. head = שורות פתיחה (בלי כותרת סעיף)
function compose({ head = [], sections = [] } = {}) {
  const S = (sections || []).filter(Boolean).map((s) => ({ ...s, lines: (s.lines || []).map(clean).filter(Boolean) })).filter((s) => s.lines.length)
  const ordered = S.filter((s) => !s.question).concat(S.filter((s) => s.question))
  const h = (head || []).map(clean).filter(Boolean)
  const blocks = ordered.map((s) => [s.title ? `*${String(s.title).replace(/\*/g, '')}*` : '', ...s.lines].filter(Boolean).join('\n'))
  if (!blocks.length && !h.length) return ''
  return [h.join('\n'), ...blocks].filter(Boolean).join('\n\n')
}

// deps: groups { personal|coach|biz: async () => ({ head, sections } | { text } | null) }, send(cat, text) → Promise,
//       ranToday(key), markRan(key), unmark(key), log
// כל סעיף יכול להחזיר before() (רגע לפני השליחה — למשל לפתוח מצב תשובה) / after() (אחרי שיצא — לסמן מצב) / undo() (השליחה נכשלה)
let BUSY = false
async function run(deps) {
  if (BUSY) return { busy: true }
  BUSY = true
  const out = {}, log = deps.log || (() => {})
  try {
    for (const cat of GROUPS) {
      const key = 'morning-' + cat
      if (!deps.groups[cat]) continue
      if (deps.ranToday(key)) { out[cat] = 'done'; continue }
      let built
      try { built = await deps.groups[cat]() } catch (e) { log('[morning] build', cat, e.message); out[cat] = 'error'; continue }
      const text = built ? (built.text != null ? clean(built.text) : compose(built)) : ''
      if (!text) { deps.markRan(key); out[cat] = 'empty'; continue }
      const parts = ((built && built.sections) || []).filter(Boolean).concat(built && (built.before || built.after) ? [built] : [])
      deps.markRan(key) // לפני השליחה: אתחול באמצע לא ישלח שוב
      try {
        for (const p of parts) if (p.before) await p.before()
        await deps.send(cat, text)
      } catch (e) {
        log('[morning] send', cat, e.message); deps.unmark(key); out[cat] = 'error'
        for (const p of parts) if (p.undo) { try { await p.undo() } catch (e2) {} }
        continue
      }
      for (const p of parts) if (p.after) { try { await p.after() } catch (e) { log('[morning] after', cat, e.message) } }
      out[cat] = 'sent'
    }
    if (GROUPS.every((c) => !deps.groups[c] || ['done', 'empty', 'sent'].includes(out[c]))) deps.markRan('morning')
    return out
  } finally { BUSY = false }
}

// ── "פתוח להיום" לערב ──
const ilDay = (t) => new Date(t).toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' })
const ts = (x) => Date.parse(String(x || '').replace(' ', 'T'))
const p9 = (x) => String(x || '').replace(/\D/g, '').slice(-9)
function waited(ms) {
  const m = Math.max(0, Math.round(ms / 60000))
  if (m < 60) return m <= 1 ? 'דקה' : m + ' דקות'
  const h = Math.round(m / 60)
  return h === 1 ? 'שעה' : h === 2 ? 'שעתיים' : h + ' שעות'
}
function words(t, n = 6) {
  const w = String(t || '').replace(/\s+/g, ' ').replace(/["״]/g, '').trim().split(' ').filter(Boolean)
  return w.slice(0, n).join(' ') + (w.length > n ? '...' : '')
}
// waiting: biz.waitingForReply (ההודעה האחרונה בצ'אט מהמתאמן); sent: sent-log.json (מה שאביאל אישר ויצא דרך הגשר — לא is_from_me ב-messages.db)
// clients/tags: הלוח. בלי משפחה/בדיקה, רק פעילים
function openToday({ waiting = [], sent = [], clients = [], tags = {}, pending = 0, now = Date.now(), max = 6 } = {}) {
  const today = ilDay(now)
  const act = clients.filter((c) => c && c.name && c.status === 'פעיל' && !((tags || {})[c.name] || []).some((t) => t === 'משפחה' || t === 'בדיקה'))
  const seen = new Set(), rows = []
  for (const r of waiting) {
    const at = ts(r.timestamp); if (!at || ilDay(at) !== today) continue
    const mine = sent.filter((x) => (r.chat_jid && x.chat_jid === r.chat_jid) || (p9(r.phone) && p9(x.jid) === p9(r.phone)))
    const c = act.find((x) => p9(r.phone) && p9(x.phone) === p9(r.phone)) || act.find((x) => mine.some((m) => m.name === x.name))
    if (!c || seen.has(c.name)) continue
    if (mine.some((m) => ts(m.at) > at)) continue // ענה דרך הגשר אחרי ההודעה
    seen.add(c.name); rows.push({ name: c.name, at, text: r.content })
  }
  rows.sort((a, b) => a.at - b.at)
  const lines = rows.slice(0, max).map((x) => `${String(x.name).split(' ')[0]}, ${waited(now - x.at)}: "${words(x.text)}"`)
  if (rows.length > max) lines.push(`ועוד ${rows.length - max}.`)
  if (pending > 0) lines.push(pending === 1 ? 'טיוטה אחת מחכה לאישור בתור.' : `${pending} טיוטות מחכות לאישור בתור.`)
  if (!lines.length) return 'אף אחד מהמתאמנים לא מחכה לתשובה, הכל סגור להיום.'
  return compose({ sections: [{ title: 'פתוח להיום', lines }] })
}
// מכניס סעיף לפני שאלת הסיכום בסוף (שאלה אחת בסוף, לא באמצע) — ואם אין שאלה, לפני שורת הלילה טוב/בסוף
function insertBeforeQuestion(text, section) {
  const t = String(text || '').trim(), s = String(section || '').trim()
  if (!s) return t
  if (!t) return s
  const P = t.split(/\n{2,}/)
  let i = -1
  for (let k = P.length - 1; k >= 0; k--) if (/[?？]/.test(P[k])) { i = k; break }
  if (i < 0) return t + '\n\n' + s
  P.splice(i, 0, s)
  return P.join('\n\n')
}

module.exports = { OFF_FLAG, DAYS, AT, UNTIL, CRON, GROUPS, enabled, merged, compose, run, openToday, insertBeforeQuestion, waited, words, _reset: () => { BUSY = false } }
