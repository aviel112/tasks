// 26.11.26 (אביאל: "תהיה ער למה שהם מגיבים — אם משהו מפסיק תהליך, שנמחק אותו"):
// מתאמן שכותב שהוא מפסיק / מקפיא / בחו"ל / כבר עשה משהו → עוצרים מיד את ההודעות האוטומטיות אליו,
// מוחקים טיוטות יזומות שמחכות לו, ושואלים את אביאל אם להעביר ל"הסתיים" בלוח.
// מצב: brain/paused.json  { "<שם בלוח>": { at, until: 'YYYY-MM-DD' | null, kind, quote } }
// עוצרים בנקודה אחת: כל מי שקורא dashboardList דרך העוזרת רואה את המתאמן כ"מושהה" — וכל הבוטים מסננים לפי "פעיל".
const fs = require('fs')
const path = require('path')
const P = path.join(__dirname, 'brain', 'paused.json')

// מילים שמעוררות בדיקה. ההחלטה הסופית — במוח (classify), כי "רוצה להפסיק לאכול מתוק" זה לא עזיבה
const STOP_RE = /(מפסיק|מפסיקה|להפסיק|הפסקתי|לא ממשיך|לא ממשיכה|לא אמשיך|לא נמשיך|לעצור|עוצר|עוצרת|לבטל|מבטל|מבטלת|תוריד אותי|תורידו אותי|להוריד אותי|להסיר אותי|לא רוצה יותר|די עם ההודעות|תפסיק לשלוח|תפסיקו|לא מעוניין|לא מעוניינת|לא אחדש|לא מחדש|לא מחדשת|לא לחדש|להקפיא|הקפאה|מקפיא|מקפיאה|בחו"ל|בחול|טס |טסה|טיסה|חופשה|מילואים|בית חולים|מאושפז|מאושפזת|ניתוח|שלחתי (את )?(ה)?בדיקות|עשיתי (את )?(ה)?בדיקות|העליתי (את )?(ה)?תמונות|כבר שלחתי|כבר העליתי|כבר עשיתי)/

const ilDay = (t = Date.now()) => new Date(t).toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' })
const addDays = (d, n) => { const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10) }
function load() { try { return JSON.parse(fs.readFileSync(P, 'utf8')) } catch { return {} } }
function save(s) { fs.writeFileSync(P + '.tmp', JSON.stringify(s, null, 1)); fs.renameSync(P + '.tmp', P) }

// מושהה היום? (until=null → עד שאביאל מחזיר)
function isPaused(name, today = ilDay()) {
  const r = load()[name]; if (!r) return false
  return !r.until || r.until >= today
}
function pause(name, { until = null, kind = 'quit', quote = '' } = {}) { const s = load(); s[name] = { at: new Date().toISOString(), until, kind, quote: String(quote).slice(0, 300) }; save(s) }
function unpause(name) { const s = load(); if (!s[name]) return false; delete s[name]; save(s); return true }
function list(today = ilDay()) { return Object.entries(load()).filter(([n]) => isPaused(n, today)).map(([name, r]) => ({ name, ...r })) }

// תוצאת dashboardList → מי שמושהה מסומן "מושהה" (עותק, לא נוגעים בלוח עצמו)
function applyList(r) {
  try { if (!r || !Array.isArray(r.clients)) return r; const today = ilDay(), s = load(); if (!Object.keys(s).length) return r
    return { ...r, clients: r.clients.map((c) => (c.status === 'פעיל' && s[c.name] && (!s[c.name].until || s[c.name].until >= today)) ? { ...c, status: 'מושהה', pausedBy: 'assistant' } : c) } } catch { return r }
}

// סיווג ההודעה. askOnce = brain.askBrainOnce. מחזיר {kind, until, why}
// kind: quit (מפסיק את הליווי / לא מחדש / תפסיקו לשלוח) · pause (חו"ל/חופשה/מילואים/אשפוז — זמני) · blood_done · photos_done · none
async function classify(text, askOnce, today = ilDay()) {
  if (!STOP_RE.test(String(text || ''))) return { kind: 'none' }
  let j = null
  try {
    const raw = String(await askOnce(`היום ${today}. מתאמן של מאמן כושר כתב בווטסאפ:\n"""${String(text).slice(0, 800)}"""\n` +
      'מה הכוונה? החזר JSON בלבד: {"kind":"quit|pause|blood_done|photos_done|none","until":"YYYY-MM-DD או ריק","why":"עד 8 מילים בעברית"}\n' +
      'quit = מפסיק/ה את הליווי, לא מחדש/ת, או מבקש/ת להפסיק לקבל הודעות. pause = הפסקה זמנית (חו"ל, חופשה, מילואים, אשפוז, ניתוח) — until = התאריך שחוזר/ת אם נאמר, אחרת ריק. ' +
      'blood_done = כבר שלח/ה או עשה/תה בדיקות דם. photos_done = כבר העלה/תה תמונות. none = כל דבר אחר, כולל "רוצה להפסיק לאכול מתוק", תסכול רגעי, או שאלה. בספק — none.', 'haiku', { label: 'stop-classify' }))
    const m = raw.match(/\{[\s\S]*\}/); j = m ? JSON.parse(m[0]) : null
  } catch (e) { return { kind: 'none', err: e.message } }
  if (!j || !/^(quit|pause|blood_done|photos_done)$/.test(j.kind)) return { kind: 'none' }
  let until = /^\d{4}-\d{2}-\d{2}$/.test(String(j.until || '')) && j.until >= today ? j.until : ''
  if (j.kind === 'pause' && !until) until = addDays(today, 7) // לא אמר עד מתי → שבוע, ואז חוזרים לבד
  return { kind: j.kind, until: until || null, why: String(j.why || '').slice(0, 80) }
}

module.exports = { STOP_RE, isPaused, pause, unpause, list, applyList, classify, ilDay, addDays, _path: P }
