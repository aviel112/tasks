// 22.11.26 (אביאל בחר בסקר): שלוש טיוטות "אכפתיות" שנכנסות לתור אחת אחת, רק עם נתונים אמיתיים מהלוח ומהאפליקציה.
// 1) תזכורת תוספים — 28 יום אחרי "קיבלתי את התוספים" (ומקסימום 3 פעמים, כל 30 יום), עם הקישורים שלו מאייהרב.
// 2) ציון דרך — חודש / חודשיים / 3 / 6 מתחילת הליווי, עם התקדמות אמיתית מהאפליקציה (משקל בתרגיל: ראשון → הכי טוב).
// 3) בדיקה אחרי אימון — בערב של יום שבו המתאמן רשם אימון באפליקציה; פעם בשבוע לכל היותר, לא אם כבר דיברתם היום.
const fs = require('fs')
const path = require('path')
const STATE = path.join(__dirname, 'care-state.json')
let D = null // deps: coachApi, planOf, alertWithDraft, drafts, biz, owner, today, log
function init(d) { D = d }
function load() { try { return JSON.parse(fs.readFileSync(STATE, 'utf8')) } catch { return {} } }
function save(s) { fs.writeFileSync(STATE + '.tmp', JSON.stringify(s)); fs.renameSync(STATE + '.tmp', STATE) }
const pn = (raw) => { let d = String(raw || '').replace(/\D/g, ''); if (d.startsWith('972')) return d; if (d.startsWith('0')) d = d.slice(1); return /^5\d{8}$/.test(d) ? '972' + d : '' }
const days = (a, b) => Math.round((Date.parse(String(b).slice(0, 10)) - Date.parse(String(a).slice(0, 10))) / 864e5)
const first = (n) => String(n || '').trim().split(/\s+/)[0]

async function people() {
  const [list, tags] = await Promise.all([D.coachApi('dashboardList'), D.coachApi('dashboardTagsAll').catch(() => ({}))])
  return ((list && list.clients) || []).filter((c) => c.status === 'פעיל' && pn(c.phone) && !(tags[c.name] || []).some((t) => t === 'משפחה' || t === 'בדיקה'))
}
async function whoOf(c) { const phone = pn(c.phone); const jid = (await D.biz.chatForPhone(phone).catch(() => null)) || `${phone}@s.whatsapp.net`; return { chat_jid: jid, display: c.name, phone, content: '' } }
const busyWith = (who) => !!D.drafts.pendingForPerson(who.chat_jid, who.phone).length

// התקדמות מהאפליקציה: לכל תרגיל — המשקל הראשון מול הכי טוב (רק תרגילים עם 2+ תאריכים שונים)
function liftGains(pl, max = 3) {
  const out = []
  for (const [ex, v] of Object.entries((pl && pl.lifts) || {})) {
    const h = (v.hist || []).filter((x) => x.d && +x.kg > 0); if (new Set(h.map((x) => x.d)).size < 2) continue
    const d0 = h.map((x) => x.d).sort()[0], kg0 = Math.max(...h.filter((x) => x.d === d0).map((x) => +x.kg)), best = Math.max(...h.map((x) => +x.kg))
    if (best > kg0) out.push({ ex, from: kg0, to: best, gain: best - kg0, pct: (best - kg0) / kg0 })
  }
  return out.sort((a, b) => b.pct - a.pct).slice(0, max)
}
// מה נעשה היום: תרגילים ושיאים חדשים (משקל מעל כל מה שהיה לפני היום)
function todayWorkout(pl, today) {
  const ex = [], prs = []
  for (const [name, v] of Object.entries((pl && pl.lifts) || {})) {
    const h = (v.hist || []).filter((x) => x.d); const t = h.filter((x) => x.d === today); if (!t.length) continue
    ex.push(name); const before = h.filter((x) => x.d < today && +x.kg > 0).map((x) => +x.kg), top = Math.max(...t.map((x) => +x.kg || 0))
    if (before.length && top > Math.max(...before)) prs.push({ ex: name, kg: top, prev: Math.max(...before) })
  }
  return { ex, prs }
}

async function suppRefill() {
  const st = load(); st.supp = st.supp || {}; let made = 0
  for (const c of await people()) {
    const card = await D.coachApi('dashboardClientCard', [c.name]).catch(() => null), sp = card && card.supp
    if (!sp || !sp.got || !(sp.items || []).length) continue
    const age = days(sp.got, D.today()), k = c.name + '|' + sp.at, done = st.supp[k] || 0
    if (age < 28 || done >= 3 || age < 28 + done * 30) continue
    const who = await whoOf(c); if (busyWith(who)) continue
    const items = sp.items.filter((x) => x.url).slice(0, 4)
    const situation = `לפני ${age} ימים ${first(c.name)} אישר/ה באפליקציה שקיבל/ה את התוספים שאביאל המליץ: ${sp.items.map((x) => x.t + (x.dose ? ' (' + x.dose + ')' : '')).join(', ')}. ` +
      'אריזה של חודש בערך נגמרת עכשיו. הקישורים לרכישה (הקוד של אביאל כבר בפנים):\n' + items.map((x) => x.t + ': ' + x.url).join('\n')
    const id = await D.alertWithDraft({ title: 'תזכורת תוספים', who, headline: `תזכורת תוספים (${age} ימים מאז שקיבל/ה)`, situation,
      extraRules: 'הודעה קצרה (2–4 שורות): לשאול אם זה מתחיל להיגמר ואיך מרגישים איתם, ואז הקישורים בדיוק כמו שהם, כל אחד בשורה עם שם התוסף. בלי לחץ מכירה, בלי מחירים.', hold: true, noQuote: true }).catch((e) => { D.log('[care-supp]', c.name, e.message); return false })
    if (id) { st.supp[k] = done + 1; made++; save(st) }
  }
  return made
}

