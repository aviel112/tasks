// 29.11.26 (אביאל בחר: "הודעת בוקר אחת" + "מה עוד פתוח בערב"): הודעה אחת לכל קבוצה, סעיפים ריקים נופלים, שאלה בסוף,
// אחרי אתחול לא נשלח פעמיים, ה-cron הישן לא שולח כשהאיחוד פעיל, וסעיף "פתוח להיום" בערב
const fs = require('fs'), os = require('os'), path = require('path')
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'morning-test-'))
process.env.MORNING_AGENT_STATE = path.join(TMP, 'morning-agent.json') // לא לגעת במצב החי
process.env.BLOOD_GATE_STATE = path.join(TMP, 'blood-gate.json')
const morning = require('../morning')
let fail = 0; const eq = (n, g, w) => { if (JSON.stringify(g) !== JSON.stringify(w)) { fail++; console.log('FAIL', n, JSON.stringify(g), '≠', JSON.stringify(w)) } }
const ok = (n, c) => { if (!c) { fail++; console.log('FAIL', n) } }
const SHOW = process.env.SHOW === '1'

// ── compose ──
const c1 = morning.compose({ head: ['*בוקר מתאמנים · יום ראשון 29.11*', 'השבוע 5 מתוך 9 רשמו אימון.'], sections: [
  { title: 'שאלה', question: true, lines: ['לשלוח: א / ב'] }, { title: 'נעלמו', lines: [] }, { title: 'לא התאמנו', lines: ['• דני: 3 ימים', ''] }, null] })
eq('סעיף ריק נופל', /נעלמו/.test(c1), false)
ok('שאלה בסוף', c1.trim().endsWith('לשלוח: א / ב'))
ok('בלי בולטים', !/•/.test(c1))
ok('כותרת מודגשת', /\*לא התאמנו\*\nדני: 3 ימים/.test(c1))
eq('הכל ריק = כלום', morning.compose({ sections: [{ title: 'x', lines: ['', ' '] }] }), '')

