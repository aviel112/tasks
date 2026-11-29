// 29.11.26 (אביאל: "את שולחת לי כמה הודעות יחד ואז אני לא יודע על מה לענות"): בכל רגע דבר אחד לענות עליו.
// מריץ את הקוד האמיתי מ-index.js (עטיפת השליחה + תור הטיוטות) עם תחליפים: הודעה אוטומטית בזמן שטיוטה מוצגת מחכה,
// יוצאת מיד אחרי שאביאל טיפל (כמה יחד = הודעה אחת), דחוף יוצא מיד, תשובה לפקודה שלו יוצאת מיד, ושאלה אוטומטית חוסמת את הטיוטה הבאה.
const fs = require('fs'), os = require('os'), path = require('path')
const { AsyncLocalStorage } = require('async_hooks')
const H = require('../hold')
let fail = 0; const eq = (n, g, w) => { if (JSON.stringify(g) !== JSON.stringify(w)) { fail++; console.log('FAIL', n, '\n  got ', JSON.stringify(g), '\n  want', JSON.stringify(w)) } }

// סיווג
eq('סיווג: דחוף', H.classify('​*דחוף · שון*\nכתב/ה משהו שנשמע כמו מצוקה'), 'urgent')
eq('סיווג: אישור תשלום', H.classify('*יאן שלח/ה אישור תשלום: 600 ₪*'), 'urgent')
eq('סיווג: מפסיק', H.classify('*עומר כתב/ה שמפסיק/ה*\n*1* להעביר'), 'urgent')
eq('סיווג: שאלה', H.classify('*תמונות חדשות · שני*\nתענה במספרים שאתה רוצה'), 'answer')
eq('סיווג: מחכה לאישור', H.classify('*מחכה לאישור שלך כבר יום (3)*\n• הצעה ללאון (מאתמול). לענות במספר בציטוט על ההודעה שלה'), 'answer')
eq('סיווג: מידע', H.classify('*שקטים יומיים ומעלה*\nיהלי (12 ימים), שחף (2 ימים)'), 'info')
eq('סיווג: סיכום בוקר', H.classify('*בוקר מתאמנים · יום ראשון 29.11*\n12 מתאמנים פעילים.'), 'info')
eq('סיווג: ארוחה (ציטוט, לא חוסם)', H.classify('*שני* · ארוחת בוקר 08:10\nביצים\n\nלענות "כן" = מאשר · או לענות עם תיקון', true), 'solo')
eq('סיווג: תמונה בלי שאלה', H.classify('לפני / אחרי · שני · 30 ימים', true), 'solo')

const src = fs.readFileSync(path.join(__dirname, '..', 'index.js'), 'utf8')
const wrap = src.slice(src.indexOf('let ROUTE_REPLY'), src.indexOf('// ── פעולות אמיתיות')).replace("require('./hold')", "require('../hold')")
const dq = src.slice(src.indexOf('const DQ_PATH'), src.indexOf('setInterval(draftQueueTick')).replace('const DQ_PATH', 'var DQ_PATH')
if (!wrap.includes('HOLD.hold') || !dq.includes('HOLD.release')) { console.log('FAIL לא מצאתי את קוד ההמתנה ב-index.js'); process.exit(1) }