const MILES = [30, 60, 90, 180]
async function milestones() {
  const st = load(); st.mile = st.mile || {}; let made = 0
  for (const c of await people()) {
    if (!c.start) continue
    const age = days(c.start, D.today()), m = MILES.find((x) => age >= x && age <= x + 3); if (!m) continue
    const k = c.name + '|' + c.start + '|' + m; if (st.mile[k]) continue
    const who = await whoOf(c); if (busyWith(who)) continue
    const card = await D.coachApi('dashboardClientCard', [c.name]).catch(() => null)
    const pl = card && card.token ? await D.planOf(card.token).catch(() => null) : null
    const g = liftGains(pl), f = await D.coachApi('dashboardWeekFacts', [c.name]).catch(() => null)
    const label = m === 30 ? 'חודש' : m === 60 ? 'חודשיים' : m === 90 ? '3 חודשים' : 'חצי שנה'
    const facts = [g.length ? 'התקדמות בכוח מאז שהתחיל/ה (מהאפליקציה): ' + g.map((x) => `${x.ex} ${x.from}→${x.to} ק"ג`).join(', ') : '',
      f && f.weighs && f.avg ? `שקילות השבוע: ${f.weighs}, ממוצע ${f.avg} ק"ג` : '',
      card && (card.weekly || []).length >= 2 ? `ממוצעים שבועיים מההתחלה: ${card.weekly.join(' → ')}${card.first ? ` (שקילה ראשונה ${card.first})` : ''}. לדבר על המגמה, לא על שקילה בודדת` : ''].filter(Boolean)
    st.mile[k] = new Date().toISOString(); save(st) // גם בלי נתונים — לא לחזור על אותו ציון דרך
    if (!facts.length) continue // בלי מספר אמיתי אין חגיגה — לא ממציאים
    const strong = g.some((x) => x.pct >= 0.15)
    const id = await D.alertWithDraft({ title: 'ציון דרך', who, headline: `${label} מתחילת הליווי${strong ? ' (התקדמות יפה — אפשר לבקש המלצה)' : ''}`,
      situation: `היום ${label} מאז ש${first(c.name)} התחיל/ה ללוות עם אביאל (${c.start}). ${facts.join('. ')}.`,
      extraRules: 'הודעת חגיגה קצרה (2–4 שורות) בקול של אביאל: לציין את הזמן ולהביא נתון אמיתי אחד או שניים מלמעלה, בלי להגזים ובלי מספר שלא מופיע. ' +
        (strong ? 'נוסח 1: לסיים בשאלה מה הכי השתנה אצלו/ה. נוסח 2: אותו דבר, ובסוף בקשה רכה למשפט קצר על התהליך שאפשר לשתף (המלצה), בלי לחץ.' : 'לסיים בשאלה אחת: מה הכי השתנה אצלו/ה מאז שהתחלנו.'), hold: true, noQuote: true }).catch((e) => { D.log('[care-mile]', c.name, e.message); return false })
    if (id) made++
  }
  return made
}

async function afterWorkout() {
  const st = load(); st.wk = st.wk || {}; const today = D.today(); let made = 0
  for (const c of await people()) {
    const last = st.wk[c.name]; if (last && days(last, today) < 7) continue
    const card = await D.coachApi('dashboardClientCard', [c.name]).catch(() => null); if (!card || !card.token) continue
    const pl = await D.planOf(card.token).catch(() => null); const w = todayWorkout(pl, today); if (w.ex.length < 2) continue
    const who = await whoOf(c); if (busyWith(who)) continue
    const talked = D.drafts.sentFor({ name: c.name, phone: who.phone, chat_jid: who.chat_jid }).some((x) => String(x.at).slice(0, 10) === today) ||
      (await D.biz.inboundSince(who.chat_jid, today + 'T00:00:00+02:00').catch(() => [1])).length
    if (talked) continue
    const id = await D.alertWithDraft({ title: 'אחרי אימון', who, headline: `התאמן/ה היום באפליקציה${w.prs.length ? ' · שיא חדש ב' + w.prs[0].ex : ''}`,
      situation: `היום ${first(c.name)} רשם/ה אימון באפליקציה: ${w.ex.slice(0, 6).join(', ')}.` + (w.prs.length ? ' שיאים חדשים היום: ' + w.prs.map((x) => `${x.ex} ${x.kg} ק"ג (לפני כן ${x.prev})`).join(', ') + '.' : ''),
      extraRules: 'הודעה קצרה מאוד (1–2 שורות) בקול של אביאל: ' + (w.prs.length ? 'לפרגן על השיא בתרגיל עם המספר, ' : 'להתייחס לתרגיל אחד מהאימון בשם, ') + 'ולשאול שאלה אחת: איך הגוף מרגיש אחרי. לא דוח, לא הסבר.', hold: true, noQuote: true }).catch((e) => { D.log('[care-wk]', c.name, e.message); return false })
    if (id) { st.wk[c.name] = today; made++; save(st) }
  }
  return made
}

