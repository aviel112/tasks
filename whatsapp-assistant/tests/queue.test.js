// 22.11.26: תור הטיוטות — אחת בכל פעם, לקוח קודם, "הבא", אחרון, אותו יום → מחר. מריץ את הקוד האמיתי מ-index.js עם תחליפים
const fs = require('fs'), os = require('os'), path = require('path')
const src = fs.readFileSync(path.join(__dirname, '..', 'index.js'), 'utf8')
const code = src.slice(src.indexOf('const DQ_PATH'), src.indexOf('setInterval(draftQueueTick')).replace('const DQ_PATH', 'var DQ_PATH')
let fail = 0; const eq = (n, g, w) => { if (JSON.stringify(g) !== JSON.stringify(w)) { fail++; console.log('FAIL', n, '\n  got ', JSON.stringify(g), '\n  want', JSON.stringify(w)) } }
async function scenario(D, SENT, fn) {
  const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), 'dq-')), out = []
  const drafts = { get: (i) => D[i] || null, remove: (i) => { delete D[i] }, touch() {}, setAlertMsgId() {}, recentSent: () => SENT }
  const biz = { lastMessage: async () => null }, config = { owner: 'OWN' }, clientReady = true, toWhatsApp = (t) => t, offerDraft = () => {}
  const client = { sendMessage: async (to, t) => { out.push(t.split('\n')[0]); return { id: { _serialized: 'm' } } } }
  eval(code)
  globalThis.DQ_FILE = () => DQ_PATH
  const T = () => new Promise((r) => setTimeout(r, 650))
  await fn({ draftQueuePush, draftQueueTick, draftQueueSkip, T, out, D, SENT })
}
const DQ_FILE = () => globalThis.DQ_FILE()
const P = (n, ph, extra) => ({ name: n, phone: ph, chat_jid: ph + '@lid', ...extra })
;(async () => {
  await scenario({ 1: P('א', '1'), 2: P('ב', '2'), 3: P('ג', '3', { clientText: 'היי' }) }, [], async ({ draftQueuePush, draftQueueTick, T, out, D }) => {
    draftQueuePush(1, 'A'); draftQueuePush(2, 'B'); await T(); draftQueuePush(3, 'C', 'OWN', true); await T()
    eq('אחת בכל פעם', out, ['A']); delete D[1]; await draftQueueTick(); eq('לקוח שכתב קודם', out, ['A', 'C']); delete D[3]; await draftQueueTick(); eq('ואז הבוט', out, ['A', 'C', 'B'])
  })
  await scenario({ 1: P('א', '1'), 2: P('ב', '2') }, [], async ({ draftQueuePush, draftQueueTick, draftQueueSkip, T, out, D }) => {
    draftQueuePush(1, 'A'); draftQueuePush(2, 'B'); await T(); draftQueueSkip(); await T(); eq('הבא מדלג', out, ['A', 'B'])
    delete D[2]; await draftQueueTick(); eq('המדולגת חוזרת בסוף', out, ['A', 'B', 'A'])
    draftQueueSkip(); await T(); eq('הבא על האחרון = הודעה, לא חזרה', out, ['A', 'B', 'A', 'זה האחרון בתור להיום. אפשר לענות עליו, או *לא* כדי לבטל.'])
  })
  // 28.11.26: טיוטה מתוזמנת — לא מוצגת לפני הזמן; כשהגיע הזמן מוצגת גם אם כבר נשלחה לו הודעה היום (keep)
  await scenario({ 1: P('עידן', '7'), 2: P('שון', '8') }, [{ at: new Date().toISOString(), chat_jid: '7@lid', jid: '7' }], async ({ draftQueuePush, draftQueueTick, T, out, D }) => {
    draftQueuePush(1, 'SCHED', 'OWN', false, null, Date.now() + 3600e3, true); await T(); eq('מתוזמנת לעתיד — לא מוצגת', out, [])
    draftQueuePush(2, 'NOW'); await T(); eq('רגילה מוצגת, המתוזמנת מחכה', out, ['NOW']); eq('המתוזמנת נשמרה בתור', JSON.parse(fs.readFileSync(DQ_FILE(), 'utf8')).items.map((x) => [x.id, !!x.keep, x.notBefore > Date.now()]), [[1, true, true]])
  })
  await scenario({ 1: P('עידן', '7') }, [{ at: new Date().toISOString(), chat_jid: '7@lid', jid: '7' }], async ({ draftQueuePush, T, out, D }) => {
    draftQueuePush(1, 'SCHED', 'OWN', false, null, Date.now() - 1000, true); await T(); eq('מתוזמנת שהגיע זמנה — מוצגת גם אם נשלחה לו הודעה היום', out, ['SCHED']); eq('ולא נמחקה', !!D[1], true)
  })
  const today = new Date().toISOString()
  await scenario({ 1: P('אודליה', '1'), 2: P('אודליה', '1'), 3: P('לאון', '2', { clientText: 'שאלה' }) }, [{ at: today, chat_jid: '2@lid', jid: '2' }], async ({ draftQueuePush, draftQueueTick, T, out, D, SENT }) => {
    draftQueuePush(1, 'O1'); draftQueuePush(2, 'O2'); draftQueuePush(3, 'L-reply'); await T()
    SENT.push({ at: today, chat_jid: '1@lid', jid: '1' }); delete D[1]; await draftQueueTick()
    eq('שנייה לאותו אדם באותו יום → למחר; תשובה ללקוח לא נדחית', out, ['O1', 'L-reply']); eq('נשמרה (לא נמחקה)', !!D[2], true)
  })
  await scenario({ 1: P('עידן', '1'), 2: P('עידו', '2') }, [], async ({ draftQueuePush, draftQueueTick, T, out }) => {
    draftQueuePush(1, 'IDAN'); await T(); draftQueuePush(2, 'IDO'); await T(); eq('לא עונים — עדיין ממתין', out, ['IDAN'])
    const f = DQ_FILE(); const q = JSON.parse(fs.readFileSync(f)); q.curAt = Date.now() - 16 * 60e3; fs.writeFileSync(f, JSON.stringify(q)); await draftQueueTick()
    eq('אחרי 15 דק׳ בלי תגובה — ממשיכים לבא', out, ['IDAN', 'IDO'])
  })
  await scenario({ 1: P('עידן', '1'), 2: P('עידו', '2'), 3: P('שני', '3') }, [], async ({ draftQueuePush, draftQueueTick, draftQueueSkip, T, out, D }) => {
    draftQueuePush(1, 'IDAN'); draftQueuePush(2, 'IDO'); draftQueuePush(3, 'SHANI'); await T()
    draftQueueSkip(); await T(); delete D[2]; await draftQueueTick(); draftQueueSkip(); await T(); delete D[3]; await draftQueueTick()
    eq('אחרי שתי הופעות בלי תשובה — לא חוזר היום', out.filter((x) => x === 'IDAN').length, 2)
  })
  const y = new Date(Date.now() - 86400e3).toISOString()
  await scenario({ 1: P('עידן', '1') }, [{ at: y, chat_jid: '1@lid', jid: '1' }], async ({ draftQueuePush, T, out }) => {
    draftQueuePush(1, 'IDAN'); await T(); eq('הודעה מאתמול לא חוסמת היום', out, ['IDAN'])
  })
  await scenario({ 1: P('א', '1'), 2: P('ב', '2'), 3: P('ג', '3'), 4: P('ד', '4') }, [], async ({ draftQueuePush, draftQueueTick, draftQueueSkip, T, out }) => {
    draftQueuePush(1, 'A'); draftQueueTick(); draftQueuePush(2, 'B'); await T(); draftQueueSkip(); draftQueuePush(3, 'C'); draftQueueTick(); draftQueuePush(4, 'D'); await T(); await T()
    const q = JSON.parse(fs.readFileSync(DQ_FILE())); const ids = [q.cur, ...(q.items || []).map((x) => x.id)].filter(Boolean).map(String).sort()
    eq('מרוץ: אף טיוטה לא נמחקה מהתור', ids, ['1', '2', '3', '4']); eq('מרוץ: הוצגו רק שתיים (ראשונה + אחרי הבא)', out.length, 2)
  })
  console.log(fail ? `${fail} בדיקות תור נכשלו` : 'בדיקות התור עברו'); process.exit(fail ? 1 : 0)
})()
