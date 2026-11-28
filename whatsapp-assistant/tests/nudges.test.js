// 22.11.26: צעדים בערב / לא נכנס / בדיקות דם / תמונות — מתי כן ומתי לא
const fs = require('fs'), path = require('path')
const ST = path.join(__dirname, '..', 'care-state.json'), bk = fs.existsSync(ST) ? fs.readFileSync(ST) : null
const care = require('../care')
let fail = 0; const eq = (n, g, w) => { if (JSON.stringify(g) !== JSON.stringify(w)) { fail++; console.log('FAIL', n, JSON.stringify(g), '≠', JSON.stringify(w)) } }
;(async () => {
  let today = '2026-11-22', made = [], inbound = []
  const C = [{ name: 'דני כהן', status: 'פעיל', phone: '0521234567', start: '2026-11-10', seen: {} }, { name: 'רוני לוי', status: 'פעיל', phone: '0522222222', start: '2026-11-19', seen: { d: '2026-11-20', at: 1 } }, { name: 'אבא', status: 'פעיל', phone: '0521111111', start: '2026-11-10', seen: {} }]
  const cards = { 'דני כהן': { token: 'a', feat: { eff: { vit: true } }, ba: [] }, 'רוני לוי': { token: 'b', bloodFile: 'x', ba: [1] }, 'אבא': { token: 'c' } }
  // 28.11.26: הנתונים מהלוח בלבד — דופק (צעדים היום), יעד צעדים, מצב תמונות. dataOf לא קיים יותר: אם מישהו קורא לו, הבדיקה נופלת
  const pulse = { 'דני כהן': { stepsT: 3000 }, 'רוני לוי': { stepsT: 7000 }, 'אבא': { stepsT: 100 } }, goals = { 'דני כהן': 8000, 'רוני לוי': 8000, 'אבא': 8000 }
  const photos = [{ name: 'דני כהן', last: '', rem: '' }, { name: 'רוני לוי', last: '2026-11-20', rem: '' }, { name: 'אבא', last: '', rem: '' }]
  care.init({ coachApi: async (fn, a) => fn === 'dashboardList' ? { clients: C } : fn === 'dashboardTagsAll' ? { 'אבא': ['משפחה'] } : fn === 'dashboardClientCard' ? cards[a[0]] : fn === 'dashboardAppLink' ? { link: 'L' }
      : fn === 'dashboardPulse' ? pulse : fn === 'dashboardStepsGoal' ? (a[1] === null ? { n: goals[a[0]] || 0, sug: 0 } : (() => { throw new Error('אסור לשנות יעד צעדים מכאן') })()) : fn === 'dashboardPhotoStatus' ? photos : null,
    dataOf: async () => { fail++; console.log('FAIL נקרא dataOf (מסמן כניסה לאפליקציה)'); return null }, planOf: async () => null, alertWithDraft: async (o) => { made.push(o.title + ':' + o.who.display); return 7 }, drafts: { pendingForPerson: () => [], sentFor: () => [] },
    biz: { chatForPhone: async () => null, inboundSince: async () => inbound }, today: () => today, log() {} })
  try { fs.unlinkSync(ST) } catch {}
  await care.stepsPush(); eq('צעדים: רק מי שרחוק מהיעד, בלי משפחה', made, ['צעדים:דני כהן'])
  made = []; await care.stepsPush(); eq('צעדים: לא פעמיים ביום', made, [])
  made = []; today = '2026-11-23'; pulse['דני כהן'].stepsT = 1000; await care.stepsPush(); eq('צעדים: פעם שנייה בשבוע', made, ['צעדים:דני כהן'])
  made = []; today = '2026-11-24'; await care.stepsPush(); eq('צעדים: לא שלישית באותו שבוע', made, [])
  made = []; today = '2026-11-25'; pulse['דני כהן'].stepsT = null; inbound = []; fs.unlinkSync(ST); await care.stepsPush(); eq('צעדים: לא רשם היום = לא יודעים', made, [])
  made = []; today = '2026-11-12'; await care.notOpened(); eq('לא נכנס: יומיים מההתחלה', made, ['לא נכנס לאפליקציה:דני כהן'])
  made = []; today = '2026-11-14'; await care.notOpened(); eq('לא נכנס: לא לפני 4 ימים', made, [])
  made = []; today = '2026-11-16'; await care.notOpened(); eq('לא נכנס: פעם שנייה', made, ['לא נכנס לאפליקציה:דני כהן'])
  made = []; today = '2026-11-21'; await care.notOpened(); eq('לא נכנס: לא יותר מפעמיים', made, [])
  made = []; today = '2026-11-22'; await care.bloodNag(); eq('דם: רק מי שלא שלח, 7+ ימים', made, ['בדיקות דם:דני כהן'])
  made = []; today = '2026-11-24'; await care.bloodNag(); eq('דם: לא לפני 4 ימים', made, [])
  made = []; today = '2026-11-26'; inbound = [1]; await care.bloodNag(); eq('דם: לא כשכבר דיברו היום', made, [])
  made = []; inbound = []; await care.bloodNag(); eq('דם: אחרי 4 ימים', made, ['בדיקות דם:דני כהן'])
  // תמונות: דני התחיל ב-10.11 בלי תמונות → הזמן מגיע ב-11.11; מתריעים אחרי 3 ימים, פעם אחת לסבב. רוני העלה ב-20.11 → רק מ-20.12
  made = []; today = '2026-11-12'; await care.photosNag(); eq('תמונות: פחות מ-3 ימים', made, [])
  made = []; today = '2026-11-14'; await care.photosNag(); eq('תמונות: אחרי 3 ימים', made, ['תמונות:דני כהן'])
  made = []; today = '2026-11-15'; await care.photosNag(); eq('תמונות: פעם אחת לכל סבב', made, [])
  photos[0].last = '2026-11-16'; made = []; today = '2026-12-15'; await care.photosNag(); eq('תמונות: הועלו, עוד לא עבר חודש', made, [])
  made = []; today = '2026-12-19'; await care.photosNag(); eq('תמונות: סבב חדש, 3 ימים אחרי חודש', made, ['תמונות:דני כהן'])
  made = []; today = '2026-12-23'; await care.photosNag(); eq('תמונות: רוני, 3 ימים אחרי חודש מהתמונה שלו', made, ['תמונות:רוני לוי'])
  care.closeTopic('רוני לוי', 'photos'); photos[1].last = '2026-12-24'; made = []; today = '2027-01-27'; await care.photosNag(); eq('תמונות: סגירה ידנית לא חוסמת את הסבב הבא; דני בלי תמונה חדשה לא מקבל שוב', made, ['תמונות:רוני לוי'])
  if (bk) fs.writeFileSync(ST, bk); else try { fs.unlinkSync(ST) } catch {}
  console.log(fail ? `${fail} בדיקות דחיפות נכשלו` : 'בדיקות הדחיפות עברו'); process.exit(fail ? 1 : 0)
})()