// ===== 22.11.26 (אביאל בחר בסקר): ארבע "דחיפות" — צעדים בערב, מתאמן חדש שלא נכנס, בדיקות דם, תמונות שלא הועלו =====
const talkedToday = async (c, who, today) => D.drafts.sentFor({ name: c.name, phone: who.phone, chat_jid: who.chat_jid }).some((x) => String(x.at).slice(0, 10) === today) ||
  !!(await D.biz.inboundSince(who.chat_jid, today + 'T00:00:00+02:00').catch(() => [1])).length ||
  !!(D.biz.repliesSince && await D.biz.repliesSince(who.chat_jid, new Date(Date.now() - 24 * 3600e3).toISOString()).catch(() => '')) // 26.11.26: אביאל כתב לו/ה ב-24 השעות האחרונות = דיברתם
const weekKey = (d) => { const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() - t.getUTCDay()); return t.toISOString().slice(0, 10) } // ראשון של השבוע

// 1) צעדים בערב (20:00): רק מי שיש לו יעד, רשם היום צעדים (אחרת לא יודעים) ורחוק ממנו ב-25%+. עד פעמיים בשבוע
// 28.11.26: הנתונים מהלוח בלבד (dashboardPulse.stepsT + dashboardStepsGoal). ‎?api=data‎ מסמן בשרת "נכנס/ה לאפליקציה" — אסור לקרוא לו מכאן
async function stepsPush() {
  const st = load(); st.steps = st.steps || {}; const today = D.today(), wk = weekKey(today); let made = 0
  const pulse = (await D.coachApi('dashboardPulse').catch(() => null)) || {}
  for (const c of await people()) {
    const rec = st.steps[c.name] || {}; if (rec.last === today || (rec.wk === wk && rec.n >= 2)) continue
    const pu = pulse[c.name], n = pu && pu.stepsT != null && pu.stepsT !== '' ? +pu.stepsT : null; if (n == null) continue // לא רשם/ה היום = לא יודעים
    const card = await D.coachApi('dashboardClientCard', [c.name]).catch(() => null); if (!card || !card.token) continue
    const eff = card.feat && card.feat.eff; if (eff && eff.steps === false) continue
    const g = await D.coachApi('dashboardStepsGoal', [c.name, null]).catch(() => null), goal = +(g && g.n) || 0 // null = קריאה בלבד (כמו הלוח)
    if (!goal || n >= goal * 0.75 || goal - n < 1500) continue
    const who = await whoOf(c); if (busyWith(who) || await talkedToday(c, who, today)) continue
    const left = goal - n, mins = Math.max(10, Math.round(left / 100 / 5) * 5)
    const id = await D.alertWithDraft({ title: 'צעדים', who, headline: `${n.toLocaleString('he-IL')} מתוך ${goal.toLocaleString('he-IL')} צעדים היום`,
      situation: `השעה 20:00. ${first(c.name)} עשה/תה היום ${n} צעדים, והיעד היומי שאביאל קבע הוא ${goal}. חסרים ${left} צעדים, בערך ${mins} דקות הליכה.`,
      extraRules: 'הודעה קצרה מאוד (1–2 שורות) בקול של אביאל, דוחפת בלי לנזוף: כמה חסר והצעה אחת פשוטה (הליכה של X דקות עכשיו / אחרי האוכל). בלי הסברים על בריאות.', hold: true, noQuote: true }).catch((e) => { D.log('[care-steps]', c.name, e.message); return false })
    if (id) { st.steps[c.name] = { last: today, wk, n: rec.wk === wk ? (rec.n || 0) + 1 : 1 }; made++; save(st) }
  }
  return made
}

// 2) מתאמן חדש שלא נכנס: 2–14 ימים מתחילת הליווי ואף פעם לא פתח את האפליקציה. פעמיים לכל היותר, 4 ימים ביניהן
async function notOpened() {
  const st = load(); st.open = st.open || {}; const today = D.today(); let made = 0
  const list = (await D.coachApi('dashboardList')) || {}, seenOf = {}; (list.clients || []).forEach((x) => { seenOf[x.name] = x.seen || {} })
  for (const c of await people()) {
    const sn = seenOf[c.name] || {}; if (sn.d || sn.at || !c.start) continue
    const age = days(c.start, today), rec = st.open[c.name] || { n: 0 }; if (age < 2 || age > 14 || rec.n >= 2 || (rec.last && days(rec.last, today) < 4)) continue
    const card = await D.coachApi('dashboardClientCard', [c.name]).catch(() => null); if (!card || !card.token) continue
    const who = await whoOf(c); if (busyWith(who)) continue
    const link = await D.coachApi('dashboardAppLink', [c.name]).then((r) => r && r.link).catch(() => '')
    const id = await D.alertWithDraft({ title: 'לא נכנס לאפליקציה', who, headline: `${age} ימים מתחילת הליווי ועוד לא פתח/ה את האפליקציה`,
      situation: `${first(c.name)} התחיל/ה ליווי לפני ${age} ימים וקיבל/ה קישור לאפליקציה, אבל עוד לא פתח/ה אותה אף פעם.` + (link ? ` הקישור: ${link}` : ''),
      extraRules: 'הודעה קצרה (2–3 שורות) בקול של אביאל, בלי האשמה: לשאול אם הקישור נפתח, להזכיר שכל התפריט והתוכנית מחכים שם, ולצרף את הקישור בדיוק כמו שהוא. לסיים בהצעה לעזור אם משהו לא עובד.', hold: true, noQuote: true }).catch((e) => { D.log('[care-open]', c.name, e.message); return false })
    if (id) { st.open[c.name] = { n: rec.n + 1, last: today }; made++; save(st) }
  }
  return made
}

