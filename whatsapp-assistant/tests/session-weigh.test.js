// 29.11.26: "שון התאמן איתי" / "שון שקילה 92.1" — רישום בשם המתאמן; לא לחטוף פקודות אחרות
const c = require('../coach-cmd'); c._setNames(['שון', 'לאון', 'שני'], ['שון', 'לאון', 'שני אהרוני'])
let fail = 0; const eq = (n, g, w) => { if (JSON.stringify(g) !== JSON.stringify(w)) { fail++; console.log('FAIL', n, JSON.stringify(g), '≠', JSON.stringify(w)) } }
const day = (b) => new Date(Date.now() - b * 864e5).toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' })
const L = (t) => { const r = c._localCmd(t); return r ? [r.action, r.name, r.day, r.kg || null] : null }
eq('התאמן איתי', L('שון התאמן איתי'), ['session', 'שון', day(0), null])
eq('אתמול', L('שון התאמן איתי אתמול'), ['session', 'שון', day(1), null])
eq('נקבה', L('שני התאמנה איתי'), ['session', 'שני אהרוני', day(0), null])
eq('שקילה עם נקודה לא נחשבת תאריך', L('שון שקילה 92.1'), ['weigh', 'שון', day(0), 92.1])
eq('פסיק', L('שון שקילה 92,4 אתמול'), ['weigh', 'שון', day(1), 92.4])
eq('מספר לפני', L('לאון 75.3 שקילה'), ['weigh', 'לאון', day(0), 75.3])
eq('נשקלה', L('שני נשקלה 54.2'), ['weigh', 'שני אהרוני', day(0), 54.2])
eq('לא פקודת יעד', L('שון יעד 12000 צעדים'), null)
eq('משקל לא סביר', L('שון 900 שקילה'), null)
eq('בלי שם', L('התאמן איתי'), null)
eq('מועמד', c.isCandidate('שון שקילה 92.1'), true)
eq('לא מועמד בלי שם', c.isCandidate('שקילה 92.1'), false)
console.log(fail ? `${fail} בדיקות אימון/שקילה נכשלו` : 'בדיקות אימון משותף ושקילה עברו'); process.exit(fail ? 1 : 0)