;(async () => {
  // ── run: הודעה אחת לכל קבוצה, ריק לא נשלח, אחרי אתחול לא פעמיים ──
  const store = {}, sent = [], hooks = []
  const deps = (groups, sendImpl) => ({ groups, ranToday: (k) => store[k] === 'D', markRan: (k) => { store[k] = 'D' }, unmark: (k) => { store[k] = '' }, log() {},
    send: sendImpl || (async (cat, text) => { sent.push([cat, text]) }) })
  const G = {
    coach: async () => ({ head: ['*בוקר מתאמנים*'], sections: [
      { title: 'פגישות חודשיות', lines: ['מור דומני: היום ב-10:00'], after: () => hooks.push('meet') },
      { title: 'לא התאמנו', lines: ['לאון: 3 ימים בלי אימון'] },
      { title: '2 צריכים אותך היום', question: true, lines: ['א. *שון* · לא נכנס 3 ימים', 'לשלוח: א / ב / הכל'], before: () => hooks.push('open'), undo: () => hooks.push('undo') },
      { title: 'תשלומים וחידושים', lines: [] }] }),
    biz: async () => ({ sections: [{ title: '5 לסגור היום', lines: [] }] }), // ריק → לא נשלח
    personal: async () => ({ text: 'בוקר טוב אביאל\nהלוז היום: 10:00 מור', after: () => hooks.push('digest') }),
  }
  let r = await morning.run(deps(G))
  eq('תוצאה', r, { personal: 'sent', biz: 'empty', coach: 'sent' })
  eq('הודעה אחת לכל קבוצה', sent.map((x) => x[0]), ['personal', 'coach'])
  const coachMsg = sent[1][1]
  ok('כל הסעיפים באותה הודעה', /פגישות חודשיות/.test(coachMsg) && /לא התאמנו/.test(coachMsg) && /צריכים אותך/.test(coachMsg))
  ok('השאלה אחרונה', coachMsg.trim().endsWith('לשלוח: א / ב / הכל'))
  eq('מצב נפתח לפני / נרשם אחרי', hooks, ['digest', 'open', 'meet'])
  ok('נרשם morning', store.morning === 'D')
  // אתחול: מודול חדש, אותו job-runs → כלום לא נשלח שוב
  delete require.cache[require.resolve('../morning')]; const morning2 = require('../morning')
  sent.length = 0; r = await morning2.run(deps(G)); eq('אחרי אתחול: כלום', sent.length, 0); eq('הכל done', r.coach + r.personal, 'donedone')
  // אתחול באמצע: הקבוצה סומנה לפני השליחה → ההשלמה לא שולחת שוב
  for (const k of Object.keys(store)) delete store[k]
  let calls = 0
  morning2.run(deps(G, async (cat) => { calls++; if (cat === 'coach') { store.crashed = 1; return new Promise(() => {}) } })).catch(() => {}) // השליחה "נתקעה" (התהליך נפל)
  await new Promise((res) => setTimeout(res, 50)); ok('הגיע לשליחה של המתאמנים', store.crashed === 1)
  morning2._reset(); sent.length = 0
  r = await morning2.run(deps(G)); eq('אחרי נפילה באמצע שליחה — המתאמנים לא שוב', sent.map((x) => x[0]), [])
  // שליחה שנכשלה (שגיאה) → מסמנים מחדש, undo, וההשלמה שולחת
  for (const k of Object.keys(store)) delete store[k]; hooks.length = 0; sent.length = 0; morning2._reset()
  r = await morning2.run(deps(G, async (cat, t) => { if (cat === 'coach') throw new Error('net'); sent.push([cat, t]) }))
  eq('נכשל', r.coach, 'error'); ok('undo נקרא', hooks.includes('undo')); ok('לא נרשם morning', store.morning !== 'D')
  r = await morning2.run(deps(G)); eq('ההשלמה שולחת רק את מה שנכשל', sent.map((x) => x[0]), ['personal', 'coach'])

  // ── ה-cron הישן לא שולח כשהאיחוד פעיל ──
  const src = fs.readFileSync(path.join(__dirname, '..', 'index.js'), 'utf8')
  const lineOf = (needle) => src.split('\n').find((l) => l.includes(needle)) || ''
  for (const cr of ["'15 8 * * 0-5'", "'20 9 * * *'", "'5 10 * * *'", "'15 9 * * 0,3'", "'30 9 * * 0-5'", "'20 8 * * 0'", "cron.schedule('0 9 * * *', ", "'10 9-21 * * *'"])
    ok('ה-cron הישן חסום: ' + cr, /MORNING_MERGED\(\)/.test(lineOf('cron.schedule(' + cr.replace(/^cron\.schedule\(/, '').replace(/, $/, ''))))
  ok('השלמת digest חסומה', /\['digest'.*MORNING_MERGED\(\)\]/.test(src)); ok('השלמת mornagent חסומה', /\['mornagent'.*MORNING_MERGED\(\)\]/.test(src))
  ok('הבוקר של המוח חסום ב-cron', /'digest', true, \{ skip: \(\) => MORNING_MERGED\(\) \}/.test(src))
  ok('השלמה להודעה המאוחדת', /\['morning', morning\.AT, morning\.UNTIL, morning\.DAYS/.test(src))
  const adv = fs.readFileSync(path.join(__dirname, '..', 'advisor-bots.js'), 'utf8')
  for (const k of ['story', 'daily', 'morning']) ok('יועץ חסום: ' + k, new RegExp("if \\(!mm\\(\\)\\) run\\('" + k + "'\\)").test(adv))
  // scheduleRoutine אמיתי: skip חוסם את ה-cron אבל לא את ההרצה הידנית/ההשלמה
  const sr = src.slice(src.indexOf('const ROUTINES = {}'), src.indexOf('// ── השלמת משימות'))
  const crons = [], asked = []
  const fn = new Function('cron', 'config', 'clientReady', 'resetSession', 'askBrain', 'runActions', 'client', 'toWhatsApp', 'markRan', sr + '; return { ROUTINES, scheduleRoutine }')
  const env = fn({ schedule: (e, f) => crons.push(f) }, { owner: 'o' }, true, () => {}, async (p) => { asked.push(p); return 'x' }, async (a) => ({ text: a, notes: [] }), { sendMessage: async () => {} }, (t) => t, () => {})
  let merged = true; env.scheduleRoutine('0 9 * * *', 'בוקר', 'digest', true, { skip: () => merged })
  await crons[0](); eq('cron חסום', asked.length, 0)
  await env.ROUTINES.digest(); eq('ידני עובד', asked.length, 1)
  merged = false; await crons[0](); eq('בשבת / כבוי — ה-cron שולח', asked.length, 2)
  // כיבוי בקובץ
  eq('ימים: ראשון–שישי', [0, 1, 2, 3, 4, 5, 6].map((d) => morning.merged(d)), [true, true, true, true, true, true, false])
  const flagExisted = fs.existsSync(morning.OFF_FLAG)
  if (!flagExisted) { fs.writeFileSync(morning.OFF_FLAG, ''); eq('morning-off.flag מכבה', morning.merged(1), false); fs.rmSync(morning.OFF_FLAG) }

  // ── סוכן הבוקר כסעיף: שאלה בסוף, ותשובה "א" עדיין מזוהה (לפי המצב, לא לפי מזהה הודעה) ──
  const ma = require('../morning-agent')
  global.fetch = async (u, o) => { const b = JSON.parse(o.body); const R = { dashboardApprovals: [{ kind: 'msg', name: 'דני כהן', why: 'לא נשקל 4 ימים', risk: 'red', wa: 'https://wa.me/972521234567', text: 'היי דני, מה עם השקילה?' }],
      dashboardAppRollout: [{ name: 'דני כהן', seen: '2026-11-20', days: 1 }, { name: 'רונית לוי', seen: '2026-11-20', days: 5 }], dashboardList: { clients: [{ name: 'דני כהן', phone: '0521234567' }, { name: 'רונית לוי', phone: '0527654321' }] } }
    return { json: async () => ({ ok: true, r: R[b.fn] }) } }
  ma.init({ client: { sendMessage: async () => {} }, config: { owner: 'o' }, toWhatsApp: (t) => t, ready: () => true })
  const sec = await ma.section()
  ok('סעיף שאלה', sec && sec.question === true); eq('שמות', sec.names, ['רונית', 'דני'])
  eq('לפני השליחה — אין מצב', ma.isReply('א'), false)
  sec.before(); eq('אחרי — "א" מזוהה', ma.isReply('א'), true); eq('"הכל" מזוהה', ma.isReply('הכל'), true)
  sec.undo(); eq('נכשל — נסגר', ma.isReply('א'), false)

  // ── אישורים שמחכים יום (blood-gate) כסעיף: מסומן "הוזכר" רק אחרי השליחה ──
  fs.writeFileSync(process.env.BLOOD_GATE_STATE, JSON.stringify({ map: { m1: { k: 'blood', n: 'שני אהרוני', at: Date.now() - 30 * 3600e3 } } }))
  const bg = require('../blood-gate')({ client: { sendMessage: async () => {} }, config: { owner: 'o' }, coachApi: async () => ({ bloodPending: true }), toWhatsApp: (t) => t, ready: () => true })
  const bs = await bg.remindSection(); ok('יש סעיף', bs && bs.question && /בדיקות שני כן/.test(bs.lines[0]))
  bs.after(); eq('אחרי שליחה — לא שוב', await bg.remindSection(), null)

  // ── ערב: "פתוח להיום" ──
  const now = Date.parse('2026-11-29T19:00:00Z') // 21:00 בישראל
  const clients = [{ name: 'דני כהן', status: 'פעיל', phone: '0521234567' }, { name: 'שני אהרוני', status: 'פעיל', phone: '0529999999' }, { name: 'אבא', status: 'פעיל', phone: '0521111111' },
    { name: 'עידו פארחן', status: 'פעיל', phone: '0532723375' }, { name: 'מור דומני', status: 'פעיל', phone: '0548888888' }, { name: 'ישן', status: 'הסתיים', phone: '0547777777' }]
  const waiting = [
    { chat_jid: '1@lid', phone: '972521234567', content: 'אפשר להחליף את ארוחת הערב בשקשוקה היום?', timestamp: '2026-11-29 18:00:00+02:00' }, // 3 שעות, לא נענה
    { chat_jid: '2@lid', phone: '972529999999', content: 'שלחתי תמונה', timestamp: '2026-11-29 20:20:00+02:00' }, // 40 דקות
    { chat_jid: '3@lid', phone: '972521111111', content: 'מה נשמע', timestamp: '2026-11-29 12:00:00+02:00' }, // משפחה
    { chat_jid: '219331313016850@lid', phone: '', content: 'מה עם האימון', timestamp: '2026-11-29 15:00:00+02:00' }, // ענה דרך הגשר
    { chat_jid: '5@lid', phone: '972548888888', content: 'תודה', timestamp: '2026-11-28 22:00:00+02:00' }, // אתמול
    { chat_jid: '6@lid', phone: '972500000000', content: 'כמה עולה ליווי', timestamp: '2026-11-29 19:00:00+02:00' }, // ליד, לא בלוח
    { chat_jid: '7@lid', phone: '972547777777', content: 'היי', timestamp: '2026-11-29 19:00:00+02:00' }] // הסתיים
  const sentLog = [{ at: '2026-11-29T13:30:00.000Z', name: 'עידו פארחן', chat_jid: '219331313016850@lid', jid: '972532723375@s.whatsapp.net', text: 'אחי' }]
  const ev = morning.openToday({ waiting, sent: sentLog, clients, tags: { 'אבא': ['משפחה'] }, pending: 3, now })
  ok('כותרת', ev.startsWith('*פתוח להיום*'))
  ok('דני, 3 שעות, 6 מילים', ev.includes('דני, 3 שעות: "אפשר להחליף את ארוחת הערב בשקשוקה..."'))
  ok('שני, 40 דקות', ev.includes('שני, 40 דקות: "שלחתי תמונה"'))
  ok('בלי משפחה / ליד / אתמול / הסתיים', !/אבא|ליווי|מור|ישן/.test(ev))
  ok('מי שנענה דרך הגשר (sent-log) לא מופיע', !/עידו/.test(ev))
  ok('טיוטות בתור', ev.includes('3 טיוטות מחכות לאישור בתור.'))
  ok('סדר: מי שמחכה הכי הרבה קודם', ev.indexOf('דני') < ev.indexOf('שני'))
  ok('בלי סימני לוכסן מגדר', !/\/ה|\/ת/.test(ev))
  eq('אין כלום — שורה רגועה אחת', morning.openToday({ waiting: [], clients, now }), 'אף אחד מהמתאמנים לא מחכה לתשובה, הכל סגור להיום.')
  eq('טיוטה אחת', morning.openToday({ pending: 1, now }), '*פתוח להיום*\nטיוטה אחת מחכה לאישור בתור.')
  const evening = 'ערב טוב אביאל\n\n*מחר:* 09:00 מור\n\nאיך היה היום מ-1 עד 10, משהו לרשום?\n\nלילה טוב'
  const eveMsg = morning.insertBeforeQuestion(evening, ev)
  ok('לפני השאלה האחת', eveMsg.indexOf('*פתוח להיום*') < eveMsg.indexOf('איך היה היום') && eveMsg.indexOf('*מחר:*') < eveMsg.indexOf('*פתוח להיום*'))
  eq('שאלה אחת בלבד', (eveMsg.match(/\?/g) || []).length, (evening.match(/\?/g) || []).length)
  eq('בלי שאלה — בסוף', morning.insertBeforeQuestion('ערב טוב', 'X'), 'ערב טוב\n\nX')
  if (SHOW) console.log('\n--- בוקר ---\n' + coachMsg + "\n\n--- ערב ---\n" + eveMsg + '\n')

  fs.rmSync(TMP, { recursive: true, force: true })
  console.log(fail ? `${fail} בדיקות הודעת הבוקר נכשלו` : 'בדיקות הודעת הבוקר והערב עברו'); process.exit(fail ? 1 : 0)
})().catch((e) => { console.error(e); process.exit(1) })