// 3) בדיקות דם בוואטסאפ: 7+ ימים מתחילת הליווי ועוד לא נשלחו. כל 4 ימים, עד 3 פעמים
async function bloodNag() {
  const st = load(); st.blood = st.blood || {}; const today = D.today(); let made = 0
  for (const c of await people()) {
    if (!c.start || days(c.start, today) < 7) continue
    const rec = st.blood[c.name] || { n: 0 }; if (rec.n >= 3 || (rec.last && days(rec.last, today) < 4)) continue
    const card = await D.coachApi('dashboardClientCard', [c.name]).catch(() => null); if (!card) continue
    if (card.blood || card.bloodFile || (card.bloodFiles || []).length || card.bloodPending) continue
    const eff = card.feat && card.feat.eff; if (eff && eff.vit === false) continue // בלי ויטמינים = בלי בדיקות דם (כמו באפליקציה)
    const who = await whoOf(c); if (busyWith(who) || await talkedToday(c, who, today)) continue
    const id = await D.alertWithDraft({ title: 'בדיקות דם', who, headline: `עוד לא שלח/ה בדיקות דם (${days(c.start, today)} ימים בליווי)${rec.n ? ' · תזכורת ' + (rec.n + 1) : ''}`,
      situation: `${first(c.name)} בליווי ${days(c.start, today)} ימים ועוד לא שלח/ה בדיקות דם. שולחים מהאפליקציה, בכרטיס "בדיקות דם" במסך הבית (צילום או PDF), ומקבלים ניתוח: מה חסר, מה לבדוק אצל הרופא ואילו תוספים שווים.` + (rec.n ? ' כבר הזכרנו לפני כמה ימים.' : ''),
      extraRules: 'הודעה קצרה (2–3 שורות) בקול של אביאל: למה זה חשוב לו (להתאים תוספים ותזונה), איפה שולחים באפליקציה, ושאם אין בדיקות עדכניות — לקבוע אצל רופא המשפחה. בלי לחץ.', hold: true, noQuote: true }).catch((e) => { D.log('[care-blood]', c.name, e.message); return false })
    if (id) { st.blood[c.name] = { n: rec.n + 1, last: today }; made++; save(st) }
  }
  return made
}

// 4) תמונות שלא הועלו: הגיע הזמן לתמונות (התחלה: מהיום השני; אחר כך: 30 יום מהתמונה האחרונה) כבר 3 ימים. פעם אחת לכל סבב
// 28.11.26: מהלוח בלבד (dashboardPhotoStatus: מתי הועלתה התמונה האחרונה). לא ‎?api=data‎ — הוא מסמן "נכנס/ה לאפליקציה"
const addDays = (d, n) => { const t = new Date(String(d).slice(0, 10) + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10) }
async function photosNag() {
  const st = load(); st.ph = st.ph || {}; const today = D.today(); let made = 0
  const ps = {}; ((await D.coachApi('dashboardPhotoStatus').catch(() => null)) || []).forEach((x) => { if (x && x.name) ps[x.name] = x })
  for (const c of await people()) {
    const p = ps[c.name]; if (!p) continue // לא ברשימת התמונות של הלוח (בלי אפליקציה / בלי תמונות)
    const card = await D.coachApi('dashboardClientCard', [c.name]).catch(() => null); if (!card || !card.token) continue
    const eff = card.feat && card.feat.eff, last = String(p.last || '').slice(0, 10), key = last || 'start'
    const since = last ? addDays(last, 30) : (c.start ? addDays(c.start, 1) : null)
    let rec = st.ph[c.name] || {}
    if ((eff && eff.photos === false) || !since || since > today) { if (rec.key && rec.key !== key) { delete st.ph[c.name]; save(st) } continue } // לא הגיע הזמן
    if (rec.key && rec.key !== key) rec = {} // הועלו תמונות מאז → סבב חדש
    if (!rec.key) { rec.key = key; st.ph[c.name] = rec; save(st) }
    if (rec.sent || days(since, today) < 3) continue
    const who = await whoOf(c); if (busyWith(who) || await talkedToday(c, who, today)) continue
    const firstTime = !last, wait = days(since, today), waitTxt = wait > 30 ? 'יותר מחודש' : wait + ' ימים'
    const id = await D.alertWithDraft({ title: 'תמונות', who, headline: `${firstTime ? 'תמונות התחלה' : 'תמונות החודש'} מחכות ${waitTxt}`,
      situation: `האפליקציה מבקשת מ${first(c.name)} ${firstTime ? 'תמונות התחלה' : 'את תמונות החודש'} כבר ${waitTxt}, ועוד לא הועלו. 4 תמונות: חזית, שני הצדדים וגב, באותו מקום ובאותה תאורה. רק אביאל רואה אותן.`,
      extraRules: 'הודעה קצרה (2–3 שורות) בקול של אביאל: למה התמונות חשובות (המשקל לא מראה הכל, התמונות כן), לבקש להצטלם היום, שתי דקות מול מראה. בלי לחץ ובלי מבוכה.', hold: true, noQuote: true }).catch((e) => { D.log('[care-ph]', c.name, e.message); return false })
    if (id) { rec.sent = today; st.ph[c.name] = rec; made++; save(st) }
  }
  return made
}

