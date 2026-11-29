// סוכן בוקר (30.10.26, אביאל: "סוכנים שעובדים לבד — בלי לעשות כלום ידנית"): כל בוקר עובר על מה שמחכה לאישור בדשבורד
// (הודעות מוכנות למי שלא נשקל/התאמן/שלח צ׳ק-אין, והצעות "המוח" לשינוי קלוריות) ושולח לאביאל אחת-אחת:
// "בצע" שולח/מאשר · "דלג" · "שנה: <טקסט>" מחליף את ההודעה ושולח · "עצור" מסיים להיום.
const fs = require('fs'), path = require('path')
const API = 'https://script.google.com/macros/s/AKfycbxSkxJJ1ODs067IOfDkuosXzKX-pVi2W7uTcWKAS-7YFuh8PW9mrjSS8bNC4SaiRTkP/exec', KEY = 'c7dfe880cf024fc59fcc9a8a', STATE = process.env.MORNING_AGENT_STATE || path.join(__dirname, 'morning-agent.json') /* 29.11.26: בבדיקות — קובץ זמני */
const OK = /^(בצע|תבצע|אשר)$/, SKIP = /^(דלג|הבא|הלאה)$/, STOP = /^(עצור|סטופ|מספיק|אחר כך|נמשיך מחר)$/, EDIT = /^(שנה|תשנה|במקום)\s*[:\-]\s*([\s\S]{2,})$/
let D = {}
const st = () => { try { return JSON.parse(fs.readFileSync(STATE, 'utf8')) } catch { return null } }
const save = (s) => fs.writeFileSync(STATE, JSON.stringify(s, null, 1))
const say = (t) => D.client.sendMessage(D.config.owner, D.toWhatsApp(t)).catch(() => {})
const clean = (t) => String(t || '').replace(/\s*—\s*/g, ', ').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim() /* בלי מקפים ואימוג׳י — לא נשמע כמו AI */
async function coach(fn, args) { const r = await fetch(API, { method: 'POST', body: JSON.stringify({ api: 'coach', k: KEY, fn, args: args || [] }) }); const j = await r.json(); if (!j.ok) throw new Error(j.error || 'שגיאה'); return j.r }
function phoneOf(wa) { const m = String(wa || '').match(/wa\.me\/(\d{8,15})/); return m ? m[1] : '' }
function card(s) { const x = s.items[s.i], h = `${s.i + 1}/${s.items.length} · *${x.name.split(' ')[0]}*`
  if (x.kind === 'brain') return h + ` · ${x.title || 'הצעה מהמוח'}\n${x.why || ''}${x.act === 'kcal' && x.to ? `\nקלוריות: ${x.from ? x.from + ' ← ' : ''}${x.to}` : ''}\n\nבצע / דלג`
  if (x.kind === 'msg') return h + ` · ${x.why || ''}\n\n${clean(x.text)}\n\nבצע (נשלח מהעסקי) / דלג / שנה: <נוסח אחר>`
  if (x.kind === 'guide') return h + ` · ${x.title || 'מדריך'}\n${x.why || ''}\n\nבצע (נשלח לכולם) / דלג`
  return h + ` · ${x.title || ''}\n${x.why || ''}\n\nדלג` }
/* 2.11.26 (אביאל: "שיהיה קצר"): הודעה אחת בבוקר — עד 3 מתאמנים שצריכים אותך היום, לכל אחד הודעה מוכנה. עונים א / ב / ג / הכל.
   קודם מי שנעלם מהאפליקציה (2+ ימים בלי כניסה) — לפני שהוא נשבר, ואז אדום, המוח, צהוב */
const LET = ['א', 'ב', 'ג'], PICK = /^((?:א|ב|ג)(?:[\s,]+(?:א|ב|ג))*|הכל)$/
let SEEN = {}
async function churn() { const out = []; SEEN = {}; try { const [R, L] = await Promise.all([coach('dashboardAppRollout'), coach('dashboardList')]); const ph = {}; (Array.isArray(L) ? L : (L && (L.clients || L.rows || L.list)) || []).forEach((c) => { if (c && c.name) ph[c.name] = String(c.phone || '').replace(/\D/g, '') })
    ;(R || []).forEach((x) => { if (x.seen) SEEN[x.name] = 1 }); ;(R || []).forEach((x) => { if (!x.seen || x.days == null || x.days < 2 || x.days > 21) return; let p = ph[x.name] || ''; if (!p) return; if (p[0] === '0') p = '972' + p.slice(1); else if (p.length === 9) p = '972' + p
      const f = x.name.split(' ')[0]; out.push({ kind: 'msg', name: x.name, why: 'לא נכנס/ה לאפליקציה ' + x.days + ' ימים', risk: 'churn', days: x.days, wa: 'https://wa.me/' + p, text: x.days >= 4 ? 'היי ' + f + ', מה קורה? לא ראיתי אותך באפליקציה כמה ימים. הכל בסדר? גם אם השבוע יצא פחות טוב, נחזור למסלול ביחד' : 'היי ' + f + ', מה שלומך? תעדכן/י אותי איך הולך השבוע, ותזכורת קטנה לשקילת בוקר באפליקציה' }) }) } catch (e) { console.error('[morning-agent] churn', e.message) } return out }