async function scenario(D, fn) {
  const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), 'burst-')), out = []
  const COACH = 'COACH@g.us', config = { owner: 'OWN' }, clientReady = true, BOT_MARK = '​'
  const toWhatsApp = (t) => BOT_MARK + t, offerDraft = () => {}
  const drafts = { get: (i) => D[i] || null, remove: (i) => { delete D[i] }, touch() {}, setAlertMsgId() {}, recentSent: () => [],
    editLine: async (d) => (d && d.phone ? 'לערוך ולשלוח בעצמך: https://wa.me/' + d.phone + '?text=' + encodeURIComponent(d.text) : '') }
  const biz = { lastMessage: async () => null, phoneForChat: async () => '' }
  const routes = { gidFor: (c) => (c === 'coach' ? COACH : ''), catOf: (g) => (g === COACH ? 'coach' : null), classify: () => 'coach', fallback: () => 'coach' }
  const CHAT_ALS = new AsyncLocalStorage(), RECENT_AUTO = [], coachApi = async () => ({ clients: [] })
  let LAST_SAY = { dest: '', at: 0 }, LAST_AUTO_CAT = { cat: '', at: 0 }, UPD_UNTIL = 0; const updGid = () => ''
  const client = { sendMessage: async (to, t, o) => { const s = typeof t === 'string' ? t : 'IMG:' + ((o && o.caption) || ''); out.push(s.replace(/^​/, '')); return { id: { _serialized: 'm' + out.length } } } }
  const X = eval(wrap + '\n' + dq + '\n;({ HOLD })'), HOLD = X.HOLD
  const T = (ms = 650) => new Promise((r) => setTimeout(r, ms))
  await fn({ client, draftQueuePush, draftQueueTick, HOLD, CHAT_ALS, T, out, D, ROOT, curFile: () => DQ_PATH, COACH })
}
const P = (n, ph) => ({ name: n, phone: ph, chat_jid: ph + '@lid', text: 'נוסח ל' + n })
;(async () => {
  // 1) טיוטה מוצגת → שתי הודעות מידע מחכות; אביאל מטפל → יוצאות יחד בהודעה אחת, והטיוטה הבאה לא באותה שנייה
  await scenario({ 1: P('עידן', '972501111111'), 2: P('שני', '972502222222') }, async ({ client, draftQueuePush, draftQueueTick, HOLD, T, out, D }) => {
    draftQueuePush(1, 'IDAN'); draftQueuePush(2, 'SHANI'); await T()
    eq('טיוטה ראשונה מוצגת, עם קישור לעריכה בשורה האחרונה', out.length === 1 && out[0].startsWith('IDAN') && out[0].trim().split('\n').pop().startsWith('לערוך ולשלוח בעצמך: https://wa.me/972501111111?text='), true)
    let resolved = 0
    client.sendMessage('OWN', '​*שקטים יומיים ומעלה*\nיהלי (12 ימים)').then(() => resolved++)
    client.sendMessage('OWN', '​*לא התאמנו*\nשחף: עוד לא התאמן/ה').then(() => resolved++)
    await T(50); eq('מידע בזמן טיוטה — מחכה', out.length, 1); eq('נשמר בקובץ למקרה של אתחול', HOLD.size(), 2)
    client.sendMessage('OWN', '​*דחוף · שון*\nכתב/ה משהו שנשמע כמו מצוקה'); await T(50)
    eq('דחוף יוצא מיד', out[1].startsWith('*דחוף'), true)
    delete D[1]; await draftQueueTick(); await T(50)
    eq('אחרי שטיפל: המידע יצא בהודעה אחת, בלי הטיוטה הבאה', out.slice(2), ['*שקטים יומיים ומעלה*\nיהלי (12 ימים)\n\n*לא התאמנו*\nשחף: עוד לא התאמן/ה'])
    eq('מי ששלח קיבל תשובה', resolved, 2)
  })
  // 2) רווח אחרי שחרור עובר → הטיוטה הבאה. תשובה לפקודה של אביאל (chat) יוצאת מיד גם כשיש טיוטה
  await scenario({ 1: P('עידן', '972501111111'), 2: P('שני', '972502222222') }, async ({ client, draftQueuePush, draftQueueTick, HOLD, CHAT_ALS, T, out, D }) => {
    draftQueuePush(1, 'IDAN'); draftQueuePush(2, 'SHANI'); await T()
    await CHAT_ALS.run({ chat: true }, () => client.sendMessage('OWN', '​נשלח לעידן.'))
    eq('תשובה לפקודה שלו — מיד', out[1], 'נשלח לעידן.')
    client.sendMessage('OWN', '​*שקטים*\nיהלי'); await T(50); delete D[1]; await draftQueueTick()
    eq('שחרור', out[2], '*שקטים*\nיהלי'); await draftQueueTick(); eq('לא מציג טיוטה באותו רגע', out.length, 3)
    const st = HOLD._state(); eq('יש רווח', st.gapUntil > Date.now(), true)
  })
  // 3) שאלה אוטומטית (תמונות, תענה במספרים) — יוצאת לבד, והטיוטה הבאה מחכה עד שאביאל כותב משהו
  await scenario({ 2: P('שני', '972502222222') }, async ({ client, draftQueuePush, draftQueueTick, HOLD, T, out }) => {
    await client.sendMessage('OWN', '​*תמונות חדשות · עידו*\n*1* · יותר גב\n\nתענה במספרים שאתה רוצה')
    draftQueuePush(2, 'SHANI'); await T(); eq('שאלה פתוחה — הטיוטה מחכה', out.length, 1)
    client.sendMessage('OWN', '​*מחכה לאישור שלך כבר יום (1)*\n• הצעה ללאון. לענות במספר בציטוט'); await T(50)
    eq('שאלה שנייה מחכה לראשונה', out.length, 1)
    HOLD.ownerWrote(); await draftQueueTick(); await T(50)
    eq('אביאל ענה → השאלה הבאה יוצאת לבד', out.slice(1), ['*מחכה לאישור שלך כבר יום (1)*\n• הצעה ללאון. לענות במספר בציטוט'])
    await draftQueueTick(); eq('והטיוטה עדיין מחכה לתשובה עליה', out.length, 2)
  })
  // 4) 15 דקות בלי תגובה על הטיוטה → מה שחיכה יוצא (לא נתקע לנצח)
  await scenario({ 1: P('עידן', '972501111111'), 2: P('שני', '972502222222') }, async ({ client, draftQueuePush, draftQueueTick, T, out, curFile }) => {
    draftQueuePush(1, 'IDAN'); draftQueuePush(2, 'SHANI'); await T()
    client.sendMessage('OWN', '​*בוקר מתאמנים*\nאף אחד לא נעלם.'); await T(50); eq('מחכה', out.length, 1)
    const q = JSON.parse(fs.readFileSync(curFile())); q.curAt = Date.now() - 16 * 60e3; fs.writeFileSync(curFile(), JSON.stringify(q)); await draftQueueTick()
    eq('אחרי 15 דק׳ — המידע יוצא', out[1], '*בוקר מתאמנים*\nאף אחד לא נעלם.')
  })
  // 5) אתחול באמצע: מה שחיכה נשמר בקובץ ונקרא פעם אחת
  { const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'hl-')), 'held.json'), h1 = H.createHold({ file: f })
    h1.hold('info', '​*שקטים*\nיהלי', async () => null); h1.hold('solo', '', async () => null)
    const h2 = H.createHold({ file: f }); eq('אחרי אתחול: רק הטקסט חוזר', h2.leftovers().map((x) => x.text), ['​*שקטים*\nיהלי']); eq('ונקרא פעם אחת', h2.leftovers(), []) }
  console.log(fail ? `${fail} בדיקות הודעות-יחד נכשלו` : 'בדיקות הודעות-יחד עברו'); process.exit(fail ? 1 : 0)
})()