// ===== 23.11.26 (אביאל בחר: "אירועים בחיים של מתאמנים"): brain/events.json — חתונה, טיסה, חג, אירוע.
// 7 ימים לפני (חלון 6–9 ימים): טיוטה עם תוכנית קצרה לאירוע; ביום עצמו: ברכה/דחיפה. כל אחת פעם אחת. תאריך "בערך" → רק הטיוטה של לפני.
const EVENTS = path.join(__dirname, 'brain', 'events.json')
async function lifeEvents() {
  let ev = []; try { ev = JSON.parse(fs.readFileSync(EVENTS, 'utf8')) } catch { return 0 }
  const today = D.today(); let made = 0, changed = false
  const list = (await D.coachApi('dashboardList')) || {}, byName = {}; ((list && list.clients) || []).forEach((c) => { byName[c.name] = c })
  for (const e of ev) {
    if (!e.date || !e.name) continue; e.sent = e.sent || {}
    const left = days(today, e.date), c = byName[e.name]; if (!c || !pn(c.phone)) continue
    const kind = left >= 6 && left <= 9 && !e.sent.pre ? 'pre' : left === 0 && !e.approx && !e.sent.day ? 'day' : ''
    if (!kind) continue
    const who = await whoOf(c); if (busyWith(who)) continue
    const situation = kind === 'pre'
      ? `בעוד ${left} ימים${e.approx ? ' (בערך)' : ''}: ${e.what} של ${first(e.name)}. ${e.note || ''}`
      : `היום: ${e.what} של ${first(e.name)}. ${e.note || ''}`
    const rules = kind === 'pre'
      ? 'הודעה קצרה (3–4 שורות) בקול של אביאל: להזכיר שזה מתקרב ולתת תוכנית פשוטה של 2–3 דברים לשבוע הזה ולזמן האירוע (למשל: באירוע/חופשה — אימון קצר בחדר או הליכה, חלבון בכל ארוחה, לא לרדוף אחרי המשקל). לסיים בשאלה מה התאריך המדויק / מה התוכניות. בלי הטפה.'
      : 'הודעה קצרה מאוד (1–2 שורות) בקול של אביאל: ברכה חמה לאירוע. בלי שום דבר על אוכל/משקל/אימונים.'
    const id = await D.alertWithDraft({ title: 'אירוע', who, headline: `${e.what} · ${kind === 'pre' ? 'בעוד ' + left + ' ימים' : 'היום'}`, situation, extraRules: rules, hold: true, noQuote: true }).catch((er) => { D.log('[care-ev]', e.name, er.message); return false })
    if (id) { e.sent[kind] = today; made++; changed = true }
  }
  if (changed) { fs.writeFileSync(EVENTS + '.tmp', JSON.stringify(ev, null, 1)); fs.renameSync(EVENTS + '.tmp', EVENTS) }
  return made
}

// 26.11.26: המתאמן כתב שכבר עשה (stops.js) → סוגרים את התזכורת הזו לגמרי
function closeTopic(name, topic) { const st = load(); const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' })
  if (topic === 'blood') { st.blood = st.blood || {}; st.blood[name] = { n: 99, last: today, closed: 'client' } }
  if (topic === 'photos') { st.ph = st.ph || {}; st.ph[name] = { ...(st.ph[name] || {}), sent: today, closed: 'client' } }
  save(st) }
