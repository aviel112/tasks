// 29.11.26 (אביאל: "אם אני רוצה לערוך הודעה בוואטסאפ שלך זה לא עובד טוב"): שורת wa.me עם הנוסח בכל טיוטה,
// ואחרי ששלח בעצמו מהטלפון — dropAnsweredDrafts מוחק את הטיוטה (גם כשהשיחה רשומה בגשר לפי טלפון ולא לפי lid)
const fs = require('fs'), os = require('os'), path = require('path')
process.env.DRAFTS_PENDING_PATH = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'el-')), 'p.json')
const drafts = require('../drafts')
let fail = 0; const eq = (n, g, w) => { if (JSON.stringify(g) !== JSON.stringify(w)) { fail++; console.log('FAIL', n, '\n  got ', JSON.stringify(g), '\n  want', JSON.stringify(w)) } }
;(async () => {
  eq('טלפון מקומי → 972', drafts.waPhone('052-123-4567'), '972521234567')
  eq('טלפון 972 נשאר', drafts.waPhone('972521234567'), '972521234567')
  eq('בלי טלפון', drafts.waPhone(''), '')
  const u = drafts.editLink('0521234567', 'מלך, איך הכתף?\nתעדכן & נדבר')
  eq('קישור wa.me עם הנוסח מקודד', u, 'https://wa.me/972521234567?text=מלך,%20איך%20הכתף%3F%0Aתעדכן%20%26%20נדבר')
  eq('הנוסח חוזר בדיוק מהקישור', decodeURIComponent(u.split('?text=')[1]), 'מלך, איך הכתף?\nתעדכן & נדבר')
  eq('בלי רווחים בקישור (לא נשבר בוואטסאפ)', /\s/.test(u), false)
  eq('שורה עם טלפון מהטיוטה', await drafts.editLine({ phone: '0521234567', chat_jid: 'x@lid', text: 'היי' }), 'לערוך: https://wa.me/972521234567?text=' + 'היי')
  eq('שורה מצ׳אט רגיל', await drafts.editLine({ phone: '', chat_jid: '972531111111@s.whatsapp.net', text: 'היי' }), 'לערוך: https://wa.me/972531111111?text=' + 'היי')
  eq('הקישור מחזיר בדיוק את הנוסח', decodeURIComponent(drafts.editLink('0521234567', 'מלך, איך הכתף?\nתעדכן & נדבר.').split('text=')[1]), 'מלך, איך הכתף?\nתעדכן & נדבר.')
  eq('רק lid — הטלפון מהגשר', await drafts.editLine({ phone: '', chat_jid: '123@lid', text: 'היי' }, async (j) => (j === '123@lid' ? '972542222222' : '')), 'לערוך: https://wa.me/972542222222?text=' + 'היי')
  eq('רק lid בלי טלפון בגשר — בלי שורה', await drafts.editLine({ phone: '', chat_jid: '123@lid', text: 'היי' }, async () => ''), '')
  eq('בלי נוסח — בלי שורה', await drafts.editLine({ phone: '0521234567', text: '' }), '')

  // dropAnsweredDrafts — הקוד האמיתי מ-index.js
  const src = fs.readFileSync(path.join(__dirname, '..', 'index.js'), 'utf8')
  const code = src.slice(src.indexOf('async function dropAnsweredDrafts'), src.indexOf('const LIVE_CHAT_MIN'))
  const corr = [], bumps = []
  const id1 = drafts.add({ chat_jid: '111@lid', phone: '972521234567', name: 'עידן', text: 'נוסח לעידן' })
  const id2 = drafts.add({ chat_jid: '222@lid', phone: '972529999999', name: 'שני', text: 'נוסח לשני' })
  // אביאל פתח את הקישור ושלח מהטלפון: בגשר זה רשום בצ'אט לפי מספר הטלפון, לא ב-lid של הטיוטה
  const biz = { repliesSince: async (j) => (j === '972521234567@s.whatsapp.net' ? 'נוסח לעידן, ערוך קצת' : ''), chatForPhone: async () => null }
  const profiles = { recordCorrection: (x) => corr.push(x) }, bump = (k) => bumps.push(k)
  eval(code)
  await dropAnsweredDrafts()
  eq('שלח בעצמו מהקישור → הטיוטה נמחקה', drafts.get(id1), null)
  eq('ונלמד כתיקון ידני', corr.map((x) => [x.name, x.final, x.how]), [['עידן', 'נוסח לעידן, ערוך קצת', 'manual']])
  eq('טיוטה שלא ענה עליה נשארת', !!drafts.get(id2), true)
  // שאלת "*1* כן · *2* לא" (הודעה שלא נקראה): 2 = לא שולחים — אף פעם לא נוסח 2 (שהיה נופל לנוסח 1 ונשלח)
  { const hsrc = src.slice(src.indexOf('async function handleDraftCommand'), src.indexOf("  if (cmd.type === 'edit')"))
    const said = [], removed = [], D2 = { 7: { name: 'דני', text: 'דני, ההודעה', yesNo: true }, 8: { name: 'רוני', text: 'רוני, הודעה' } }
    const drafts = { resolveRef: (r) => Number(r), get: (i) => D2[i] || null, remove: (i) => { removed.push(i); delete D2[i] }, findByAlert: () => null, latestId: () => null, pendingIds: () => [] }
    const client = { sendMessage: async (to, t) => { said.push(t) } }, config = { owner: 'OWN' }, toWhatsApp = (t) => t, dqLoad = () => ({}), bump = () => {}
    let AMBIG = null, OWN_WAIT = null; const draftQueueTick = () => {}; let lastOfferedDraftId = null, prevOfferedDraftId = null
    const H2 = eval('(' + hsrc.replace('async function handleDraftCommand', 'async function') + '\n return null })')
    await H2({}, { type: 'send', ref: '7', option: 2 }); eq('2 על שאלת כן/לא = ביטול', [removed, said], [[7], ['בוטל. לא שלחתי כלום לדני.']])
    const r8 = await H2({}, { type: 'send', ref: '8', option: 2 }); eq('טיוטה רגילה — 2 לא הופך לביטול', removed, [7]) }
  console.log(fail ? `${fail} בדיקות קישור עריכה נכשלו` : 'בדיקות קישור עריכה עברו'); process.exit(fail ? 1 : 0)
})()