function line(x, i) { return LET[i] + '. *' + x.name.split(' ')[0] + '* · ' + (x.kind === 'brain' ? (x.title || 'הצעה לשינוי קלוריות') + (x.act === 'kcal' && x.to ? ' (' + (x.from ? x.from + ' ← ' : '') + x.to + ')' : '') : (x.why || '')) + (x.kind === 'msg' ? '\n"' + clean(x.text).replace(/\s*\n+\s*/g, ' ') + '"' : '') }
// 29.11.26: החישוב לבד (בלי לשלוח) — להודעת הבוקר המאוחדת. מחזיר את הרשימה והטקסט; save() פותח את מצב התשובה (א / ב / ג / הכל)
async function pick() {
  let L = []; try { L = (await coach('dashboardApprovals')) || [] } catch (e) { console.error('[morning-agent]', e.message) }
  L = L.filter((x) => x.kind === 'brain' || (x.kind === 'msg' && phoneOf(x.wa)))
  const C = await churn(), seen = {}; C.sort((a, b) => b.days - a.days); L = L.filter((x) => x.kind !== 'msg' || SEEN[x.name]) /* מי שעוד לא קיבל/פתח את האפליקציה — לא מבקשים ממנו לעדכן בה */
  for (const x of L.filter((y) => /סוף התהליך/.test(y.why || ''))) { try { const cd = await coach('dashboardClientCard', [x.name]); if (cd && cd.monthly && cd.monthly.on) x.skip = 1 } catch (e) {} } L = L.filter((x) => !x.skip) /* מתאמן חודשי — אין "סוף תהליך" */
  const rank = (x) => (x.risk === 'churn' ? 0 : x.risk === 'red' ? 1 : x.kind === 'brain' ? 2 : x.risk === 'yellow' ? 3 : 4)
  const all = C.concat(L).sort((a, b) => rank(a) - rank(b)).filter((x) => !seen[x.name] && (seen[x.name] = 1)), top = all.slice(0, 3)
  return { all, top }
}
const title = (top) => (top.length === 1 ? 'מתאמן אחד צריך' : top.length + ' צריכים') + ' אותך היום'
const tail = (all, top) => 'לשלוח: ' + top.map((x, i) => LET[i]).join(' / ') + (top.length > 1 ? ' / הכל' : '') + (all.length > top.length ? '\nעוד ' + (all.length - top.length) + ' בלוח.' : '')
const open = (top) => { const s = { d: new Date().toISOString().slice(0, 10), items: top, at: Date.now(), open: true }; save(s) }
// סעיף להודעת הבוקר: שאלה (תמיד בסוף ההודעה). המצב נפתח רגע לפני השליחה, ונסגר אם השליחה נכשלה
async function section() {
  const { all, top } = await pick(); if (!top.length) return null
  return { title: title(top), question: true, names: top.map((x) => x.name.split(' ')[0]), lines: top.map(line).join('\n').split('\n').concat(tail(all, top).split('\n')),
    before: () => open(top), undo: () => { const s = st(); if (s && s.at && s.open) { s.open = false; save(s) } } }
}
async function daily() {
  if (!D.config.owner || !D.ready()) return
  const { all, top } = await pick()
  if (!top.length) return say('בוקר טוב. אף מתאמן לא צריך אותך היום. הכל בכיוון.')
  open(top)
  await say('*בוקר. ' + title(top) + ':*\n\n' + top.map(line).join('\n\n') + '\n\n' + tail(all, top)) }
function active() { const s = st(); return !!(s && s.open && Date.now() - s.at < 12 * 36e5) }
function isReply(t) { t = String(t || '').trim(); return active() && PICK.test(t) }
async function handleReply(t) { t = String(t || '').trim(); const s = st(); if (!s) return
  const idx = t === 'הכל' ? s.items.map((x, i) => i) : t.split(/[\s,]+/).map((l) => LET.indexOf(l)).filter((i) => i >= 0 && i < s.items.length), done = []
  for (const i of idx) { const x = s.items[i]; if (!x || x.sent) continue; try {
      if (x.kind === 'msg') await coach('dashboardWaSend', [phoneOf(x.wa), clean(x.text), x.name]); else if (x.kind === 'brain') await coach('dashboardBrainDecide', [x.name, 'yes', x.to || 0])
      x.sent = 1; done.push(x.name.split(' ')[0]) } catch (e) { await say('לא נשלח ל' + x.name.split(' ')[0] + ': ' + e.message) } }
  if (s.items.every((x) => x.sent)) s.open = false; save(s); if (done.length) await say('בוצע: ' + done.join(', ')) }
module.exports = { init: (d) => { D = d }, daily, section, isReply, handleReply, active, _line: line }