// ===== 26.11.26 (אביאל: "תכין לי הודעות לכל מי שצריך, שיראה ענייני"): סבב אחד על כל הפעילים.
// לכל מתאמן: נתוני השבוע מהלוח → המוח מחליט אם יש סיבה עניינית להודעה (לא נכנס, לא נשקל, לא רשם, ניצחון אמיתי). רק אז טיוטה לתור.
// מדלג על: מושהים (stops.js), משפחה/בדיקה, מי שיש לו טיוטה פתוחה, מי שדיברתם איתו היום, ומי שקיבל טיוטת סבב ב-3 הימים האחרונים
async function roundAll({ max = 25 } = {}) {
  const st = load(); st.round = st.round || {}; const today = D.today(); let made = 0
  const list = (await D.coachApi('dashboardList')) || {}, L = {}; (list.clients || []).forEach((x) => { L[x.name] = x })
  const modes = (await D.coachApi('dashboardTrackModes').catch(() => null)) || {} // תפריט = לא רושמים אוכל, אז לא מציקים על רישום
  if (!D.askOnce) D.askOnce = null
  for (const c of await people()) {
    if (made >= max) break
    if (st.round[c.name] && days(st.round[c.name], today) < 3) continue
    const who = await whoOf(c); if (busyWith(who) || await talkedToday(c, who, today)) continue
    const x = L[c.name] || c, wf = await D.coachApi('dashboardWeekFacts', [c.name]).catch(() => null), seen = x.seen && x.seen.d
    const facts = [`ימים בליווי: ${c.start ? days(c.start, today) : '?'}`, `מטרה: ${x.goal || '?'}`, `פתח/ה את האפליקציה לאחרונה: ${seen ? seen + ` (לפני ${days(seen, today)} ימים)` : 'אף פעם'}`,
      wf ? `השבוע (מיום ראשון): ${wf.weighs} שקילות, ${wf.trains} אימונים שנרשמו באפליקציה` + (modes[c.name] && modes[c.name] !== 'תפריט' ? `, ${wf.food} ימים עם רישום אוכל` : ' (עובד/ת לפי תפריט קבוע, לא רושם/ת אוכל — לא נושא)') + (wf.steps != null ? `, ממוצע צעדים ${wf.steps}` : '') + (wf.diff != null ? `, שינוי בממוצע השבועי ${wf.diff} ק"ג` : '') + (wf.avg ? `, ממוצע משקל ${wf.avg}` : '') + ((wf.up || []).length ? `, עלה/תה במשקל בתרגילים: ${wf.up.join(', ')}` : '') : 'אין נתוני שבוע',
      x.nextMeeting ? `פגישה הבאה: ${x.nextMeeting}` : ''].filter(Boolean).join('\n')
    // 26.11.26: ההחלטה בקוד ולא במוח — המוח נתן תשובות שונות על אותם נתונים. סדר עדיפות: לא נכנס → אין אימונים → אין שקילות → ניצחון
    const dow = new Date(today + 'T12:00:00Z').getUTCDay(), sinceSeen = seen ? days(seen, today) : 99
    let dec = null
    if (sinceSeen >= 4) dec = { topic: 'לחזור לאפליקציה', why: seen ? `לא נכנס/ה לאפליקציה ${sinceSeen} ימים` : 'עוד לא נכנס/ה לאפליקציה' }
    else if (wf && dow >= 3 && !wf.trains) dec = { topic: 'אימונים השבוע', why: 'אין אף אימון רשום השבוע' }
    else if (wf && dow >= 3 && (wf.weighs || 0) <= 1) dec = { topic: 'שקילות בבוקר', why: `${wf.weighs || 0} שקילות השבוע` }
    else if (wf && ((wf.diff != null && wf.diff <= -0.3 && /ירידה|חיטוב/.test(x.goal || '')) || (wf.up || []).length >= 2)) dec = { topic: 'לחזק התקדמות', why: wf.diff != null && wf.diff <= -0.3 ? `ירידה של ${-wf.diff} ק"ג בממוצע השבועי` : `עלה/תה במשקל ב-${wf.up.length} תרגילים` }
    if (dec) dec.need = true
    st.round[c.name] = today; save(st)
    if (!dec || !dec.need || !dec.topic) continue
    const id = await D.alertWithDraft({ title: 'סבב', who, headline: String(dec.why || dec.topic).slice(0, 100),
      situation: `סבב בדיקה של אביאל על כל המתאמנים. הנתונים של ${first(c.name)}:\n${facts}\nהנושא שנבחר: ${dec.topic}.`,
      extraRules: `הודעה עניינית וקצרה (2–3 שורות) בקול של אביאל, על נושא אחד בלבד: ${dec.topic}. נתון אמיתי אחד מהנתונים למעלה, צעד אחד פשוט, ושאלה אחת בסוף. 29.11.26 (אביאל: "שלא משתמעות לשתי פנים"): ניסוח חד-משמעי — לכתוב בדיוק מה לעשות ומתי (למשל "מחר בבוקר אחרי השירותים, לפני אוכל"), בלי רמזים, בלי אירוניה, בלי משפט שאפשר לקרוא כביקורת או כנזיפה, ושאלת הסיום עונים עליה בכן/לא או במספר. בלי תשלומים, בלי פגישות, בלי נזיפה, בלי להמציא מספרים.`, hold: true, noQuote: true }).catch((e) => { D.log('[care-round] ' + e.message); return null })
    if (id) made++
  }
  return made
}

// ===== 29.11.26 (אביאל): התראות שלא מגיעות — פעם בשבוע (שני בבוקר) טיוטה אחת לכל מתאמן/ת שאפשר לתקן אצלו/ה, עם ההוראות המדויקות.
// pushWhy מהלוח (dashboardList → seen.pushWhy). רק מצבים שהמתאמן/ת יכול/ה לתקן לבד. פעם ב-14 יום לכל היותר, ורק כל עוד אותה תקלה נשארת
// (תוקן = שקט; תקלה אחרת = הוראות חדשות, עדיין לא לפני 14 יום). הנוסח קבוע בקוד, ניטרלי מגדרית (פותחים / לוחצים), בלי אימוג'י
const PUSH_FIX = {
  noinst: (n, link) => `${n}, ההודעות שלי מהאפליקציה לא מגיעות אליך כי היא פתוחה בדפדפן ולא מותקנת. פותחים את הקישור בספארי${link ? ` (${link})` : ''}, לוחצים על כפתור השיתוף למטה, ואז "הוספה למסך הבית". מעכשיו נכנסים רק מהאייקון. הסתדר?`,
  wa: (n, link) => `${n}, האפליקציה נפתחה אצלך מתוך הוואטסאפ, ומשם ההודעות שלי לא מגיעות. פותחים את הקישור בספארי (באנדרואיד: בכרום)${link ? `: ${link}` : ''}, ושם מוסיפים למסך הבית ונכנסים רק מהאייקון. הסתדר?`,
  ig: (n, link) => `${n}, האפליקציה נפתחה אצלך מתוך האינסטגרם, ומשם ההודעות שלי לא מגיעות. פותחים את הקישור בספארי (באנדרואיד: בכרום)${link ? `: ${link}` : ''}, ושם מוסיפים למסך הבית ונכנסים רק מהאייקון. הסתדר?`,
  ask: (n) => `${n}, ההודעות שלי מהאפליקציה עוד לא מופעלות אצלך. נכנסים לאפליקציה מהאייקון, ובמסך הבית יש כרטיס "לקבל ממני הודעות?". לוחצים "הפעלה" ומאשרים. ככה מגיעות ממני הודעות וגם סוף מנוחה באימון. הסתדר?`,
  dead: (n) => `${n}, ההודעות שלי מהאפליקציה הפסיקו להגיע לטלפון שלך. מספיק לפתוח את האפליקציה מהאייקון פעם אחת, ואם מופיע הכרטיס "לקבל ממני הודעות?" לוחצים "הפעלה". הסתדר?`,
  denied: (n) => `${n}, ההודעות של האפליקציה חסומות אצלך בטלפון. באייפון: הגדרות ← התראות ← האפליקציה עם השם שלי ← לאפשר התראות. באנדרואיד: לחיצה ארוכה על האייקון ← פרטי אפליקציה ← התראות. אחר כך פותחים אותה פעם אחת. הסתדר?`,
}
const PUSH_WHY_HE = { noinst: 'האפליקציה לא מותקנת על מסך הבית', wa: 'נפתחה מתוך וואטסאפ', ig: 'נפתחה מתוך אינסטגרם', ask: 'עוד לא אישר/ה התראות', dead: 'ההתראות הפסיקו להגיע', denied: 'התראות חסומות בטלפון' }
async function pushFix() {
  if (!D.queueFixed) return 0
  const st = load(); st.push = st.push || {}; const today = D.today(); let made = 0
  for (const c of await people()) {
    const sn = c.seen || {}, why = String(sn.pushWhy || ''); if (!PUSH_FIX[why] || sn.mute) continue // unknown / on / oldios / nosup — אין מה לתקן
    const rec = st.push[c.name]; if (rec && days(rec.at, today) < 14) continue
    const who = await whoOf(c); if (busyWith(who)) continue
    const link = /noinst|wa|ig/.test(why) ? await D.coachApi('dashboardAppLink', [c.name]).then((r) => r && r.link).catch(() => '') : ''
    const text = PUSH_FIX[why](first(c.name), link)
    const id = await D.queueFixed({ who, text, head: (id) => `*${c.name}: התראות לא מגיעות* (#${id})\n${PUSH_WHY_HE[why]}${sn.pushAt ? ` (נבדק ${sn.pushAt.slice(8, 10)}.${sn.pushAt.slice(5, 7)})` : ''}` }).catch((e) => { D.log('[care-push]', c.name, e.message); return null })
    if (id) { st.push[c.name] = { why, at: today }; made++; save(st) }
  }
  return made
}

