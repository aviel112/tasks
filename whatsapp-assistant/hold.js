// 29.11.26 (אביאל: "לפעמים את שולחת לי כמה הודעות יחד ואז אני לא יודע על מה לענות"):
// בכל רגע יש בקבוצת המתאמנים דבר אחד לענות עליו. הודעה אוטומטית שמגיעה בזמן שטיוטה מוצגת ומחכה לו
// (או שאלה אוטומטית אחרת מחכה לתשובה) לא נשלחת מיד — היא מחכה, ויוצאת מיד אחרי שהוא טיפל (או אחרי 15 דקות).
// סוגים:
//   urgent — יוצא תמיד מיד (מצוקה, אישור תשלום, מתאמן שמפסיק, תקלת חיבור)
//   info   — מידע בלי שאלה. כמה כאלה שהצטברו יוצאים יחד בהודעה אחת
//   answer — שאלה שמחכים לתשובה עליה (*1* / *2*, "לענות בציטוט"). יוצאת לבד, ועד שאביאל כותב משהו (או 15 דקות) לא מציגים את הבא
//   solo   — תמונה / הודעה שהתשובה עליה בציטוט (ארוחה). יוצאת לבד, לא חוסמת את הבא
// מה שמחכה נשמר גם בקובץ (רק הטקסט): אם העוזרת אותחלה באמצע, זה נשלח בהודעה אחת אחרי העלייה.
const fs = require('fs')

const URGENT = /^\*דחוף|מצוקה|מד"א|ער"ן|שלח\/ה אישור תשלום|כתב\/ה שמפסיק|הפסקה זמנית|התנתק|מנותק|לא מחובר|כבוי אצלי/
const ANSWER = /\*[1-9]\*|תענה|תענו|לענות|להשיב|עונים|בציטוט|בצע \/ דלג|\*כן [֐-׿]/
const SOLO = /לענות "כן" = מאשר/ // צילום ארוחה בלי תמונה — התיקון בציטוט, לא חוסם
const clean = (t) => String(t || '').replace(/^[​‎‏\s]+/, '')

function classify(text, isMedia) {
  const t = clean(text)
  if (URGENT.test(t)) return 'urgent'
  if (SOLO.test(t)) return 'solo'
  if (ANSWER.test(t)) return 'answer'
  return isMedia ? 'solo' : 'info'
}

function createHold({ file = '', now = () => Date.now(), waitMs = 15 * 60e3, gapMs = 30e3 } = {}) {
  let items = [] // { kind, text, send(text?) → Promise, resolve, reject, at }
  let ask = null // { at } — שאלה אוטומטית שנשלחה ומחכה לתשובה
  let ownerAt = 0 // מתי אביאל כתב לאחרונה (בפרטי או בקבוצה)
  let gapUntil = 0
  const persist = () => { if (!file) return; try { fs.writeFileSync(file, JSON.stringify(items.filter((x) => x.text).map((x) => ({ kind: x.kind, text: x.text, at: x.at })))) } catch (e) {} }
  function leftovers() { if (!file) return []; let L = []; try { L = JSON.parse(fs.readFileSync(file, 'utf8')) } catch (e) {} try { fs.rmSync(file, { force: true }) } catch (e) {} return Array.isArray(L) ? L : [] }
  // שאלה אוטומטית שנשלחה — חוסמת עד שאביאל כותב משהו או עד שעבר הזמן
  const askBusy = () => !!ask && now() - ask.at < waitMs && ownerAt <= ask.at
  function hold(kind, text, send) {
    return new Promise((resolve, reject) => { items.push({ kind, text: text || '', send, resolve, reject, at: now() }); persist() })
  }
  // משחרר את מה שחיכה. מחזיר כמה הודעות יצאו. send(text) לשליחת המאוחדת
  async function release(sendMerged) {
    if (!items.length) return 0
    const info = items.filter((x) => x.kind === 'info'), solo = items.filter((x) => x.kind === 'solo'), ans = items.find((x) => x.kind === 'answer')
    items = items.filter((x) => x.kind === 'answer' && x !== ans)
    persist()
    let n = 0
    if (info.length) {
      const merged = info.length === 1 ? info[0].text : info.map((x) => clean(x.text)).join('\n\n')
      try { const m = info.length === 1 ? await info[0].send() : await sendMerged(merged); info.forEach((x) => x.resolve(m)); n++ } catch (e) { info.forEach((x) => x.reject(e)) }
    }
    for (const x of solo) { try { x.resolve(await x.send()); n++ } catch (e) { x.reject(e) } }
    if (ans) { try { ans.resolve(await ans.send()); n++; ask = { at: now() } } catch (e) { ans.reject(e) } }
    gapUntil = now() + gapMs
    return n
  }
  return {
    classify, hold, release, leftovers, askBusy,
    size: () => items.length,
    sentAnswer: () => { ask = { at: now() } }, // שאלה אוטומטית יצאה מיד (לא חיכתה)
    ownerWrote: () => { ownerAt = now() },
    // התור לא מציג טיוטה חדשה: שאלה אוטומטית מחכה, או ממש עכשיו יצאו הודעות שחיכו (שלא יגיעו יחד עם הטיוטה הבאה)
    blocked: () => askBusy() || now() < gapUntil,
    _state: () => ({ items: items.map((x) => [x.kind, clean(x.text).slice(0, 30)]), ask, ownerAt, gapUntil }),
  }
}

module.exports = { createHold, classify, URGENT, ANSWER }
