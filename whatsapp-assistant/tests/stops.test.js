// 26.11.26: מתאמן שמפסיק / בהפסקה / כבר עשה → עוצרים אוטומציות. סבב הודעות — רק מי שיש סיבה
const fs = require('fs'), path = require('path'), stops = require('../stops'), care = require('../care')
const P = stops._path, bk = fs.existsSync(P) ? fs.readFileSync(P) : null
const CS = path.join(__dirname, '..', 'care-state.json'), cbk = fs.existsSync(CS) ? fs.readFileSync(CS) : null
let fail = 0; const eq = (n, g, w) => { if (JSON.stringify(g) !== JSON.stringify(w)) { fail++; console.log('FAIL', n, JSON.stringify(g), '≠', JSON.stringify(w)) } }
;(async () => {
  // מילות טריגר
  for (const t of ['אני מפסיק את הליווי', 'לא אחדש החודש', 'תפסיק לשלוח לי הודעות', 'אני בחו"ל עד ה-5', 'שלחתי את הבדיקות אתמול', 'כבר העליתי']) eq('טריגר: ' + t, stops.STOP_RE.test(t), true)
  for (const t of ['מה אוכלים בערב?', 'עשיתי 10 אלף צעדים', 'תודה רבה']) eq('לא טריגר: ' + t, stops.STOP_RE.test(t), false)
  // סיווג (מוח מדומה)
  const ask = (o) => async () => JSON.stringify(o)
  eq('none בלי טריגר (בלי קריאה למוח)', (await stops.classify('מה שלומך', async () => { throw new Error('לא אמור') })).kind, 'none')
  eq('quit', (await stops.classify('אני מפסיק', ask({ kind: 'quit' }), '2026-11-26')).kind, 'quit')
  eq('pause בלי תאריך = שבוע', (await stops.classify('טס לחופשה', ask({ kind: 'pause', until: '' }), '2026-11-26')).until, '2026-12-03')
  eq('pause עם תאריך', (await stops.classify('בחו"ל עד ה-5', ask({ kind: 'pause', until: '2026-12-05' }), '2026-11-26')).until, '2026-12-05')
  eq('סוג לא מוכר → none', (await stops.classify('להפסיק לאכול מתוק', ask({ kind: 'diet' }))).kind, 'none')
  eq('מוח נפל → none', (await stops.classify('אני מפסיק', async () => { throw new Error('x') })).kind, 'none')
  // השהיה ורשימה
  fs.writeFileSync(P, '{}')
  stops.pause('דני כהן', { kind: 'quit' }); stops.pause('רוני לוי', { kind: 'pause', until: '2026-11-20' })
  eq('מושהה בלי תאריך', stops.isPaused('דני כהן', '2026-11-26'), true)
  eq('הפסקה שנגמרה', stops.isPaused('רוני לוי', '2026-11-26'), false)
  const r = stops.applyList({ clients: [{ name: 'דני כהן', status: 'פעיל' }, { name: 'רוני לוי', status: 'פעיל' }, { name: 'גל', status: 'פעיל' }] })
  eq('applyList', r.clients.map((c) => c.status), ['מושהה', 'פעיל', 'פעיל'])
  eq('applyList לא נוגע במקור', r.clients.length, 3)
  eq('להחזיר', stops.unpause('דני כהן') && stops.isPaused('דני כהן'), false)
  // סגירת נושא + סבב
  fs.writeFileSync(CS, '{}')
  let made = [], today = '2026-11-26'
  care.init({
    coachApi: async (fn, a) => fn === 'dashboardList' ? stops.applyList({ clients: [{ name: 'דני כהן', status: 'פעיל', phone: '0521234567', start: '2026-11-10' }, { name: 'גל טל', status: 'פעיל', phone: '0521234568', start: '2026-11-01', seen: { d: '2026-11-26' } }, { name: 'רז אור', status: 'פעיל', phone: '0521234569', start: '2026-11-01' }] }) : fn === 'dashboardWeekFacts' ? { weighs: 3, trains: 2, food: 4, up: [] } : fn === 'dashboardTagsAll' ? {} : null,
    alertWithDraft: async (o) => { made.push(o.who.display + ': ' + o.headline); return 1 },
    drafts: { pendingForPerson: () => [], sentFor: () => [] }, biz: { chatForPhone: async () => null, inboundSince: async () => [] }, today: () => today, log() {} })
  stops.pause('רז אור', { kind: 'quit' })
  await care.roundAll(); eq('סבב: רק מי שצריך, בלי מושהה', made, ['דני כהן: עוד לא נכנס/ה לאפליקציה'])
  made = []; await care.roundAll(); eq('סבב: לא פעמיים ב-3 ימים', made, [])
  care.closeTopic('דני כהן', 'blood'); eq('סגירת בדיקות דם', JSON.parse(fs.readFileSync(CS, 'utf8')).blood['דני כהן'].n, 99)
  if (bk) fs.writeFileSync(P, bk); else fs.rmSync(P, { force: true }); if (cbk) fs.writeFileSync(CS, cbk); else fs.rmSync(CS, { force: true })
  console.log(fail ? `${fail} בדיקות עצירה נכשלו` : 'בדיקות העצירה והסבב עברו'); process.exit(fail ? 1 : 0)
})()