// ===== 29.11.26 (אביאל): הודעה שלו באפליקציה שלא נקראה 48 שעות → שואלים פעם אחת אם לשלוח אותה גם בוואטסאפ.
// השאלה היא הטיוטה עצמה: *1* = שולחים את ההודעה כמו שהיא (אישור של אביאל), *2* = לא. פעם אחת לכל הודעה.
// רק הודעות שאביאל כתב (לא תזכורות אוטומטיות של האפליקציה), בלי קולית/תמונה, ורק מאז שהאפליקציה מדווחת "נקרא" (29.11.26)
const COACH_INBOX = /^(הודעה מאביאל|סיכום הפגישה שלנו|אביאל על הסרטון שלך)$/
const READ_SINCE = '2026-11-29T00:00:00Z'
async function unreadInbox() {
  if (!D.queueFixed) return 0
  const st = load(); st.inbox = st.inbox || {}; let made = 0; const now = D.now ? D.now() : Date.now()
  for (const c of await people()) {
    const card = await D.coachApi('dashboardClientCard', [c.name]).catch(() => null), ib = card && card.inbox
    if (!ib || !ib.at || ib.readAt || ib.voice || ib.img || !String(ib.body || '').trim() || !COACH_INBOX.test(String(ib.title || '').trim())) continue
    if (String(ib.at) < READ_SINCE || now - Date.parse(ib.at) < 48 * 3600e3 || now - Date.parse(ib.at) > 10 * 864e5) continue
    const k = c.name + '|' + ib.at; if (st.inbox[k]) continue
    const who = await whoOf(c); if (busyWith(who)) continue
    const fem = D.femOf ? await D.femOf(who.phone, c.name).catch(() => null) : null, g = card && /אישה|נקבה/.test(card.gender || '') ? true : card && /גבר|זכר/.test(card.gender || '') ? false : fem
    const read = g === true ? 'קראה' : g === false ? 'קרא' : 'קרא/ה', him = g === true ? 'לה' : g === false ? 'לו' : 'לו/ה'
    const dt = new Date(ib.at).toLocaleDateString('he-IL', { timeZone: 'Asia/Jerusalem', day: 'numeric', month: 'numeric' })
    const body = String(ib.body).trim().slice(0, 1200)
    const id = await D.queueFixed({ who, text: body, yesNo: true, head: (id) => `*${first(c.name)}* עוד לא ${read} את ההודעה מ-${dt}: "${String(ib.title).trim()}". לשלוח ${him} בוואטסאפ? *1* כן · *2* לא (#${id})\n\n` + body.split('\n').map((l) => '> ' + l).join('\n') }).catch((e) => { D.log('[care-inbox]', c.name, e.message); return null })
    st.inbox[k] = today0(); save(st) // פעם אחת לכל הודעה — גם אם לא נוצרה טיוטה
    if (id) made++
  }
  return made
}
const today0 = () => (D && D.today ? D.today() : new Date().toISOString().slice(0, 10))

