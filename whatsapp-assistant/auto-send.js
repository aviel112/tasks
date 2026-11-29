// 29.11.26 (אביאל: "שגרתי נשלח לבד") + (אביאל, אותו יום: "נראה כאילו אתה לא קורא את ההודעות").
// שלב 1 = מצב צל: לא שולחים לבד. טיוטה שעומדת בכל התנאים רק מסומנת "מועמדת לשליחה לבד", כדי שאביאל יראה שהן טובות לפני שמדליקים.
// הדלקה אמיתית: קובץ auto-send-on.flag (רק אחרי שאביאל מאשר).
const fs = require('fs'), path = require('path')
const ON = path.join(__dirname, 'auto-send-on.flag')
// הודעת סגירה של מתאמן ("סגור אחשלי", "קל", "תודה מלך") — אין על מה לענות, לא מכינים טיוטה בכלל
const CLOSE_W = /^(סגור|סגורנ?|סבבה|קל|אחלה|תודה|תודהה+|מעולה|אוקיי?|אוקי|בסדר|מושלם|יאללה|מדהים|בכיף|ברור|קיבלתי|מגניב|אש|כן|טוב|נשמע טוב|יש|אין בעיה|👍|🙏|❤️|💪|🔥)/
function isClosure(text) {
  const lines = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean); if (!lines.length) return false
  const last = lines[lines.length - 1]
  if (/[?？]/.test(lines.join(' ')) || /\d/.test(last)) return false
  const w = last.replace(/[!.,]+/g, ' ').trim().split(/\s+/)
  return w.length <= 4 && CLOSE_W.test(last) && lines.length <= 2
}
const RISKY = /(₪|שקל|ש"ח|תשלום|לשלם|שילמ|מחיר|כסף|ביט|כאב|כואב|פציע|נפצע|רופא|תרופ|חולה|בית חולים|פגישה|להיפגש|לבטל|להפסיק|מפסיק|חידוש|לחדש|בדיקות דם|הקפא|קלורי|תפריט|תוכנית)/
function eligible({ risk, clientText = '', draft = '', initiated = false, flagged = 0 } = {}) {
  if (risk !== 'low' || initiated || flagged) return false
  if (!String(clientText).trim() || /[?？]/.test(clientText)) return false // שאלה = אביאל עונה
  if (/\d/.test(draft) || RISKY.test(clientText) || RISKY.test(draft)) return false
  const w = String(draft).trim().split(/\s+/).length
  return w >= 2 && w <= 25
}
const live = () => fs.existsSync(ON)
module.exports = { isClosure, eligible, live, RISKY }
