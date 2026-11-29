// 29.11.26: התראות שלא מגיעות (שבועי, פעם ב-14 יום) · הודעה שלא נקראה (פעם אחת) · חלבון/קלוריות בסיכום של ראשון · חידוש 10 ימים עם מספרים
const fs = require('fs'), path = require('path')
const ST = path.join(__dirname, '..', 'care-state.json'), bk = fs.existsSync(ST) ? fs.readFileSync(ST) : null
const care = require('../care')
let fail = 0; const eq = (n, g, w) => { if (JSON.stringify(g) !== JSON.stringify(w)) { fail++; console.log('FAIL', n, '\n  got ', JSON.stringify(g), '\n  want', JSON.stringify(w)) } }
const EMOJI = /[\p{Extended_Pictographic}]/u
;(async () => {
  let today = '2026-11-30', now = Date.parse('2026-11-30T09:00:00Z'), made = []
  const seen = (w) => ({ d: '2026-11-28', at: 1, push: 0, mute: false, pushWhy: w, pushAt: '2026-11-28' })
  const C = [{ name: 'דני כהן', status: 'פעיל', phone: '0521234567', start: '2026-10-01', seen: seen('noinst') },
    { name: 'רוני לוי', status: 'פעיל', phone: '0522222222', start: '2026-10-01', seen: seen('denied') },
    { name: 'מאיה', status: 'פעיל', phone: '0523333333', start: '2026-10-01', seen: seen('on') },
    { name: 'גיל', status: 'פעיל', phone: '0524444444', start: '2026-10-01', seen: seen('oldios') },
    { name: 'טל', status: 'פעיל', phone: '0525555555', start: '2026-10-01', seen: seen('unknown') },
    { name: 'אבא', status: 'פעיל', phone: '0521111111', start: '2026-10-01', seen: seen('ask') },
    { name: 'עבר', status: 'הסתיים', phone: '0526666666', start: '2026-10-01', seen: seen('ask') }]
  const cards = {
    'דני כהן': { gender: 'גבר', inbox: { title: 'הודעה מאביאל', body: 'דני, ראיתי את השקילה. ממשיכים ככה', at: '2026-11-30T06:00:00Z' }, food: { week: { days: 5, k: 1700, p: 110 } }, track: { macros: { k: 2400, p: 170 } } },
    'רוני לוי': { gender: 'אישה', inbox: { title: 'בוקר טוב רוני', body: 'עוד לא נשקלת היום', at: '2026-11-29T06:00:00Z' }, food: { week: { days: 6, k: 2300, p: 150 } }, track: { macros: { k: 2400, p: 160 } } },
    'מאיה': { inbox: { title: 'הודעה מאביאל', body: 'מאיה, איך היה?', at: '2026-11-30T06:00:00Z', readAt: '2026-11-30T07:00:00Z' }, food: { week: { days: 2, k: 900, p: 40 } }, track: { macros: { k: 2000, p: 120 } } },
    'גיל': { inbox: { title: 'הודעה מאביאל', body: 'גיל, ישן', at: '2026-11-20T06:00:00Z' } },
    'טל': { inbox: { title: 'הודעה קולית מאביאל', body: 'הקלטה', voice: 'f1', at: '2026-11-30T06:00:00Z' }, food: { week: { days: 4, k: 2000, p: 0 } }, track: { macros: { k: 0, p: 0 } } },
    'אבא': { inbox: { title: 'הודעה מאביאל', body: 'אבא', at: '2026-11-30T06:00:00Z' } } }
  const fixed = []
  care.init({ coachApi: async (fn, a) => fn === 'dashboardList' ? { clients: C } : fn === 'dashboardTagsAll' ? { 'אבא': ['משפחה'] } : fn === 'dashboardClientCard' ? cards[a[0]] : fn === 'dashboardAppLink' ? { link: 'https://aviel.app/x' } : fn === 'dashboardWeekFacts' ? { trains: 1, weighs: 1 } : null,
    queueFixed: async (o) => { fixed.push(o); return fixed.length }, femOf: async () => null, alertWithDraft: async () => 7, drafts: { pendingForPerson: () => [], sentFor: () => [] },
    biz: { chatForPhone: async () => null, inboundSince: async () => [] }, today: () => today, now: () => now, log() {} })
  try { fs.unlinkSync(ST) } catch {}

  // ── התראות ──
  await care.pushFix()
  eq('התראות: רק מצבים שאפשר לתקן, בלי משפחה/הסתיים/on/oldios/unknown', fixed.map((x) => x.who.display), ['דני כהן', 'רוני לוי'])
  eq('לא מותקנת: ספארי ← שיתוף ← הוספה למסך הבית, עם הקישור', /ספארי/.test(fixed[0].text) && /הוספה למסך הבית/.test(fixed[0].text) && fixed[0].text.includes('https://aviel.app/x'), true)
  eq('חסומות: הגדרות ← התראות', /הגדרות ← התראות/.test(fixed[1].text), true)
  eq('הכותרת לאביאל אומרת מה התקלה', fixed[0].head(5).split('\n'), ['*דני כהן: התראות לא מגיעות* (#5)', 'האפליקציה לא מותקנת על מסך הבית (נבדק 28.11)'])
  eq('בלי אימוג׳י ובלי ספר/י', fixed.every((x) => !EMOJI.test(x.text) && !/\S\/[יה]\b/.test(x.text)), true)
  eq('כל הנוסחים קצרים ונגמרים בשאלה', Object.keys(care.PUSH_FIX).every((k) => { const t = care.PUSH_FIX[k]('דני', 'L'); return t.endsWith('?') && t.length < 330 }), true)
  fixed.length = 0; today = '2026-12-07'; await care.pushFix(); eq('התראות: לא לפני 14 יום', fixed.length, 0)
  C[0].seen = seen('on'); fixed.length = 0; today = '2026-12-14'; await care.pushFix(); eq('התראות: אחרי 14 יום — רק מי שעדיין תקוע', fixed.map((x) => x.who.display), ['רוני לוי'])
  C[0].seen = seen('wa'); fixed.length = 0; today = '2026-12-21'; await care.pushFix(); eq('התראות: תקלה חדשה אחרי 14 יום — הוראות חדשות', fixed.map((x) => [x.who.display, /וואטסאפ/.test(x.text)]), [['דני כהן', true]])

  // ── הודעה שלא נקראה ──
  fixed.length = 0; today = '2026-12-02'; now = Date.parse('2026-12-02T09:00:00Z'); await care.unreadInbox()
  eq('לא נקראה: רק הודעה של אביאל, 48+ שעות, בלי readAt, לא קולית, לא משפחה', fixed.map((x) => x.who.display), ['דני כהן'])
  eq('השאלה בדיוק לפי הפורמט', fixed[0].head(9).split('\n')[0], '*דני* עוד לא קרא את ההודעה מ-30.11: "הודעה מאביאל". לשלוח לו בוואטסאפ? *1* כן · *2* לא (#9)')
  eq('הטיוטה = ההודעה עצמה, 1/2', [fixed[0].text, fixed[0].yesNo], ['דני, ראיתי את השקילה. ממשיכים ככה', true])
  fixed.length = 0; await care.unreadInbox(); eq('לא נקראה: פעם אחת לכל הודעה', fixed.length, 0)
  cards['אבא'].inbox.at = '2026-11-28T06:00:00Z'; cards['גיל'].inbox = { title: 'הודעה מאביאל', body: 'ישנה', at: '2026-11-28T06:00:00Z' }; C[3].seen = seen('on'); await care.unreadInbox(); eq('לפני שהאפליקציה דיווחה "נקרא" (29.11) — לא שואלים', fixed.length, 0)
  cards['מאיה'].inbox = { title: 'הודעה מאביאל', body: 'חדשה', at: '2026-12-01T06:00:00Z' }; await care.unreadInbox(); eq('לא נקראה: פחות מ-48 שעות — מחכים', fixed.length, 0)

  // ── סיכום בוקר: חלבון / קלוריות, רק בראשון ──
  today = '2026-11-29'; let b = await care.morningBrief()
  eq('ראשון: שורת חלבון וקלוריות', b.split('\n').pop(), 'חלבון נמוך: דני (110 מתוך 170) · קלוריות רחוקות מהיעד: דני (1,700 מתוך 2,400).')
  today = '2026-11-30'; b = await care.morningBrief(); eq('לא בשני', /חלבון נמוך/.test(b), false)
  cards['דני כהן'].food.week = { days: 5, k: 2300, p: 160 }; today = '2026-11-29'; b = await care.morningBrief(); eq('אין אף אחד — בלי שורה', /חלבון|קלוריות/.test(b), false)

  // ── חידוש 10 ימים ──
  const adv = require('../advisor-bots')
  eq('חלון: 9–11 ימים', [12, 11, 10, 9, 8].map((d) => adv.renewalStage(d, {})), [null, 'd10', 'd10', 'd10', null])
  eq('קיבל/ה כבר את ה-14 הישנה — לא שוב ב-10', adv.renewalStage(10, { d14: 'x' }), null)
  eq('אחרי ה-10 — בלי "ממשיכים או עוצרים" של 7', adv.renewalStage(6, { d10: '2026-11-20' }), null)
  eq('ה-10 דולגה (יתרה) — ה-7 כן', adv.renewalStage(6, { d10: 'skip-balance' }), 'd7')
  eq('3 ו-0 נשארים', [adv.renewalStage(3, { d10: 'x' }), adv.renewalStage(0, { d10: 'x' })], ['d3', 'd0'])
  const pr = adv.renewalProgress({ first: 88.4, last: 84.1, goal: 'ירידה', lifts: [{ ex: 'סקוואט', first: 40, best: 70, n: 8 }, { ex: 'חתירה', first: 30, best: 35, n: 4 }, { ex: 'פולי', first: 20, best: 20, n: 3 }],
    measures: { labels: ['בטן', 'ירך'], rows: [{ date: '1/10', vals: [92, 60] }, { date: '25/11', vals: [87, 59] }] } })
  eq('התקדמות: משקל, כוח, מדידה', pr.lines, ['משקל: 88.4 → 84.1 ק״ג (ירד 4.3, המטרה ירידה)', 'כוח: סקוואט 40 → 70 ק״ג (עלה/תה במשקל ב-2 תרגילים)', 'מדידה: בטן 92 → 87 ס״מ (1/10 מול 25/11)'])
  const ask = adv.renewalAsk({ name: 'דני כהן', end: new Date('2026-12-10T12:00:00Z') }, 9, pr)
  eq('ההודעה נפתחת בהתקדמות ומבקשת לדבר, בלי מחיר', [ask.startsWith('דני, 9 שבועות ביחד: ירדת 4.3 ק״ג'), /₪|מחיר|\d{3} לחודש/.test(ask), ask.endsWith('?')], [true, false, true])
  eq('בלי נתונים — בלי להמציא', adv.renewalProgress({}).lines, [])

  if (bk) fs.writeFileSync(ST, bk); else try { fs.unlinkSync(ST) } catch {}
  console.log(fail ? `${fail} בדיקות מעקב נכשלו` : 'בדיקות המעקב עברו'); process.exit(fail ? 1 : 0)
})()