// ===== 26.11.26 (אביאל בחר: "סיכום בוקר כללי על כל המתאמנים, 2 שורות, נוח לקרוא" + תשלומים וחידושים + מי נעלם) =====
// רק לאביאל. שורה 1: השבוע + פגישות היום. שורה 2: מי נעלם. שורה 3 (אם יש): תשלומים/חידושים ב-3 הימים הקרובים.
// תשלומים פנימיים: brain/payments.json [{name, date, amount, note}] — לא נשלחים למתאמן לעולם
const PAY = path.join(__dirname, 'brain', 'payments.json')
async function morningFacts() {
  const today = D.today(), ddmm = (d) => `${+d.slice(8, 10)}.${+d.slice(5, 7)}`
  const list = (await D.coachApi('dashboardList')) || {}, act = await people(), L = {}; (list.clients || []).forEach((x) => { L[x.name] = x })
  let trained = 0, weighed = 0; const gone = [], meets = [], pays = [], lowP = [], offK = []
  for (const c of act) {
    const x = L[c.name] || c, fn = first(c.name)
    const [wf, card] = await Promise.all([D.coachApi('dashboardWeekFacts', [c.name]).catch(() => null), D.coachApi('dashboardClientCard', [c.name]).catch(() => null)])
    if (wf && wf.trains) trained++; if (wf && wf.weighs) weighed++
    const sp = ((card && card.spark) || []).slice(-1)[0], lastW = sp && sp.d ? `${today.slice(0, 4)}-${sp.d.split('/')[1].padStart(2, '0')}-${sp.d.split('/')[0].padStart(2, '0')}` : null
    const noW = lastW ? days(lastW, today) : null, seen = x.seen && x.seen.d, noApp = seen ? days(seen, today) : null
    if (!seen && c.start && days(c.start, today) >= 3) gone.push(`${fn} (לא נכנס/ה לאפליקציה)`)
    else if (noApp != null && noApp >= 4) gone.push(`${fn} (${noApp} ימים בלי אפליקציה)`)
    else if (noW != null && noW >= 3 && noW < 60) gone.push(`${fn} (${noW} ימים בלי שקילה)`)
    if (x.nextMeeting === today) meets.push(fn + (x.meetingTime ? ' ' + x.meetingTime : ''))
    const m = card && card.monthly; if (m && m.on && m.due) { const dd = days(today, String(m.due).slice(0, 10)); if (dd >= 0 && dd <= 3) pays.push(`${fn} ${m.price ? m.price + ' ₪ ' : ''}${dd ? 'ב־' + ddmm(String(m.due).slice(0, 10)) : 'היום'}`) }
    { const fw = card && card.food && card.food.week, mc = card && card.track && card.track.macros // 29.11.26: ממוצע 7 ימים מול היעד (רק בראשון)
      if (fw && +fw.days >= 3 && mc) { if (+mc.p > 0 && fw.p != null && +fw.p < 0.8 * mc.p) lowP.push(`${fn} (${Math.round(fw.p)} מתוך ${Math.round(mc.p)})`)
        if (+mc.k > 0 && fw.k != null && Math.abs(+fw.k - mc.k) > 0.15 * mc.k) offK.push(`${fn} (${Math.round(fw.k).toLocaleString('he-IL')} מתוך ${Math.round(mc.k).toLocaleString('he-IL')})`) } }
    if (x.daysLeft !== '' && x.daysLeft != null && +x.daysLeft >= 0 && +x.daysLeft <= 3) pays.push(`${fn}: הליווי נגמר ${+x.daysLeft ? 'בעוד ' + x.daysLeft + ' ימים' : 'היום'}`)
  }
  try { for (const p of JSON.parse(fs.readFileSync(PAY, 'utf8'))) { const dd = days(today, p.date); if (dd >= 0 && dd <= 3 && !pays.some((x) => x.startsWith(first(p.name) + ' '))) pays.push(`${first(p.name)} ${p.amount ? p.amount + ' ₪ ' : ''}${dd ? 'ב־' + ddmm(p.date) : 'היום'}`) } } catch {}
  const dow = new Date(today + 'T12:00:00Z').getUTCDay(), dn = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'][dow]
  const l1 = dow === 0 ? `${act.length} מתאמנים פעילים. שבוע חדש מתחיל היום.` : `השבוע ${trained} מתוך ${act.length} רשמו אימון ו־${weighed} נשקלו.`
  const food = dow === 0 ? [lowP.length ? `חלבון נמוך: ${lowP.join(', ')}` : '', offK.length ? `קלוריות רחוקות מהיעד: ${offK.join(', ')}` : ''].filter(Boolean) : [] // 29.11.26: ממוצע 7 ימים, רק בראשון
  return { title: `בוקר מתאמנים · יום ${dn} ${ddmm(today)}`, l1, meets, gone, pays, food, dow }
}
// 26.11.26: סיכום בוקר מתאמנים, 2–3 שורות (29.11.26: הנתונים ב-morningFacts, כאן רק הנוסח הישן — משמש כשההודעה המאוחדת כבויה)
async function morningBrief() {
  const f = await morningFacts()
  const lines = [`*${f.title}*`, f.l1 + (f.meets.length ? ` היום פגישה עם ${f.meets.join(', ')}.` : ''),
    f.gone.length ? `נעלמו: ${f.gone.join(', ')}.` : 'אף אחד לא נעלם.']
  if (f.pays.length) lines.push(`תשלומים וחידושים: ${f.pays.join(', ')}.`)
  if (f.food.length) lines.push(f.food.join(' · ') + '.')
  return lines.join('\n')
}

module.exports = { pushFix, unreadInbox, PUSH_FIX, morningBrief, morningFacts, roundAll, closeTopic, lifeEvents, init, suppRefill, milestones, afterWorkout, stepsPush, notOpened, bloodNag, photosNag, liftGains, todayWorkout, _days: days }
