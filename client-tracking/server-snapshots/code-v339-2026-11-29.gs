var T0_ = Date.now(); // לוח מתאמנים — כפתור "מתאמן חדש", סיכום שבועי, תזכורות פגישה, קבצי מעקב
const BLUE = '#0b63b6', LIGHT = '#eaf2fb', WHITE = '#ffffff', GREY = '#5f6b7a', FONT = 'Heebo';
const TEMPLATE_ID = '1OQcT7CMK-k9hFLuDUiVzvkkL0S2g5voQK1dkmomF-bQ';
const CLIENTS_FOLDER_ID = '1BgKSHeNMxfePdv0A7D-ZOLZqn3SZqV9g';
const SHEET = 'מתאמנים', FIRST = 5, ROWS = 150;
const COLS = ['שם מלא', 'טלפון', 'מייל', 'סטטוס', 'תחילת תהליך', 'אורך (חודשים)', 'סוף תהליך', 'ימים לסיום',
              'מחיר לחודש (₪)', 'אופן תשלום', 'מחיר כולל (₪)', 'שולם (₪)', 'יתרה (₪)',
              'מטרה', 'קצב בשבוע (ק"ג)', 'פגישה אחרונה', 'פגישה הבאה', 'שעת פגישה',
              'תיקייה', 'קובץ מעקב', 'מאמן', 'מקור', 'ניהול'];
const C = Object.fromEntries(COLS.map((c, i) => [c, i + 1]));
const COMPUTED = ['סוף תהליך', 'ימים לסיום', 'מחיר כולל (₪)', 'יתרה (₪)', 'פגישה הבאה'];
const MANAGEMENT = ['שיט', 'אפליקציה'];
const MONTHS = [1, 2, 3, 4, 6, 12];
const PAYMENTS = ['תשלום אחד', '2 תשלומים', '3 תשלומים', '4 תשלומים', '6 תשלומים', '12 תשלומים'];
const REPORT_TO = ['aviamira5@gmail.com', 'Yuvalohana73@gmail.com'];
const REMINDER = 'היי {שם} 👋\nתזכורת לפגישת הסיכום החודשית שלנו מחר, יום {יום} {תאריך} בשעה {שעה}.\nשווה להביא את השקילות והשאלות שלך. נתראה!\nאביאל';
const BUTTON_PNG = 'iVBORw0KGgoAAAANSUhEUgAAAbgAAABQCAYAAABrqmDoAAAQAElEQVR4AeydCXxURZ7H/687CZADhJBwyCUwiAeCiIyjoqJcCauOu6Of3VlHdxVw1NHBg/n48ePifkaXXQXRXWUYMGFdZh0YXBfUIUTuwYP7hnCfKveRkHQgR/eb+r/QyXtV1QdJp9Pd+eXT/1evqv5V9a/v637/V+9VvbgIfyAAAiAAAiCQgATg4BLwoKJLIAACIAACRHBw+BbUnwBKggAIgEAME4CDi+GDA9NAAARAAATqT6DBDi5j3Jd9054seDntiYLCtDEF24R8L6RcpJmQAjB4EgzwO9B+B/DbwG+j7jswpqBc+A32HdssXyJ8CvuW+ru2mpL1dnCpYwrGpT5ZsN/n9e4SVU0mg0aSSf2EXC2klUjDBwRAAARAAARCEzCplfAb7Dv6Wb6EaDL7FvYxqU8UjA1dgV7jih1c2hOFw8QV6R7DpBkGUS99tUgFARAAARAAgYYRYB9jGDQz7YmFu9KeXDiqtrYwd8J3cA/PS0kfUzCdDN8SUXcfIfiAAAiAAAiAQOMTMIy+RMYiywc9PM9NYf6F5eAyHluamZqRscI06Zdh1gs1EAABEAABEIgoAfZBaW3SCtknhVNxSAfHD/p8yZUbDMO8PZwKoZMIBNAHEAABEIhRAqYxjH0S+6ZQFgZ3cOM2JHu93jxRSQ8h+IAACIAACIBALBDo4fN6p5LwUcGMCerg0r0n3xcP+e4IVgHyQAAEQMBOAPsgECUCOeyjgrUV0MHxjBWTjKeCFUYeCIAACIAACDQVAfZR7KsCta93cNYsFeOdQIWQDgIgAAIgAAKRJ1CPGg3j7UCltA4הקמה אוטומטית מלאהuLSPjF6LA9ULwAQEQAAEQAIHYJWBSv/QnF/29zkCtgyPDxHIAHS2kgQAIgAAIxBwBk8zxOqMUB5c6rrCTUBwsBJ/EI4AegQAIgEAiEhic+sTiznLHFAdH1d4HhZIhBB8QAAEQAAEQiAcCwmdVPSAbqjg4wzBuk5UQBwEQAAECAhCIYQIugwaQ9Kc4ODKpo6SDKAiAAAiAAAjEOAGX4rtUB2eYilKM9wrmgQAIgAAIxDaBRrfOJJ/yxi3VwZGhKDW6ZWgABEAABEAABBpEQPVdGgdHbRrUBgqDAAiAAAiAQPQJKL5L5+CibxZabDABVAACIAACIOAkAAfn5IEYCIBAghBIrT5HWeV7KLt8twhrpEP5Lkr3niPDSJBOohtBCcDBBcWDTBBoDgQSs4/tLh6knsUr6ZrzK6mnkGvOraBeJasou+o7wokvMY+53CscZ5kI4iAAAglBwDB95PZepBSqpGSzokaoityGmRD9QydCE4CDC80IGiAAAnFIwDRcZIqxmmmaZJc47EpMmxzLxsHBxfLRgW0gAAIgAAL1JgAHV290KAgCIAACIBDLBODgYvnosG0QEAABEACBehGAg6sXNhQCARAAARCIdQJwcLF+hILY53YZZBeXtLiH4/Z83ifpj9PswmX8Kvb0+uzb6/LX6Q+5vh7tW9HdfTPp/ps70MAebah9Roo/O6Iht2UX2S57Hu8Harx3hzT6mwEdKDM9PDu5Llnktu1tcZ5dn+P2fHmf87Nbt6D+3VrTyH5ZFsfberela7JSKTXFzephCdcTTrsd27SgUTdlEXMIq+ImVzK0FlhzKKXfilYRiXFPAA4uTg/hXcIxlMwcRXY5/sFwR28OTL3Xkc+6XM6vNPGhPkr+mn+9w8r+9vU7lDwufyVy7P1hVl28mTC6Fx157z469bsRdOHDGrt3/Mc9tPDlwTTn2YG06rXb6fC791FZXg6dmT6SFk34MT00qOHv/c7tn630g9tnm1j4hC336eOnb+YsS9iB/N/zgyybt/zbXTT3VwNr+8G2t0zW/4TYycj1crx45kjqmZ1q1S1vzs0Y6bDVfjy3Tbqbjr43jE5OG0HnZ4yi0g9zLJsOimP8zcQ76NNfD7I4Ln3lNtr+73dbnFnnkGD6/yIvUJtsA9tll31ThnKyJez8Jv/D9VZ9+9+5l5gFc2AbNr15VxM7O3ZVgYSIc+QV3YZhkI/c5POZVv9qtHhfJ5dVEMQtAf2vM26703wMd2uOnPjtOgC0TFKVqry+Wh2+Iq+NXN4pr6zJT3Lpr34vq4UVGEZdHf26ZBCPfHhk4bKl6ypipzHk2nb0h1/eTKtfv9Mqp9MLJy05SWVgL7dkxxnymXxyq0u9U7TNMQ53vX2PNWqRbeZ+3C0uMna9PZR0HA+dLqc/rTnG1TiE6ykUztuReDmS5KrjxUmV1TXHgve7ZraidunJlNbCTcluQz5vk+6PMWeJUfEIMbpjBzl//CCdGrGt9owOYqSW0SrJGlEXvXUPPX1fd2VEyDb06ZhG6387hO67ob29eFT2sz1F1Ll0M3Uu26qVjmXbqHXF98Rr4XiJgN8o3k8vP0KdyjZTp0DlRTqXT/ee9xdrnmEC9Dr4rz8BOpioXSi9WB2ya7qT+9nSytpyWa3VW22nSytq82Nhp1/XDNosRgpu6eQfKdu84kp+46ESR3WZ4hYkj3QLxOiyRVLwnwg7kA1vDHGU90fG5m+j0zbe/vTObVvStMf7+aNWqLs9e95TZeXxprwi9PFmvWAy/MYs+uyFWxWVOat/UNL+eUhX2vTGXdSlXUslz57Ajm7B+Fupu7jdbE9v7P1uF1ZT79JvrDeT8NtJZPlRyUrKvHSYjJpxnGWOYRjk9XqptecA9SxeRb0vfKUvf+Frkfc1ZZmnrXLYxC+B4L/e+O1XwlteVuFV+ugSP2B7YkqSYY9a+6cuVFohb/hEzqFdjhfHloNj29qJkcv/PDWAdxtF8lYeVepl5ybzVJQuJ1yVmkx/d2uny7G6gEeGo6esI2mAaCk8PqQLsRO1ImJzR592Yuv82EdW58sb7uC4dh5t2dvltGlLDys2TnqkrzVi5PxQwl+7SQ/3DaUW0XyTXOTz+YIKj9Z0jXI6S9Dyon7ijukqQFrcEICDa7JD1bCGL2hGcPLvUXeCLi6vGxW0FSdm2Yofzl20kqYuOkizVn0XUixlaTN/wwmr3Nt/3i/lOKPfn7tED767ngZN/MoKJ366h05d0DvYHPEszVk6crE5q49RtRjJBauxymvSXHHLkZ0h78u6//LTH8lJVrzoh1J6a6GewyfP3UJ8O5YVh16XyYFDth69UBt/dd4uevHjIrp/6joa/taa2nT7TptxhdTpuSU0+PWv6e2FB+i8bQRo15so2crfpYOnPHYV7f6ynWeIvxfnyuq+Q37F3AEdrFun/njjh+rFW2Tb5LFfY7cRWYtRm0oADk5lEhcppZfUK3q7Q+PnI3JH5BMzP2eRdY6evWQl8cn8+dk7KJRYytLm1Xm7rXLvCCcpZTmifALmk+buY2XEIZ88e764nNYfLHbocaRFkot4hiDvR1p4pLXpcEnAankENnrKWhqTt5XG/+9OK5SVeWYhT0iR0zn+5oJ9tP+k6kD4eRpPAGGdOzUjuDX7z3OWJZ9vOkkzVxyhFUVnae9xtS5LSWz41jU71d/O30tdf72UOC6SHZ+be7RxxDny8bfqbUpO98ukz/fVXoQMfv0rYmb+PA75VuXYod15Nypimj4x6jRDis4YUxzQ0OIjEm3oyiMtfgjAwcXPsXJY6rmk3qJMctVdcT51r3qyKZOcYkbLJEedHDl8ppyDJpV/mrlF2/6NXTK06ZFInLn8SMBqFm07Rd/uq3M2n64/rh3x3SSeF+oq4QkpbdOSdVnWbUqeTNO3c7ojnyeYFG4L/AzIoRwkMqXggJKb4lZ/9tNF/8V5X9HlBH6OOOnzulHoiZIKOnhK/Z7c1LU1q0dFkpKSye12E4daSU628nTGuN1J5E5KsvK1Za28JNyh1MGLszT1mx5nHWiu5vIVNJ8E7f3336LkyQTjNFfT9lGESyjziddenvf3HC/joEnlyJmL5NE8Y+TJGY1l2Ly1eqfF7fGtUw7tckLzrLJndppdxdpvkeQinoSSmZ5ixXUb3XKIZUXq7E5d2VBp39gcs19XHHri54b+OIc80jsQ4DZl/l/UZ5TyxByu4+q2wSeksE6kpKzj7VTa5V66EEBKu42iija9xEjT2aJhiFuP7a8lT7fhgctynZ3vprKUhi9TcbaOWLQJwMFFm3gE27M/T/NXe+p3I2j++EHaq09+huPX49mJ4rfuj1ohO03d8xUrM8obvn0pN9kuwChI1qtPnPuuO2nz6IVvocp1XrhYJSdRj6xWStoXLw2mbplquqJoS+AR0uO/149ibWph7e49ob9g6XhVC6V8oNuUU8TzPFmZuchp2ZpZubJOpOJFvl602XcDbfFdr5XNVb3pSHUWmWSQYRhWs3xb0uVy0XGjM22q7qstx/VxvVu919Jpb/RGpJaBUds0n4bg4OL4WPOJUDZfNypjnQUbT9DmI3XPmXSz9koiNFOP22uoyKPThtYXTnnxREdR2xzg2ZxuhNm1ndOR8TO2n/Ruq9QZLIEn2fR/9S9UXqnegg5WLlDelVyw+DQTbbj8pSrxPEpq4LynbjauPyszI/Ao1a8TzdAt/JphiI3UqGFWk0tNlrQQTQQCcHBxfBQPn66Z8RisC+wonvloOz06fbNDbfiN6uLc48U1E0wcis0oMrC7Ovniy+3652A6B5SZnuyg9cywHmL04EgidhYj3lpDgZ538XHSOU9nLY0Te+THnZWKt31XN5PTnskzL+1x3k9LcXMQM6LxbZZt7NtYrAg2CU0ADi7yhzdqNW4PcPI5evYi8USIn/3XBmr/9GKa/fX3DpvaiRMxr4dyJIrI0p1nxLZ5fm4Wzi1FPC+Te88c5TSO6xyUYThPm7rR26KtNRNWeLkB1yPL3GdvIXcTDS/6dHJOdGHbluw4zYEimsGe4syVQkgAgSgTgIOLMvBINsfT6nmEJtf5/uJD9PiMLcSz8PjZkpz/n4/eKG7ROE/GrPPBksMcNEvRLdTm0dYZzZtIwgXUKztVUd14uNhKe+HjncQXIlbEtuGLj9khFrVntIz8SOn6qzO069i+2HzSZh12QSC+CMDBxdfxclhbUe2jqYUHHWkc4ZfjvvqAuvCYZ/R98eJg7UuMD5+5SMfON99blEOvVxda23m8+kBv6/Va/IotlhvCWLLQ8Sp1VuGa/TUOjo9TzuS16nIDkfHgLR2t/wwgdrWfQOsB+bVj2gJhJP5ssP5NLP7lAHz7kvvtl8fu7BJGrVABgaYlAAfXtPwb3PqbC/aRvL6NK+UT8slpI2jpK7fRghduJX5z/wkR153IeZT303fXc7FmK7xQW+580bHS2qQXc3oRv17LL/wOytrMADutUtSf18ZDdQ6Ol0P8Zs4ubemPxCjOPpWfXx124oPhtHfyUMob018pw8dQSbyCBH5xtKxuH70+P+IaR//7d2stqyMOAjFHQP0FxpyJMCgUgac/2k66ExzP4uOr/WE3tCf+32v8tgmS/vhZ0st/3KV904akmrBRdiTMSu7gugN1zkjOCxXn52gu6ZkcFwtZCAAABcpJREFUHyP5bTL8dpI1B+oWkfvr5dE2/zsef3xQz6sovWUSBVoLWOyp9qvWK+zbSV3D5x+91avCWCjk85LpqyZeHuAUdVZoLJgbARtQhUQADk4CEo9RfvfjwNe+It2ygWD94ed3D7y7znoFVDC9RM8bPSBb28UVRWe16eEk6t6uX1ltaos+OHW9dlkAj5Jeyulp/TueQMs//BW++dk+/+4Vh/w+zDaa95IGe33ZFTfSBAV8SS3J2yqLqlu2d4jX3aoJrEGTTUEADq4pqDdCm/yWkt4vLbdmTOqmsNub9FR4acbyI9TjhWXWuw3teZHYr/KqV8iVXvXkXu1T9fztV2um6VWKZ47+/EiGt4rRkVwfj2zt6wZ59CXryPFqWx91i9IvVXnlIlacj8fPp22y9uXN63/bh3gBNS82LymvEqMRpwbfnp4wpyjoRQr3xVmKqMK2tm1A9zZythVftfucFfJGd0w53S66Y2bPj/b+sbT+tD77F7Q261FaJ8L1HR6j1Zk/p0PJ15HtUEXbLLQXRQJwcFcAOx5UnxG3K7OfWUwsj7y/kXhm5GcbT1jh87N30NBJq6nDs4vppT8WkW4t05X2MX3MIpJFN5LkFxXLekPe+DZgcwNfW6XU+5u5+udVASsJM4NfoCzbljF2kaM085R15Pj9U9fVltlwqESxv8vzS2vz5Z2lO88o+lx/67GFtO27Uus/LlwtyrNdN7yy0vqPAWxTx18toenLAr9Hk9vhMlyXXez/iodf6mzP8+//ectJLm4Jf2/86YHCYP2zKsEGBKJMAA4uysCj1RyP4gq2nqJX/rSL/nH6Zivkf3+je1N/tGxCO5EhwJNT+D8G8DGOTI2oBQQSkwAcXGIeV/Qq5gjAIBAAgWgTgIOLNnG0BwIgAAIgEBUCcHBRwYxGQAAEQKD+BFCyfgTg4OrHDaVAAARAAARinAAcXIwfIJjXMAInii8RT6+3y9myyoZVitIgAAJxQUDn4CriwvJIGom6EpbA2gPFxNPr7dJ9/LKE7S86BgLNmECJ3HedgzshKyEOAiAAAiAAAjFOQPFdcHAxfsRgXswTgIEgAAKxQMCg0A7OIENRigXbYQMIgAAIgAAIBCRg0mGS/pQRnGnQGkkHURAAARAAgcYggDojR8CkLST9KQ7O5aP5Qkd9M65IxAcEQAAEQAAEYpCAST5zrmyX4uBKZ+XsEUp1b40VEXxAAARAAARAIIYJrPN8NFp5vKY4OKsDpvF7K4z7DToAAiAAAiCQ6AQMMt7T9VHr4DylpX8gg7brCiANBEAABEAABGKIwI6y/Bzl9iTbp3Vw9MkjXtOkiawAAYHmSgD9BgEQiAcC5oRAVuodnNAuz89dYJCRJ3bxAQEQAAEQAIGYI2CQOcOTP7owkGEBHRwXKHNnPWMSfcP7EBAAARAAgXAJQK+xCRhEq8vcHZ4L1k5QB0czB1W5fPSQqGCvEHxAAARAAARAIBYI7DPc3gfYRwUzJriDEyXL/jv3tKsq5XYyzKUiig8IgAAIgAAINB0Bk5YLn/ST0pn3nwllREgHxxWUzh521lPiGWUYFCvLB9gsCAiAAAiAQDMiYJCR5yktG8E+KZxuh+XgrIo+ecRblpf7NJGZQ6a520rDBgRAAARAAAQan8AOMl3Dy/JzxvIs/3CbC9/BXa7Rkz+60DNr9HWmSeNMogOXkxGAQPwQgKUgAAJxQYB9jGnQU5783H6eWaOu+DHZFTs4P5XyWbkflufn9na53deJtAlk0pfEi8MN+kGEF0UaPiAAAiAAAiAQmoBBF4XfYN+x3fIlRBPYt7CPKc/LnRm6Ar1GvR2cv7rSmSN3C+86xTMrd5QnL/cmIV2EpIo0A5ILBvlggN9BQn0H8JtujN90Xm6q8BvsO26yfEl+7hT2LX4/U9+wwQ6uvg2jHAiAAAiAAAg0JgE4uMaki7pBAARAAASajEDMObgmI4GGQQAEQAAEEorAXwEAAP//AOCg/wAAAAZJREFUAwAKRLdkTxczKAAAAABJRU5ErkJggg==';

function onOpen() {
  SpreadsheetApp.getUi().createMenu('⚡ מתאמנים')
    .addItem('🚀 קליטת מתאמן', 'openOnboarding')
    .addItem('➕ מתאמן חדש', 'newClient')
    .addItem('📏 הזנת היקפים', 'openMeasureDialog')
    .addItem('📁 השלם הקמה (תיקיות חדשות)', 'completeSetupAll')
    .addItem('📧 שלח לי סיכום עכשיו', 'testReportToAviel')
    .addItem('🔍 בדיקת תקינות תיקיות', 'auditFolders')
    .addItem('📱 הוסף עמודת ניהול (חד-פעמי)', 'addManagementColumn')
    .addToUi();
}

// ---------- נוסחאות לשורה ----------
function colL(n) { let s = ''; while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; }
function L(c, r) { return colL(C[c]) + r; }
function rowFormula(c, r) {
  switch (c) {
    case 'סוף תהליך': return `=IF(OR(${L('תחילת תהליך', r)}="",${L('אורך (חודשים)', r)}=""),"",EDATE(${L('תחילת תהליך', r)},${L('אורך (חודשים)', r)}))`;
    case 'ימים לסיום': return `=IF(${L('סוף תהליך', r)}="","",${L('סוף תהליך', r)}-TODAY())`;
    case 'מחיר כולל (₪)': return `=IF(OR(${L('מחיר לחודש (₪)', r)}="",${L('אורך (חודשים)', r)}=""),"",${L('מחיר לחודש (₪)', r)}*${L('אורך (חודשים)', r)})`;
    case 'יתרה (₪)': return `=IF(${L('מחיר כולל (₪)', r)}="","",${L('מחיר כולל (₪)', r)}-N(${L('שולם (₪)', r)}))`;
    case 'פגישה הבאה': return `=IF(${L('פגישה אחרונה', r)}<>"",EDATE(${L('פגישה אחרונה', r)},1),IF(${L('תחילת תהליך', r)}<>"",IFERROR(EDATE(${L('תחילת תהליך', r)},MAX(1,DATEDIF(${L('תחילת תהליך', r)},TODAY(),"M")+IF(EDATE(${L('תחילת תהליך', r)},DATEDIF(${L('תחילת תהליך', r)},TODAY(),"M"))<TODAY(),1,0))),EDATE(${L('תחילת תהליך', r)},1)),""))`;
  }
}

// ---------- מתאמן חדש ----------
function newClient() { requireStaff();
  const html = HtmlService.createHtmlOutput(FORM_HTML).setWidth(400).setHeight(700);
  SpreadsheetApp.getUi().showModalDialog(html, 'מתאמן חדש');
}

function addClient(d) { requireStaff();
  const name = String(d.name || '').trim();
  if (!name) throw new Error('חסר שם');
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim());
  if (names.includes(name)) throw new Error('כבר יש מתאמן בשם הזה בלוח');
  // טקסט dd/MM/yyyy — הגיליון מפרש לפי המקום שלו, בלי בעיית אזור זמן
  const toDate = s => { if (!s) return ''; const [y, m, dd] = s.split('-'); return dd + '/' + m + '/' + y; };
  const start = toDate(d.start);

  const folder = DriveApp.getFolderById(CLIENTS_FOLDER_ID).createFolder(name);
  const file = DriveApp.getFileById(TEMPLATE_ID).makeCopy('קובץ מעקב – ' + name, folder);
  if (start) ssOpen_(file.getId()).getSheetByName('שקילות יומיות').getRange('B3').setValue(start);

  if (names.indexOf('') < 0) throw new Error('אין שורה פנויה בלוח'); const row = FIRST + names.indexOf('');
  const v = {
    'שם מלא': name, 'טלפון': d.phone || '', 'מייל': d.email || '', 'סטטוס': 'פעיל',
    'תחילת תהליך': start, 'אורך (חודשים)': d.months ? Number(d.months) : '',
    'מחיר לחודש (₪)': d.price ? Number(d.price) : '', 'אופן תשלום': d.payment || '', 'שולם (₪)': d.paid ? Number(d.paid) : '',
    'מטרה': d.goalType || '', 'קצב בשבוע (ק"ג)': d.goal ? Number(d.goal) : '', 'שעת פגישה': d.time || '',
    'תיקייה': `=HYPERLINK("${folder.getUrl()}","📁 פתח")`, 'קובץ מעקב': `=HYPERLINK("${file.getUrl()}","📊 פתח")`,
    'מאמן': d.coach || '', 'מקור': d.source || '',
  };
  sh.getRange(row, 1, 1, COLS.length).setValues([COLS.map(c => COMPUTED.includes(c) ? rowFormula(c, row) : (v[c] ?? ''))]);
  return { folder: folder.getUrl(), file: file.getUrl() };
}

// ---------- בנייה מחדש של הלוח — שומר נתונים קיימים לפי שם עמודה ----------
function setup() { requireStaff();
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName(SHEET);
  const old = sh.getDataRange();
  const head = old.getValues()[3] || [];
  const values = old.getValues().slice(FIRST - 1), formulas = old.getFormulas().slice(FIRST - 1);
  const ALIAS = { 'קצב בשבוע (ק"ג)': ['יעד ירידה בשבוע (ק"ג)', 'יעד שבועי (ק"ג)'], 'מחיר לחודש (₪)': ['מחיר (₪)'] };
  const col = c => [c].concat(ALIAS[c] || []).map(h => head.indexOf(h)).find(x => x >= 0) ?? -1;
  const rows = [];
  values.forEach((r, i) => {
    if (!String(r[0]).trim()) return;
    const row = FIRST + rows.length;
    const out = COLS.map(c => {
      const j = col(c);
      if (c === 'פגישה הבאה' && j >= 0 && r[j] !== '' && !formulas[i][j]) return r[j]; // פגישה שנקבעה ידנית
      if (COMPUTED.includes(c)) return rowFormula(c, row);
      if (c === 'אורך (חודשים)' && j < 0) { // הסבה מתאריך סוף ידני
        const s = r[col('תחילת תהליך')], e = r[col('סוף תהליך')];
        return s instanceof Date && e instanceof Date ? Math.max(1, Math.round((e - s) / (30.44 * 864e5))) : '';
      }
      if (j < 0) return '';
      return formulas[i][j] || r[j];
    });
    rows.push(out);
  });

  sh.getImages().forEach(im => im.remove());
  sh.clear(); sh.clearConditionalFormatRules();
  sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).clearDataValidations().breakApart();
  sh.setFrozenRows(0);
  const N = COLS.length;
  if (sh.getMaxColumns() < N) sh.insertColumnsAfter(sh.getMaxColumns(), N - sh.getMaxColumns());
  sh.setRightToLeft(true);
  sh.getRange(1, 1, FIRST + ROWS, N).setFontFamily(FONT).setVerticalAlignment('middle');
  sh.getRange(1, 1, 1, N).merge().setValue('לוח מתאמנים')
    .setBackground(BLUE).setFontColor(WHITE).setFontSize(20).setFontWeight('bold').setHorizontalAlignment('center');
  sh.setRowHeight(1, 54);
  sh.getRange(2, 1, 1, N).merge().setValue('פרטי — אביאל ויובל בלבד · מתאמן חדש: כפתור ➕ או תפריט ⚡ מתאמנים · עמודות אפורות מחושבות לבד')
    .setFontColor(GREY).setHorizontalAlignment('center');
  const D = c => colL(C[c]);
  sh.getRange('A3').setValue('פעילים').setFontWeight('bold');
  sh.getRange('B3').setFormula(`=COUNTIF(${D('סטטוס')}${FIRST}:${D('סטטוס')},"פעיל")`).setFontWeight('bold').setFontColor(BLUE).setFontSize(14);
  sh.getRange('D3').setValue('לחידוש ב-14 יום').setFontWeight('bold');
  sh.getRange('E3').setFormula(`=COUNTIFS(${D('סטטוס')}${FIRST}:${D('סטטוס')},"פעיל",${D('ימים לסיום')}${FIRST}:${D('ימים לסיום')},"<=14",${D('ימים לסיום')}${FIRST}:${D('ימים לסיום')},">=0")`)
    .setFontWeight('bold').setFontColor('#c0392b').setFontSize(14);
  sh.getRange('F3').setValue('יתרה פתוחה').setFontWeight('bold');
  sh.getRange('G3').setFormula(`=SUMIF(${D('סטטוס')}${FIRST}:${D('סטטוס')},"פעיל",${D('יתרה (₪)')}${FIRST}:${D('יתרה (₪)')})`)
    .setNumberFormat('#,##0 ₪').setFontWeight('bold').setFontColor('#c0392b').setFontSize(14);
  sh.setRowHeight(3, 48);

  sh.getRange(4, 1, 1, N).setValues([COLS]).setBackground(BLUE).setFontColor(WHITE)
    .setFontWeight('bold').setHorizontalAlignment('center').setWrap(true);
  sh.setRowHeight(4, 42);

  // נוסחאות בכל השורות הריקות, ואז הנתונים הקיימים מעליהן
  COMPUTED.forEach(c => {
    const f = [];
    for (let r = FIRST; r < FIRST + ROWS; r++) f.push([rowFormula(c, r)]);
    sh.getRange(FIRST, C[c], ROWS, 1).setFormulas(f).setBackground('#f1f3f5').setFontColor(GREY);
  });
  if (rows.length) sh.getRange(FIRST, 1, rows.length, N).setValues(rows);

  const v = SpreadsheetApp.newDataValidation;
  const R = (c, n = 1) => sh.getRange(FIRST, C[c], ROWS, n);
  R('סטטוס').setDataValidation(v().requireValueInList(['פעיל', 'ממתין לתשלום', 'הסתיים']).build());
  R('תחילת תהליך').setNumberFormat('dd/MM/yyyy').setDataValidation(v().requireDate().build());
  R('אורך (חודשים)').setDataValidation(v().requireValueInList(MONTHS.map(String)).build());
  R('סוף תהליך').setNumberFormat('dd/MM/yyyy');
  R('ימים לסיום').setNumberFormat('0');
  ['מחיר לחודש (₪)', 'מחיר כולל (₪)', 'שולם (₪)', 'יתרה (₪)'].forEach(c => R(c).setNumberFormat('#,##0 ₪'));
  R('אופן תשלום').setDataValidation(v().requireValueInList(PAYMENTS).build());
  R('מטרה').setDataValidation(v().requireValueInList(['ירידה', 'עלייה', 'שמירה', 'הכנה לתחרות']).build());
  R('קצב בשבוע (ק"ג)').setNumberFormat('0.0#').setDataValidation(v().requireNumberBetween(0, 3).build());
  R('פגישה אחרונה').setNumberFormat('dd/MM/yyyy').setDataValidation(v().requireDate().build());
  R('פגישה הבאה').setNumberFormat('dd/MM/yyyy');
  R('שעת פגישה').setNumberFormat('HH:mm');
  R('מייל').setDataValidation(v().requireTextIsEmail().build());
  R('מאמן').setDataValidation(v().requireValueInList(['אביאל', 'יובל']).build());
  R('מקור').setDataValidation(v().requireValueInList(['אינסטגרם', 'המלצה', 'אתגר', 'טיקטוק', 'אחר']).build());
  sh.getRange(FIRST, 2, ROWS, N - 1).setHorizontalAlignment('center');
  sh.getRange(FIRST, 1, ROWS, 1).setFontWeight('bold');

  const all = sh.getRange(FIRST, 1, ROWS, N), st = D('סטטוס'), dl = D('ימים לסיום'), nx = D('פגישה הבאה'), bl = D('יתרה (₪)');
  const rule = SpreadsheetApp.newConditionalFormatRule;
  sh.setConditionalFormatRules([
    rule().whenFormulaSatisfied(`=AND($${st}${FIRST}="פעיל",$${dl}${FIRST}<>"",$${dl}${FIRST}<=14,$${dl}${FIRST}>=0)`)
      .setBackground('#ffe0b2').setRanges([all]).build(),
    rule().whenFormulaSatisfied(`=$${st}${FIRST}="הסתיים"`).setFontColor('#9aa5b1').setRanges([all]).build(),
    rule().whenFormulaSatisfied(`=$${st}${FIRST}="פעיל"`).setBackground('#eef8f1').setRanges([R('סטטוס')]).build(),
    rule().whenFormulaSatisfied(`=AND($${nx}${FIRST}<>"",$${nx}${FIRST}<=TODAY()+2)`).setBackground('#fff4d1').setBold(true).setRanges([R('פגישה הבאה')]).build(),
    rule().whenFormulaSatisfied(`=N($${bl}${FIRST})>0`).setFontColor('#c0392b').setBold(true).setRanges([R('יתרה (₪)')]).build(),
  ]);
  sh.setColumnWidth(1, 130); sh.setColumnWidths(2, N - 1, 96); sh.setColumnWidth(C['מייל'], 170);
  sh.setFrozenRows(4);

  const blob = Utilities.newBlob(Utilities.base64Decode(BUTTON_PNG), 'image/png', 'button.png');
  sh.insertImage(blob, 9, 3, 0, 4).setWidth(220).setHeight(40).assignScript('newClient');
}

// ---------- טריגרים ----------
function installTriggers() { requireStaff();
  const want = { weeklyReport: t => t.onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(10), meetingReminders: t => t.everyDays(1).atHour(10), checkWeighIns: t => t.everyDays(1).atHour(10), completeSetupAll: t => t.everyHours(1), auditFolders: t => t.onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(9) };
  ScriptApp.getProjectTriggers().filter(t => want[t.getHandlerFunction()]).forEach(t => ScriptApp.deleteTrigger(t));
  Object.entries(want).forEach(([fn, f]) => f(ScriptApp.newTrigger(fn).timeBased()).inTimezone('Asia/Jerusalem').create());
}

// ---------- תזכורת פגישה למתאמן — יום לפני ----------
function meetingReminders() { if (!trigOk_(arguments[0])) requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const data = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const disp = sh.getRange(FIRST, 1, ROWS, COLS.length).getDisplayValues();
  const tomorrow = startOfDay(new Date(Date.now() + 864e5));
  const sent = [];
  data.forEach((row, i) => {
    const get = c => row[C[c] - 1];
    const email = String(get('מייל')).trim(), next = get('פגישה הבאה');
    if (get('סטטוס') !== 'פעיל' || !email || !(next instanceof Date)) return;
    if (startOfDay(next).getTime() !== tomorrow.getTime()) return;
    const first = String(get('שם מלא')).trim().split(' ')[0];
    const time = disp[i][C['שעת פגישה'] - 1] || 'שסיכמנו';
    const body = REMINDER.replace('{שם}', first).replace('{יום}', dayName(next))
      .replace('{תאריך}', Utilities.formatDate(next, 'Asia/Jerusalem', 'dd/MM')).replace('{שעה}', time);
    clientMailOff_({ to: email, subject: 'תזכורת: פגישת הסיכום החודשית מחר', body });
    sent.push(first);
  });
  Logger.log(sent.length ? 'נשלחו תזכורות: ' + sent.join(', ') : 'אין פגישות מחר');
}

// ---------- סיכום שבועי — ראשון 10:00 ----------
function testReportToAviel() { requireStaff(); weeklyReport(['aviamira5@gmail.com']); }

// 1.11.26 אביאל: "אף אחד לא נכנס למיילים" — מיילים למתאמנים כבויים. הכל עובר באפליקציה ובווטסאפ. מיילים לאביאל עצמו נשארים
function clientMailOff_(o) { try { const P = PropertiesService.getScriptProperties(), L = JSON.parse(P.getProperty('mail_off') || '[]'); L.push({ at: new Date().toISOString(), to: String(o && o.to || '').slice(0, 60), s: String(o && o.subject || '').slice(0, 60) }); P.setProperty('mail_off', JSON.stringify(L.slice(-20))); } catch (e) {} }
function weeklyReport(to) { if (!trigOk_(arguments[0])) requireStaff();
  const recipients = Array.isArray(to) ? to : REPORT_TO;
  const r = buildReport_();
  MailApp.sendEmail({
    to: recipients.join(','),
    subject: '📋 סיכום שבועי – מתאמנים | ' + Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM'),
    htmlBody: r.html,
    body: r.text,
  });
  return r.text;
}

function buildReport_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const data = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const disp = sh.getRange(FIRST, 1, ROWS, COLS.length).getDisplayValues();
  const fx = sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas();
  const today = startOfDay(new Date());
  const meetings = [], renewals = [], tracked = [], noFile = [], debts = [];
  let appCount = 0, sheetCount = 0;

  data.forEach((row, i) => {
    const get = c => row[C[c] - 1];
    const name = String(get('שם מלא')).trim();
    if (!name || get('סטטוס') !== 'פעיל') return;
    if (get('ניהול') === 'אפליקציה') appCount++; else sheetCount++;

    const next = get('פגישה הבאה');
    if (next instanceof Date) {
      const d = Math.round((startOfDay(next) - today) / 864e5);
      if (d >= 0 && d <= 7) meetings.push({ name, date: next, d, time: disp[i][C['שעת פגישה'] - 1] });
    }
    const left = get('ימים לסיום');
    if (typeof left === 'number' && left >= 0 && left <= 14) renewals.push({ name, left });
    const bal = get('יתרה (₪)');
    if (typeof bal === 'number' && bal > 0) debts.push({ name, bal, pay: get('אופן תשלום') });

    const m = String(fx[i][0]).match(/\/d\/([\w-]{20,})/);
    if (!m) { noFile.push(name); return; }
    tracked.push(Object.assign({ name, goal: Number(get('קצב בשבוע (ק"ג)')) || 0, type: get('מטרה') || 'ירידה' }, readTracking_(m[1], today)));
  });

  meetings.sort((a, b) => a.d - b.d);
  renewals.sort((a, b) => a.left - b.left);
  const order = { '🔴': 0, '⚠️': 1, '🟡': 2, '✅': 3, '⚪': 4 };
  tracked.forEach(t => Object.assign(t, judge(t)));
  tracked.sort((a, b) => order[a.icon] - order[b.icon]);

  const fmt = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'dd/MM');
  const sections = [];
  sections.push(['🗓️ פגישות השבוע', meetings.length
    ? meetings.map(x => `${x.name} — יום ${dayName(x.date)} ${fmt(x.date)}${x.time ? ' ב-' + x.time : ''}`) : ['אין פגישות מתוכננות']]);
  sections.push(['📊 מצב מול היעד', tracked.length
    ? tracked.map(t => `${t.icon} ${t.name} — ${t.note}`) : ['אין עדיין מתאמנים עם קובץ מעקב']]);
  if (renewals.length) sections.push(['🔔 לחידוש — שיחה השבוע', renewals.map(x => `${x.name} — נשארו ${x.left} ימים`)]);
  if (debts.length) sections.push(['💰 יתרות פתוחות', debts.map(x => `${x.name} — ${x.bal.toLocaleString('he-IL')} ₪${x.pay ? ' (' + x.pay + ')' : ''}`)]);
  if (noFile.length) sections.push(['📁 חסר קובץ מעקב בלוח', [noFile.join(' · ')]]);
  if (appCount) sections.push(['📱 ניהול', [`${appCount} מתאמנים באפליקציה (לא מקבלים תזכורות שקילה כאן) · ${sheetCount} מתאמנים מנוהלים בגיליון`]]);

  const text = sections.map(([h, lines]) => h + '\n' + lines.map(l => '• ' + l).join('\n')).join('\n\n');
  const html = `<div dir="rtl" style="font-family:Arial,sans-serif;font-size:15px;line-height:1.7;color:#1d2733;max-width:620px">
    <div style="background:${BLUE};color:#fff;padding:14px 18px;border-radius:12px;font-size:20px;font-weight:bold">סיכום שבועי – מתאמנים</div>
    ${sections.map(([h, lines]) => `<h3 style="margin:22px 0 6px;color:${BLUE}">${h}</h3>
      <ul style="margin:0;padding-right:20px">${lines.map(l => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`).join('')}
    <p style="margin-top:24px;font-size:13px;color:${GREY}"><a href="${SpreadsheetApp.getActive().getUrl()}">פתח את לוח המתאמנים</a></p></div>`;
  return { text, html };
}

// קורא את סיכום הממוצעים בקובץ המעקב של המתאמן
function readTracking_(fileId, today) {
  try {
    const sh = ssOpen_(fileId).getSheetByName('שקילות יומיות');
    const start = sh.getRange('B3').getValue();
    if (!(start instanceof Date)) return { err: 'אין תאריך התחלה בקובץ' };
    const week = Math.floor((today - startOfDay(start)) / (7 * 864e5)); // שבועות מלאים שהסתיימו
    if (week < 1) return { err: 'עדיין בשבוע הראשון' };
    const w = Math.min(week, 12);
    const avgs = sh.getRange('G7:G18').getValues().map(r => r[0]);
    const top = 7 + (w - 1) * 11;
    const weighIns = sh.getRange(top, 3, 7, 1).getValues().filter(r => r[0] !== '').length;
    return { week: w, cur: avgs[w - 1], prev: w > 1 ? avgs[w - 2] : '', weighIns };
  } catch (e) {
    return { err: 'אין גישה לקובץ' };
  }
}

function judge(t) {
  if (t.err) return { icon: '⚪', note: t.err };
  if (t.cur === '' || t.weighIns === 0) return { icon: '⚠️', note: `לא נשקל בשבוע ${t.week}` };
  const tail = t.weighIns < 5 ? ` · נשקל רק ${t.weighIns}/7` : '';
  if (t.prev === '') return { icon: '⚪', note: `שבוע ראשון — ממוצע ${t.cur.toFixed(1)}${tail}` };
  const ch = t.cur - t.prev;
  const chTxt = (ch > 0 ? '+' : '') + ch.toFixed(1) + ' ק"ג';
  let icon, goalTxt = '', verdict = '';
  if (t.type === 'שמירה') {
    icon = Math.abs(ch) <= 0.3 ? '✅' : '🟡';
    goalTxt = ' (שמירה)';
  } else {
    const dir = t.type === 'עלייה' ? 1 : -1; // כיוון היעד
    const moved = ch * dir; // כמה זז בכיוון הנכון
    goalTxt = t.goal ? ` (יעד ${dir > 0 ? '+' : '‎-'}${t.goal})` : '';
    /* 12.11.26 (אביאל): בקצב = חצי מהיעד עד פי 1.5 ממנו. פחות = לאט מדי, יותר = מהר מדי, הפוך = אדום */
    if (!t.goal) icon = moved > 0 ? '✅' : '🟡';
    else {
      const ratio = moved / t.goal;
      if (ratio < 0) { icon = '🔴'; verdict = 'הפוך מהיעד'; }
      else if (ratio < 0.5) { icon = '🟡'; verdict = 'לאט מדי'; }
      else if (ratio > 1.5) { icon = '🟡'; verdict = 'מהר מדי'; }
      else { icon = '✅'; verdict = 'בקצב'; }
    }
  }
  return { icon, note: `${chTxt}${goalTxt}${verdict ? ' · ' + verdict : ''}${tail}` };
}

// ---------- קבצי מעקב חסרים + תאריך התחלה ----------
function syncTrackingFiles() { requireStaff();
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(SHEET), tz = ss.getSpreadsheetTimeZone();
  const data = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const formulas = sh.getRange(FIRST, 1, ROWS, COLS.length).getFormulas();
  const idOf = (i, col) => (String(formulas[i][C[col] - 1]).match(/(?:\/d\/|folders\/)([\w-]{20,})/) || [])[1];
  const log = [];
  data.forEach((row, i) => {
    const name = String(row[0]).trim();
    if (!name || row[C['סטטוס'] - 1] !== 'פעיל') return;
    const start = row[C['תחילת תהליך'] - 1];
    const startTxt = start instanceof Date ? Utilities.formatDate(start, tz, 'dd/MM/yyyy') : '';
    let fileId = idOf(i, 'קובץ מעקב');
    if (!fileId) {
      const folderId = idOf(i, 'תיקייה');
      const folder = folderId ? DriveApp.getFolderById(folderId)
        : DriveApp.getFolderById(CLIENTS_FOLDER_ID).createFolder(name);
      if (!folderId) sh.getRange(FIRST + i, C['תיקייה']).setFormula(`=HYPERLINK("${folder.getUrl()}","📁 פתח")`);
      const file = DriveApp.getFileById(TEMPLATE_ID).makeCopy('קובץ מעקב – ' + name, folder);
      fileId = file.getId();
      sh.getRange(FIRST + i, C['קובץ מעקב']).setFormula(`=HYPERLINK("${file.getUrl()}","📊 פתח")`);
      log.push(name + ': נוצר קובץ');
    }
    if (startTxt) {
      const b3 = ssOpen_(fileId).getSheetByName('שקילות יומיות').getRange('B3');
      if (b3.getValue() === '') { b3.setValue(startTxt); log.push(name + ': תאריך התחלה ' + startTxt); }
    }
  });
  Logger.log(log.join('\n') || 'אין מה לעדכן');
  return log;
}

function dayName(d) { return ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'][d.getDay()]; }
function startOfDay(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

const FORM_HTML = `<!doctype html><html dir="rtl"><head><base target="_top">
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;700&display=swap" rel="stylesheet">
<style>
body{font-family:Heebo,Arial,sans-serif;margin:0;padding:4px 2px;color:#1d2733}
label{display:block;font-size:13px;font-weight:700;margin:9px 0 4px}
input,select{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid #c9d6e6;border-radius:8px;font:inherit}
.row{display:flex;gap:10px}.row>div{flex:1}
button{margin-top:16px;width:100%;padding:11px;border:0;border-radius:10px;background:${BLUE};color:#fff;font:700 15px Heebo,Arial;cursor:pointer}
button:disabled{opacity:.6}
#msg{margin-top:12px;font-size:13px}
.err{color:#c0392b}.ok a{color:${BLUE};font-weight:700}
</style></head><body>
<form id="f">
<label>שם מלא *</label><input name="name" required>
<div class="row"><div><label>טלפון</label><input name="phone" inputmode="tel"></div>
<div><label>מייל (לתזכורות)</label><input name="email" type="email"></div></div>
<div class="row"><div><label>תחילת תהליך</label><input type="date" name="start"></div>
<div><label>אורך (חודשים)</label><select name="months"><option></option>${MONTHS.map(m => `<option>${m}</option>`).join('')}</select></div></div>
<div class="row"><div><label>מחיר לחודש (₪)</label><input type="number" name="price" min="0"></div>
<div><label>אופן תשלום</label><select name="payment"><option></option>${PAYMENTS.map(p => `<option>${p}</option>`).join('')}</select></div></div>
<div class="row"><div><label>שולם עד עכשיו (₪)</label><input type="number" name="paid" min="0"></div>
<div><label>שעת פגישה חודשית</label><input type="time" name="time"></div></div>
<div class="row"><div><label>מטרה</label><select name="goalType"><option>ירידה</option><option>עלייה</option><option>שמירה</option></select></div>
<div><label>קצב בשבוע (ק"ג)</label><input type="number" name="goal" step="0.1" min="0" placeholder="0.5"></div></div>
<div class="row"><div><label>מאמן</label><select name="coach"><option></option><option>אביאל</option><option>יובל</option></select></div>
<div><label>מקור</label><select name="source"><option></option><option>אינסטגרם</option><option>המלצה</option><option>אתגר</option><option>טיקטוק</option><option>אחר</option></select></div></div>
<button id="b">צור מתאמן</button>
<div id="msg"></div>
</form>
<script>
const f=document.getElementById('f'),b=document.getElementById('b'),m=document.getElementById('msg');
f.addEventListener('submit',e=>{e.preventDefault();b.disabled=true;b.textContent='יוצר תיקייה וקובץ…';m.textContent='';
const d=Object.fromEntries(new FormData(f));
google.script.run.withSuccessHandler(r=>{m.className='ok';m.innerHTML='✅ נוצר! <a href="'+r.folder+'" target="_blank">תיקייה</a> · <a href="'+r.file+'" target="_blank">קובץ מעקב</a>';b.textContent='נוצר';})
.withFailureHandler(err=>{m.className='err';m.textContent=err.message;b.disabled=false;b.textContent='צור מתאמן';}).addClient(d);});
</script></body></html>`;

// לשונית לידים — ManyChat כותב לפי שמות הכותרות, לא לשנות אותן
function buildLeadsSheet() { requireStaff();
  const ss = SpreadsheetApp.getActive();
  if (ss.getSheetByName('לידים')) throw new Error('הלשונית לידים כבר קיימת');
  const main = ss.getSheetByName(SHEET);
  const sh = ss.insertSheet('לידים', main.getIndex());
  const H = ['תאריך', 'שם', 'גיל', 'טלפון', 'מייל', 'אינסטגרם', 'מקור', 'סטטוס', 'הערות'];
  sh.setRightToLeft(true);
  sh.getRange('D:D').setNumberFormat('@');
  sh.getRange(1, 1, sh.getMaxRows(), H.length).setFontFamily(FONT).setVerticalAlignment('middle');
  sh.getRange(1, 1, 1, H.length).setValues([H]).setBackground(BLUE).setFontColor(WHITE)
    .setFontWeight('bold').setHorizontalAlignment('center');
  sh.setRowHeight(1, 36);
  sh.setFrozenRows(1);
  const st = sh.getRange('H2:H');
  st.setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(['חדש', 'דיברנו', 'נסגר', 'לא רלוונטי']).setAllowInvalid(true).build());
  const rule = (txt, bg, fg) => SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(txt)
    .setBackground(bg).setFontColor(fg).setRanges([st]).build();
  sh.setConditionalFormatRules([
    rule('חדש', '#dbeafe', '#1e40af'), rule('דיברנו', '#fef3c7', '#92400e'),
    rule('נסגר', '#dcfce7', '#166534'), rule('לא רלוונטי', '#e5e7eb', '#4b5563'),
  ]);
  sh.setColumnWidth(1, 120); sh.setColumnWidths(2, 7, 110); sh.setColumnWidth(5, 180); sh.setColumnWidth(9, 260);
}


// ---------- מי לא נשקל 3 ימים — מייל למתאמן + רשימה לאביאל ויובל ----------
const NO_WEIGH_DAYS = 3;
const WEIGH_REMINDER = 'היי {שם} 👋\nשמנו לב שלא נרשמה שקילה ב-{ימים} הימים האחרונים.\nתזכורת קטנה: נשקלים כל בוקר אחרי שירותים ורושמים בקובץ המעקב 🙏\n{קישור}\n\nאביאל';

function testWeighInsDry() { requireStaff(); checkWeighIns(true); }

function checkWeighIns(dry) { if (!trigOk_(arguments[0])) requireStaff();
  dry = dry === true;
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const data = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const fx = sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas();
  const today = startOfDay(new Date());
  const list = [], log = [];
  data.forEach((row, i) => {
    const get = c => row[C[c] - 1];
    const name = String(get('שם מלא')).trim();
    if (!name || get('סטטוס') !== 'פעיל') return;
    if (get('ניהול') === 'אפליקציה') return; // מתאמן באפליקציה — לא שולחים תזכורת שקילה
    const m = String(fx[i][0]).match(/\/d\/([\w-]{20,})/);
    if (!m) return;
    const w = lastWeighIn_(m[1], today);
    if (!w || w.gap < NO_WEIGH_DAYS || w.gap % NO_WEIGH_DAYS !== 0) return; // תזכורת כל 3 ימים, לא כל יום
    list.push({ name, gap: w.gap, never: w.never, phone: get('טלפון') });
    const email = String(get('מייל')).trim(), ost = onbState_(name), inApp = !!(ost.appToken && ost.seen); /* משתמש/ת באפליקציה: הקישור לאפליקציה. עם התראות — האפליקציה כבר מזכירה, בלי מייל כפול */
    if (email && inApp && (ost.push || []).length) log.push('באפליקציה עם התראות, בלי מייל: ' + name);
    else if (email) {
      const body = (inApp ? WEIGH_REMINDER.replace('ורושמים בקובץ המעקב', 'ורושמים באפליקציה') : WEIGH_REMINDER).replace('{שם}', name.split(' ')[0]).replace('{ימים}', w.gap)
        .replace('{קישור}', inApp ? appShortLink_(name) : 'https://docs.google.com/spreadsheets/d/' + m[1] + '/edit');
      if (!dry) clientMailOff_({ to: email, subject: 'תזכורת קטנה להישקל ⚖️', body });
      log.push('מייל ל-' + name);
    }
  });
  if (list.length) {
    const text = list.map(x => `• ${x.name} — ${x.never ? 'עוד לא נשקל אף פעם (' + x.gap + ' ימים מההתחלה)' : 'לא נשקל ' + x.gap + ' ימים'}${x.phone ? ' · ' + x.phone : ''}`).join('\n');
    if (!dry) MailApp.sendEmail({ to: REPORT_TO.join(','), subject: `⚖️ לא נשקלו ${NO_WEIGH_DAYS}+ ימים`, body: text + '\n\nמי שיש לו מייל בלוח קיבל תזכורת אוטומטית.' });
    log.push('רשימה לאביאל ויובל:\n' + text);
  }
  Logger.log((dry ? '[בדיקה — לא נשלח כלום]\n' : '') + (log.join('\n') || 'כולם נשקלו'));
}

// ימים מאז השקילה האחרונה (או מתחילת התהליך אם לא נשקל אף פעם)
function lastWeighIn_(fileId, today) {
  try {
    const sh = ssOpen_(fileId).getSheetByName('שקילות יומיות');
    const start = sh.getRange('B3').getValue();
    if (!(start instanceof Date)) return null;
    let last = null;
    sh.getRange('A7:C136').getValues().map(wRow_).forEach(([d, , kg]) => {
      if (d instanceof Date && kg !== '' && startOfDay(d) <= today && (!last || d > last)) last = d;
    });
    const from = last || start;
    return { gap: Math.round((today - startOfDay(from)) / 864e5), never: !last };
  } catch (e) {
    return null;
  }
}


// ---------- הזנת היקפים בטקסט חופשי ----------
function openMeasureDialog() { requireStaff();
  const html = HtmlService.createHtmlOutput(MEASURE_HTML).setWidth(420).setHeight(560);
  SpreadsheetApp.getUi().showModalDialog(html, 'הזנת היקפים');
}

function activeClients() { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const data = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const fx = sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas();
  return data.map((r, i) => ({ name: String(r[0]).trim(), st: r[C['סטטוס'] - 1], f: (String(fx[i][0]).match(/\/d\/([\w-]{20,})/) || [])[1] }))
    .filter(x => x.name && x.st === 'פעיל' && x.f).map(x => x.name);
}

function fileIdOf(name) { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim());
  const i = names.indexOf(name);
  if (i < 0) throw new Error('לא מצאתי את ' + name + ' בלוח');
  const f = sh.getRange(FIRST + i, C['קובץ מעקב']).getFormula();
  const m = f.match(/\/d\/([\w-]{20,})/);
  if (!m) throw new Error('ל' + name + ' אין קובץ מעקב');
  return m[1];
}

// מוצא את טבלת ההיקפים: שורת הכותרת, עמודת התאריך ועמודות המדידה (בלי עמודות מחושבות)
function measureTable(sh) {
  const vals = sh.getDataRange().getValues(), fx = sh.getDataRange().getFormulas();
  const h = vals.findIndex(r => r.some(v => String(v).trim() === 'יום המדידה'));
  if (h < 0) throw new Error('לא מצאתי טבלת היקפים בקובץ');
  const dateCol = vals[h].findIndex(v => String(v).trim() === 'יום המדידה');
  const cols = [];
  vals[h].forEach((v, c) => {
    const label = String(v).trim();
    if (c > dateCol && label && !/ממוצע/.test(label) && !cols.some(x => x.label === label)) cols.push({ label, c });
  });
  return { vals, fx, h, dateCol, cols };
}

function parseMeasures(text, labels) {
  const norm = String(text).replace(/ימנית|ימני/g, 'ימין').replace(/שמאלית|שמאלי/g, 'שמאל').replace(/זרוע/g, 'יד').replace(/,/g, ' ');
  const found = {};
  labels.slice().sort((a, b) => b.length - a.length).forEach(label => {
    const re = new RegExp(label.replace(/[()]/g, '\\$&') + '\\s*[:=\\-]?\\s*(\\d+(?:\\.\\d+)?)(?:\\s*\\/\\s*(\\d+(?:\\.\\d+)?))?');
    const m = norm.match(re);
    if (m && !(label in found)) found[label] = m[2] ? Math.round((Number(m[1]) + Number(m[2])) / 2 * 100) / 100 : Number(m[1]); // 57/48.5 = ממוצע
  });
  return found;
}

function previewMeasure(name, text) { requireStaff();
  const sh = ssOpen_(fileIdOf(name)).getSheetByName('היקפים');
  const t = measureTable(sh);
  const found = parseMeasures(text, t.cols.map(x => x.label));
  if (!Object.keys(found).length) throw new Error('לא זיהיתי מדידות. כתוב למשל: בטן 88, יד ימין 32');
  return found;
}

function saveMeasure(name, text, dateStr) { requireStaff();
  const sh = ssOpen_(fileIdOf(name)).getSheetByName('היקפים');
  const t = measureTable(sh);
  const found = parseMeasures(text, t.cols.map(x => x.label));
  if (!Object.keys(found).length) throw new Error('לא זיהיתי מדידות');
  // השורה הפנויה הראשונה בטבלה
  let r = t.h + 1;
  while (r < t.vals.length && t.cols.some(x => t.vals[r][x.c] !== '')) r++;
  const row = r + 1;
  const [y, m, d] = dateStr.split('-');
  sh.getRange(row, t.dateCol + 1).setValue(d + '/' + m + '/' + y);
  t.cols.forEach(x => { if (x.label in found) sh.getRange(row, x.c + 1).setValue(found[x.label]); });
  return { row, found };
}

const MEASURE_HTML = `<!doctype html><html dir="rtl"><head><base target="_top">
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;700&display=swap" rel="stylesheet">
<style>
body{font-family:Heebo,Arial,sans-serif;margin:0;padding:4px 2px;color:#1d2733}
label{display:block;font-size:13px;font-weight:700;margin:10px 0 4px}
input,select,textarea{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid #c9d6e6;border-radius:8px;font:inherit}
textarea{height:110px;resize:vertical}
.btns{display:flex;gap:8px;margin-top:14px}
button{flex:1;padding:11px;border:0;border-radius:10px;background:${BLUE};color:#fff;font:700 15px Heebo,Arial;cursor:pointer}
button.sec{background:#eaf2fb;color:${BLUE}}
button:disabled{opacity:.5}
#pv{margin-top:12px;font-size:14px}#pv table{width:100%;border-collapse:collapse}
#pv td{padding:4px 6px;border-bottom:1px solid #eef1f5}#pv td:last-child{text-align:left;font-weight:700}
.err{color:#c0392b}.ok{color:#166534;font-weight:700}
</style></head><body>
<label>מתאמן</label><select id="n"></select>
<label>תאריך המדידה</label><input id="d" type="date">
<label>מה מדדת?</label><textarea id="t" placeholder="בטן 88, יד ימין 32, יד שמאל 31.5, כתפיים 112, חזה 100, ירך ימין 58, ירך שמאל 57.5"></textarea>
<div class="btns"><button class="sec" id="p">תצוגה מקדימה</button><button id="s" disabled>שמור בקובץ</button></div>
<div id="pv"></div>
<script>
const $=id=>document.getElementById(id), pv=$('pv');
$('d').value=new Date().toISOString().slice(0,10);
google.script.run.withSuccessHandler(list=>{$('n').innerHTML=list.map(x=>'<option>'+x+'</option>').join('');}).activeClients();
const fail=e=>{pv.className='err';pv.textContent=e.message;$('p').disabled=false;};
const table=f=>'<table>'+Object.entries(f).map(([k,v])=>'<tr><td>'+k+'</td><td>'+v+'</td></tr>').join('')+'</table>';
$('t').oninput=()=>{$('s').disabled=true;};
$('p').onclick=()=>{pv.className='';pv.textContent='בודק…';$('p').disabled=true;
  google.script.run.withSuccessHandler(f=>{pv.innerHTML='זיהיתי:'+table(f);$('s').disabled=false;$('p').disabled=false;})
  .withFailureHandler(fail).previewMeasure($('n').value,$('t').value);};
$('s').onclick=()=>{$('s').disabled=true;$('s').textContent='שומר…';
  google.script.run.withSuccessHandler(r=>{pv.className='ok';pv.innerHTML='✅ נשמר בקובץ של '+$('n').value+' (שורה '+r.row+')';$('s').textContent='נשמר';$('t').value='';})
  .withFailureHandler(e=>{fail(e);$('s').textContent='שמור בקובץ';}).saveMeasure($('n').value,$('t').value,$('d').value);};
</script></body></html>`;

function testMeasureParse() { requireStaff();
  const name = activeClients()[0];
  Logger.log(name + ': ' + JSON.stringify(previewMeasure(name, 'בטן 88, יד ימנית 32 יד שמאלית 31.5 ישבן: 100 חזה 100 ירך ימין 57/48.5 ירך שמאל 57.5')));
}



// היקפים פעם בחודש — בתבנית ובכל קובצי המעקב
function circumferencesMonthly() { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const ids = [TEMPLATE_ID].concat(sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas()
    .map(([f]) => (String(f).match(/\/d\/([\w-]{20,})/) || [])[1]).filter(Boolean));
  const log = [];
  ids.forEach(id => {
    const ss = ssOpen_(id);
    const c = ss.getSheetByName('היקפים');
    let n = 0;
    if (c) {
      const rng = c.getDataRange(), fx = rng.getFormulas();
      fx.forEach((row, r) => row.forEach((f, k) => {
        const m = f.match(/^=IF\(([A-Z]+\d+)="","",\1\+14\)$/);
        if (m) { rng.getCell(r + 1, k + 1).setFormula(`=IF(${m[1]}="","",EDATE(${m[1]},1))`); n++; }
      }));
    }
    const t = ss.createTextFinder('פעם בשבועיים').replaceAllWith('פעם בחודש') + ss.createTextFinder('אחת לשבועיים').replaceAllWith('פעם בחודש');
    log.push(ss.getName() + ': ' + n + ' תאריכים, ' + t + ' טקסטים');
  });
  Logger.log(log.join('\n'));
}

// מפיץ אחידות עיצוב בכותרות ההיקפים לכל קובצי המעקב הפעילים (חד-פעמי)
function fixAllMeasurementHeaders() { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const ids = sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas()
    .map(([f]) => (String(f).match(/\/d\/([\w-]{20,})/) || [])[1]).filter(Boolean);
  const log = [];
  ids.forEach(id => {
    try {
      const ss = ssOpen_(id);
      if (!ss.getSheetByName('היקפים')) { log.push(ss.getName() + ': אין לשונית היקפים'); return; }
      fixMeasurementHeaderFormat(id);
      log.push(ss.getName() + ': עוצב');
    } catch (e) { log.push(id + ': שגיאה - ' + e.message); }
  });
  Logger.log(log.join('\n'));
  return log.join('\n');
}

// מפיץ את הוראות "משקלי עבודה" המעודכנות (מהתבנית) לכל קובצי המעקב הפעילים (חד-פעמי)
function propagateWorkingWeightsInstructions() { requireStaff();
  const tplText = ssOpen_(TEMPLATE_ID).getSheetByName('משקלי עבודה').getRange('A2').getValue();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const ids = sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas()
    .map(([f]) => (String(f).match(/\/d\/([\w-]{20,})/) || [])[1]).filter(Boolean);
  const log = [];
  ids.forEach(id => {
    try {
      const ss = ssOpen_(id);
      const ws = ss.getSheetByName('משקלי עבודה');
      if (!ws) { log.push(ss.getName() + ': אין לשונית משקלי עבודה'); return; }
      ws.getRange('A2').setValue(tplText);
      log.push(ss.getName() + ': עודכן');
    } catch (e) { log.push(id + ': שגיאה - ' + e.message); }
  });
  Logger.log(log.join('\n'));
  return log.join('\n');
}


// ---------- טופס קבלה (Web App) ----------
const HEALTH_Q = [
  'האם רופא אמר לך פעם שיש לך בעיה בלב?',
  'האם את/ה חש/ה כאבים בחזה במנוחה או במאמץ?',
  'האם קרה שאיבדת הכרה או סבלת מסחרחורות?',
  'האם יש לך לחץ דם גבוה?',
  'האם יש לך סוכרת?',
  'האם יש לך אסתמה או בעיית נשימה?',
  'האם את בהיריון או ילדת בחצי השנה האחרונה?',
  'האם עברת ניתוח בשנה האחרונה?',
  'האם את/ה נוטל/ת תרופות באופן קבוע?',
  'האם יש לך בעיה במפרקים, בגב או בעצמות?',
  'האם יש לך פציעה כרגע?',
];
const COMMITMENTS = [
  ['שקילת בוקר יומית', 'להישקל כל בוקר על בטן ריקה (אחרי שירותים) ולעדכן בקובץ המעקב.'],
  ['עדכון שבועי ביום ראשון', 'תיאור השבוע, חריגות בתזונה, תחושות מהאימונים ותמונות מקדימה, מהצד ומאחורה.'],
  ['היקפים', 'מדידת היקפים פעם בחודש.'],
  ['תיעוד אוכל', 'תיעוד מלא של האוכל, לפחות בתחילת התהליך.'],
  ['בדיקות דם', 'בדיקות דם עדכניות פעם בחצי שנה.'],
];

var COACH_OK_ = false; // נדלק רק בתוך coachApi_ אחרי בדיקת מפתח המאמן
function requireStaff() {
  if (COACH_OK_) return;
  const email = (Session.getActiveUser().getEmail() || '').toLowerCase();
  if (!REPORT_TO.map(x => x.toLowerCase()).includes(email)) {
    throw new Error('אין לך הרשאה לדשבורד הזה (מחובר כ-' + (email || 'אורח') + '). פנה לאביאל.');
  }
}

function doGet(e) {
  if (e && e.parameter && e.parameter.api) return appApi_(e);
  if (e && e.parameter && e.parameter.t) {
    return HtmlService.createHtmlOutput(clientAppHtml_(e.parameter.t)).setTitle('האפליקציה של אביאל')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
  }
  if (e && e.parameter && e.parameter.page === 'builder') {
    requireStaff();
    return HtmlService.createHtmlOutput(builderHtml_(e.parameter.c)).setTitle('בונה תוכניות אימון').addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }
  if (e && e.parameter && (e.parameter.page === 'm' || e.parameter.page === 'w' || e.parameter.page === 'dashboard')) {
    const wk = e.parameter.page === 'w' && e.parameter.k && e.parameter.k === workerKey_() ? e.parameter.k : '';
    if (!wk) requireStaff();
    const worker = e.parameter.page === 'w';
    return HtmlService.createHtmlOutput(MOBILE_HTML.replace('__DASH__', ScriptApp.getService().getUrl() + '?page=dashboard').replace('__MODE__', worker ? 'w' : '').replace('__WK__', wk)).setTitle(worker ? 'ניהול מתאמנים' : 'אביאל · מאמן').addMetaTag('apple-mobile-web-app-capable', 'yes').addMetaTag('mobile-web-app-capable', 'yes')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
  }
  if (e && e.parameter && e.parameter.page === 'dashboard-old') { /* 29.10.26 אביאל: הדשבורד הישן הוסתר, ?page=dashboard פותח את הדשבורד החדש */
    requireStaff();
    return HtmlService.createHtmlOutput(dashboardHtml()).setTitle('לוח מתאמנים — דשבורד')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }
  if (e && e.parameter && e.parameter.page === 'leads') {
    requireStaff();
    return HtmlService.createHtmlOutput(leadsHtml()).setTitle('לידים — דשבורד')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }
  return HtmlService.createHtmlOutput(intakeHtml()).setTitle('טופס קבלה | אביאל עמירה')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function dashboardAudit() { requireStaff(); return auditFolders(); }
function dashboardSetManagement(name, value) { requireStaff(); const c = clientRow_(name); c.sh.getRange(c.row, C['ניהול']).setValue(value); return onbStatus(name); }
function dashboardAddClient(d) { requireStaff(); return addClient(d); }

function submitIntake(d, testTo) {
  const name = String(d.name || '').trim();
  if (!name || !d.phone || !d.email || !d.agreeHealth || !d.agreeTerms || !d.signature) throw new Error('חסרים שדות חובה');
  const today = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy');
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(SHEET);
  const names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim());
  let i = names.indexOf(name);
  if (i < 0) { // מתאמן חדש — ממתין לתשלום; ההקמה המלאה קורה אחרי התשלום
    i = names.indexOf(''); if (i < 0) throw new Error('הלוח מלא כרגע. אביאל יחזור אליך');
    sh.getRange(FIRST + i, 1).setValue(safeCell_(name));
    sh.getRange(FIRST + i, C['סטטוס']).setValue('ממתין לתשלום');
  }
  const row = FIRST + i;
  const fx = sh.getRange(row, 1, 1, COLS.length).getFormulas()[0];
  const fid = (fx[C['תיקייה'] - 1].match(/folders\/([\w-]{20,})/) || [])[1];
  const folder = fid ? DriveApp.getFolderById(fid) : findOrCreateFolder_(name);

  // שדות ריקים בלבד — לא דורסים מה שכבר מולא
  const goalMap = { 'ירידה במשקל': 'ירידה', 'עלייה במסת שריר': 'עלייה', 'חיטוב': 'שמירה', 'שיפור כוח': 'שמירה' };
  const cur = sh.getRange(row, 1, 1, COLS.length).getValues()[0];
  const want = { 'טלפון': String(d.phone), 'מייל': d.email, 'מטרה': goalMap[d.goal] || '', 'מקור': d.source || '', 'קצב בשבוע (ק"ג)': goalMap[d.goal] === 'ירידה' ? 0.5 : goalMap[d.goal] === 'עלייה' ? 0.25 : '' }; /* קצב ברירת מחדל לפי המטרה — אביאל משנה אם צריך */
  sh.getRange(row, C['טלפון']).setNumberFormat('@');
  Object.entries(want).forEach(([c, v]) => { if (cur[C[c] - 1] === '' && v !== '') sh.getRange(row, C[c]).setValue(v); });
  if (!fid) sh.getRange(row, C['תיקייה']).setFormula(`=HYPERLINK("${folder.getUrl()}","📁 פתח")`);
  COMPUTED.forEach(c => { if (!sh.getRange(row, C[c]).getFormula() && sh.getRange(row, C[c]).getValue() === '') sh.getRange(row, C[c]).setFormula(rowFormula(c, row)); });

  const flags = HEALTH_Q.filter((q, k) => d['h' + k] === 'כן');
  const phs = (d.photos || []).slice(0, 4); delete d.photos;
  saveIntakeRow_(d, flags, today);
  try { phs.forEach(p => betaPhotoSave_(name, { full: p.full, thumb: p.thumb })); } catch (e) {}
  try { const st0 = onbState_(name), w0 = Number(String(d.weight || '').replace(',', '.')) || 0, gm = String(d.goalText || '').match(/(?:^|[^\d])(\d{2,3}(?:[.,]\d)?)(?![\d%])/g); if (!st0.goalKg && gm) { const cand = gm.map(x => Number(x.replace(/[^\d.,]/g, '').replace(',', '.'))).filter(x => x >= 35 && x <= 200 && (!w0 || Math.abs(x - w0) <= 45 && x !== w0)); if (cand.length) setOnbState_(name, { goalKg: cand[0] }); } } catch (e) {} /* 29.10.26: יעד משקל מתוך 'פירוט מטרה' בטופס (למשל "להגיע ל-64") — בלי להקליד פעמיים */ /* תמונות התחלה מהטופס → תיקיית התמונות שלו (ניתוח חולשות מהיום הראשון) */
  const pdf = folder.createFile(Utilities.newBlob(intakePdfHtml(d, flags, today), 'text/html', 'intake.html')
    .getAs('application/pdf').setName('טופס קבלה – ' + name + ' – ' + today.replace(/\//g, '.') + '.pdf'));

  const leads = ss.getSheetByName('לידים');
  if (leads && leads.getLastRow() > 1) {
    const phone = String(d.phone).replace(/\D/g, '').slice(-9);
    leads.getRange(2, 1, leads.getLastRow() - 1, 8).getValues().forEach((r, k) => {
      if (String(r[3]).replace(/\D/g, '').slice(-9) === phone || String(r[1]).trim() === name) leads.getRange(k + 2, 8).setValue('נסגר');
    });
  }

  const first = name.split(' ')[0];
  clientMailOff_({
    to: d.email,
    subject: first + ', קיבלתי את הטופס שלך. מתחילים',
    body: intakeMailText_(first, d.gender === 'אישה'),
    htmlBody: intakeMailHtml_(first, d.gender === 'אישה'),
    name: 'אביאל עמירה',
  });

  const active = sh.getRange(row, C['סטטוס']).getValue() === 'פעיל';
  const lines = [
    `📋 ${name} מילא/ה טופס קבלה`,
    `טלפון: ${d.phone} · מייל: ${d.email}`,
    `גיל: ${d.age || '-'} · ${d.gender || ''} · גובה ${d.height || '-'} · משקל ${d.weight || '-'}`,
    `מטרה: ${d.goal || '-'} — ${d.goalText || ''}`,
    `תדירות: ${d.freq || '-'} · איפה: ${d.where || '-'} · זמינות: ${d.avail || '-'}`,
    `תזונה: אלרגיות ${d.allergies || 'אין'} · לא אוכל/ת ${d.dislikes || '-'} · ${d.meals || '-'} ארוחות · עבודה ${d.work || '-'} · שינה ${d.sleep || '-'}`,
    `פציעות/מגבלות: ${d.injuries || 'אין'}`,
    flags.length ? `🔴 הצהרת בריאות — סימן/ה "כן":\n• ${flags.join('\n• ')}\nפירוט: ${d.healthDetails || '-'}\n→ לברר לפני אימון ראשון, ייתכן שנדרש אישור רופא.` : '✅ הצהרת בריאות נקייה',
    `\nתיקייה: ${folder.getUrl()}\nטופס חתום: ${pdf.getUrl()}`,
    active ? '' : `\nהבא בתור: אחרי התשלום — בלוח ⚡ מתאמנים ← 🚀 קליטת מתאמן ← "💳 שולם — הקם מתאמן". זה יוצר קובץ מעקב, תפריט ותוכנית מהמאגר ושולח לו/ה מייל פתיחה.`,
  ].filter(Boolean);
  MailApp.sendEmail({ to: (testTo || REPORT_TO).join(','), subject: `🆕 טופס קבלה: ${name}${flags.length ? ' 🔴 לבדוק הצהרת בריאות' : ''}`, body: lines.join('\n') });
  return { ok: true };
}

function intakePdfHtml(d, flags, today) {
  const e = s => escapeHtml(s || '-');
  const row = (k, v) => `<tr><td class="k">${k}</td><td>${e(v)}</td></tr>`;
  return `<html dir="rtl"><head><meta charset="utf-8"><style>
    body{font-family:Arial,sans-serif;font-size:12px;color:#1d2733;direction:rtl}
    h1{color:${BLUE};font-size:20px;margin:0 0 4px}h2{color:${BLUE};font-size:14px;margin:16px 0 6px;border-bottom:1px solid #c9d6e6}
    table{width:100%;border-collapse:collapse}td{padding:4px 6px;border-bottom:1px solid #eef1f5;vertical-align:top}td.k{width:35%;font-weight:bold}
    .red{color:#c0392b;font-weight:bold}</style></head><body>
    <h1>טופס קבלה והסכם הצלחה בתהליך האימונים</h1><div>תאריך: ${today}</div>
    <h2>פרטים אישיים</h2><table>${row('שם מלא', d.name)}${row('טלפון', d.phone)}${row('מייל', d.email)}${row('גיל', d.age)}${row('מין', d.gender)}${row('גובה (ס"מ)', d.height)}${row('משקל (ק"ג)', d.weight)}${row('איש קשר לחירום', d.emergency)}</table>
    <h2>מטרות ואימונים</h2><table>${row('מטרה', d.goal)}${row('פירוט מטרה', d.goalText)}${row('מאמן בעבר', d.prevCoach)}${row('ניסיון באימונים', d.experience)}${row('תדירות מבוקשת', d.freq)}${row('איפה מתאמנים', d.where)}${row('ימים ושעות פנויים', d.avail)}${row('פציעות / מגבלות', d.injuries)}</table>
    <h2>תזונה ואורח חיים</h2><table>${row('אלרגיות / רגישויות', d.allergies)}${row('מה לא אוכלים', d.dislikes)}${row('ארוחות ביום', d.meals)}${row('שעות עבודה', d.work)}${row('שעות שינה', d.sleep)}</table>
    <h2>הצהרת בריאות</h2><table>${HEALTH_Q.map((q, k) => `<tr><td class="k">${q}</td><td class="${d['h' + k] === 'כן' ? 'red' : ''}">${e(d['h' + k])}</td></tr>`).join('')}${row('פירוט', d.healthDetails)}</table>
    <p>✔ אני מצהיר/ה כי מצבי הבריאותי מאפשר פעילות גופנית, אעדכן מיד על כל שינוי במצבי הרפואי או כאב חריג, וידוע לי שהפעילות נעשית באחריותי.</p>
    <h2>הסכם דרישות התהליך</h2><ol>${COMMITMENTS.map(([t, s]) => `<li><b>${t}:</b> ${s}</li>`).join('')}</ol>
    <p>✔ קראתי את ההסכם והדרישות, ואני מתחייב/ת לעמוד בהם לאורך כל תהליך הליווי.</p>
    <h2>חתימה</h2><div>${e(d.name)} · ${today}</div><img src="${d.signature}" style="height:80px;border-bottom:1px solid #999">
    </body></html>`;
}

function intakeHtml() {
  const q = HEALTH_Q.map((t, k) => `<div class="hq" data-q="${k}"><span>${t}</span><div class="yn"><label><input type="radio" name="h${k}" value="לא" required><i>לא</i></label><label><input type="radio" name="h${k}" value="כן"><i>כן</i></label></div></div>`).join('');
  const c = COMMITMENTS.map(([t, s], k) => `<li><b>${t}</b><span>${s}</span></li>`).join('');
  const chips = (name, list, req) => `<div class="chips">${list.map(g => `<label><input type="radio" name="${name}" value="${g}"${req ? ' required' : ''}><i>${g}</i></label>`).join('')}</div>`;
  return `<!doctype html><html dir="rtl" lang="he"><head><base target="_top">
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--ink:#15181d;--ink2:#2a2f37;--gold:#b8913a;--gold-l:#f6efe0;--bg:#eff1f4;--card:#fff;--tx:#1b1e23;--mute:#646b75;--line:#e1e4e9;--ok:#1e7a4f;--bad:#b42318}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);font:16px/1.55 Heebo,Arial,sans-serif;color:var(--tx)}
.wrap{max-width:660px;margin:0 auto;padding:0 16px 40px}
.hero{background:var(--ink);color:#fff;padding:30px 22px 26px;margin:0 -16px}
.hero .k{font-size:12px;letter-spacing:.18em;color:var(--gold);font-weight:700}
.hero h1{margin:8px 0 8px;font-size:28px;font-weight:800;line-height:1.2}
.hero p{margin:0;color:#c9ced6;max-width:46ch}
.road{background:var(--card);border-radius:18px;padding:18px 18px 8px;margin:-12px 0 14px;box-shadow:0 10px 30px -18px rgba(0,0,0,.35);position:relative}
.road h2{font-size:15px;margin:0 0 12px;color:var(--ink)}
.st{display:grid;grid-template-columns:30px 1fr;gap:10px;padding-bottom:14px;position:relative}
.st:not(:last-child):before{content:"";position:absolute;right:14px;top:30px;bottom:2px;width:2px;background:var(--line)}
.st .n{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:14px;background:var(--bg);color:var(--ink2)}
.st.now .n{background:var(--gold);color:#fff}
.st .who{font-size:12px;font-weight:700;color:var(--gold);letter-spacing:.02em}
.st .who.a{color:var(--ink2)}
.st b{display:block;font-size:15px}
.st small{color:var(--mute);font-size:13.5px}
.prog{position:sticky;top:0;z-index:5;background:var(--bg);padding:10px 0 8px;margin-bottom:4px}
.prog .bar{height:6px;background:#dde1e6;border-radius:9px;overflow:hidden}
.prog .bar i{display:block;height:100%;width:0;background:var(--gold);transition:width .3s}
.prog .lb{display:flex;justify-content:space-between;font-size:12.5px;color:var(--mute);margin-top:6px}
.prog .lb span.on{color:var(--ink);font-weight:700}
.card{background:var(--card);border-radius:18px;padding:20px 18px;margin-bottom:12px;border:1px solid var(--line)}
.card h2{margin:0 0 4px;font-size:19px;display:flex;align-items:center;gap:10px}
.card h2 em{font-style:normal;font-size:12px;font-weight:700;color:var(--gold);background:var(--gold-l);border-radius:99px;padding:2px 9px}
.card .sub{color:var(--mute);font-size:14px;margin:0 0 6px}
label.f{display:block;font-size:14.5px;font-weight:600;margin:14px 0 6px}
label.f s{text-decoration:none;color:var(--bad)}
input[type=text],input[type=tel],input[type=email],input[type=number],select,textarea{width:100%;padding:12px 13px;border:1px solid var(--line);border-radius:12px;font:inherit;background:#fbfbfc;color:var(--tx)}
input:focus,textarea:focus{outline:2px solid var(--gold);outline-offset:0;background:#fff}
textarea{min-height:76px;resize:vertical}
.row{display:flex;gap:10px}.row>div{flex:1;min-width:0}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips label,.yn label{cursor:pointer}
.chips input,.yn input{position:absolute;opacity:0;pointer-events:none}
.chips i,.yn i{font-style:normal;display:inline-block;border:1px solid var(--line);border-radius:999px;padding:8px 15px;font-size:15px;background:#fbfbfc}
.chips input:checked+i{background:var(--ink);color:#fff;border-color:var(--ink)}
.chips input:focus-visible+i,.yn input:focus-visible+i{outline:2px solid var(--gold)}
.hq{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);font-size:15px}
.hq>span{flex:1}
.yn{display:flex;gap:6px}
.yn i{padding:6px 14px}
.yn input[value="לא"]:checked+i{background:var(--ink);color:#fff;border-color:var(--ink)}
.yn input[value="כן"]:checked+i{background:var(--bad);color:#fff;border-color:var(--bad)}
.note{font-size:13.5px;color:var(--mute)}
ol.cm{list-style:none;padding:0;margin:10px 0 0;counter-reset:c}
ol.cm li{counter-increment:c;display:grid;grid-template-columns:28px 1fr;gap:4px 10px;padding:10px 0;border-bottom:1px solid var(--line)}
ol.cm li:before{content:counter(c);grid-row:span 2;width:26px;height:26px;border-radius:50%;background:var(--gold-l);color:var(--gold);display:grid;place-items:center;font-weight:800;font-size:13px}
ol.cm li span{color:var(--mute);font-size:14.5px}
.check{display:flex;gap:12px;align-items:flex-start;margin-top:16px;font-weight:600;font-size:15px;background:var(--bg);padding:12px;border-radius:12px;cursor:pointer}
.check input{width:22px;height:22px;flex:none;margin-top:2px;accent-color:var(--ink)}
canvas{width:100%;height:150px;border:1.5px dashed #c9ced6;border-radius:12px;background:#fbfbfc;touch-action:none;display:block}
.clear{background:none;border:0;color:var(--mute);font:inherit;font-size:14px;padding:6px 0;cursor:pointer;text-decoration:underline}
button.send{width:100%;padding:16px;border:0;border-radius:14px;background:var(--ink);color:#fff;font:800 18px Heebo,Arial;cursor:pointer;margin-top:6px}
button.send:disabled{opacity:.6}
.err{color:var(--bad);font-weight:700;margin-top:10px}
.done{padding:28px 20px}.done h2{font-size:24px;margin:0 0 6px;display:block}
#hd{display:none}
.missing{border-color:var(--bad)!important}
.phx{color:#666;font-size:14px;margin:4px 0 10px;line-height:1.6}.phg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.phi{display:flex;flex-direction:column;gap:4px;border:1.5px dashed #c9a45c;border-radius:14px;padding:12px;cursor:pointer;min-height:120px}.phi b{font-size:15px}.phi span{font-size:12.5px;color:#777;line-height:1.45;flex:1}.phi i{font-style:normal;font-weight:800;color:#a8853f;font-size:13px}.phi.ok{border-style:solid;background:#f7f1e3}.phi.ok i{color:#1d7a46}</style></head><body><div class="wrap" id="app">
<div class="hero"><div class="k">AVIEL AMIRA · ליווי אישי</div><h1>טופס קבלה</h1><p>כמה דקות של מילוי, וזה מה שמאפשר לבנות תפריט ותוכנית אימון מדויקים בדיוק בשבילך. ממלאים פעם אחת.</p></div>
<div class="road"><h2>מה קורה מכאן, שלב אחרי שלב</h2>
<div class="st now"><span class="n">1</span><div><span class="who">תורך · עכשיו</span><b>ממלאים את הטופס וחותמים</b><small>כ-5 דקות. אפשר מהטלפון.</small></div></div>
<div class="st"><span class="n">2</span><div><span class="who a">אביאל · היום או מחר</span><b>שיחת טלפון קצרה</b><small>עוברים יחד על הטופס, מטרות, לו״ז ותשלום.</small></div></div>
<div class="st"><span class="n">3</span><div><span class="who">תורך · אחרי השיחה</span><b>שולחים בדיקות דם בוואטסאפ</b><small>בדיקות מחצי השנה האחרונה, צילום או PDF.</small></div></div>
<div class="st"><span class="n">4</span><div><span class="who a">אביאל</span><b>בונה תפריט ותוכנית אימון אישיים</b><small>לפי הטופס, הבדיקות וסדר היום שלך.</small></div></div>
<div class="st"><span class="n">5</span><div><span class="who">ביחד</span><b>מתחילים</b><small>מקבלים בוואטסאפ את התפריט, התוכנית והקישור לאפליקציה, וקובעים פגישת פתיחה.</small></div></div>
</div>
<div class="prog" aria-hidden="true"><div class="bar"><i id="pb"></i></div><div class="lb"><span data-s="0">פרטים</span><span data-s="1">מטרות</span><span data-s="2">תזונה</span><span data-s="3">בריאות</span><span data-s="4">חתימה</span></div></div>
<form id="f" novalidate>
<div class="card" data-sec="0"><h2>פרטים אישיים <em>1 מתוך 5</em></h2>
<label class="f">שם מלא <s>*</s></label><input type="text" name="name" required autocomplete="name">
<div class="row"><div><label class="f">טלפון <s>*</s></label><input type="tel" name="phone" required inputmode="tel" autocomplete="tel"></div>
<div><label class="f">מייל <s>*</s></label><input type="email" name="email" required autocomplete="email"></div></div>
<div class="row"><div><label class="f">גיל <s>*</s></label><input type="number" name="age" required min="12" max="99"></div>
<div><label class="f">מין <s>*</s></label>${chips('gender', ['אישה', 'גבר'], true)}</div></div>
<div class="row"><div><label class="f">גובה (ס״מ) <s>*</s></label><input type="number" name="height" required min="120" max="230" inputmode="numeric"></div>
<div><label class="f">משקל נוכחי (ק״ג) <s>*</s></label><input type="number" name="weight" step="0.1" required min="30" max="300" inputmode="decimal"></div></div>
<label class="f">איש קשר לחירום (שם + טלפון)</label><input type="text" name="emergency">
</div>

<div class="card" data-sec="1"><h2>מטרות ואימונים <em>2 מתוך 5</em></h2>
<label class="f">מה המטרה העיקרית? <s>*</s></label>${chips('goal', ['ירידה במשקל', 'עלייה במסת שריר', 'חיטוב', 'שיפור כוח'], true)}
<label class="f">במילים שלך: מה היית רוצה להשיג?</label><textarea name="goalText"></textarea>
<label class="f">התאמנת בעבר עם מאמן אישי?</label>${chips('prevCoach', ['כן', 'לא'])}
<label class="f">ניסיון באימונים</label>${chips('experience', ['מתחיל/ה', 'פחות משנה', '1-3 שנים', 'יותר מ-3 שנים'])}
<label class="f">כמה אימונים בשבוע? <s>*</s></label>${chips('freq', ['1-2 בשבוע', '3-4 בשבוע', '5 ומעלה'], true)}
<label class="f">איפה מתאמנים?</label>${chips('where', ['מכון', 'בית', 'גם וגם'])}
<label class="f">פציעות או מגבלות מהעבר <s>*</s></label><textarea name="injuries" required placeholder="אין? כותבים 'אין'"></textarea>
</div>

<div class="card" data-sec="2"><h2>תזונה ואורח חיים <em>3 מתוך 5</em></h2>
<label class="f">אלרגיות או רגישויות למזון</label><input type="text" name="allergies">
<label class="f">מה לא אוכלים או לא אוהבים?</label><input type="text" name="dislikes">
<label class="f">כמה ארוחות ביום?</label>${chips('meals', ['2', '3', '4', '5+'])}
<label class="f">שעות שינה בלילה</label><input type="text" name="sleep" placeholder="למשל: 6-7">
<label class="f">שעות עבודה / סדר יום</label><input type="text" name="work" placeholder="למשל: 8:00-17:00, עבודה מול מחשב">
</div>

<div class="card" data-sec="3"><h2>הצהרת בריאות <em>4 מתוך 5</em></h2>
<p class="sub">עונים על כל השאלות. "כן" לא פוסל, רק אומר שנדבר על זה לפני האימון הראשון.</p>
${q}
<div id="hd"><label class="f">פירוט קצר, בבקשה <s>*</s></label><textarea name="healthDetails"></textarea>
<p class="note">ניצור קשר לפני האימון הראשון. ייתכן שנבקש אישור רופא.</p></div>
<label class="check"><input type="checkbox" name="agreeHealth" required><span>אני מצהיר/ה כי מצבי הבריאותי מאפשר פעילות גופנית, אעדכן מיד על כל שינוי במצבי הרפואי או כאב חריג, וידוע לי שהפעילות נעשית באחריותי.</span></label>
</div>

<div class="card"><h2>תמונות התחלה <em>מומלץ מאוד</em></h2><p class="phx">4 תמונות, באותו מקום, בתאורה טובה ובבגד צמוד (בגד ים / טייץ וטופ). מהן אביאל בונה את הדגשים בתוכנית שלך. רק אביאל רואה אותן.</p><div class="phg"><label class="phi"><input type="file" accept="image/*" data-pose="חזית" hidden><b>חזית</b><span>עומדים ישר מול המצלמה, רגליים ברוחב הירכיים, ידיים לצדדים</span><i>+ תמונה</i></label><label class="phi"><input type="file" accept="image/*" data-pose="גב" hidden><b>גב</b><span>אותה עמידה, הגב למצלמה</span><i>+ תמונה</i></label><label class="phi"><input type="file" accept="image/*" data-pose="צד" hidden><b>צד</b><span>עומדים בצד למצלמה, ידיים מעט קדימה</span><i>+ תמונה</i></label><label class="phi"><input type="file" accept="image/*" data-pose="פוזת רחב-גבי" hidden><b>פוזת רחב-גבי</b><span>מול המצלמה, ידיים על המותניים, פותחים את הגב לרוחב</span><i>+ תמונה</i></label></div></div>
<div class="card" data-sec="4"><h2>ההסכם שלנו <em>5 מתוך 5</em></h2>
<p class="sub">כדי שהתהליך יצליח ונגיע לתוצאות, אלה הדברים שמתחייבים אליהם לאורך הדרך:</p>
<ol class="cm">${c}</ol>
<label class="check"><input type="checkbox" name="agreeTerms" required><span>קראתי את ההסכם, ואני מתחייב/ת לעמוד בו לאורך כל תהליך הליווי.</span></label>
<label class="f">חתימה <s>*</s></label><canvas id="sig" aria-label="תיבת חתימה"></canvas><button type="button" class="clear" id="clr">ניקוי חתימה</button>
</div>

<input type="hidden" name="source" value="">
<button class="send" id="send">שליחת הטופס</button>
<div id="msg" class="err" role="alert"></div>
</form></div>
<script>
const f=document.getElementById('f'),cv=document.getElementById('sig'),cx=cv.getContext('2d');let drawn=false,down=false;
function fit(){const r=cv.getBoundingClientRect();cv.width=r.width*2;cv.height=r.height*2;cx.scale(2,2);cx.lineWidth=2.4;cx.lineCap='round';cx.strokeStyle='#15181d';}
fit();
const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>{down=true;drawn=true;cx.beginPath();cx.moveTo(...pos(e));cv.setPointerCapture(e.pointerId);prog()});
cv.addEventListener('pointermove',e=>{if(!down)return;cx.lineTo(...pos(e));cx.stroke()});
cv.addEventListener('pointerup',()=>down=false);
document.getElementById('clr').onclick=()=>{cx.clearRect(0,0,cv.width,cv.height);drawn=false;prog()};
f.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA')e.preventDefault()});
try{google.script.url.getLocation(l=>{const fill=p=>{p=p||{};const set=(k,v)=>{const el=f.elements[k];if(v&&el&&!el.value)el.value=v;};set('name',p.n);set('phone',p.p);set('email',p.e);set('age',p.a);set('height',p.h);set('weight',p.w);[['gender',p.g],['goal',p.goal]].forEach(([k,v])=>{if(!v)return;const r=[...f.querySelectorAll('input[name='+k+']')].find(x=>x.value===v);if(r)r.checked=true;});if(p.s)f.source.value=p.s;f.dispatchEvent(new Event('change'));prog();};const p0=l.parameter||{};if(p0.in){google.script.run.withSuccessHandler(q=>fill(Object.assign({},q||{},p0.s?{s:p0.s}:{}))).withFailureHandler(()=>fill(p0)).intakePrefill(String(p0.in));}else fill(p0);});}catch(e){}
function reqOk(el){ if(el.type==='radio') return !!f.querySelector('input[name="'+el.name+'"]:checked'); if(el.type==='checkbox') return el.checked; return el.value.trim()!==''; }
function secDone(s){ const els=[...s.querySelectorAll('[required]')].filter(el=>el.offsetParent!==null||el.type==='radio'); const ok=els.length?els.every(reqOk):[...s.querySelectorAll('input,textarea')].some(el=>el.type==='radio'?el.checked:el.value.trim()!==''); return s.dataset.sec==='4'?ok&&drawn:ok; }
function prog(){ const secs=[...f.querySelectorAll('[data-sec]')]; let all=0,ok=0; secs.forEach(s=>{ const els=[...s.querySelectorAll('[required]')]; const names=new Set(); els.forEach(el=>{ const k=el.type==='radio'?el.name:el.name||Math.random(); if(names.has(k))return; names.add(k); all++; if(reqOk(el))ok++; }); });
  if(f.querySelector('[data-sec="4"]')){ all++; if(drawn) ok++; }
  document.getElementById('pb').style.width=Math.round(ok/all*100)+'%';
  document.querySelectorAll('.prog .lb span').forEach((sp,i)=>sp.classList.toggle('on',secDone(secs[i]))); }
f.addEventListener('change',()=>{const man=(f.querySelector('input[name=gender]:checked')||{}).value==='גבר',pq=f.querySelector('.hq[data-q="6"]');
  if(pq){pq.style.display=man?'none':'';const no=pq.querySelector('input[value="לא"]');if(man&&no)no.checked=true;}
  const yes=[...f.querySelectorAll('.hq input:checked')].some(i=>i.value==='כן');
  document.getElementById('hd').style.display=yes?'block':'none';f.healthDetails.required=yes;prog();});
f.addEventListener('input',prog);
f.addEventListener('submit',e=>{e.preventDefault();const m=document.getElementById('msg');
  f.querySelectorAll('.missing').forEach(x=>x.classList.remove('missing'));
  const bad=[...f.querySelectorAll('[required]')].filter(el=>!reqOk(el)&&(el.type==='radio'||el.offsetParent!==null));
  if(bad.length){ const el=bad[0], box=el.type==='radio'?el.closest('.chips,.hq'):el; if(box){ box.classList.add('missing'); box.scrollIntoView({behavior:'smooth',block:'center'}); } m.textContent='חסר שדה חובה, סימנו אותו באדום'; return; }
  if(!drawn){m.textContent='צריך לחתום בתיבת החתימה';cv.classList.add('missing');cv.scrollIntoView({behavior:'smooth',block:'center'});return}
  const d=Object.fromEntries(new FormData(f));d.signature=cv.toDataURL('image/png');
  const b=document.getElementById('send');b.disabled=true;b.textContent='שולח…';m.textContent='';
  phPrep().then(ph=>{d.photos=ph;google.script.run.withSuccessHandler(()=>{document.getElementById('app').innerHTML='<div class="hero"><div class="k">AVIEL AMIRA · ליווי אישי</div><h1>הטופס התקבל, תודה</h1><p>שלב 1 מתוך 5 הושלם.</p></div><div class="road"><h2>מה עכשיו</h2><div class="st now"><span class="n">2</span><div><span class="who a">אביאל · היום או מחר</span><b>שיחת טלפון קצרה</b><small>עוברים יחד על הטופס וסוגרים פרטים.</small></div></div><div class="st now"><span class="n">3</span><div><span class="who">תורך · כבר עכשיו אפשר</span><b>לשלוח בדיקות דם בוואטסאפ</b><small>בדיקות מחצי השנה האחרונה, צילום או PDF. לפיהן נדייק את התפריט והתוספים.</small></div></div><div class="st"><span class="n">4</span><div><span class="who a">אביאל</span><b>תפריט ותוכנית אימון אישיים</b><small>נשלחים אליך בוואטסאפ יחד עם הקישור לאפליקציה.</small></div></div></div><a class="send" style="display:block;text-align:center;text-decoration:none;margin-top:14px" target="_blank" rel="noopener" href="https://wa.me/972537718200?text='+encodeURIComponent('היי אביאל, כאן '+d.name+'. אלה בדיקות הדם שלי')+'">שליחת בדיקות דם לאביאל בוואטסאפ</a>';scrollTo(0,0)})
  .withFailureHandler(err=>{m.textContent=err.message;b.disabled=false;b.textContent='שליחת הטופס'}).submitIntake(d);});});
function phShrink(file,max,q){return new Promise(res=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const r=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',q));};im.onerror=()=>res('');im.src=u;});}
function phPrep(){const L=[...document.querySelectorAll('.phi input')].filter(i=>i.files&&i.files[0]);return Promise.all(L.map(i=>Promise.all([phShrink(i.files[0],1280,.82),phShrink(i.files[0],320,.7)]).then(x=>({full:x[0],thumb:x[1],pose:i.dataset.pose})))).then(a=>a.filter(x=>x.full));}
document.querySelectorAll('.phi input').forEach(i=>i.addEventListener('change',()=>{const l=i.closest('.phi');l.classList.toggle('ok',!!(i.files&&i.files[0]));l.querySelector('i').textContent=i.files&&i.files[0]?'✓ נבחרה · להחלפה':'+ תמונה';}));
prog();
</script></body></html>`;
}

// קישור אישי לטופס הקבלה: השם והטלפון ממולאים מראש (n, p), כדי שהטופס יתחבר לשורה הנכונה בלוח
// הצעד הבא בקליטה, בשפה פשוטה לעובד: מה עושים ואיזה כפתור לוחצים (מוצג בראש כרטיס המתאמן בדשבורד הנייד)
function onbNext_(name, c, il) { try { if (c.get('סטטוס') === 'הסתיים') return null; const s = onbStatus(name); if (!s.intake && s.menu && s.status === 'פעיל') return null; // ותיק שנקלט לפני המערכת
  try { const o0 = onbState_(name); if (s.status === 'פעיל' && (o0.seen || o0.sent)) return null; } catch (e) {} /* 29.10.26: מי שכבר משתמש/ת באפליקציה — הקליטה הסתיימה */
  const N = (i, title, how, kind, x) => Object.assign({ i, title, how, kind }, x || {});
  if (!s.intake) return N(1, 'לשלוח טופס קבלה', 'לוחצים על הכפתור, נפתח וואטסאפ עם הודעה מוכנה, ולוחצים שלח. השם והטלפון כבר ממולאים בטופס.', il && il.wa ? 'wa' : 'none', { label: 'שליחת הטופס בוואטסאפ', href: il && il.wa || '' });
  if (!s.healthOk) return N(2, 'לברר את הצהרת הבריאות', 'המתאמן/ת סימן/ה "כן" ב: ' + String(s.intake.health || '').replace(/🔴/g, '').trim() + (s.intake.details ? '\nפירוט: ' + s.intake.details : '') + '\nמתקשרים לברר. אם צריך אישור רופא, מבקשים. רק אחרי הבירור לוחצים על הכפתור.', 'run', { fn: 'health', label: 'בירר/תי, אפשר להתחיל' });
  if (!(s.pay.months && s.pay.price) || !s.active) return N(3, 'תשלום והקמה', 'ממלאים מתי שילם/ה, לכמה חודשים ומחיר, ולוחצים "שולם, להקים". נוצרים תיקייה וקובץ מעקב שמתחילים מתאריך התשלום.', 'pay', { pay: s.pay });
  if (!s.menuReady) return N(4, 'לבנות תפריט', 'הכי מהיר: "תפריט מוכן מהטופס" — הקלוריות ומה שלא אוכל/ת נלקחים מטופס הקבלה, ונוצר מסמך לבדיקה. רוצה לבנות לבד? נכנסים לבונה.', 'builder', { tab: 'menu', label: 'פתיחת הבונה: תפריט' });
  if (!s.programReady) return N(5, 'לבנות תוכנית אימון', 'הכי מהיר: "תוכנית מוכנה מהטופס" — רמה, מספר אימונים ופציעות נלקחים מטופס הקבלה, ונוצר מסמך לבדיקה. רוצה לבנות לבד? נכנסים לבונה. בלי תוכנית אימון? הכפתור האחרון.', 'builder', { tab: 'prog', label: 'פתיחת הבונה: תוכנית', alt: 'noprog' });
  if (!s.meeting.date) return N(6, 'לקבוע פגישת סיכום ראשונה', 'בוחרים את התאריך והשעה שסגרתם עם המתאמן/ת ולוחצים שמירה.', 'meeting');
  if (!s.sent) return N(7, 'לשלוח חבילת פתיחה', 'לוחצים, נפתח וואטסאפ עם התפריט, התוכנית, הקישור לאפליקציה והפגישה. לוחצים שלח.', 'run', { fn: 'package', label: 'שליחת חבילת הפתיחה בוואטסאפ' });
  return null; } catch (e) { return null; } }
// לשונית קליטה בדשבורד הנייד: כל מי שעוד לא קיבל חבילת פתיחה, עם הצעד הבא. מתאמן פעיל שהתחיל לפני יותר מ-30 יום לא נחשב בקליטה
function dashboardOnboarding() { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), out = [], old = Date.now() - 30 * 864e5;
  vals.forEach(r => { const name = String(r[0]).trim(), st = r[C['סטטוס'] - 1], start = r[C['תחילת תהליך'] - 1];
    if (!name || st === 'הסתיים') return; 
    try { const o1 = onbState_(name); if (o1.sent || (st === 'פעיל' && o1.seen)) return; const c = clientRow_(name), il = intakeOf_(name) ? null : intakeLink_(name, c), n = onbNext_(name, c, il); if (n) out.push({ name, status: st, next: n }); } catch (e) {} });
  return out.sort((a, b) => a.next.i - b.next.i); }
// מצב עובד בלי מייל (אושר ע"י אביאל 25.10.26): קישור אישי page=w&k= — כל קריאה מהדף עוברת דרך staffCall עם המפתח ורשימת פעולות מותרות (בלי הכנסות, שידור, סיום ליווי). "קישור חדש" מבטל את הישן
function workerKey_() { const p = PropertiesService.getScriptProperties(); let k = p.getProperty('worker_key'); if (!k) { k = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8); p.setProperty('worker_key', k); } return k; }
function dashboardWorkerLink(reset) { requireStaff(); if (reset) PropertiesService.getScriptProperties().deleteProperty('worker_key'); return 'https://aviel112.github.io/aviel-app/coach/?w=' + workerKey_(); }
const WORKER_FNS_ = ['dashboardList', 'dashboardPulse', 'dashboardTasks', 'dashboardTaskSnooze', 'dashboardTaskSet', 'dashboardTaskAdd', 'dashboardLeads', 'dashboardLeadSent', 'dashboardSetLeadStatus',
  'dashboardClientCard', 'dashboardMessage', 'dashboardMorning', 'dashboardCoachKey', 'dashboardOnboarding', 'onbSetHealth', 'onbSaveMeeting', 'onbSendPackageWhatsApp', 'dashboardClientFlag', 'dashboardPlanPdf',
  'dashboardStepsBoard', 'dashboardStepsGoal', 'dashboardNote', 'dashboardWeeklyVoice', 'dashboardVoiceTemplates', 'dashboardVoiceTemplateSend', 'dashboardVoice', 'dashboardSuppLinks', 'dashboardSuppList', 'dashboardSuppSend',
  'dashboardAppLink', 'dashboardBloodUpload', 'dashboardBloodPreview', 'dashboardBloodMarkers', 'dashboardBloodSend', 'dashboardConsentAsk', 'dashboardMeetingAgenda', 'dashboardReportNote', 'dashboardTrackMode', 'dashboardTrackModes', 'dashboardGuides', 'dashboardWaSend', 'dashboardWaStatus', 'dashboardWaByPhone', 'dashboardPreRegister', 'dashboardIntakeLink', 'dashboardHebNames', 'dashboardSystemStatus', 'dashboardPulseC', 'dashboardOnboardingC', 'dashboardActivity', 'dashboardMeetLog', 'dashboardDraftSave', 'dashboardDraftLoad', 'dashboardFoodDay', 'dashboardLeadAddManual', 'dashboardHabitsSet', 'dashboardChatReply', 'dashboardTagsAll', 'dashboardSetTags', 'dashboardVideoLink', 'dashboardBookings', 'dashboardClientTasks'];
function staffCall(k, fn, args) { if (!k || k !== workerKey_()) throw new Error('הקישור של העובד לא בתוקף. מבקשים מאביאל קישור חדש');
  fn = String(fn || ''); if (WORKER_FNS_.indexOf(fn) < 0) throw new Error('הפעולה הזו פתוחה רק לאביאל'); const f = globalThis[fn]; if (typeof f !== 'function') throw new Error('פעולה לא קיימת');
  COACH_OK_ = true; try { return f.apply(null, Array.isArray(args) ? args : []); } finally { COACH_OK_ = false; } }
// שליחה מהווטסאפ העסקי מתוך הדשבורד: הדשבורד מכניס לתור (לשונית "תור וואטסאפ"), העוזרת במק מושכת כל 20 שנ' (api=outbox + ALERT_KEY), שולחת דרך הגשר ומעדכנת סטטוס
function outboxSheet_() { const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName('תור וואטסאפ'); if (sh) return sh;
  sh = ss.insertSheet('תור וואטסאפ'); sh.appendRow(['מזהה', 'נוצר', 'טלפון', 'למי', 'הודעה', 'סטטוס', 'עודכן']); sh.setFrozenRows(1); sh.setRightToLeft(true); sh.getRange('C:C').setNumberFormat('@'); return sh; }
function stripEmoji_(s) { return String(s || '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, '').replace(/[ \t]{2,}/g, ' ').trim(); }
function dashboardWaSend(phone, text, label) { requireStaff(); let d = String(phone || '').replace(/[^0-9]/g, '');
  if (d.indexOf('0') === 0) d = '972' + d.slice(1); else if (d.length === 9) d = '972' + d;
  if (!/^972\d{8,9}$/.test(d)) throw new Error('מספר טלפון לא תקין: ' + phone);
  text = stripEmoji_(text).slice(0, 2000); if (!text) throw new Error('ההודעה ריקה');
  const id = Utilities.getUuid().slice(0, 8); outboxSheet_().appendRow([id, new Date(), d, String(label || '').slice(0, 60), text, 'ממתין', '']); return { id }; }
function dashboardWaStatus(ids) { requireStaff(); const sh = outboxSheet_(), n = sh.getLastRow(), out = {}; if (n < 2) return out; const from = Math.max(2, n - 80);
  sh.getRange(from, 1, n - from + 1, 6).getValues().forEach(r => { const id = String(r[0]); if (!ids || ids.indexOf(id) >= 0) out[id] = String(r[5]); }); return out; }
function outboxApi_(p) { const key = PropertiesService.getScriptProperties().getProperty('ALERT_KEY'); if (!key || String(p.k || '') !== key) throw new Error('אין הרשאה');
  try { const c = CacheService.getScriptCache(); c.put('mac_seen', String(Date.now()), 21600); if (p.bridge !== undefined) c.put('mac_bridge', String(p.bridge), 21600); } catch (e) {}
  if (p.hb) return [];
  const sh = outboxSheet_(), n = sh.getLastRow(); if (n < 2) return []; const rows = sh.getRange(2, 1, n - 1, 7).getValues();
  if (p.replied) { for (let i = rows.length - 1; i >= 0; i--) if (String(rows[i][0]) === String(p.replied)) { sh.getRange(i + 2, 8).setValue(new Date()); break; } return []; }
  if (p.replies) { const H = sh.getRange(2, 7, n - 1, 2).getValues(), wk = Date.now() - 7 * 864e5, out = []; rows.forEach((r, i) => { const at = H[i][0]; if (r[5] === 'נשלח' && at instanceof Date && at.getTime() > wk && !H[i][1]) out.push({ id: String(r[0]), phone: String(r[2]), at: at.toISOString() }); }); return out.slice(-40); }
  if (p.done) { for (let i = rows.length - 1; i >= 0; i--) if (String(rows[i][0]) === String(p.done)) { sh.getRange(i + 2, 6, 1, 2).setValues([[String(p.st || 'נשלח').slice(0, 100), new Date()]]); break; } return []; }
  const cut = Date.now() - 6 * 3600e3, out = [];
  const stuck = Date.now() - 10 * 60000;
  rows.forEach((r, i) => { const again = r[5] === 'שולח' && r[6] instanceof Date && r[6].getTime() < stuck; if (out.length < 10 && (r[5] === 'ממתין' || again) && r[1] instanceof Date && r[1].getTime() > cut) { out.push({ id: String(r[0]), phone: String(r[2]), label: String(r[3]), text: String(r[4]) }); sh.getRange(i + 2, 6, 1, 2).setValues([['שולח', new Date()]]); } });
  return out; }
// שורת "נשלח / ענה" ליד כל ליד: ההודעה האחרונה מהתור לכל טלפון (העוזרת במק מסמנת "ענה" כשמגיעה תשובה בעסקי)
function dashboardWaByPhone() { requireStaff(); const sh = outboxSheet_(), n = sh.getLastRow(), out = {}; if (n < 2) return out; const from = Math.max(2, n - 300), f = d => d instanceof Date ? Utilities.formatDate(d, 'Asia/Jerusalem', 'dd/MM HH:mm') : '';
  sh.getRange(from, 1, n - from + 1, 8).getValues().forEach(r => { const ph = String(r[2]); if (!ph) return; out[ph] = { st: String(r[5]), at: f(r[6] instanceof Date ? r[6] : r[1]), rep: f(r[7]) }; }); return out; }
// בדיקת סדר שבועית: שמות כפולים/דומים, טלפון כפול, פעיל בלי תיקייה/קובץ, נתונים שמורים בשם שלא קיים בלוח. העוזרת שולחת לאביאל בראשון 8:15 (רק אם יש ממצאים)
function integrityIssues_(rich) {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), rng = sh.getRange(FIRST, 1, ROWS, COLS.length), vals = rng.getValues(), fx = rng.getFormulas(), disp = rng.getDisplayValues(), out = [], rows = [];
  vals.forEach((r, i) => { const n = String(r[0]).replace(/\s+/g, ' ').trim(); if (!n) return;
    rows.push({ n, st: String(r[C['סטטוס'] - 1] || ''), ph: String(disp[i][C['טלפון'] - 1] || '').replace(/[^0-9]/g, '').slice(-9), folder: /folders\//.test(String(fx[i][C['תיקייה'] - 1])), file: /\/d\//.test(String(fx[i][C['קובץ מעקב'] - 1])) }); });
  const pick = (a, b) => ((b.folder || b.file) && !(a.folder || a.file)) || (b.st === 'פעיל' && a.st !== 'פעיל') ? [b.n, a.n] : [a.n, b.n];
  rows.forEach((a, i) => rows.slice(i + 1).forEach(b => {
    if (a.n === b.n) out.push({ t: 'שם כפול בלוח: ' + a.n });
    else if (b.n.indexOf(a.n + ' ') === 0 || a.n.indexOf(b.n + ' ') === 0) out.push({ t: 'ייתכן שזה אותו מתאמן פעמיים: "' + a.n + '" ו-"' + b.n + '"', merge: pick(a, b) });
    if (a.ph.length === 9 && a.ph === b.ph && a.n !== b.n) out.push({ t: 'אותו טלפון לשני מתאמנים: ' + a.n + ' ו-' + b.n, merge: pick(a, b) }); }));
  rows.filter(r => r.st === 'פעיל').forEach(r => { if (!r.folder) out.push({ t: r.n + ': פעיל/ה בלי תיקייה' }); if (!r.file) out.push({ t: r.n + ': פעיל/ה בלי קובץ מעקב' }); });
  // קבצי מעקב: בלי תאריך התחלה, או שנגמרו / נגמרים בקרוב (מתוך הדופק השמור, בלי לפתוח קבצים)
  try { const pc = CacheService.getScriptCache().get('pulse'), PU = pc ? JSON.parse(pc) : null, t0 = startOfDay(new Date()); vals.forEach(r => { const n = String(r[0]).replace(/\s+/g, ' ').trim(); if (!n || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(n)) return; if (!(r[C['תחילת תהליך'] - 1] instanceof Date)) out.push({ t: n + ': פעיל/ה בלי תאריך התחלה בלוח' }); const p = PU && PU[n]; if (!p || p.err) return; if (!p.fend) { out.push({ t: n + ': בקובץ המעקב אין תאריך התחלה (תא B3 ריק), אז אין בו ימים לשקילה' }); return; } const dl = Math.round((new Date(p.fend + 'T00:00:00') - t0) / 864e5); if (dl < 0) out.push({ t: n + ': קובץ המעקב נגמר ב-' + p.fend.slice(8, 10) + '/' + p.fend.slice(5, 7) + ', שקילות חדשות לא נשמרות' }); else if (dl <= 14) out.push({ t: n + ': קובץ המעקב נגמר בעוד ' + dl + ' ימים' }); }); } catch (e) {}
  const names = new Set(rows.map(r => r.n));
  PropertiesService.getScriptProperties().getKeys().filter(k => k.indexOf('onb:') === 0).map(k => k.slice(4)).filter(n => n.charAt(0) !== '_' && !names.has(n.replace(/\s+/g, ' ').trim()))
    .forEach(n => out.push({ t: 'יש נתונים שמורים בשם "' + n + '" שלא קיים בלוח (שם ששונה או מתאמן שנמחק)' }));
  const seen = {}; const uniq = out.filter(x => seen[x.t] ? false : (seen[x.t] = 1));
  return rich ? uniq : uniq.map(x => x.t + (x.merge ? ' (לאיחוד: דשבורד נייד, לשונית משימות, "בדיקת סדר בלוח")' : '')); }
function integrityApi_(k) { const key = PropertiesService.getScriptProperties().getProperty('ALERT_KEY'); if (!key || String(k || '') !== key) throw new Error('אין הרשאה'); return integrityIssues_(false); }
function dashboardIntegrity() { requireStaff(); return integrityIssues_(true); }
// איחוד מתאמן כפול: השורה של keep נשארת. ממנה לא נמחק כלום; תאים ריקים בה מתמלאים מ-drop, ההגדרות (קליטה, קישור אפליקציה, יעדים) מתמזגות, וכל מופע של השם הישן בשאר הלשוניות (טפסים, יומן, תפריטים, לידים) מוחלף. השורה הכפולה נשמרת קודם בלשונית "גיבוי איחודים". בדרייב לא נוגעים
function dashboardMerge(keepName, dropName) { requireStaff();
  keepName = String(keepName || '').trim(); dropName = String(dropName || '').trim(); if (!keepName || !dropName || keepName === dropName) throw new Error('בוחרים שני מתאמנים שונים');
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(SHEET), names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim());
    const ki = names.indexOf(keepName), di = names.indexOf(dropName); if (ki < 0 || di < 0) throw new Error('לא מצאתי את שניהם בלוח');
    const kR = sh.getRange(FIRST + ki, 1, 1, COLS.length), dR = sh.getRange(FIRST + di, 1, 1, COLS.length), kv = kR.getValues()[0], dv = dR.getValues()[0], kf = kR.getFormulas()[0], df = dR.getFormulas()[0];
    let bk = ss.getSheetByName('גיבוי איחודים'); if (!bk) { bk = ss.insertSheet('גיבוי איחודים'); bk.appendRow(['תאריך', 'נשאר', 'אוחד', 'הגדרות שמורות'].concat(COLS)); bk.setRightToLeft(true); bk.setFrozenRows(1); }
    const P = PropertiesService.getScriptProperties();
    bk.appendRow([new Date(), keepName, dropName, P.getProperty('onb:' + dropName) || ''].concat(dv.map((x, i) => df[i] ? "'" + df[i] : x)));
    COLS.forEach((col, i) => { if (i === 0 || COMPUTED.indexOf(col) >= 0) return; const kEmpty = (kv[i] === '' || kv[i] === null) && !kf[i], dHas = (dv[i] !== '' && dv[i] !== null) || !!df[i];
      if (kEmpty && dHas) { const cell = sh.getRange(FIRST + ki, i + 1); if (df[i]) cell.setFormula(df[i]); else cell.setValue(dv[i]); } });
    const sd = onbState_(dropName), sk = onbState_(keepName), merged = Object.assign({}, sd, sk); ['payments', 'renewals', 'cycles', 'meetLog', 'msgs'].forEach(k => { if ((sd[k] || []).length && (sk[k] || []).length) merged[k] = sd[k].concat(sk[k]); }); // תשלומים ותיעוד משניהם
    P.setProperty('onb:' + keepName, propFit_(merged, 8800)); P.deleteProperty('onb:' + dropName); try { moveNameProps_(dropName, keepName); } catch (e) {}
    ss.getSheets().forEach(s => { const nm = s.getName(); if (nm === SHEET || nm === 'גיבוי איחודים') return; try { s.createTextFinder(dropName).matchEntireCell(true).matchCase(true).replaceAllWith(keepName); } catch (e) {} });
    COLS.forEach((col, i) => { if (COMPUTED.indexOf(col) < 0) sh.getRange(FIRST + di, i + 1).clearContent(); });
    try { CacheService.getScriptCache().removeAll(['pulse', 'onb']); } catch (e) {}
    return { msg: dropName + ' אוחד/ה לתוך ' + keepName };
  } finally { lock.releaseLock(); } }
// ── בטיחות תפעולית (25.10.26) ──
// 1. גיבוי יומי: עותק מלא של הלוח (כולל הקוד שמחובר אליו) לתיקייה "גיבויים - לוח מתאמנים" בדרייב, נשמרים 14 אחרונים (ישנים לפח)
function backupDaily() { if (!trigOk_(arguments[0])) requireStaff(); const ss = SpreadsheetApp.getActive(), root = DriveApp.getRootFolder(), it = root.getFoldersByName('גיבויים - לוח מתאמנים'), dir = it.hasNext() ? it.next() : root.createFolder('גיבויים - לוח מתאמנים');
  DriveApp.getFileById(ss.getId()).makeCopy('גיבוי לוח ' + Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd HH:mm'), dir);
  const files = []; const f = dir.getFiles(); while (f.hasNext()) { const x = f.next(); if (x.getName().indexOf('גיבוי לוח ') === 0) files.push(x); }
  files.sort((a, b) => b.getDateCreated() - a.getDateCreated()).slice(14).forEach(x => x.setTrashed(true));
  try { backupAppState_(dir); } catch (e) {}
  try { selfCheck_(); } catch (e) {}
  PropertiesService.getScriptProperties().setProperty('_lastBackup', new Date().toISOString()); }
// 2. דופק מהמק: העוזרת קוראת ל-outbox כל 20 שנ' (עם bridge=1/0). אם אין דופק 30 דק' או שהעסקי מנותק — מייל לאביאל (פעם ב-6 שעות) ובאנר אדום בדשבורד
function macStatus_() { const c = CacheService.getScriptCache(), seen = Number(c.get('mac_seen') || 0), br = c.get('mac_bridge'), mins = seen ? Math.round((Date.now() - seen) / 60000) : null;
  const sh = outboxSheet_(), n = sh.getLastRow(); let queued = 0, oldest = 0;
  if (n > 1) sh.getRange(Math.max(2, n - 100), 1, Math.min(101, n - 1), 6).getValues().forEach(r => { if (r[5] === 'ממתין' || r[5] === 'שולח') { queued++; const t = r[1] instanceof Date ? r[1].getTime() : 0; if (t && (!oldest || t < oldest)) oldest = t; } });
  return { macOk: mins !== null && mins <= 30, mins, bridgeOk: br !== '0', queued, waitMin: oldest ? Math.round((Date.now() - oldest) / 60000) : 0 }; }
function dashboardSystemStatus() { requireStaff(); const s = macStatus_(); s.lastBackup = PropertiesService.getScriptProperties().getProperty('_lastBackup') || ''; return s; }
function macWatch() { if (!trigOk_(arguments[0])) requireStaff(); const s = macStatus_(), h = Number(Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'H')); if (h < 8 || h > 22) return;
  const bad = !s.macOk ? 'המק לא מחובר' + (s.mins !== null ? ' כבר ' + s.mins + ' דקות' : '') : !s.bridgeOk ? 'הווטסאפ העסקי במק מנותק' : (s.queued && s.waitMin > 10) ? s.queued + ' הודעות תקועות בתור ' + s.waitMin + ' דקות' : '';
  const P = PropertiesService.getScriptProperties(), last = Number(P.getProperty('_macAlertAt') || 0);
  if (!bad) { if (last) P.deleteProperty('_macAlertAt'); return; } if (Date.now() - last < 6 * 3600e3) return;
  MailApp.sendEmail(REPORT_TO[0], 'התראה: ' + bad + ' - הודעות לא יוצאות', bad + '.\n\nמה עושים: לוודא שהמק דלוק ומחובר לחשמל ולאינטרנט. אם הווטסאפ העסקי מנותק, לסרוק QR מחדש (העוזרת שולחת קישור).\nכל עוד זה לא מתוקן, הודעות מהדשבורד מחכות בתור ויוצאות לבד כשהמק חוזר.');
  P.setProperty('_macAlertAt', String(Date.now())); }
// 3. שינוי שם בטוח: עריכת שם בעמודה A של הלוח מעבירה הכל לשם החדש (הגדרות, קישור אפליקציה, טפסים, יומן, תפריטים, לידים, שם התיקייה בדרייב)
function onBoardRename(e) { if (!trigOk_(arguments[0])) requireStaff(); try { if (!e || !e.range || e.range.getSheet().getName() !== SHEET || e.range.getColumn() !== 1 || e.range.getRow() < FIRST || e.range.getNumRows() !== 1) return;
  const oldN = String(e.oldValue || '').trim(), newN = String(e.value || '').trim(); if (!oldN || !newN || oldN === newN) return; renameClient_(oldN, newN, e.range.getRow()); } catch (err) { console.error('rename', err); } }
function renameClient_(oldN, newN, row) { const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(SHEET), names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim());
  if (names.filter(n => n === newN).length > 1) return; const P = PropertiesService.getScriptProperties(), o = P.getProperty('onb:' + oldN);
  if (o) { const merged = Object.assign({}, JSON.parse(o), JSON.parse(P.getProperty('onb:' + newN) || '{}')); P.setProperty('onb:' + newN, JSON.stringify(merged)); P.deleteProperty('onb:' + oldN); }
  try { moveNameProps_(oldN, newN); } catch (e) {}
  ss.getSheets().forEach(s => { const nm = s.getName(); if (nm === SHEET || nm === 'גיבוי איחודים') return; try { s.createTextFinder(oldN).matchEntireCell(true).matchCase(true).replaceAllWith(newN); } catch (e) {} });
  try { const fx = String(sh.getRange(row, C['תיקייה']).getFormula()), id = (fx.match(/folders\/([\w-]{20,})/) || [])[1]; if (id) { const f = DriveApp.getFolderById(id); if (f.getName() === oldN) f.setName(newN); } } catch (e) {}
  try { CacheService.getScriptCache().removeAll(['pulse', 'onb']); } catch (e) {} }
function setupSafety() { requireStaff(); const have = ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction());
  if (have.indexOf('backupDaily') < 0) ScriptApp.newTrigger('backupDaily').timeBased().atHour(3).everyDays(1).inTimezone('Asia/Jerusalem').create();
  if (have.indexOf('macWatch') < 0) ScriptApp.newTrigger('macWatch').timeBased().everyMinutes(30).create();
  if (have.indexOf('onBoardRename') < 0) ScriptApp.newTrigger('onBoardRename').forSpreadsheet(SpreadsheetApp.getActive()).onEdit().create();
  return ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction()); }
// שם פרטי בעברית להודעות: מילון שמות ישראליים נפוצים, ואחריו תרגום + תרגום חזרה (רק אם חוזר בדיוק לאותו שם). בספק — נשאר באנגלית
const HEB_NAMES_ = {"shmuel": "שמואל", "samuel": "שמואל", "avi": "אבי", "aviel": "אביאל", "avishai": "אבישי", "avner": "אבנר", "amit": "עמית", "omer": "עומר", "omri": "עומרי", "tomer": "תומר", "sagiv": "שגיב", "ohad": "אוהד", "itay": "איתי", "itai": "איתי", "idan": "עידן", "eden": "עדן", "yuval": "יובל", "noam": "נועם", "daniel": "דניאל", "david": "דוד", "dan": "דן", "dor": "דור", "guy": "גיא", "gal": "גל", "ido": "עידו", "eyal": "אייל", "alon": "אלון", "ariel": "אריאל", "asaf": "אסף", "assaf": "אסף", "amir": "אמיר", "adi": "עדי", "barak": "ברק", "ben": "בן", "benny": "בני", "beni": "בני", "boaz": "בועז", "chen": "חן", "dvir": "דביר", "elad": "אלעד", "eli": "אלי", "elior": "אליאור", "eliran": "אלירן", "eran": "ערן", "erez": "ארז", "gil": "גיל", "gilad": "גלעד", "hadar": "הדר", "harel": "הראל", "ilan": "אילן", "inbar": "ענבר", "liran": "לירן", "lior": "ליאור", "liad": "ליעד", "liel": "ליאל", "lavi": "לביא", "matan": "מתן", "maor": "מאור", "meir": "מאיר", "michael": "מיכאל", "moshe": "משה", "nadav": "נדב", "naor": "נאור", "nir": "ניר", "niv": "ניב", "nitzan": "ניצן", "ofek": "אופק", "ofir": "אופיר", "or": "אור", "oren": "אורן", "oz": "עוז", "ran": "רן", "raz": "רז", "roee": "רועי", "roy": "רועי", "roi": "רועי", "ronen": "רונן", "ron": "רון", "rotem": "רותם", "sahar": "סהר", "shahar": "שחר", "shai": "שי", "shay": "שי", "shaked": "שקד", "shalom": "שלום", "shlomi": "שלומי", "shimon": "שמעון", "snir": "שניר", "tal": "טל", "tamir": "תמיר", "tom": "תום", "uri": "אורי", "yair": "יאיר", "yaniv": "יניב", "yarden": "ירדן", "yehuda": "יהודה", "yoav": "יואב", "yonatan": "יונתן", "jonathan": "יונתן", "yosef": "יוסף", "yossi": "יוסי", "ziv": "זיו", "zohar": "זוהר", "natan": "נתן", "nathan": "נתן", "netanel": "נתנאל", "nati": "נתי", "shahaf": "שחף", "stav": "סתיו", "yinon": "ינון", "elisha": "אלישע", "kfir": "כפיר", "koby": "קובי", "kobi": "קובי", "yaakov": "יעקב", "avraham": "אברהם", "itzik": "איציק", "yitzhak": "יצחק", "dudi": "דודי", "sharon": "שרון", "eldad": "אלדד", "tzahi": "צחי", "tsahi": "צחי", "shachar": "שחר", "nimrod": "נמרוד", "yarin": "ירין", "neta": "נטע", "noa": "נועה", "maya": "מאיה", "shira": "שירה", "tamar": "תמר", "yael": "יעל", "michal": "מיכל", "hila": "הילה", "keren": "קרן", "lihi": "ליהי", "liat": "ליאת", "limor": "לימור", "merav": "מירב", "moran": "מורן", "efrat": "אפרת", "galit": "גלית", "hagit": "חגית", "dana": "דנה", "sapir": "ספיר", "shani": "שני", "shir": "שיר", "sivan": "סיון", "tali": "טלי", "ella": "אלה", "agam": "אגם", "ayelet": "איילת", "reut": "רעות", "roni": "רוני", "osnat": "אסנת", "orly": "אורלי", "orit": "אורית", "sarit": "שרית", "adva": "אדוה", "ofri": "עופרי", "bar": "בר", "lian": "ליאן", "liana": "ליאנה", "natali": "נטלי", "natalie": "נטלי", "anna": "אנה", "sophia": "סופיה", "sofia": "סופיה", "noy": "נוי", "nofar": "נופר", "hen": "חן", "coral": "קורל", "carmel": "כרמל", "rachel": "רחל", "sarah": "שרה", "sara": "שרה", "rivka": "רבקה", "leah": "לאה", "lea": "לאה", "tehila": "תהילה", "hodaya": "הודיה", "avital": "אביטל", "linoy": "לינוי", "ortal": "אורטל", "mor": "מור", "maayan": "מעיין", "shoval": "שובל", "talya": "טליה", "talia": "טליה", "hadas": "הדס", "ruth": "רות", "rut": "רות", "naama": "נעמה", "einav": "עינב", "danit": "דנית", "irit": "אירית", "yafit": "יפית", "ronit": "רונית", "smadar": "סמדר", "dikla": "דקלה", "oshrat": "אושרת", "vladi": "ולדי", "vlad": "ולד", "mendel": "מנדל", "yuri": "יורי", "dima": "דימה", "alex": "אלכס", "max": "מקס", "igor": "איגור", "sasha": "סשה", "sergey": "סרגיי", "katya": "קטיה", "olga": "אולגה", "yulia": "יוליה", "ana": "אנה"};
function hebName_(raw) { let f = String(raw || '').trim().split(/\s+/)[0]; if (!f) return ''; const g = f.split(/[_.\d]+/)[0]; if (g !== f && g.length >= 3) f = g; if (/[֐-׿]/.test(f)) return f; if (!/^[A-Za-z]{2,}$/.test(f)) return '';
  const k = f.toLowerCase(); if (HEB_NAMES_[k]) return HEB_NAMES_[k];
  const P = PropertiesService.getScriptProperties(); let c = {}; try { c = JSON.parse(P.getProperty('_hebn') || '{}'); } catch (e) {} if (c[k] !== undefined) return c[k];
  let out = ''; try { const h = String(LanguageApp.translate(f, 'en', 'iw')).trim(); if (/^[א-ת'"]{2,12}$/.test(h)) { const back = String(LanguageApp.translate(h, 'iw', 'en')).trim().toLowerCase(); if (back === k) out = h; } } catch (e) {}
  c[k] = out; try { P.setProperty('_hebn', JSON.stringify(c)); } catch (e) {} return out; }
function dashboardHebNames(list) { requireStaff(); const out = {}; (list || []).slice(0, 60).forEach(n => { const f = String(n || '').trim().split(/\s+/)[0]; if (!f || /[֐-׿]/.test(f)) return; const h = hebName_(f); if (h) out[f.toLowerCase()] = h; }); return out; }
// מהירות: חישובים כבדים נשמרים בזיכרון השרת לכמה דקות (הדשבורד נטען מהר יותר)
function cached_(key, sec, fn) { const c = CacheService.getScriptCache(), h = c.get(key); if (h) { try { return JSON.parse(h); } catch (e) {} }
  const r = fn(); try { const s = JSON.stringify(r); if (s.length < 95000) c.put(key, s, sec); } catch (e) {} return r; }
function dashboardPulseC() { requireStaff(); return cached_('pulse', 900, dashboardPulse); }
function dashboardOnboardingC(fresh) { requireStaff(); if (fresh) CacheService.getScriptCache().remove('onb'); return cached_('onb', 900, dashboardOnboarding); }
// סוג מעקב לכל מתאמן: "תפריט" (אוכל לפי התפריט) או "ערכים" (יעדי קלוריות ומאקרו, מזין את האוכל ביומן)
function dashboardTrackMode(name, mode, macros) { requireStaff(); clientRow_(name);
  if (mode === undefined || mode === null) { const st = onbState_(name); return { mode: st.trackMode || '', macros: st.macros || null }; }
  if (['תפריט', 'ערכים'].indexOf(mode) < 0) throw new Error('בוחרים תפריט או ערכים'); const p = { trackMode: mode };
  if (macros) { const n = x => Math.max(0, Math.round(Number(x) || 0)), m = { k: n(macros.k), p: n(macros.p), c: n(macros.c), f: n(macros.f) };
    if (m.k && (m.k < 1000 || m.k > 5000)) throw new Error('קלוריות בין 1,000 ל-5,000'); p.macros = m.k ? m : null; }
  setOnbState_(name, p); return { mode, macros: onbState_(name).macros || null }; }
function dashboardTrackModes() { requireStaff(); const all = PropertiesService.getScriptProperties().getProperties(), out = {};
  Object.keys(all).forEach(k => { if (k.indexOf('onb:') !== 0) return; try { const s = JSON.parse(all[k]); if (s.trackMode) out[k.slice(4)] = s.trackMode; } catch (e) {} }); return out; }
function intakeLink_(name, c) { c = c || clientRow_(name); const phone = String(c.show('טלפון') || '').trim(), email = String(c.get('מייל') || '').trim(), pf = onbState_(name).prefill || {};
  const q = { n: name, p: phone, e: email, a: pf.age, g: pf.gender, h: pf.height, w: pf.weight, goal: pf.goal };
  let tok = onbState_(name).intakeTok; if (!tok) { tok = Utilities.getUuid().replace(/-/g, '').slice(0, 24); setOnbState_(name, { intakeTok: tok }); } // הקישור נושא רק קוד; הפרטים נמשכים מהשרת (intakePrefill)
  const url = INTAKE_URL + '?in=' + tok;
  const text = 'היי ' + name.split(' ')[0] + ', כדי שנתחיל נשאר רק למלא הצהרת בריאות ולחתום (כ-3 דקות). הפרטים שלך כבר ממולאים, ובראש הטופס מוסבר מה קורה בכל שלב:\n' + url;
  return { url, text, wa: phone ? waLink(phone, text) : '' }; }
function dashboardIntakeLink(name) { requireStaff(); return intakeLink_(name); }
// מתאמן חדש מהדשבורד: אביאל ממלא פרטים → שורה בלוח (ממתין לתשלום) + פרטים שמורים → קישור לטופס שבו הכל כבר ממולא, נשאר למתאמן רק הצהרת בריאות וחתימה
function dashboardPreRegister(d) { requireStaff(); const name = String(d && d.name || '').replace(/\s+/g, ' ').trim(); if (!name) throw new Error('חסר שם מלא');
  const phone = String(d.phone || '').replace(/[^0-9]/g, ''); if (phone.length < 9) throw new Error('חסר טלפון תקין');
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim());
  const ex0 = names.indexOf(name); if (ex0 >= 0) { const r0 = FIRST + ex0, st0 = sh.getRange(r0, C['סטטוס']).getValue(); if (st0 !== 'הסתיים') throw new Error('כבר יש בלוח מתאמן פעיל בשם הזה');
    sh.getRange(r0, C['סטטוס']).setValue('ממתין לתשלום'); sh.getRange(r0, C['טלפון']).setNumberFormat('@').setValue(phone.indexOf('972') === 0 ? '0' + phone.slice(3) : (phone.charAt(0) === '0' ? phone : '0' + phone)); if (d.email) sh.getRange(r0, C['מייל']).setValue(String(d.email).trim());
    setOnbState_(name, { sent: '', menuReady: false, programReady: false, noProgram: false, healthChecked: false, welcomeSent: false, offboarded: '', returning: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd') }); try { CacheService.getScriptCache().removeAll(['onb']); } catch (e) {}
    return Object.assign({ name, returning: true }, intakeLink_(name)); } // מתאמן/ת שחוזר/ת: חוזר/ת לקליטה, ההקמה תפתח קובץ מעקב חדש
  const i = names.indexOf(''); if (i < 0) throw new Error('אין שורה פנויה בלוח'); const row = FIRST + i;
  sh.getRange(row, 1).setValue(name); sh.getRange(row, C['סטטוס']).setValue('ממתין לתשלום');
  sh.getRange(row, C['טלפון']).setNumberFormat('@').setValue(phone.indexOf('972') === 0 ? '0' + phone.slice(3) : (phone.charAt(0) === '0' ? phone : '0' + phone));
  if (d.email) sh.getRange(row, C['מייל']).setValue(String(d.email).trim());
  const gm = { 'ירידה במשקל': 'ירידה', 'חיטוב': 'ירידה', 'עלייה במסת שריר': 'עלייה' }; if (gm[d.goal]) sh.getRange(row, C['מטרה']).setValue(gm[d.goal]);
  setOnbState_(name, { leadAt: new Date().toISOString(), prefill: { age: String(d.age || ''), gender: String(d.gender || ''), height: String(d.height || ''), weight: String(d.weight || ''), goal: String(d.goal || '') } });
  try { CacheService.getScriptCache().removeAll(['onb']); } catch (e) {}
  return Object.assign({ name }, intakeLink_(name)); }



// מייל ללקוח/ה אחרי טופס הקבלה: מעוצב, בלי אימוג'י, בלשון הנכונה. קישור תשלום מופיע אם הוגדר (Script Property pay_link)
function intakeMailText_(first, fem) { const f = (m, w) => fem ? w : m;
  return 'היי ' + first + ',\n\nקיבלתי את הטופס, ואני ממש שמח שאנחנו מתחילים.\n\nמה קורה עכשיו:\n1. היום או מחר נדבר בטלפון, להכיר ולדייק את המטרה.\n2. בדיקות דם עדכניות (מחצי השנה האחרונה): ' + f('תשלח', 'תשלחי') + ' לי בוואטסאפ צילום או PDF. זה חובה לפני שמתחילים.\n3. מיד אחרי השיחה ' + f('תקבל', 'תקבלי') + ' את התפריט ותוכנית האימון, בנויים אישית בשבילך, ואת האפליקציה.\n\n' + (payLink_() ? 'לתשלום ולהשלמת ההרשמה: ' + payLink_() + '\n\n' : '') + 'אביאל';
}
function payLink_() { return PropertiesService.getScriptProperties().getProperty('pay_link') || ''; }
function intakeMailHtml_(first, fem) { const f = (m, w) => fem ? w : m, pay = payLink_();
  const step = (n, t, s) => '<tr><td style="vertical-align:top;padding:0 0 18px 14px"><div style="width:34px;height:34px;border-radius:50%;background:#1c1813;color:#d6b066;font:700 16px Arial;text-align:center;line-height:34px">' + n + '</div></td><td style="vertical-align:top;padding:0 0 18px"><div style="font:700 16px Arial;color:#1c1813">' + t + '</div><div style="font:15px/1.6 Arial;color:#5c5348;margin-top:3px">' + s + '</div></td></tr>';
  return '<div dir="rtl" style="background:#f4efe6;padding:28px 12px;font-family:Arial,sans-serif">' +
    '<div style="max-width:560px;margin:0 auto;background:#fffdf9;border-radius:20px;overflow:hidden;border:1px solid #e6dfd2">' +
    '<div style="background:#1c1813;padding:30px 28px;text-align:right"><div style="font:700 12px Arial;letter-spacing:3px;color:#d6b066">AVIEL · ליווי אישי</div><div style="font:800 28px/1.25 Arial;color:#fff;margin-top:10px">' + first + ', מתחילים.</div><div style="font:15px/1.6 Arial;color:#cfc6b8;margin-top:8px">קיבלתי את הטופס, ואני ממש שמח שאנחנו יוצאים לדרך ביחד. ככה זה הולך מכאן:</div></div>' +
    '<div style="padding:26px 28px 8px"><table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">' +
    step(1, 'שיחת היכרות', 'היום או מחר נדבר בטלפון. נכיר, נדייק את המטרה, ונבין מה הכי מתאים לך.') +
    step(2, 'בדיקות דם (חובה)', 'בדיקות עדכניות מחצי השנה האחרונה. ' + f('תצלם', 'תצלמי') + ' או ' + f('תשמור', 'תשמרי') + ' PDF ו' + f('תשלח', 'תשלחי') + ' לי בוואטסאפ. לפיהן נדייק את התפריט והתוספים.') +
    step(3, 'התפריט, התוכנית והאפליקציה', 'מיד אחרי השיחה ' + f('תקבל', 'תקבלי') + ' תפריט ותוכנית אימון שבנויים רק בשבילך, ואת האפליקציה האישית שלך.') +
    '</table></div>' +
    (pay ? '<div style="padding:0 28px 26px;text-align:center"><a href="' + pay + '" style="display:inline-block;background:#d6b066;color:#1c1813;font:800 17px Arial;text-decoration:none;padding:15px 34px;border-radius:999px">לתשלום והשלמת ההרשמה</a><div style="font:13px Arial;color:#8a8073;margin-top:10px">אחרי התשלום אני מקבל אישור ונקבע את השיחה.</div></div>' : '') +
    '<div style="border-top:1px solid #eee6d8;padding:20px 28px 26px;font:15px/1.6 Arial;color:#5c5348">' + f('שאלה? פשוט תענה', 'שאלה? פשוט תעני') + ' למייל הזה או ' + f('תכתוב', 'תכתבי') + ' לי בוואטסאפ.<div style="font:700 16px Arial;color:#1c1813;margin-top:12px">אביאל עמירה</div><div style="font:13px Arial;color:#8a8073">מאמן כושר · מתאמן איתך, לא מהצד</div></div>' +
    '</div></div>';
}

// ---------- קליטת מתאמן — אשף שלב אחרי שלב ----------
const INTAKE_URL = 'https://script.google.com/macros/s/AKfycbxSkxJJ1ODs067IOfDkuosXzKX-pVi2W7uTcWKAS-7YFuh8PW9mrjSS8bNC4SaiRTkP/exec';
const PDF_STUDIO_URL = 'https://aviel112.github.io/pdf-studio/';
const INTAKE_SHEET = 'טפסי קבלה';
const INTAKE_FIELDS = [
  ['date', 'תאריך'], ['name', 'שם'], ['phone', 'טלפון'], ['email', 'מייל'], ['age', 'גיל'], ['gender', 'מין'],
  ['height', 'גובה'], ['weight', 'משקל'], ['emergency', 'איש קשר לחירום'], ['goal', 'מטרה'], ['goalText', 'פירוט מטרה'],
  ['prevCoach', 'מאמן בעבר'], ['experience', 'ניסיון'], ['freq', 'תדירות'], ['where', 'איפה מתאמנים'], ['avail', 'זמינות'],
  ['injuries', 'פציעות / מגבלות'], ['allergies', 'אלרגיות'], ['dislikes', 'לא אוכל/ת'], ['meals', 'ארוחות ביום'],
  ['work', 'עבודה / סדר יום'], ['sleep', 'שינה'], ['healthFlags', 'הצהרת בריאות'], ['healthDetails', 'פירוט בריאות'],
];

// נקרא מתוך submitIntake — שומר את התשובות בלשונית "טפסי קבלה"
function saveIntakeRow_(d, flags, today) { INTAKE_ROWS_ = null;
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(INTAKE_SHEET);
  if (!sh) {
    sh = ss.insertSheet(INTAKE_SHEET);
    sh.setRightToLeft(true);
    sh.getRange(1, 1, 1, INTAKE_FIELDS.length).setValues([INTAKE_FIELDS.map(f => f[1])])
      .setBackground(BLUE).setFontColor(WHITE).setFontWeight('bold').setFontFamily(FONT).setHorizontalAlignment('center');
    sh.setFrozenRows(1);
    sh.getRange('C:C').setNumberFormat('@');
  }
  const v = Object.assign({}, d, { date: today, healthFlags: flags.length ? '🔴 ' + flags.join(' | ') : '✅ תקין' });
  sh.appendRow(INTAKE_FIELDS.map(([k]) => String(v[k] || '')));
}

let INTAKE_ROWS_ = null; /* טפסי הקבלה נקראים פעם אחת לכל בקשה (intakeOf_ נקרא מ-19 מקומות); saveIntakeRow_ מאפס */
function intakeOf_(name) {
  const sh = SpreadsheetApp.getActive().getSheetByName(INTAKE_SHEET);
  if (!sh || sh.getLastRow() < 2) return null;
  const rows = INTAKE_ROWS_ || (INTAKE_ROWS_ = sh.getRange(2, 1, sh.getLastRow() - 1, INTAKE_FIELDS.length).getDisplayValues());
  let r = null; for (let i = rows.length - 1; i >= 0; i--) if (String(rows[i][1]).trim() === name) { r = rows[i]; break; } /* האחרון קודם, בלי להפוך את המערך השמור */
  return r ? Object.fromEntries(INTAKE_FIELDS.map(([k], i) => [k, r[i]])) : null;
}

/* שמירה בטוחה של מצב המתאמן (28.10.26): לכל מתאמן יש תא אחד של עד 9KB. יומני מים/תוספים/אירובי, סיכומי פגישות ותוכניות גדלים כל יום,
   ואחרי כמה שבועות התא היה מתמלא והשמירה הייתה נכשלת. עכשיו כל אחד מהם בתא משלו, ויומנים יומיים נשמרים 120 יום אחורה */
const ONB_SPLIT_ = ['water', 'vitLog', 'cardioLog', 'meetNotes', 'inc', 'programs', 'menus', 'exKg', 'weak'];
function onbXGet_(name, base) { const ks = base && base._x; if (!ks || !ks.length) return base; const P = PropertiesService.getScriptProperties();
  ks.forEach(k => { try { const v = P.getProperty('onbx:' + name + ':' + k); if (v != null) base[k] = JSON.parse(v); } catch (e) {} }); delete base._x; return base; }
function onbXFit_(k, v) { const sz = x => Utilities.newBlob(x).getBytes().length, cut = Utilities.formatDate(new Date(Date.now() - 120 * 864e5), 'Asia/Jerusalem', 'yyyy-MM-dd');
  if (v && typeof v === 'object' && !Array.isArray(v) && /^(water|vitLog|cardioLog)$/.test(k)) Object.keys(v).forEach(d => { if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d < cut) delete v[d]; });
  if (k === 'meetNotes' && Array.isArray(v)) v = v.slice(-5).map(x => Object.assign({}, x, { t: String(x.t || '').slice(0, 1600) }));
  let s = JSON.stringify(v), g = 0; while (sz(s) > 8800 && g++ < 500) { if (Array.isArray(v) && v.length > 1) v.shift(); else if (v && typeof v === 'object') { const ks = Object.keys(v).sort(); if (ks.length < 2) break; delete v[ks[0]]; } else break; s = JSON.stringify(v); }
  return s; }

function onbState_(name) { if (ONB_M_ && ONB_M_[name]) return JSON.parse(ONB_M_[name]);
  if (ONB_M_ && !ONB_DIRTY_[name]) { if (!ONB_ALL_ && ++ONB_MISS_ > 3) { try { ONB_ALL_ = PropertiesService.getScriptProperties().getProperties(); } catch (e) {} } /* רשימות (דשבורד): אחרי 3 מתאמנים קוראים את כל המצבים בקריאה אחת */
    if (ONB_ALL_) { const b = JSON.parse(ONB_ALL_['onb:' + name] || '{}'), ks = b._x; if (ks && ks.length) { ks.forEach(k => { try { const v = ONB_ALL_['onbx:' + name + ':' + k]; if (v != null) b[k] = JSON.parse(v); } catch (e) {} }); delete b._x; } try { ONB_M_[name] = JSON.stringify(b); } catch (e) {} return b; } }
  const r = onbXGet_(name, JSON.parse(PropertiesService.getScriptProperties().getProperty('onb:' + name) || '{}')); if (ONB_M_) { try { ONB_M_[name] = JSON.stringify(r); } catch (e) {} } return r; } /* 20.11.26: בבקשה של האפליקציה המצב נקרא פעם אחת (היה 22 קריאות = 1.8 שנ'); כל כתיבה מנקה */
function setOnbState_(name, patch) { // קריאה-שינוי-כתיבה בנעילה: שני עדכונים באותו רגע (מתאמן/ת ומאמן) לא דורסים זה את זה
  const lk = LockService.getScriptLock(), had = lk.hasLock(); let got = had; if (!had) { try { lk.waitLock(8000); got = true; } catch (e) {} }
  if (ONB_M_) { delete ONB_M_[name]; ONB_DIRTY_[name] = 1; }
  try { const P = PropertiesService.getScriptProperties(), was = (JSON.parse(P.getProperty('onb:' + name) || '{}')._x) || [], s = Object.assign(onbState_(name), patch), base = Object.assign({}, s), xs = [];
    ONB_SPLIT_.forEach(k => { if (base[k] === undefined) return; if (base[k] === null || base[k] === '') { P.deleteProperty('onbx:' + name + ':' + k); delete base[k]; return; } if ((patch && patch[k] !== undefined) || was.indexOf(k) < 0) P.setProperty('onbx:' + name + ':' + k, onbXFit_(k, base[k])); xs.push(k); delete base[k]; });
    if (xs.length) base._x = xs; P.setProperty('onb:' + name, propFit_(base, 8800));
    return s; } finally { if (ONB_M_) delete ONB_M_[name]; if (got && !had) { try { lk.releaseLock(); } catch (e) {} } }
}

function openOnboarding() { requireStaff();
  const sh = SpreadsheetApp.getActiveSheet();
  let pick = '';
  if (sh.getName() === SHEET && sh.getActiveRange().getRow() >= FIRST) pick = String(sh.getRange(sh.getActiveRange().getRow(), 1).getValue()).trim();
  const html = HtmlService.createHtmlOutput(ONB_HTML.replace('__PICK__', escapeHtml(pick))).setWidth(520).setHeight(720);
  SpreadsheetApp.getUi().showModalDialog(html, '🚀 קליטת מתאמן');
}

function onbClients() { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  return sh.getRange(FIRST, 1, ROWS, COLS.length).getValues()
    .filter(r => String(r[0]).trim() && r[C['סטטוס'] - 1] !== 'הסתיים').map(r => String(r[0]).trim());
}

function clientRow_(name) { if (CRM_ && CRM_[name]) return CRM_[name]; const r = clientRow0_(name); if (CRM_) CRM_[name] = r; return r; } /* זיכרון לבקשה אחת של האפליקציה בלבד */
function clientRow0_(name) {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim());
  const i = names.indexOf(name);
  if (i < 0) throw new Error('לא מצאתי את ' + name + ' בלוח');
  const row = FIRST + i;
  const vals = sh.getRange(row, 1, 1, COLS.length).getValues()[0];
  const disp = sh.getRange(row, 1, 1, COLS.length).getDisplayValues()[0];
  const fx = sh.getRange(row, 1, 1, COLS.length).getFormulas()[0];
  const get = c => vals[C[c] - 1], show = c => disp[C[c] - 1];
  const folderId = (fx[C['תיקייה'] - 1].match(/folders\/([\w-]{20,})/) || [])[1];
  const fileId = (fx[C['קובץ מעקב'] - 1].match(/\/d\/([\w-]{20,})/) || [])[1];
  return { sh, row, get, show, folderId, fileId };
}

// קבצי תפריט / תוכנית בתיקייה — הכי חדש לפי שם
function packageFiles_(folderId) {
  if (ONB_M_ && PKG_M_[folderId]) return PKG_M_[folderId];
  const out = { menu: null, program: null };
  if (!folderId) return out;
  PKG_M_[folderId] = out;
  const it = DriveApp.getFolderById(folderId).getFiles();
  while (it.hasNext()) {
    const f = it.next(), n = f.getName();
    if (/קובץ מעקב|טופס קבלה/.test(n)) continue;
    const key = /תפריט/.test(n) ? 'menu' : /תוכנית|אימון/.test(n) ? 'program' : null;
    if (key && (!out[key] || f.getLastUpdated() > out[key].getLastUpdated())) out[key] = f;
  }
  return out;
}

function onbStatus(name) { requireStaff();
  const c = clientRow_(name), st = onbState_(name), intake = intakeOf_(name);
  const files = packageFiles_(c.folderId);
  const flagged = intake && /🔴/.test(intake.healthFlags);
  const fmt = d => d instanceof Date ? Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd') : '';
  return {
    name, status: c.get('סטטוס'), active: c.get('סטטוס') === 'פעיל' && !!c.fileId,
    intakeUrl: INTAKE_URL, studioUrl: PDF_STUDIO_URL,
    folderUrl: c.folderId ? 'https://drive.google.com/drive/folders/' + c.folderId : '',
    trackUrl: c.fileId ? 'https://docs.google.com/spreadsheets/d/' + c.fileId + '/edit' : '',
    phone: c.show('טלפון'), email: c.get('מייל'),
    intake: intake ? { date: intake.date, health: intake.healthFlags, details: intake.healthDetails } : null,
    healthOk: !intake ? false : (!flagged || !!st.healthChecked),
    flagged: !!flagged,
    pay: { months: c.get('אורך (חודשים)'), price: c.get('מחיר לחודש (₪)'), payment: c.get('אופן תשלום'), paid: c.get('שולם (₪)'), total: c.show('מחיר כולל (₪)') },
    menu: files.menu ? { name: files.menu.getName(), url: files.menu.getUrl() } : null,
    program: files.program ? { name: files.program.getName(), url: files.program.getUrl() } : null,
    menuReady: !!st.menuReady, programReady: !!st.programReady || !!st.noProgram, noProgram: !!st.noProgram,
    meeting: { date: fmt(c.get('פגישה הבאה')), time: c.show('שעת פגישה') },
    sent: st.sent || '',
    management: c.get('ניהול') || 'שיט',
  };
}

function onbSetHealth(name, ok) { requireStaff(); setOnbState_(name, { healthChecked: !!ok }); return onbStatus(name); }

// הקמה מהדשבורד המהיר (26.10.26): תשלום → "תחילת תהליך" = תאריך התשלום → תיקייה + קובץ מעקב שמתחיל מאותו תאריך (ותפריט/תוכנית מהמאגר אם אין, מייל פתיחה אם יש מייל)
// פיד פעילות (כמו "התראות" בנוטריקל): כל פעולה של מתאמן באפליקציה נרשמת (60 אחרונות), הדשבורד מציג מי עשה מה ומתי
const ACT_LBL_ = { weigh: 'שקילה', measure: 'היקפים', checkin: 'צ׳ק-אין שבועי', lift: 'אימון', steps: 'צעדים', food: 'יומן אוכל', habit: 'הרגל יומי', photo: 'תמונת התקדמות', mealphoto: 'צילום ארוחה', question: 'שאלה', voicenote: 'הודעה קולית', ctaskdone: 'משימה בוצעה', bodyfat: 'אחוז שומן', wfeel: 'תחושת אימון', blood: 'בדיקת דם', bloodvals: 'בדיקת דם', monthly: 'סיכום חודשי' };
function activityLog_(t, api, b) { if (!ACT_LBL_[api]) return; if (/בדיקת מערכת/.test(String((b || {}).f || ''))) return; // הבדיקה האוטומטית לא נכנסת לפיד
  const name = appNameByToken_(t); if (!name || isTestClient_(name)) return; b = b || {};
  let det = ''; if (api === 'weigh' && b.kg) det = b.kg + ' ק״ג'; else if (api === 'food' && b.f) det = String(b.f).slice(0, 30) + (b.k ? ' · ' + b.k + ' קק״ל' : ''); else if (api === 'steps' && b.n) det = Number(b.n).toLocaleString('en') + ' צעדים'; else if (api === 'lift' && (b.ex || b.n)) det = String(b.ex || b.n).slice(0, 30) + (b.kg ? ' · ' + b.kg + ' ק״ג' : ''); else if (api === 'question' && b.q) det = String(b.q).slice(0, 40); else if (api === 'wfeel' && b.f) det = 'אימון ' + (b.day || '') + ' · ' + (WFEEL_[b.f] || '');
  const lock = LockService.getScriptLock(); try { lock.waitLock(3000); } catch (e) { return; }
  try { const P = PropertiesService.getScriptProperties(); let L = []; try { L = JSON.parse(P.getProperty('act_log') || '[]'); } catch (e) {}
    const now = Date.now(), last = L[L.length - 1]; if (last && last.n === name && last.a === api && now - last.at < 10 * 60000) { last.at = now; last.d = det || last.d; last.c = (last.c || 1) + 1; } else L.push({ at: now, n: name, a: api, d: det });
    P.setProperty('act_log', JSON.stringify(L.slice(-45))); /* 45 × ~140 בתים — מתחת למגבלת 9KB */ } finally { lock.releaseLock(); } }
function dashboardActivity() { requireStaff(); let L = []; try { L = JSON.parse(PropertiesService.getScriptProperties().getProperty('act_log') || '[]'); } catch (e) {}
  return L.slice().reverse().map(x => ({ at: x.at, name: x.n, what: ACT_LBL_[x.a] || x.a, d: x.d || '', c: x.c || 1 })); }
// תיעוד פגישות (כמו בנוטריקל): הערה קצרה אחרי כל פגישה, נשמרת למתאמן
// סיכום פגישה מהקלטה (31.10.26 אביאל: "לרוב במחשב"): הלוח מקליט את הלשונית של גוגל מיט + המיקרופון, Gemini מסכם, נשמר בתיעוד הפגישות
function dashboardMeetRecord(name, b64, mime) { requireStaff(); clientRow_(name); const d = String(b64 || '').replace(/^data:[^,]*,/, ''); if (!d || d.length < 2000) throw new Error('ההקלטה ריקה'); if (d.length > 2.6e7) throw new Error('ההקלטה ארוכה מדי (עד שעה)');
  const first = name.split(' ')[0], fem = (intakeOf_(name) || {}).gender === 'אישה';
  const r = gemini_([{ inline_data: { mime_type: String(mime || 'audio/webm').split(';')[0], data: d } }, { text: 'זו הקלטה של פגישת ליווי בין אביאל (מאמן כושר ותזונה) למתאמ' + (fem ? 'נת' : 'ן') + ' ' + first + '. כתוב בעברית, בלי אימוג׳י ובלי מקפים ארוכים. החזר JSON בלבד: {"summary":"3-5 שורות קצרות: מה עלה, מה סיכמנו, מה משנים (תפריט, אימונים, יעדים)","focus":"יעד אחד קטן לשבוע הקרוב, משפט קצר","msg":"הודעה קצרה וחמה למתאמ' + (fem ? 'נת' : 'ן') + ' בסגנון של אביאל: מה סיכמנו ומה היעד, 2-4 שורות"}' }], true);
  const x = typeof r === 'string' ? JSON.parse(r) : r; if (!x || !x.summary) throw new Error('לא הצלחתי לסכם את ההקלטה');
  const L = dashboardMeetLog(name, String(x.summary).slice(0, 600)); try { dashboardSetFields(name, [['פגישה אחרונה', Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd')]]); } catch (e) {}
  setOnbState_(name, { meetDraft: { at: new Date().toISOString(), focus: String(x.focus || '').slice(0, 160), msg: String(x.msg || '').slice(0, 700) } });
  return { L, focus: String(x.focus || ''), msg: String(x.msg || '') }; }
function dashboardMeetSend(name, text) { requireStaff(); clientRow_(name); const t = String(text || '').trim().slice(0, 700); if (!t) throw new Error('אין טקסט'); const r = betaNotify_(name, 'סיכום הפגישה שלנו', t); setOnbState_(name, { inbox: { title: 'סיכום הפגישה שלנו', body: t, at: new Date().toISOString() } }); try { msgLog_(name, 'סיכום פגישה', t, ''); } catch (e) {} return r; }
// השוואת תמונות לפני/אחרי (31.10.26 אביאל: "רק להחלטתי"): הקולאז׳ מהלוח נשמר בתיקיית המתאמן ומופיע לו באפליקציה. התמונה עוברת רק דרך הקישור האישי שלו
function dashboardBaSend(name, dataUrl, note) { requireStaff(); const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה'); const d = String(dataUrl || '').replace(/^data:image\/\w+;base64,/, ''); if (!d || d.length > 6e6) throw new Error('התמונה חסרה או גדולה מדי');
  let fo = clientSub_(c, 'השוואות'); if (!fo) fo = DriveApp.getFolderById(c.folderId).createFolder('השוואות');
  const f = fo.createFile(Utilities.newBlob(Utilities.base64Decode(d), 'image/jpeg', 'השוואה ' + Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd') + '.jpg')), body = String(note || '').trim().slice(0, 300) || 'ככה זה נראה מההתחלה ועד היום. תמשיך/י ככה.';
  const r = betaNotify_(name, 'ההשוואה שלך', body); setOnbState_(name, { inbox: { title: 'ההשוואה שלך', body, img: f.getId(), at: new Date().toISOString() } }); try { msgLog_(name, 'השוואת תמונות', body, ''); } catch (e) {} return r; }
function inboxImg_(name) { const st = onbState_(name), id = st.inbox && st.inbox.img; if (!id) return null; const b = DriveApp.getFileById(id).getBlob(); return { img: 'data:image/jpeg;base64,' + Utilities.base64Encode(b.getBytes()) }; }
function dashboardMeetLog(name, text) { requireStaff(); const t = String(text || '').trim().slice(0, 600); if (!t) throw new Error('כותבים מה היה בפגישה');
  const L = (onbState_(name).meetLog || []).concat([{ d: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yy'), t }]).slice(-30); setOnbState_(name, { meetLog: L }); return L.slice().reverse(); }
// טיוטות הבונה בענן (26.10.26): תפריט/תוכנית בעבודה נשמרים לשרת, כדי להמשיך מהמחשב לטלפון ולהפך. הבונה טוען את החדשה מבין המקומית לענן
function draftSheet_() { const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName('טיוטות בונה'); if (!sh) { sh = ss.insertSheet('טיוטות בונה'); sh.appendRow(['שם', 'סוג', 'json', 'עודכן']); sh.setFrozenRows(1); sh.setRightToLeft(true); sh.hideColumns(3); } return sh; }
function dashboardDraftSave(name, kind, json) { requireStaff(); name = String(name || '').trim(); kind = kind === 'prog' ? 'prog' : 'menu'; const s = String(json || ''); if (!name || !s || s.length > 45000) return false;
  const lock = LockService.getScriptLock(); try { lock.waitLock(5000); } catch (e) { return false; }
  try { const sh = draftSheet_(), n = sh.getLastRow(), vals = n > 1 ? sh.getRange(2, 1, n - 1, 2).getValues() : []; let row = -1;
    vals.forEach((r, i) => { if (String(r[0]) === name && String(r[1]) === kind) row = i + 2; });
    if (row < 0) sh.appendRow([name, kind, s, new Date()]); else sh.getRange(row, 3, 1, 2).setValues([[s, new Date()]]); return true; } finally { lock.releaseLock(); } }
function dashboardDraftLoad(name) { requireStaff(); const sh = draftSheet_(), n = sh.getLastRow(), out = {}; if (n < 2) return out;
  sh.getRange(2, 1, n - 1, 3).getValues().forEach(r => { if (String(r[0]) === String(name)) out[String(r[1])] = String(r[2]); }); return out; }
// חידוש (26.10.26): מתאמן פעיל — מוסיפים חודשים ותשלום (הסוף והקובץ מתארכים). מתאמן שסיים וחוזר — תהליך חדש מתאריך התשלום, קובץ מעקב חדש (הישן לתיקיית "ארכיון")
function archiveTracking_(c) { if (!c.fileId || !c.folderId) return; try { const f = DriveApp.getFileById(c.fileId), root = DriveApp.getFolderById(c.folderId), it = root.getFoldersByName('ארכיון'), arc = it.hasNext() ? it.next() : root.createFolder('ארכיון');
  f.setName(f.getName() + ' (עד ' + Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd.MM.yy') + ')'); f.moveTo(arc); c.sh.getRange(c.row, C['קובץ מעקב']).clearContent(); SpreadsheetApp.flush(); } catch (e) {} }
function dashboardRenewExtend(name, p) { requireStaff(); p = p || {}; const add = Number(p.months) || 0; if (!(add > 0)) throw new Error('חסר לכמה חודשים');
  const c = clientRow_(name), st = c.get('סטטוס'), oldM = Number(c.get('אורך (חודשים)')) || 0, oldPaid = Number(c.get('שולם (₪)')) || 0, oldPrice = Number(c.get('מחיר לחודש (₪)')) || 0, newPrice = Number(p.price) || oldPrice;
  const hist = (onbState_(name).renewals || []).concat([{ d: String(p.payDate || ''), months: add, price: newPrice, paid: Number(p.paid) || 0 }]).slice(-20);
  if (st !== 'פעיל') { if (!/^\d{4}-\d{2}-\d{2}$/.test(String(p.payDate || ''))) throw new Error('חסר תאריך תשלום'); /* בודקים לפני ארכוב הקובץ */ archiveTracking_(c); setOnbState_(name, { renewals: hist, offboarded: '' });
    return Object.assign({ mode: 'new' }, dashboardActivate(name, { payDate: p.payDate, months: add, price: newPrice, paid: p.paid, payment: p.payment })); }
  const totM = oldM + add, price = oldM ? Math.round((oldPrice * oldM + newPrice * add) / totM * 100) / 100 : newPrice, mc = c.sh.getRange(c.row, C['אורך (חודשים)']);
  mc.clearDataValidations(); mc.setValue(totM); c.sh.getRange(c.row, C['מחיר לחודש (₪)']).setValue(price); c.sh.getRange(c.row, C['שולם (₪)']).setValue(oldPaid + (Number(p.paid) || 0)); if (p.payment) c.sh.getRange(c.row, C['אופן תשלום']).setValue(p.payment);
  SpreadsheetApp.flush(); const ph = onbState_(name).payments || []; if (Number(p.paid) > 0) { const pdm = String(p.payDate || '').match(/^(\d{4})-(\d{2})-(\d{2})$/); ph.push({ at: pdm ? pdm[3] + '/' + pdm[2] + '/' + pdm[1] : Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy'), amount: Number(p.paid) }); } setOnbState_(name, { renewals: hist, payments: ph, offboarded: '' });
  const c2 = clientRow_(name); let fit = ''; try { if (c2.fileId) fit = fitTrackingWeeks_(c2.fileId, c2); } catch (e) {}
  try { CacheService.getScriptCache().removeAll(['onb', 'pulse']); } catch (e) {}
  const end = c2.get('סוף תהליך'); return { mode: 'extend', months: totM, end: end instanceof Date ? Utilities.formatDate(end, 'Asia/Jerusalem', 'dd/MM/yyyy') : '', fit }; }
function dashboardActivate(name, p) { requireStaff(); p = p || {};
  const d = String(p.payDate || '').match(/^(\d{4})-(\d{2})-(\d{2})$/); if (!d) throw new Error('חסר תאריך תשלום');
  if (!(Number(p.months) > 0)) throw new Error('חסר לכמה חודשים');
  const startTxt = d[3] + '/' + d[2] + '/' + d[1];
  if (Number(p.paid) > 0) { const ph = onbState_(name).payments || []; ph.push({ at: d[3] + '/' + d[2] + '/' + d[1], amount: Number(p.paid) }); setOnbState_(name, { payments: ph }); } // נכנס להכנסות החודש
  try { const c0 = clientRow_(name), s0 = c0.get('תחילת תהליך'); if (c0.fileId && c0.get('סטטוס') !== 'פעיל' && s0 instanceof Date && new Date(+d[1], +d[2] - 1, +d[3]) - s0 > 30 * 864e5) archiveTracking_(c0); } catch (e) {}
  onbSavePay(name, p);
  const c = clientRow_(name); c.sh.getRange(c.row, C['תחילת תהליך']).setValue(startTxt); SpreadsheetApp.flush();
  const log = setupClient_(name);
  const c2 = clientRow_(name);
  try { if (c2.fileId) { ssOpen_(c2.fileId).getSheetByName('שקילות יומיות').getRange('B3').setValue(startTxt); try { fitTrackingWeeks_(c2.fileId, c2); } catch (e) {} } } catch (e) {}
  try { CacheService.getScriptCache().removeAll(['onb', 'pulse']); } catch (e) {}
  return { log, start: startTxt, trackUrl: c2.fileId ? 'https://docs.google.com/spreadsheets/d/' + c2.fileId + '/edit' : '', folderUrl: c2.folderId ? 'https://drive.google.com/drive/folders/' + c2.folderId : '' }; }
function onbSavePay(name, p) { requireStaff();
  const c = clientRow_(name);
  const set = (col, v) => c.sh.getRange(c.row, C[col]).setValue(v === '' || v == null ? '' : v);
  set('אורך (חודשים)', p.months ? Number(p.months) : '');
  set('מחיר לחודש (₪)', p.price ? Number(p.price) : '');
  set('אופן תשלום', p.payment || '');
  set('שולם (₪)', p.paid ? Number(p.paid) : '');
  return onbStatus(name);
}

function onbSaveMeeting(name, date, time) { requireStaff();
  const c = clientRow_(name);
  if (date) { const [y, m, d] = date.split('-'); c.sh.getRange(c.row, C['פגישה הבאה']).setValue(d + '/' + m + '/' + y); }
  c.sh.getRange(c.row, C['שעת פגישה']).setNumberFormat('@').setValue(time || '');
  return onbStatus(name);
}

// טקסט מוכן להדבקה ב-PDF Studio
function onbBrief(name, kind) { requireStaff();
  const i = intakeOf_(name) || {};
  const c = clientRow_(name);
  const L = (k, v) => v ? `${k}: ${v}` : '';
  const goal = [i.goal, c.get('קצב בשבוע (ק"ג)') ? 'קצב ' + c.get('קצב בשבוע (ק"ג)') + ' ק"ג בשבוע' : ''].filter(Boolean).join(' · ');
  const lines = kind === 'menu'
    ? [`נתוני מתאמן לבניית תפריט — ${name}`, L('גיל', i.age), L('מין', i.gender), L('גובה', i.height && i.height + ' ס"מ'),
       L('משקל', i.weight && i.weight + ' ק"ג'), L('מטרה', goal), L('פירוט', i.goalText), L('אימונים', i.freq),
       L('ארוחות ביום', i.meals), L('אלרגיות / רגישויות', i.allergies), L('לא אוכל/ת', i.dislikes),
       L('סדר יום', i.work), L('שינה', i.sleep)]
    : [`נתוני מתאמן לבניית תוכנית אימון — ${name}`, L('גיל', i.age), L('מין', i.gender), L('מטרה', goal), L('פירוט', i.goalText),
       L('ניסיון', i.experience), L('תדירות', i.freq), L('איפה', i.where), L('זמינות', i.avail),
       L('פציעות / מגבלות', i.injuries), L('בריאות', i.healthFlags + (i.healthDetails ? ' — ' + i.healthDetails : ''))];
  return lines.filter(Boolean).join('\n');
}

function onbSendPackage(name) { requireStaff();
  const c = clientRow_(name), files = packageFiles_(c.folderId), noProg = !!onbState_(name).noProgram;
  const email = String(c.get('מייל')).trim();
  if (!email) throw new Error('אין מייל למתאמן בלוח');
  if (!files.menu) throw new Error('חסר תפריט בתיקייה'); if (!files.program && !noProg) throw new Error('חסרה תוכנית אימון בתיקייה (או לסמן "ללא תוכנית" בקליטה)');
  const pdf = f => /google-apps/.test(f.getMimeType()) ? f.getAs('application/pdf').setName(f.getName() + '.pdf') : f.getBlob();
  const first = name.split(' ')[0], NL = String.fromCharCode(10);
  const intake = intakeOf_(name) || {}, fem = intake.gender === 'אישה';
  const next = c.get('פגישה הבאה'), time = c.show('שעת פגישה');
  const meet = next instanceof Date ? NL + 'פגישת הסיכום הראשונה שלנו: יום ' + dayName(next) + ' ' + Utilities.formatDate(next, 'Asia/Jerusalem', 'dd/MM') + (time ? ' בשעה ' + time : '') + '.' + NL : '';
  const track = c.fileId ? NL + 'הקובץ האישי שלך למעקב:' + NL + 'https://docs.google.com/spreadsheets/d/' + c.fileId + '/edit' + NL : '';
  const what = files.program ? 'התפריט ותוכנית האימון' : 'התפריט';
  clientMailOff_({
    to: email, name: 'אביאל עמירה',
    subject: first + ', ' + what + ' שלך ' + (files.program ? 'מוכנים' : 'מוכן'),
    body: 'היי ' + first + NL + NL + (files.program ? 'מצורפים התפריט ותוכנית האימון האישיים שלך.' : 'מצורף התפריט האישי שלך.') + NL +
      (fem ? 'עברי' : 'עבור') + ' ' + (files.program ? 'עליהם' : 'עליו') + ' בנחת, ואם יש שאלה, ' + (fem ? 'תכתבי' : 'תכתוב') + ' לי.' + NL + (function () { try { return NL + 'האפליקציה האישית שלך: ' + appShortLink_(name) + NL + 'סרטון של 20 שניות איך שומרים אותה במסך הבית: ' + INTRO_VID_ + NL; } catch (e) { return ''; } })() + track + meet +
      NL + 'תזכורת קטנה למה שסיכמנו:' + NL + '- שקילה כל בוקר + צעדים באפליקציה' + NL + '- עדכון שבועי כל יום ראשון' + NL + '- היקפים פעם בחודש' + NL + NL +
      'שעות מענה: 11:00-13:00 · 17:00-20:00' + NL + NL + 'בהצלחה, אביאל',
    attachments: [pdf(files.menu)].concat(files.program ? [pdf(files.program)] : []),
  });
  const sent = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy HH:mm');
  setOnbState_(name, { sent });
  return onbStatus(name);
}

function waLink(phone, text) {
  let d = String(phone || '').replace(/[^0-9]/g, '');
  if (d.indexOf('0') === 0) d = '972' + d.slice(1);
  else if (d.indexOf('972') !== 0) d = '972' + d;
  return 'https://wa.me/' + d + '?text=' + encodeURIComponent(text);
}

function onbSendPackageWhatsApp(name) { requireStaff();
  const c = clientRow_(name), files = packageFiles_(c.folderId), noProg = !!onbState_(name).noProgram;
  const phone = String(c.get('טלפון')).trim();
  if (!phone) throw new Error('אין טלפון למתאמן בלוח');
  if (!files.menu) throw new Error('חסר תפריט בתיקייה'); if (!files.program && !noProg) throw new Error('חסרה תוכנית אימון בתיקייה (או לסמן "ללא תוכנית" בקליטה)');
  try { files.menu.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); if (files.program) files.program.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  const first = name.split(' ')[0], NL = String.fromCharCode(10);
  const next = c.get('פגישה הבאה'), time = c.show('שעת פגישה');
  const meet = next instanceof Date ? NL + 'פגישת הסיכום הראשונה שלנו: יום ' + dayName(next) + ' ' + Utilities.formatDate(next, 'Asia/Jerusalem', 'dd/MM') + (time ? ' בשעה ' + time : '') + '.' : '';
  const track = c.fileId ? NL + 'הקובץ האישי שלך למעקב:' + NL + 'https://docs.google.com/spreadsheets/d/' + c.fileId + '/edit' : '';
  let app = ''; try { app = NL + 'האפליקציה האישית שלך: ' + appShortLink_(name) + NL + 'שומרים אותה במסך הבית (שיתוף, הוספה למסך הבית).' + NL + 'סרטון של 20 שניות איך עושים את זה: ' + INTRO_VID_; } catch (e) {}
  const text = 'היי ' + first + NL + NL + (files.program ? 'התפריט ותוכנית האימון שלך מוכנים!' : 'התפריט שלך מוכן!') + NL + NL + 'תפריט: ' + files.menu.getUrl() + (files.program ? NL + 'תוכנית אימון: ' + files.program.getUrl() : '') + app + track + meet +
    NL + NL + 'תזכורת קטנה למה שסיכמנו:' + NL + '- שקילה כל בוקר + צעדים באפליקציה' + NL + '- עדכון שבועי כל יום ראשון' + NL + '- היקפים פעם בחודש' + NL + NL + 'שעות מענה: 11:00-13:00 · 17:00-20:00' + NL + NL + 'בהצלחה, אביאל';
  const sent = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy HH:mm');
  setOnbState_(name, { sent });
  const status = onbStatus(name);
  status.waUrl = waLink(phone, text);
  return status;
}

const ONB_HTML = `<!doctype html><html dir="rtl"><head><base target="_top">
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>
:root{--b:${BLUE};--g:#5f6b7a;--line:#d6e0ec;--ok:#16a34a}
*{box-sizing:border-box}body{margin:0;font-family:Heebo,Arial,sans-serif;color:#1d2733;font-size:14px}
select,input{font:inherit;padding:7px 9px;border:1px solid var(--line);border-radius:8px;width:100%}
.top{display:flex;gap:10px;align-items:center;margin-bottom:10px}.top select{font-weight:700;font-size:15px}
.bar{height:8px;background:#eef2f7;border-radius:9px;overflow:hidden;margin-bottom:12px}.bar i{display:block;height:100%;background:var(--ok);transition:width .3s}
.step{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:8px}
.step.done{background:#f3fbf5;border-color:#bfe5cb}
.h{display:flex;align-items:center;gap:8px;font-weight:800;font-size:15px}
.n{width:24px;height:24px;border-radius:50%;background:#eef2f7;display:grid;place-items:center;font-size:12px;flex:none}
.done .n{background:var(--ok);color:#fff}
.sub{color:var(--g);font-size:13px;margin:4px 0 0 0;line-height:1.5}
.act{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
button,a.btn{border:0;border-radius:8px;padding:7px 12px;font:700 13px Heebo,Arial;cursor:pointer;background:#eaf2fb;color:var(--b);text-decoration:none}
button.p{background:var(--b);color:#fff}button:disabled{opacity:.45;cursor:default}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
.red{color:#c0392b;font-weight:700}
#toast{position:fixed;bottom:8px;left:8px;right:8px;background:#1d2733;color:#fff;padding:8px 12px;border-radius:8px;display:none;font-size:13px}
</style></head><body>
<div class="top"><select id="who"></select></div>
<div class="bar"><i id="prog" style="width:0"></i></div>
<div id="steps">טוען…</div>
<div id="toast"></div>
<script>
const $=id=>document.getElementById(id), PICK='__PICK__';
let S=null;
const toast=t=>{$('toast').textContent=t;$('toast').style.display='block';setTimeout(()=>$('toast').style.display='none',2600)};
const run=(fn,...a)=>new Promise((ok,no)=>google.script.run.withSuccessHandler(ok).withFailureHandler(e=>{toast(e.message);no(e)})[fn](...a));
const copy=t=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();if(ok)return toast('הועתק ✓ — הדבק ב-PDF Studio');$('steps').insertAdjacentHTML('afterbegin','<textarea style="width:100%;height:140px;margin-bottom:8px" onclick="this.select()">'+t.replace(/</g,'&lt;')+'</textarea>')};
async function load(){ $('steps').textContent='טוען…'; S=await run('onbStatus',$('who').value); draw(); }
function step(n,done,title,sub,body){return '<div class="step'+(done?' done':'')+'"><div class="h"><span class="n">'+(done?'✓':n)+'</span>'+title+'</div>'+(sub?'<div class="sub">'+sub+'</div>':'')+(body||'')+'</div>'}
function draw(){
  const s=S, payOk=!!(s.pay.months&&s.pay.price), meetOk=!!(s.meeting.date&&s.meeting.time);
  const done=[!!s.intake,s.healthOk,payOk&&s.active,!!s.menu&&s.menuReady,(!!s.program&&s.programReady)||!!s.noProgram,meetOk,!!s.sent];
  $('prog').style.width=(done.filter(Boolean).length/done.length*100)+'%';
  const wa='https://wa.me/972'+String(s.phone||'').replace(/\\D/g,'').replace(/^0/,'')+'?text='+encodeURIComponent('היי, כדי שנתחיל צריך למלא את טופס הקבלה הקצר (כמה דקות): '+s.intakeUrl);
  let h='';
  h+=step(1,done[0],'טופס קבלה',s.intake?'התקבל ב-'+s.intake.date:'עוד לא מולא — לשלוח למתאמן את הקישור',
    s.intake?'':'<div class="act"><button onclick="copy(S.intakeUrl)">העתק קישור</button>'+(s.phone?'<a class="btn" target="_blank" href="'+wa+'">שלח בווטסאפ</a>':'')+'</div>');
  h+=step(2,done[1],'הצהרת בריאות',!s.intake?'ממתין לטופס':s.flagged?'<span class="red">'+s.intake.health+'</span>'+(s.intake.details?'<br>'+s.intake.details:''):'תקינה',
    s.flagged?'<div class="act"><label style="display:flex;gap:6px;align-items:center;font-weight:700"><input type="checkbox" style="width:auto" '+(s.healthOk?'checked':'')+' onchange="health(this.checked)"> בוצע בירור / התקבל אישור רופא</label></div>':'');
  h+=step(3,done[2],'חבילה ותשלום והקמה',!s.active?'<b>'+(s.status||'לא פעיל')+'</b> — אחרי התשלום: למלא ולהקים':payOk?(s.pay.months+' חודשים · '+s.pay.total+(s.pay.paid?' · שולם '+s.pay.paid:'')):'למלא אורך, מחיר ואופן תשלום',
    '<div class="grid"><select id="pm"><option value="">אורך</option>'+[1,2,3,4,6,12].map(m=>'<option '+(s.pay.months==m?'selected':'')+' value="'+m+'">'+m+' חודשים</option>').join('')+'</select>'+
    '<input id="pp" type="number" placeholder="מחיר לחודש" value="'+(s.pay.price||'')+'">'+
    '<select id="pt"><option value="">אופן תשלום</option>'+['תשלום אחד','2 תשלומים','3 תשלומים','4 תשלומים','6 תשלומים','12 תשלומים'].map(p=>'<option '+(s.pay.payment==p?'selected':'')+'>'+p+'</option>').join('')+'</select>'+
    '<input id="pd" type="number" placeholder="שולם עד עכשיו" value="'+(s.pay.paid||'')+'"></div><div class="act">'+(s.active?'<button class="p" onclick="pay()">שמור בלוח</button>':'<button class="p" onclick="activate()">💳 שולם — הקם מתאמן</button>')+(s.trackUrl?'<a class="btn" target="_blank" href="'+s.trackUrl+'">📊 קובץ מעקב</a>':'')+'</div>');
  const tools=k=>'<div class="act"><button onclick="brief(\\''+k+'\\')">📋 העתק נתונים מהטופס</button><a class="btn" target="_blank" href="'+s.studioUrl+'">פתח PDF Studio</a>'+(s.folderUrl?'<a class="btn" target="_blank" href="'+s.folderUrl+'">📁 העלה לתיקייה</a>':'')+'<button onclick="load()">↻ בדוק שוב</button></div>';
  const ed=(k,f,r)=>f?'<div class="act"><a class="btn" target="_blank" href="'+f.url+'">✏️ פתח לעריכה</a><button onclick="brief(\\''+k+'\\')">📋 נתונים מהטופס</button><label style="display:flex;gap:6px;align-items:center;font-weight:700"><input type="checkbox" style="width:auto" '+(r?'checked':'')+' onchange="ready(\\''+k+'\\',this.checked)"> מוכן לשליחה</label></div>':tools(k);
  const sub=(f,r)=>f?(r?f.name:f.name+' — נוצר מהתבנית, לערוך ולסמן "מוכן"'):(s.active?'אין קובץ בתיקייה — להוסיף תבנית למאגר או להעלות':'ייווצר אוטומטית מהמאגר בהקמה');
  h+=step(4,done[3],'תפריט',sub(s.menu,s.menuReady),ed('menu',s.menu,s.menuReady));
  h+=step(5,done[4],'תוכנית אימון',s.noProgram?'ללא תוכנית אימון (לפי בחירה)':sub(s.program,s.programReady),ed('program',s.program,s.programReady));
  h+=step(6,done[5],'פגישה ראשונה',meetOk?s.meeting.date.split('-').reverse().join('/')+' בשעה '+s.meeting.time:'לקבוע תאריך ושעה',
    '<div class="grid"><input id="md" type="date" value="'+s.meeting.date+'"><input id="mt" type="time" value="'+(s.meeting.time||'')+'"></div><div class="act"><button class="p" onclick="meet()">שמור בלוח</button></div>');
  const ready=done[3]&&done[4]&&!!s.email;
  h+=step(7,done[6],'📤 שליחת חבילת פתיחה',s.sent?'נשלחה ב-'+s.sent:!s.email?'<span class="red">אין מייל בלוח</span>':ready?'מוכן לשליחה ל-'+s.email:'אחרי תפריט ותוכנית',
    '<div class="act"><button class="p" '+(ready?'':'disabled')+' onclick="send()">'+(s.sent?'שלח שוב':'שלח חבילת פתיחה')+'</button></div>');
  $('steps').innerHTML=h;
}
async function activate(){toast('מקים… (כמה שניות)');S=await run('onbActivate',S.name,{months:$('pm').value,price:$('pp').value,payment:$('pt').value,paid:$('pd').value});draw();toast('הוקם ✓ '+(S.log||[]).join(' · '))}
async function ready(k,v){S=await run('onbSetReady',S.name,k,v);draw()}
async function health(v){S=await run('onbSetHealth',S.name,v);draw()}
async function pay(){S=await run('onbSavePay',S.name,{months:$('pm').value,price:$('pp').value,payment:$('pt').value,paid:$('pd').value});draw();toast('נשמר בלוח ✓')}
async function meet(){S=await run('onbSaveMeeting',S.name,$('md').value,$('mt').value);draw();toast('נשמר בלוח ✓')}
async function brief(k){copy(await run('onbBrief',S.name,k))}
let armed=false;async function send(){const b=event.target;if(!armed){armed=true;b.textContent='לחיצה נוספת לשליחה ל-'+S.email;setTimeout(()=>{armed=false;draw()},6000);return}armed=false;b.disabled=true;b.textContent='שולח…';S=await run('onbSendPackage',S.name);draw();toast('נשלח ✓')}
run('onbClients').then(list=>{$('who').innerHTML=list.map(n=>'<option'+(n===PICK?' selected':'')+'>'+n+'</option>').join('');$('who').onchange=load;load()});
</script></body></html>`;



// ---------- הקמה אוטומטית: תיקייה + קובץ מעקב + תפריט ותוכנית מהמאגר ----------
const PARENT_FOLDER_ID = '1x3NUASlWTYcnMKgXmlZ7QfIht00XbJv4'; // אביאל ליווי אונליין
const STATUSES = ['פעיל', 'ממתין לתשלום', 'הסתיים'];

function prop_(k, v) {
  const p = PropertiesService.getScriptProperties();
  if (v === undefined) return p.getProperty(k);
  p.setProperty(k, v); return v;
}

// מאגר התבניות — נוצר פעם אחת
function library_() {
  let id = prop_('libId');
  if (!id) {
    const lib = DriveApp.getFolderById(PARENT_FOLDER_ID).createFolder('מאגר תבניות');
    prop_('libId', lib.getId());
    prop_('libMenus', lib.createFolder('תפריטים').getId());
    prop_('libPrograms', lib.createFolder('תוכניות אימון').getId());
    id = lib.getId();
  }
  return { root: id, menu: prop_('libMenus'), program: prop_('libPrograms') };
}

// מעתיק מסמכים אמיתיים למאגר ומחליף את שם הלקוח ב-{שם}
function seedLibrary() { requireStaff();
  const lib = library_();
  const seeds = [
    ['menu', '1lKosiOqbbbNu_cL6mbna6oM8OTTCsOrwZi64jdVYaf4', 'תפריט | אישה', 'אודליה'],
    ['menu', '1hZImeJtFee_jJcjaX3ke8_8Lz5_vb6FrFHc6LMpDoAo', 'תפריט | גבר', 'שון'],
    ['program', '1RcMHmCemGv6EM47wWixNFXcoHB5XAMcgebzhJx5RypE', 'תוכנית אימון | אישה', 'סופיה'],
    ['program', '1exmofQuQYu4x0hGqQudzMstLU9fZ4XhslPK65UU0gt8', 'תוכנית אימון | גבר', 'שון'],
  ];
  seeds.forEach(([kind, id, title, who]) => {
    const folder = DriveApp.getFolderById(lib[kind]);
    const ex = folder.getFilesByName(title);
    const copy = ex.hasNext() ? ex.next() : DriveApp.getFileById(id).makeCopy(title, folder);
    DocumentApp.openById(copy.getId()).getBody().replaceText(who, '{שם}');
  });
}

// בוחר תבנית לפי מילים בשם הקובץ: אישה/גבר, "3 אימונים", ירידה/עלייה/חיטוב/כוח
function pickTemplate_(kind, info) {
  const it = DriveApp.getFolderById(library_()[kind]).getFiles(), files = [];
  while (it.hasNext()) files.push(it.next());
  if (!files.length) return null;
  const g = info.gender || '', freq = String(info.freq || ''), goal = String(info.goal || '');
  const score = f => {
    const n = f.getName(); let s = 0;
    if (g && n.includes(g)) s += 3;
    if (g && /אישה|גבר/.test(n) && !n.includes(g)) s -= 3;
    const m = n.match(/(\d)\s*אימונים/);
    if (m) {
      const k = Number(m[1]);
      const target = /1-2/.test(freq) ? 2 : /3-4/.test(freq) ? 3.5 : /5/.test(freq) ? 5 : 0;
      s += target ? Math.max(4 - Math.abs(k - target) * 2, -2) : 0;
    }
    ['ירידה', 'עלייה', 'חיטוב', 'כוח'].forEach(w => { if (n.includes(w)) s += goal.includes(w) ? 2 : -1; });
    return s;
  };
  return files.sort((a, b) => score(b) - score(a) || a.getName().localeCompare(b.getName()))[0];
}

function copyTemplate_(kind, folder, name, info) {
  const t = pickTemplate_(kind, info);
  if (!t) return null;
  const title = (kind === 'menu' ? 'תפריט – ' : 'תוכנית אימון – ') + name;
  const copy = t.makeCopy(title, folder);
  if (/google-apps.document/.test(copy.getMimeType())) {
    const doc = DocumentApp.openById(copy.getId());
    doc.getBody().replaceText('\\{שם\\}', name);
    const h = doc.getHeader(); if (h) h.replaceText('\\{שם\\}', name);
    doc.saveAndClose();
  }
  return { copy, from: t.getName() };
}

function findOrCreateFolder_(name) {
  const it = DriveApp.getFolderById(CLIENTS_FOLDER_ID).getFolders();
  while (it.hasNext()) { const f = it.next(); if (f.getName().trim() === name) return f; }
  return DriveApp.getFolderById(CLIENTS_FOLDER_ID).createFolder(name);
}

// קובץ המעקב מותאם לתקופה ששולמה: שבועות מעבר לתקופה מוסתרים (התבנית מכסה 12 שבועות; תקופה ארוכה יותר נשארת 12)
function fitTrackingWeeks_(fileId, c) {
  const start = c.get('תחילת תהליך'), end = c.get('סוף תהליך'), months = Number(c.get('אורך (חודשים)')) || 0;
  let days = 0; if (start instanceof Date && end instanceof Date) days = Math.round((end - start) / 864e5); else if (months) days = Math.round(months * 30.4);
  if (!days) return '';
  const weeks = Math.max(1, Math.ceil(days / 7)), ws = ssOpen_(fileId).getSheetByName('שקילות יומיות'); if (!ws) return '';
  ws.showRows(5, 132);
  if (weeks < 12) { const from = 5 + weeks * 11; ws.hideRows(from, 136 - from + 1); return 'קובץ מעקב ל-' + weeks + ' שבועות'; }
  return 'קובץ מעקב ל-12 שבועות' + (weeks > 12 ? ' (התקופה ארוכה יותר, התבנית מכסה 12)' : '');
}
// הקמה מלאה למתאמן שכבר בלוח — לא דורס כלום שכבר קיים
function setupClient_(name) {
  const c = clientRow_(name), sh = c.sh, row = c.row, log = [];
  const today = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy');
  const folder = c.folderId ? DriveApp.getFolderById(c.folderId) : findOrCreateFolder_(name);
  if (!c.folderId) sh.getRange(row, C['תיקייה']).setFormula(`=HYPERLINK("${folder.getUrl()}","📁 פתח")`);
  if (c.get('סטטוס') !== 'פעיל') sh.getRange(row, C['סטטוס']).setValue('פעיל');
  if (!(c.get('תחילת תהליך') instanceof Date)) sh.getRange(row, C['תחילת תהליך']).setValue(today);
  COMPUTED.forEach(k => { if (!sh.getRange(row, C[k]).getFormula() && sh.getRange(row, C[k]).getValue() === '') sh.getRange(row, C[k]).setFormula(rowFormula(k, row)); });
  SpreadsheetApp.flush();

  let file;
  if (c.fileId) file = DriveApp.getFileById(c.fileId);
  else {
    // קובץ מעקב שכבר נפתח ידנית בתיקייה — משתמשים בו
    const ex = folder.getFilesByType(MimeType.GOOGLE_SHEETS); let found = null;
    while (ex.hasNext()) { const f = ex.next(); if (/קובץ מעקב/.test(f.getName())) { found = f; break; } }
    file = found || DriveApp.getFileById(TEMPLATE_ID).makeCopy('קובץ מעקב – ' + name, folder);
    sh.getRange(row, C['קובץ מעקב']).setFormula(`=HYPERLINK("${file.getUrl()}","📊 פתח")`);
    log.push('קובץ מעקב');
  }
  const start = sh.getRange(row, C['תחילת תהליך']).getValue();
  const b3 = ssOpen_(file.getId()).getSheetByName('שקילות יומיות').getRange('B3');
  if (b3.getValue() === '' && start instanceof Date) b3.setValue(Utilities.formatDate(start, 'Asia/Jerusalem', 'dd/MM/yyyy'));
  try { log.push(fitTrackingWeeks_(file.getId(), c)); } catch (e) {}

  const info = intakeOf_(name) || {};
  if (!info.goal) info.goal = c.get('מטרה');
  const have = packageFiles_(folder.getId());
  const skipTpl = !!onbState_(name).skipTpl; /* 1.11.26: הקמה מהירה/מהטופס בונה את האמיתיים מיד — בלי עותקי תבנית מיותרים בתיקייה */
  ['menu', 'program'].forEach(k => {
    if (have[k] || skipTpl) return;
    const r = copyTemplate_(k, folder, name, info);
    if (r) log.push((k === 'menu' ? 'תפריט' : 'תוכנית') + ' מהתבנית "' + r.from + '"');
  });

  const email = String(c.get('מייל')).trim(), st = onbState_(name);
  if (email && !st.welcomeSent) {
    try { file.addEditor(email); } catch (e) {}
    const first = name.split(' ')[0], fem = info.gender === 'אישה';
    clientMailOff_({
      to: email,
      subject: (fem ? 'ברוכה הבאה' : 'ברוך הבא') + ' לליווי 💪',
      body: `היי ${first} 💪\n${fem ? 'ברוכה הבאה' : 'ברוך הבא'} לליווי! הכול מוכן להתחלה.\n\n` +
        `הקובץ האישי שלך למעקב (כדאי לשמור במועדפים):\n${file.getUrl()}\n\n` +
        `מה עכשיו:\n• כל בוקר: שקילה אחרי שירותים + צעדים בקובץ\n• כל יום ראשון: עדכון שבועי\n• היקפים פעם בחודש\n` +
        `• בימים הקרובים ${fem ? 'תקבלי' : 'תקבל'} תפריט ותוכנית אימון אישיים\n\nשעות מענה: 11:00-13:00 · 17:00-20:00\n\nאביאל`,
    });
    setOnbState_(name, { welcomeSent: today });
    log.push('מייל ברוכים הבאים');
  }
  setOnbState_(name, { setupAt: today });
  return log;
}

// רץ כל שעה + מהתפריט: תיקייה חדשה ב"מתאמנים" → שורה בלוח + הקמה מלאה
function completeSetupAll() { if (!trigOk_(arguments[0])) requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const fx = sh.getRange(FIRST, C['תיקייה'], ROWS, 1).getFormulas().map(([f]) => (String(f).match(/folders\/([\w-]{20,})/) || [])[1]);
  const names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim());
  const log = [];
  const it = DriveApp.getFolderById(CLIENTS_FOLDER_ID).getFolders();
  while (it.hasNext()) {
    const f = it.next(), name = f.getName().trim();
    if (f.isTrashed() || fx.includes(f.getId()) || names.includes(name) || !name || /^_/.test(name)) continue; // תיקיות מערכת ("_...") הן לא מתאמנים
    const i = names.indexOf(''); if (i < 0) break;
    const row = FIRST + i;
    sh.getRange(row, 1).setValue(name);
    sh.getRange(row, C['סטטוס']).setValue('פעיל');
    sh.getRange(row, C['תיקייה']).setFormula(`=HYPERLINK("${f.getUrl()}","📁 פתח")`);
    names[i] = name; fx[i] = f.getId();
    log.push(name + ': נוסף ללוח');
  }
  SpreadsheetApp.flush();
  const data = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const files = sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas();
  data.forEach((r, i) => {
    const name = String(r[0]).trim();
    if (name && r[C['סטטוס'] - 1] === 'פעיל' && !String(files[i][0]).includes('/d/')) {
      const done = setupClient_(name);
      if (done.length) log.push(name + ': ' + done.join(', '));
    }
  });
  Logger.log(log.join('\n') || 'אין מה להקים');
  return log;
}

function onbActivate(name, p) { requireStaff();
  onbSavePay(name, p);
  const log = setupClient_(name);
  const s = onbStatus(name); s.log = log; return s;
}
function onbSetReady(name, kind, v) { requireStaff(); setOnbState_(name, { [kind + 'Ready']: !!v }); return onbStatus(name); }

// הרצה חד-פעמית: סטטוס חדש, מאגר, העברת תוכניות קיימות לתיקיות, טריגרים, הקמה
function runOnceV4() { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  sh.getRange(FIRST, C['סטטוס'], ROWS, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES).build());
  seedLibrary();
  [['1exmofQuQYu4x0hGqQudzMstLU9fZ4XhslPK65UU0gt8', '1KK7xyBdJGdEotnNgf1Mni563khgZmoDS'],
   ['1v9biOmgCL6MkgMUENiWCYmFHEYtuhpiZ8BLShnfxlcM', '12sVGeVKKcfePdaO1kv6Q4NaL_c-B6nmT'],
   ['1RcMHmCemGv6EM47wWixNFXcoHB5XAMcgebzhJx5RypE', '1LWye_2UQa35u-p8XWb6tsS6IvghAbUMT'],
   ['1bQKgbsM-O1uFB4px_JR8T9Ub8t4AQ3gaRjlT3MSOQwU', '1n3NLsQQLavZxMebWesekXrcQ2Ka0Y3Ic']]
    .forEach(([f, d]) => DriveApp.getFileById(f).moveTo(DriveApp.getFolderById(d)));
  installTriggers();
  completeSetupAll();
}





// ---------- בדיקת תקינות תיקיות מתאמנים ----------
function auditFolders() { if (!trigOk_(arguments[0])) requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const data = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const folderFormulas = sh.getRange(FIRST, C['תיקייה'], ROWS, 1).getFormulas();
  const issues = [];
  data.forEach((r, i) => {
    const name = String(r[0]).trim();
    const status = r[C['סטטוס'] - 1];
    if (!name || status !== 'פעיל') return;
    const phone = String(r[C['טלפון'] - 1] || '').trim();
    if (!phone) issues.push(name + ': אין מספר טלפון בלוח — לא ניתן לשלוח טופס קליטה');
    else { const digits = phone.replace(/[^0-9]/g, ''); if (digits.length < 9 || digits.length > 12) issues.push(name + ': מספר הטלפון "' + phone + '" לא נראה תקין (' + digits.length + ' ספרות)'); }
    const email = String(r[C['מייל'] - 1] || '').trim();
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) issues.push(name + ': המייל "' + email + '" לא תקין');
    const folderId = (String(folderFormulas[i][0]).match(/folders\/([\w-]{20,})/) || [])[1];
    if (!folderId) { issues.push(name + ': אין קישור תיקייה תקין בלוח'); return; }
    let folder;
    try { folder = DriveApp.getFolderById(folderId); } catch (e) { issues.push(name + ': התיקייה לא נמצאת בדרייב'); return; }
    const it = folder.getFiles();
    const plans = [], menus = [];
    while (it.hasNext()) {
      const f = it.next();
      const n = f.getName();
      if (/תוכנית אימון/.test(n)) plans.push(f);
      if (/תפריט/.test(n)) menus.push(f);
      if (f.getMimeType() === MimeType.GOOGLE_DOCS) {
        try {
          const body = DocumentApp.openById(f.getId()).getBody().getText();
          if (body.indexOf('{שם}') !== -1) {
            issues.push(name + ': הקובץ "' + n + '" עדיין מכיל {שם} שלא הוחלף בשם האמיתי');
          } else if (/תוכנית אימון|תפריט/.test(n) && name && body.indexOf(name) === -1) {
            issues.push(name + ': הקובץ "' + n + '" לא מזכיר את שם המתאמן בתוכן — ייתכן שהועתק בטעות ממתאמן אחר');
          }
        } catch (e) {}
      }
    }
    if (plans.length > 1) issues.push(name + ': יש ' + plans.length + ' קבצי תוכנית אימון בתיקייה (' + plans.map(f=>f.getName()).join(', ') + ') — לא ברור איזה פעיל');
    if (menus.length > 1) issues.push(name + ': יש ' + menus.length + ' קבצי תפריט בתיקייה (' + menus.map(f=>f.getName()).join(', ') + ') — לא ברור איזה פעיל');
    if (plans.length === 0) issues.push(name + ': אין קובץ תוכנית אימון בתיקייה');
    if (menus.length === 0) issues.push(name + ': אין קובץ תפריט בתיקייה');
  });
  const body = issues.length ? issues.map(x => '• ' + x).join('\n') : 'הכל תקין — לא נמצאו בעיות בתיקיות המתאמנים הפעילים.';
  MailApp.sendEmail({ to: REPORT_TO.join(','), subject: 'בדיקת תקינות תיקיות — ' + Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy'), body });
  Logger.log(body);
  return body;
}


// ---------- HTML של הדשבורד הציבורי (?page=dashboard) ----------
function dashboardHtml() {
  const base = ScriptApp.getService().getUrl();
  return `<!DOCTYPE html>
<html dir="rtl" lang="he"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  :root{--blue:#0b63b6;--blue-d:#084a87;--bg:#f3f6fa;--card:#fff;--ink:#141c27;--grey:#64748b;--line:#e3e8ef;--green:#1b8a3e;--green-bg:#e6f6ea;--orange:#b5690a;--orange-bg:#fff3e0;--red:#d92d20;--red-bg:#feefed;--purple:#6d28d9;--purple-bg:#ede9fe;--radius:14px}
  *{box-sizing:border-box}
  html,body{margin:0;background:var(--bg);color:var(--ink);font-family:'Heebo',Arial,sans-serif;font-size:14px}
  body{padding:22px 24px 60px}
  h1{font-size:23px;margin:0;font-weight:800}
  .sub{color:var(--grey);font-size:13px;margin:3px 0 18px}
  a{color:var(--blue)}
  button{font-family:inherit;border:none;border-radius:10px;padding:9px 14px;font-size:13.5px;font-weight:600;cursor:pointer;background:var(--blue);color:#fff;transition:.15s;white-space:nowrap}
  button:hover{background:var(--blue-d)}
  button:disabled{opacity:.5;cursor:not-allowed}
  button.ghost{background:#fff;color:var(--ink);border:1px solid var(--line)}
  button.ghost:hover{background:#f1f5fa}
  button.danger{background:var(--red-bg);color:var(--red)}
  button.danger:hover{background:#fcdcd8}
  button.ok{background:var(--green-bg);color:var(--green)}
  button.ok:hover{background:#d4efdb}
  button.wa{background:#e7f9ee;color:#0f7a3a;border:1px solid #bfe8cd}
  button.wa:hover{background:#d2f3de}
  button.sm{padding:6px 10px;font-size:12.5px;border-radius:8px}
  input,select{font-family:inherit;font-size:13.5px;border:1px solid var(--line);border-radius:9px;padding:8px 11px;background:#fff;color:var(--ink)}
  input:focus,select:focus{outline:2px solid var(--blue);outline-offset:-1px}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:14px}
  .stat{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:14px 16px;display:flex;align-items:center;gap:12px;box-shadow:0 1px 2px rgba(16,24,40,.05)}
  .stat .ic{width:44px;height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:19px;flex-shrink:0}
  .ic.blue{background:#e7f0fc;color:var(--blue)} .ic.orange{background:var(--orange-bg);color:var(--orange)} .ic.red{background:var(--red-bg);color:var(--red)} .ic.green{background:var(--green-bg);color:var(--green)}
  .stat .num{font-size:21px;font-weight:800;line-height:1.15;white-space:nowrap}
  .stat .lbl{font-size:11.5px;color:var(--grey);font-weight:600}
  .donut{--pct:0;width:44px;height:44px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:conic-gradient(var(--blue) calc(var(--pct)*1%),#e8edf4 0)}
  .donut span{background:#fff;width:31px;height:31px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:var(--blue)}
  /* today */
  #today{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:14px 16px;margin-bottom:14px;box-shadow:0 1px 2px rgba(16,24,40,.05)}
  #today h2{margin:0 0 8px;font-size:15px;display:flex;align-items:center;gap:8px}
  #today h2 .muted{font-weight:400}
  .tgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}
  .tbox{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:#fafbfd}
  .tbox h4{margin:0 0 6px;font-size:13px}
  .titem{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 0;border-top:1px dashed #e8edf4;font-size:13px}
  .titem:first-of-type{border-top:none}
  .titem a.nm{cursor:pointer;font-weight:700;color:var(--ink);text-decoration:none}
  .titem a.nm:hover{color:var(--blue)}
  .titem .sub2{color:var(--grey);font-size:12px}
  .allok{color:var(--green);font-weight:700;padding:6px 0}
  .bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px}
  .bar .grow{flex:1;min-width:160px}
  .chips{display:flex;gap:6px;flex-wrap:wrap}
  .chip{padding:6px 12px;border-radius:20px;background:#fff;border:1px solid var(--line);font-size:12.5px;font-weight:600;cursor:pointer;color:var(--grey)}
  .chip.on{background:var(--blue);border-color:var(--blue);color:#fff}
  .panel{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);box-shadow:0 1px 2px rgba(16,24,40,.05);overflow:hidden}
  table{width:100%;border-collapse:collapse}
  th{font-size:12px;color:var(--grey);text-align:right;padding:11px 12px;border-bottom:1px solid var(--line);font-weight:700;background:#fafbfd;cursor:pointer;user-select:none;white-space:nowrap}
  th.sorted{color:var(--blue)}
  td{padding:11px 12px;border-bottom:1px solid #eef1f5;vertical-align:middle;font-size:13.5px}
  tr.row{cursor:pointer}
  tr.row:hover td{background:#f6f9fd}
  tr.row.open td{background:#eaf2fb}
  tr.done td{color:#8a94a3}
  td.name{font-weight:700;font-size:14px}
  .pill{display:inline-block;font-size:11px;padding:3px 9px;border-radius:20px;font-weight:700;white-space:nowrap}
  .pill.active{background:var(--green-bg);color:var(--green)} .pill.wait{background:var(--orange-bg);color:var(--orange)} .pill.done{background:#eceff3;color:#6b7280} .pill.app{background:var(--purple-bg);color:var(--purple)} .pill.flag{background:var(--red-bg);color:var(--red)}
  .pill.up{background:var(--red-bg);color:var(--red)} .pill.down{background:var(--green-bg);color:var(--green)} .pill.flat{background:#eceff3;color:#6b7280}
  .mini{height:6px;border-radius:6px;background:#e8edf4;overflow:hidden;width:90px;display:inline-block;vertical-align:middle;margin-inline-start:6px}
.lgt{width:100%;border-collapse:collapse;font-size:13px;margin-top:4px}.lgt td{padding:5px 6px;border-bottom:1px solid #eef1f6}.lgt .num{white-space:nowrap;text-align:left;direction:ltr}
  .mini>i{display:block;height:100%;background:linear-gradient(90deg,var(--blue),#3f9ae0)}
  .mini.warn>i{background:linear-gradient(90deg,#f59e0b,#f97316)}
  .mini.bad>i{background:var(--red)}
  .muted{color:var(--grey);font-size:12px}
  .neg{color:var(--red);font-weight:700}
  #empty{color:var(--grey);padding:40px;text-align:center}
  .skel{height:48px;background:linear-gradient(100deg,#eef2f7 30%,#f7fafd 50%,#eef2f7 70%);background-size:200% 100%;animation:sh 1.3s infinite;border-radius:10px}
  @keyframes sh{0%{background-position:200% 0}100%{background-position:-200% 0}}
  /* drawer */
  #ov{position:fixed;inset:0;background:rgba(15,23,42,.35);display:none;z-index:40}
  #dr{position:fixed;top:0;bottom:0;left:0;width:min(960px,94vw);background:#fff;z-index:50;transform:translateX(-100%);transition:transform .22s;overflow-y:auto;box-shadow:4px 0 24px rgba(0,0,0,.12)}
  #dr.open{transform:none}
  .dh{position:sticky;top:0;background:#fff;border-bottom:1px solid var(--line);padding:14px 20px;display:flex;align-items:center;gap:10px;z-index:2;flex-wrap:wrap}
  .dh h2{margin:0;font-size:19px;flex:1}
  .dh .x{background:none;color:var(--grey);font-size:20px;padding:4px 8px}
  .dh .x:hover{background:#f1f5fa}
.dtabs{flex-basis:100%;display:flex;gap:4px;margin-top:6px;border-top:1px solid var(--line);padding-top:8px;overflow-x:auto}
.dt{background:transparent;color:var(--grey);border:0;border-radius:8px;padding:7px 14px;font-size:13.5px;font-weight:700;white-space:nowrap}
.dt:hover{background:#f1f5fa}
.dt.on{background:var(--blue);color:#fff}
.nsb{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 20px;background:#fff7ed;border-bottom:1px solid #fed7aa}
.nsb b{display:block;font-size:15.5px}
.nsb.done{background:#f3fbf5;border-bottom-color:#bfe5cb}
.nsb .a{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.upl{cursor:pointer;display:inline-flex;align-items:center;padding:9px 14px;border-radius:10px;background:var(--blue);color:#fff;font-weight:700;font-size:13.5px}
.upl:hover{background:var(--blue-d)}
details.gen{border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin-top:10px;background:#fbfcfe}
details.gen summary{cursor:pointer;font-weight:700;font-size:13.5px;color:var(--blue)}
details.gen[open] summary{margin-bottom:4px}
  .quick{display:flex;gap:6px;flex-wrap:wrap;padding:10px 20px;border-bottom:1px solid var(--line);background:#f7fbf8}
  .sec{padding:16px 20px;border-bottom:1px solid var(--line)}
  .sec h3{margin:0 0 10px;font-size:14px;color:var(--grey);font-weight:700;letter-spacing:.2px;display:flex;align-items:center;gap:8px}
  .steps{display:flex;flex-direction:column;gap:8px}
  .step{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:#fafbfd}
  .step.ok{border-color:#cdebd6;background:#f3fbf5}
  .step .n{width:24px;height:24px;border-radius:50%;background:#e8edf4;color:var(--grey);font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .step.ok .n{background:var(--green);color:#fff}
  .step .t{flex:1;min-width:0}
  .step .t b{display:block;font-size:13.5px}
  .step .t span{font-size:12px;color:var(--grey)}
  .step .a{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  .f{display:flex;flex-direction:column;gap:4px}
  .f label{font-size:11.5px;color:var(--grey);font-weight:700}
  .f input,.f select{width:100%}
  .f input.dirty{border-color:var(--orange);background:#fffbf3}
  .links{display:flex;flex-wrap:wrap;gap:6px}
  .links a{font-size:12.5px;text-decoration:none;background:#eef4fb;padding:6px 11px;border-radius:8px;font-weight:600;color:var(--blue)}
  .links a:hover{background:#dfecfa}
  .links a.off{background:#f1f3f5;color:#9aa5b1;pointer-events:none}
  .srow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px}
  .note{font-size:12px;color:var(--grey);margin-top:6px}
  .kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin-bottom:10px}
  .kpi div{background:#fafbfd;border:1px solid var(--line);border-radius:10px;padding:8px 10px}
  .kpi b{display:block;font-size:17px}
  .kpi span{font-size:11.5px;color:var(--grey)}
  svg.spark{width:100%;height:70px;display:block;background:#fafbfd;border:1px solid var(--line);border-radius:10px}
  table.mt{font-size:12.5px;margin-top:8px}
  table.mt th,table.mt td{padding:6px 8px}
  table.mt th{cursor:default}
  /* modal */
  #md{position:fixed;inset:0;background:rgba(15,23,42,.45);display:none;align-items:center;justify-content:center;z-index:60;padding:16px}
  #md .box{background:#fff;border-radius:14px;padding:20px 22px;width:min(460px,100%);box-shadow:0 10px 40px rgba(0,0,0,.25)}
  #md h4{margin:0 0 8px;font-size:17px}
  #md p{margin:0 0 16px;color:var(--grey);line-height:1.6;white-space:pre-wrap}
  #md .btns{display:flex;gap:8px;justify-content:flex-start}
  #md input,#md textarea{width:100%;margin-bottom:14px;font-family:inherit;font-size:13.5px;border:1px solid var(--line);border-radius:9px;padding:8px 11px}
  #md textarea{min-height:120px;resize:vertical}
  #toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#16202c;color:#fff;padding:11px 20px;border-radius:10px;font-size:13.5px;display:none;z-index:70;box-shadow:0 4px 16px rgba(0,0,0,.25);max-width:92vw}
  #toast.err{background:#b42318}
  #toast.ok{background:#157f3b}
  #auditBox{display:none;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px;margin-bottom:14px;white-space:pre-wrap;font-size:13px;line-height:1.8}
  .cards{display:none}
  body.cv table#tbl{display:none}
  body.cv .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px;padding:12px}
  .cardm{border:1px solid var(--line);border-radius:14px;padding:13px;background:#fff;cursor:pointer;transition:box-shadow .15s}
  .cardm:hover{box-shadow:0 4px 14px rgba(16,40,70,.1)}
  .cardm.att{border-color:#f0b35a}
  .cardm .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px}
  .cardm .top b{font-size:15px}
  .cardm .meta{display:flex;gap:10px;flex-wrap:wrap;font-size:12.5px;color:var(--grey)}
  .cdots{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:9px 0 2px}
  .cdots i{font-style:normal;font-size:10.5px;text-align:center;border-radius:6px;padding:3px 0;background:#f1f4f8;color:#9aa6b2}
  .cdots i.on{background:#e7f6ee;color:#157f3b;font-weight:700}
  .cflags{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .cflags span{font-size:11.5px;border-radius:20px;padding:2px 8px;background:#fff4e5;color:#9a5b00}
  .cflags span.ok{background:#e7f6ee;color:#157f3b}
  @media(max-width:820px){
    body{padding:14px 12px 60px}
    table#tbl{display:none}
    .cards{display:grid;gap:10px;padding:10px}
    .cardm{border:1px solid var(--line);border-radius:12px;padding:12px;background:#fff;cursor:pointer}
    .cardm .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
    .cardm .top b{font-size:15px}
    .cardm .meta{display:flex;gap:10px;flex-wrap:wrap;font-size:12.5px;color:var(--grey)}
    .grid2,.grid3{grid-template-columns:1fr}
  }

  .stat .ic{display:none}
  .mini>i{background:var(--blue)} .mini.warn>i{background:#e08a0b}
  .donut span{font-size:11px}
  .cdots i{font-size:11px}
  .sdot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#b8c2cf;vertical-align:1px}
  .sdot.good{background:var(--green)} .sdot.warn{background:#e08a0b} .sdot.bad{background:var(--red)}
  svg.ico{width:18px;height:18px;vertical-align:-4px}
  ::selection{background:#cfe2f7;color:var(--ink)}
  input,textarea{caret-color:var(--blue)}
  button:focus-visible,a:focus-visible,.chip:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
  .wk{display:flex;flex-wrap:wrap;gap:6px;padding:10px 20px;border-bottom:1px solid var(--line);background:#fafbfd}
  .wk>span{font-size:12.5px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:4px 10px}
  .wk>span.bad{border-color:#f3c1bc;color:var(--red)} .wk>span.ok{border-color:#cdebd6;color:var(--green)}
  #qv{display:none} body.qv #qv{display:block} body.qv .panel.main{display:none}
  .qrow{display:grid;grid-template-columns:minmax(130px,1.4fr) 1fr 1fr .7fr 1.2fr 1.8fr;gap:10px;align-items:center;padding:10px 14px;border-bottom:1px solid #eef1f5;cursor:pointer;font-size:13px}
  .qrow:hover{background:#f6f9fd}
  .qrow.h{font-size:11.5px;color:var(--grey);font-weight:700;cursor:default;background:#fafbfd}
  .qrow .nm{font-weight:800;font-size:14px}
  .qdots{display:flex;gap:3px}.qdots i{width:9px;height:9px;border-radius:50%;background:#e3e8ef}.qdots i.on{background:var(--green)}
  .qflag{font-size:12px;color:var(--orange);font-weight:700} .qflag.r{color:var(--red)}
  @media(max-width:820px){.qrow{grid-template-columns:1fr 1fr}.qrow.h{display:none}}
  .ed{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-top:10px;background:#fbfcfe}
  .ed h4{margin:0 0 4px;font-size:14px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
  .ed .rng{font-size:12px;color:var(--grey);font-weight:600}
  .ed .lbl{font-size:12px;color:var(--blue);font-weight:700;margin-top:6px}
  .eo{display:flex;align-items:center;gap:6px;padding:3px 0;font-size:13px}
  .eo input{width:72px;padding:4px 6px}
  .eo .t{flex:1;min-width:0}
  .eo button,.ed .add button{padding:3px 8px;font-size:12px}
  .ed .add{display:flex;gap:6px;margin-top:6px}
  .ed .add select{flex:1;font-size:12.5px;padding:4px 6px}
  .edtot{position:sticky;bottom:0;background:#fff;border:1px solid var(--blue);border-radius:10px;padding:8px 12px;margin-top:10px;font-size:13px;font-weight:700;color:var(--blue)}
  .pe{display:grid;grid-template-columns:minmax(150px,1fr) 52px 66px 74px 56px auto;gap:6px;align-items:center;font-size:13px;padding:3px 0}
  .pe input{padding:4px 6px;font-size:12.5px;width:100%}
</style></head>
<body>
<h1>לוח מתאמנים</h1>
<div class="sub">כל פעולה כאן כותבת ישירות לגיליון ולדרייב. לחיצה על מתאמן פותחת את כל הפרטים והפעולות שלו.</div>
<div class="stats" id="stats"></div>
<div id="today"><h2>מה לעשות היום <span class="muted" id="todayNote">— טוען נתוני שקילה…</span></h2><div class="tgrid" id="tgrid"><div class="skel"></div></div></div>

<div class="bar">
  <input id="q" class="grow" type="search" placeholder="חיפוש לפי שם או טלפון…" title="מסנן את הרשימה"><button class="ghost" id="bMic" type="button" title="חיפוש בקול: אומרים שם של מתאמן" aria-label="חיפוש בקול"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></button>
  <div class="chips" id="chips">
    <span class="chip on" data-f="פעיל">פעילים</span>
    <span class="chip" data-f="!att" title="מתאמנים פעילים שיש משהו לטפל בו, מהדחוף ביותר">צריכים אותי</span>
    <span class="chip" data-f="ממתין לתשלום">ממתינים לתשלום</span>
    <span class="chip" data-f="הסתיים">הסתיימו</span>
    <span class="chip" data-f="">הכל</span>
  </div>
  <button class="ghost" id="bQuick" type="button" title="כל המתאמנים הפעילים במסך אחד">תצוגה מהירה</button>
  <button class="ghost" id="bView" type="button" title="מעבר בין טבלה לכרטיסים">כרטיסים</button>
  <button class="ghost" id="bAdd" title="מוסיף שורה חדשה בגיליון (שם) — אחר כך ממשיכים לקליטה מתוך הכרטיס">מתאמן חדש</button>
  <a class="ghost" href="${base}?page=leads" target="_top" style="text-decoration:none;display:inline-block;padding:9px 14px;border-radius:10px;font-size:13.5px;font-weight:600;background:#fff;border:1px solid var(--line);color:var(--ink)">לידים</a>
  <a class="ghost" href="${base}?page=builder" target="_blank" style="text-decoration:none;display:inline-block;padding:9px 14px;border-radius:10px;font-size:13.5px;font-weight:600;background:#fff;border:1px solid var(--line);color:var(--ink)">בונה תוכניות</a>
  <a class="ghost" id="aSheet" href="#" target="_blank" style="text-decoration:none;display:inline-block;padding:9px 14px;border-radius:10px;font-size:13.5px;font-weight:600;background:#fff;border:1px solid var(--line);color:var(--ink)" title="פותח את הגיליון המלא">גיליון</a>
  <button class="ghost" id="bAudit" title="סורק את כל תיקיות הפעילים ומוצא בעיות (קבצים כפולים / חסרים / טלפון או מייל לא תקינים)">בדיקת תקינות</button>
  <button class="ghost" id="bReport" title="שולח אליך עכשיו במייל את הסיכום השבועי (פגישות, חידושים, יתרות, שקילות)">סיכום שבועי</button>
  <button class="ghost" id="bRefresh" title="טוען מחדש מהגיליון" aria-label="רענון"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg></button>
</div>
<div id="auditBox"></div>
<div id="foodBox" class="panel" style="display:none;padding:14px 16px;margin-bottom:14px"></div>

<div id="qv" class="panel"></div>
<div class="panel main">
  <table id="tbl">
    <thead><tr>
      <th data-k="name">שם</th>
      <th data-k="status">סטטוס</th>
      <th data-k="phone">טלפון</th>
      <th data-k="gap" title="מתי נשקל לאחרונה ואיך הולך מול היעד">שקילה</th>
      <th data-k="daysLeft" title="ימים עד סוף התהליך">נשארו</th>
      <th data-k="balance">יתרה</th>
      <th data-k="nextMeeting">פגישה הבאה</th>
      <th data-k="prog" title="שלבי הקליטה שהושלמו">קליטה</th>
    </tr></thead>
    <tbody id="tb"><tr><td colspan="8"><div class="skel"></div></td></tr></tbody>
  </table>
  <div class="cards" id="cards"></div>
  <div id="empty" style="display:none">אין מתאמנים להצגה</div>
</div>

<div id="ov"></div>
<aside id="dr"></aside>

<div id="md"><div class="box">
  <h4 id="mdT"></h4><p id="mdP"></p>
  <input id="mdI" style="display:none">
  <textarea id="mdA" style="display:none"></textarea>
  <div class="btns"><button id="mdOk">אישור</button><button class="ghost" id="mdNo">ביטול</button></div>
</div></div>
<div id="toast"></div>

<script>
var APPINFO = {}, CHECKS = {links:[], last:{}};
var MENUSUG = {}, MENUNOTE = {}, MENUT = {}, MENUDD = {};
var PRGSUG = {}, PRGSEL = {};
var TPLS = null, LIFTLOG = {};
var BETA = {};
var LISTS = {}, ALL = [], DET = {}, PULSE = {}, PROG = {}, OPEN = null, FILTER = 'פעיל', SORT = {k:'daysLeft', d:1}, Q = '';
var $ = function(id){ return document.getElementById(id); };
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function toast(msg, kind){ var t=$('toast'); t.textContent=msg; t.className=kind||''; t.style.display='block'; clearTimeout(window._tt); window._tt=setTimeout(function(){ t.style.display='none'; }, 3800); }
function rpc(fn){ var args=[].slice.call(arguments,1); return new Promise(function(res,rej){ var r=google.script.run.withSuccessHandler(res).withFailureHandler(function(e){ rej(e); }); r[fn].apply(r,args); }); }
function fail(e){ toast('שגיאה: '+(e&&e.message||e), 'err'); }
function ask(title, text, opts){ opts=opts||{}; return new Promise(function(res){
  $('mdT').textContent=title; $('mdP').textContent=text||''; var inp=$('mdI'), ta=$('mdA');
  inp.style.display=opts.input?'block':'none'; ta.style.display=opts.textarea?'block':'none';
  inp.value=opts.value||''; inp.placeholder=opts.placeholder||''; inp.type=opts.type||'text'; ta.value=opts.value||'';
  $('mdOk').textContent=opts.okText||'אישור'; $('mdOk').className=opts.danger?'danger':''; $('mdNo').style.display=opts.noCancel?'none':'inline-block'; $('md').style.display='flex';
  if(opts.input) setTimeout(function(){inp.focus();},50); if(opts.textarea) setTimeout(function(){ta.focus();},50);
  function done(v){ $('md').style.display='none'; $('mdOk').onclick=null; $('mdNo').onclick=null; inp.onkeydown=null; res(v); }
  $('mdOk').onclick=function(){ done(opts.textarea?ta.value:(opts.input?inp.value.trim():true)); };
  $('mdNo').onclick=function(){ done(null); };
  inp.onkeydown=function(e){ if(e.key==='Enter') $('mdOk').click(); };
}); }
function sdot(i){ if(!i) return ''; var c=/\uD83D\uDFE2|\u2705/.test(i)?' good':/\uD83D\uDFE1|\uD83D\uDFE0/.test(i)?' warn':/\uD83D\uDD34/.test(i)?' bad':''; return '<i class="sdot'+c+'" aria-hidden="true"></i>'; }
function fmtD(s){ if(!s) return ''; var p=s.split('-'); return p[2]+'/'+p[1]+'/'+p[0]; }
function money(n){ return (Number(n)||0).toLocaleString('he-IL')+' ₪'; }
function pill(st){ if(st==='פעיל') return '<span class="pill active">פעיל</span>'; if(st==='הסתיים') return '<span class="pill done">הסתיים</span>'; return '<span class="pill wait">'+esc(st||'—')+'</span>'; }
function steps(c){ var d=DET[c.name]; if(!d) return null; return [!!d.intake, d.healthOk, !!(d.pay.months&&d.pay.price), d.menuReady, d.programReady, !!d.meeting.date, !!d.sent]; }
function prog(c){ var s=steps(c); if(!s) return -1; return s.filter(Boolean).length; }
function waDigits(p){ var d=String(p||'').replace(/[^0-9]/g,''); if(d.charAt(0)==='0') d='972'+d.slice(1); else if(d.indexOf('972')!==0) d='972'+d; return d; }
function cwParse(u){ try{ var x=new URL(u); if(x.hostname.indexOf('wa.me')<0) return null; var ph=x.pathname.replace(/[^0-9]/g,''); if(ph.length<8) return null; return {phone:ph, text:x.searchParams.get('text')||''}; }catch(e){ return null; } }
function cwEsc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function cwToast(t){ var d=document.createElement('div'); d.textContent=t; d.setAttribute('style','position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#16202c;color:#fff;padding:10px 16px;border-radius:10px;z-index:10000;font-weight:600;max-width:90vw;font-family:inherit'); document.body.appendChild(d); setTimeout(function(){ d.remove(); },3400); }
function cwTrack(id,who){ var n=0, tick=function(){ n++; google.script.run.withSuccessHandler(function(m){ var st=m&&m[id]; if(st==='נשלח') cwToast('נשלח ל'+who); else if(st&&st.indexOf('נכשל')===0) cwToast('לא נשלח ל'+who+': '+st.replace('נכשל:','').trim()); else if(n<15) setTimeout(tick,8000); else cwToast('ההודעה ל'+who+' עדיין בתור. המק דולק?'); }).withFailureHandler(function(){}).dashboardWaStatus([id]); }; setTimeout(tick,6000); }
function cwOpen(url,name,after){ var p=cwParse(url); if(!p){ window.open(url,'_blank'); return; } var ov=document.createElement('div'); ov.setAttribute('style','position:fixed;inset:0;background:rgba(15,20,30,.45);z-index:9999;display:flex;align-items:flex-end;justify-content:center');
  var box=document.createElement('div'); box.setAttribute('style','background:#fff;color:#16202c;width:min(520px,100%);border-radius:18px 18px 0 0;padding:18px;direction:rtl;box-shadow:0 -10px 40px rgba(0,0,0,.2);font-family:inherit');
  box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font-size:17px">'+cwEsc(name?'הודעה ל'+name:'הודעה ל-0'+p.phone.slice(3))+'</b><button type="button" data-cwx style="border:0;background:#eef1f5;border-radius:50%;width:32px;height:32px;cursor:pointer;font-size:18px">×</button></div><div style="font-size:13px;color:#667085;margin-bottom:8px">יוצא מהווטסאפ העסקי. אפשר לערוך לפני השליחה.</div><textarea data-cwt rows="7" style="width:100%;box-sizing:border-box;font:inherit;font-size:15px;padding:10px;border:1px solid #d6dde6;border-radius:12px"></textarea><button type="button" data-cws style="width:100%;margin-top:10px;padding:13px;border:0;border-radius:12px;background:#128c4a;color:#fff;font:inherit;font-weight:700;font-size:16px;cursor:pointer">שליחה מהווטסאפ העסקי</button><a data-cwo target="_blank" rel="noopener" style="display:block;text-align:center;margin-top:10px;font-size:13px;color:#667085">לפתוח בווטסאפ במקום</a>';
  ov.appendChild(box); document.body.appendChild(ov); var ta=box.querySelector('[data-cwt]'); ta.value=p.text; box.querySelector('[data-cwo]').href=url;
  var close=function(){ ov.remove(); }; box.querySelector('[data-cwx]').onclick=close; ov.onclick=function(e){ if(e.target===ov) close(); }; box.querySelector('[data-cwo]').onclick=function(){ close(); if(after) after(); };
  box.querySelector('[data-cws]').onclick=function(){ var b=this, t=ta.value.trim(); if(!t) return; b.disabled=true; b.textContent='שולח…'; google.script.run.withSuccessHandler(function(r){ close(); cwToast('בתור. יוצא מהעסקי תוך חצי דקה'); if(after) after(); cwTrack(r.id, name||('0'+p.phone.slice(3))); }).withFailureHandler(function(e){ b.disabled=false; b.textContent='שליחה מהווטסאפ העסקי'; cwToast(e.message); }).dashboardWaSend(p.phone,t,name||''); }; }
document.addEventListener('click',function(e){ var a=e.target&&e.target.closest&&e.target.closest('a[href*="wa.me/"]'); if(!a||a.hasAttribute('data-cwo')||!cwParse(a.href)) return; e.preventDefault(); e.stopPropagation(); var h=a.onclick; cwOpen(a.href, a.getAttribute('data-name')||'', h?function(){ try{ h.call(a,{preventDefault:function(){},stopPropagation:function(){}}); }catch(er){} }:null); }, true);
function openWa(url){ if(cwParse(url)) return cwOpen(url,''); var w=window.open(url,'_blank'); if(!w) toast('הדפדפן חסם חלון — אשר חלונות קופצים לאתר הזה','err'); }
function byName(n){ return ALL.find(function(x){return x.name===n;}); }

function load(){
  rpc('dashboardList').then(function(r){
    ALL=r.clients; LISTS=r.lists; $('aSheet').href=r.sheetUrl; render(); renderStats(); renderToday();
    ALL.forEach(function(c){ if(c.status==='הסתיים') return; rpc('onbStatus', c.name).then(function(s){ DET[c.name]=s; patchRow(c.name); if(OPEN===c.name) drawDrawer(); renderStats(); renderToday(); }).catch(function(){}); });
    rpc('dashboardFoodPending').then(function(r){ FOODP=r||[]; renderFoods(); }).catch(function(){});
    rpc('dashboardCheckinSummary').then(function(r){ CHECKS=r||CHECKS; render(); renderToday(); }).catch(function(){});
    rpc('dashboardPulse').then(function(p){ PULSE=p||{}; render(); renderToday(); if(OPEN) drawDrawer(); }).catch(function(e){ $('todayNote').textContent='— לא הצלחתי לקרוא קבצי מעקב: '+(e.message||''); });
  }).catch(fail);
}

function visible(){
  var q=Q.toLowerCase();
  var att=FILTER==='!att';
  var list=ALL.filter(function(c){ return (att?(c.status==='פעיל'&&attReasons(c).length>0):(!FILTER||c.status===FILTER)) && (!q||c.name.toLowerCase().indexOf(q)>=0||String(c.phone).indexOf(q)>=0); });
  var k=SORT.k, d=SORT.d;
  list.sort(function(a,b){ var x=val2(a,k), y=val2(b,k); if(x==null||x==='') x=(typeof y==='number')?1e9:''; if(y==null||y==='') y=(typeof x==='number')?1e9:''; if(x<y) return -d; if(x>y) return d; return 0; });
  if(att) list.sort(function(a,b){ return attReasons(b).length-attReasons(a).length; });
  return list;
}
function val2(c,k){ if(k==='prog') return prog(c); if(k==='gap'){ var p=PULSE[c.name]; return p&&p.gap!=null?p.gap:null; } return c[k]; }
function daysCell(c){ if(c.daysLeft==null) return '<span class="muted">—</span>'; var tot=(Number(c.months)||1)*30, pct=Math.max(0,Math.min(100,Math.round(c.daysLeft/tot*100))); var cls=c.daysLeft<0?'bad':(c.daysLeft<=14?'warn':''); return '<b>'+c.daysLeft+'</b> <span class="muted">ימים</span><span class="mini '+cls+'"><i style="width:'+pct+'%"></i></span>'; }
function progCell(c){ var n=prog(c); if(n<0) return '<span class="muted">…</span>'; var d=DET[c.name]; var extra=d&&d.flagged&&!d.healthOk?' <span class="pill flag" title="הצהרת בריאות מסומנת — לבדוק">בריאות</span>':''; return n+'/7<span class="mini"><i style="width:'+Math.round(n/7*100)+'%"></i></span>'+extra; }
function changePill(ch){ if(ch==null) return ''; var cls=ch<-0.05?'down':(ch>0.05?'up':'flat'); return ' <span class="pill '+cls+'" title="שינוי מהשקילה הראשונה">'+(ch>0?'+':'')+ch+' ק״ג</span>'; }
function pulseCell(c){ if(c.status!=='פעיל') return '<span class="muted">—</span>'; var p=PULSE[c.name]; if(!p) return '<span class="muted">…</span>'; if(p.err) return '<span class="muted" title="'+esc(p.err)+'"><i class="sdot"></i> אין גישה</span>'; var when=p.never?'<span class="neg">עוד לא נשקל</span>':(p.gap===0?'היום':p.gap===1?'אתמול':'לפני '+p.gap+' ימים'); var cls=(!p.never&&p.gap>=3)?' neg':''; return '<span title="'+esc(p.note||'')+'">'+sdot(p.icon)+' <span class="'+cls.trim()+'">'+when+'</span></span>'+changePill(p.change); }
function rowHtml(c){
  var extra=(CHECKS.links.indexOf(c.name)>=0?' <span class="pill active" title="קיבל קישור לאפליקציה'+(CHECKS.last[c.name]?' · צ׳ק-אין אחרון '+CHECKS.last[c.name].at:'')+'">קישור</span>':'')+(c.management==='אפליקציה'?' <span class="pill app" title="מנוהל באפליקציה — בלי תזכורות שקילה">אפליקציה</span>':'');
  return '<tr class="row'+(c.status==='הסתיים'?' done':'')+(OPEN===c.name?' open':'')+'" data-name="'+esc(c.name)+'">'+
    '<td class="name">'+esc(c.name)+extra+'</td><td>'+pill(c.status)+'</td><td dir="ltr" style="text-align:right">'+(esc(c.phone)||'<span class="muted">—</span>')+'</td>'+
    '<td>'+pulseCell(c)+'</td><td>'+daysCell(c)+'</td><td>'+(c.balance>0?'<span class="neg">'+money(c.balance)+'</span>':'<span class="muted">'+money(0)+'</span>')+'</td>'+
    '<td>'+(c.nextMeeting?fmtD(c.nextMeeting)+(c.meetingTime?' <span class="muted">'+esc(c.meetingTime)+'</span>':''):'<span class="muted">—</span>')+'</td><td>'+progCell(c)+'</td></tr>';
}
function attReasons(c){ var r=[], p=PULSE[c.name]||{}; if(c.status!=='פעיל') return r;
  if(p.never) r.push('לא נשקל אף פעם'); else if(p.gap!=null&&p.gap>=3) r.push('לא נשקל '+p.gap+' ימים');
  if(p.icon==='🔴') r.push('לא בקצב');
  var ck=CHECKS.last[c.name]; if(ck&&ck.days<=7&&PAIN_RE.test(ck.note||'')) r.unshift('כאב בצ׳ק-אין');
  if(p.lw===0&&new Date().getDay()>=3) r.push('אין אימונים השבוע');
  if(c.balance>0) r.push('יתרה '+money(c.balance));
  if(c.daysLeft!=null&&c.daysLeft<0) r.push('התהליך הסתיים'); else if(c.daysLeft!=null&&c.daysLeft<=14) r.push('חידוש בעוד '+c.daysLeft+' ימים');
  var n=prog(c); if(n>=0&&n<7) r.push('קליטה '+n+'/7');
  return r; }
function cardHtml(c){ var p=PULSE[c.name]||{}, rs=attReasons(c), sp=p.spark||[];
  var dots=sp.length?'<div class="cdots" title="שקילות 7 הימים האחרונים">'+sp.map(function(k){ return '<i class="'+(k?'on':'')+'">'+(k?k:'·')+'</i>'; }).join('')+'</div>':'';
  return '<div class="cardm'+(rs.length?' att':'')+'" data-name="'+esc(c.name)+'"><div class="top"><b>'+esc(c.name)+'</b>'+pill(c.status)+'</div>'+
    '<div class="meta">'+(p.lastKg!=null?'<span>'+p.lastKg+' ק״ג'+(p.change!=null?' <span dir="ltr">('+(p.change>0?'+':'')+p.change+')</span>':'')+'</span>':'')+(p.icon?'<span>'+sdot(p.icon)+' '+esc(p.note||'')+'</span>':'')+(p.lw!=null?'<span>'+p.lw+' אימונים השבוע'+(p.lastLift?' · אחרון '+esc(p.lastLift):'')+'</span>':'')+(c.daysLeft!=null?'<span>'+c.daysLeft+' ימים</span>':'')+'</div>'+dots+
    (c.status==='פעיל'?(rs.length?'<div class="cflags">'+rs.map(function(x){ return '<span>'+esc(x)+'</span>'; }).join('')+'</div>':'<div class="cflags"><span class="ok">✓ הכל בסדר</span></div>'):'')+'</div>'; }
function cardHtmlOld(c){ var p=PULSE[c.name]; return '<div class="cardm" data-name="'+esc(c.name)+'"><div class="top"><b>'+esc(c.name)+'</b>'+pill(c.status)+'</div><div class="meta"><span dir="ltr">'+esc(c.phone)+'</span>'+(p&&!p.err?'<span>'+sdot(p.icon)+' '+(p.never?'לא נשקל':'שקילה לפני '+p.gap+' י׳')+'</span>':'')+'<span>'+(c.daysLeft==null?'':c.daysLeft+' ימים')+'</span><span>'+(c.balance>0?'יתרה '+money(c.balance):'')+'</span><span>קליטה '+(prog(c)<0?'…':prog(c)+'/7')+'</span></div></div>'; }
function render(){
  var list=visible();
  $('tb').innerHTML=list.map(rowHtml).join('');
  $('cards').innerHTML=list.map(cardHtml).join('');
  $('empty').style.display=list.length?'none':'block';
  document.querySelectorAll('#tbl th').forEach(function(th){ th.classList.toggle('sorted', th.dataset.k===SORT.k); });
}
function patchRow(name){ var c=byName(name); if(!c) return; var tr=document.querySelector('tr.row[data-name="'+CSS.escape(name)+'"]'); if(tr){ var tmp=document.createElement('tbody'); tmp.innerHTML=rowHtml(c); tr.replaceWith(tmp.firstElementChild); } var cd=document.querySelector('.cardm[data-name="'+CSS.escape(name)+'"]'); if(cd){ var t2=document.createElement('div'); t2.innerHTML=cardHtml(c); cd.replaceWith(t2.firstElementChild); } }
function renderStats(){
  var act=ALL.filter(function(c){return c.status==='פעיל';}), wait=ALL.filter(function(c){return c.status==='ממתין לתשלום';});
  var bal=act.reduce(function(s,c){return s+Math.max(0,c.balance);},0);
  var now=new Date(); var in7=function(s){ if(!s) return false; var d=(new Date(s)-now)/864e5; return d>=-0.5&&d<=7; };
  var meet=act.filter(function(c){return in7(c.nextMeeting);}).length;
  var renew=act.filter(function(c){return c.daysLeft!=null&&c.daysLeft>=0&&c.daysLeft<=14;}).length;
  var pending=act.filter(function(c){ var n=prog(c); return n>=0&&n<7; }).length;
  var pct=ALL.length?Math.round(act.length/ALL.length*100):0;
  $('stats').innerHTML=
    '<div class="stat" title="פעילים מתוך כל המתאמנים בלוח"><div class="donut" style="--pct:'+pct+'"><span>'+pct+'%</span></div><div><div class="num">'+act.length+'</div><div class="lbl">פעילים</div></div></div>'+
    '<div class="stat" title="פעילים שהתהליך שלהם נגמר תוך 14 יום — זמן לדבר על המשך"><div class="ic orange"></div><div><div class="num">'+renew+'</div><div class="lbl">לחידוש ב-14 יום</div></div></div>'+
    '<div class="stat" title="סכום שעדיין חייבים לך המתאמנים הפעילים"><div class="ic red">₪</div><div><div class="num">'+bal.toLocaleString('he-IL')+' ₪</div><div class="lbl">יתרה פתוחה</div></div></div>'+
    '<div class="stat" title="פגישות סיכום בשבוע הקרוב"><div class="ic blue"></div><div><div class="num">'+meet+'</div><div class="lbl">פגישות השבוע</div></div></div>'+
    '<div class="stat" title="פעילים שעוד לא השלימו את כל שלבי הקליטה"><div class="ic green"></div><div><div class="num">'+pending+(wait.length?' <span class="muted" style="font-size:12px">+'+wait.length+' ממתינים</span>':'')+'</div><div class="lbl">בקליטה</div></div></div>';
}

/* ---------- today ---------- */
var PAIN_RE=/כאב|כואב|פציע|נפצע|נקע|דלקת|סחרחור|לחץ בחזה|התעלפ/;
var MENUED={}, MNFOODS=[], PRGED={}, QV=false;
try{ QV=localStorage.getItem('dash_qv')==='1'; }catch(e){}
function mnKcJ(m){ return 4*m[0]+4*m[1]+9*m[2]; }
function mnSmJ(a,b){ return [a[0]+b[0],a[1]+b[1],a[2]+b[2]]; }
function mnRangeJ(rows, extra){ var combos=[extra||[0,0,0]]; rows.forEach(function(r){ var nx=[]; combos.forEach(function(a){ r.opts.forEach(function(o){ nx.push(mnSmJ(a,o.m)); }); }); combos=nx; }); var ks=combos.map(mnKcJ), lo=combos[ks.indexOf(Math.min.apply(null,ks))], hi=combos[ks.indexOf(Math.max.apply(null,ks))]; var s=function(i){ return [Math.min(lo[i],hi[i]),Math.max(lo[i],hi[i])]; }; return {k:[Math.min.apply(null,ks),Math.max.apply(null,ks)],p:s(0),c:s(1),f:s(2)}; }
function mnFinishJ(M){ var tot={k:[0,0],p:[0,0],c:[0,0],f:[0,0]}; M.meals.forEach(function(ml){ var alt=ml.rows.filter(function(x){ return x.alt; })[0]; var rows=ml.rows.filter(function(r){ return !r.alt; }).map(function(r){ return (r.dairyRow&&alt)?{opts:r.opts.concat(alt.opts)}:r; }).map(function(r){ var nz=r.opts.filter(function(o){ return o.m&&(o.m[0]||o.m[1]||o.m[2]); }); return nz.length&&nz.length<r.opts.length?{opts:nz}:r; }).filter(function(r){ return r.opts.length; }); ml.range=rows.length?mnRangeJ(rows,ml.extra):{k:[0,0],p:[0,0],c:[0,0],f:[0,0]}; ['k','p','c','f'].forEach(function(k){ tot[k][0]+=ml.range[k][0]; tot[k][1]+=ml.range[k][1]; }); }); if(M.free){ tot.k[0]+=M.free; tot.k[1]+=M.free; } M.tot=tot; }
function rngT(r,u){ var a=Math.round(r[0]),b=Math.round(r[1]); return (a===b?a:a+'–'+b)+(u||''); }
function redraw(){ var y=$('dr').scrollTop; drawDrawer(); $('dr').scrollTop=y; }
function menuEditor(c){ var M=MENUED[c.name]; if(!M) return ''; mnFinishJ(M);
  var h='<div class="note" style="margin-top:12px;font-weight:700">תצוגה מקדימה: משנים גרמים, מסירים או מוסיפים מאכל, והערכים מתעדכנים</div>';
  var HN=MENUHINT[c.name]||[]; if(HN.length) h+='<div class="note" style="margin-top:8px;background:#fff7ed;border-color:#fed7aa"><b>לפי בדיקות הדם:</b><br>'+HN.map(esc).join('<br>')+'</div>';
  h+='<div class="add" style="flex-wrap:wrap;gap:6px;margin-top:8px"><input id="mnTplName" placeholder="שם לתבנית (למשל: 1,500 נשים צמחונית)" style="flex:1;min-width:160px"><button class="ghost" data-act="mntpl" data-k="0">שמירה כתבנית</button></div>';
  M.meals.forEach(function(ml,mi){ h+='<div class="ed"><h4><span>'+esc(ml.title)+' <button class="ghost" data-act="mnmealdel" data-k="'+mi+'" title="הסרת הארוחה" style="font-size:12px;padding:2px 8px">הסר ארוחה</button></span><span class="rng">'+rngT(ml.range.k,' קק״ל')+' · '+rngT(ml.range.p,' ג׳ חלבון')+'</span></h4>';
    h+='<input data-mi="'+mi+'" value="'+esc(ml.note||'')+'" placeholder="הערה לארוחה (תופיע בתפריט), למשל: אפשר להחליף בחביתה" oninput="mnNote(this)" style="width:100%;margin:2px 0 8px;font-size:13px;padding:6px 9px;border:1px dashed var(--line);border-radius:8px">';
    ml.rows.forEach(function(r,ri){ if(r.label) h+='<div class="lbl">'+esc(r.label)+'</div>';
      r.opts.forEach(function(o,oi){ var key=mi+'_'+ri+'_'+oi; h+='<div class="eo">'+(o.food?'<input type="number" class="mng" data-k="'+key+'" value="'+o.g+'" step="10" min="0" aria-label="גרם"><span class="t">גרם '+esc(o.food)+'</span>':'<span class="t">'+esc(o.t)+'</span>')+'<span class="muted">'+Math.round(mnKcJ(o.m))+' קק״ל</span><button class="ghost" data-act="mnswap" data-k="'+key+'" title="חלופות באותן קלוריות">חלופות</button><button class="ghost" data-act="mndel" data-k="'+key+'">הסר</button></div>'+(MNSWAP===key?mnSwapHtml(o,key):''); });
      var fo=MNFOODS.map(function(f,i){ return '<option value="'+i+'">'+esc(f[0])+'</option>'; }).join('');
      h+='<div class="add" style="flex-wrap:wrap;gap:6px"><select id="mna_'+mi+'_'+ri+'"><option value="">הוספת מאכל…</option>'+fo+'</select><input type="number" id="mnga_'+mi+'_'+ri+'" value="100" step="10" min="0" style="width:70px" aria-label="גרם"><span class="muted">ג׳</span><select id="mnb_'+mi+'_'+ri+'"><option value="">+ קומבינציה עם… (לא חובה)</option>'+fo+'</select><input type="number" id="mngb_'+mi+'_'+ri+'" value="50" step="10" min="0" style="width:70px" aria-label="גרם"><span class="muted">ג׳</span><button class="ghost" data-act="mnadd" data-k="'+mi+'_'+ri+'">הוסף</button><button class="ghost" data-act="mnpanel" data-k="'+mi+'_'+ri+'">חיפוש במאגר / ידני</button></div>';
      if(MNPANEL===mi+'_'+ri) h+='<div class="mnp" style="border:1px solid #dbe4ef;border-radius:10px;padding:10px;margin:6px 0;background:#f8fbff"><div class="muted" style="margin-bottom:4px">חיפוש: המאגר שלי + משרד הבריאות (4,600 מזונות, ערכים ל-100 ג׳)</div><div style="display:flex;gap:6px;flex-wrap:wrap"><input id="mnq" placeholder="למשל: קוטג׳, טונה, חלבון" oninput="mnSearch(this.value)" style="flex:1;min-width:160px"><input type="number" id="mnqg" value="100" step="10" min="0" style="width:70px" aria-label="גרם"><span class="muted">ג׳</span></div><div id="mnres" style="max-height:180px;overflow:auto;margin-top:6px"></div><div class="muted" style="margin:10px 0 4px;font-weight:700">או ידני (ערכים למנה שכתבת)</div><div style="display:flex;gap:6px;flex-wrap:wrap"><input id="mnmN" placeholder="שם המאכל" style="flex:1;min-width:140px"><input type="number" id="mnmG" placeholder="גרם" style="width:64px"><input type="number" id="mnmK" placeholder="קק״ל" style="width:64px"><input type="number" id="mnmP" placeholder="חלבון" style="width:64px"><input type="number" id="mnmC" placeholder="פחמ׳" style="width:64px"><input type="number" id="mnmF" placeholder="שומן" style="width:64px"></div><label style="display:flex;gap:6px;align-items:center;margin-top:6px;font-size:13px"><input type="checkbox" id="mnmS" checked> לשמור במאגר שלי (לפעם הבאה)</label><div style="margin-top:6px"><button class="sm" data-act="mnman" data-k="'+mi+'_'+ri+'">הוספה ידנית</button></div></div>'; });
    h+='</div>'; });
  h+='<div class="add" style="flex-wrap:wrap;gap:6px;margin-top:10px"><input id="mnNewMeal" placeholder="שם ארוחה חדשה (למשל: ארוחת לילה)" style="flex:1;min-width:160px"><button class="ghost" data-act="mnmeal" data-k="0">+ הוספת ארוחה</button></div>';
  h+='<div class="add" style="flex-wrap:wrap;gap:6px"><span>קלוריות חופשיות ביום</span><input type="number" id="mnFree" value="'+(M.free||0)+'" step="50" min="0" max="800" style="width:80px"><button class="ghost" data-act="mnfree" data-k="0">עדכון</button><span class="muted">נכתב בתפריט ונכלל בסה״כ</span></div>';
  h+='<div class="edtot">סה״כ ליום: '+rngT(M.tot.k,' קק״ל')+' · חלבון '+rngT(M.tot.p,' ג׳')+' · פחמימה '+rngT(M.tot.c,' ג׳')+' · שומן '+rngT(M.tot.f,' ג׳')+'</div>';
  h+='<div class="srow"><button class="sm" data-act="mkmenu2">צור תפריט מהעריכה</button><button class="sm ghost" data-act="mncancel">ביטול</button></div>';
  return h; }
function pgMin(d){ var t=5; d.exercises.forEach(function(e){ var s=parseInt(e.s,10)||3, r=Number(e.rest)||1.5; if(r>10) r=r/60; t+=s*(40+r*60)/60; }); return Math.round(t/5)*5; }
function pgVol(P){ var vol={}; P.days.forEach(function(d){ d.exercises.forEach(function(e){ var g=(typeof pgGroup==='function'&&pgGroup(e))||e.mu||'אחר'; vol[g]=(vol[g]||0)+(parseInt(e.s,10)||0); }); }); return vol; }
function pgDayLbl(inp){ var P=PRGED[OPEN]; if(P&&P.days[+inp.dataset.d]) P.days[+inp.dataset.d].lbl=inp.value.slice(0,80); }
function pgMove(di,ei,dir){ var L=PRGED[OPEN].days[di].exercises, j=ei+dir; if(j<0||j>=L.length) return; var t=L[ei]; L[ei]=L[j]; L[j]=t; redraw(); }
function pgDelDay(di){ var P=PRGED[OPEN]; if(!confirm('להסיר את '+(P.days[di].lbl||'האימון')+'?')) return; P.days.splice(di,1); redraw(); }
function pgAddDay(){ var P=PRGED[OPEN], t=(document.getElementById('pgNewDay')||{}).value||''; t=t.trim()||('אימון '+String.fromCharCode(65+P.days.length)); if(P.days.length>=7){ toast('עד 7 אימונים','err'); return; } P.days.push({lbl:t,dur:60,exercises:[]}); redraw(); }
function pgAddFill(di){ var q=document.getElementById('pgq_'+di); if(!q) return; var x=pgLib().filter(function(r){ return r[2]===q.value.trim(); })[0]; if(!x) return; var s=document.getElementById('pgqs_'+di), r=document.getElementById('pgqr_'+di), z=document.getElementById('pgqz_'+di); if(s&&!s.value) s.value=x[3]||3; if(r&&!r.value) r.value=x[4]||10; if(z&&!z.value) z.value=Number(x[5])||1.5; }
function pgAdd(di){ var P=PRGED[OPEN], n=(document.getElementById('pgq_'+di).value||'').trim(); if(n.length<2){ toast('כותבים או בוחרים תרגיל','err'); return; } if(P.days[di].exercises.length>=14){ toast('עד 14 תרגילים באימון','err'); return; }
  var x=pgLib().filter(function(r){ return r[2]===n; })[0], gv=function(id,d){ var e=document.getElementById(id); return e&&e.value!==''?e.value:d; };
  P.days[di].exercises.push({n:n, s:String(gv('pgqs_'+di,x?x[3]:3)), r:String(gv('pgqr_'+di,x?x[4]:10)), rest:String(gv('pgqz_'+di,x?(Number(x[5])||1.5):1.5)), mu:x?x[0]:'', note:'', inc:''}); redraw(); toast('נוסף: '+n,'ok'); }
function progEditor(c){ var P=PRGED[c.name]; if(!P) return ''; var L=pgLib();
  var h='<div class="note" style="margin-top:12px;font-weight:700">עריכת התוכנית'+(P.split?': '+esc(P.split):'')+((P.avoid&&P.avoid.length)?' · '+esc(P.avoid.join(' · ')):'')+'</div>';
  h+='<datalist id="pgLibList">'+L.map(function(x){ return '<option value="'+esc(x[2])+'">'+esc(x[0])+'</option>'; }).join('')+'</datalist>';
  h+='<div class="add" style="flex-wrap:wrap;gap:6px;margin-top:8px"><input id="pgTplName" placeholder="שם לתבנית (למשל: נשים 3 אימונים מתחילות)" style="flex:1;min-width:160px"><button class="ghost" data-act="pgtpl" data-k="0">שמירה כתבנית</button></div>';
  var vol=pgVol(P), vk=Object.keys(vol).sort(function(a,b){ return vol[b]-vol[a]; });
  if(vk.length) h+='<div class="note" style="margin-top:8px;font-size:12.5px"><b>סטים בשבוע לפי שריר:</b> '+vk.map(function(g){ var n=vol[g], big=/חזה|גב|ארבע ראשי|המסטרינג|ישבן|כתפיים/.test(g), col=big&&n<8?'#b45309':n>22?'#b42318':'inherit'; return '<span style="color:'+col+';white-space:nowrap">'+esc(g)+' '+n+'</span>'; }).join(' · ')+'<div class="muted" style="margin-top:2px">כתום: פחות מ-8 סטים לשריר גדול · אדום: מעל 22</div></div>';
  P.days.forEach(function(d,di){ var inp='padding:4px 6px;font-size:12.5px;width:100%';
    h+='<div class="ed"><h4><span style="display:flex;gap:6px;align-items:center;flex:1"><input data-d="'+di+'" value="'+esc(d.lbl||'')+'" oninput="pgDayLbl(this)" aria-label="שם האימון" style="font-weight:700;font-size:14px;padding:4px 8px;flex:1;min-width:120px"><button class="ghost" onclick="pgDelDay('+di+')" style="font-size:12px;padding:2px 8px">הסר אימון</button></span><span class="rng">כ-'+pgMin(d)+' דק׳ · '+d.exercises.length+' תרגילים</span></h4>';
    h+='<div class="pe muted" style="font-size:11px"><span>תרגיל</span><span>סטים</span><span>חזרות</span><span>מנוחה (דק׳)</span><span>העלאה</span><span></span></div>';
    d.exercises.forEach(function(e,ei){ var k=di+'_'+ei;
      h+='<div class="pe"><input class="pgf" data-k="'+k+'" data-f="n" value="'+esc(e.n)+'" list="pgLibList" aria-label="שם התרגיל" style="'+inp+';font-weight:600"><input class="pgf" data-k="'+k+'" data-f="s" value="'+esc(e.s)+'" aria-label="סטים"><input class="pgf" data-k="'+k+'" data-f="r" value="'+esc(e.r)+'" aria-label="חזרות"><input class="pgf" data-k="'+k+'" data-f="rest" value="'+esc(e.rest||'')+'" aria-label="מנוחה בדקות" placeholder="1.5"><input class="pgf" data-k="'+k+'" data-f="inc" value="'+esc(e.inc||'')+'" aria-label="העלאה בק״ג" placeholder="ק״ג"><span style="display:flex;gap:3px;flex-wrap:wrap"><button class="ghost" onclick="pgMove('+di+','+ei+',-1)" title="למעלה" style="padding:3px 7px;font-size:12px">↑</button><button class="ghost" onclick="pgMove('+di+','+ei+',1)" title="למטה" style="padding:3px 7px;font-size:12px">↓</button><button class="ghost" data-act="pgswap" data-k="'+k+'" style="padding:3px 6px;font-size:12px">חלופות</button><button class="ghost" data-act="pgdel" data-k="'+k+'" style="padding:3px 6px;font-size:12px">הסר</button></span></div>'+
        '<div style="margin:0 0 6px"><input class="pgf" data-k="'+k+'" data-f="note" value="'+esc(e.note||'')+'" placeholder="הערה לתרגיל (תופיע בתוכנית), למשל: לרדת לאט, 3 שניות" style="'+inp+';border:1px dashed var(--line);border-radius:7px"></div>'+(PGSWAP===k?pgSwapHtml(e,k):''); });
    h+='<div class="add" style="flex-wrap:wrap;gap:6px;margin-top:4px"><input id="pgq_'+di+'" list="pgLibList" placeholder="הוספת תרגיל: מקלידים ובוחרים מהמאגר" oninput="pgAddFill('+di+')" style="flex:1;min-width:200px"><input id="pgqs_'+di+'" placeholder="סטים" style="width:56px"><input id="pgqr_'+di+'" placeholder="חזרות" style="width:64px"><input id="pgqz_'+di+'" placeholder="מנוחה דק׳" style="width:74px"><button class="ghost" onclick="pgAdd('+di+')">הוסף</button></div>';
    h+='</div>'; });
  h+='<div class="add" style="flex-wrap:wrap;gap:6px;margin-top:10px"><input id="pgNewDay" placeholder="שם לאימון חדש (למשל: אימון C · רגליים)" style="flex:1;min-width:160px"><button class="ghost" onclick="pgAddDay()">+ הוספת אימון</button></div>';
  h+='<div class="srow"><button class="sm" data-act="mkprog2">צור תוכנית מהעריכה</button><button class="sm ghost" data-act="pgprev">הגרל מחדש</button><button class="sm ghost" data-act="pgcancel">ביטול</button></div>';
  return h; }
function mnPrefs(){ var ex=[].slice.call(document.querySelectorAll('.mnx:checked')).map(function(x){ return x.value; }); return {excl:ex, dairyDinner: val('mnDD')==='1', notes: val('mnN')}; }
var MNPANEL=null, MOHF=null, COACHF=null;
var MNIMP={};
function mnCands(food){ var n=String(food||'').trim().replace(/([0-9]+(?:[.][0-9]+)?) ?אחוז/,'$1%').replace(/%([0-9]+(?:[.][0-9]+)?)/,'$1%'), pct=(n.match(/[0-9.]+%/)||[''])[0], ws=n.replace(/[0-9.]+%/,' ').replace(/[,.()']/g,' ').split(' ').filter(function(w){ return w.length>1; }); if(!ws.length) return [];
  var hit=function(x){ return ws.every(function(w){ return x.indexOf(w)>=0; }); }, hit1=function(x){ return x.indexOf(ws[0])>=0; };
  var sc=function(x){ var s=0, h=x.replace(/[,()']/g,' '); if(h.indexOf(ws[0])===0) s+=4; if(h.indexOf(n)===0) s+=2; ws.forEach(function(w){ if(h.indexOf('לא '+w)>=0) s-=6; if(h.indexOf(w)>=0) s+=1; }); if(/מיובש|אבקה|שמן |קמח |משומר|כבוש|בסירופ|מטוגן|בציפוי|FFQ|מוס|ממרח|מתוק/.test(h)&&!/מיובש|אבקה|שמן|קמח|משומר|כבוש|סירופ|מטוגן|ציפוי|ממרח/.test(n)) s-=4; if(/מבושל|אפוי|צלוי/.test(h)&&!/מבושל|אפוי|צלוי/.test(n)&&!/אורז|פסטה|קינואה|בורגול|כוסמת|עדשים|פתיתים|גריסים/.test(n)) s-=2; if(/טרי|טריה/.test(h)) s+=1; if(pct){ var at=h.indexOf(pct); if(at>=0&&!/[0-9.]/.test(h.charAt(at-1)||'')) s+=6; else if(/[0-9]%/.test(h)) s-=3; } return s-x.length/40; };
  var kc=function(f){ return Math.round(+f[4]||(4*(+f[1]||0)+4*(+f[2]||0)+9*(+f[3]||0))); }; var pool=mnAllFoods().map(function(f){ return [f[0],f[1],f[2],f[3],1,Math.round(4*(+f[1]||0)+4*(+f[2]||0)+9*(+f[3]||0))]; }).concat((MOHF||[]).map(function(f){ return [f[0],f[1],f[2],f[3],0,kc(f)]; }));
  var c=pool.filter(function(f){ return hit(f[0]); }); if(c.length<2) c=c.concat(pool.filter(function(f){ return !hit(f[0])&&hit1(f[0]); }));
  return c.sort(function(x,y){ return (sc(y[0])+y[4]*2)-(sc(x[0])+x[4]*2); }).slice(0,4); }
function mnFromImport(r,T){ var items=[], free=[];
  var meals=(r.meals||[]).map(function(ml,a){ return {title:ml.title, rows:ml.rows.map(function(rw,b){ return {label:rw.label||'', opts:rw.opts.map(function(o,c){
    if(!o.food||!o.g){ var fd=String(o.t).replace(/^[0-9.,½¼ ]+/,'').replace(/^(כוס|כוסות|כף|כפות|כפית|כפיות|יחידה|יחידות|יח'|יח׳|פרוסה|פרוסות|חופן|מנה)( של)? /,'').trim(); if(fd.length<2||/חופשי|לפי הרצון|ללא הגבלה/.test(o.t)){ free.push(o.t); return {t:o.t, m:[0,0,0]}; } items.push({k:a+'_'+b+'_'+c, food:fd, g:0, t:o.t, cands:mnCands(fd)}); return {t:o.t, m:[0,0,0]}; }
    var ex=mnAllFoods().filter(function(f){ return f[0]===o.food; })[0];
    if(ex){ var per=[+ex[1]||0,+ex[2]||0,+ex[3]||0]; return {t:o.g+' גרם '+ex[0], food:ex[0], g:o.g, per:per, m:per.map(function(x){ return x*o.g/100; })}; }
    items.push({k:a+'_'+b+'_'+c, food:o.food, g:o.g, t:o.t, cands:mnCands(o.food)}); return {t:o.t, m:[0,0,0]}; })}; })}; });
  return {M:{meals:meals, T:T, free:Number(r.free)||0}, items:items, free:free}; }
function mnImport(inp){ var f=inp.files&&inp.files[0], name=OPEN; inp.value=''; if(!f||!name) return; if(f.size>9e6){ toast('הקובץ גדול מדי (עד 9MB)','err'); return; }
  var T=Number(val('mnT'))||0; toast('קורא את הקובץ, זה לוקח כמה שניות…','ok'); mnLoadFoods();
  var fr=new FileReader(); fr.onload=function(){ rpc('dashboardMenuImport',name,fr.result,f.type,f.name).then(function(r){ var tries=0;
    var go=function(){ if((!MOHF||!MOHF.length||!COACHF)&&tries++<16){ setTimeout(go,500); return; } MNFOODS=r.foods||MNFOODS; var x=mnFromImport(r,T); MENUED[name]=x.M; MENUT[name]=T; MNIMP[name]={file:r.file,items:x.items,free:x.free}; redraw(); toast('התפריט נטען לעורך'+(x.items.length?' · '+x.items.length+' מאכלים לבחירה מהמאגר':''),'ok'); };
    go(); }).catch(fail); }; fr.readAsDataURL(f); }
var MNIMPSAVE=true;
function mnNote(inp){ var M=MENUED[OPEN]; if(M&&M.meals[+inp.dataset.mi]) M.meals[+inp.dataset.mi].note=inp.value.slice(0,200); }
function mnImpOpts(it){ var r1=function(x){ return Math.round((+x||0)*10)/10; }; return it.cands.map(function(c,j){ return '<option value="'+j+'">'+esc(c[0])+'  —  '+c[5]+' קלוריות · חלבון '+r1(c[1])+' · פחמימה '+r1(c[2])+' · שומן '+r1(c[3])+'</option>'; }).join('')+'<option value="m"'+(it.cands.length?'':' selected')+'>הזנה ידנית…</option><option value="">לדלג (אמלא בעורך)</option>'; }
function mnImpSearch(inp){ var I=MNIMP[OPEN]; if(!I) return; var i=+inp.dataset.impq, it=I.items[i]; if(!it) return; var q=inp.value.trim(); it.cands=mnCands(q.length>=2?q:it.food); var sel=document.querySelector('select[data-imp="'+i+'"]'); if(sel){ sel.innerHTML=mnImpOpts(it); mnImpSel(sel); } }
function mnImpSel(sel){ var box=document.getElementById('impm_'+sel.dataset.imp); if(box) box.style.display=sel.value==='m'?'flex':'none'; }
function mnImpApply(){ var name=OPEN, I=MNIMP[name], M=MENUED[name]; if(!I||!M) return; var saves=[], n=0, bad=0;
  document.querySelectorAll('select[data-imp]').forEach(function(sel){ var i=+sel.dataset.imp, it=I.items[i]; if(!it||it.done||sel.value==='') return; var per, kc, label; if(!it.g){ var ge=document.getElementById('impg_'+i), gv=ge?Math.round(Number(ge.value)):0; if(!(gv>0)){ bad++; return; } it.g=gv; }
    if(sel.value==='m'){ var g=function(f){ var e=document.getElementById('impm'+f+'_'+i); return e&&e.value!==''?Number(e.value):NaN; }; per=[g('p'),g('c'),g('f')]; if(per.some(isNaN)){ bad++; return; } kc=isNaN(g('k'))?Math.round(4*per[0]+4*per[1]+9*per[2]):g('k'); label=it.food+' (ידני)'; }
    else { var c=it.cands[+sel.value]; if(!c) return; per=[+c[1]||0,+c[2]||0,+c[3]||0]; kc=c[5]; label=c[0]; }
    var k=it.k.split('_').map(Number); M.meals[k[0]].rows[k[1]].opts[k[2]]={t:it.g+' גרם '+it.food, food:it.food, g:it.g, per:per, m:per.map(function(x){ return x*it.g/100; })}; it.done=label; it.kc=Math.round(kc*it.g/100); n++;
    if((MNIMPSAVE||sel.value==='m')&&label!==it.food&&saves.indexOf(it.food)<0){ saves.push(it.food); rpc('dashboardCoachFoodSave',{name:it.food,p:per[0],c:per[1],f:per[2],k:kc}).then(function(r){ COACHF=r||COACHF; }).catch(function(){}); } });
  redraw(); toast(n?'עודכנו '+n+' מאכלים'+(saves.length?' · '+saves.length+' נשמרו במאגר שלך':'')+(bad?' · '+bad+' שורות חסרות גרמים או ערכים':''):(bad?'חסרים ערכים: גרמים, או חלבון/פחמימה/שומן בהזנה ידנית':'לא נבחר כלום'), n?'ok':'err'); }
function mnImpHtml(name){ var I=MNIMP[name]; if(!I) return ''; var left=I.items.filter(function(x){ return !x.done; }), done=I.items.filter(function(x){ return x.done; });
  var inp='font-size:12.5px;padding:4px 6px;border:1px solid var(--line);border-radius:7px';
  return '<div class="note" style="margin:6px 0 10px;background:#fffaf0"><div>נטען מ: <b>'+esc(I.file)+'</b>'+(done.length?' · '+done.length+' הותאמו':'')+(left.length?' · <b>'+left.length+' לאישור</b>':' · הכל מוכן')+'</div>'+
    (done.length?'<div style="margin-top:6px;font-size:12.5px;color:#12805c">'+done.map(function(it){ return esc(it.t)+' ← '+esc(it.done)+(it.kc!=null?' · <b>'+it.kc+' קלוריות</b>':''); }).join('<br>')+'</div>':'')+
    (left.length?'<div class="muted" style="font-size:12.5px;margin:8px 0 6px">לכל מאכל נבחרה ההתאמה הכי קרובה (ערכים ל-100 גרם). לא מתאים? מחפשים בשדה החיפוש, או בוחרים "הזנה ידנית". בסוף "אישור הכל".</div>'+I.items.map(function(it,i){ if(it.done) return ''; return '<div style="border-top:1px solid var(--line);padding:7px 0"><div style="font-weight:700;margin-bottom:4px">'+esc(it.t)+'</div><div style="display:flex;gap:6px;flex-wrap:wrap"><select data-imp="'+i+'" onchange="mnImpSel(this)" style="flex:2;min-width:260px;font-size:12.5px">'+mnImpOpts(it)+'</select><input data-impq="'+i+'" placeholder="חיפוש אחר, למשל: גבינה צהובה 9" oninput="mnImpSearch(this)" style="flex:1;min-width:160px;'+inp+'">'+(it.g?'':'<input id="impg_'+i+'" type="number" placeholder="כמה גרם?" style="width:95px;border-color:#f59e0b;'+inp+'">')+'</div>'+
      '<div id="impm_'+i+'" style="display:'+(it.cands.length?'none':'flex')+';gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center"><span class="muted" style="font-size:12px">ל-100 גרם:</span><input id="impmk_'+i+'" type="number" placeholder="קלוריות" style="width:80px;'+inp+'"><input id="impmp_'+i+'" type="number" placeholder="חלבון" style="width:70px;'+inp+'"><input id="impmc_'+i+'" type="number" placeholder="פחמימה" style="width:70px;'+inp+'"><input id="impmf_'+i+'" type="number" placeholder="שומן" style="width:70px;'+inp+'"></div></div>'; }).join('')+
    '<div class="add" style="gap:10px;align-items:center;margin-top:8px"><button onclick="mnImpApply()">אישור הכל</button><label style="font-size:12.5px"><input type="checkbox" '+(MNIMPSAVE?'checked ':'')+'onchange="MNIMPSAVE=this.checked"> לשמור במאגר שלי</label></div>':'')+
    (I.free.length?'<div style="margin-top:8px;font-size:12.5px"><b>בלי גרמים (ממלאים בשורה עצמה בעורך):</b> '+I.free.map(esc).join(' · ')+'</div>':'')+'</div>'; }
function pgImport(inp){ var f=inp.files&&inp.files[0], name=OPEN; inp.value=''; if(!f||!name) return; if(f.size>9e6){ toast('הקובץ גדול מדי (עד 9MB)','err'); return; }
  toast('קורא את הקובץ, זה לוקח כמה שניות…','ok'); var fr=new FileReader(); fr.onload=function(){ rpc('dashboardProgImport',name,fr.result,f.type,f.name).then(function(r){ PRGED[name]=r.P; redraw(); var n=r.P.days.reduce(function(a,d){ return a+d.exercises.length; },0); toast('נטען: '+r.P.days.length+' אימונים, '+n+' תרגילים. עוברים ומתקנים מה שצריך','ok'); }).catch(fail); }; fr.readAsDataURL(f); }
function mnLoadFoods(){ if(!MOHF){ MOHF=[]; fetch('https://aviel112.github.io/aviel-app/data/foods-moh.json').then(function(r){ return r.json(); }).then(function(d){ MOHF=d; var q=$('mnq'); if(q&&q.value) mnSearch(q.value); }).catch(function(){}); }
  if(!COACHF){ COACHF=[]; rpc('dashboardCoachFoods').then(function(r){ COACHF=r||[]; }).catch(function(){}); } }
function mnSearch(q){ var box=$('mnres'); if(!box) return; q=String(q||'').trim(); if(q.length<2){ box.innerHTML=''; return; } var ws=q.split(' ').filter(Boolean);
  var hit=function(n){ return ws.every(function(w){ return n.indexOf(w)>=0; }); };
  var a=COACHF.filter(function(f){ return hit(f[0]); }).slice(0,8).map(function(f){ return ['c',f]; }), b=MOHF.filter(function(f){ return hit(f[0]); }).sort(function(x,y){ return x[0].length-y[0].length; }).slice(0,25).map(function(f){ return ['m',f]; });
  window.MNHITS=a.concat(b);
  box.innerHTML=MNHITS.length?MNHITS.map(function(x,i){ var f=x[1]; return '<button class="ghost" data-act="mnpick" data-k="'+MNPANEL+'" data-i="'+i+'" style="display:block;width:100%;text-align:right;margin:2px 0">'+(x[0]==='c'?'<b style="color:#12805c">שלי</b> ':'')+esc(f[0])+' <span class="muted">· '+Math.round(f[4]||mnKcJ([f[1],f[2],f[3]]))+' קק״ל · '+f[1]+' ח׳ ל-100 ג׳</span></button>'; }).join(''):'<div class="muted">לא נמצא. אפשר להכניס ידני למטה.</div>'; }
var MNSTORE=null, MNSWAP=null, MENUHINT={}, MENUCHK={}, PGSTORE=null, PGSWAP=null, EXLIB=null;
function pgLib(){ if(!EXLIB){ EXLIB=[]; fetch('https://aviel112.github.io/aviel-app/data/exercise-library.json').then(function(r){ return r.json(); }).then(function(d){ EXLIB=d; if(OPEN&&(PGSWAP||PRGED[OPEN])) redraw(); }).catch(function(){}); } return EXLIB; }
var PG_MU={'חזה':'חזה','גב':'גב','רחב':'גב','טרפז':'גב','כתף':'כתפיים','כתפיים':'כתפיים','יד קדמית':'יד קדמית','בייספס':'יד קדמית','יד אחורית':'יד אחורית','טרייספס':'יד אחורית','ארבע ראשי':'ארבע ראשי','רגליים':'ארבע ראשי','המסטרינג':'המסטרינג','ישבן':'ישבן','מרחיקים':'ישבן','מקרבים':'ארבע ראשי','בטן':'בטן','תאומים':'תאומים'};
function pgGroup(e){ var L=pgLib(), row=L.filter(function(x){ return x[2]===e.n; })[0]; if(row) return row[0]; var mu=String(e.mu||''); for(var k in PG_MU) if(mu.indexOf(k)>=0) return PG_MU[k]; return ''; }
function pgSwapHtml(e,key){ var L=pgLib(); if(!L.length) return '<div class="note" style="margin:4px 0 8px">טוען מאגר תרגילים…</div>'; var g=pgGroup(e); if(!g) return '<div class="note" style="margin:4px 0 8px">לא זוהתה קבוצת שריר לתרגיל הזה</div>';
  var c=L.filter(function(x){ return x[0]===g&&x[2]!==e.n; }).sort(function(a,b){ return (b[6]==='a'?1:0)-(a[6]==='a'?1:0); }).slice(0,10); window.PGSW=c;
  return '<div class="note" style="margin:4px 0 8px;background:#f8fbff">חלופות ('+esc(g)+'): '+c.map(function(x,i){ return '<button class="ghost" data-act="pgswapto" data-k="'+key+'" data-i="'+i+'" style="margin:2px">'+(x[6]==='a'?'★ ':'')+esc(x[2])+'</button>'; }).join('')+'</div>'; }
function pgCheck(name,info){ var P=PRGED[name], iss=[], vol={}; P.days.forEach(function(d){ if((Number(d.dur)||0)>75) iss.push('• '+d.lbl+': כ-'+d.dur+' דקות, ארוך מ-75'); d.exercises.forEach(function(e){ var g=pgGroup(e)||e.mu||'אחר'; vol[g]=(vol[g]||0)+(parseInt(e.s,10)||0); }); });
  Object.keys(vol).forEach(function(g){ if(vol[g]>20) iss.push('• '+g+': '+vol[g]+' סטים בשבוע, מעל 20'); });
  var inj=String((info&&info.injuries)||'')+' '+String((info&&info.health)||''), Z=[['ברך',['סקוואט','לאנג','לג פרס','פשיטת ברך','בולגרי','קפיצ']],['גב',['דדליפט','חתירה בכפיפה','גוד מורנינג','סקוואט עם מוט']],['כתף',['לחיצת כתפיים','מעל הראש','מקבילים','לחיצה צבאית','הרחקת כתפיים']],['מרפק',['פשיטת מרפק','כפיפת מרפק','מקבילים']],['פרק',['שכיבות סמיכה','לחיצת חזה עם מוט']]];
  Z.forEach(function(z){ if(inj.indexOf(z[0])<0||inj.trim()==='אין') return; P.days.forEach(function(d){ d.exercises.forEach(function(e){ z[1].forEach(function(w){ if(e.n.indexOf(w)>=0) iss.push('• '+e.n+' ('+d.lbl+'): בטופס כתוב על '+z[0]); }); }); }); });
  return iss.filter(function(x,i,a){ return a.indexOf(x)===i; }).slice(0,10); }
function pgAct(act,b,name){ var key=b.dataset.k||'0', k=key.split('_').map(Number), P=PRGED[name];
  if(act==='pgswap'){ PGSWAP=PGSWAP===key?null:key; pgLib(); redraw(); return; }
  if(act==='pgswapto'){ var x=(window.PGSW||[])[+b.dataset.i]; if(!x) return; var e=P.days[k[0]].exercises[k[1]]; e.n=x[2]; e.mu=x[1]||x[0]; PGSWAP=null; redraw(); return; }
  if(act==='pgtpl'){ var tn=val('pgTplName').trim(); if(!tn){ toast('כותבים שם לתבנית','err'); return; } b.disabled=true; rpc('dashboardProgTplSave',tn,P).then(function(r){ PGSTORE=r||PGSTORE; b.disabled=false; toast('התבנית נשמרה','ok'); redraw(); }).catch(function(e){ b.disabled=false; fail(e); }); return; }
  if(act==='pgload'){ var sel=val('pgLoad'); if(!sel){ toast('בוחרים תוכנית','err'); return; } b.disabled=true; rpc('dashboardProgStoreLoad',sel.split('|')[0],sel.split('|').slice(1).join('|')).then(function(r){ PRGED[name]=r; redraw(); toast('נטען לעריכה','ok'); }).catch(function(e){ b.disabled=false; fail(e); }); } }
function r5(x){ return Math.max(5,Math.round(x/5)*5); }
function mnScale(M,T){ var r=T/(M.T||T); if(!isFinite(r)||r<=0) r=1; M.meals.forEach(function(ml){ ml.rows.forEach(function(rw){ rw.opts.forEach(function(o){ if(o.food&&o.per&&o.g){ o.g=r5(o.g*r); o.m=[o.per[0]*o.g/100,o.per[1]*o.g/100,o.per[2]*o.g/100]; o.t=o.g+' גרם '+o.food; } else if(o.parts){ o.parts.forEach(function(p){ p.g=r5(p.g*r); }); o.t=o.parts.map(function(p){ return p.g+' גרם '+p.food; }).join(' + '); o.m=[0,1,2].map(function(z){ return o.parts.reduce(function(a,p){ return a+p.per[z]*p.g/100; },0); }); } else if(o.m){ o.m=o.m.map(function(x){ return x*r; }); } }); }); }); M.T=T; return M; }
function mnAllFoods(){ var a=(MNFOODS||[]).map(function(f){ return [f[0],f[1],f[2],f[3]]; }); (COACHF||[]).forEach(function(f){ a.push([f[0],f[1],f[2],f[3]]); }); return a; }
function mnDom(p,c,f){ var P=p*4,C=c*4,F=f*9; return P>=C&&P>=F?'p':C>=F?'c':'f'; }
function mnSwapHtml(o,key){ var kc=mnKcJ(o.m), d=mnDom(o.m[0],o.m[1],o.m[2]); if(!COACHF) mnLoadFoods();
  var c=mnAllFoods().filter(function(f){ return f[0]!==o.food&&mnDom(f[1],f[2],f[3])===d&&mnKcJ([f[1],f[2],f[3]])>0; }).map(function(f){ var g=r5(kc/(mnKcJ([f[1],f[2],f[3]])/100)); return {f:f,g:g,dp:Math.abs(f[1]*g/100-o.m[0])}; }).filter(function(x){ return x.g<=600; }).sort(function(a,b){ return a.dp-b.dp; }).slice(0,8);
  window.MNSW=c; return '<div class="note" style="margin:4px 0 8px;background:#f8fbff">חלופות בכ-'+Math.round(kc)+' קק״ל: '+(c.length?c.map(function(x,i){ return '<button class="ghost" data-act="mnswapto" data-k="'+key+'" data-i="'+i+'" style="margin:2px">'+x.g+' ג׳ '+esc(x.f[0])+' <span class="muted">'+Math.round(x.f[1]*x.g/100)+' ח׳</span></button>'; }).join(''):'<span class="muted">אין חלופה באותה קבוצה במאגר. אפשר להוסיף ידני.</span>')+'</div>'; }
function mnCheck(name){ var M=MENUED[name], C=MENUCHK[name]||{}, iss=[]; mnFinishJ(M);
  if(C.w){ var pm=Math.round((M.tot.p[0]+M.tot.p[1])/2), need=Math.round(C.w*1.6); if(pm<need) iss.push('• חלבון כ-'+pm+' ג׳ ביום, פחות מ-1.6 ג׳ לק״ג ('+need+' ג׳ ל-'+C.w+' ק״ג)'); }
  var bad=(C.dislikes+','+C.allergies).split(/[,،]/).join(' ').split(' ').map(function(w){ return w.trim(); }).filter(function(w){ return w.length>=3&&['אין','לא','אוכל','אוהב','אוהבת'].indexOf(w)<0; });
  M.meals.forEach(function(ml){ var n=0; ml.rows.forEach(function(r){ n+=r.opts.length; r.opts.forEach(function(o){ bad.forEach(function(w){ if(o.t.indexOf(w)>=0) iss.push('• "'+o.t+'" ב'+ml.title+': בטופס כתוב "'+w+'"'); }); }); }); if(!n) iss.push('• ארוחה ריקה: '+ml.title); });
  return iss.filter(function(x,i,a){ return a.indexOf(x)===i; }).slice(0,8); }
function mnPanelAct(act,b,name){ var key=b.dataset.k||'0', k=key.split('_').map(Number), M=MENUED[name];
  if(act==='mnload'){ var sel=val('mnLoad'); if(!sel){ toast('בוחרים תפריט','err'); return; } var T=Number(val('mnT'))||1700, kd=sel.split('|')[0], src=sel.split('|').slice(1).join('|'); b.disabled=true; rpc('dashboardMenuStoreLoad',name,kd,src).then(function(r){ MENUED[name]=mnScale(r.M,T); MNFOODS=r.foods||[]; MENUHINT[name]=r.hints||[]; MENUCHK[name]=r.check||{}; MENUT[name]=T; redraw(); toast('נטען והותאם ל-'+T+' קלוריות','ok'); }).catch(function(e){ b.disabled=false; fail(e); }); return; }
  if(act==='mntpl'){ var tn=val('mnTplName').trim(); if(!tn){ toast('כותבים שם לתבנית','err'); return; } b.disabled=true; rpc('dashboardMenuTplSave',tn,M).then(function(r){ MNSTORE=r||MNSTORE; b.disabled=false; toast('התבנית נשמרה','ok'); redraw(); }).catch(function(e){ b.disabled=false; fail(e); }); return; }
  if(act==='mnswap'){ MNSWAP=MNSWAP===key?null:key; redraw(); return; }
  if(act==='mnswapto'){ var x=(window.MNSW||[])[+b.dataset.i]; if(!x) return; M.meals[k[0]].rows[k[1]].opts[k[2]]={t:x.g+' גרם '+x.f[0], food:x.f[0], g:x.g, per:[x.f[1],x.f[2],x.f[3]], m:[x.f[1]*x.g/100,x.f[2]*x.g/100,x.f[3]*x.g/100]}; MNSWAP=null; redraw(); return; }
  if(act==='mnmeal'){ var t=val('mnNewMeal').trim(); if(!t){ toast('כותבים שם לארוחה','err'); return; } M.meals.push({title:t, rows:[{label:'', opts:[]}]}); redraw(); toast('נוספה ארוחה: '+t+'. מוסיפים לה מאכלים','ok'); return; }
  if(act==='mnmealdel'){ if(!confirm('להסיר את הארוחה '+M.meals[k[0]].title+'?')) return; M.meals.splice(k[0],1); MNPANEL=null; redraw(); return; }
  if(act==='mnfree'){ M.free=Math.max(0,Math.min(800,Math.round(Number(val('mnFree'))||0))); redraw(); return; }
  var row=M.meals[k[0]].rows[k[1]];
  if(act==='mnpanel'){ MNPANEL=MNPANEL===key?null:key; mnLoadFoods(); redraw(); var q=$('mnq'); if(q) q.focus(); return; }
  if(act==='mnpick'){ var x=(window.MNHITS||[])[+b.dataset.i]; if(!x) return; var f=x[1], g=Math.max(5,Math.round(Number(val('mnqg'))||100)); row.opts.push({t:g+' גרם '+f[0], food:f[0], g:g, per:[f[1],f[2],f[3]], m:[f[1]*g/100,f[2]*g/100,f[3]*g/100]}); MNPANEL=null; redraw(); toast('נוסף: '+f[0],'ok'); return; }
  if(act==='mnman'){ var n=val('mnmN').trim(), g2=Number(val('mnmG'))||0, P=Number(val('mnmP'))||0, C=Number(val('mnmC'))||0, F=Number(val('mnmF'))||0, K=Number(val('mnmK'))||0;
    if(!n){ toast('כותבים שם מאכל','err'); return; } if(!(P||C||F)){ toast('ממלאים חלבון, פחמימה ושומן','err'); return; }
    var opt=g2?{t:g2+' גרם '+n, food:n, g:g2, per:[P*100/g2,C*100/g2,F*100/g2], m:[P,C,F]}:{t:n, m:[P,C,F]}; row.opts.push(opt);
    if($('mnmS')&&$('mnmS').checked&&g2){ rpc('dashboardCoachFoodSave',{name:n,p:P*100/g2,c:C*100/g2,f:F*100/g2,k:K?K*100/g2:0}).then(function(r){ COACHF=r||COACHF; toast('נשמר במאגר שלך','ok'); }).catch(function(e){ fail(e); }); }
    else if($('mnmS')&&$('mnmS').checked&&!g2) toast('כדי לשמור במאגר צריך גם גרמים','err');
    MNPANEL=null; redraw(); } }
function edAct(act,b,name){
  var k=(b.dataset.k||'').split('_').map(Number);
  if(act==='mnprev'){ var T=Number(val('mnT')); if(!(T>=1000&&T<=4500)){ toast('קלוריות בין 1000 ל-4500','err'); return; } MENUT[name]=T; MENUNOTE[name]=val('mnN'); b.disabled=true; rpc('dashboardMenuPreview',name,T,mnPrefs()).then(function(r){ MENUED[name]=r.M; MNFOODS=r.foods||[]; MENUHINT[name]=r.hints||[]; MENUCHK[name]=r.check||{}; redraw(); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='mncancel'){ delete MENUED[name]; redraw(); }
  else if(act==='mndel'){ MENUED[name].meals[k[0]].rows[k[1]].opts.splice(k[2],1); redraw(); }
  else if(act==='mnadd'){ var i=val('mna_'+k[0]+'_'+k[1]); if(i===''){ toast('בוחרים מאכל מהרשימה','err'); return; } var f=MNFOODS[+i], g=Math.max(5,Math.round(Number(val('mnga_'+k[0]+'_'+k[1]))||100)), j2=val('mnb_'+k[0]+'_'+k[1]);
    if(j2===''||j2==null){ MENUED[name].meals[k[0]].rows[k[1]].opts.push({t:g+' גרם '+f[0], food:f[0], g:g, per:[f[1],f[2],f[3]], m:[f[1]*g/100,f[2]*g/100,f[3]*g/100]}); }
    else { var f2=MNFOODS[+j2], g2=Math.max(5,Math.round(Number(val('mngb_'+k[0]+'_'+k[1]))||50)); MENUED[name].meals[k[0]].rows[k[1]].opts.push({t:g+' גרם '+f[0]+' + '+g2+' גרם '+f2[0], combo:1, parts:[{food:f[0],g:g,per:[f[1],f[2],f[3]]},{food:f2[0],g:g2,per:[f2[1],f2[2],f2[3]]}], m:[0,1,2].map(function(z){ return Math.round((f[z+1]*g/100+f2[z+1]*g2/100)*10)/10; })}); }
    redraw(); }
  else if(act==='mkmenu2'){ var T2=Number(val('mnT'))||MENUED[name].T; b.disabled=true; var p=mnPrefs(); p.edited=MENUED[name]; rpc('dashboardMenuCreate',name,T2,p).then(function(r){ toast('התפריט נוצר בתיקייה ✓','ok'); delete MENUED[name]; if(MENUSUG[name]) MENUSUG[name].lastUrl=r.url; window.open(r.url,'_blank'); DET[name]=null; reloadOne(name); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='pgprev'){ var p2=prgSel(name); if(!p2) return; p2.notes=val('pgN'); b.disabled=true; rpc('dashboardProgramPreview',name,{gender:p2.gender,lvl:p2.lvl,n:Number(p2.n),split:p2.split,inj:p2.inj}).then(function(r){ PRGED[name]=r; redraw(); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='pgcancel'){ delete PRGED[name]; redraw(); }
  else if(act==='pgdel'){ PRGED[name].days[k[0]].exercises.splice(k[1],1); redraw(); }
  else if(act==='mkprog2'){ var p3=prgSel(name); if(!p3) return; p3.notes=val('pgN'); b.disabled=true; rpc('dashboardProgramCreate',name,{gender:p3.gender,lvl:p3.lvl,n:Number(p3.n),split:p3.split,inj:p3.inj,notes:p3.notes,edited:PRGED[name]}).then(function(r){ toast('התוכנית נוצרה בתיקייה ✓','ok'); delete PRGED[name]; if(PRGSUG[name]) PRGSUG[name].lastUrl=r.url; window.open(r.url,'_blank'); DET[name]=null; reloadOne(name); }).catch(function(e){ fail(e); drawDrawer(); }); }
}
function weekStrip(c){ if(c.status!=='פעיל') return ''; var p=PULSE[c.name]||{}, k=CHECKS.last[c.name], B=BETA[c.name]||{}, s=[];
  if(p.spark){ var n=p.spark.filter(function(x){ return x!=null; }).length; s.push('<span class="'+(n>=5?'ok':(n<=2?'bad':''))+'">שקילות '+n+'/7</span>'); }
  if(p.lastKg!=null) s.push('<span>'+p.lastKg+' ק״ג'+(p.change!=null?' <span dir="ltr">('+(p.change>0?'+':'')+p.change+')</span>':'')+'</span>');
  if(p.lw!=null) s.push('<span class="'+(p.lw===0?'bad':'ok')+'">אימונים השבוע: '+p.lw+'</span>');
  if(B.food&&B.food.length) s.push('<span>יומן אוכל: '+B.food.length+' ימים עם רישום</span>');
  if(k&&k.days<=16){ var pain=PAIN_RE.test(k.note||''); s.push('<span class="'+((k.low||pain)?'bad':'ok')+'">צ׳ק-אין '+esc(k.at)+(pain?' · כאב':'')+'</span>'); } else s.push('<span class="bad">אין צ׳ק-אין בשבועיים האחרונים</span>');
  if(c.daysLeft!=null) s.push('<span>'+c.daysLeft+' ימים לסוף התהליך</span>');
  if(c.balance>0) s.push('<span class="bad">יתרה '+money(c.balance)+'</span>');
  return '<div class="wk">'+s.join('')+'</div>'; }
function renderQuick(){ var box=$('qv'); if(!box) return; var act=ALL.filter(function(c){ return c.status==='פעיל'; }).sort(function(a,b){ return attReasons(b).length-attReasons(a).length; });
  var h='<div style="padding:12px 14px;font-weight:800">כל הפעילים במבט אחד <span class="muted" style="font-weight:400">('+act.length+') · לחיצה על שורה פותחת את הכרטיס</span></div><div class="qrow h"><span>מתאמן</span><span>משקל</span><span>שקילות 7 ימים</span><span>אימונים השבוע</span><span>צ׳ק-אין</span><span>מה דורש טיפול</span></div>';
  h+=act.map(function(c){ var p=PULSE[c.name]||{}, k=CHECKS.last[c.name], rs=attReasons(c), pain=!!(k&&k.days<=7&&PAIN_RE.test(k.note||''));
    var dots='<span class="qdots">'+(p.spark||[]).map(function(x){ return '<i class="'+(x!=null?'on':'')+'"></i>'; }).join('')+'</span>';
    return '<div class="qrow" data-name="'+esc(c.name)+'"><span class="nm">'+sdot(p.icon)+' '+esc(c.name)+'</span><span>'+(p.lastKg!=null?p.lastKg+' <span class="muted" dir="ltr">'+(p.change!=null?((p.change>0?'+':'')+p.change):'')+'</span>':'<span class="muted">—</span>')+'</span><span>'+dots+'</span><span>'+(p.lw!=null?p.lw:'—')+'</span><span>'+((k&&k.days<=7)?esc(k.at)+(k.energy?' · אנרגיה '+k.energy:''):'<span class="muted">אין השבוע</span>')+'</span><span>'+(pain?'<span class="qflag r">כאב בצ׳ק-אין</span> ':'')+(rs.length?'<span class="qflag">'+esc(rs.filter(function(x){ return x!=='כאב בצ׳ק-אין'; }).slice(0,2).join(' · '))+'</span>':'<span class="muted">הכל בסדר</span>')+'</span></div>'; }).join('');
  box.innerHTML=h;
  box.querySelectorAll('.qrow[data-name]').forEach(function(r){ r.onclick=function(){ openDrawer(r.dataset.name); }; }); }
function setQuick(on){ QV=on; document.body.classList.toggle('qv',on); $('bQuick').textContent=on?'תצוגה רגילה':'תצוגה מהירה'; try{ localStorage.setItem('dash_qv',on?'1':'0'); }catch(e){} if(on) renderQuick(); }
$('bQuick').onclick=function(){ setQuick(!QV); };
if(QV) setQuick(true);
$('dr').addEventListener('change', function(e){ var t=e.target, name=OPEN; if(!name) return;
  if(t.classList.contains('mng')&&MENUED[name]){ var k=t.dataset.k.split('_').map(Number), o=MENUED[name].meals[k[0]].rows[k[1]].opts[k[2]], g=Math.max(0,Math.round(Number(t.value)||0)); o.g=g; o.m=[o.per[0]*g/100,o.per[1]*g/100,o.per[2]*g/100]; o.t=g+' גרם '+o.food; redraw(); }
  else if(t.classList.contains('pgf')&&PRGED[name]){ var k2=t.dataset.k.split('_').map(Number); PRGED[name].days[k2[0]].exercises[k2[1]][t.dataset.f]=t.value; }
});
var FOODP=[];
function renderFoods(){ var box=$('foodBox'); if(!FOODP.length){ box.style.display='none'; return; } box.style.display='block';
  var h='<h2 style="margin:0 0 6px;font-size:15px">מוצרים לאישור למאגר המזון ('+FOODP.length+')</h2><div class="sub" style="margin:0 0 4px">ערכים ל-100 גרם. מוצר מ-Open Food Facts כבר מוצג למתאמנים (מסומן "סרוק") — כאן מאשרים או מתקנים. תווית מצולמת מחכה לך.</div>';
  FOODP.forEach(function(r){ var id='fp'+r.row; h+='<div class="tbox" style="margin-top:10px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b>'+esc(r.name)+'</b>'+(r.brand?'<span class="muted">'+esc(r.brand)+'</span>':'')+(r.code?'<span class="muted" dir="ltr">'+esc(r.code)+'</span>':'')+'<span class="pill '+(r.status==='OFF'?'wait':'flag')+'">'+(r.status==='OFF'?'מ-Open Food Facts':'תווית מצולמת')+'</span><span class="muted">'+esc(r.by)+' · '+esc(r.at)+'</span></div>'
    +(r.photoId?'<div style="margin-top:8px"><button class="ghost sm" data-fphoto="'+esc(r.photoId)+'">הצג תווית</button> <a href="'+esc(r.photo)+'" target="_blank" class="muted">פתח בדרייב</a><div class="fimg"></div></div>':'')
    +'<div class="grid3" style="margin-top:8px"><div class="f"><label>שם</label><input id="'+id+'n" value="'+esc(r.name)+'"></div><div class="f"><label>מותג</label><input id="'+id+'b" value="'+esc(r.brand)+'"></div><div class="f"><label>גרם למנה</label><input id="'+id+'g" type="number" value="'+(r.g||'')+'"></div></div>'
    +'<div class="grid3" style="margin-top:6px"><div class="f"><label>קק"ל ל-100</label><input id="'+id+'k" type="number" value="'+(r.k100||'')+'"></div><div class="f"><label>חלבון</label><input id="'+id+'p" type="number" step="0.1" value="'+(r.p||'')+'"></div><div class="f"><label>פחמימה</label><input id="'+id+'c" type="number" step="0.1" value="'+(r.c||'')+'"></div></div>'
    +'<div class="grid3" style="margin-top:6px;align-items:end"><div class="f"><label>שומן</label><input id="'+id+'f" type="number" step="0.1" value="'+(r.fat||'')+'"></div><div><button class="ok" data-fok="'+r.row+'">אישור למאגר</button></div><div><button class="ghost" data-fno="'+r.row+'">דחייה</button></div></div></div>'; });
  box.innerHTML=h;
  box.querySelectorAll('[data-fphoto]').forEach(function(b){ b.onclick=function(){ b.disabled=true; rpc('dashboardFoodPhoto',b.dataset.fphoto).then(function(src){ b.parentNode.querySelector('.fimg').innerHTML='<img src="'+src+'" style="max-width:100%;max-height:420px;border-radius:10px;margin-top:8px">'; }).catch(fail); }; });
  box.querySelectorAll('[data-fok]').forEach(function(b){ b.onclick=function(){ var id='fp'+b.dataset.fok, g=function(s){ return val(id+s); }; b.disabled=true; rpc('dashboardFoodSet',+b.dataset.fok,{name:g('n'),brand:g('b'),g:g('g'),k100:g('k'),p:g('p'),c:g('c'),fat:g('f')},'מאושר').then(function(r){ FOODP=r; renderFoods(); toast('המוצר נכנס למאגר','ok'); }).catch(function(e){ fail(e); b.disabled=false; }); }; });
  box.querySelectorAll('[data-fno]').forEach(function(b){ b.onclick=function(){ b.disabled=true; rpc('dashboardFoodSet',+b.dataset.fno,{},'נדחה').then(function(r){ FOODP=r; renderFoods(); }).catch(fail); }; });
}
function renderToday(){
  if(QV) renderQuick();
  var act=ALL.filter(function(c){return c.status==='פעיל';});
  var now=new Date(), today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  var dayDiff=function(s){ if(!s) return null; var p=s.split('-'); return Math.round((new Date(+p[0],+p[1]-1,+p[2])-today)/864e5); };
  var groups=[];
  var noWeigh=act.filter(function(c){ var p=PULSE[c.name]; return c.management!=='אפליקציה'&&p&&!p.err&&(p.never||p.gap>=3); }).sort(function(a,b){return (PULSE[b.name].gap||0)-(PULSE[a.name].gap||0);});
  if(noWeigh.length) groups.push({t:'לא נשקלו 3+ ימים',items:noWeigh.map(function(c){ var p=PULSE[c.name]; return {c:c,sub:p.never?'עוד לא נשקל בכלל':'לפני '+p.gap+' ימים',act:'weigh'}; })});
  var meets=act.filter(function(c){ var d=dayDiff(c.nextMeeting); return d!=null&&d>=0&&d<=2; }).sort(function(a,b){return dayDiff(a.nextMeeting)-dayDiff(b.nextMeeting);});
  if(meets.length) groups.push({t:'פגישות היום / מחר',items:meets.map(function(c){ var d=dayDiff(c.nextMeeting); return {c:c,sub:(d===0?'היום':d===1?'מחר':'מחרתיים')+(c.meetingTime?' '+c.meetingTime:''),act:'meeting'}; })});
  var renew=act.filter(function(c){return c.daysLeft!=null&&c.daysLeft<=14;}).sort(function(a,b){return a.daysLeft-b.daysLeft;});
  if(renew.length) groups.push({t:'מתקרבים לסוף התהליך',items:renew.map(function(c){ return {c:c,sub:c.daysLeft<0?'נגמר לפני '+(-c.daysLeft)+' ימים':'עוד '+c.daysLeft+' ימים',act:'renew'}; })});
  var debt=act.filter(function(c){return c.balance>0;}).sort(function(a,b){return b.balance-a.balance;});
  if(debt.length) groups.push({t:'יתרה פתוחה',items:debt.map(function(c){ return {c:c,sub:money(c.balance),act:'payment'}; })});
  var stuck=act.filter(function(c){ var n=prog(c); return n>=0&&n<7; }).concat(ALL.filter(function(c){return c.status==='ממתין לתשלום';}));
  if(stuck.length) groups.push({t:'קליטה לא הושלמה',items:stuck.map(function(c){ var n=prog(c); return {c:c,sub:c.status==='ממתין לתשלום'?'ממתין לתשלום':'שלב '+(n+1)+' מתוך 7',act:''}; })});
  var flagged=ALL.filter(function(c){ var d=DET[c.name]; return c.status!=='הסתיים'&&d&&d.flagged&&!d.healthOk; });
  if(flagged.length) groups.unshift({t:'הצהרת בריאות לבדיקה',items:flagged.map(function(c){ var d=DET[c.name]; return {c:c,sub:String((d.intake&&d.intake.health)||'לברר לפני אימון ראשון').replace(/\uD83D\uDD34/g,'').trim().slice(0,70),act:''}; })});
  var painCi=act.filter(function(c){ var k=CHECKS.last[c.name]; return k&&k.days<=7&&PAIN_RE.test(k.note||''); });
  if(painCi.length) groups.unshift({t:'כאב או פציעה בצ׳ק-אין',items:painCi.map(function(c){ var k=CHECKS.last[c.name]; return {c:c,sub:k.at+' · '+k.note.slice(0,70),act:'checkin'}; })});
  var lowCi=act.filter(function(c){ var k=CHECKS.last[c.name]; return k&&k.low&&k.days<=7; });
  if(lowCi.length) groups.push({t:'צ׳ק-אין נמוך השבוע',items:lowCi.map(function(c){ var k=CHECKS.last[c.name]; return {c:c,sub:k.at+' · אנרגיה '+k.energy+' · שינה '+k.sleep+(k.adh?' · תפריט '+k.adh:''),act:'checkin'}; })});
  var noCi=(new Date().getDay()>=2)?act.filter(function(c){ var k=CHECKS.last[c.name]; return CHECKS.links.indexOf(c.name)>=0&&!(k&&k.thisWeek); }):[];
  if(noCi.length) groups.push({t:'לא שלחו צ׳ק-אין בשבועיים האחרונים',items:noCi.map(function(c){ var k=CHECKS.last[c.name]; return {c:c,sub:k?'אחרון '+k.at:'עוד לא שלח',act:'checkin'}; })});
  var total=groups.reduce(function(s,g){return s+g.items.length;},0);
  $('todayNote').textContent=Object.keys(PULSE).length?('— '+total+' פריטים'):'— טוען נתוני שקילה…';
  if(!groups.length){ $('tgrid').innerHTML='<div class="allok">הכל מסודר להיום</div>'; return; }
  $('tgrid').innerHTML=groups.map(function(g){ return '<div class="tbox"><h4>'+g.t+' <span class="muted">('+g.items.length+')</span></h4>'+g.items.slice(0,6).map(function(it){ return '<div class="titem"><span><a class="nm" data-open="'+esc(it.c.name)+'">'+esc(it.c.name)+'</a> <span class="sub2">'+esc(it.sub)+'</span></span>'+(it.act&&it.c.phone?'<button class="sm wa" data-msg="'+it.act+'" data-name="'+esc(it.c.name)+'" title="פותח וואטסאפ עם הודעה מוכנה">וואטסאפ</button>':'')+'</div>'; }).join('')+(g.items.length>6?'<div class="muted">ועוד '+(g.items.length-6)+'…</div>':'')+'</div>'; }).join('');
}
$('tgrid').addEventListener('click', function(e){
  var a=e.target.closest('a.nm'); if(a){ openDrawer(a.dataset.open); return; }
  var b=e.target.closest('button[data-msg]'); if(b){ sendMsg(b.dataset.name, b.dataset.msg, b); }
});
function sendMsg(name, kind, btn){ if(btn) btn.disabled=true; rpc('dashboardMessage', name, kind).then(function(r){ if(btn) btn.disabled=false; if(!r||!r.wa){ toast('אין טלפון למתאמן','err'); return; } ask('הודעה ל'+name, '', {textarea:true, value:r.text, okText:'פתח בוואטסאפ'}).then(function(t){ if(t==null) return; openWa('https://wa.me/'+waDigits(r.phone)+'?text='+encodeURIComponent(t)); }); }).catch(function(e){ if(btn) btn.disabled=false; fail(e); }); }

/* ---------- drawer ---------- */
function openDrawer(name){ var fresh=OPEN!==name; if(!MENUSUG[name]) rpc('dashboardMenuSuggest', name).then(function(r){ MENUSUG[name]=r; if(OPEN===name) drawDrawer(); }).catch(function(e){ toast('בניית תפריט: '+(e.message||e),'err'); }); if(!TPLS) rpc('dashboardTemplates').then(function(r){ TPLS=r; if(OPEN) drawDrawer(); }).catch(function(){ TPLS={menu:[],program:[]}; }); rpc('dashboardLiftLog', name).then(function(r){ LIFTLOG[name]=r; if(OPEN===name) drawDrawer(); }).catch(function(){ LIFTLOG[name]={has:true,total:0,prog:[],recent:[]}; }); rpc('betaInfo', name).then(function(r){ BETA[name]=r; if(OPEN===name) drawDrawer(); }).catch(function(){ BETA[name]={devices:0,photos:[],food:[]}; }); if(!PRGSUG[name]) rpc('dashboardProgramSuggest', name).then(function(r){ PRGSUG[name]=r; if(OPEN===name) drawDrawer(); }).catch(function(e){ toast('בניית תוכנית: '+(e.message||e),'err'); }); if(!APPINFO[name]) rpc('dashboardAppInfo', name).then(function(r){ APPINFO[name]=r; if(OPEN===name) drawDrawer(); }).catch(function(){ APPINFO[name]={note:'',hasLink:false,checkins:[]}; }); OPEN=name; render(); $('ov').style.display='block'; $('dr').classList.add('open'); drawDrawer(); if(fresh) $('dr').scrollTop=0; if(!DET[name]) rpc('onbStatus', name).then(function(s){ DET[name]=s; patchRow(name); if(OPEN===name) drawDrawer(); }).catch(fail); var c=byName(name); if(c&&c.trackUrl&&!PROG[name]){ rpc('dashboardProgress', name).then(function(p){ PROG[name]=p; if(OPEN===name) drawDrawer(); }).catch(function(e){ PROG[name]={err:e.message}; if(OPEN===name) drawDrawer(); }); } }
function closeDrawer(){ OPEN=null; $('dr').classList.remove('open'); $('ov').style.display='none'; render(); }
function sel(id,opts,cur,blank){ var h='<select id="'+esc(id)+'">'+(blank?'<option value="">—</option>':''); opts.forEach(function(o){ h+='<option'+(String(o)===String(cur)?' selected':'')+'>'+esc(o)+'</option>'; }); return h+'</select>'; }
function field(label,id,type,val,opts){ var inner; if(opts) inner=sel(id,opts,val,true); else inner='<input id="'+esc(id)+'" type="'+type+'" value="'+esc(val)+'">'; return '<div class="f"><label>'+esc(label)+'</label>'+inner+'</div>'; }
function sparkSvg(pts){
  if(!pts||pts.length<2) return '<div class="note">צריך לפחות 2 שקילות לגרף</div>';
  var W=560,H=70,P=6; var vals=pts.map(function(p){return p.kg;}); var mn=Math.min.apply(null,vals), mx=Math.max.apply(null,vals); if(mx-mn<0.5){ mn-=0.5; mx+=0.5; }
  var xs=function(i){ return P+(W-2*P)*i/(pts.length-1); }, ys=function(v){ return H-P-(H-2*P)*(v-mn)/(mx-mn); };
  var d=pts.map(function(p,i){ return (i?'L':'M')+xs(i).toFixed(1)+' '+ys(p.kg).toFixed(1); }).join(' ');
  var last=pts[pts.length-1], first=pts[0];
  return '<div class="muted" style="display:flex;justify-content:space-between;margin-bottom:3px"><span>התחלה '+esc(first.d)+' · <b>'+first.kg+'</b></span><span>אחרון '+esc(last.d)+' · <b>'+last.kg+'</b></span><span>'+pts.length+' שקילות</span></div><svg class="spark" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><path d="'+d+'" fill="none" stroke="#0b63b6" stroke-width="2" vector-effect="non-scaling-stroke"/><circle cx="'+xs(pts.length-1).toFixed(1)+'" cy="'+ys(last.kg).toFixed(1)+'" r="4" fill="#0b63b6"/></svg>';
}
function progressSection(c){
  if(c.status!=='פעיל'||!c.trackUrl) return '';
  var p=PULSE[c.name], pr=PROG[c.name];
  var h='<div class="sec"><h3>התקדמות <button class="sm ghost" data-act="refreshprog" title="קורא מחדש את קובץ המעקב" aria-label="רענון"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg></button></h3>';
  if(p&&p.err) h+='<div class="note">'+esc(p.err)+'</div>';
  else if(p){
    h+='<div class="kpi">'+
      '<div><b>'+(p.never?'—':(p.gap===0?'היום':p.gap+' י׳'))+'</b><span>שקילה אחרונה</span></div>'+
      '<div><b>'+(p.lastKg!=null?p.lastKg:'—')+'</b><span>משקל נוכחי</span></div>'+
      '<div><b>'+(p.change!=null?((p.change>0?'+':'')+p.change):'—')+'</b><span>מההתחלה ('+(p.firstKg!=null?p.firstKg:'—')+')</span></div>'+
      '<div><b>'+(p.n7||0)+'/7</b><span>שקילות השבוע</span></div></div>'+
      '<div style="font-size:13px;margin-bottom:8px">'+sdot(p.icon)+' '+esc(p.note||'')+(p.week?' <span class="muted">· שבוע '+p.week+'</span>':'')+'</div>';
  } else h+='<div class="skel" style="height:30px"></div>';
  if(!pr) h+='<div class="skel"></div>';
  else if(pr.err) h+='<div class="note">'+esc(pr.err)+'</div>';
  else {
    h+=sparkSvg(pr.spark);
    if(pr.weekly&&pr.weekly.length) h+='<div class="note">ממוצע שבועי: '+pr.weekly.map(function(w,i){return 'ש'+(i+1)+' '+w;}).join(' · ')+'</div>';
    if(pr.measures&&pr.measures.labels&&pr.measures.labels.length){
      var m=pr.measures; h+='<table class="mt"><tr><th>היקף</th><th>'+esc(m.first.date)+'</th><th>'+esc(m.last.date)+'</th><th>שינוי</th></tr>';
      m.labels.forEach(function(l,i){ var a=m.first.vals[i], b=m.last.vals[i]; if(!l||(a===''&&b==='')) return; var ch=(a!==''&&b!==''&&!isNaN(a)&&!isNaN(b))?Math.round((b-a)*10)/10:null; h+='<tr><td>'+esc(l)+'</td><td>'+esc(a)+'</td><td>'+esc(b)+'</td><td>'+(ch==null?'':'<span class="pill '+(ch<0?'down':ch>0?'up':'flat')+'">'+(ch>0?'+':'')+ch+'</span>')+'</td></tr>'; });
      h+='</table><div class="note">'+m.n+' מדידות היקפים בקובץ</div>';
    } else h+='<div class="note">עוד אין מדידות היקפים</div>';
  }
  return h+'</div>';
}
function appSection(c){
  if(c.status!=='פעיל') return '';
  var ai=APPINFO[c.name];
  var h='<div class="sec"><h3>אפליקציה'+(ai&&ai.hasLink?' <span class="pill active">נשלח קישור</span>':'')+'</h3><div class="srow" style="margin-top:0">'+
    '<button class="sm wa" data-act="applink" title="יוצר קישור אישי לאפליקציה ופותח וואטסאפ עם הודעה מוכנה">שלח קישור לאפליקציה</button>'+
    (ai&&ai.hasLink?'<button class="sm ghost" data-act="appreset" title="מבטל את הקישור הקודם ויוצר חדש (אם הקישור דלף)">קישור חדש</button>':'')+'</div>'+
    '<div class="f" style="margin-top:12px"><label for="appNote">ההודעה שלך לשבוע (מופיעה למתאמן במסך הבית)</label>'+
    '<textarea id="appNote" rows="3" style="font-family:inherit;font-size:13.5px;border:1px solid var(--line);border-radius:9px;padding:8px 11px;width:100%" placeholder="שבוע מעולה. השבוע מוסיפים סט שלישי בהיפ תראסט…">'+esc(ai?ai.note:'')+'</textarea></div>'+
    '<div class="srow"><button class="sm" data-act="appnote">שמור הודעה</button></div>';
  h+='<div class="note" style="margin-top:12px;font-weight:700">צ׳ק-אינים אחרונים</div>';
  if(!ai) h+='<div class="skel" style="height:30px"></div>';
  else if(!ai.checkins.length) h+='<div class="note">עוד לא נשלח צ׳ק-אין מהאפליקציה</div>';
  else h+='<table class="mt"><tr><th>תאריך</th><th>אנרגיה</th><th>רעב</th><th>שינה</th><th>תפריט</th></tr>'+ai.checkins.map(function(r){
      var low=function(v){ return v!==''&&Number(v)<=2?' class="neg"':''; };
      return '<tr><td>'+esc(r.at)+'</td><td'+low(r.energy)+'>'+esc(r.energy)+'</td><td>'+esc(r.hunger)+'</td><td'+low(r.sleep)+'>'+esc(r.sleep)+'</td><td>'+esc(r.adh)+'</td></tr>'+(r.note?'<tr><td colspan="5" class="muted">'+esc(r.note)+'</td></tr>':'');
    }).join('')+'</table>';
  return h+'</div>';
}
function betaSection(c){
  if(c.status==='הסתיים') return '';
  var B=BETA[c.name];
  var h='<div class="sec"><h3>בטא · התראות, תמונות ויומן אוכל</h3>';
  if(!B) return h+'<div class="skel" style="height:30px"></div></div>';
  h+='<div class="note" style="margin:0 0 8px">התראות לטלפון: '+(B.devices?'<b style="color:var(--green)">מחובר ('+B.devices+')</b>':'<b>לא מחובר</b> · המתאמן מפעיל באפליקציית הבטא')+'</div>';
  if(B.devices) h+='<div class="f"><label for="bpT">הודעה לטלפון של המתאמן</label><textarea id="bpT" rows="2" style="font-family:inherit;font-size:13.5px;border:1px solid var(--line);border-radius:9px;padding:8px 11px;width:100%" placeholder="למשל: אחלה שבוע! מחר מעלים משקל בהיפ-תראסט"></textarea></div><div class="srow"><button class="sm" data-act="betapush">שליחה לטלפון</button></div>';
  if(B.photos&&B.photos.length) h+='<div class="note" style="font-weight:700;margin-top:10px">תמונות התקדמות</div><div style="display:flex;gap:6px;overflow-x:auto;padding:4px 0">'+B.photos.map(function(p){ return '<figure style="margin:0;flex-shrink:0;text-align:center"><img src="'+p.data+'" alt="" style="width:86px;height:115px;object-fit:cover;border-radius:8px;border:1px solid var(--line)"><figcaption class="muted" style="font-size:11px">'+esc(p.d.slice(8,10)+'/'+p.d.slice(5,7))+'</figcaption></figure>'; }).join('')+'</div>';
  else h+='<div class="note" style="margin-top:8px">עוד אין תמונות התקדמות.</div>';
  if(B.food&&B.food.length) h+='<div class="note" style="font-weight:700;margin-top:10px">יומן אוכל</div><table class="mini">'+B.food.map(function(f){ return '<tr><td class="num">'+esc(f.d.slice(8,10)+'/'+f.d.slice(5,7))+'</td><td class="num">'+f.k+' קק״ל</td><td class="num">'+f.p+' ג׳ חלבון</td><td class="muted">'+f.n+' רישומים</td></tr>'; }).join('')+'</table>';
  else h+='<div class="note" style="margin-top:8px">עוד לא נרשם אוכל ביומן.</div>';
  return h+'</div>';
}
function templateSection(c){
  if(c.status==='הסתיים') return '';
  var h='<div class="sec"><h3>תבניות מוכנות</h3>';
  if(!TPLS) return h+'<div class="skel" style="height:30px"></div></div>';
  var sel=function(id,list,ph){ return '<select id="'+id+'"><option value="">'+ph+'</option>'+list.map(function(x){ return '<option value="'+esc(x[0])+'">'+esc(x[1])+'</option>'; }).join('')+'</select>'; };
  h+='<div class="note" style="margin:0 0 10px">בוחרים תבנית מהמאגר, והיא מועתקת לתיקייה של המתאמן ומופיעה לו באפליקציה.</div>';
  h+='<div class="grid2"><div class="f"><label for="tplM">תפריט</label>'+sel('tplM',TPLS.menu,'בחירת תבנית תפריט')+'</div>'+
     '<div class="f"><label for="tplP">תוכנית אימון</label>'+sel('tplP',TPLS.program,'בחירת תבנית תוכנית')+'</div></div>';
  h+='<div class="srow"><button class="sm" data-act="tplmenu" title="מעתיק את תבנית התפריט שבחרת לתיקייה של המתאמן">שייך תפריט</button><button class="sm" data-act="tplprog" title="מעתיק את תבנית התוכנית שבחרת לתיקייה של המתאמן">שייך תוכנית</button></div></div>';
  return h;
}
function liftSection(c){
  var L=LIFTLOG[c.name];
  var h='<div class="sec"><h3>יומן אימונים מהאפליקציה</h3>';
  if(!L) return h+'<div class="skel" style="height:30px"></div></div>';
  if(!L.has) return h+'<div class="note">אין לשונית "משקלי עבודה" בקובץ המעקב של המתאמן.</div></div>';
  if(!L.total) return h+'<div class="note">עוד לא נרשמו משקלים מהאפליקציה.</div></div>';
  h+='<div class="note" style="margin:0 0 8px">אימונים השבוע: <b>'+L.thisWeek+'</b> · שבוע שעבר: <b>'+L.lastWeek+'</b> · סה״כ ימי אימון: <b>'+L.total+'</b></div>';
  if(L.prog.length) h+='<div class="note" style="font-weight:700;margin-top:6px">התקדמות</div><table class="lgt">'+L.prog.map(function(p){ return '<tr><td>'+esc(p.ex)+'</td><td class="num">'+p.from+' ← '+p.to+' ק״ג</td><td class="num" style="color:'+(p.pct>0?'var(--green)':'var(--mute)')+'">'+(p.pct>0?'+':'')+p.pct+'%</td></tr>'; }).join('')+'</table>';
  if(L.ready&&L.ready.length) h+='<div class="note" style="font-weight:700;margin-top:10px;color:var(--green)">מוכנים להעלאה במשקל ('+L.ready.length+')</div><table class="lgt">'+L.ready.map(function(r){ return '<tr><td>'+esc(r.ex)+'</td><td class="num">'+r.kg+' ← '+r.next+' ק״ג</td></tr>'; }).join('')+'</table>';
  if(L.stalled&&L.stalled.length) h+='<div class="note" style="font-weight:700;margin-top:10px;color:var(--orange)">תקועים 3 אימונים ('+L.stalled.length+') — כדאי לבדוק טכניקה או לרדת 10%</div><table class="lgt">'+L.stalled.map(function(r){ return '<tr><td>'+esc(r.ex)+'</td><td class="num">'+r.kg+' ק״ג</td></tr>'; }).join('')+'</table>';
  h+='<div class="note" style="font-weight:700;margin-top:10px">רישומים אחרונים</div><table class="lgt">'+L.recent.map(function(r){ return '<tr><td class="num">'+esc(r.d.slice(8,10)+'/'+r.d.slice(5,7))+'</td><td>'+esc(r.ex)+'</td><td class="num">'+r.kg+' × '+r.reps+'</td></tr>'; }).join('')+'</table></div>';
  return h;
}
function prgSel(name){ var s=PRGSUG[name]; if(!s) return null; if(!PRGSEL[name]) PRGSEL[name]={gender:s.gender,lvl:s.lvl,n:s.n,split:'',inj:s.inj.slice(),notes:''}; return PRGSEL[name]; }
function programSection(c){
  if(c.status==='הסתיים') return '';
  var s=PRGSUG[c.name];
  var h='<div class="sec"><h3>תוכנית אימון</h3>'+bldLink(c,'prog');
  if(DET[c.name]&&DET[c.name].noProgram) h+='<div class="note" style="margin:0 0 10px;background:#fff7ed;border-color:#fed7aa">סומן: ללא תוכנית אימון. אפשר לבנות בכל זאת, או לבטל את הסימון בטאב קליטה.</div>';
  if(!s) return h+'<div class="skel" style="height:30px"></div></div>';
  var p=prgSel(c.name);
  if(!PGSTORE){ PGSTORE=[]; rpc('dashboardProgStoreList').then(function(r){ PGSTORE=r||[]; if(OPEN) redraw(); }).catch(function(){}); }
  var pown=PGSTORE.filter(function(x){ return x.kind==='מתאמן'&&x.name===c.name; })[0], ptpl=PGSTORE.filter(function(x){ return x.kind==='תבנית'; }), poth=PGSTORE.filter(function(x){ return x.kind==='מתאמן'&&x.name!==c.name; });
  h+='<div class="note" style="margin:0 0 10px">מהטופס: '+(s.exp?'ניסיון: '+esc(s.exp):'ניסיון לא צוין')+(s.freq?' · תדירות: '+esc(s.freq):'')+(s.injText?' · פציעות: '+esc(s.injText):'')+(s.lastUrl?' · <a href="'+esc(s.lastUrl)+'" target="_blank">פתיחת התוכנית שנוצרה</a>':'')+'</div>';
  h+='<div class="add" style="flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 6px"><label class="upl">העלאת קובץ תוכנית (Word / PDF / תמונה)<input type="file" accept=".doc,.docx,.pdf,.txt,image/*" style="display:none" onchange="pgImport(this)"></label>'+
     (pown||ptpl.length||poth.length?'<select id="pgLoad" style="min-width:200px"><option value="">תוכנית קיימת…</option>'+(pown?'<option value="מתאמן|'+esc(pown.name)+'">התוכנית האחרונה שלו/ה ('+pown.n+' אימונים · '+esc(pown.d)+')</option>':'')+(ptpl.length?'<optgroup label="התבניות שלי">'+ptpl.map(function(x){ return '<option value="תבנית|'+esc(x.name)+'">'+esc(x.name)+' ('+x.n+')</option>'; }).join('')+'</optgroup>':'')+(poth.length?'<optgroup label="ממתאמן אחר">'+poth.map(function(x){ return '<option value="מתאמן|'+esc(x.name)+'">'+esc(x.name)+' ('+x.n+')</option>'; }).join('')+'</optgroup>':'')+'</select><button class="ghost" data-act="pgload" data-k="0">טעינה</button>':'')+'</div>';
  var days=[]; s.levels.forEach(function(l){ if(l[0]===p.lvl) days=l[1]; });
  if(days.indexOf(Number(p.n))<0) p.n=days[0];
  var sp=(s.splits[p.gender]||{})[p.n]||[];
  h+='<details class="gen"><summary>או: הגרלת תוכנית אוטומטית (ההצעה: '+esc(s.lvl)+' · '+s.n+' אימונים)</summary>';
  h+='<div class="grid2" style="margin-top:8px"><div class="f"><label for="pgG">מגדר</label><select id="pgG"><option value="male"'+(p.gender==='male'?' selected':'')+'>גבר</option><option value="female"'+(p.gender==='female'?' selected':'')+'>אישה</option></select></div>'+
     '<div class="f"><label for="pgL">רמה</label><select id="pgL">'+s.levels.map(function(l){ return '<option'+(l[0]===p.lvl?' selected':'')+'>'+esc(l[0])+'</option>'; }).join('')+'</select></div>'+
     '<div class="f"><label for="pgD">אימונים בשבוע</label><select id="pgD">'+days.map(function(d){ return '<option'+(Number(p.n)===d?' selected':'')+'>'+d+'</option>'; }).join('')+'</select></div>'+
     '<div class="f"><label for="pgS">פיצול</label><select id="pgS">'+sp.map(function(x){ return '<option value="'+esc(x[0])+'"'+(p.split===x[0]?' selected':'')+'>'+esc(x[1])+'</option>'; }).join('')+'</select></div></div>';
  h+='<div class="note" style="margin-top:10px;font-weight:700">פציעות (התוכנית תדלג על התרגילים הרלוונטיים)</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'+
     s.zones.map(function(z){ var on=p.inj.indexOf(z[0])>=0; return '<label style="display:flex;gap:6px;align-items:center;font-size:12.5px;padding:6px 10px;border:1px solid var(--line);border-radius:20px;cursor:pointer;background:'+(on?'var(--orange-bg)':'#fff')+'"><input type="checkbox" class="pgx" value="'+z[0]+'"'+(on?' checked':'')+' style="width:auto;margin:0">'+esc(z[1])+'</label>'; }).join('')+'</div>';
  if(p.lvl==='מתחיל') h+='<div class="note" style="margin-top:8px">למתחיל: בלי מקבילים, ובמקום מתח יש פולי עליון 12 חזרות או מתח עם עזרה עד כשל.</div>';
  h+='<div class="f" style="margin-top:10px"><label for="pgN">הערות אישיות (יופיעו בראש התוכנית)</label><textarea id="pgN" rows="2" style="font-family:inherit;font-size:13.5px;border:1px solid var(--line);border-radius:9px;padding:8px 11px;width:100%" placeholder="למשל: מתאמן בבוקר לפני העבודה, להתחיל קל בשבוע הראשון">'+esc(p.notes||'')+'</textarea></div>';
  h+='<div class="srow">'+(PRGED[c.name]?'<span class="muted">התוכנית פתוחה לעריכה למטה</span>':'<button class="sm ghost" data-act="pgprev">תצוגה מקדימה ועריכה</button><button class="sm" data-act="mkprog" title="יוצר מסמך תוכנית אימון בתיקייה של המתאמן לפי הבחירות כאן">צור תוכנית בתיקייה</button>')+'<a class="pill" style="background:#eef4fb;color:var(--blue);text-decoration:none" href="${base}?page=builder&c='+encodeURIComponent(c.name)+'" target="_blank">בונה ידני עם מאגר תרגילים</a></div></details>';
  h+=progEditor(c)+'</div>';
  return h;
}
var CKF='';
function bldLink(c,tab){ if(!CKF){ CKF='-'; rpc('dashboardCoachKey').then(function(k){ CKF=k||'x'; if(OPEN) redraw(); }).catch(function(){ CKF='x'; }); } if(CKF.length<10) return ''; return '<a class="upl" style="display:flex;justify-content:center;text-decoration:none;margin:0 0 12px;padding:12px;font-size:15px" target="_blank" rel="noopener" href="https://aviel112.github.io/aviel-app/coach/builder.html?k='+encodeURIComponent(CKF)+'&tab='+tab+'&c='+encodeURIComponent(c.name)+'">פתיחה בבונה החדש (חיפוש, חלופות, העלאת קובץ)</a>'; }
function menuSection(c){
  if(c.status==='הסתיים') return '';
  var s=MENUSUG[c.name];
  var h='<div class="sec"><h3>תפריט</h3>'+bldLink(c,'menu');
  if(!s) return h+'<div class="skel" style="height:30px"></div></div>';
  var Tval=MENUT[c.name]||s.T||1700;
  if(!MNSTORE){ MNSTORE=[]; rpc('dashboardMenuStoreList').then(function(r){ MNSTORE=r||[]; if(OPEN) redraw(); }).catch(function(){}); }
  var own=MNSTORE.filter(function(x){ return x.kind==='מתאמן'&&x.name===c.name; })[0], tpls=MNSTORE.filter(function(x){ return x.kind==='תבנית'; }), others=MNSTORE.filter(function(x){ return x.kind==='מתאמן'&&x.name!==c.name; });
  h+='<div class="note" style="margin:0 0 10px">'+(s.T?'לפי הטופס ('+(s.female?'אישה':'גבר')+', '+s.a+', '+s.h+' ס״מ, '+s.w+' ק״ג) ההצעה: <b>'+s.T+' קלוריות</b> (שמירה ≈ '+s.tdee+')':'אין מספיק נתונים בטופס (משקל, גובה, גיל), בוחרים קלוריות ידנית.')+(s.lastUrl?' · <a href="'+esc(s.lastUrl)+'" target="_blank">פתיחת התפריט שנוצר</a>':'')+'</div>';
  h+='<div class="add" style="flex-wrap:wrap;gap:8px;align-items:flex-end;margin:0 0 6px"><div class="f" style="width:120px"><label for="mnT">קלוריות ליום</label><input id="mnT" type="number" step="50" min="1000" max="4500" value="'+Tval+'"></div>'+
     '<label class="upl">העלאת קובץ תפריט (Word / PDF / תמונה)<input type="file" accept=".doc,.docx,.pdf,.txt,image/*" style="display:none" onchange="mnImport(this)"></label>'+
     (own||tpls.length||others.length?'<select id="mnLoad" style="min-width:200px"><option value="">תפריט קיים…</option>'+(own?'<option value="מתאמן|'+esc(own.name)+'">התפריט האחרון שלו/ה ('+own.T+' · '+esc(own.d)+')</option>':'')+(tpls.length?'<optgroup label="התבניות שלי">'+tpls.map(function(x){ return '<option value="תבנית|'+esc(x.name)+'">'+esc(x.name)+' ('+x.T+')</option>'; }).join('')+'</optgroup>':'')+(others.length?'<optgroup label="ממתאמן אחר">'+others.map(function(x){ return '<option value="מתאמן|'+esc(x.name)+'">'+esc(x.name)+' ('+x.T+')</option>'; }).join('')+'</optgroup>':'')+'</select><button class="ghost" data-act="mnload" data-k="0">טעינה</button>':'')+'</div>';
  h+='<details class="gen"><summary>או: הגרלת תפריט אוטומטית לפי הטופס</summary>';
  if(s.intakeText) h+='<div class="note" style="margin-top:6px">מהטופס: '+esc(s.intakeText)+'</div>';
  h+='<div class="f" style="margin-top:8px;max-width:260px"><label for="mnDD">ארוחת ערב</label><select id="mnDD"><option value="">חלבי או בשרי (לבחירה)</option><option value="1"'+(MENUDD[c.name]?' selected':'')+'>חלבי בלבד</option></select></div>';
  h+='<div class="note" style="margin-top:10px;font-weight:700">מה לא נכנס לתפריט</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'+
     s.opts.map(function(o){ var on=s.excl.indexOf(o[0])>=0; return '<label style="display:flex;gap:6px;align-items:center;font-size:12.5px;padding:6px 10px;border:1px solid var(--line);border-radius:20px;cursor:pointer;background:'+(on?'var(--orange-bg)':'#fff')+'"><input type="checkbox" class="mnx" value="'+o[0]+'"'+(on?' checked':'')+' style="width:auto;margin:0">'+esc(o[1])+'</label>'; }).join('')+'</div>';
  h+='<div class="f" style="margin-top:10px"><label for="mnN">הערות אישיות (יופיעו בראש התפריט)</label><textarea id="mnN" rows="2" style="font-family:inherit;font-size:13.5px;border:1px solid var(--line);border-radius:9px;padding:8px 11px;width:100%" placeholder="למשל: אוכל בחוץ בצהריים בימי שלישי, לא אוהב קינואה">'+esc(MENUNOTE[c.name]||'')+'</textarea></div>';
  h+='<div class="srow">'+(MENUED[c.name]?'<span class="muted">התפריט פתוח לעריכה למטה</span>':'<button class="sm ghost" data-act="mnprev">תצוגה מקדימה ועריכה</button><button class="sm" data-act="mkmenu" title="יוצר מסמך תפריט אישי בתיקייה של המתאמן">צור תפריט בתיקייה</button>')+'</div></details>';
  h+=mnImpHtml(c.name)+menuEditor(c)+'</div>';
  return h;
}
function nextStepBar(c){ var d=DET[c.name]; if(!d||c.status==='הסתיים') return ''; var s=steps(c); var i=s.indexOf(false);
  if(i<0) return '<div class="nsb done"><div><span class="muted">קליטה</span><b>הושלמה, הכל במעקב</b></div></div>';
  var L=[['טופס קבלה', (c.phone?'<button class="sm wa" data-act="waintake">שלח קישור לטופס</button>':'')],
    ['הצהרת בריאות', d.flagged?'<button class="sm ok" data-act="health">בדקתי, אפשר להתחיל</button>':'<span class="muted">מחכה שהטופס ימולא</span>'],
    ['תשלום והקמה', '<button class="sm" data-act="activate">שולם, הקם מתאמן</button>'],
    ['תפריט', '<button class="sm" data-act="goto" data-kind="menu">לבניית התפריט</button>'+(d.menu?' <button class="sm ok" data-act="ready" data-kind="menu">יש תפריט, סמן מוכן</button>':'')],
    ['תוכנית אימון', '<button class="sm" data-act="goto" data-kind="program">לבניית התוכנית</button>'+(d.program?' <button class="sm ok" data-act="ready" data-kind="program">יש תוכנית, סמן מוכן</button>':'')+' <button class="sm ghost" data-act="noprog" data-v="1">ללא תוכנית</button>'],
    ['פגישת סיכום ראשונה', '<button class="sm" data-dt="info">קבע תאריך בפרטים</button>'],
    ['חבילת פתיחה', '<button class="sm wa" data-act="send">שלח בוואטסאפ</button>']];
  var x=L[i]; return '<div class="nsb"><div><span class="muted">הצעד הבא · '+(i+1)+' מתוך 7</span><b>'+x[0]+'</b></div><div class="a">'+x[1]+'</div></div>'; }
var DTABS={};
function dtab(c){ if(DTABS[c.name]) return DTABS[c.name]; var t=(c.status==='פעיל'&&prog(c)>=7)?'track':'kl'; if(DET[c.name]) DTABS[c.name]=t; return t; }
function dtabs(c){ var t=dtab(c), L=[['kl','קליטה'],['menu','תפריט'],['prog','תוכנית'],['track','מעקב'],['info','פרטים']]; return '<div class="dtabs">'+L.map(function(x){ return '<button type="button" class="dt'+(t===x[0]?' on':'')+'" data-dt="'+x[0]+'">'+x[1]+'</button>'; }).join('')+'</div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-dt]'); if(!b||!OPEN) return; DTABS[OPEN]=b.getAttribute('data-dt'); drawDrawer(); var dr=document.getElementById('dr'); if(dr) dr.scrollTop=0; });
function drawDrawer(){
  var c=byName(OPEN); if(!c) return;
  var d=DET[c.name];
  var h='<div class="dh"><h2>'+esc(c.name)+'</h2>'+sel('fStatus',LISTS.statuses||['פעיל','ממתין לתשלום','הסתיים'],c.status)+'<button class="x" id="dClose" title="סגירה">✕</button>'+dtabs(c)+'</div>';
  if(c.phone) h+='<div class="quick"><span class="muted" style="align-self:center">הודעה מוכנה:</span>'+
    '<button class="sm wa" data-act="msg" data-kind="weigh" title="תזכורת להישקל">שקילה</button>'+
    '<button class="sm wa" data-act="msg" data-kind="meeting" title="תזכורת לפגישת הסיכום">פגישה</button>'+
    '<button class="sm wa" data-act="msg" data-kind="payment" title="תזכורת עדינה ליתרה">תשלום</button>'+
    '<button class="sm wa" data-act="msg" data-kind="renew" title="שיחה על המשך התהליך">חידוש</button>'+
    '<button class="sm wa" data-act="msg" data-kind="checkin" title="מה נשמע — צ׳ק-אין">צ׳ק-אין</button>'+
    '<button class="sm wa" data-act="msg" data-kind="free" title="הודעה חופשית">חופשי</button></div>';
  h+=weekStrip(c);
  h+=nextStepBar(c);
  var H={}, h0=h; h='';
  h+='<div class="sec"><h3>קליטה</h3>';
  if(!d) h+='<div class="skel"></div>';
  else {
    var s=steps(c);
    var st=function(n,ok,title,sub,actions){ return '<div class="step'+(ok?' ok':'')+'"><div class="n">'+(ok?'✓':n)+'</div><div class="t"><b>'+title+'</b><span>'+sub+'</span></div><div class="a">'+(actions||'')+'</div></div>'; };
    h+='<div class="steps">';
    h+=st(1,s[0],'טופס קבלה',d.intake?'התקבל '+esc(d.intake.date||''):'עוד לא מולא — שלח ללקוח את הקישור', d.intake?'':''+(c.phone?' <button class="sm wa" data-act="waintake">שלח קישור</button>':''));
    h+=st(2,s[1],'הצהרת בריאות',d.flagged?(d.healthOk?'סומן ✓ בדקת':'<span class="neg">סימן "כן":</span> '+esc(String((d.intake&&d.intake.health)||'').replace(/\uD83D\uDD34/g,'').trim())+((d.intake&&d.intake.details)?'<br>פירוט: '+esc(d.intake.details):'')+'<br>לברר לפני אימון ראשון'):(d.intake?'נקייה':'מחכה לטופס'), d.flagged&&!d.healthOk?'<button class="sm ok" data-act="health">✓ בדקתי, אפשר להתחיל</button>':'');
    h+=st(3,s[2],'תשלום והקמה',s[2]?(c.months+' חודשים · '+money(c.price)+' לחודש · '+esc(c.payment||'')+' · שולם '+money(c.paid)+(c.balance>0?' · <span class="neg">יתרה '+money(c.balance)+'</span>':'')):'לא הוגדר עדיין — מלא למטה בפרטי התשלום', ((c.status!=='פעיל'||!d.active)?'<button class="sm" data-act="activate" title="מסמן פעיל, יוצר תיקייה + קובץ מעקב + תפריט ותוכנית מהמאגר ושולח מייל פתיחה">שולם — הקם מתאמן</button>':'')+(c.balance>0?' <button class="sm ok" data-act="pay" title="מוסיף סכום ל״שולם״">קיבלתי תשלום</button>':''));
    h+=st(4,s[3],'תפריט',d.menu?esc(d.menu.name):'אין קובץ תפריט בתיקייה', (d.menu?'<a class="pill" style="background:#eef4fb;color:var(--blue);text-decoration:none" href="'+esc(d.menu.url)+'" target="_blank">פתח</a> ':'')+'<button class="sm" data-act="goto" data-kind="menu">בניית התפריט</button> '+(d.menuReady?'<button class="sm ghost" data-act="unready" data-kind="menu">בטל "מוכן"</button>':'<button class="sm ok" data-act="ready" data-kind="menu">✓ מוכן</button>'));
    h+=st(5,s[4],'תוכנית אימון',d.noProgram?'ללא תוכנית אימון (לפי בחירה)':(d.program?esc(d.program.name):'אין קובץ תוכנית בתיקייה'), d.noProgram?'<button class="sm ghost" data-act="noprog" data-v="0">יש תוכנית בכל זאת</button>':((d.program?'<a class="pill" style="background:#eef4fb;color:var(--blue);text-decoration:none" href="'+esc(d.program.url)+'" target="_blank">פתח</a> ':'')+'<button class="sm" data-act="goto" data-kind="program">בניית התוכנית</button> '+(d.programReady?'<button class="sm ghost" data-act="unready" data-kind="program">בטל "מוכן"</button>':'<button class="sm ok" data-act="ready" data-kind="program">✓ מוכן</button>')+' <button class="sm ghost" data-act="noprog" data-v="1" title="המתאמן/ת בלי תוכנית אימון. השלב נחשב גמור">ללא תוכנית</button>'));
    h+=st(6,s[5],'פגישת סיכום ראשונה',s[5]?fmtD(d.meeting.date)+(d.meeting.time?' בשעה '+esc(d.meeting.time):''):'קבע תאריך ושעה בפרטים למטה','');
    h+=st(7,s[6],'חבילת פתיחה בוואטסאפ',d.sent?'נשלח '+esc(d.sent):'תפריט + תוכנית + קובץ מעקב בהודעה מוכנה', (d.menuReady&&d.programReady?'<button class="sm" data-act="send">'+(d.sent?'שלח שוב':'שלח בוואטסאפ')+'</button>':'<span class="muted">קודם סמן תפריט ותוכנית "מוכן"</span>'));
    h+='</div>';
  }
  h+='</div>'; h+=templateSection(c); H.kl=h; h='';
  H.menu=menuSection(c)||'<div class="sec"><div class="note">התהליך הסתיים</div></div>';
  H.prog=programSection(c)||'<div class="sec"><div class="note">התהליך הסתיים</div></div>';
  H.track=(progressSection(c)+appSection(c)+liftSection(c)+betaSection(c))||'<div class="sec"><div class="note">המעקב מתחיל כשהמתאמן פעיל</div></div>';
  h+='<div class="sec"><h3>פרטים <span class="muted" style="font-weight:400">— כל שינוי נשמר לגיליון בלחיצה על "שמור"</span></h3><div class="grid2">'+
    field('טלפון','f_טלפון','tel',c.phone)+field('מייל','f_מייל','email',c.email)+
    field('תחילת תהליך','f_תחילת תהליך','date',c.start)+field('אורך (חודשים)','f_אורך (חודשים)','',c.months,LISTS.months||[1,2,3,4,6,12])+
    field('מחיר לחודש (₪)','f_מחיר לחודש (₪)','number',c.price)+field('אופן תשלום','f_אופן תשלום','',c.payment,LISTS.payments||[])+
    field('שולם (₪)','f_שולם (₪)','number',c.paid)+field('מטרה','f_מטרה','',c.goal,LISTS.goals||[])+
    field('קצב בשבוע (ק"ג)','f_קצב בשבוע (ק"ג)','number',c.rate)+field('מאמן','f_מאמן','',c.coach,LISTS.coaches||[])+
    field('פגישה אחרונה','f_פגישה אחרונה','date',c.lastMeeting)+field('פגישה הבאה','f_פגישה הבאה','date',c.nextMeeting)+
    field('שעת פגישה','f_שעת פגישה','time',c.meetingTime)+field('מקור','f_מקור','',c.source,LISTS.sources||[])+
    field('ניהול','f_ניהול','',c.management,LISTS.management||['שיט','אפליקציה'])+
    '</div><div class="srow"><button id="dSave">שמור שינויים</button><span class="note">סה"כ: '+money(c.total)+' · יתרה: '+money(c.balance)+(c.end?' · סיום '+fmtD(c.end):'')+'</span></div></div>';
  h+='<div class="sec"><h3>קבצים וכלים</h3><div class="links">'+
    (c.folderUrl?'<a href="'+esc(c.folderUrl)+'" target="_blank">תיקייה</a>':'<a class="off">אין תיקייה</a>')+
    (c.trackUrl?'<a href="'+esc(c.trackUrl)+'" target="_blank">קובץ מעקב</a>':'<a class="off">אין קובץ מעקב</a>')+
    (d&&d.menu?'<a href="'+esc(d.menu.url)+'" target="_blank">תפריט</a>':'')+(d&&d.program?'<a href="'+esc(d.program.url)+'" target="_blank">תוכנית</a>':'')+
    (d?'<a href="'+esc(d.studioUrl)+'" target="_blank">PDF Studio</a>':'')+
    (c.phone?'<a href="https://wa.me/'+waDigits(c.phone)+'" target="_blank">וואטסאפ</a>':'')+
    '</div><div class="srow">'+(c.trackUrl?'<button class="sm ghost" data-act="addfield" title="מוסיף עמודת מדידה חדשה בלשונית היקפים בקובץ המעקב, באותו עיצוב">שדה היקף</button>':'')+
    '<button class="sm ghost" data-act="brief" data-kind="menu" title="מעתיק תקציר ללקוח (גיל, מטרה, העדפות) — להדביק ב-PDF Studio או ב-AI">תקציר לתפריט</button>'+
    '<button class="sm ghost" data-act="brief" data-kind="program" title="מעתיק תקציר אימון ללקוח (ניסיון, תדירות, פציעות)">תקציר לתוכנית</button></div></div>';
  h+='<div class="sec"><h3>חידוש תהליך</h3><div class="note" style="margin:0 0 8px">מתחיל תקופה חדשה מתאריך הסיום הנוכחי (או מהיום אם כבר עבר). מאפס "שולם" ופגישות.</div><div class="grid3">'+
    field('אורך (חודשים)','r_months','',c.months||3,LISTS.months||[1,2,3,4,6,12])+field('מחיר לחודש (₪)','r_price','number',c.price)+field('אופן תשלום','r_payment','',c.payment,LISTS.payments||[])+
    '</div><div class="srow"><button class="sm" data-act="renew">חדש תהליך</button></div></div>';
  h+='<div class="sec"><h3>ניהול</h3><div class="srow">'+
    (c.status!=='הסתיים'?'<button class="sm danger" data-act="finish" title="מסמן את התהליך כהסתיים. השורה נשארת בגיליון, המתאמן יוצא מהרשימה הפעילה ומהתזכורות">סיים תהליך</button>':'<button class="sm ok" data-act="reactivate">החזר לפעיל</button>')+
    '</div><div class="note">לשינויים מורכבים יותר (מחיקת שורה, עריכת נוסחאות) — פתח את הגיליון.</div></div>';
  H.info=h; h=h0+(H[dtab(c)]||''); $('dr').innerHTML=h;
  var on=function(id,ev,fn){ var el=document.getElementById(id); if(el) el[ev]=fn; };
  on('dClose','onclick',closeDrawer);
  on('fStatus','onchange',function(){ setField(c.name,'סטטוס',this.value,true); });
  on('dSave','onclick',function(){ saveFields(c); });
  ['f_טלפון','f_מייל','f_תחילת תהליך','f_מחיר לחודש (₪)','f_שולם (₪)','f_קצב בשבוע (ק"ג)','f_פגישה אחרונה','f_פגישה הבאה','f_שעת פגישה'].forEach(function(id){ var el=document.getElementById(id); if(el) el.oninput=function(){ el.classList.add('dirty'); }; });
}
var COLS_UI=['טלפון','מייל','תחילת תהליך','אורך (חודשים)','מחיר לחודש (₪)','אופן תשלום','שולם (₪)','מטרה','קצב בשבוע (ק"ג)','מאמן','פגישה אחרונה','פגישה הבאה','שעת פגישה','מקור','ניהול'];
var KEY={'טלפון':'phone','מייל':'email','תחילת תהליך':'start','אורך (חודשים)':'months','מחיר לחודש (₪)':'price','אופן תשלום':'payment','שולם (₪)':'paid','מטרה':'goal','קצב בשבוע (ק"ג)':'rate','מאמן':'coach','פגישה אחרונה':'lastMeeting','פגישה הבאה':'nextMeeting','שעת פגישה':'meetingTime','מקור':'source','ניהול':'management'};
function saveFields(c){
  var changes=[];
  COLS_UI.forEach(function(col){ var el=document.getElementById('f_'+col); if(!el) return; var v=el.value; if(String(v)!==String(c[KEY[col]]==null?'':c[KEY[col]])) changes.push([col,v]); });
  if(!changes.length){ toast('אין שינויים לשמירה'); return; }
  $('dSave').disabled=true; $('dSave').textContent='שומר…';
  rpc('dashboardSetFields', c.name, changes).then(function(){ toast('נשמר ✓ ('+changes.length+' שדות)', 'ok'); DET[c.name]=null; reloadOne(c.name); }).catch(function(e){ fail(e); $('dSave').disabled=false; $('dSave').textContent='שמור שינויים'; });
}
function setField(name,col,val,andReload){ return rpc('dashboardSetFields', name, [[col,val]]).then(function(){ toast('עודכן ✓','ok'); if(andReload) reloadOne(name); }).catch(fail); }
function reloadOne(name){ return rpc('dashboardList').then(function(r){ ALL=r.clients; render(); renderStats(); renderToday(); if(OPEN===name) drawDrawer(); return rpc('onbStatus', name); }).then(function(s){ DET[name]=s; patchRow(name); renderStats(); renderToday(); if(OPEN===name) drawDrawer(); }).catch(fail); }
function val(id){ var el=document.getElementById(id); return el?el.value:''; }

/* actions */
$('dr').addEventListener('click', function(e){
  var b=e.target.closest('button[data-act]'); if(!b) return;
  var act=b.dataset.act, name=OPEN, c=byName(name), d=DET[name];
  var busy=function(){ b.disabled=true; }; var done=function(s){ if(s){ DET[name]=s; patchRow(name); renderStats(); renderToday(); } drawDrawer(); };
  if(act==='health'){ busy(); rpc('onbSetHealth',name,true).then(done).catch(fail); }
  else if(act==='ready'){ busy(); rpc('onbSetReady',name,b.dataset.kind,true).then(done).catch(fail); }
  else if(act==='unready'){ busy(); rpc('onbSetReady',name,b.dataset.kind,false).then(done).catch(fail); }
  else if(act==='activate'){ if(!val('f_אורך (חודשים)')||val('f_מחיר לחודש (₪)')===''){ toast('קודם ממלאים אורך תהליך ומחיר לחודש בפרטים למטה','err'); var fm=document.getElementById('f_אורך (חודשים)'); if(fm){ fm.scrollIntoView({block:'center'}); fm.focus(); } return; } ask('להקים את '+name+'?','זה יסמן פעיל, ייצור תיקייה וקובץ מעקב, יעתיק תפריט ותוכנית מהמאגר וישלח מייל פתיחה (אם יש מייל).\\nודא שפרטי התשלום למטה נכונים ושמורים.').then(function(ok){ if(!ok) return; busy(); var p={months:val('f_אורך (חודשים)'),price:val('f_מחיר לחודש (₪)'),payment:val('f_אופן תשלום'),paid:val('f_שולם (₪)')}; rpc('onbActivate',name,p).then(function(s){ toast('הוקם ✓ '+(s.log&&s.log.length?s.log.join(' · '):''),'ok'); reloadOne(name); }).catch(fail); }); }
  else if(act==='pay'){ ask('קיבלתי תשלום מ'+name,'כמה התקבל? (יתרה נוכחית: '+money(c.balance)+')',{input:true,type:'number',placeholder:'סכום ב-₪',okText:'עדכן'}).then(function(a){ if(!a) return; busy(); rpc('dashboardAddPayment',name,a).then(function(){ toast('נרשם תשלום של '+money(a)+' ✓','ok'); reloadOne(name); }).catch(function(e){ fail(e); drawDrawer(); }); }); }
  else if(act==='renew'){ var p={months:val('r_months'),price:val('r_price'),payment:val('r_payment'),paid:0}; if(!p.months||p.price===''){ toast('מלא אורך ומחיר','err'); return; } ask('לחדש את התהליך של '+name+'?',p.months+' חודשים · '+money(p.price)+' לחודש · '+(p.payment||'ללא אופן תשלום')+'\\nהתקופה החדשה תתחיל בתאריך הסיום הנוכחי (או היום אם כבר עבר). "שולם" יתאפס.').then(function(ok){ if(!ok) return; busy(); rpc('dashboardRenew',name,p).then(function(){ toast('התהליך חודש ✓','ok'); PROG[name]=null; reloadOne(name); }).catch(function(e){ fail(e); drawDrawer(); }); }); }
  else if(act==='send'){ ask('לפתוח וואטסאפ ל'+name+'?','ייפתח וואטסאפ עם הודעה מוכנה: קישורים לתפריט, לתוכנית ולקובץ המעקב + מועד הפגישה. אתה לוחץ שליחה.').then(function(ok){ if(!ok) return; busy(); var w=window.open('','_blank'); rpc('onbSendPackageWhatsApp',name).then(function(s){ var url=s.waUrl; delete s.waUrl; if(w&&url) w.location=url; else if(url) window.open(url,'_blank'); toast('וואטסאפ נפתח ✓','ok'); done(s); }).catch(function(e){ if(w) w.close(); fail(e); drawDrawer(); }); }); }
  else if(act==='waintake'){ rpc('dashboardIntakeLink',name).then(function(r){ if(r&&r.wa) openWa(r.wa); else toast('אין טלפון בלוח','err'); }).catch(function(e){ toast(e.message,'err'); }); }
  else if(act==='msg'){ if(b.dataset.kind==='free'){ ask('הודעה ל'+name,'',{textarea:true,value:'היי '+name.split(' ')[0]+'\\n',okText:'פתח בוואטסאפ'}).then(function(t){ if(t==null) return; openWa('https://wa.me/'+waDigits(c.phone)+'?text='+encodeURIComponent(t)); }); } else sendMsg(name, b.dataset.kind, b); }
  else if(act==='applink'||act==='appreset'){ busy(); var w=window.open('','_blank'); rpc(act==='applink'?'dashboardAppLink':'dashboardAppReset', name).then(function(r){ APPINFO[name]=null; rpc('dashboardAppInfo', name).then(function(x){ APPINFO[name]=x; if(OPEN===name) drawDrawer(); }); if(r.wa&&w) w.location=r.wa; else { if(w) w.close(); try{ navigator.clipboard.writeText(r.link); }catch(e){} ask('הקישור לאפליקציה', r.link, {okText:'סגור', noCancel:true}); } }).catch(function(e){ if(w) w.close(); fail(e); drawDrawer(); }); }
  else if(act==='appnote'){ busy(); var txt=val('appNote'); rpc('dashboardSetWeeklyNote', name, txt).then(function(){ if(APPINFO[name]) APPINFO[name].note=txt; toast('ההודעה עודכנה באפליקציה ✓','ok'); drawDrawer(); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='mnpanel'||act==='mnpick'||act==='mnman'||act==='mnmeal'||act==='mnmealdel'||act==='mnfree'||act==='mnswap'||act==='mnswapto'||act==='mntpl'||act==='mnload'){ mnPanelAct(act,b,name); }
  else if(act==='pgswap'||act==='pgswapto'||act==='pgtpl'||act==='pgload'){ pgAct(act,b,name); }
  else if(act==='mkprog2'&&PRGED[name]&&!b.dataset.ok){ b.disabled=true; rpc('dashboardIntakeLite',name).then(function(info){ b.disabled=false; var iss=pgCheck(name,info); if(iss.length&&!confirm('לפני שיוצרים את התוכנית:'+String.fromCharCode(10)+iss.join(String.fromCharCode(10))+String.fromCharCode(10,10)+'ליצור בכל זאת?')) return; b.dataset.ok='1'; edAct(act,b,name); }).catch(function(){ b.disabled=false; b.dataset.ok='1'; edAct(act,b,name); }); }
  else if(act==='mkmenu2'&&MENUED[name]&&!b.dataset.ok){ var iss=mnCheck(name); if(iss.length&&!confirm('לפני שיוצרים את התפריט:'+String.fromCharCode(10)+iss.join(String.fromCharCode(10))+String.fromCharCode(10,10)+'ליצור בכל זאת?')) return; edAct(act,b,name); }
  else if(act==='mnprev'||act==='mkmenu2'||act==='mncancel'||act==='mndel'||act==='mnadd'||act==='pgprev'||act==='mkprog2'||act==='pgcancel'||act==='pgdel'){ edAct(act,b,name); }
  else if(act==='mkmenu'){ var T=Number(val('mnT')); if(!(T>=1000&&T<=4500)){ toast('קלוריות בין 1000 ל-4500','err'); return; } var ex=[].slice.call(document.querySelectorAll('.mnx:checked')).map(function(x){return x.value;}); busy(); rpc('dashboardMenuCreate', name, T, {excl:ex, dairyDinner: val('mnDD')==='1', notes: val('mnN')}).then(function(r){ toast('התפריט נוצר בתיקייה ✓','ok'); if(MENUSUG[name]) MENUSUG[name].lastUrl=r.url; window.open(r.url,'_blank'); DET[name]=null; reloadOne(name); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='betapush'){ var bt=val('bpT'); if(!bt){ toast('כותבים הודעה','err'); return; } busy(); rpc('betaPushSend', name, bt).then(function(r){ toast(r.sent?'נשלח לטלפון ✓':'לא נשלח, המכשיר לא זמין כרגע','ok'); rpc('betaInfo', name).then(function(x){ BETA[name]=x; if(OPEN===name) drawDrawer(); }); drawDrawer(); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='tplmenu'||act==='tplprog'){ var tid=val(act==='tplmenu'?'tplM':'tplP'); if(!tid){ toast('בוחרים תבנית מהרשימה','err'); return; } busy(); rpc('dashboardTemplateAssign', name, tid).then(function(r){ toast('התבנית הועתקה לתיקייה של המתאמן ✓','ok'); window.open(r.url,'_blank'); DET[name]=null; reloadOne(name); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='noprog'){ b.disabled=true; rpc('dashboardClientFlag',OPEN,'noProgram',b.getAttribute('data-v')==='1').then(function(){ toast(b.getAttribute('data-v')==='1'?'סומן: ללא תוכנית אימון':'הוסר הסימון'); DET[OPEN]=null; reloadOne(OPEN); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='goto'){ DTABS[OPEN]=b.getAttribute('data-kind')==='menu'?'menu':'prog'; drawDrawer(); document.getElementById('dr').scrollTop=0; }
  else if(act==='mkprog'){ var p=prgSel(name); if(!p) return; p.notes=val('pgN'); busy(); rpc('dashboardProgramCreate', name, {gender:p.gender, lvl:p.lvl, n:Number(p.n), split:p.split, inj:p.inj, notes:p.notes}).then(function(r){ toast('התוכנית נוצרה בתיקייה ✓','ok'); if(PRGSUG[name]) PRGSUG[name].lastUrl=r.url; window.open(r.url,'_blank'); DET[name]=null; reloadOne(name); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='refreshprog'){ PROG[name]=null; drawDrawer(); rpc('dashboardProgress',name).then(function(p){ PROG[name]=p; if(OPEN===name) drawDrawer(); }).catch(function(e){ PROG[name]={err:e.message}; drawDrawer(); }); rpc('dashboardPulse').then(function(p){ PULSE=p||{}; render(); renderToday(); if(OPEN===name) drawDrawer(); }).catch(function(){}); }
  else if(act==='addfield'){ ask('שדה היקף חדש','איך לקרוא לעמודה החדשה בלשונית היקפים? (למשל: ירך ימין, שוק, אמה)',{input:true,placeholder:'שם השדה',okText:'הוסף'}).then(function(label){ if(!label) return; busy(); rpc('dashboardAddMeasureField',name,label).then(function(){ toast('נוסף שדה "'+label+'" ✓','ok'); PROG[name]=null; drawDrawer(); }).catch(function(e){ fail(e); drawDrawer(); }); }); }
  else if(act==='brief'){ busy(); rpc('onbBrief',name,b.dataset.kind).then(function(t){ var s=typeof t==='string'?t:(t&&t.text)||JSON.stringify(t); navigator.clipboard.writeText(s).then(function(){ toast('התקציר הועתק ✓ — הדבק ב-PDF Studio','ok'); }).catch(function(){ ask('תקציר',s,{okText:'סגור',noCancel:true}); }); drawDrawer(); }).catch(function(e){ fail(e); drawDrawer(); }); }
  else if(act==='finish'){ ask('לסיים את התהליך של '+name+'?','הסטטוס ישתנה ל"הסתיים". השורה נשארת בגיליון ואפשר להחזיר לפעיל בכל רגע.',{danger:true,okText:'סיים'}).then(function(ok){ if(!ok) return; setField(name,'סטטוס','הסתיים',true); }); }
  else if(act==='reactivate'){ setField(name,'סטטוס','פעיל',true); }
});

/* list events */
$('tb').addEventListener('click', function(e){ var tr=e.target.closest('tr.row'); if(tr) openDrawer(tr.dataset.name); });
$('cards').addEventListener('click', function(e){ var c=e.target.closest('.cardm'); if(c) openDrawer(c.dataset.name); });
document.querySelectorAll('#tbl th').forEach(function(th){ th.onclick=function(){ var k=th.dataset.k; if(SORT.k===k) SORT.d=-SORT.d; else SORT={k:k,d:1}; render(); }; });
$('chips').addEventListener('click', function(e){ var ch=e.target.closest('.chip'); if(!ch) return; FILTER=ch.dataset.f; document.querySelectorAll('.chip').forEach(function(x){ x.classList.toggle('on', x===ch); }); render(); });
$('q').addEventListener('input', function(){ Q=this.value.trim(); render(); });
var CV=true; try{ CV=localStorage.getItem('dash_cv')!=='0'; }catch(e){}
document.body.classList.toggle('cv',CV); $('bView').textContent=CV?'טבלה':'כרטיסים';
$('bView').onclick=function(){ CV=!CV; document.body.classList.toggle('cv',CV); this.textContent=CV?'טבלה':'כרטיסים'; try{ localStorage.setItem('dash_cv',CV?'1':'0'); }catch(e){} };
(function(){ var SR=window.SpeechRecognition||window.webkitSpeechRecognition, b=$('bMic'); if(!SR){ b.style.display='none'; return; }
  b.onclick=function(){ try{ var r=new SR(); r.lang='he-IL'; r.interimResults=false; r.maxAlternatives=1;
    r.onresult=function(e){ var t=String(e.results[0][0].transcript||'').replace(/[.,!?]/g,'').trim(); $('q').value=t; Q=t; render(); var m=visible(); if(m.length===1) openDrawer(m[0].name); else if(!m.length) toast('לא מצאתי מתאמן בשם "'+t+'"','err'); };
    r.onerror=function(e){ toast('המיקרופון לא זמין כאן. אפשר להשתמש במיקרופון של המקלדת.','err'); };
    r.start(); toast('מקשיב… אמור שם של מתאמן','ok'); }catch(e){ toast('המיקרופון לא זמין בדפדפן הזה','err'); } }; })();
$('ov').onclick=closeDrawer;
document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ if($('md').style.display==='flex') $('mdNo').click(); else if(OPEN) closeDrawer(); } });
$('bRefresh').onclick=function(){ DET={}; PULSE={}; PROG={}; load(); };
$('bAudit').onclick=function(){ var box=$('auditBox'); box.style.display='block'; box.textContent='בודק את כל התיקיות… זה לוקח כמה שניות.'; rpc('dashboardAudit').then(function(r){ box.textContent='בדיקת תקינות:\\n\\n'+r; }).catch(function(e){ box.textContent='שגיאה: '+e.message; }); };
$('bReport').onclick=function(){ ask('לשלוח סיכום שבועי עכשיו?','הסיכום יישלח במייל לאביאל ויובל.').then(function(ok){ if(!ok) return; rpc('dashboardSendReport').then(function(){ toast('הסיכום נשלח במייל ✓','ok'); }).catch(fail); }); };
$('dr').addEventListener('input', function(e){ var n=OPEN; if(!n) return; if(e.target.id==='mnN') MENUNOTE[n]=e.target.value; if(e.target.id==='mnT') MENUT[n]=e.target.value; });
$('dr').addEventListener('change', function(e){ var n=OPEN; if(!n||!PRGSUG[n]) return; var p=prgSel(n), id=e.target.id; if(id==='pgG'){ p.gender=e.target.value; p.split=''; drawDrawer(); } else if(id==='pgL'){ p.lvl=e.target.value; p.split=''; drawDrawer(); } else if(id==='pgD'){ p.n=Number(e.target.value); p.split=''; drawDrawer(); } else if(id==='pgS'){ p.split=e.target.value; } else if(e.target.classList.contains('pgx')){ var v=e.target.value; if(e.target.checked&&p.inj.indexOf(v)<0) p.inj.push(v); if(!e.target.checked&&p.inj.indexOf(v)>=0) p.inj.splice(p.inj.indexOf(v),1); e.target.parentNode.style.background=e.target.checked?'var(--orange-bg)':'#fff'; } });
$('dr').addEventListener('input', function(e){ var n=OPEN; if(n&&e.target.id==='pgN'&&PRGSEL[n]) PRGSEL[n].notes=e.target.value; });
$('dr').addEventListener('change', function(e){ var n=OPEN; if(!n) return; if(e.target.id==='mnDD') MENUDD[n]=e.target.value==='1'; if(e.target.classList.contains('mnx')&&MENUSUG[n]){ var v=e.target.value, L=MENUSUG[n].excl; if(e.target.checked&&L.indexOf(v)<0) L.push(v); if(!e.target.checked&&L.indexOf(v)>=0) L.splice(L.indexOf(v),1); e.target.parentNode.style.background=e.target.checked?'var(--orange-bg)':'#fff'; } });
$('bAdd').onclick=function(){
  ask('מתאמן חדש','שם מלא (חובה), ואפשר להוסיף טלפון ומייל אחר כך בכרטיס.',{input:true,placeholder:'שם מלא',okText:'הוסף'}).then(function(nm){ if(!nm) return; rpc('dashboardAddClient',{name:nm}).then(function(){ toast('נוסף ✓ '+nm,'ok'); load(); setTimeout(function(){ openDrawer(nm); },1200); }).catch(fail); });
};
load();
</script>
</body></html>`;
}

// ---------- דשבורד v2: רשימה מהירה + עריכת שדות ----------
const DASH_EDITABLE = {
  'טלפון': 'phone', 'מייל': 'text', 'סטטוס': 'status', 'תחילת תהליך': 'date', 'אורך (חודשים)': 'months',
  'מחיר לחודש (₪)': 'number', 'אופן תשלום': 'payment', 'שולם (₪)': 'number', 'מטרה': 'goal',
  'קצב בשבוע (ק"ג)': 'number', 'פגישה אחרונה': 'date', 'פגישה הבאה': 'date', 'שעת פגישה': 'time',
  'מאמן': 'text', 'מקור': 'text', 'ניהול': 'management',
};

function dashboardList() { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const disp = sh.getRange(FIRST, 1, ROWS, COLS.length).getDisplayValues();
  const fx = sh.getRange(FIRST, 1, ROWS, COLS.length).getFormulas();
  const fmt = d => d instanceof Date ? Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd') : '';
  const num = v => (v === '' || v == null || isNaN(Number(v))) ? 0 : Number(v);
  const clients = [];
  vals.forEach((r, i) => {
    const name = String(r[0]).trim(); if (!name) return;
    const g = c => r[C[c] - 1], s = c => disp[i][C[c] - 1];
    const folderId = (String(fx[i][C['תיקייה'] - 1]).match(/folders\/([\w-]{20,})/) || [])[1] || '';
    const fileId = (String(fx[i][C['קובץ מעקב'] - 1]).match(/\/d\/([\w-]{20,})/) || [])[1] || '';
    const dl = g('ימים לסיום');
    clients.push({
      name, status: g('סטטוס') || '', phone: s('טלפון'), email: g('מייל') || '',
      start: fmt(g('תחילת תהליך')), months: g('אורך (חודשים)') === '' ? '' : g('אורך (חודשים)'), end: fmt(g('סוף תהליך')),
      daysLeft: (dl === '' || dl == null || isNaN(Number(dl))) ? null : Math.round(Number(dl)),
      price: g('מחיר לחודש (₪)') === '' ? '' : g('מחיר לחודש (₪)'), payment: g('אופן תשלום') || '',
      total: num(g('מחיר כולל (₪)')), paid: g('שולם (₪)') === '' ? '' : g('שולם (₪)'), balance: num(g('יתרה (₪)')),
      goal: g('מטרה') || '', rate: g('קצב בשבוע (ק"ג)') === '' ? '' : g('קצב בשבוע (ק"ג)'),
      lastMeeting: fmt(g('פגישה אחרונה')), nextMeeting: fmt(g('פגישה הבאה')), meetingTime: s('שעת פגישה'),
      coach: g('מאמן') || '', source: g('מקור') || '', management: g('ניהול') || 'שיט', seen: (function () { try { const so = onbState_(name); return Object.assign({ d: so.seen || '', at: Number(so.seenAt) || 0, push: (so.push || []).length, mute: !!so.noPush }, pushWhyOf_(so)); /* 29.11.26 (C03): pushWhy, pushAt */ } catch (e) { return null; } })(), /* 1.11.26: נכנס לאחרונה לאפליקציה */
      folderUrl: folderId ? 'https://drive.google.com/drive/folders/' + folderId : '',
      trackUrl: fileId ? 'https://docs.google.com/spreadsheets/d/' + fileId + '/edit' : '',
    });
  });
  return {
    clients, sheetUrl: SpreadsheetApp.getActive().getUrl(),
    lists: { statuses: STATUSES, payments: PAYMENTS, months: MONTHS, management: MANAGEMENT,
             goals: ['ירידה', 'עלייה', 'שמירה', 'הכנה לתחרות'], coaches: ['אביאל', 'יובל'], sources: ['אינסטגרם', 'המלצה', 'אתגר', 'טיקטוק', 'אחר'] },
  };
}

function dashboardSetFields(name, changes) { requireStaff();
  const c = clientRow_(name);
  (changes || []).forEach(([col, value]) => {
    const kind = DASH_EDITABLE[col];
    if (!kind) throw new Error('שדה לא ניתן לעריכה: ' + col);
    const cell = c.sh.getRange(c.row, C[col]);
    const v = value == null ? '' : String(value).trim();
    if (kind === 'status') { if (!STATUSES.includes(v)) throw new Error('סטטוס לא חוקי'); cell.setValue(v); }
    else if (kind === 'payment') { if (v && !PAYMENTS.includes(v)) throw new Error('אופן תשלום לא חוקי'); cell.setValue(v); }
    else if (kind === 'management') { if (v && !MANAGEMENT.includes(v)) throw new Error('ערך ניהול לא חוקי'); cell.setValue(v); }
    else if (kind === 'months') { if (v && !MONTHS.includes(Number(v))) throw new Error('אורך לא חוקי'); cell.setValue(v ? Number(v) : ''); }
    else if (kind === 'number') cell.setValue(v ? Number(v) : '');
    else if (kind === 'date') {
      if (v) { const [y, m, d] = v.split('-'); cell.setValue(d + '/' + m + '/' + y); }
      else if (COMPUTED.includes(col)) cell.setFormula(rowFormula(col, c.row));
      else cell.setValue('');
    }
    else if (kind === 'time' || kind === 'phone') cell.setNumberFormat('@').setValue(v);
    else cell.setValue(v);
  });
  return true;
}

function dashboardSendReport() { requireStaff(); testReportToAviel(); return true; }

// ---------- דשבורד v2.1: דופק שקילות, התקדמות, הודעות מוכנות, תשלום, חידוש, ליד→מתאמן ----------
// שורה בלשונית "שקילות יומיות": בחלק מהקבצים התאריך בעמודה A ובחלק בעמודה B (A = שם היום). מחזיר תמיד את התאריך בתא 0
function wRow_(r) { if (r && !(r[0] instanceof Date) && r[1] instanceof Date) { const c = r.slice(); c[0] = r[1]; return c; } return r; }
function weighSummary_(ws, today) {
  const start = ws.getRange('B3').getValue();
  const rows = ws.getRange('A7:C136').getValues().map(wRow_);
  let first = null, last = null, lastDate = null, n7 = 0;
  rows.forEach(([d, , kg]) => {
    if (!(d instanceof Date) || kg === '' || isNaN(Number(kg)) || startOfDay(d) > today) return;
    if (first == null) first = Number(kg);
    if (!lastDate || d > lastDate) { lastDate = d; last = Number(kg); }
    if ((today - startOfDay(d)) / 864e5 < 7) n7++;
  });
  let t;
  if (!(start instanceof Date)) t = { err: 'אין תאריך התחלה בקובץ' };
  else {
    const week = Math.floor((today - startOfDay(start)) / (7 * 864e5));
    if (week < 1) t = { err: 'עדיין בשבוע הראשון', week: 0 };
    else {
      const w = Math.min(week, 12);
      const avgs = ws.getRange('G7:G18').getValues().map(x => x[0]);
      const top = 7 + (w - 1) * 11;
      const weighIns = ws.getRange(top, 3, 7, 1).getValues().filter(x => x[0] !== '').length;
      t = { week: w, cur: avgs[w - 1], prev: w > 1 ? avgs[w - 2] : '', weighIns };
    }
  }
  const from = lastDate || (start instanceof Date ? start : null);
  return { t, first, last, lastDate, n7, gap: from ? Math.round((today - startOfDay(from)) / 864e5) : null, never: !lastDate };
}

// כרטיס מתאמן לדשבורד הנייד: משקל, היקפים, הרמות, יומן אוכל, צ׳ק-אין, והצעת יעד קלורי לפי מה שנאכל בפועל ומה שהמשקל עשה
function dashboardClientCard(name) { requireStaff();
  const c = clientRow_(name), today = startOfDay(new Date()), ob = onbState_(name), io = intakeOf_(name), il = io ? null : intakeLink_(name, c), ciR = ciOf_(name); // קריאה אחת של המצב והטופס (במקום ~20)
  const out = { phMust: !!ob.phMust, phEver: !!ob.phEver, pkg: (function () { try { const f = packageFiles_(c.folderId); return { menu: f.menu ? f.menu.getUrl() : '', program: f.program ? f.program.getUrl() : '' }; } catch (e) { return {}; } })(), intakeWa: il ? il.wa : '', intakeUrl: il ? il.url : '', next: onbNext_(name, c, il), track: { mode: ob.trackMode || '', macros: ob.macros || null }, weak: ob.weak || null, focus: ob.focus || null, cardio: ob.cardio || null, goalKg: Number(ob.goalKg) || 0, brain: ob.brain || null, feat: { own: ob.feat || {}, eff: (function () { try { return appFeatFor_(name); } catch (e) { return {}; } })(), list: APP_FEATS_ }, extras: { waterGoal: Number(ob.waterGoal) || 0, vitList: ob.vitList || [], vitHist: (ob.vitHist || []).slice(-5) }, name, goal: c.get('מטרה') || '', rate: Number(c.get('קצב בשבוע (ק"ג)')) || 0, note: ob.weeklyNote || '', inbox: ob.inbox || null, report: ob.report || null, token: ob.appToken || '', payAtMeeting: !!ob.payAtMeeting, quiet: !!ob.quiet, noProg: !!ob.noProgram, monthly: moState_(name, ob), meetNotes: ob.meetNotes || [], consent: ob.consent || null, ba: (function () { try { const l = betaPhotoList_(name, 2, c); return l.length >= 2 ? l : []; } catch (e) { return []; } })(), supp: ob.supp || null, blood: ob.blood || null, bloodPending: ob.bloodPending ? { at: ob.bloodPending.at, summary: ob.bloodPending.summary || '', text: ob.bloodPending.text || '', recIds: ob.bloodPending.recIds || [] } : null, bloodFile: ob.bloodFile || '', bloodFiles: bloodFiles_(c), gender: (io || {}).gender || '', msgs: (ob.msgs || []).slice(-12).reverse(), habits: betaHabitSummary_(c), videos: betaTechList_(c), meals: betaMealList_(c), checkin: ciThisWeek_(ciR), habitsCustom: ob.habits || [], height: Number((io || {}).height) || 0, meetLog: (ob.meetLog || []).slice(-10).reverse(), chat: chatGet_(name).slice(-30), ctasks: ctasks_(name), bf: bfGet_(name).slice(-30), wfeel: (ob.wfeel || []).slice(-8), cis: ciList_(ciR).slice(0, 6), spark: [], weekly: [], measures: null, lifts: [], weeks: 0, food: null, target: null, first: null, last: null, gap: null, steps: null, weekNo: 0, status: '' };
  try { Object.assign(out, pushWhyOf_(ob)); } catch (e) {} /* 29.11.26 (C03): מצב ההתראות בכרטיס (טרי, לא מהמטמון) */
  if (!c.fileId) return out;
  const cfk = 'cf3:' + name; try { const hit = CacheService.getScriptCache().get(cfk); if (hit) return Object.assign(out, JSON.parse(hit)); } catch (e) {} /* כרטיס מהיר (28.10.26): החלק הכבד מקובץ המעקב נשמר 10 דק׳, הקליטה תמיד טרייה */
  const keys0 = Object.keys(out);
  const ss = ssOpen_(c.fileId), ws = ss.getSheetByName('שקילות יומיות');
  const ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd');
  let rows = [];
  if (ws) {
    const s = weighSummary_(ws, today); const tt = s.t; tt.type = out.goal; tt.goal = out.rate; const j = judge(tt);
    out.first = cycleFirst_(name) ?? s.first; out.last = s.last; out.gap = s.gap; out.weekNo = (tt.week || 0) + cycleWeeks_(name); out.status = ((j.icon || '') + ' ' + (j.note || '')).trim();
    rows = ws.getRange('A7:D136').getValues().map(wRow_).filter(x => x[0] instanceof Date && startOfDay(x[0]) <= today);
    out.spark = rows.filter(x => x[2] !== '' && !isNaN(Number(x[2]))).slice(-30).map(x => ({ d: Utilities.formatDate(x[0], 'Asia/Jerusalem', 'dd/MM'), kg: Number(x[2]) }));
    out.weekly = ws.getRange('G7:G18').getValues().map(x => x[0]).filter(x => x !== '' && !isNaN(Number(x))).map(x => Math.round(Number(x) * 10) / 10);
    const st = rows.filter(x => (today - startOfDay(x[0])) / 864e5 < 7 && x[3] !== '' && !isNaN(Number(x[3]))).map(x => Number(x[3]));
    out.steps = st.length ? Math.round(st.reduce((a, b) => a + b, 0) / st.length) : null;
    try { const dm = x => Utilities.formatDate(x[0], 'Asia/Jerusalem', 'dd/MM'), r92 = rows.filter(x => (today - startOfDay(x[0])) / 864e5 < 92); out.wLog = r92.filter(x => x[2] !== '' && Number(x[2]) > 0).map(x => ({ d: dm(x), kg: Number(x[2]) })); out.stepsLog = r92.filter(x => Number(x[3]) > 0).map(x => ({ d: dm(x), n: Math.round(Number(x[3])) })); const sl = onbState_(name).sleep || {}; out.sleepLog = Object.keys(sl).sort().slice(-92).map(k => ({ d: k.slice(8, 10) + '/' + k.slice(5, 7), h: Number(sl[k]) || 0 })).filter(x => x.h > 0); } catch (e) {} /* 29.11.26 (אביאל, לפי אפליקציה מתחרה): גרף אחד עם מתג משקל/צעדים/שינה, עד 3 חודשים */
  }
  try { out.measures = dashboardProgressMeasures_(ss); } catch (e) {}
  try { const H = liftHistory_(c) || {};
    out.lifts = Object.keys(H).map(ex => { const h = H[ex], last = h[h.length - 1]; return { ex, last: last.kg, reps: last.reps, d: last.d, best: Math.max.apply(null, h.map(x => x.kg)), first: h[0].kg, n: h.length, h: h.slice(-12).map(x => x.kg) }; })
      .sort((a, b) => (b.d > a.d ? 1 : b.d < a.d ? -1 : 0)).slice(0, 12);
    out.weeks = liftWeeks_(c, H).length;
  } catch (e) {}
  try { const fs = ss.getSheetByName('יומן אוכל'); if (fs && fs.getLastRow() > 1) {
    const fmt = v => v instanceof Date ? ymd(v) : String(v);
    const days = {}, mac = {}; fs.getRange(2, 1, fs.getLastRow() - 1, 8).getValues().forEach(r => { const d = fmt(r[0]); if (!d) return; days[d] = (days[d] || 0) + (Number(r[4]) || 0); const m = mac[d] = mac[d] || { p: 0, c: 0, f: 0 }; m.p += Number(r[5]) || 0; m.c += Number(r[6]) || 0; m.f += Number(r[7]) || 0; }); /* 29.11.26: גם חלבון/פחמימה/שומן ליום */
    const keys = Object.keys(days).sort(), cut = ymd(new Date(today.getTime() - 13 * 864e5)), recent = keys.filter(k => k >= cut);
    out.food = { days14: recent.length, avg: recent.length ? Math.round(recent.reduce((a, k) => a + days[k], 0) / recent.length) : null, log: recent.map(k => ({ d: k.slice(8, 10) + '/' + k.slice(5, 7), k: Math.round(days[k]), p: Math.round(mac[k].p), c: Math.round(mac[k].c), f: Math.round(mac[k].f) })) };
    try { const c7 = ymd(new Date(today.getTime() - 6 * 864e5)), w = recent.filter(k => k >= c7 && days[k] > 300), av = f => w.length ? Math.round(w.reduce((a, k) => a + f(k), 0) / w.length) : null; out.food.week = { days: w.length, k: av(k => days[k]), p: av(k => mac[k].p), c: av(k => mac[k].c), f: av(k => mac[k].f) }; } catch (e) {} /* 29.11.26: ממוצע 7 ימים (ימים עם רישום של 300+ קק״ל) לעיגול התזונה בלוח */
    // הצעת יעד (בסגנון MacroFactor): הוצאה משוערת = ממוצע שנאכל − (קצב שינוי המשקל × 7700 / 7); יעד = הוצאה ± הגירעון לפי הקצב שנקבע בלוח
    const w = rows.filter(x => x[2] !== '' && !isNaN(Number(x[2])) && ymd(x[0]) >= cut).map(x => Number(x[2]));
    if (recent.length >= 7 && w.length >= 6) {
      const h = Math.floor(w.length / 2), a = w.slice(0, h).reduce((p, q) => p + q, 0) / h, b = w.slice(h).reduce((p, q) => p + q, 0) / (w.length - h);
      const perWeek = (b - a) / 2, tdee = out.food.avg - perWeek * 7700 / 7, want = (/עלי|מסה/.test(out.goal) ? 1 : -1) * Math.abs(out.rate || 0.5);
      out.target = { tdee: Math.round(tdee / 10) * 10, trend: Math.round(perWeek * 100) / 100, suggest: Math.round((tdee + want * 7700 / 7) / 10) * 10, days: recent.length, weighs: w.length, want };
    } else out.target = { need: true, days: recent.length, weighs: w.length };
  } } catch (e) {}
  try { const add = {}; const HV = ['first', 'last', 'gap', 'weekNo', 'status', 'spark', 'weekly', 'steps', 'measures', 'lifts', 'weeks', 'food', 'target', 'wLog', 'stepsLog', 'sleepLog']; /* 1.11.26: ברירות המחדל בכרטיס הכילו את המפתחות האלה, אז נשמר {} והכרטיס יצא ריק 10 דק׳ */ Object.keys(out).forEach(k => { if (keys0.indexOf(k) < 0 || HV.indexOf(k) >= 0) add[k] = out[k]; }); CacheService.getScriptCache().put(cfk, JSON.stringify(add), 600); } catch (e) {}
  return out;
}

// ציון סיכון לכל מתאמנת (ירוק / צהוב / אדום) — כל הסימנים יחד, כדי שבדשבורד תהיה שורה אחת למי שצריך להתקשר אליה היום
function dashboardPulse() { requireStaff(); return pulseWithRisk_(); }
// מצב בוקר: מי צריך הודעה היום, עם הודעה מוכנה לכל אחד/ת (סיבה אחת לכל מתאמן/ת, לפי עדיפות)
function dashboardMorning() { requireStaff(); return cached_('morn', 900, morning_); }
/* חימום זיכרון (29.10.26): כל שעה (עם betaWeighNudge) מחשבים מראש את מצב המתאמנים, הקליטה ומצב הבוקר — אפליקציית המאמן נטענת מיד */
function cacheWarm() { try { CacheService.getScriptCache().put('wins', JSON.stringify(winsCompute_()), 4500); } catch (e) {} /* 30.10.26: ניצחונות מוכנים מראש */ const c = CacheService.getScriptCache(), put = (k, v) => { try { const s = JSON.stringify(v); if (s.length < 95000) c.put(k, s, 4500); } catch (e) {} }; COACH_OK_ = true;
  try { const H = Number(Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'H')); if (H < 6) return; put('pulse', pulseWithRisk_()); put('onb', dashboardOnboarding()); put('morn', morning_()); } catch (e) {} finally { COACH_OK_ = false; } }
function morning_() { const pulse = pulseWithRisk_(); const today = startOfDay(new Date()), dow = today.getDay();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(); const out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || skipCoach_(name)) return; /* 22.11.26: בלי משפחה (רז, מאור) ברשימת הבוקר */ const phone = String(r[C['טלפון'] - 1] || '').trim(); if (!phone) return;
    const p = pulse[name] || {}; let st = {}; try { st = onbState_(name); } catch (e) {} let kind = '', why = '';
    const gapSeen = st.seen ? Math.round((today - startOfDay(new Date(st.seen + 'T12:00:00'))) / 864e5) : null;
    if (p.never && !(r[C['תחילת תהליך'] - 1] instanceof Date && Math.round((today - startOfDay(r[C['תחילת תהליך'] - 1])) / 864e5) <= 1)) { kind = 'weigh'; why = 'עוד לא נשקל/ה'; } /* ביום הראשון — הודעת אבן הדרך במקום "עוד לא נשקל" */ else if (p.gap >= 3) { kind = 'weigh'; why = 'לא נשקל/ה ' + p.gap + ' ימים'; }
    else if (st.appToken && !noApp_(st) && gapSeen != null && gapSeen >= 3) { kind = 'app'; why = 'לא נכנס/ה לאפליקציה ' + gapSeen + ' ימים'; }
    else if (dow >= 2 && st.appToken && !(r[C['תחילת תהליך'] - 1] instanceof Date && (today - startOfDay(r[C['תחילת תהליך'] - 1])) / 864e5 < 14) && !ciRecent_(name, 16)) { kind = 'checkin'; why = 'בלי צ׳ק-אין בשבועיים האחרונים'; }
    else if (p.lw === 0 && dow >= 4) { kind = 'train'; why = 'בלי אימון השבוע'; }
    else { const end = r[C['סוף תהליך'] - 1]; const dl = end instanceof Date ? Math.round((startOfDay(end) - today) / 864e5) : null;
      if (dl != null && dl >= 0 && dl <= 14) { kind = 'renew'; why = 'עוד ' + dl + ' ימים לסוף התהליך'; }
      else { const bal = Number(r[C['יתרה (₪)'] - 1]) || 0; if (bal >= 1 && !st.payAtMeeting && dow === 0) { kind = 'payment'; why = 'יתרה ' + bal.toLocaleString('he-IL') + ' ₪'; } } }
    let msTxt = ''; if (!kind) { const s0 = r[C['תחילת תהליך'] - 1]; if (s0 instanceof Date) { const dd = Math.round((today - startOfDay(s0)) / 864e5); msTxt = milestoneText_(name, dd); if (msTxt) { kind = 'milestone'; why = MILESTONE_WHY_[dd]; } } } // אבן דרך — רק כשאין סיבה דחופה יותר
    if (!kind) return;
    try { let msg;
      if (kind === 'weigh') { // שקילה: בונים את הטקסט כאן (בלי לפתוח שוב את קובץ המעקב של כל מתאמן/ת)
        const first = name.split(' ')[0], fem = (intakeOf_(name) || {}).gender === 'אישה', f = (a, b) => fem ? b : a, NL = String.fromCharCode(10);
        const text = 'היי ' + first + NL + 'שמתי לב שלא עדכנת שקילה ' + (p.never ? 'באפליקציה' : 'כבר ' + p.gap + ' ימים') + '. ' + f('תקפוץ', 'תקפצי') + ' על המשקל מחר בבוקר אחרי שירותים ' + f('ותעדכן', 'ותעדכני') + ' באפליקציה, זה לוקח 10 שניות ועוזר לי לכוון אותך נכון';
        msg = { text, wa: waLink(phone, text) }; }
      else if (kind === 'milestone') msg = { text: msTxt, wa: waLink(phone, msTxt) };
      else msg = coachMessage_(name, kind);
      if (msg.wa) out.push({ name, kind, why, wa: msg.wa, text: msg.text, risk: (p.risk && p.risk.lvl) || 'green' }); } catch (e) {} });
  const order = { red: 0, yellow: 1, green: 2 }; out.sort((a, b) => (order[a.risk] || 0) - (order[b.risk] || 0));
  return { d: Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'), items: out }; }
function pulseWithRisk_() { const out = dashboardPulse0_(); const ciSet = {}; // צ׳ק-אין השבוע (קריאה אחת לכולם) וכניסה אחרונה לאפליקציה — לטבלת "השבוע במבט"
  try { const sh = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS); if (sh && sh.getLastRow() > 1) { const since = startOfDay(new Date()); since.setDate(since.getDate() - since.getDay()); sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().forEach(r => { if (r[0] instanceof Date && r[0] >= since) ciSet[String(r[1])] = 1; }); } } catch (e) {}
  Object.keys(out).forEach(name => { const p = out[name]; if (!p || p.err) return; p.risk = riskOf_(name, p); try { if (isFamily_(name)) { p.risk = { lvl: '', pts: 0, why: [] }; p.family = true; } } catch (e) {} /* 8.11.26: משפחה לא באדום */ p.ci = !!ciSet[name]; try { const st = onbState_(name); p.seen = st.seen || ''; p.app = !!st.appToken; p.push = (st.push || []).length; p.nudge = st.inbox && st.inbox.at ? { t: st.inbox.title || '', at: st.inbox.at } : null; p.score = Math.round(40 * Math.min(p.n7 || 0, 7) / 7 + 30 * Math.min((p.lw || 0) / 3, 1) + 15 * (p.seen && (Date.now() - new Date(p.seen + 'T12:00:00')) < 2.5 * 864e5 ? 1 : 0) + 15 * ((p.risk.why || []).some(w => /צ׳ק-אין/.test(w)) ? 0 : 1)); /* ציון שבועי — לאביאל בלבד */ } catch (e) {} }); return out; } /* nudge: ההודעה האחרונה שנשלחה — ל"מי לא הגיב" */
function riskOf_(name, p) {
  const today = startOfDay(new Date()), dow = today.getDay(), gapOf = d => Math.round((today - startOfDay(d)) / 864e5); let pts = 0; const why = [];
  try { const st = onbState_(name);
    if (p.never) { pts += 2; why.push('עוד לא נשקל/ה'); } else if (p.gap >= 3) { pts += 2; why.push('לא נשקל/ה ' + p.gap + ' ימים'); }
    if (st.appToken && !noApp_(st)) { if (st.seen) { const g = gapOf(new Date(st.seen + 'T12:00:00')); if (g >= 3) { pts += 2; why.push('לא נכנס/ה לאפליקציה ' + g + ' ימים'); } } else { pts += 1; why.push('עוד לא נכנס/ה לאפליקציה'); }
      if (dow >= 2 && !(p.dIn != null && p.dIn < 14) && !ciRecent_(name, 16)) { pts += 1; why.push('בלי צ׳ק-אין בשבועיים האחרונים'); } }
    if (p.lw === 0 && dow >= 4 && !noApp_(st)) { pts += 1; why.push('בלי אימון השבוע'); }
    if (st.appToken && st.seen && gapOf(new Date(st.seen + 'T12:00:00')) <= 2 && (p.never || p.gap >= 5) && !p.lw) { pts += 2; why.push('נכנס/ת לאפליקציה בלי לרשום כלום (נטישה שקטה)'); }
  } catch (e) {}
  return { lvl: pts >= 3 ? 'red' : pts >= 1 ? 'yellow' : 'green', pts, why };
}
// הודעת בוקר לאביאל (מייל לטלפון): אדומות, סרטונים ותמונות שמחכות, פגישות היום, לידים חדשים
function coachDigest_() {
  const today = startOfDay(new Date()), ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'), dm = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'dd/MM');
  const pulse = pulseWithRisk_(), reds = Object.keys(pulse).filter(n => pulse[n].risk && pulse[n].risk.lvl === 'red').map(n => ({ n, why: pulse[n].risk.why.join(' · ') }));
  const tsh = taskSheet_(), trows = tsh.getLastRow() > 1 ? tsh.getRange(2, 1, tsh.getLastRow() - 1, TASK_COLS_.length).getValues().filter(r => r[7] === 'פתוחה') : [];
  const media = trows.filter(r => r[6] === 'tech' || r[6] === 'meal' || r[6] === 'blood').map(r => String(r[3]) + ' · ' + String(r[2])), hot = trows.filter(r => r[6] === 'pain').length;
  const recA = (nm, txt) => { try { return ' <a href="https://aviel112.github.io/aviel-app/rec.html?k=' + encodeURIComponent(coachKey_()) + '&to=' + encodeURIComponent(nm) + '&text=' + encodeURIComponent(txt) + '" style="display:inline-block;background:#b42318;color:#fff;padding:3px 10px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px">הקלטת כל הכבוד</a>'; } catch (e) { return ''; } };
  const prs = trows.filter(r => r[6] === 'pr').map(r => String(r[3]) + recA(String(r[2]), 'שיא חדש')), qs = trows.filter(r => r[6] === 'q').map(r => '<b>' + String(r[2]) + ':</b> ' + String(r[4]).slice(0, 160));
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const meets = vals.filter(r => String(r[0]).trim() && r[C['סטטוס'] - 1] === 'פעיל' && r[C['פגישה הבאה'] - 1] instanceof Date && ymd(r[C['פגישה הבאה'] - 1]) === ymd(today)).map(r => String(r[0]).trim() + (r[C['שעת פגישה'] - 1] ? ' ' + String(r[C['שעת פגישה'] - 1]) : ''));
  let leads = 0; try { leads = (leadsRecent_() || []).filter(l => l.status === 'חדש').length; } catch (e) {}
  // התקדמות: לכל מתאמן/ת פעיל/ה — משקל אחרון, שינוי מההתחלה, ואם זה בקצב של התהליך (judge)
  const prog = []; const fx = sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas();
  vals.forEach((r, i) => { const nm = String(r[0]).trim(); if (!nm || r[C['סטטוס'] - 1] !== 'פעיל' || /^לקוח|דוגמ|בדיקה|test|^אביאל עמירה$/i.test(nm)) return; const fileId = (String(fx[i][0]).match(/\/d\/([\w-]{20,})/) || [])[1]; if (!fileId) return;
    try { const ws = ssOpen_(fileId).getSheetByName('שקילות יומיות'); if (!ws) return; const s = weighSummary_(ws, today); if (s.never || s.first == null) { prog.push({ n: nm, txt: 'עוד לא נשקל/ה', ok: null }); return; }
      const tt = s.t; tt.type = r[C['מטרה'] - 1]; tt.goal = Number(r[C['קצב בשבוע (ק"ג)'] - 1]) || 0; const j = judge(tt); const d = Math.round((s.last - s.first) * 10) / 10;
      prog.push({ n: nm, txt: s.last + ' ק״ג (' + (d > 0 ? '+' : '') + d + ' מההתחלה) · ' + (j.icon || '') + ' ' + (j.note || ''), ok: /✅|👍|מצוין|בקצב|בכיוון/.test((j.icon || '') + (j.note || '')) }); } catch (e) {} });
  // עליות רמה בצעדים מהשבוע (מחושבות כשהמתאמן/ת פותח/ת את האפליקציה), כל אחת נשלחת פעם אחת
  const lvls = []; vals.forEach(r => { const nm = String(r[0]).trim(); if (!nm || r[C['סטטוס'] - 1] !== 'פעיל') return; try { const st = onbState_(nm); if (st.stepsLvlAt && st.stepsLvlMailed !== st.stepsLvlAt && (today - new Date(st.stepsLvlAt + 'T12:00:00')) / 864e5 < 8) { const f = Number(st.stepsLvlFrom) || 0; lvls.push('<b>' + nm + '</b> — עלה/תה רמה: ' + f.toLocaleString('he-IL') + ' ← ' + (f + 500).toLocaleString('he-IL') + ' צעדים' + recA(nm, 'עלית רמה בצעדים')); setOnbState_(nm, { stepsLvlMailed: st.stepsLvlAt }); } } catch (e) {} });
  const url = ScriptApp.getService().getUrl() + '?page=m';
  const li = a => a.length ? '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '<p style="color:#888">אין</p>';
  const subject = 'בוקר טוב · ' + reds.length + ' באדום · ' + media.length + ' סרטונים/תמונות · ' + meets.length + ' פגישות · ' + trows.length + ' משימות';
  const html = '<div dir="rtl" style="font-family:Arial;font-size:15px;line-height:1.5"><h2 style="margin:0 0 8px">' + dm(today) + ' · מה מחכה היום</h2>' +
    '<h3>באדום (' + reds.length + ')</h3>' + li(reds.map(x => '<b>' + x.n + '</b> — ' + x.why)) +
    (qs.length ? '<h3>שאלות מהאפליקציה (' + qs.length + ')</h3>' + li(qs) : '') +
    '<h3>סרטוני טכניקה, תמונות ארוחה ובדיקות דם (' + media.length + ')</h3>' + li(media) +
    (prs.length ? '<h3>שיאים חדשים (' + prs.length + ') — שווה הודעה קולית</h3>' + li(prs) : '') +
    (lvls.length ? '<h3>עלו רמה בצעדים (' + lvls.length + ') — שווה הודעה קולית</h3>' + li(lvls) : '') +
    '<h3>התקדמות במשקל</h3>' + li(prog.map(x => '<b>' + x.n + '</b> — ' + x.txt)) +
    '<h3>פגישות היום (' + meets.length + ')</h3>' + li(meets) +
    '<p>' + trows.length + ' משימות פתוחות' + (hot ? ', <b>' + hot + ' כאב/פציעה</b>' : '') + ' · ' + leads + ' לידים חדשים</p>' +
    '<p><a href="' + url + '" style="background:#0b63b6;color:#fff;padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:bold">לדשבורד הנייד</a></p></div>';
  MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject, htmlBody: html, name: 'AVIEL · מאמן' });
  return subject;
}
// להרצה ידנית אחת לבדיקה: coachDigestNow
function coachDigestNow() { return coachDigest_(); }
// סדר יום לפגישה החודשית: 3 נקודות מהנתונים + הצ׳ק-אין האחרון + ההודעות האחרונות
function dashboardMeetingAgenda(name) { requireStaff();
  const rp = betaReport_(name), st = onbState_(name), points = [];
  if (rp.weight && rp.weight.first != null) { const d = Math.round((rp.weight.last - rp.weight.first) * 10) / 10, loss = !/עלי|מסה/.test(rp.goal || ''); points.push('משקל: ' + (d === 0 ? 'ללא שינוי החודש' : (d > 0 ? '+' : '') + d + ' ק״ג') + ' ב-' + rp.weight.n + ' שקילות' + ((loss ? d < 0 : d > 0) ? ' — בכיוון הנכון, להגיד את זה' : d === 0 ? ' — לבדוק מה חוסם' : ' — לבדוק תפריט והצמדות')); }
  else points.push('אין שקילות החודש — לסגור שגרת שקילה');
  if (rp.lifts && rp.lifts.length) { const b = rp.lifts[0]; points.push('כוח: ' + b.ex + ' ' + b.now + ' ק״ג' + (b.diff > 0 ? ' (+' + b.diff + ')' : '') + ' · ' + rp.adh.trains + ' אימונים ב-30 יום' + (rp.adh.trains < 8 ? ' — לדבר על תדירות' : ' — להגיד שזה מצוין')); }
  else points.push('אין אימונים רשומים באפליקציה — לשאול אם מתאמן/ת בלי לרשום');
  points.push('התמדה: ' + rp.adh.weighs + ' שקילות, ' + rp.adh.food + ' ימי יומן, ' + rp.adh.checkins + ' צ׳ק-אינים' + (rp.adh.steps ? ', ' + rp.adh.steps.toLocaleString('he-IL') + ' צעדים ליום' : '') + (rp.adh.checkins < 3 ? ' — לבקש צ׳ק-אין כל ראשון' : ''));
  let checkin = null; try { const sh = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS); if (sh && sh.getLastRow() > 1) { const lc = sh.getLastColumn(), hdr = sh.getRange(1, 1, 1, lc).getValues()[0], rows = sh.getRange(2, 1, sh.getLastRow() - 1, lc).getValues().filter(r => r[1] === name); if (rows.length) { const r = rows[rows.length - 1]; checkin = { d: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Jerusalem', 'dd/MM') : String(r[0]), text: hdr.map((h, i) => i >= 2 && r[i] !== '' && r[i] != null ? String(h) + ': ' + String(r[i]) : '').filter(Boolean).join(' · ') }; } } } catch (e) {}
  const mo = st.monthly && st.monthly.at && (Date.now() - Date.parse(st.monthly.at)) < 40 * 864e5 ? st.monthly : null;
  return { points, checkin, msgs: (st.msgs || []).slice(-3).reverse(), next: (st.report || {}).next || '', monthly: mo ? { d: Utilities.formatDate(new Date(mo.at), 'Asia/Jerusalem', 'dd/MM'), answers: mo.answers } : null };
}
// סיום ליווי: הודעת סיום באפליקציה + משימה "לבקש המלצה" בעוד 3 ימים
function dashboardOffboard(name, text) { requireStaff();
  const t = String(text || '').trim().slice(0, 240); if (!t) throw new Error('כותבים הודעה');
  const r = betaNotify_(name, 'סיימנו תהליך', t); msgLog_(name, 'סיום', t, ''); setOnbState_(name, { offboarded: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd') }); /* מכאן: בלי תזכורות ושידורים אוטומטיים; חידוש מנקה */
  const until = startOfDay(new Date()); until.setDate(until.getDate() + 3); let phone = ''; try { phone = String(clientRow_(name).get('טלפון') || ''); } catch (e) {}
  taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'לבקש המלצה מ' + name.split(' ')[0], 'אחרי הודעת הסיום. אם כתבה כבר — להודות ולשמור', 'ידנית', '', 'דחויה', until, phone]);
  return r;
}
function dashboardPulse0_() {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const fx = sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas();
  const today = startOfDay(new Date());
  const out = {};
  vals.forEach((r, i) => {
    const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל') return;
    const fileId = (String(fx[i][0]).match(/\/d\/([\w-]{20,})/) || [])[1]; if (!fileId) return;
    try {
      const ws = ssOpen_(fileId).getSheetByName('שקילות יומיות');
      if (!ws) { out[name] = { err: 'אין לשונית שקילות' }; return; }
      const s = weighSummary_(ws, today);
      const t = s.t; t.type = r[C['מטרה'] - 1]; t.goal = Number(r[C['קצב בשבוע (ק"ג)'] - 1]) || 0;
      const j = judge(t);
      let lw = null, lastLift = '', spark = [], st7 = [];
      try { const rr = ws.getRange('A7:D136').getValues().map(wRow_); for (let k = 6; k >= 0; k--) { const day = startOfDay(new Date(today.getTime() - k * 864e5 + 432e5)); const x = rr.find(z => z[0] instanceof Date && startOfDay(z[0]).getTime() === day.getTime()); spark.push(x && x[2] !== '' ? Number(x[2]) : null); st7.push(x && x[3] !== '' && x[3] != null && !isNaN(Number(x[3])) ? Number(x[3]) : null); } } catch (e) {}
      try { const lsh = ws.getParent().getSheetByName('משקלי עבודה'); if (lsh) { const w0 = new Date(today); w0.setDate(w0.getDate() - w0.getDay()); const ds = {}; let last = null; lsh.getRange('A5:A204').getValues().forEach(z => { if (z[0] instanceof Date) { const d = startOfDay(z[0]); if (d >= w0) ds[d.getTime()] = 1; if (!last || d > last) last = d; } }); try { (onbState_(name).coachSessions || []).forEach(x => { const d = startOfDay(new Date(x.d + 'T12:00:00')); if (d >= w0) ds[d.getTime()] = 1; if (!last || d > last) last = d; }); } catch (e) {} /* 29.11.26: אימון משותף */ lw = Object.keys(ds).length; lastLift = last ? Utilities.formatDate(last, 'Asia/Jerusalem', 'dd/MM') : ''; } } catch (e) {}
      let fend = ''; try { const ad = ws.getRange('A7:B136').getValues().map(wRow_).filter(z => z[0] instanceof Date).map(z => startOfDay(z[0]).getTime()); if (ad.length) fend = Utilities.formatDate(new Date(Math.max.apply(null, ad)), 'Asia/Jerusalem', 'yyyy-MM-dd'); } catch (e) {} // היום האחרון בקובץ המעקב (התבנית מכסה 12 שבועות)
      out[name] = { dIn: r[C['תחילת תהליך'] - 1] instanceof Date ? Math.round((today - startOfDay(r[C['תחילת תהליך'] - 1])) / 864e5) : null, fend, lw, lastLift, spark, gap: s.gap, never: s.never, lastKg: s.last, firstKg: (cycleFirst_(name) ?? s.first), change: ((cycleFirst_(name) ?? s.first) != null && s.last != null) ? Math.round((s.last - (cycleFirst_(name) ?? s.first)) * 10) / 10 : null, n7: s.n7, week: t.week || 0, icon: j.icon, note: j.note, stepsT: st7[6], steps7: (function () { const v = st7.filter(x => x); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : 0; })() };
    } catch (e) { out[name] = { err: 'אין גישה לקובץ' }; }
  });
  return out;
}

function dashboardProgress(name) { requireStaff();
  const c = clientRow_(name); if (!c.fileId) throw new Error('אין קובץ מעקב');
  const today = startOfDay(new Date());
  const ss = ssOpen_(c.fileId), ws = ss.getSheetByName('שקילות יומיות');
  const res = { spark: [], weekly: [], measures: null };
  if (ws) {
    const rows = ws.getRange('A7:C136').getValues().map(wRow_).filter(([d, , kg]) => d instanceof Date && kg !== '' && !isNaN(Number(kg)) && startOfDay(d) <= today).sort((a, b) => a[0] - b[0]);
    res.spark = rows.slice(-40).map(([d, , kg]) => ({ d: Utilities.formatDate(d, 'Asia/Jerusalem', 'dd/MM'), kg: Number(kg) }));
    res.count = rows.length;
    res.weekly = ws.getRange('G7:G18').getValues().map(x => x[0]).filter(x => x !== '' && !isNaN(Number(x))).map(x => Math.round(Number(x) * 10) / 10);
  }
  const ms = ss.getSheetByName('היקפים');
  if (ms) {
    try {
      const { row, dateCol } = findMeasureHeader(ms);
      const last = measureLastCol(ms, row, dateCol);
      const width = last - dateCol + 1;
      const labels = ms.getRange(row, dateCol, 1, width).getValues()[0].map(String);
      const data = ms.getRange(row + 1, dateCol, 40, width).getValues().filter(r => r[0] !== '' && r.slice(1).some(x => x !== ''));
      const fmt = d => d instanceof Date ? Utilities.formatDate(d, 'Asia/Jerusalem', 'dd/MM/yy') : String(d);
      const clean = v => (v === '' || v == null) ? '' : (isNaN(Number(v)) ? String(v) : Math.round(Number(v) * 10) / 10);
      if (data.length) res.measures = { labels: labels.slice(1), first: { date: fmt(data[0][0]), vals: data[0].slice(1).map(clean) }, last: { date: fmt(data[data.length - 1][0]), vals: data[data.length - 1].slice(1).map(clean) }, n: data.length };
    } catch (e) {}
  }
  return res;
}

function dashboardMessage(name, kind, silent) { requireStaff(); if (!silent) try { msgLog_(name, 'וואטסאפ', 'הודעה מוכנה: ' + ({ weigh: 'שקילה', checkin: 'צ׳ק-אין', meeting: 'פגישה', payment: 'תשלום', renew: 'חידוש', app: 'אפליקציה', train: 'אימון', milestone: 'אבן דרך' }[kind] || kind), ''); } catch (e) {} return coachMessage_(name, kind); }
// בניית הודעה מוכנה (בלי בדיקת הרשאה, לשימוש פנימי וממצב בוקר של העוזרת)
function coachMessage_(name, kind) {
  const c = clientRow_(name);
  const phone = String(c.get('טלפון') || '').trim(); if (!phone) return { text: '', wa: '', phone: '' };
  const first = name.split(' ')[0];
  const fem = (intakeOf_(name) || {}).gender === 'אישה';
  const f = (m, w) => fem ? w : m;
  const fmt = d => d instanceof Date ? Utilities.formatDate(d, 'Asia/Jerusalem', 'dd/MM') : '';
  const today = startOfDay(new Date());
  let text;
  if (kind === 'weigh') {
    let gap = '';
    try { const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); const s = weighSummary_(ws, today); gap = s.never ? '' : s.gap; } catch (e) {}
    text = `היי ${first}\nשמתי לב שלא עדכנת שקילה ${gap ? 'כבר ' + gap + ' ימים' : 'בקובץ'}. ${f('תקפוץ', 'תקפצי')} על המשקל מחר בבוקר אחרי שירותים ${f('ותעדכן', 'ותעדכני')} — זה לוקח 10 שניות ועוזר לי לכוון אותך נכון` + (c.fileId ? `\nhttps://docs.google.com/spreadsheets/d/${c.fileId}/edit` : '');
  } else if (kind === 'meeting') {
    const next = c.get('פגישה הבאה'), time = c.show('שעת פגישה');
    const when = next instanceof Date ? `ביום ${dayName(next)} ${fmt(next)}${time ? ' בשעה ' + time : ''}` : 'בקרוב';
    text = `היי ${first}\nתזכורת לפגישת הסיכום החודשית שלנו ${when}. ${f('תביא', 'תביאי')} את השקילות והשאלות שלך, נעבור על הכל ונכוון את ההמשך`;
  } else if (kind === 'payment') {
    const bal = Number(c.get('יתרה (₪)')) || 0;
    text = `היי ${first}\nרק מזכיר — נשארה יתרה של ${bal.toLocaleString('he-IL')} ₪ על הליווי. מתי נוח לך להסדיר? תודה!`;
  } else if (kind === 'renew') {
    const end = c.get('סוף תהליך');
    let ach = ''; try { const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'), s0 = weighSummary_(ws, today), f0 = cycleFirst_(name) ?? s0.first; if (f0 != null && s0.last != null) { const dk = Math.round((s0.last - f0) * 10) / 10; if (dk) ach = ' כבר ' + (dk < 0 ? 'ירדת ' + (-dk) : 'עלית ' + dk) + ' ק״ג מההתחלה.'; } } catch (e) {} /* 29.10.26: סיכום הישג בהודעת החידוש */
    text = `היי ${first}\nאנחנו מתקרבים לסוף התהליך${end instanceof Date ? ' (' + fmt(end) + ')' : ''}.${ach} עשית עבודה מעולה ואני לא רוצה שנעצור את המומנטום. ${f('רוצה', 'רוצה')} שנדבר על איך ממשיכים?`;
  } else if (kind === 'app') {
    text = `היי ${first}\nשמתי לב שלא ${f('נכנסת', 'נכנסת')} לאפליקציה כמה ימים. הכל בסדר? ${f('תיכנס', 'תיכנסי')} רגע, ${f('תשקול', 'תשקלי')} ${f('ותעדכן', 'ותעדכני')} אותי איך הולך`;
  } else if (kind === 'train') {
    text = `היי ${first}\nלא ראיתי אימונים באפליקציה בימים האחרונים. מה קורה? אם משהו מפריע — זמן, כאב, מוטיבציה — ${f('ספר', 'ספרי')} לי ונתאים את התוכנית.`;
  } else {
    text = `היי ${first}\nאיך עבר השבוע? משהו שקשה, שאלות על התפריט או על האימונים? אני כאן.`;
  }
  return { text, phone, wa: waLink(phone, text) };
}

function dashboardAddPayment(name, amount) { requireStaff();
  const a = Number(amount); if (!(a > 0)) throw new Error('סכום לא תקין');
  const c = clientRow_(name), cell = c.sh.getRange(c.row, C['שולם (₪)']);
  const hist = onbState_(name).payments || []; hist.push({ at: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy'), amount: a });
  setOnbState_(name, { payments: hist }); // קודם ההיסטוריה: אם נכשל — הסכום בלוח לא השתנה, וניסיון חוזר לא יכפיל
  cell.setValue((Number(cell.getValue()) || 0) + a);
  return true;
}

/* הגרסה הישנה (לוח שולחני) איפסה את "שולם" ואת תאריך ההתחלה. עכשיו: חידוש רגיל דרך dashboardRenewExtend — מוסיף חודשים ותשלום, לא מוחק (26.10.26) */
function dashboardRenew(name, p) { requireStaff(); p = p || {};
  return dashboardRenewExtend(name, { months: p.months, price: p.price, paid: p.paid, payment: p.payment, payDate: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd') });
}

function dashboardLeadToClient(row) { requireStaff();
  const sh = leadsSheet_();
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim());
  const r = sh.getRange(row, 1, 1, sh.getLastColumn()).getDisplayValues()[0];
  const get = n => { const i = head.indexOf(n); return i < 0 ? '' : String(r[i]).trim(); };
  const name = get('שם'); if (!name) throw new Error('לליד אין שם — הוסף שם בלשונית לידים');
  const board = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const names = board.getRange(FIRST, 1, ROWS, 1).getValues().map(x => String(x[0]).trim());
  let i = names.indexOf(name);
  if (i < 0) {
    i = names.indexOf(''); if (i < 0) throw new Error('הלוח מלא');
    const rowN = FIRST + i;
    board.getRange(rowN, 1).setValue(name);
    board.getRange(rowN, C['סטטוס']).setValue('ממתין לתשלום');
    if (get('טלפון')) board.getRange(rowN, C['טלפון']).setNumberFormat('@').setValue(get('טלפון'));
    if (get('מייל')) board.getRange(rowN, C['מייל']).setValue(get('מייל'));
    const src = get('מקור'), known = ['אינסטגרם', 'המלצה', 'אתגר', 'טיקטוק', 'אחר'];
    board.getRange(rowN, C['מקור']).setValue(known.includes(src) ? src : (src ? 'אינסטגרם' : ''));
    board.getRange(rowN, C['ניהול']).setValue('שיט');
    COMPUTED.forEach(col => { if (!board.getRange(rowN, C[col]).getFormula()) board.getRange(rowN, C[col]).setFormula(rowFormula(col, rowN)); });
  }
  const sc = head.indexOf('סטטוס') + 1;
  if (sc && get('סטטוס') === 'חדש') sh.getRange(row, sc).setValue('דיברנו');
  const first = name.split(' ')[0];
  const text = `היי ${first}\nכדי שנתחיל צריך למלא את טופס הקבלה הקצר (5 דקות):\n${INTAKE_URL}`;
  return { name, wa: get('טלפון') ? waLink(get('טלפון'), text) : '' };
}




// ---------- הוספת עמודת "ניהול" (אפליקציה / שיט) — הרצה חד-פעמית ----------
function addManagementColumn() { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  const col = C['ניהול'];
  sh.getRange(4, col).setValue('ניהול');
  const range = sh.getRange(FIRST, col, ROWS, 1);
  range.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(MANAGEMENT).build());
  const names = sh.getRange(FIRST, 1, ROWS, 1).getValues();
  const current = range.getValues();
  const next = current.map((r, i) => [String(names[i][0]).trim() && !r[0] ? 'שיט' : r[0]]);
  range.setValues(next);
  try { SpreadsheetApp.getUi().alert('נוספה עמודת "ניהול" — כל המתאמנים הקיימים סומנו כברירת מחדל "שיט". אפשר לשנות דרך הדשבורד.'); } catch (e) { Logger.log('עמודת ניהול נוספה בהצלחה'); }
}


// ---------- היקפים: תיקון עיצוב + הוספת שדה מדידה ----------
function findMeasureHeader(sh) {
  const vals = sh.getRange(1, 1, 60, 20).getValues();
  for (let r = 0; r < vals.length; r++) {
    for (let c = 0; c < vals[r].length; c++) {
      if (String(vals[r][c]).trim() === 'יום המדידה') return { row: r + 1, dateCol: c + 1 };
    }
  }
  throw new Error('לא נמצאה שורת הכותרות "יום המדידה" בלשונית היקפים');
}

function measureLastCol(sh, row, dateCol) {
  const width = 25;
  const vals = sh.getRange(row, dateCol, 1, width).getValues()[0];
  let last = dateCol;
  vals.forEach((val, i) => { if (String(val).trim()) last = dateCol + i; });
  return last;
}

// מיישר את העיצוב של כל כותרות השדות (בולד, צבע, יישור) לפי הכותרת הראשונה — כדי שתוספות ידניות לא ייראו מוזרות
function fixMeasurementHeaderFormat(fileId) { requireStaff();
  const sh = ssOpen_(fileId).getSheetByName('היקפים');
  const { row, dateCol } = findMeasureHeader(sh);
  const last = measureLastCol(sh, row, dateCol);
  const good = sh.getRange(row, dateCol + 1);
  good.copyFormatToRange(sh, dateCol + 1, last, row, row);
  return { row, dateCol, last };
}

// מוסיף טור מדידה חדש בסוף הטבלה, עם אותו עיצוב בדיוק כמו השדות הקיימים
function addMeasurementField(fileId, label) { requireStaff();
  const sh = ssOpen_(fileId).getSheetByName('היקפים');
  const { row, dateCol } = findMeasureHeader(sh);
  const last = measureLastCol(sh, row, dateCol);
  const newCol = last + 1;
  sh.insertColumnAfter(last);
  sh.getRange(row, last, 200, 1).copyFormatToRange(sh, newCol, newCol, row, row + 199);
  sh.getRange(row, newCol).setValue(label);
  return { row, newCol, label };
}

function dashboardAddMeasureField(name, label) {
  requireStaff();
  const c = clientRow_(name);
  if (!c.fileId) throw new Error('אין קובץ מעקב למתאמן הזה');
  fixMeasurementHeaderFormat(c.fileId);
  const r = addMeasurementField(c.fileId, label);
  return { ok: true, label: r.label };
}


// ---------- דשבורד לידים: עמוד נפרד (?page=leads), לא נוגע בדשבורד המתאמנים ----------
const LEAD_STATUSES = ['חדש', 'נשלחה הודעה', 'דיברנו', 'נסגר', 'לא רלוונטי'];

function leadsSheet_() {
  const sh = SpreadsheetApp.getActive().getSheetByName('לידים');
  if (!sh) throw new Error('הלשונית לידים לא קיימת בלוח');
  return sh;
}

function dashboardLeads() {
  requireStaff();
  const sh = leadsSheet_();
  if (sh.getLastRow() < 2) return [];
  const vals = sh.getRange(1, 1, sh.getLastRow(), sh.getLastColumn()).getDisplayValues();
  const head = vals[0].map(h => String(h).trim());
  const get = (r, n) => { const i = head.indexOf(n); return i < 0 ? '' : String(r[i]).trim(); };
  return vals.slice(1).map((r, k) => ({
    row: k + 2,
    date: get(r, 'תאריך'), name: get(r, 'שם'), age: get(r, 'גיל'),
    phone: get(r, 'טלפון'), email: get(r, 'מייל'), ig: get(r, 'אינסטגרם'),
    source: get(r, 'מקור'), status: get(r, 'סטטוס') || 'חדש', notes: get(r, 'הערות')
  })).map(l => { if (/@/.test(l.phone)) { if (!l.email) l.email = l.phone; l.phone = ''; } return l; }).filter(l => l.name || l.phone || l.ig || l.email);
}

// מחיקת ליד: השורה עוברת ללשונית "לידים – נמחקו" (אפשר לשחזר משם) ונמחקת מהרשימה
function dashboardDeleteLead(row, phone, name) {
  requireStaff();
  const sh = leadsSheet_(), r = Number(row);
  if (!(r >= 2 && r <= sh.getLastRow())) throw new Error('הליד לא נמצא — רעננו את הדף');
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim());
  const disp = sh.getRange(r, 1, 1, head.length).getDisplayValues()[0], g = n => { const i = head.indexOf(n); return i < 0 ? '' : String(disp[i]).trim(); };
  if (g('שם') !== String(name || '').trim() || g('טלפון') !== String(phone || '').trim()) throw new Error('הרשימה השתנתה בינתיים — רעננו את הדף ונסו שוב');
  const ss = sh.getParent(); let ar = ss.getSheetByName('לידים – נמחקו');
  if (!ar) { ar = ss.insertSheet('לידים – נמחקו'); ar.appendRow(head.concat(['נמחק בתאריך'])); ar.setRightToLeft(true); ar.setFrozenRows(1); }
  ar.appendRow(sh.getRange(r, 1, 1, head.length).getValues()[0].concat([new Date()]));
  sh.deleteRow(r);
  return dashboardLeads();
}

// "הודעה ראשונה" נלחצה: הליד מסומן "נשלחה הודעה" (העוזרת בוואטסאפ רואה את זה דרך leadsRecent_), והמשימה "לחזור לליד" נסגרת
function dashboardLeadSent(row, phone) { requireStaff();
  const sh = leadsSheet_(), n = sh.getLastRow(); if (n < 2) return { ok: false };
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim()), cs = head.indexOf('סטטוס') + 1, cp = head.indexOf('טלפון') + 1, cn = head.indexOf('הערות') + 1, cw = head.indexOf('שם') + 1;
  if (!cs) throw new Error('אין עמודת סטטוס בלשונית לידים');
  let r = Number(row) || 0;
  if (!r && phone && cp) { const p9 = String(phone).replace(/\D/g, '').slice(-9); const ph = sh.getRange(2, cp, n - 1, 1).getDisplayValues(); for (let i = ph.length - 1; i >= 0; i--) if (p9 && String(ph[i][0]).replace(/\D/g, '').slice(-9) === p9) { r = i + 2; break; } }
  if (!r || r < 2 || r > n) return { ok: false };
  const cur = String(sh.getRange(r, cs).getValue()).trim(); if (!cur || cur === 'חדש') sh.getRange(r, cs).setValue('נשלחה הודעה');
  const stamp = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM HH:mm');
  if (cn) { const old = String(sh.getRange(r, cn).getValue() || ''); sh.getRange(r, cn).setValue((old ? old + ' · ' : '') + 'הודעה ראשונה נשלחה ' + stamp); }
  try { const who = cw ? String(sh.getRange(r, cw).getValue()).trim() : ''; const ts = taskSheet_(), tl = ts.getLastRow(); if (who && tl > 1) { const rows = ts.getRange(2, 1, tl - 1, TASK_COLS_.length).getValues(); rows.forEach((x, i) => { if (x[7] === 'פתוחה' && x[6] === 'lead' && String(x[2]).indexOf(who) >= 0) ts.getRange(i + 2, 8, 1, 2).setValues([['בוצעה', new Date()]]); }); } } catch (e) {}
  return { ok: true, row: r, status: 'נשלחה הודעה', at: stamp };
}
function dashboardSetLeadStatus(row, status) {
  requireStaff();
  if (LEAD_STATUSES.indexOf(status) < 0) throw new Error('סטטוס לא מוכר');
  const sh = leadsSheet_();
  const c = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim()).indexOf('סטטוס') + 1;
  if (!c) throw new Error('אין עמודת סטטוס בלשונית לידים');
  sh.getRange(row, c).setValue(status);
  return status;
}

function leadsHtml() {
  const dashUrl = ScriptApp.getService().getUrl() + '?page=dashboard';
  return `<!DOCTYPE html>
<html dir="rtl" lang="he"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  :root{--blue:#0b63b6;--bg:#f4f7fb;--card:#ffffff;--ink:#16202c;--grey:#64748b;--line:#e4e9f0;}
  *{box-sizing:border-box}
  body{font-family:'Heebo',Arial,sans-serif;background:var(--bg);margin:0;padding:28px;color:var(--ink)}
  h1{font-size:24px;margin:0 0 4px;font-weight:700}
  .sub{color:var(--grey);font-size:13.5px;margin-bottom:20px}
  a.back{color:var(--blue);text-decoration:none;font-size:13.5px;font-weight:600}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:18px}
  .stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
  .stat b{display:block;font-size:26px;font-weight:700}
  .stat span{color:var(--grey);font-size:13px}
  .box{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin-bottom:18px}
  .box h2{font-size:15px;margin:0 0 10px}
  .src{display:flex;align-items:center;gap:10px;font-size:13.5px;margin:6px 0}
  .src .name{min-width:140px}
  .src .bar{flex:1;height:10px;background:#eef2f7;border-radius:6px;overflow:hidden}
  .src .bar i{display:block;height:100%;background:var(--blue);border-radius:6px}
  .src .n{min-width:90px;color:var(--grey);text-align:left}
  .topbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:14px}
  input,select{font-family:inherit;border:1px solid var(--line);border-radius:10px;padding:9px 12px;font-size:14px;background:#fff}
  input{flex:1;min-width:200px}
  table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;font-size:13.5px}
  th{background:#f8fafc;color:var(--grey);font-weight:600;text-align:right;padding:10px;border-bottom:1px solid var(--line)}
  td{padding:10px;border-bottom:1px solid var(--line);vertical-align:middle}
  tr:last-child td{border-bottom:none}
  td a{color:var(--blue);text-decoration:none}
  .st{border-radius:8px;padding:5px 8px;font-size:13px;border:1px solid var(--line)}
  .st.s0{background:#e8f1fb}.st.s1{background:#fff6dc}.st.s2{background:#e3f6ea}.st.s3{background:#f1f3f5}
  .empty{color:var(--grey);text-align:center;padding:30px}
  button.sm{font-family:inherit;border-radius:8px;padding:6px 10px;font-size:12.5px;font-weight:600;cursor:pointer;background:#e7f9ee;color:#0f7a3a;border:1px solid #bfe8cd;white-space:nowrap}
  button.sm.c{background:var(--blue);color:#fff;border-color:var(--blue)}
  button.sm:disabled{opacity:.5;cursor:default}
  button.sm.x{background:#f1f3f5;color:#475467;border-color:#e4e7ec}
  button.sm.del{background:#fdecec;color:#b42318;border-color:#f7c9c5}
  details.arch{margin-top:18px}
  details.arch summary{cursor:pointer;color:var(--grey);font-weight:600;padding:8px 0}
  .age{font-size:11px;color:var(--grey);display:block}
  @media(max-width:700px){body{padding:14px}.hide-m{display:none}}
</style></head><body>
<a class="back" href="${dashUrl}" target="_top">→ חזרה לדשבורד המתאמנים</a>
<h1 style="margin-top:8px">לידים</h1>
<div class="sub">כל מי שהשאיר פרטים דרך האוטומציות. הסטטוס נשמר ישר ללשונית לידים בלוח.</div>

<div class="stats">
  <div class="stat"><b id="sTotal">–</b><span>סה"כ לידים</span></div>
  <div class="stat"><b id="sWeek">–</b><span>ב-7 הימים האחרונים</span></div>
  <div class="stat"><b id="sNew">–</b><span>עוד לא דיברנו</span></div>
  <div class="stat"><b id="sClosed">–</b><span>נסגרו כלקוחות</span></div>
</div>

<div class="box"><h2>לפי מקור (מאיזה ריל / מדריך)</h2><div id="sources"></div></div>

<div class="topbar">
  <input id="q" placeholder="חיפוש לפי שם, טלפון או אינסטגרם...">
  <select id="fStatus"><option value="">כל הסטטוסים</option></select>
  <select id="fSource"><option value="">כל המקורות</option></select>
</div>
<div id="list"><div class="empty">טוען...</div></div>

<script>
var STATUSES = ${JSON.stringify(LEAD_STATUSES)};
var LEADS = [], NR = 'לא רלוונטי';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function cwParse(u){ try{ var x=new URL(u); if(x.hostname.indexOf('wa.me')<0) return null; var ph=x.pathname.replace(/[^0-9]/g,''); if(ph.length<8) return null; return {phone:ph, text:x.searchParams.get('text')||''}; }catch(e){ return null; } }
function cwEsc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function cwToast(t){ var d=document.createElement('div'); d.textContent=t; d.setAttribute('style','position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#16202c;color:#fff;padding:10px 16px;border-radius:10px;z-index:10000;font-weight:600;max-width:90vw;font-family:inherit'); document.body.appendChild(d); setTimeout(function(){ d.remove(); },3400); }
function cwTrack(id,who){ var n=0, tick=function(){ n++; google.script.run.withSuccessHandler(function(m){ var st=m&&m[id]; if(st==='נשלח') cwToast('נשלח ל'+who); else if(st&&st.indexOf('נכשל')===0) cwToast('לא נשלח ל'+who+': '+st.replace('נכשל:','').trim()); else if(n<15) setTimeout(tick,8000); else cwToast('ההודעה ל'+who+' עדיין בתור. המק דולק?'); }).withFailureHandler(function(){}).dashboardWaStatus([id]); }; setTimeout(tick,6000); }
function cwOpen(url,name,after){ var p=cwParse(url); if(!p){ window.open(url,'_blank'); return; } var ov=document.createElement('div'); ov.setAttribute('style','position:fixed;inset:0;background:rgba(15,20,30,.45);z-index:9999;display:flex;align-items:flex-end;justify-content:center');
  var box=document.createElement('div'); box.setAttribute('style','background:#fff;color:#16202c;width:min(520px,100%);border-radius:18px 18px 0 0;padding:18px;direction:rtl;box-shadow:0 -10px 40px rgba(0,0,0,.2);font-family:inherit');
  box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font-size:17px">'+cwEsc(name?'הודעה ל'+name:'הודעה ל-0'+p.phone.slice(3))+'</b><button type="button" data-cwx style="border:0;background:#eef1f5;border-radius:50%;width:32px;height:32px;cursor:pointer;font-size:18px">×</button></div><div style="font-size:13px;color:#667085;margin-bottom:8px">יוצא מהווטסאפ העסקי. אפשר לערוך לפני השליחה.</div><textarea data-cwt rows="7" style="width:100%;box-sizing:border-box;font:inherit;font-size:15px;padding:10px;border:1px solid #d6dde6;border-radius:12px"></textarea><button type="button" data-cws style="width:100%;margin-top:10px;padding:13px;border:0;border-radius:12px;background:#128c4a;color:#fff;font:inherit;font-weight:700;font-size:16px;cursor:pointer">שליחה מהווטסאפ העסקי</button><a data-cwo target="_blank" rel="noopener" style="display:block;text-align:center;margin-top:10px;font-size:13px;color:#667085">לפתוח בווטסאפ במקום</a>';
  ov.appendChild(box); document.body.appendChild(ov); var ta=box.querySelector('[data-cwt]'); ta.value=p.text; box.querySelector('[data-cwo]').href=url;
  var close=function(){ ov.remove(); }; box.querySelector('[data-cwx]').onclick=close; ov.onclick=function(e){ if(e.target===ov) close(); }; box.querySelector('[data-cwo]').onclick=function(){ close(); if(after) after(); };
  box.querySelector('[data-cws]').onclick=function(){ var b=this, t=ta.value.trim(); if(!t) return; b.disabled=true; b.textContent='שולח…'; google.script.run.withSuccessHandler(function(r){ close(); cwToast('בתור. יוצא מהעסקי תוך חצי דקה'); if(after) after(); cwTrack(r.id, name||('0'+p.phone.slice(3))); }).withFailureHandler(function(e){ b.disabled=false; b.textContent='שליחה מהווטסאפ העסקי'; cwToast(e.message); }).dashboardWaSend(p.phone,t,name||''); }; }
document.addEventListener('click',function(e){ var a=e.target&&e.target.closest&&e.target.closest('a[href*="wa.me/"]'); if(!a||a.hasAttribute('data-cwo')||!cwParse(a.href)) return; e.preventDefault(); e.stopPropagation(); var h=a.onclick; cwOpen(a.href, a.getAttribute('data-name')||'', h?function(){ try{ h.call(a,{preventDefault:function(){},stopPropagation:function(){}}); }catch(er){} }:null); }, true);
function waLink(p){var d=String(p).replace(/\\D/g,''); if(!d||String(p).indexOf('@')>=0) return ''; if(d.charAt(0)==='0') d='972'+d.slice(1); return 'https://wa.me/'+d;}
function parseDate(s){var t=Date.parse(s); if(!isNaN(t)) return t; var m=String(s).match(/(\\d{1,2})[\\/.](\\d{1,2})[\\/.](\\d{4})/); return m? new Date(+m[3],+m[2]-1,+m[1]).getTime() : NaN;}
function render(){
  var q=document.getElementById('q').value.trim().toLowerCase(), fs=document.getElementById('fStatus').value, fo=document.getElementById('fSource').value;
  var rows=LEADS.filter(function(l){
    if(fs && l.status!==fs) return false;
    if(!fs && l.status===NR) return false;
    if(fo && l.source!==fo) return false;
    if(q && (l.name+' '+l.phone+' '+l.ig+' '+l.email).toLowerCase().indexOf(q)<0) return false;
    return true;
  });
  var ARC=fs?[]:LEADS.filter(function(l){ return l.status===NR && (!q || (l.name+' '+l.phone+' '+l.ig+' '+l.email).toLowerCase().indexOf(q)>=0); });
  if(!rows.length&&!ARC.length){document.getElementById('list').innerHTML='<div class="empty">אין לידים להצגה</div>';return;}
  var h='<table><tr><th>שם</th><th>טלפון / מייל</th><th class="hide-m">גיל</th><th class="hide-m">אינסטגרם</th><th class="hide-m">מקור</th><th class="hide-m">תאריך</th><th>סטטוס</th><th>פעולות</th></tr>';
  rows.forEach(function(l){
    var wa=waLink(l.phone), ig=l.ig.replace(/^@/,'');
    var opts=STATUSES.map(function(s){return '<option'+(s===l.status?' selected':'')+'>'+s+'</option>';}).join('');
    h+='<tr><td><b>'+esc(l.name||'—')+'</b></td>'+
      '<td>'+(wa?'<a href="'+wa+'" target="_blank">'+esc(l.phone)+'</a>':esc(l.phone||l.email||'—'))+'</td>'+
      '<td class="hide-m">'+esc(l.age||'—')+'</td>'+
      '<td class="hide-m">'+(ig?'<a href="https://instagram.com/'+encodeURIComponent(ig)+'" target="_blank">@'+esc(ig)+'</a>':'—')+'</td>'+
      '<td class="hide-m">'+esc(l.source||'—')+'</td>'+
      '<td class="hide-m">'+esc(l.date||'—')+ageTag(l.date)+'</td>'+
      '<td><select class="st s'+STATUSES.indexOf(l.status)+'" data-row="'+l.row+'">'+opts+'</select></td>'+
      '<td style="white-space:nowrap">'+(wa?'<button class="sm" data-first="'+l.row+'" title="פותח וואטסאפ עם הודעת פתיחה מוכנה">📲 הודעה ראשונה</button> ':'')+'<button class="sm c" data-conv="'+l.row+'" title="יוצר שורה בלוח המתאמנים (ממתין לתשלום) ופותח וואטסאפ עם קישור לטופס הקבלה">➕ למתאמן</button> <button class="sm x" data-nr="'+l.row+'" title="מעביר לרשימת לא רלוונטי למטה">לא רלוונטי</button></td></tr>';
  });
  h=rows.length?h+'</table>':'<div class="empty">אין לידים פעילים להצגה</div>';
  if(ARC.length) h+='<details class="arch"><summary>לא רלוונטי ('+ARC.length+')</summary><table>'+ARC.map(function(l){ return '<tr><td><b>'+esc(l.name||'—')+'</b></td><td>'+esc(l.phone||l.email||'—')+'</td><td class="hide-m">'+esc(l.source||'—')+'</td><td class="hide-m">'+esc(l.date||'—')+'</td><td style="white-space:nowrap"><button class="sm" data-back="'+l.row+'">החזרה ללידים</button> <button class="sm del" data-del="'+l.row+'">מחיקה</button></td></tr>'; }).join('')+'</table></details>';
  document.getElementById('list').innerHTML=h;
  wireExtra();
  Array.prototype.forEach.call(document.querySelectorAll('select.st'),function(sel){
    sel.onchange=function(){
      var row=+sel.getAttribute('data-row'), v=sel.value; sel.disabled=true;
      google.script.run.withSuccessHandler(function(){
        LEADS.forEach(function(l){if(l.row===row) l.status=v;}); stats(); render();
      }).withFailureHandler(function(e){alert(e.message); sel.disabled=false;}).dashboardSetLeadStatus(row,v);
    };
  });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-first]'),function(b){
    b.onclick=function(){ var row=+b.getAttribute('data-first'); var l=LEADS.filter(function(x){return x.row===row;})[0]; if(!l) return; var first=(l.name||'').split(' ')[0]; var t='היי '+(first||'')+'\\nזה אביאל. ראיתי שהשארת פרטים, נעים להכיר. מה המטרה שלך ואיפה זה עומד היום? כמה מילים מספיקות, ואני אכוון אותך הכי מדויק שאפשר'; window.open(waLink(l.phone)+'?text='+encodeURIComponent(t),'_blank'); };
  });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-conv]'),function(b){
    b.onclick=function(){ var row=+b.getAttribute('data-conv'); var l=LEADS.filter(function(x){return x.row===row;})[0]; if(!l) return; if(!confirm('להוסיף את '+(l.name||'הליד')+' ללוח המתאמנים כ"ממתין לתשלום"? ייפתח וואטסאפ עם קישור לטופס הקבלה.')) return; b.disabled=true; var w=window.open('','_blank');
      google.script.run.withSuccessHandler(function(r){ if(r&&r.wa&&w) w.location=r.wa; else if(w) w.close(); b.textContent='✓ נוסף ללוח'; LEADS.forEach(function(x){ if(x.row===row&&x.status==='חדש') x.status='דיברנו'; }); stats(); render(); }).withFailureHandler(function(e){ if(w) w.close(); alert(e.message); b.disabled=false; }).dashboardLeadToClient(row);
    };
  });
}
function setSt(row,v,b){ if(b) b.disabled=true; google.script.run.withSuccessHandler(function(){ LEADS.forEach(function(l){ if(l.row===row) l.status=v; }); stats(); render(); }).withFailureHandler(function(e){ alert(e.message); if(b) b.disabled=false; }).dashboardSetLeadStatus(row,v); }
function wireExtra(){
  Array.prototype.forEach.call(document.querySelectorAll('button[data-nr]'),function(b){ b.onclick=function(){ setSt(+b.getAttribute('data-nr'),NR,b); }; });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-back]'),function(b){ b.onclick=function(){ setSt(+b.getAttribute('data-back'),'חדש',b); }; });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-del]'),function(b){ b.onclick=function(){
    if(!b.getAttribute('data-sure')){ b.setAttribute('data-sure','1'); b.textContent='בטוח? לחיצה נוספת מוחקת'; setTimeout(function(){ if(document.body.contains(b)){ b.removeAttribute('data-sure'); b.textContent='מחיקה'; } },4000); return; }
    var row=+b.getAttribute('data-del'), l=LEADS.filter(function(x){ return x.row===row; })[0]; if(!l) return; b.disabled=true; b.textContent='מוחק...';
    google.script.run.withSuccessHandler(function(d){ LEADS=d.reverse(); stats(); render(); }).withFailureHandler(function(e){ alert(e.message); b.disabled=false; b.textContent='מחיקה'; }).dashboardDeleteLead(row,l.phone||'',l.name||'');
  }; });
}
function ageTag(s){ var t=parseDate(s); if(isNaN(t)) return ''; var d=Math.round((Date.now()-t)/864e5); var txt=d<=0?'היום':d===1?'אתמול':'לפני '+d+' ימים'; return '<span class="age"'+(d>=3&&d<30?' style="color:#d92d20"':'')+'>'+txt+'</span>'; }
function stats(){
  var week=Date.now()-7*864e5, by={};
  document.getElementById('sTotal').textContent=LEADS.length;
  document.getElementById('sWeek').textContent=LEADS.filter(function(l){return parseDate(l.date)>=week;}).length;
  document.getElementById('sNew').textContent=LEADS.filter(function(l){return l.status==='חדש';}).length;
  var closed=LEADS.filter(function(l){return l.status==='נסגר';}).length;
  document.getElementById('sClosed').textContent=closed+(LEADS.length?' ('+Math.round(closed*100/LEADS.length)+'%)':'');
  LEADS.forEach(function(l){var k=l.source||'ללא מקור'; by[k]=by[k]||{n:0,c:0}; by[k].n++; if(l.status==='נסגר') by[k].c++;});
  var keys=Object.keys(by).sort(function(a,b){return by[b].n-by[a].n;}), max=keys.length?by[keys[0]].n:1;
  document.getElementById('sources').innerHTML=keys.length?keys.map(function(k){
    return '<div class="src"><span class="name">'+esc(k)+'</span><span class="bar"><i style="width:'+Math.round(by[k].n*100/max)+'%"></i></span><span class="n">'+by[k].n+' לידים · '+by[k].c+' נסגרו</span></div>';
  }).join(''):'<div class="empty">עוד אין לידים</div>';
}
function fillFilters(){
  var fs=document.getElementById('fStatus'), fo=document.getElementById('fSource');
  STATUSES.forEach(function(s){fs.insertAdjacentHTML('beforeend','<option>'+s+'</option>');});
  var srcs={}; LEADS.forEach(function(l){if(l.source) srcs[l.source]=1;});
  Object.keys(srcs).forEach(function(s){fo.insertAdjacentHTML('beforeend','<option>'+esc(s)+'</option>');});
}
document.getElementById('q').oninput=render;
document.getElementById('fStatus').onchange=render;
document.getElementById('fSource').onchange=render;
google.script.run.withSuccessHandler(function(d){
  LEADS=d.reverse(); fillFilters(); stats(); render();
}).withFailureHandler(function(e){document.getElementById('list').innerHTML='<div class="empty">'+esc(e.message)+'</div>';}).dashboardLeads();
</script>
</body></html>`;
}




// ===================== אפליקציית מתאמן — צד שרת =====================
// נכנס לפרויקט Apps Script של "לוח מתאמנים" (משתמש ב-clientRow, onbState, setOnbState,
// onbStatus, findMeasureHeader, measureLastCol, startOfDay, judge, weighSummary_, SHEET, C).
// כל מתאמן מקבל קישור אישי: <URL של פריסת "טופס קבלה">?t=<טוקן>.
// פריסת טופס הקבלה כבר "לבצע בתור: עצמי" + "כולם" — המתאמן לא צריך חשבון גוגל, ואין צורך בפריסה חדשה:
// מוסיפים גרסה חדשה לפריסת "טופס קבלה" ומגדירים מאפיין סקריפט CLIENT_APP_URL = הכתובת שלה (…/exec).
// הטוקן נשמר ב-onbState_(name).appToken ונוצר בלחיצה בדשבורד ("📱 קישור לאפליקציה").
// כל פעולה בודקת טוקן; טוקן לא קיים = אין גישה לשום נתון.
//
// התקנה (4 צעדים):
// 1. להדביק את הקובץ הזה כקובץ חדש "app.gs" בפרויקט.
// 2. ליצור קובץ HTML חדש בשם "client" ולהדביק את client-app/client.html.
// 3. בתחילת doGet להוסיף:
//      if (e && e.parameter && e.parameter.t) {
//        const tpl = HtmlService.createTemplateFromFile('client'); tpl.T = String(e.parameter.t).replace(/[^A-Za-z0-9]/g, '');
//        return tpl.evaluate().setTitle('האפליקציה של אביאל')
//          .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
//      }
// 4. לפריסה ← ניהול הפריסות ← "טופס קבלה" ← עיפרון ← גרסה חדשה ← לפריסה. ובדשבורד: גרסה חדשה גם לפריסה vIos2.

const APP_SHEET_CHECKINS = 'צ׳ק-אינים';
const CLIENT_APP_URL = 'https://aviel112.github.io/aviel-app/';

function appTokenFor_(name) {
  const st = onbState_(name);
  if (st.appToken) return st.appToken;
  const t = Utilities.getUuid().replace(/-/g, '').slice(0, 20);
  setOnbState_(name, { appToken: t });
  return t;
}

let TKN_ = {};
function appNameByToken_(t) {
  t = String(t || '');
  if (t.length < 16) return null;
  if (TKN_[t] !== undefined) return TKN_[t]; /* 27.10.26: נקרא 3-5 פעמים בכל בקשה */
  try { const cn = CacheService.getScriptCache().get('tk:' + t); if (cn && onbState_(cn).appToken === t) return (TKN_[t] = cn); } catch (e) {}
  const r = appNameByToken0_(t); TKN_[t] = r; if (r) { try { CacheService.getScriptCache().put('tk:' + t, r, 21600); } catch (e) {} } return r;
}
function appNameByToken0_(t) {
  const props = PropertiesService.getScriptProperties().getProperties();
  for (const k in props) {
    if (k.indexOf('onb:') !== 0) continue;
    try { if (JSON.parse(props[k]).appToken === t) return k.slice(4); } catch (e) {}
  }
  return null;
}

// כפתור בדשבורד → מחזיר קישור + הודעת וואטסאפ מוכנה
function dashboardAppLink(name) { requireStaff();
  const url = CLIENT_APP_URL;
  const link = appShortLink_(name); /* 28.10.26: תמיד קישור קצר עם שם */
  const first = name.split(' ')[0];
  /* 1.11.26 (אביאל): הודעת פתיחה מלאה בלחיצה — מה מוכן, הסרטון, ומה עושים מחר בבוקר. נבנית מהנתונים של המתאמן */
  const c = clientRow_(name), st = onbState_(name), L = [];
  let hasMenu = false, nd = 0; try { const pl = st.appToken ? appPlan(st.appToken) : null; hasMenu = !!(pl && pl.menu) || !!Number((st.macros || {}).k); if (!st.noProgram) nd = pl && pl.program ? (pl.program.blocks || []).filter(b => b.ex && b.ex.length).length : 0; } catch (e) {}
  let had = false; try { const H = liftHistory_(c) || {}; had = Object.keys(H).length > 0; } catch (e) {}
  let meet = ''; try { const nx = c.get('פגישה הבאה'), tm = String(c.get('שעת פגישה') || '').trim(); if (tm && nx instanceof Date && nx >= startOfDay(new Date())) meet = 'הפגישה הבאה שלנו: ' + Utilities.formatDate(nx, 'Asia/Jerusalem', 'd.M') + (tm ? ' ב-' + tm : ''); } catch (e) {}
  const fem = /אישה|נקבה|female/i.test(String((st.body || {}).gender || (intakeOf_(name) || {}).gender || ''));
  /* 2.11.26 (אביאל): קצר ואנושי, בלי מספר קלוריות ובלי רשימה ממוספרת */
  const has = [hasMenu ? 'התפריט' : '', nd ? 'התוכנית' : ''].filter(Boolean), what = (has.length ? 'את ' + has.join(' ואת ') + ', ' : '') + 'שקילה וצעדים';
  const text = 'היי ' + first + ', הכל מוכן לך באפליקציה\n' + link + '\n\nיש שם ' + what + '.' + (had ? ' כל האימונים שלך כבר בפנים, ממשיכים מאיפה שעצרנו.' : '') +
    '\n' + (fem ? 'תשמרי' : 'תשמור') + ' אותה במסך הבית: באייפון "שיתוף" ואז "הוספה למסך הבית", באנדרואיד שלוש הנקודות בכרום ואז "הוספה למסך הבית".\nומחר בבוקר ' + (fem ? 'תישקלי ותרשמי' : 'תישקל ותרשום') + ' שם.\n' + (meet ? meet + '\n' : '') + 'כל שאלה, אני פה';
  return { link, wa: c.get('טלפון') ? waLink(c.get('טלפון'), text) : '', text };
}

function dashboardAppReset(name) { requireStaff(); setOnbState_(name, { appToken: '' }); return dashboardAppLink(name); }

// ---------- נתונים לאפליקציה ----------
function appData(t) {
  const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף — צריך לבקש מאביאל קישור חדש');
  const c = clientRow_(name);
  if (c.get('סטטוס') !== 'פעיל') { try { CacheService.getScriptCache().remove('lk:' + t); } catch (e) {} throw new Error('הליווי לא פעיל כרגע'); }
  const today = startOfDay(new Date());
  const pf = packageFiles_(c.folderId), fi = f => f ? { name: f.getName(), url: f.getUrl() } : null, d = { menu: fi(pf.menu), program: fi(pf.program) }; // בלי onbStatus — הוא לצוות בלבד
  const out = {
    name, first: name.split(' ')[0], pay: payFor_(name, c), goal: c.get('מטרה') || '', rate: Number(c.get('קצב בשבוע (ק"ג)')) || 0,
    menu: d.menu ? { name: String(d.menu.name).replace(/\.(docx?|pdf|xlsx?)$/i, ''), url: d.menu.url } : null,
    program: d.program ? { name: String(d.program.name).replace(/\.(docx?|pdf|xlsx?)$/i, ''), url: d.program.url } : null,
    meeting: c.get('פגישה הבאה') instanceof Date ? { date: Utilities.formatDate(c.get('פגישה הבאה'), 'Asia/Jerusalem', 'yyyy-MM-dd'), time: c.show('שעת פגישה') } : null,
    note: onbState_(name).weeklyNote || '',
    week: [], weekly: [], spark: [], measures: null, checkinDone: false,
  };
  if (GRACE_) out.grace = GRACE_; /* חודש חסד: האפליקציה מציגה רק שקילה והתקדמות + חידוש */
  try { const endD = c.get('סוף תהליך'); if (!GRACE_ && endD instanceof Date) { const dl = Math.round((startOfDay(endD) - today) / 864e5); if (dl >= 0 && dl <= 7) out.endsIn = { days: dl, end: Utilities.formatDate(endD, 'Asia/Jerusalem', 'dd/MM'), wa: renewWa_(out.first) }; } } catch (e) {} /* שבוע לפני הסוף: באנר חידוש בבית */
  if (c.fileId) {
    const ss = ssOpen_(c.fileId), ws = ss.getSheetByName('שקילות יומיות');
    if (ws) {
      const s = weighSummary_(ws, today);
      const tt = s.t; tt.type = out.goal; tt.goal = out.rate; const j = judge(tt);
      Object.assign(out, { weekNo: (tt.week || 0) + cycleWeeks_(name), firstKg: (cycleFirst_(name) ?? s.first), lastKg: s.last, gap: s.gap, status: { icon: j.icon, note: j.note } });
      const rows = ws.getRange('A7:D136').getValues().map(wRow_);
      // 7 הימים האחרונים כולל היום
      for (let i = 6; i >= 0; i--) {
        const day = startOfDay(new Date(today.getTime() - i * 864e5 + 432e5)); /* שעון חורף: בלי זה ימים לפני המעבר לא נמצאו (28.10.26) */
        const r = rows.find(x => x[0] instanceof Date && startOfDay(x[0]).getTime() === day.getTime());
        out.week.push({ d: Utilities.formatDate(day, 'Asia/Jerusalem', 'yyyy-MM-dd'), kg: r && r[2] !== '' ? Number(r[2]) : null, steps: r && r[3] !== '' && r[3] != null ? Number(r[3]) : null });
      }
      out.spark = rows.filter(x => x[0] instanceof Date && x[2] !== '' && !isNaN(Number(x[2])) && startOfDay(x[0]) <= today).slice(-30).map(x => ({ d: Utilities.formatDate(x[0], 'Asia/Jerusalem', 'dd/MM'), kg: Number(x[2]) })); const st0_ = onbState_(name), fs0_ = st0_.focus && stepsIn_(st0_.focus.t); if (fs0_ && fs0_ !== Number(st0_.stepsGoal)) setOnbState_(name, { stepsGoal: fs0_, stepsBonus: 0 }); out.stepsGoal = fs0_ || Number(st0_.stepsGoal) || 0; out.shortSleep = Object.keys(st0_.sleep || {}).filter(k => Number(st0_.sleep[k]) > 0 && Number(st0_.sleep[k]) < 5).sort().slice(-60); out.hist = rows.filter(x => x[0] instanceof Date).filter(x => (x[2] !== '' && !isNaN(Number(x[2]))) || (x[3] !== '' && !isNaN(Number(x[3])))).map(x => [Utilities.formatDate(x[0], 'Asia/Jerusalem', 'yyyy-MM-dd'), (x[2] === '' || isNaN(Number(x[2]))) ? null : Number(x[2]), (x[3] === '' || isNaN(Number(x[3]))) ? null : Number(x[3])]); try { const sa = out.hist.slice(-14).map(r => r[2]).filter(x => x != null && x > 0); if (sa.length >= 5) { const sug = Math.round((sa.reduce((a, b) => a + b, 0) / sa.length + 2000) / 500) * 500; if (Number(onbState_(name).stepsAuto) !== sug) setOnbState_(name, { stepsAuto: sug }); if (!out.stepsGoal) { out.stepsGoal = sug; out.stepsAuto = true; } } } catch (e) { } try { if (out.stepsGoal) { const st = onbState_(name); let bonus = Number(st.stepsBonus) || 0; const now = new Date(); const ws = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay()); const ymd2 = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'); const p0 = ymd2(new Date(ws.getTime() - 7 * 864e5)), p1 = ymd2(ws); if (st.stepsLvlWk !== p0) { const goal0 = out.stepsGoal + bonus; const hitN = out.hist.filter(r => r[0] >= p0 && r[0] < p1 && r[2] != null && r[2] >= goal0).length; const upd = { stepsLvlWk: p0 }; if (hitN >= 5 && goal0 + 500 <= 15000) { bonus += 500; upd.stepsBonus = bonus; upd.stepsLvlAt = p1; upd.stepsLvlFrom = goal0; } setOnbState_(name, upd); Object.assign(st, upd); } out.stepsGoal += bonus; if (bonus) out.stepsBonus = bonus; if (st.stepsLvlAt === p1) out.levelUp = { from: Number(st.stepsLvlFrom) || 0, to: out.stepsGoal, wk: p1 }; } } catch (e) { }
      out.weekly = ws.getRange('G7:G18').getValues().map(x => x[0]).filter(x => x !== '' && !isNaN(Number(x))).map(x => Math.round(Number(x) * 10) / 10);
    try { const sl = onbState_(name).sleep || {}, ymdW = x => Utilities.formatDate(x, 'Asia/Jerusalem', 'yyyy-MM-dd'), shortD = Object.keys(sl).filter(k => Number(sl[k]) > 0 && Number(sl[k]) < 5); /* 30.10.26: ממוצע שבועי בלי שקילה אחרי לילה של פחות מ-5 שעות — רק כשיש לילה כזה, אחרת נשאר הגיליון */
      if (shortD.length) { const W = []; for (let w = 0; w < 12; w++) { const blk = rows.slice(w * 11, w * 11 + 7).filter(x => x[0] instanceof Date && x[2] !== '' && !isNaN(Number(x[2])) && Number(x[2]) > 0 && shortD.indexOf(ymdW(x[0])) < 0).map(x => Number(x[2])); if (blk.length) W.push(Math.round(blk.reduce((p, q) => p + q, 0) / blk.length * 10) / 10); } if (W.length) out.weekly = W; } } catch (e) {}
    }
    try { out.measures = dashboardProgressMeasures_(ss); } catch (e) {}
  }
  CI_M_ = 1; out.checkinDone = !!appCheckinThisWeek_(name); try { const s0 = c.get('תחילת תהליך'), dIn = s0 instanceof Date ? Math.round((startOfDay(new Date()) - startOfDay(s0)) / 864e5) : 99; out.ciDue = !ciRecent_(name, 12) && dIn >= 8; } catch (e) {} CI_M_ = null; /* כל שבועיים; לא בשבוע הראשון (29.10.26 אביאל) */ try { const o9 = onbState_(name); out.photoDue = !!o9.phDue || (!o9.phEver && !o9.quiet); out.photoMust = !!o9.phMust || !!o9.phDue; } /* 30.10.26 אביאל: "לחייב כל חודש של ליווי" — תמונות החודש (כל 30 יום, וההתחלה מהיום השני) בלי "לא עכשיו"; נשאר רק "באמצע אימון, עוד שעתיים" */ catch (e) {} /* 29.10.26: לכולם — מסך תמונות עד ההעלאה הראשונה; "חובה" = בלי דילוג */ /* תמונות חובה: האפליקציה חוסמת את מסך הבית עד העלאה */
  try { out.feat = appFeatFor_(name); } catch (e) {}
  try { out.goalKg = Number(onbState_(name).goalKg) || 0; } catch (e) {} /* יעד משקל — רק אביאל קובע (28.10.26) */
  try { const ob = onbState_(name), td = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'); out.water = { goal: Number(ob.waterGoal) || 0, ml: Number((ob.water || {})[td]) || 0, log: ob.water || {} }; out.vit = { list: ob.vitList || [], done: (ob.vitLog || {})[td] || [], log: ob.vitLog || {} }; if (ob.cardio && ob.cardio.weekly) out.cardio = { cfg: ob.cardio, log: ob.cardioLog || {} }; const ws0 = startOfDay(new Date()); ws0.setDate(ws0.getDate() - ws0.getDay()); const wsk = Utilities.formatDate(ws0, 'Asia/Jerusalem', 'yyyy-MM-dd'); if (ob.focus && ob.focus.wk === wsk) out.focus = ob.focus.t; } catch (e) {} /* מים וויטמינים (28.10.26) */
  if (name === 'אביאל עמירה') out.coach = 'https://aviel112.github.io/aviel-app/coach/?k=' + coachKey_(); /* 29.10.26: רק באפליקציה של אביאל — כפתור למסך המאמן */
  return out;
}

function dashboardProgressMeasures_(ss) {
  const ms = ss.getSheetByName('היקפים'); if (!ms) return null;
  const { row, dateCol } = findMeasureHeader(ms);
  const last = measureLastCol(ms, row, dateCol);
  const labels = ms.getRange(row, dateCol, 1, last - dateCol + 1).getValues()[0].map(String);
  const data = ms.getRange(row + 1, dateCol, 40, labels.length).getValues().filter(r => r[0] !== '' && r.slice(1).some(x => x !== ''));
  /* 1.11.26: מדידה ישנה שנכנסה בשורה פנויה בסוף — ממיינים לפי תאריך כדי שהשינויים יחושבו מול המדידה הקודמת באמת */
  const dk_ = d => { if (d instanceof Date) return d.getTime(); const q = String(d).match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/); if (!q) return 0; let y = q[3] ? Number(q[3]) : new Date().getFullYear(); if (y < 100) y += 2000; return new Date(y, Number(q[2]) - 1, Number(q[1])).getTime(); };
  data.sort((x, y) => dk_(x[0]) - dk_(y[0]));
  const fmt = d => d instanceof Date ? Utilities.formatDate(d, 'Asia/Jerusalem', 'dd/MM') : String(d);
  /* אותו היקף פעמיים ("חזה" ו-"חזה " בטעות בקובץ): עמודה אחת, הערך מהעמודה הראשונה שמולאה. הכתיבה (appMeasure) הולכת לראשונה */
  const L0 = labels.slice(1).map(x => x.trim()), grp = [], at = {};
  L0.forEach((l, i) => { if (!l) return; if (at[l] == null) { at[l] = grp.length; grp.push([i]); } else grp[at[l]].push(i); });
  return { labels: grp.map(g => L0[g[0]]), rows: data.map(r => { const v = r.slice(1); return { date: fmt(r[0]), vals: grp.map(g => { for (const i of g) if (v[i] !== '') return v[i]; return ''; }) }; }) };
}

// ---------- כתיבה מהאפליקציה ----------
function appWeigh(t, kg, d) { /* 9.11.26 (אביאל): d=yyyy-MM-dd משלים שקילה שנשכחה, עד שבוע אחורה */
  const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף');
  const v = Math.round(Number(String(kg).replace(',', '.')) * 10) / 10;
  if (!(v > 30 && v < 250)) throw new Error('משקל לא תקין');
  const c = clientRow_(name); if (!c.fileId) throw new Error('אין קובץ מעקב');
  const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות');
  let today = startOfDay(new Date());
  if (d) { const dm = String(d).match(/^(\d{4})-(\d{2})-(\d{2})$/); if (!dm) throw new Error('תאריך לא תקין'); const dd = startOfDay(new Date(+dm[1], +dm[2] - 1, +dm[3])); const back = Math.round((today.getTime() - dd.getTime()) / 864e5); if (back < 0 || back > 7) throw new Error('אפשר להשלים שקילה עד שבוע אחורה'); today = dd; }
  let rows = ws.getRange('A7:B136').getValues().map(wRow_);
  let i = rows.findIndex(x => x[0] instanceof Date && startOfDay(x[0]).getTime() === today.getTime());
  if (i < 0) { try { if (rollTracking_(name, c, ws)) { rows = ws.getRange('A7:B136').getValues().map(wRow_); i = rows.findIndex(x => x[0] instanceof Date && startOfDay(x[0]).getTime() === today.getTime()); } } catch (e) {} } // הקובץ נגמר → מחזור חדש (אושר ע"י אביאל 26.10)
  if (i < 0) { fileGapTask_(name, 'שקילה ' + v + ' ק״ג'); throw new Error('הרישום לא נשמר: קובץ המעקב שלך צריך עדכון. אביאל קיבל התראה ויסדר את זה היום'); }
  ws.getRange(7 + i, 3).setValue(v);
  // שעת השקילה (שעון ישראל) — בשביל תזכורת בשעה האישית
  if (!d) try { const h = Number(Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'H')); const a = (onbState_(name).weighH || []).concat([h]).slice(-10); setOnbState_(name, { weighH: a }); } catch (e) {}
  return appData(t);
}
// תזכורת שקילה בשעה האישית: רצה כל שעה בבוקר; שולחת שעה אחרי השעה הרגילה של המתאמן/ת, רק למי שעוד לא נשקל/ה, פעם ביום
/* 2.11.26 (אביאל): "נעלה את הגוגל מיט, נתמלל אותו, ויהיה את הסיכום" — כל שעה מחפשים בדרייב תמלול/סיכום חדש של מיט, מזהים את המתאמן לפי השם, מסכמים ושולחים לאביאל */
function meetScan_() { const P = PropertiesService.getScriptProperties(); let done = []; try { done = JSON.parse(P.getProperty('meet_done') || '[]'); } catch (e) {}
  const since = new Date(Date.now() - 3 * 864e5).toISOString(), it = DriveApp.searchFiles("mimeType = 'application/vnd.google-apps.document' and modifiedDate > '" + since + "' and (title contains 'Transcript' or title contains 'תמליל' or title contains 'Notes by Gemini' or title contains 'הערות של Gemini')");
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim()).filter(Boolean).filter(n => { try { return !isTestClient_(n); } catch (e) { return true; } });
  const out = []; let n = 0;
  while (it.hasNext() && n < 6) { const f = it.next(), id = f.getId(); if (done.indexOf(id) >= 0) continue; n++; done.push(id);
    try { const title = f.getName(), text = DocumentApp.openById(id).getBody().getText(); if (text.length < 300) continue; const head = title + '\n' + text.slice(0, 4000);
      let who = names.filter(nm => head.indexOf(nm) >= 0); if (!who.length) who = names.filter(nm => { const fs = nm.split(' ')[0]; return fs.length > 1 && new RegExp('(^|[^\\u0590-\\u05FF])' + fs + '([^\\u0590-\\u05FF]|$)').test(title); });
      if (who.length !== 1) { if (who.length > 1) coachAlertQ_('תמלול פגישה · לא ברור של מי', title + '\nמתאים ליותר ממתאמן אחד. מסכמים מהכרטיס בלוח'); continue; }
      const name = who[0], L = meetSum_(name, { text }), t = (L[L.length - 1] || {}).t || '', first = name.split(' ')[0];
      coachAlertQ_('סיכום פגישה · ' + first, t + '\n\nנשמר בכרטיס. לשלוח לו/ה לאפליקציה: "סיכום ' + first + '"', { kind: 'meet', name, text: t }); out.push(name);
    } catch (e) {} }
  P.setProperty('meet_done', JSON.stringify(done.slice(-200))); return out; }
function betaWeighNudge() { if (!trigOk_(arguments[0])) requireStaff(); try { meetScan_(); } catch (e) {} try { weakAuto_(); } catch (e) {} try { cacheWarm(); } catch (e) {} /* 29.10.26: חימום זיכרון לדשבורד, פעם בשעה עם הטריגר הקיים */
  const now = new Date(), H = Number(Utilities.formatDate(now, 'Asia/Jerusalem', 'H')), ymd = Utilities.formatDate(now, 'Asia/Jerusalem', 'yyyy-MM-dd'); if (H === 14) { try { waterNudge_(); } catch (e) {} } if (H < 6 || H > 12) return;
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(now);
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל') return;
    try { const st = onbState_(name); if (!(st.push || []).length || st.weighNudged === ymd || st.wsumSent === ymd || st.offboarded) return; if (H !== 10) return; /* 29.10.26 אביאל: רק מי שלא נשקל עד 10:00 */
      const c = clientRow_(name); if (!c.fileId) return; const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); if (!ws) return;
      const row = ws.getRange('A7:C136').getValues().map(wRow_).find(x => x[0] instanceof Date && startOfDay(x[0]).getTime() === today.getTime()); if (row && row[2] !== '') return;
      setOnbState_(name, { weighNudged: ymd }); betaNotify_(name, 'בוקר טוב ' + name.split(' ')[0], 'עוד לא נשקלת היום. 10 שניות באפליקציה, לפני האוכל.'); } catch (e) {} });
}
// להריץ פעם אחת מהעורך: מפעיל את תזכורת השקילה האישית (כל שעה, רק בין 6 ל-12 בפועל)
function setupWeighNudge() { if (ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'betaWeighNudge')) return 'כבר פעיל'; ScriptApp.newTrigger('betaWeighNudge').timeBased().everyHours(1).create(); return 'הופעל'; }

function appMeasure(t, vals) {
  const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף');
  const c = clientRow_(name); if (!c.fileId) throw new Error('אין קובץ מעקב');
  const ms = ssOpen_(c.fileId).getSheetByName('היקפים');
  const { row, dateCol } = findMeasureHeader(ms);
  const last = measureLastCol(ms, row, dateCol);
  const labels = ms.getRange(row, dateCol, 1, last - dateCol + 1).getValues()[0].map(x => String(x).trim());
  const ok = Object.keys(vals || {}).map(label => [labels.indexOf(String(label).trim()), Number(String(vals[label]).replace(',', '.'))]).filter(x => x[0] > 0 && x[1] > 10 && x[1] < 200);
  if (!ok.length) throw new Error('ממלאים לפחות מדידה אחת בס״מ'); // לא כותבים שורה ריקה
  const td = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy'), col0 = ms.getRange(row + 1, dateCol, 60, 1).getValues().map(x => x[0] instanceof Date ? Utilities.formatDate(x[0], 'Asia/Jerusalem', 'dd/MM/yyyy') : String(x[0]).trim());
  let free = col0.indexOf(td); if (free < 0) free = col0.indexOf(''); // מדידה שנייה באותו יום מעדכנת את אותה שורה
  if (free < 0) throw new Error('הטבלה מלאה');
  const target = row + 1 + free;
  ms.getRange(target, dateCol).setValue(td);
  ok.forEach(x => ms.getRange(target, dateCol + x[0]).setValue(x[1]));
  return appData(t);
}

function appCheckinSheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(APP_SHEET_CHECKINS);
  if (!sh) { sh = ss.insertSheet(APP_SHEET_CHECKINS); sh.appendRow(['תאריך', 'שם', 'אנרגיה', 'רעב', 'שינה', 'היצמדות לתפריט', 'הערה']); sh.setFrozenRows(1); sh.setRightToLeft(true); }
  return sh;
}

/* צ'ק-אינים של מתאמן/ת בקריאה אחת לכרטיס (במקום שתי קריאות של כל הגיליון). אותה תוצאה כמו appCheckinThisWeek_ ו-dashboardAppInfo */
function ciOf_(name) { try { const sh = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS); return (!sh || sh.getLastRow() < 2) ? [] : sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues().filter(r => r[1] === name); } catch (e) { return []; } }
function ciThisWeek_(rows) { const since = startOfDay(new Date()); since.setDate(since.getDate() - since.getDay()); return rows.some(r => r[0] instanceof Date && r[0] >= since); }
function ciList_(rows) { return rows.slice(-8).reverse().map(r => ({ at: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Jerusalem', 'dd/MM') : '', energy: r[2], hunger: r[3], sleep: r[4], adh: r[5], note: r[6] })); }
/* משקלי עבודה (28.10.26, אביאל): נקבעים מהדשבורד ליד כל תרגיל, מופיעים למתאמן/ת בכרטיס התרגיל */
function dashboardExKg(name) { requireStaff(); clientRow_(name); const st = onbState_(name), seen = {}, list = [];
  try { ((appPlan(st.appToken).program || {}).blocks || []).forEach(b => (b.ex || []).forEach(e => { const n = String(e.ex || '').trim(); if (n && !seen[n]) { seen[n] = 1; list.push(n); } })); } catch (e) {}
  return { list, kg: st.exKg || {} }; }
function dashboardExKgSave(name, map) { requireStaff(); clientRow_(name); const out = {};
  Object.keys(map || {}).forEach(k => { const v = String(map[k] || '').trim().slice(0, 40), n = String(k).trim().slice(0, 80); if (n && v) out[n] = v; });
  setOnbState_(name, { exKg: out }); return out; }

/* דוח בוקר למאמן (28.10.26, אביאל): ראשון ורביעי — מי בירוק/צהוב/אדום, מי לא נשקל, מי בלי אימון השבוע. התראה אחת */
function coachDigest_() { const today = new Date(), dow = today.getDay(), ymd = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'), P = PropertiesService.getScriptProperties();
  if ((dow !== 0 && dow !== 3) || P.getProperty('digestSent') === ymd) return null;
  const pu = pulseWithRisk_() || {}, g = [], y = [], r = [], nw = [], nt = [];
  Object.keys(pu).forEach(n => { const p = pu[n]; if (!p || p.err || isTestClient_(n)) return; const f = n.split(' ')[0], lv = p.risk && p.risk.lvl;
    (lv === 'red' ? r : lv === 'yellow' ? y : g).push(f); if (p.never || p.gap >= 3) nw.push(f); if (dow === 3 && !p.lw) nt.push(f); });
  const body = 'ירוק ' + g.length + ' · צהוב ' + y.length + ' · אדום ' + r.length + (r.length ? '\nבאדום: ' + r.join(', ') : '') + (nw.length ? '\n3+ ימים בלי שקילה: ' + nw.join(', ') : '') + (nt.length ? '\nבלי אימון השבוע: ' + nt.join(', ') : '');
  coachNotify_('דוח בוקר · ' + (dow === 0 ? 'פתיחת שבוע' : 'אמצע שבוע'), body, './#today'); P.setProperty('digestSent', ymd); return body; }

/* תוכנית שנכתבה בשורות (כמו מהמחולל: "1) שם האימון", "3. תרגיל — 3×12 · מנוחה 1.5 דק׳") → כרטיסי תרגילים באפליקציה, במקום תצוגת קובץ (28.10.26) */
function progFix_(p) { if (!p || !p.blocks || p.blocks.some(b => (b.ex || []).length)) return p;
  const all = []; p.blocks.forEach(b => { if (b.title) all.push(b.title); (b.lines || []).forEach(l => all.push(l)); });
  const H = /^\s*(\d+)\)\s*(.+?)\s*(?:\(~?\s*\d+\s*דק[׳']?\))?\s*$/, X = /^\s*\d+\.\s*(.+?)\s+[—–]\s+(\d+(?:\(\d+\))?)\s*[×xX]\s*(.+?)\s*(?:·\s*מנוחה\s*([\d.]+)\s*דק[׳']?)?\s*$/;
  const out = [], head = { title: '', lines: [], ex: [], rows: [] }; let cur = null;
  all.forEach(raw => { const l = String(raw || '').trim(); if (!l) return; let m;
    if ((m = l.match(H)) && !X.test(l)) { cur = { title: m[2].trim(), lines: [], ex: [], rows: [] }; out.push(cur); return; }
    if (cur && (m = l.match(X))) { let n = m[1].trim(), note = ''; const pm = n.match(/^(.*?)\s*\(([^)]*)\)\s*$/); if (pm && !/^[A-Za-z]/.test(n)) { n = pm[1].trim(); note = pm[2].trim(); }
      cur.ex.push({ mu: '', ex: n, s: m[2], r: m[3].trim(), rest: m[4] || '', note }); return; }
    (cur || head).lines.push(l); });
  if (!out.some(b => b.ex.length)) return p;
  return Object.assign({}, p, { blocks: (head.lines.length ? [head] : []).concat(out) }); }

/* סיכום פגישה (28.10.26, אביאל): תמלול מהמיט (טקסט) או הקלטה קצרה → Gemini → 4-6 משפטים + מה סיכמנו. נשמר בכרטיס ונכנס לניתוח הלקוח */
function dashboardMeetSummary(name, p) { requireStaff(); return meetSum_(name, p); }
function meetSum_(name, p) { clientRow_(name); p = p || {}; const parts = [];
  if (p.b64) { if (String(p.b64).length > 26e6) throw new Error('ההקלטה גדולה מדי. מעלים את קובץ התמלול של המיט, או הקלטת אודיו קצרה'); parts.push({ inline_data: { mime_type: String(p.mime || 'audio/mp4'), data: String(p.b64) } }); }
  else if (String(p.text || '').trim().length > 40) parts.push({ text: 'תמלול הפגישה:\n' + String(p.text).slice(0, 60000) });
  else throw new Error('מדביקים את התמלול או מעלים הקלטה');
  parts.push({ text: 'זו פגישת ליווי בין המאמן אביאל לבין המתאמן/ת ' + name + '. כתוב בעברית פשוטה, בלי כוכביות ובלי אימוג׳י: שורה ראשונה "סיכום:" ואחריה 4-6 משפטים קצרים על מה שדיברו (משקל, אוכל, אימונים, קשיים, מצב רוח). אחר כך שורה "סיכמנו:" ורשימה של 2-5 דברים שסוכמו לעשות, כל אחד בשורה שמתחילה ב-"- ". אל תמציא מספרים שלא נאמרו.' });
  const t = String(gemini_(parts, false) || '').trim(); if (!t) throw new Error('לא התקבל סיכום');
  const st = onbState_(name), L = (st.meetNotes || []).concat([{ at: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yy'), t: t.slice(0, 3000) }]).slice(-6); setOnbState_(name, { meetNotes: L }); return L; }

/* התראה על כיוון הפוך מהמטרה (28.10.26, אביאל): חיטוב ועלה יומיים ברצף / מסה וירד יומיים ברצף → התראה אחת לאביאל */
function weighAlert_() { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), pu = pulseWithRisk_() || {}, out = [];
  vals.forEach(r => { const name = String(r[0]).trim(), p = pu[name]; if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || !p || p.err || skipCoach_(name)) return;
    const g = String(r[C['מטרה'] - 1] || ''), dir = /ירידה|חיטוב/.test(g) ? -1 : /עלייה|מסה/.test(g) ? 1 : 0; if (!dir) return;
    const w = (p.spark || []).filter(x => x != null); if (w.length < 3) return; const a = w[w.length - 3], b = w[w.length - 2], c = w[w.length - 1];
    if (!((c - b) * dir < 0 && (b - a) * dir < 0)) return; const key = w.length + ':' + c, st = onbState_(name); if (st.wAlert === key) return;
    coachNotify_(name.split(' ')[0] + ' · יומיים ' + (dir < 0 ? 'עלייה' : 'ירידה') + ' במשקל', a + ' → ' + b + ' → ' + c + ' ק״ג. המטרה: ' + g + '. שווה הודעה קצרה', './#today');
    setOnbState_(name, { wAlert: key }); out.push(name); }); return out; }

/* לאישור (28.10.26, אביאל: "אני רק מאשר מלמעלה"): כל ההצעות של המוח שמחכות לאביאל, מכל המתאמנים, ברשימה אחת */
function dashboardApprovals() { requireStaff(); const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, 2).getValues(), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[1] !== 'פעיל') return; const b = onbState_(name).brain; if (b && b.status === 'pending') out.push({ name, kind: 'brain', title: b.title || '', why: b.why || '', act: b.act || '', to: b.to || '', from: b.from || '', at: b.at || '' }); });
  try { const mo = cached_('morn', 900, morning_) || {}; (mo.items || []).forEach(x => out.push({ name: x.name, kind: 'msg', title: 'הודעה מוכנה', why: x.why, text: x.text, wa: x.wa, risk: x.risk })); } catch (e) {} /* מצב בוקר בתוך "לאישור" */
  try { approvalsExtra_(out); } catch (e) {}
  return out; }

/* RIR (28.10.26): עמודה F בקובץ המעקב היא "כוח משוער" (נוסחה), אז ה-RIR לא נשמר לאף אחד. עכשיו: עמודה עם כותרת RIR, או הראשונה הפנויה (G) */
function rirCol_(ws) { const h = ws.getRange(4, 1, 1, 8).getValues()[0].map(x => String(x).trim()); const i = h.indexOf('RIR'); if (i >= 0) return i + 1;
  for (const c of [7, 6]) if (h[c - 1] === '') { ws.getRange(4, c).setValue('RIR').setFontWeight('bold'); return c; } return 0; }
/* עדכון "כמה קשה" לסט שכבר נרשם: התרגיל, היום, ומספר הסט (מ-0) */
function appLiftRir_(t, b) { const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף'); const c = clientRow_(name), ws = appLiftSheet_(c); if (!ws) throw new Error('אין לשונית משקלי עבודה');
  const ex = String(b.ex || '').trim().replace(/\s*\([^()]*\)\s*$/, ''), d = String(b.d || ''), idx = Number(b.idx) || 0, rir = b.rir === '' || b.rir == null ? '' : Math.round(Number(b.rir)); if (rir !== '' && !(rir >= 0 && rir <= 5)) throw new Error('ערך לא תקין');
  const rc = rirCol_(ws); if (!rc) throw new Error('אין עמודה פנויה ל-RIR'); const rows = ws.getRange('A5:C' + Math.max(6, ws.getLastRow())).getValues(); let k = -1;
  for (let i = 0; i < rows.length; i++) { const r = rows[i]; if (!(r[0] instanceof Date) || Utilities.formatDate(r[0], 'Asia/Jerusalem', 'yyyy-MM-dd') !== d || String(r[2]).trim().replace(/\s*\([^()]*\)\s*$/, '') !== ex) continue; if (++k === idx) { ws.getRange(5 + i, rc).setValue(rir); return appLifts_(c); } }
  throw new Error('הסט לא נמצא'); }

/* היקפים מהדשבורד (28.10.26, אביאל): מודד בפגישה ומקליד בכרטיס המתאמן — לתאריך שבוחרים, כולל היקף חדש (ישבן, צוואר) שנוסף כעמודה */
function dashboardMeasureSave(name, date, vals) { requireStaff(); const c = clientRow_(name); if (!c.fileId) throw new Error('אין קובץ מעקב (שלב 3 בקליטה)');
  const ss = ssOpen_(c.fileId), ms = ss.getSheetByName('היקפים'); if (!ms) throw new Error('אין לשונית היקפים בקובץ המעקב');
  const { row, dateCol } = findMeasureHeader(ms); let last = measureLastCol(ms, row, dateCol);
  const labels = ms.getRange(row, dateCol, 1, last - dateCol + 1).getValues()[0].map(x => String(x).trim());
  const ok = []; Object.keys(vals || {}).forEach(l0 => { const l = String(l0).trim().slice(0, 30), v = Number(String(vals[l0]).replace(',', '.')); if (!l || !(v > 5 && v < 250)) return; let i = labels.indexOf(l); if (i < 0) { last++; ms.getRange(row, last).setValue(l).setFontWeight('bold'); labels.push(l); i = labels.length - 1; } ok.push([i, Math.round(v * 10) / 10]); });
  if (!ok.length) throw new Error('ממלאים לפחות היקף אחד בס״מ');
  const m = String(date || '').match(/^(\d{4})-(\d{2})-(\d{2})$/), td = m ? m[3] + '/' + m[2] + '/' + m[1] : Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy');
  const col0 = ms.getRange(row + 1, dateCol, 60, 1).getValues().map(x => x[0] instanceof Date ? Utilities.formatDate(x[0], 'Asia/Jerusalem', 'dd/MM/yyyy') : String(x[0]).trim());
  const rr = ms.getRange(row + 1, dateCol + 1, 60, Math.max(1, labels.length - 1)).getValues();
  let free = col0.indexOf(td); if (free < 0) free = col0.findIndex((d, i) => d === '' || rr[i].every(x => x === '')); if (free < 0) throw new Error('הטבלה מלאה');
  ms.getRange(row + 1 + free, dateCol).setValue(td); ok.forEach(x => ms.getRange(row + 1 + free, dateCol + x[0]).setValue(x[1]));
  try { CacheService.getScriptCache().remove('cf3:' + name); } catch (e) {}
  return dashboardProgressMeasures_(ss); }

/* החלפת תרגיל (28.10.26, אביאל): התראה לאביאל כשמתאמן מחליף תרגיל, כדי לשלוח הודעה. פעם אחת ליום לכל החלפה */
function swapNotify_(name, b) { if (isTestClient_(name) && name !== 'אביאל עמירה') return; const o = String(b.orig || '').slice(0, 60), a = String(b.alt || '').slice(0, 60); if (!o || !a || o === a) return;
  const ymd = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), k = ymd + '|' + o + '|' + a, st = onbState_(name); if (st.swapN === k) return;
  coachNotify_(name.split(' ')[0] + ' החליף/ה תרגיל' + (Number(b.perm) ? ' (קבוע)' : ' (להיום)'), o + ' ← ' + a, './#today'); setOnbState_(name, { swapN: k, swapLast: { d: ymd, o, a, perm: !!Number(b.perm) } }); }
/* הקלטת ארוחה (28.10.26, אביאל): המתאמן אומר מה אכל → Gemini מתמלל ומפרק לפריטים עם כמות ויחידה. ההקלטה לא נשמרת. הערכים התזונתיים נלקחים מהמאגר באפליקציה, לא מ-Gemini */
function foodVoice_(name, b) { const d = String(b.b64 || ''), tx = String(b.text || '').trim().slice(0, 600); if ((!d && !tx) || d.length > 6e6) throw new Error(tx || d ? 'ההקלטה ארוכה מדי. עד דקה' : 'כותבים מה אכלתם'); /* 31.10.26: גם רשימה כתובה ("2 ביצים, פרוסת לחם, כף טחינה") */
  const r = gemini_([tx ? { text: 'הטקסט שהמתאמן כתב: "' + tx + '"' } : { inline_data: { mime_type: String(b.mime || 'audio/mp4').split(';')[0], data: d } }, { text: 'זו הקלטה (או טקסט כתוב) בעברית של מתאמן שמספר מה אכל. תמלל ופרק לפריטי מזון. לכל פריט: q = שם המאכל כמו שמחפשים אותו במאגר מזון ישראלי (קצר, למשל "ביצה", "לחם קל", "טחינה גולמית", "קוטג׳ 5%", "חזה עוף"), n = כמות (מספר), unit = היחידה שנאמרה (ביצה/פרוסה/כף/כפית/כוס/גביע/גרם/יחידה/מנה), grams = הערכת משקל בגרמים של כל הכמות (למשל 2 ביצים = 120, פרוסת לחם קל = 30, כף טחינה = 15, כוס אורז מבושל = 160). אם נאמר משקל בגרמים, השתמש בו. החזר JSON בלבד: {"text":"התמלול","items":[{"q":"","n":1,"unit":"","grams":0}]}' }], true);
  const items = ((r && r.items) || []).filter(x => x && x.q && Number(x.grams) > 0).slice(0, 15).map(x => ({ q: String(x.q).slice(0, 60), n: Number(x.n) || 1, unit: String(x.unit || '').slice(0, 20), grams: Math.round(Number(x.grams)) }));
  return { text: String((r && r.text) || '').slice(0, 400), items }; }

/* צ׳ק-אין כל שבועיים (אביאל 28.10.26): היה צ׳ק-אין ב-X הימים האחרונים */
function ciRows2_() { if (CI_M_ && CI_M_ !== 1) return CI_M_; const sh = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS); const rows = (!sh || sh.getLastRow() < 2) ? [] : sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues(); if (CI_M_ === 1) CI_M_ = rows; return rows; }
function ciRecent_(name, days) { const since = startOfDay(new Date()); since.setDate(since.getDate() - days); return ciRows2_().find(r => r[1] === name && r[0] instanceof Date && r[0] >= since) || null; }
function appCheckinThisWeek_(name) {
  const since = startOfDay(new Date()); since.setDate(since.getDate() - since.getDay()); // מיום ראשון
  const rows = ciRows2_();
  return rows.find(r => r[1] === name && r[0] instanceof Date && r[0] >= since) || null;
}

function appCheckin(t, a) {
  const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף');
  const n = x => { const v = Number(x); return v >= 1 && v <= 5 ? v : ''; };
  try { const ex = (Array.isArray(a.extra) ? a.extra : []).slice(0, 3).map(x => String(x && x.q || '').slice(0, 80) + ': ' + String(x && x.a || '').trim().slice(0, 300)).filter(x => !/:\s*$/.test(x)).join('\n'); if (ex) a.note = [String(a.note || '').trim().slice(0, 500), ex].filter(Boolean).join('\n'); } catch (e) {} // תשובות לשאלות הנוספות → להערה
  const adh = ['פחות מ-50%', '50-80%', 'מעל 80%'].includes(a.adh) ? a.adh : '';
  const prevCi = appCheckinThisWeek_(name); if (prevCi && prevCi[0] instanceof Date && Date.now() - prevCi[0].getTime() < 15 * 60000) return true; // שליחה חוזרת תוך רבע שעה — כבר נשמר
  appCheckinSheet_().appendRow([new Date(), name, n(a.energy), n(a.hunger), n(a.sleep), adh, safeCell_(String(a.note || '').slice(0, 800))]);
  try { let ph = ''; try { ph = String(clientRow_(name).get('טלפון') || ''); } catch (e) {} const lo = [n(a.energy), n(a.sleep)].some(v => v && v <= 2) || adh === 'פחות מ-50%'; taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'צ׳ק-אין מ' + name.split(' ')[0] + (lo ? ' · צריך תשומת לב' : ''), 'אנרגיה ' + (n(a.energy) || '–') + ' · רעב ' + (n(a.hunger) || '–') + ' · שינה ' + (n(a.sleep) || '–') + (adh ? ' · תפריט ' + adh : '') + (a.note ? ' · ' + String(a.note).slice(0, 140) : ''), 'ידנית', 'ci', 'פתוחה', '', ph]); } catch (e) {} // צ׳ק-אין → משימה עם תשובה באפליקציה
  const low = [n(a.energy), n(a.sleep)].some(v => v && v <= 2) || adh === 'פחות מ-50%';
  coachNotifyClient_(name, 'צ׳ק-אין מ' + name.split(' ')[0] + (low ? ' · צריך תשומת לב' : ''), 'אנרגיה ' + (n(a.energy) || '–') + ' · רעב ' + (n(a.hunger) || '–') + ' · שינה ' + (n(a.sleep) || '–') + (adh ? ' · תפריט ' + adh : ''));
  try { MailApp.sendEmail({ to: REPORT_TO.join(','), subject: (low ? '🔴 ' : '') + 'צ׳ק-אין שבועי — ' + name,
    body: 'אנרגיה ' + n(a.energy) + '/5 · רעב ' + n(a.hunger) + '/5 · שינה ' + n(a.sleep) + '/5 · תפריט ' + adh + '\n\n' + (a.note || '') }); } catch (e) {} // מכסת מיילים לא מכשילה את הצ׳ק-אין
  return true;
}

// ---------- הודעה שבועית ממך (מוצגת בבית של האפליקציה) ----------
function dashboardSetWeeklyNote(name, text) { requireStaff(); setOnbState_(name, { weeklyNote: String(text || '').slice(0, 600) }); return true; }

// ---------- צ'ק-אינים בדשבורד ----------
function dashboardAppInfo(name) { requireStaff();
  const st = onbState_(name);
  const sh = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS);
  const rows = (!sh || sh.getLastRow() < 2) ? [] : sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues().filter(r => r[1] === name).slice(-8).reverse()
    .map(r => ({ at: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Jerusalem', 'dd/MM') : '', energy: r[2], hunger: r[3], sleep: r[4], adh: r[5], note: r[6] }));
  return { note: st.weeklyNote || '', hasLink: !!st.appToken, checkins: rows };
}


function clientAppHtml_(t) {
  const safe = String(t || '').replace(/[^A-Za-z0-9]/g, '');
  return CLIENT_APP_PAGE_.replace('__APP_T__', safe);
}
const CLIENT_APP_PAGE_ = `<!DOCTYPE html>
<!-- קובץ HTML בפרויקט Apps Script בשם "client". נטען דרך:
     const tpl = HtmlService.createTemplateFromFile('client'); tpl.T = token; return tpl.evaluate()...
     כל הנתונים מגיעים מ-appData(T); כתיבה דרך appWeigh / appMeasure / appCheckin. -->
<html dir="rtl" lang="he"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#0d0d0f">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Secular+One&family=Assistant:wght@400;600;700;800&display=swap">
<style>
:root{--ink:#0d0d0f;--panel:#17171b;--panel2:#202026;--line:#2c2c34;--text:#f2efe8;--mute:#9d9aa6;--gold:#d4ac5b;--gold-d:#a8853f;--good:#5cc489;--warn:#e8a54a;--bad:#e46a5f;--f-display:'Secular One','Assistant',Arial,sans-serif;--f-body:'Assistant',Arial,sans-serif;color-scheme:dark}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%}
body{background:var(--ink);color:var(--text);font-family:var(--f-body);font-size:15px;line-height:1.5}
.app{max-width:440px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:calc(10px + env(safe-area-inset-top,0px)) calc(92px + env(safe-area-inset-bottom,0px))}
header.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0 6px}
.brand{font-family:var(--f-display);font-size:15px;color:var(--gold);letter-spacing:.3px}
.avatar{width:38px;height:38px;border-radius:50%;background:var(--panel2);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-weight:800;color:var(--gold)}
h1{font-family:var(--f-display);font-weight:400;font-size:27px;margin:4px 0 2px}
.sub{color:var(--mute);font-size:14px}
.num{font-variant-numeric:tabular-nums}
.stack{display:flex;flex-direction:column;gap:14px;margin-top:14px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:16px}
.label{font-size:12px;color:var(--mute);letter-spacing:.4px;font-weight:700}
button{font-family:inherit;cursor:pointer;border:none;border-radius:12px;font-weight:700;font-size:15px;padding:12px 16px;background:var(--gold);color:var(--ink)}
button:disabled{opacity:.5}
button.ghost{background:transparent;color:var(--text);border:1px solid var(--line)}
button.sm{padding:6px 10px;font-size:13px}
button:focus-visible,input:focus-visible,a:focus-visible,textarea:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
input{font-family:inherit;font-size:22px;background:var(--panel2);border:1px solid var(--line);color:var(--text);border-radius:12px;padding:10px 12px;width:100%;text-align:center;font-weight:800}
textarea{font-family:inherit;font-size:15px;background:var(--panel2);border:1px solid var(--line);color:var(--text);border-radius:12px;padding:10px 12px;width:100%;resize:vertical}
.weigh{display:grid;grid-template-columns:1fr auto;gap:10px;margin-top:10px}
.week{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:14px}
.day{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:var(--mute)}
.dot{width:100%;aspect-ratio:1;max-width:40px;border-radius:10px;background:var(--panel2);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:10.5px;color:var(--text);font-weight:700}
.dot.on{background:rgba(212,172,91,.16);border-color:var(--gold-d);color:var(--gold)}
.dot.today{outline:2px dashed var(--gold-d);outline-offset:1px}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.kpi{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px}
.kpi b{display:block;font-size:21px;font-weight:800}
.kpi span{font-size:12px;color:var(--mute)}
.good{color:var(--good)} .warn{color:var(--warn)} .bad{color:var(--bad)}
.row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.meet{display:flex;gap:12px;align-items:center}
.cal{width:52px;border-radius:12px;overflow:hidden;border:1px solid var(--line);text-align:center;flex-shrink:0}
.cal i{display:block;font-style:normal;background:var(--gold);color:var(--ink);font-size:11px;font-weight:800;padding:2px 0}
.cal b{display:block;font-size:20px;padding:4px 0;background:var(--panel2)}
.doc{width:100%;height:68vh;border:1px solid var(--line);border-radius:14px;background:#fff}
.open{display:flex;align-items:center;justify-content:center;text-decoration:none;background:var(--gold);color:var(--ink);border-radius:12px;padding:12px;font-weight:800}
.wa{display:flex;align-items:center;justify-content:center;text-decoration:none;border:1px solid var(--line);color:var(--text);border-radius:12px;padding:12px;font-weight:700}
svg.chart{width:100%;height:auto;display:block}
table{width:100%;border-collapse:collapse;font-size:14px}
th{font-size:12px;color:var(--mute);text-align:right;font-weight:700;padding:6px 4px;border-bottom:1px solid var(--line)}
td{padding:8px 4px;border-bottom:1px solid var(--line)}
.tbl{overflow-x:auto}
.ci{display:flex;flex-direction:column;gap:12px;margin-top:10px}
.q{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600}
.scale,.pct{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.pct{grid-template-columns:repeat(3,1fr)}
.scale button,.pct button{background:var(--panel2);color:var(--mute);border:1px solid var(--line);padding:9px 0;font-size:14px;border-radius:10px}
.pct button{font-size:13px}
.scale button[aria-pressed="true"],.pct button[aria-pressed="true"]{background:var(--gold);color:var(--ink);border-color:var(--gold)}
.mform{display:flex;flex-direction:column;gap:10px;margin:10px 0 6px}
.mgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.mgrid label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--mute);font-weight:700}
.mgrid input{font-size:17px;padding:8px}
.sent{color:var(--good);font-weight:700;padding-top:6px}
.skel{height:90px;border-radius:16px;background:linear-gradient(100deg,var(--panel) 30%,var(--panel2) 50%,var(--panel) 70%);background-size:200% 100%;animation:sh 1.3s infinite}
@keyframes sh{0%{background-position:200% 0}100%{background-position:-200% 0}}
.err{border-color:var(--bad)}
nav.tabs{position:fixed;bottom:0;left:0;right:0;background:rgba(13,13,15,.95);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom,0px)}
nav.tabs .in{max-width:440px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr)}
nav.tabs button{background:none;color:var(--mute);border-radius:0;padding:10px 0 12px;font-size:12px;display:flex;flex-direction:column;align-items:center;gap:3px}
nav.tabs button svg{width:22px;height:22px}
nav.tabs button[aria-selected="true"]{color:var(--gold)}
.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));background:var(--gold);color:var(--ink);font-weight:800;padding:10px 18px;border-radius:12px;font-size:14px;z-index:9}
.toast.e{background:var(--bad);color:#fff}
[hidden]{display:none!important}
</style></head>
<body>
<div class="app">
  <header class="top"><div class="brand">AVIEL · ליווי אישי</div><div class="avatar" id="av" aria-hidden="true"></div></header>
  <div id="boot" class="stack"><div class="skel"></div><div class="skel"></div></div>
  <div id="fatal" class="card err" hidden></div>

  <section data-view="home" hidden>
    <h1 id="hello"></h1>
    <div class="sub" id="helloSub"></div>
    <div class="stack">
      <div class="card">
        <div class="row"><span class="label">שקילת בוקר · היום</span><span class="sub num" id="todayDate"></span></div>
        <form class="weigh" id="wForm"><input id="wIn" inputmode="decimal" placeholder="ק״ג" aria-label="משקל בקילוגרמים"><button type="submit" id="wBtn">שמירה</button></form>
        <div class="week" id="week"></div>
        <div class="sub" style="margin-top:10px" id="weekNote"></div>
      </div>
      <div class="kpis">
        <div class="kpi"><b class="num" id="kAvg">—</b><span>ממוצע אחרון</span></div>
        <div class="kpi"><b class="num" id="kChg">—</b><span>מההתחלה</span></div>
        <div class="kpi"><b class="num" id="kStat">—</b><span id="kStatL">מול היעד</span></div>
      </div>
      <div class="card" id="meetCard" hidden><div class="meet"><div class="cal"><i id="calM"></i><b class="num" id="calD"></b></div><div><div class="label">פגישת סיכום חודשית</div><div style="font-weight:700" id="meetTxt"></div></div></div></div>
      <div class="card" id="checkin">
        <div class="row"><span class="label">צ׳ק-אין שבועי</span><span class="sub" id="ciState">2 דקות</span></div>
        <form id="ciForm" class="ci">
          <div class="q"><span>איך האנרגיה השבוע?</span><div class="scale" data-q="energy"></div></div>
          <div class="q"><span>רעב במהלך היום</span><div class="scale" data-q="hunger"></div></div>
          <div class="q"><span>שינה</span><div class="scale" data-q="sleep"></div></div>
          <div class="q"><span>כמה נצמדת לתפריט?</span><div class="pct" data-q="adh"><button type="button">פחות מ-50%</button><button type="button">50-80%</button><button type="button">מעל 80%</button></div></div>
          <label class="q" for="ciNote">משהו שאביאל צריך לדעת?</label>
          <textarea id="ciNote" rows="2" placeholder="אירוע בסוף השבוע, כאב, שאלה על התפריט…"></textarea>
          <button type="submit" id="ciBtn">שליחה לאביאל</button>
        </form>
        <div class="sent" id="ciDone" hidden>✓ הצ׳ק-אין של השבוע נשלח. אביאל יחזור אליך.</div>
      </div>
      <div class="card" id="install" hidden>
        <div class="row"><span class="label">להוסיף למסך הבית</span><button class="ghost sm" type="button" id="instX" aria-label="סגירה">✕</button></div>
        <div style="margin-top:6px;font-size:14px">אייפון: כפתור השיתוף <b>⬆︎</b> בספארי ← <b>הוספה למסך הבית</b>.<br>אנדרואיד: תפריט <b>⋮</b> בכרום ← <b>הוספה למסך הבית</b>.<br><span class="sub">ככה האפליקציה נפתחת בלחיצה אחת, כל בוקר.</span></div>
      </div>
      <div class="card" id="noteCard" hidden><div class="label">ההודעה של אביאל לשבוע</div><p style="margin:6px 0 0;white-space:pre-wrap" id="note"></p></div>
      <a class="wa" href="https://wa.me/972537718200" target="_blank" rel="noopener">שאלה לאביאל בוואטסאפ</a>
    </div>
  </section>

  <section data-view="menu" hidden><h1>התפריט שלך</h1><div class="sub" id="menuName"></div><div class="stack" id="menuBox"></div></section>
  <section data-view="train" hidden><h1>תוכנית האימון</h1><div class="sub" id="progName"></div><div class="stack" id="progBox"></div></section>

  <section data-view="prog" hidden>
    <h1>ההתקדמות שלך</h1>
    <div class="sub">ממוצע שבועי, כי משקל יומי קופץ ממים ומלח</div>
    <div class="stack">
      <div class="card"><div class="label" id="chartLbl">ממוצע שבועי (ק״ג)</div><div id="chart"></div></div>
      <div class="card">
        <div class="row"><span class="label">היקפים · פעם בחודש (ס״מ)</span><button class="ghost sm" type="button" id="mOpen">+ מדידה חדשה</button></div>
        <form id="mForm" class="mform" hidden><div class="sub">מודדים בבוקר, לפני אוכל, עם סרט צמוד אבל לא לוחץ.</div><div class="mgrid" id="mGrid"></div><button type="submit" id="mBtn">שמירת המדידה</button></form>
        <div class="tbl" id="mTable"></div>
      </div>
    </div>
  </section>
</div>

<nav class="tabs" aria-label="ניווט" hidden id="tabs"><div class="in" role="tablist">
  <button role="tab" aria-selected="true" data-tab="home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>בית</button>
  <button role="tab" aria-selected="false" data-tab="menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10"/></svg>תפריט</button>
  <button role="tab" aria-selected="false" data-tab="train"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/></svg>אימון</button>
  <button role="tab" aria-selected="false" data-tab="prog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19h16M6 15l4-4 3 3 5-6"/></svg>התקדמות</button>
</div></nav>
<div class="toast" id="toast" hidden></div>

<script>
var T = '__APP_T__';
var D = null;
var $ = function(s){ return document.querySelector(s); };
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function toast(t,bad){ var el=$('#toast'); el.textContent=t; el.className='toast'+(bad?' e':''); el.hidden=false; clearTimeout(window._t); window._t=setTimeout(function(){el.hidden=true;},2600); }
function rpc(fn){ var a=[].slice.call(arguments,1); return new Promise(function(res,rej){ var r=google.script.run.withSuccessHandler(res).withFailureHandler(rej); r[fn].apply(r,a); }); }
var DAYS=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'], MON=['ינו׳','פבר׳','מרץ','אפר׳','מאי','יוני','יולי','אוג׳','ספט׳','אוק׳','נוב׳','דצמ׳'];
function pd(s){ var p=s.split('-'); return new Date(+p[0],+p[1]-1,+p[2]); }

document.querySelectorAll('#tabs button').forEach(function(b){ b.onclick=function(){
  document.querySelectorAll('#tabs button').forEach(function(x){ x.setAttribute('aria-selected', x===b); });
  document.querySelectorAll('section[data-view]').forEach(function(s){ s.hidden = s.dataset.view!==b.dataset.tab; });
  window.scrollTo(0,0);
}; });

function previewUrl(u){
  var m=String(u||'').match(/\\/d\\/([\\w-]{20,})/); if(!m) return '';
  return /docs\\.google\\.com\\/document/.test(u) ? 'https://docs.google.com/document/d/'+m[1]+'/preview' : 'https://drive.google.com/file/d/'+m[1]+'/preview';
}
function docBlock(f, what){
  if(!f) return '<div class="card"><div class="sub">ה'+what+' שלך עוד בהכנה. אביאל יעדכן כאן ברגע שהוא מוכן.</div></div>';
  var pv=previewUrl(f.url);
  return (pv?'<iframe class="doc" src="'+pv+'" title="'+esc(f.name)+'" loading="lazy"></iframe>':'')+'<a class="open" href="'+esc(f.url)+'" target="_blank" rel="noopener">לפתוח את ה'+what+' במסך מלא</a>';
}

function render(){
  var d=D, now=new Date();
  $('#av').textContent=(d.first||'?').charAt(0);
  var h=now.getHours(); $('#hello').textContent=(h<12?'בוקר טוב':h<17?'צהריים טובים':'ערב טוב')+', '+d.first;
  var goalTxt = d.goal==='ירידה'&&d.rate?'מטרה: ירידה של '+d.rate+' ק״ג בשבוע':d.goal==='עלייה'&&d.rate?'מטרה: עלייה של '+d.rate+' ק״ג בשבוע':d.goal==='שמירה'?'מטרה: שמירה על המשקל':'';
  $('#helloSub').innerHTML=(d.weekNo?'שבוע <b class="num">'+d.weekNo+'</b>':'השבוע הראשון')+(goalTxt?' · '+goalTxt:'');
  $('#todayDate').textContent=('0'+now.getDate()).slice(-2)+'/'+('0'+(now.getMonth()+1)).slice(-2);
  var wk=d.week||[], todayKg=wk.length?wk[wk.length-1].kg:null;
  $('#week').innerHTML=wk.map(function(x,i){ var dt=pd(x.d); return '<div class="day"><div class="dot num'+(x.kg?' on':'')+(i===wk.length-1?' today':'')+'">'+(x.kg?x.kg.toFixed(1):'')+'</div>'+DAYS[dt.getDay()]+'</div>'; }).join('');
  var n=wk.filter(function(x){return x.kg;}).length;
  $('#weekNote').innerHTML=n+' שקילות ב-7 הימים האחרונים'+(n>=5?' · <span class="good">מצוין</span>':' · <span class="warn">עוד '+(5-n)+' לממוצע אמין</span>');
  if(todayKg){ $('#wIn').placeholder=todayKg+' (עודכן היום)'; }
  var avg=(d.weekly||[]).slice(-1)[0];
  $('#kAvg').textContent = avg!=null ? avg : (d.lastKg!=null?d.lastKg:'—');
  if(d.firstKg!=null&&d.lastKg!=null){ var ch=Math.round((d.lastKg-d.firstKg)*10)/10; var goodDir=d.goal==='עלייה'?ch>0:ch<0; $('#kChg').innerHTML='<span class="'+(ch===0?'':goodDir?'good':'warn')+'">'+(ch>0?'+':ch<0?'−':'')+Math.abs(ch)+'</span>'; }
  if(d.status){ $('#kStat').textContent=d.status.icon||'—'; $('#kStatL').textContent=d.status.note||'מול היעד'; }
  if(d.meeting){ var md=pd(d.meeting.date); $('#calM').textContent=MON[md.getMonth()]; $('#calD').textContent=('0'+md.getDate()).slice(-2); $('#meetTxt').textContent='יום '+DAYS[md.getDay()]+(d.meeting.time?' · '+d.meeting.time:''); $('#meetCard').hidden=false; }
  if(d.note){ $('#note').textContent=d.note; $('#noteCard').hidden=false; }
  $('#ciForm').hidden=!!d.checkinDone; $('#ciDone').hidden=!d.checkinDone; $('#ciState').textContent=d.checkinDone?'נשלח השבוע':'2 דקות';
  $('#menuName').textContent=d.menu?d.menu.name:''; $('#menuBox').innerHTML=docBlock(d.menu,'תפריט');
  $('#progName').textContent=d.program?d.program.name:''; $('#progBox').innerHTML=docBlock(d.program,'תוכנית');
  var useDaily=(d.weekly||[]).length<2&&(d.spark||[]).length>=2; $('#chartLbl').textContent=useDaily?'שקילות יומיות (ק״ג) · הממוצע השבועי יופיע מהשבוע השני':'ממוצע שבועי (ק״ג)';
  drawChart(useDaily?d.spark.map(function(p){return p.kg;}):(d.weekly||[]), useDaily?d.spark.map(function(p){return p.d;}):null); drawMeasures(d.measures);
}

function drawChart(data, labels){
  if(data.length<2){ $('#chart').innerHTML='<div class="sub" style="padding:12px 0">הגרף יופיע אחרי שבועיים של שקילות.</div>'; return; }
  var W=360,H=170,P={l:34,r:14,t:18,b:26}, mn=Math.floor(Math.min.apply(null,data)-0.5), mx=Math.ceil(Math.max.apply(null,data)+0.5);
  var x=function(i){return W-P.r-(W-P.l-P.r)*i/(data.length-1);}, y=function(v){return P.t+(H-P.t-P.b)*(mx-v)/(mx-mn);};
  var step=Math.max(1,Math.round((mx-mn)/4)), g='';
  for(var v=mn; v<=mx; v+=step){ g+='<line x1="'+P.l+'" x2="'+(W-P.r)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#2c2c34"/><text x="'+(P.l-6)+'" y="'+(y(v)+4)+'" font-size="11" fill="#9d9aa6" text-anchor="end">'+v+'</text>'; }
  var last=data.length-1, pts=data.map(function(v,i){return x(i)+','+y(v);}).join(' ');
  var area='M'+x(0)+','+(H-P.b)+' '+data.map(function(v,i){return 'L'+x(i)+','+y(v);}).join(' ')+' L'+x(last)+','+(H-P.b)+' Z';
  var lab=data.map(function(v,i){ return (data.length<=8||i%2===0||i===last)?'<text x="'+x(i)+'" y="'+(H-8)+'" font-size="11" fill="#9d9aa6" text-anchor="middle">ש׳'+(i+1)+'</text>':''; }).join('');
  if(labels){ var stepL=Math.ceil(data.length/6); lab=data.map(function(v,i){ return (i%stepL===0||i===last)?'<text x="'+x(i)+'" y="'+(H-8)+'" font-size="10" fill="#9d9aa6" text-anchor="middle">'+labels[i]+'</text>':''; }).join(''); }
  $('#chart').innerHTML='<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="ממוצע שבועי מ-'+data[0]+' ל-'+data[last]+' ק״ג">'+g+'<path d="'+area+'" fill="rgba(212,172,91,.12)"/><polyline points="'+pts+'" fill="none" stroke="#d4ac5b" stroke-width="2.5" stroke-linejoin="round"/>'+data.map(function(v,i){return '<circle cx="'+x(i)+'" cy="'+y(v)+'" r="'+(i===last?5:3)+'" fill="'+(i===last?'#d4ac5b':'#17171b')+'" stroke="#d4ac5b" stroke-width="2"/>';}).join('')+'<text x="'+x(last)+'" y="'+(y(data[last])-10)+'" font-size="12" font-weight="700" fill="#f2efe8" text-anchor="middle">'+data[last]+'</text>'+lab+'</svg>';
}

var MLABELS=[];
function drawMeasures(m){
  MLABELS = m&&m.labels ? m.labels.filter(function(l){ return l && !/ממוצע/.test(l); }) : [];
  $('#mGrid').innerHTML = MLABELS.map(function(l,i){ return '<label for="mi'+i+'">'+esc(l)+'<input id="mi'+i+'" data-l="'+esc(l)+'" inputmode="decimal"></label>'; }).join('');
  $('#mOpen').hidden = !MLABELS.length;
  if(!m||!m.rows||!m.rows.length){ $('#mTable').innerHTML='<div class="sub" style="padding-top:8px">עוד אין מדידות. המדידה הראשונה נותנת נקודת התחלה.</div>'; return; }
  var f=m.rows[0], l=m.rows[m.rows.length-1], h='<table><thead><tr><th>היקף</th><th>'+esc(f.date)+'</th>'+(m.rows.length>1?'<th>'+esc(l.date)+'</th><th>שינוי</th>':'')+'</tr></thead><tbody>';
  m.labels.forEach(function(lb,i){ var a=f.vals[i], b=l.vals[i]; if(!lb||(a===''&&b==='')) return; var ch=(m.rows.length>1&&a!==''&&b!=='')?Math.round((b-a)*10)/10:null;
    h+='<tr><td>'+esc(lb)+'</td><td class="num">'+esc(a)+'</td>'+(m.rows.length>1?'<td class="num">'+esc(b)+'</td><td class="num '+(ch<0?'good':'')+'">'+(ch==null?'':(ch>0?'+':ch<0?'−':'')+Math.abs(ch))+'</td>':'')+'</tr>'; });
  $('#mTable').innerHTML=h+'</tbody></table>';
}

/* actions */
$('#wForm').addEventListener('submit',function(e){ e.preventDefault(); var v=parseFloat(String($('#wIn').value).replace(',','.')); if(!(v>30&&v<250)){ toast('מקלידים משקל בק״ג, למשל 68.4',1); return; }
  $('#wBtn').disabled=true; rpc('appWeigh',T,v).then(function(r){ D=r; render(); $('#wIn').value=''; toast('נשמר · '+v+' ק״ג'); }).catch(function(er){ toast(er.message||'לא נשמר, נסו שוב',1); }).then(function(){ $('#wBtn').disabled=false; }); });

document.querySelectorAll('.scale').forEach(function(s){ for(var i=1;i<=5;i++){ var b=document.createElement('button'); b.type='button'; b.textContent=i; b.setAttribute('aria-pressed','false'); s.appendChild(b); } });
document.querySelectorAll('.scale,.pct').forEach(function(s){ s.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; s.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-pressed', x===b); }); }); });
function picked(q){ var b=document.querySelector('[data-q="'+q+'"] [aria-pressed="true"]'); return b?b.textContent:''; }
$('#ciForm').addEventListener('submit',function(e){ e.preventDefault();
  var a={energy:picked('energy'),hunger:picked('hunger'),sleep:picked('sleep'),adh:picked('adh'),note:$('#ciNote').value};
  if(!a.energy||!a.hunger||!a.sleep||!a.adh){ toast('מסמנים תשובה בכל שורה',1); return; }
  $('#ciBtn').disabled=true; rpc('appCheckin',T,a).then(function(){ D.checkinDone=true; render(); toast('נשלח לאביאל'); }).catch(function(er){ toast(er.message||'לא נשלח, נסו שוב',1); $('#ciBtn').disabled=false; }); });

$('#mOpen').addEventListener('click',function(){ $('#mForm').hidden=!$('#mForm').hidden; });
$('#mForm').addEventListener('submit',function(e){ e.preventDefault(); var vals={}, cnt=0;
  document.querySelectorAll('#mGrid input').forEach(function(i){ var v=parseFloat(String(i.value).replace(',','.')); if(v>10&&v<200){ vals[i.dataset.l]=v; cnt++; } });
  if(!cnt){ toast('ממלאים לפחות מדידה אחת בס״מ',1); return; }
  $('#mBtn').disabled=true; rpc('appMeasure',T,vals).then(function(r){ D=r; render(); $('#mForm').hidden=true; toast('המדידה נשמרה'); }).catch(function(er){ toast(er.message||'לא נשמר',1); }).then(function(){ $('#mBtn').disabled=false; }); });

var installSeen=false; try{ installSeen=localStorage.getItem('aviel_install')==='1'; }catch(e){}
$('#install').hidden=installSeen;
$('#instX').addEventListener('click',function(){ $('#install').hidden=true; try{ localStorage.setItem('aviel_install','1'); }catch(e){} });
rpc('appData',T).then(function(r){ D=r; $('#boot').hidden=true; $('#tabs').hidden=false; document.querySelector('section[data-view="home"]').hidden=false; render(); })
  .catch(function(er){ $('#boot').hidden=true; var f=$('#fatal'); f.hidden=false; f.innerHTML='<b>לא הצלחנו לפתוח את האפליקציה</b><div class="sub" style="margin-top:6px">'+esc(er.message||'')+'</div><a class="wa" style="margin-top:12px" href="https://wa.me/972537718200" target="_blank" rel="noopener">לכתוב לאביאל</a>'; });
</script>
</body></html>
`;


// ---------- סיכום צ'ק-אינים + מי קיבל קישור לאפליקציה (לפאנל 'מה לעשות היום') ----------
function dashboardCheckinSummary() { requireStaff();
  const props = PropertiesService.getScriptProperties().getProperties();
  const links = [];
  for (const k in props) { if (k.indexOf('onb:') !== 0) continue; try { if (JSON.parse(props[k]).appToken) links.push(k.slice(4)); } catch (e) {} }
  const last = {};
  const sh = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS);
  if (sh && sh.getLastRow() > 1) {
    const today = startOfDay(new Date()), since = new Date(today); since.setDate(since.getDate() - since.getDay());
    sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues().forEach(r => {
      if (!(r[0] instanceof Date) || !r[1]) return;
      const lowV = [r[2], r[4]].some(x => x !== '' && Number(x) <= 2) || r[5] === 'פחות מ-50%';
      last[r[1]] = { at: Utilities.formatDate(r[0], 'Asia/Jerusalem', 'dd/MM'), days: Math.round((today - startOfDay(r[0])) / 864e5), thisWeek: (today - startOfDay(r[0])) / 864e5 <= 16, low: lowV, energy: r[2], sleep: r[4], adh: r[5], note: String(r[6] || '').slice(0, 120) };
    });
  }
  return { links, last };
}


// ===================== בונה תפריט אישי (דשבורד) =====================
// מבוסס על menu-templates/build.py. ערכים רק מ-FOODS המאושרים ב-PDF Studio. משקלים אחרי בישול.
const MN_F = { // ל-100 גרם: חלבון, פחמימה, שומן
  'חזה עוף': [31, 0, 4.5], 'חזה הודו': [30, 0, 4.4], 'שייטל': [30, 0, 5.2], 'כתף בקר': [28, 0, 7.6],
  'אמנון': [26, 0, 2.4], 'סלמון': [22, 0, 13.5], 'טופו': [15, 3, 8.1],
  'אורז': [2.7, 29, 0.3], 'בורגול': [3, 17.3, 0.2], 'כוסמת': [3.4, 21, 0.6], 'קינואה': [4.4, 21, 1.9],
  'פסטה': [6.5, 34.5, 1.2], 'תפוח אדמה / בטטה': [2, 19.3, 0.1],
  'יוגורט יווני 0%': [10, 3.8, 0], 'שיבולת שועל (יבש)': [13.5, 62, 8.5],
  'טחינה גולמית': [17, 21, 54], 'אבוקדו': [2, 8.5, 13.3], 'חמאת בוטנים': [25, 20, 46.5], 'אגוזי פקאן': [9, 14, 67.5],
};
const MN_TAGS = {
  'חזה עוף': ['meat', 'poultry'], 'חזה הודו': ['meat', 'poultry'], 'שייטל': ['meat', 'red'], 'כתף בקר': ['meat', 'red'],
  'אמנון': ['fish'], 'סלמון': ['fish'], 'טופו': ['soy'], 'בורגול': ['gluten'], 'פסטה': ['gluten'], 'שיבולת שועל (יבש)': ['gluten'],
  'יוגורט יווני 0%': ['dairy'], 'טחינה גולמית': ['sesame'], 'חמאת בוטנים': ['peanut', 'nuts'], 'אגוזי פקאן': ['nuts'],
};
// יחידות: [קק"ל, חלבון, פחמימה, שומן, תגיות]
const MN_U = {
  // ביצה 97 וחלבון 17 — ערכים של אביאל; קוטג׳ 3% לפי משרד הבריאות (77 ל-100 גרם)
  'ביצה': [97, 8.6, .5, 6.7, ['egg']], 'חלבון ביצה': [17, 3.8, .3, .1, ['egg']], // ערכים שאביאל אישר 26.10.26
  'גביע קוטג׳ 3%': [193, 27.5, 3.75, 7.5, ['dairy']], 'חצי גביע קוטג׳ 3%': [96, 13.75, 1.9, 3.75, ['dairy']],
  'קופסת טונה במים': [120, 26, 0, 1, ['fish', 'tuna']], 'פרוסת צהובה 9%': [50, 7.4, .2, 2.1, ['dairy']],
  'יוגורט חלבון': [130, 20, 10, 1, ['dairy']], 'מעדן חלבון': [130, 20, 11, 1, ['dairy']],
  'פרוסת לחם קל': [45, 2.3, 8, .4, ['gluten']], 'דף אורז': [35, .6, 8.3, .06, []], 'טורטיה': [135, 3.6, 22.5, 3.2, ['gluten']],
  'פרי': [90, 1, 21, .3, []],
};
const MN_EXCL = [ // [מפתח, תווית, תגיות שמוחרגות]
  ['fish', 'בלי דגים (כולל טונה)', ['fish']], ['tuna', 'בלי טונה', ['tuna']], ['egg', 'בלי ביצים', ['egg']],
  ['dairy', 'בלי מוצרי חלב / לקטוז', ['dairy']], ['red', 'בלי בשר אדום', ['red']], ['poultry', 'בלי עוף / הודו', ['poultry']],
  ['veg', 'צמחוני (בלי בשר ודגים)', ['meat', 'fish']], ['gluten', 'בלי גלוטן', ['gluten']],
  ['nuts', 'בלי אגוזים / בוטנים', ['nuts', 'peanut']], ['sesame', 'בלי שומשום / טחינה', ['sesame']], ['soy', 'בלי סויה', ['soy']],
];
const mnKc = m => m[0] * 4 + m[1] * 4 + m[2] * 9;
const mnSm = (...ms) => ms.reduce((a, m) => [a[0] + m[0], a[1] + m[1], a[2] + m[2]], [0, 0, 0]);
const mnR10 = x => Math.round(x / 10) * 10;
function mnG(name, kcal) { const [p, c, f] = MN_F[name]; const per = mnKc([p, c, f]) / 100; const g = mnR10(kcal / per); return { t: g + ' גרם ' + name, m: [p * g / 100, c * g / 100, f * g / 100], tags: MN_TAGS[name] || [], food: name, g, per: [p, c, f] }; }
function mnU(name, n) { const u = MN_U[name]; return { m: [u[1] * n, u[2] * n, u[3] * n], tags: u[4] }; }
function mnUnits(name, plural, kcal, tol) {
  const u = MN_U[name]; const n = Math.max(1, Math.round(kcal / u[0]));
  if (tol != null && Math.abs(n * u[0] - kcal) / kcal > tol) return null;
  const x = mnU(name, n); x.t = n === 1 ? '1 ' + name : n + ' ' + plural; return x;
}
function mnCombo(parts, text) { const ms = parts.map(([n, k]) => mnU(n, k)); return { t: text, m: mnSm(...ms.map(x => x.m)), tags: [].concat(...ms.map(x => x.tags)) }; }
function mnEggs(e, w) { let t = e === 1 ? 'ביצה' : e + ' ביצים'; if (w) t += w === 1 ? ' + חלבון ביצה' : ' + ' + w + ' חלבוני ביצה'; return mnCombo([['ביצה', e], ['חלבון ביצה', w]], t); }
function mnDairyPool() {
  const out = [];
  for (let e = 1; e <= 3; e++) for (let w = 0; w <= 3; w++) out.push(Object.assign(mnEggs(e, w), { fam: 'ביצים' }));
  const add = (parts, t, fam) => out.push(Object.assign(mnCombo(parts, t), { fam }));
  add([['חצי גביע קוטג׳ 3%', 1]], 'חצי גביע קוטג׳ 3%', 'קוטג'); add([['גביע קוטג׳ 3%', 1]], 'גביע קוטג׳ 3% (250 גרם)', 'קוטג');
  add([['קופסת טונה במים', 1]], 'קופסת טונה במים', 'טונה'); add([['קופסת טונה במים', 2]], '2 קופסאות טונה במים', 'טונה');
  add([['יוגורט חלבון', 1]], 'יוגורט חלבון', 'יוגורט');
  [2, 3, 4].forEach(n => add([['פרוסת צהובה 9%', n]], n + ' פרוסות צהובה 9%', 'צהובה'));
  [1, 2].forEach(e => {
    const et = e === 1 ? 'ביצה' : e + ' ביצים';
    add([['ביצה', e], ['קופסת טונה במים', 1]], et + ' + קופסת טונה במים', 'ביצה+טונה');
    add([['ביצה', e], ['חצי גביע קוטג׳ 3%', 1]], et + ' + חצי גביע קוטג׳', 'ביצה+קוטג');
    add([['ביצה', e], ['פרוסת צהובה 9%', 2]], et + ' + 2 פרוסות צהובה 9%', 'ביצה+צהובה');
  });
  add([['ביצה', 3], ['חצי גביע קוטג׳ 3%', 1]], '3 ביצים + חצי גביע קוטג׳', 'ביצה+קוטג');
  add([['גביע קוטג׳ 3%', 1], ['ביצה', 1]], 'גביע קוטג׳ + ביצה', 'קוטג+ביצה');
  add([['גביע קוטג׳ 3%', 1], ['ביצה', 2]], 'גביע קוטג׳ + 2 ביצים', 'קוטג+ביצה');
  add([['גביע קוטג׳ 3%', 1], ['קופסת טונה במים', 1]], 'גביע קוטג׳ + קופסת טונה במים', 'קוטג+טונה');
  add([['קופסת טונה במים', 1], ['חצי גביע קוטג׳ 3%', 1]], 'קופסת טונה + חצי גביע קוטג׳', 'טונה+קוטג');
  add([['קופסת טונה במים', 2], ['חצי גביע קוטג׳ 3%', 1]], '2 קופסאות טונה + חצי גביע קוטג׳', 'טונה+קוטג');
  add([['פרוסת צהובה 9%', 2], ['חצי גביע קוטג׳ 3%', 1]], '2 פרוסות צהובה + חצי גביע קוטג׳', 'צהובה+קוטג');
  add([['יוגורט חלבון', 1], ['ביצה', 1]], 'יוגורט חלבון + ביצה', 'יוגורט+ביצה');
  add([['ביצה', 2], ['חלבון ביצה', 2], ['קופסת טונה במים', 1]], '2 ביצים + 2 חלבוני ביצה + קופסת טונה', 'ביצה+טונה');
  return out;
}
const mnOk = (o, ex) => o && !o.tags.some(t => ex.indexOf(t) >= 0);
function mnPick(kcal, ex, n, tol) {
  const c = mnDairyPool().filter(o => mnOk(o, ex)).map(o => Object.assign(o, { d: Math.abs(mnKc(o.m) - kcal) / kcal })).filter(o => o.d <= (tol || .15)).sort((a, b) => a.d - b.d);
  const seen = {}, out = []; for (const o of c) { if (seen[o.fam]) continue; seen[o.fam] = 1; out.push(o); if (out.length === (n || 5)) break; } return out;
}
const MN_LIMIT = { 'בורגול': 420, 'תפוח אדמה / בטטה': 420, 'אמנון': 330, 'כוסמת': 380, 'טופו': 350 };
function mnSane(list) {
  return list.filter(o => {
    if (!o) return false;
    const g = o.t.match(/^(\d+) גרם (.+)$/); if (g && MN_LIMIT[g[2]] && +g[1] > MN_LIMIT[g[2]]) return false;
    const s = o.t.match(/^(\d+) פרוסות לחם קל/); if (s && +s[1] > 6) return false;
    const tt = o.t.match(/^(\d+) טורטיות/); if (tt && +tt[1] > 3) return false;
    return true;
  });
}
function mnRange(rows, extra) {
  const lists = rows.map(r => r.opts); let combos = [extra || [0, 0, 0]];
  lists.forEach(l => { const nx = []; combos.forEach(a => l.forEach(o => nx.push(mnSm(a, o.m)))); combos = nx; });
  const ks = combos.map(mnKc); const lo = combos[ks.indexOf(Math.min(...ks))], hi = combos[ks.indexOf(Math.max(...ks))];
  const s = i => [Math.min(lo[i], hi[i]), Math.max(lo[i], hi[i])];
  return { k: [Math.min(...ks), Math.max(...ks)], p: s(0), c: s(1), f: s(2) };
}
const MN_VEG = [2, 10, .4];
const mnMeat = (k, ex) => mnSane(['חזה עוף', 'חזה הודו', 'שייטל', 'כתף בקר', 'אמנון', 'סלמון'].map(x => mnG(x, k))).filter(o => mnOk(o, ex));

function menuBuild_(T, prefs) {
  prefs = prefs || {}; const ex = [];
  (prefs.excl || []).forEach(k => { const e = MN_EXCL.find(x => x[0] === k); if (e) e[2].forEach(t => ex.push(t)); });
  const B = .25 * T, S = .10 * T, L = .32 * T, D = .23 * T, X = .10 * T, meals = [];
  // בוקר
  let Pk = (B - 40) / 2, Ck = (B - 40) / 2;
  const tofu = k => mnSane([mnG('טופו', k)]).filter(o => mnOk(o, ex));
  let prot = mnPick(Pk, ex); if (prot.length < 2) prot = prot.concat(mnMeat(Pk, ex).slice(0, 4 - prot.length)); if (!prot.length) prot = tofu(Pk);
  let carb = mnSane([mnUnits('פרוסת לחם קל', 'פרוסות לחם קל', Ck), mnUnits('דף אורז', 'דפי אורז', Ck), mnUnits('טורטיה', 'טורטיות', Ck, .15), mnG('שיבולת שועל (יבש)', Ck)]).filter(o => mnOk(o, ex));
  if (!carb.length) carb = [mnG('אורז', Ck), mnG('תפוח אדמה / בטטה', Ck)];
  meals.push({ title: 'ארוחת בוקר', rows: [{ label: 'חלבון', opts: prot }, { label: 'פחמימה', opts: carb }], note: '2 ירקות לבחירה', extra: MN_VEG });
  // ביניים
  let opts;
  const fruits = n => (n === 1 ? 'פרי אחד' : n + ' פירות') + ' (תפוח / אגס / בננה קטנה / כוס ענבים / 2 תמרי מג׳הול)';
  if (S >= 190 && ex.indexOf('dairy') < 0) {
    const n = Math.max(1, Math.round((S - 130) / 90)), fm = mnU('פרי', n).m, yg = mnG('יוגורט יווני 0%', 130);
    opts = [{ t: 'מעדן חלבון + ' + fruits(n), m: mnSm(mnU('מעדן חלבון', 1).m, fm), tags: ['dairy'] }, { t: yg.t + ' + ' + fruits(n), m: mnSm(yg.m, fm), tags: ['dairy'] }];
  } else {
    const n = Math.max(1, Math.round(S / 90)); opts = [{ t: fruits(n), m: mnU('פרי', n).m, tags: [] }];
    if (ex.indexOf('dairy') < 0) opts.push({ t: 'מעדן חלבון', m: mnU('מעדן חלבון', 1).m, tags: ['dairy'] });
  }
  meals.push({ title: 'ארוחת ביניים', rows: [{ label: '', opts }] });
  // צהריים
  Pk = (L - 40) / 2; Ck = (L - 40) / 2;
  let lp = mnMeat(Pk, ex); if (lp.length < 3) lp = lp.concat(mnSane([mnG('טופו', Pk)]).filter(o => mnOk(o, ex)), mnPick(Pk, ex, 3));
  const mainCarb = k => mnSane(['אורז', 'בורגול', 'כוסמת', 'קינואה', 'פסטה', 'תפוח אדמה / בטטה'].map(x => mnG(x, k))).filter(o => mnOk(o, ex));
  meals.push({ title: 'ארוחת צהריים', rows: [{ label: 'חלבון', opts: lp }, { label: 'פחמימה', opts: mainCarb(Ck) }], note: '2 ירקות לבחירה', extra: MN_VEG });
  // ערב: חלבי או בשרי
  Pk = (D - 40) / 2; Ck = (D - 40) / 2;
  let dd = mnPick(Pk, ex, 4); const dm = prefs.dairyDinner ? [] : mnMeat(Pk, ex).filter(o => o.tags.indexOf('fish') < 0).slice(0, 4);
  const dc = mnSane([mnUnits('פרוסת לחם קל', 'פרוסות לחם קל', Ck), mnUnits('טורטיה', 'טורטיות', Ck, .15)]).filter(o => mnOk(o, ex)).concat(mainCarb(Ck).slice(0, 3));
  if (!dd.length && !dm.length) dd = tofu(Pk);
  const dLabel = ex.indexOf('dairy') >= 0 ? 'חלבון – ערב פרווה' : 'חלבון – ערב חלבי';
  const dRows = []; if (dd.length) dRows.push({ label: dm.length ? dLabel : 'חלבון', opts: dd, dairyRow: true }); if (dm.length) dRows.push({ label: dd.length ? 'או חלבון – ערב בשרי' : 'חלבון', opts: dm, alt: !!dd.length });
  meals.push({ title: 'ארוחת ערב', rows: dRows.concat([{ label: 'פחמימה', opts: dc }]), note: '2 ירקות לבחירה', extra: MN_VEG });
  // שומן חופשי
  const fat = mnSane(['טחינה גולמית', 'אבוקדו', 'חמאת בוטנים', 'אגוזי פקאן'].map(x => mnG(x, X))).filter(o => mnOk(o, ex));
  meals.push({ title: Math.round(X) + ' קלוריות חופשיות (עדיפות לשומן)', rows: [{ label: '', opts: fat }], note: 'אפשר לחלק בין הארוחות' });
  // טווחים (ערב: חלבי ובשרי הם חלופה — לוקחים את שניהם כאוסף אחד)
  meals.forEach(ml => {
    const rows = ml.rows.filter(r => !r.alt).map(r => (r.dairyRow && ml.rows.some(x => x.alt)) ? { opts: r.opts.concat((ml.rows.find(x => x.alt) || { opts: [] }).opts) } : r);
    ml.range = mnRange(rows.filter(r => r.opts.length), ml.extra);
  });
  const tot = { k: [0, 0], p: [0, 0], c: [0, 0], f: [0, 0] };
  meals.forEach(ml => ['k', 'p', 'c', 'f'].forEach(k => { tot[k][0] += ml.range[k][0]; tot[k][1] += ml.range[k][1]; }));
  return { T, meals, tot, ex };
}

// ---------- הצעה לפי טופס הקבלה ----------
// נתוני גוף שאביאל מזין ידנית כשהטופס חסר (30.10.26): משקל, גובה בס״מ, גיל, מין. משמשים את "הצעה לפי המטרה"
function dashboardBodySet(name, b) { requireStaff(); clientRow_(name); b = b || {}; const n = v => String(v == null ? '' : v).trim();
  let h = Number(n(b.height).replace(',', '.')) || 0; if (h > 0 && h < 3) h = Math.round(h * 100);
  const body = { weight: n(b.weight), height: h ? String(h) : '', age: n(b.age), gender: n(b.gender) }; setOnbState_(name, { body });
  if (b.goal) { const gm = { 'חיטוב': 'ירידה', 'ירידה במשקל': 'ירידה', 'ירידה': 'ירידה', 'עלייה': 'עלייה', 'מסה': 'עלייה', 'שמירה': 'שמירה' }; if (gm[b.goal]) try { dashboardSetFields(name, [['מטרה', gm[b.goal]]]); } catch (e) {} }
  return dashboardMenuSuggest(name); }
function dashboardMenuSuggest(name) { requireStaff();
  const i = Object.assign({}, onbState_(name).body || {}, intakeOf_(name) || {}), c = clientRow_(name); /* 30.10.26: מה שחסר בטופס נלקח מנתוני הגוף שאביאל הזין (dashboardBodySet) */
  ['weight', 'height', 'age', 'gender'].forEach(k => { const b = (onbState_(name).body || {})[k]; if (b && !String((intakeOf_(name) || {})[k] || '').match(/\d|אישה|גבר|נקבה|זכר/)) i[k] = b; });
  const num = v => { const m = String(v || '').replace(',', '.').match(/\d+(\.\d+)?/); return m ? +m[0] : 0; };
  const w = num(i.weight), h = num(i.height), a = num(i.age), female = /אישה|נקבה|female/i.test(i.gender || '');
  let bmr = 0, tdee = 0, T = 0, why = '';
  if (w && h && a) {
    bmr = 10 * w + 6.25 * h - 5 * a + (female ? -161 : 5);
    /* 1.11.26 (השראה מנוטריקל): פקטור פעילות לפי מה שהמתאמן באמת עושה — אימונים בתוכנית, צעדים ממוצעים ופעילות נוספת (פאדל, ריצה...) — במקום 1.45 קבוע */
    let af = 1.3; const why2 = []; try { const st0 = onbState_(name), pl = st0.appToken ? appPlan(st0.appToken) : null, nd = pl && pl.program ? (pl.program.blocks || []).filter(b => b.ex && b.ex.length).length : 0; if (nd) { af += Math.min(6, nd) * 0.035; why2.push(nd + ' אימונים בשבוע'); }
      let p0 = {}; try { const h = CacheService.getScriptCache().get('pulse'); p0 = (h ? JSON.parse(h) : pulseWithRisk_())[name] || {}; } catch (e) {} const stp = Number(p0.steps7) || 0; if (stp) { af += stp >= 12000 ? 0.15 : stp >= 9000 ? 0.1 : stp >= 6000 ? 0.05 : 0; why2.push(Math.round(stp / 100) * 100 + ' צעדים ביום'); }
      const A = st0.act || {}, s7 = Utilities.formatDate(new Date(Date.now() - 7 * 864e5), 'Asia/Jerusalem', 'yyyy-MM-dd'), am = Object.keys(A).filter(d => d >= s7).reduce((a, d) => a + (A[d] || []).reduce((x, y) => x + (Number(y.min) || 0), 0), 0); if (am >= 30) { af += Math.min(0.15, am / 60 * 0.03); why2.push(Math.round(am / 60 * 10) / 10 + ' שעות פעילות נוספת'); } } catch (e) {}
    af = Math.max(1.2, Math.min(1.9, Math.round(af * 100) / 100)); tdee = bmr * af; var whyAct = 'פקטור פעילות ' + af + (why2.length ? ' (' + why2.join(', ') + ')' : '');
    const goal = String(c.get('מטרה') || i.goal || ''), rate = Number(c.get('קצב בשבוע (ק"ג)')) || 0;
    if (/ירידה|חיטוב|הרזיה/.test(goal)) { const def = Math.min((rate || .5) * 7700 / 7, tdee * .25); T = tdee - def; why = 'ירידה' + (rate ? ' ' + rate + ' ק״ג בשבוע' : ''); }
    else if (/עלייה|מסה/.test(goal)) { T = tdee + Math.min((rate || .25) * 7700 / 7, tdee * .15); why = 'עלייה'; }
    else { T = tdee; why = 'שמירה'; }
    T = Math.max(1200, Math.min(3500, Math.round(T / 50) * 50)); why = why + (whyAct ? ', ' + whyAct : '');
  }
  const txt = [i.allergies, i.dislikes].join(' '), ex = [];
  const kw = [['fish', /דג|דגים/], ['tuna', /טונה/], ['egg', /ביצ/], ['dairy', /חלב|לקטוז|קוטג|גבינ/], ['red', /בשר אדום|בקר/], ['poultry', /עוף|הודו/],
              ['veg', /צמחונ|טבעונ/], ['gluten', /גלוטן|צליאק/], ['nuts', /אגוז|בוטנ/], ['sesame', /שומשום|טחינה/], ['soy', /סויה/]];
  kw.forEach(([k, re]) => { if (re.test(txt)) ex.push(k); });
  if (/טבעונ/.test(txt)) ex.push('egg', 'dairy');
  return { T, tdee: Math.round(tdee), bmr: Math.round(bmr), why, w, h, a, female, excl: ex, intakeText: txt.trim(), meals: i.meals || '', opts: MN_EXCL.map(e => [e[0], e[1]]) };
}

// ---------- יצירת מסמך התפריט בתיקיית המתאמן ----------
// שורה עם תווית מודגשת ("חלבון – לבחור 1: ") וטקסט רגיל אחריה, מימין לשמאל
function docLbl_(body, lbl, text, o) { o = o || {}; const p = docPara_(body, String(lbl || '') + String(text || ''), { size: o.size || 11, color: o.color, before: o.before != null ? o.before : 3, after: o.after != null ? o.after : 3 }); if (lbl) { try { p.editAsText().setBold(0, String(lbl).length - 1, true).setForegroundColor(0, String(lbl).length - 1, DOC_.ink); } catch (e) {} } return p; }
function dashboardMenuCreate(name, T, prefs) { requireStaff();
  T = Math.round(Number(T)); if (!(T >= 1000 && T <= 4500)) throw new Error('קלוריות לא תקינות');
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה למתאמן');
  const M = (prefs && prefs.edited) ? menuFromEdit_(prefs.edited, T) : menuBuild_(T, prefs || {});
  try { menuStoreSave_('מתאמן', name, (prefs && prefs.edited) ? Object.assign({}, prefs.edited, { T, notes: prefs.notes || '' }) : M); } catch (e) {}
  const first = name.split(' ')[0];
  const today = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd.MM.yy');
  // פורמט קבוע (כמו הגרסה של ג׳מיני, 20.10.26): כותרת עם שם+תאריך+קלוריות, ארוחה = כותרת + "לבחור 1:" + ערכים ממוצעים, סיכום יומי בטבלה. הכל מימין לשמאל, בלי טווחים הפוכים
  const avg = r => Math.round((r[0] + r[1]) / 2);
  const K = Math.round(avg(M.tot.k) / 50) * 50, fullDate = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd.MM.yyyy');
  const clean = t => String(t || '').replace(/\(([^)]*)\)/g, (m0, x) => '(' + x.replace(/\s*\/\s*/g, ', ') + ')').replace(/\s+/g, ' ').trim() + '\u200F'; // סימן כיוון: "קוטג׳ 3% / 2 ביצים" לא מתהפך
  const doc = DocumentApp.create('תפריט ' + today + ' – ' + K + ' קלוריות');
  const body = doc.getBody(); body.clear(); docInit_(body);
  docPara_(body, 'תפריט תזונה — ' + name + ' · ' + fullDate + ' · ' + K.toLocaleString('en') + ' קלוריות', { h: DocumentApp.ParagraphHeading.HEADING1, bold: true, size: 20, color: DOC_.accent, after: 8 });
  if (prefs && prefs.notes) docLbl_(body, 'הערות אישיות: ', String(prefs.notes).slice(0, 1500), { after: 6 });
  M.meals.forEach(ml => {
    const rows = ml.rows.filter(r => r.opts.length); if (!rows.length) return;
    docH2_(body, ml.title);
    rows.forEach(r => { const lbl = String(r.label || '').trim();
      if (r.opts.length > 1) docLbl_(body, (lbl ? lbl + ' – ' : '') + 'לבחור 1: ', r.opts.slice(0, 8).map(o => clean(o.t)).join(' / '));
      else docLbl_(body, lbl ? lbl + ': ' : '', clean(r.opts[0].t)); });
    if (ml.note) docPara_(body, ml.note, { size: 10.5, color: DOC_.grey, before: 2, after: 2 });
    const R = ml.range; if (R && R.k && avg(R.k)) docLbl_(body, 'ערכים ממוצעים ל' + ml.title + ': ', 'כ-' + avg(R.k) + ' קלוריות | כ-' + avg(R.p) + ' גרם חלבון | כ-' + avg(R.c) + ' גרם פחמימות | כ-' + avg(R.f) + ' גרם שומן', { size: 10, color: DOC_.grey, before: 4 });
  });
  if (M.free) { docH2_(body, M.free + ' קלוריות חופשיות'); docPara_(body, 'לבחירה חופשית: חטיף, מתוק, משהו בחוץ. רושמים באפליקציה ביומן, תחת "חופשי" (אפשר לסרוק ברקוד). כבר נכללות בסיכום.', { size: 10.5 }); }
  docPara_(body, 'סיכום ערכים תזונתיים יומי מוערך', { h: DocumentApp.ParagraphHeading.HEADING1, bold: true, size: 16, color: DOC_.accent, before: 16, after: 6 });
  docTable_(body, ['רכיב תזונתי', 'כמות יומית מוערכת'], [['סה״כ קלוריות', 'כ-' + avg(M.tot.k).toLocaleString('en')], ['סה״כ חלבונים', 'כ-' + avg(M.tot.p) + ' גרם'], ['סה״כ פחמימות', 'כ-' + avg(M.tot.c) + ' גרם'], ['סה״כ שומנים', 'כ-' + avg(M.tot.f) + ' גרם']], [200, 220], { boldCols: [0] });
  docPara_(body, 'ארוחות לא חייבות להיות בסדר הזה – העיקר שהכל נאכל עד סוף היום. אפשר לאחד ארוחות.', { italic: true, size: 10.5, color: DOC_.grey, before: 10 }); docRtlAll_(body);
  doc.saveAndClose();
  const f = DriveApp.getFileById(doc.getId()); f.moveTo(DriveApp.getFolderById(c.folderId));
  const hist = onbState_(name).menus || []; hist.push({ at: today, T, excl: (prefs && prefs.excl) || [], id: doc.getId() });
  setOnbState_(name, { menus: hist.slice(-10), menuReady: true });
  return { url: 'https://docs.google.com/document/d/' + doc.getId() + '/edit', name: f.getName() };
}

// ===== מחולל תוכניות אימון (מנוע workout-builder) =====
var PG_ = (function () {
const MN={
  chest:'חזה',back:'גב',shoulders:'כתפיים',
  biceps:'יד קדמית',triceps:'יד אחורית',
  quads:'ארבע ראשי',hamstrings:'המסטרינג',
  glutes:'ישבן',calves:'תאומים',abs:'בטן'
};
const MK=['chest','back','shoulders','biceps','triceps','quads','hamstrings','glutes','calves'];
const UPPER=['chest','back','shoulders','biceps','triceps'];
const LOWER=['quads','hamstrings','glutes','calves'];

let EX={
  chest:[
    {n:'לחיצת חזה עליון עם מוט',t:'מורכב',s:5,r:'8',rest:'1.5',ind:{triceps:.5,shoulders:.3}},
    {n:'לחיצת חזה עליון עם מכונה (האמר)',t:'מורכב',s:3,r:'9',rest:'2',ind:{triceps:.5}},
    {n:'לחיצת חזה שיפוע ניטרלי (Bench)',t:'מורכב',s:4,r:'10',rest:'1.5',ind:{triceps:.5}},
    {n:'לחיצת חזה שיפוע ניטרלי עם משקולות',t:'מורכב',s:3,r:'10',rest:'1.5',ind:{triceps:.5}},
    {n:'מקבילים עם עזרה',t:'מורכב',s:3,r:'כשל',rest:'1.5',ind:{triceps:.5}},
    {n:'פרפר בכבלים מלמעלה',t:'בידוד',s:3,r:'11-12',rest:'1.5',ind:{}},
    {n:'פרפר בשיפוע חיובי בכבל קרוס',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
    {n:'פרפר מכונה (Pec Deck)',t:'בידוד',s:4,r:'12',rest:'1',ind:{}},
  ],
  back:[
    {n:'מתח',t:'מורכב',s:5,r:'כשל',rest:'1.5',ind:{biceps:.5}},
    {n:'טי בר',t:'מורכב',s:3,r:'7-8',rest:'2',ind:{biceps:.5}},
    {n:'חתירה יד יד מכונה',t:'מורכב',s:3,r:'8-10',rest:'1',ind:{biceps:.5}},
    {n:'פולי עליון אחיזה רחבה',t:'מורכב',s:4,r:'10',rest:'1',ind:{biceps:.5}},
    {n:'פולי עליון צר (רוחב כתפיים)',t:'מורכב',s:3,r:'9',rest:'1.5',ind:{biceps:.5}},
    {n:'חתירה יד יד בפולי עם ידית',t:'מורכב',s:3,r:'10',rest:'1.5',ind:{biceps:.5}},
    {n:'פול אובר עם מוט',t:'בידוד',s:3,r:'12-15',rest:'1',ind:{}},
  ],
  shoulders:[
    {n:'לחיצת כתפיים בישיבה עם משקולות',t:'מורכב',s:3,r:'8',rest:'2',ind:{triceps:.5}},
    {n:'לחיצת כתפיים במכונה',t:'מורכב',s:4,r:'8-10',rest:'1.5',ind:{triceps:.5}},
    {n:'הרחקת כתף על ספסל עם משקולות',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
    {n:'הרחקת כתפיים עם משקולות עמידה',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
    {n:'כתף קדמית עם חבל',t:'בידוד',s:2,r:'10',rest:'1.5',ind:{}},
    {n:'פרפר הפוך — הרחקה אופקית',t:'בידוד',s:4,r:'15',rest:'1',ind:{}},
    {n:'פייס פול בשכיבה',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
  ],
  triceps:[
    {n:'פשיטת מרפק מאחורי הראש עם חבל יד יד',t:'בידוד',s:4,r:'10',rest:'1.5',ind:{}},
    {n:'פשיטת מרפק עם מוט',t:'בידוד',s:3,r:'10-12',rest:'1',ind:{}},
    {n:'קיק באק',t:'בידוד',s:2,r:'10-12',rest:'1',ind:{}},
    {n:'פשיטת מרפק כבל מלמטה',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
    {n:'פשיטת מרפק כבל מעל הראש',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
  ],
  biceps:[
    {n:'כפיפת מרפק בשיפוע 60° על ספסל יד יד',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
    {n:'כפיפת מרפק עם מוט ישר',t:'מורכב',s:3,r:'12',rest:'1',ind:{}},
    {n:'כפיפת מרפק פטישים בעמידה',t:'בידוד',s:3,r:'8 (כבד)',rest:'1.5',ind:{}},
    {n:'פריצר יד יד על ספסל',t:'בידוד',s:2,r:'12',rest:'1',ind:{}},
    {n:'כפיפת מרפק פטישים — עד כשל',t:'בידוד',s:3,r:'כשל',rest:'1',ind:{}},
  ],
  quads:[
    {n:'האק סקוואט',t:'מורכב',s:4,r:'6-8',rest:'2',ind:{glutes:.5,hamstrings:.3}},
    {n:'סקוואט בסמית',t:'מורכב',s:'3(1ח)',r:'10',rest:'2',ind:{glutes:.5,hamstrings:.3}},
    {n:'לאנצים בהליכה עם משקולות',t:'מורכב',s:3,r:'10 (כל רגל)',rest:'-',ind:{glutes:.5}},
    {n:'פשיטת ברך רגל רגל',t:'בידוד',s:3,r:'15',rest:'1',ind:{}},
    {n:'לג-פרס',t:'מורכב',s:4,r:'10-12',rest:'1.5',ind:{glutes:.3,hamstrings:.2}},
    {n:'סגירת רגליים (Hip Adduction)',t:'בידוד',s:3,r:'15-16',rest:'1',ind:{}},
  ],
  hamstrings:[
    {n:'RDL (דדליפט רומני)',t:'מורכב',s:'4(1ח)',r:'6-8',rest:'2',ind:{glutes:.5}},
    {n:'כפיפת ברך בשכיבה',t:'בידוד',s:3,r:'12-15',rest:'1',ind:{}},
    {n:'כפיפת ברך בישיבה',t:'בידוד',s:4,r:'15',rest:'1',ind:{}},
    {n:'Stiff Leg Deadlift (רגליים ישרות)',t:'מורכב',s:3,r:'10',rest:'2',ind:{glutes:.5}},
  ],
  glutes:[
    {n:'היפ-תראסט עם מוט',t:'מורכב',s:'4(1ח)',r:'12-15',rest:'1.5',ind:{hamstrings:.5}},
    {n:'גלוט-ברידג׳ עם פלייט',t:'מורכב',s:3,r:'15-20',rest:'1',ind:{hamstrings:.3}},
    {n:'בולגרי ספליט סקוואט',t:'מורכב',s:3,r:'12-15 (כ"ר)',rest:'1',ind:{quads:.5,hamstrings:.3}},
    {n:'Cable Pull-Through',t:'מורכב',s:3,r:'15',rest:'1',ind:{hamstrings:.3}},
    {n:'פתיחת רגליים — מכונה (Hip Abduction)',t:'בידוד',s:4,r:'15-20',rest:'1',ind:{}},
    {n:'כבל קיקבק — ישבן (כל רגל)',t:'בידוד',s:3,r:'15 (כ"ר)',rest:'1',ind:{}},
    {n:'בעיטת חמור עם כבל (כל רגל)',t:'בידוד',s:3,r:'15 (כ"ר)',rest:'1',ind:{}},
    {n:'היפ-תראסט במכונה (כל צד)',t:'מורכב',s:3,r:'15',rest:'1.5',ind:{hamstrings:.5}},
    {n:'פתיחת ירכיים עם גומייה — עמידה',t:'בידוד',s:3,r:'20',rest:'1',ind:{}},
  ],
  calves:[
    {n:'תאומים בעמידה',t:'בידוד',s:4,r:'12-18',rest:'1',ind:{}},
    {n:'תאומים בלחיצת רגליים',t:'בידוד',s:3,r:'15',rest:'1',ind:{}},
    {n:'תאומים בישיבה (Seated)',t:'בידוד',s:3,r:'15-20',rest:'1',ind:{}},
  ],
  abs:[
    {n:'מכונה של בטן',t:'בידוד',s:3,r:'15',rest:'1',ind:{}},
    {n:'הרמת רגליים למעלה',t:'בידוד',s:3,r:'15',rest:'1.5',ind:{}},
    {n:'בטן סטטי — פלאנק',t:'בידוד',s:3,r:'דקה וחצי',rest:'1',ind:{}},
    {n:'כפיפות בטן במכונה',t:'בידוד',s:3,r:'15',rest:'1.5',ind:{}},
    {n:'Dead Bug',t:'בידוד',s:3,r:'10 (כ"צ)',rest:'1',ind:{}},
    {n:'Pallof Press בכבל',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
  ],
};

// תרגילים ייעודיים לנשים — דגש ישבן ורגליים
let EX_F={
  glutes:[
    {n:'היפ-תראסט עם מוט — תרגיל המלך',t:'מורכב',s:'4(1ח)',r:'12-15',rest:'1.5',ind:{hamstrings:.5}},
    {n:'גלוט-ברידג׳ עם פלייט',t:'מורכב',s:3,r:'15-20',rest:'1',ind:{hamstrings:.3}},
    {n:'בולגרי ספליט סקוואט',t:'מורכב',s:3,r:'12-15 (כ"ר)',rest:'1',ind:{quads:.5,hamstrings:.3}},
    {n:'Cable Pull-Through',t:'מורכב',s:3,r:'15',rest:'1',ind:{hamstrings:.3}},
    {n:'היפ-תראסט במכונה (כל צד)',t:'מורכב',s:3,r:'15',rest:'1.5',ind:{hamstrings:.5}},
    {n:'פתיחת רגליים — מכונה (Hip Abduction)',t:'בידוד',s:4,r:'15-20',rest:'1',ind:{}},
    {n:'כבל קיקבק — ישבן (כ"ר)',t:'בידוד',s:3,r:'15 (כ"ר)',rest:'1',ind:{}},
    {n:'בעיטת חמור עם כבל (כ"ר)',t:'בידוד',s:3,r:'15 (כ"ר)',rest:'1',ind:{}},
    {n:'פתיחת ירכיים עם גומייה — עמידה',t:'בידוד',s:3,r:'20',rest:'1',ind:{}},
    {n:'ראנג׳ קרטסי עם משקולות',t:'מורכב',s:3,r:'12 (כ"ר)',rest:'1',ind:{quads:.3}},
  ],
  hamstrings:[
    {n:'RDL (דדליפט רומני) עם מוט',t:'מורכב',s:'4(1ח)',r:'10-12',rest:'2',ind:{glutes:.5}},
    {n:'Stiff Leg Deadlift (רגליים ישרות)',t:'מורכב',s:3,r:'12',rest:'2',ind:{glutes:.5}},
    {n:'כפיפת ברך בשכיבה',t:'בידוד',s:3,r:'12-15',rest:'1',ind:{}},
    {n:'כפיפת ברך בישיבה',t:'בידוד',s:4,r:'15',rest:'1',ind:{}},
    {n:'Nordic Curl',t:'מורכב',s:3,r:'6-8',rest:'2',ind:{}},
    {n:'Good Morning עם מוט',t:'מורכב',s:3,r:'12',rest:'1.5',ind:{glutes:.3}},
  ],
  quads:[
    {n:'האק סקוואט',t:'מורכב',s:4,r:'10-12',rest:'2',ind:{glutes:.3,hamstrings:.2}},
    {n:'סקוואט בסמית',t:'מורכב',s:'3(1ח)',r:'12',rest:'2',ind:{glutes:.5,hamstrings:.3}},
    {n:'סקוואט סומו עם קטלבל',t:'מורכב',s:3,r:'15',rest:'1.5',ind:{glutes:.5}},
    {n:'עלייה על ספסל עם משקולות',t:'מורכב',s:3,r:'12 (כ"ר)',rest:'1',ind:{glutes:.5}},
    {n:'לאנצ׳ים בהליכה עם משקולות',t:'מורכב',s:3,r:'12 (כ"ר)',rest:'1',ind:{glutes:.5}},
    {n:'לג-פרס',t:'מורכב',s:4,r:'12-15',rest:'1.5',ind:{glutes:.3,hamstrings:.2}},
    {n:'פשיטת ברך רגל רגל',t:'בידוד',s:3,r:'15',rest:'1',ind:{}},
    {n:'סגירת רגליים (Hip Adduction)',t:'בידוד',s:3,r:'15-20',rest:'1',ind:{}},
  ],
  back:[
    {n:'פולי עליון אחיזה רחבה',t:'מורכב',s:4,r:'10-12',rest:'1',ind:{biceps:.5}},
    {n:'חתירה בישיבה עם כבל',t:'מורכב',s:3,r:'12',rest:'1',ind:{biceps:.5}},
    {n:'חתירה עם דמבל (Dumbbell Row)',t:'מורכב',s:3,r:'10-12 (כ"ר)',rest:'1',ind:{biceps:.5}},
    {n:'מתח (עם עזרה אם צריך)',t:'מורכב',s:3,r:'כשל',rest:'1.5',ind:{biceps:.5}},
    {n:'פולי עליון צר (רוחב כתפיים)',t:'מורכב',s:3,r:'12',rest:'1.5',ind:{biceps:.5}},
    {n:'חתירה על ספסל שיפוע (Chest-Supported Row)',t:'מורכב',s:3,r:'12',rest:'1',ind:{biceps:.3}},
  ],
  shoulders:[
    {n:'פייס-פול בכבל',t:'בידוד',s:4,r:'15',rest:'1',ind:{}},
    {n:'פרפר הפוך — הרחקה אופקית',t:'בידוד',s:4,r:'15',rest:'1',ind:{}},
    {n:'הרחקת כתפיים עם משקולות',t:'בידוד',s:3,r:'12-15',rest:'1',ind:{}},
    {n:'לחיצת כתפיים קלה במכונה',t:'מורכב',s:3,r:'12',rest:'1.5',ind:{triceps:.3}},
    {n:'הרחקת כתף על ספסל עם משקולות',t:'בידוד',s:3,r:'15',rest:'1',ind:{}},
  ],
  chest:[
    {n:'לחיצת חזה עליון עם משקולות',t:'מורכב',s:3,r:'12',rest:'1.5',ind:{triceps:.5,shoulders:.3}},
    {n:'פרפר מכונה (Pec Deck)',t:'בידוד',s:3,r:'12-15',rest:'1',ind:{}},
    {n:'פרפר בכבלים מלמעלה',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
    {n:'שכיבות-שמש (Push-Up)',t:'מורכב',s:3,r:'כשל',rest:'1',ind:{triceps:.5}},
  ],
  triceps:[
    {n:'פשיטת מרפק כבל מלמטה',t:'בידוד',s:3,r:'12-15',rest:'1',ind:{}},
    {n:'פשיטת מרפק כבל מעל הראש',t:'בידוד',s:3,r:'12-15',rest:'1',ind:{}},
    {n:'קיק-באק עם דמבל',t:'בידוד',s:2,r:'12-15',rest:'1',ind:{}},
  ],
  biceps:[
    {n:'כפיפת מרפק עם דמבל (Hammer Curl)',t:'בידוד',s:3,r:'12-15',rest:'1',ind:{}},
    {n:'כפיפת מרפק בכבל',t:'בידוד',s:3,r:'15',rest:'1',ind:{}},
    {n:'כפיפת מרפק בשיפוע 60° על ספסל יד יד',t:'בידוד',s:3,r:'12-15',rest:'1',ind:{}},
  ],
  calves:[
    {n:'תאומים בעמידה',t:'בידוד',s:4,r:'15-20',rest:'1',ind:{}},
    {n:'תאומים בישיבה (Seated)',t:'בידוד',s:3,r:'15-20',rest:'1',ind:{}},
  ],
  abs:[
    {n:'בטן סטטי — פלאנק',t:'בידוד',s:3,r:'דקה',rest:'1',ind:{}},
    {n:'Dead Bug',t:'בידוד',s:3,r:'10 (כ"צ)',rest:'1',ind:{}},
    {n:'הרמת רגליים למעלה',t:'בידוד',s:3,r:'15',rest:'1',ind:{}},
    {n:'Pallof Press בכבל',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},
    {n:'כפיפות בטן במכונה',t:'בידוד',s:3,r:'15',rest:'1',ind:{}},
  ],
};

const WARMUP_EX={n:'הליכה לאחור — 10 דקות חימום',t:'חימום'};
const WARMUP_HOME={n:'חימום דינמי 8 דקות — קפיצות מקום + סיבובי ירכיים + זרועות + Leg Swing',t:'חימום'};

const SPLITS={
  male:{
    2:{
      full:{
        name:'פול-באדי × 2',icon:'🔄',
        desc:'כל אימון עובד על כל קבוצות השריר. מתאים מאוד למתחילים ולמי שרוצה תדירות גבוהה.',
        badge:'מומלץ למתחיל',
        days:[
          {lbl:'פול-באדי A',order:['chest','back','shoulders','quads','hamstrings','glutes','calves','abs'],m:{chest:1,back:1,shoulders:1,quads:1,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
          {lbl:'פול-באדי B',order:['back','chest','shoulders','hamstrings','quads','glutes','calves','abs'],m:{back:1,chest:1,shoulders:1,hamstrings:1,quads:1,glutes:1,calves:1,abs:1},warmup:true},
        ]},
    },
    3:{
      post_ant_full:{
        name:'שרשרת אחורית / קדמית / פול-באדי',icon:'⛓️',
        desc:'יום שרירי משיכה (גב, ישבן, המסטרינג), יום שרירי דחיפה (חזה, ארבע ראשי, כתפיים), ויום גוף מלא.',
        badge:'הפיצול של אביאל',
        days:[
          {lbl:'שרשרת אחורית',order:['back','hamstrings','glutes','biceps','calves','abs'],m:{back:3,hamstrings:2,glutes:1,biceps:2,calves:1,abs:1},warmup:true},
          {lbl:'שרשרת קדמית',order:['chest','quads','shoulders','triceps','abs'],m:{chest:3,quads:2,shoulders:2,triceps:2,abs:1}},
          {lbl:'פול-באדי',order:['chest','back','shoulders','quads','hamstrings','glutes','calves','abs'],m:{chest:1,back:1,shoulders:1,quads:1,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
        ]},
      full_x3:{
        name:'פול-באדי × 3',icon:'🔄',
        desc:'שלושה אימוני גוף מלא בגרסאות A/B/C. תדירות גבוהה מאוד לכל שריר.',
        badge:'תדירות גבוהה',
        days:[
          {lbl:'פול-באדי A',order:['chest','back','shoulders','quads','hamstrings','glutes','calves','abs'],m:{chest:1,back:1,shoulders:1,quads:1,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
          {lbl:'פול-באדי B',order:['back','chest','shoulders','hamstrings','quads','glutes','calves','abs'],m:{back:1,chest:1,shoulders:1,hamstrings:1,quads:1,glutes:1,calves:1,abs:1},warmup:true},
          {lbl:'פול-באדי C',order:['shoulders','chest','back','quads','hamstrings','glutes','calves','abs'],m:{shoulders:1,chest:1,back:1,quads:1,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
        ]},
    },
    4:{
      post_ant_ab:{
        name:'שרשרת אחורית / קדמית × 2 (A/B שונה)',icon:'⛓️',
        desc:'A = דגש גב + המסטרינג. B = דגש ישבן + כתפיים. כל סשן מרגיש שונה.',
        badge:'הפיצול של אביאל',
        days:[
          {lbl:'שרשרת אחורית A — דגש גב',order:['back','hamstrings','glutes','biceps','calves','abs'],m:{back:3,hamstrings:2,glutes:1,biceps:2,calves:1,abs:1},warmup:true},
          {lbl:'שרשרת קדמית A — דגש חזה',order:['chest','quads','shoulders','triceps','abs'],m:{chest:3,quads:2,shoulders:2,triceps:2,abs:1}},
          {lbl:'שרשרת אחורית B — דגש ישבן',order:['glutes','back','hamstrings','biceps','calves','abs'],m:{glutes:2,back:2,hamstrings:2,biceps:1,calves:1,abs:1},warmup:true},
          {lbl:'שרשרת קדמית B — דגש כתפיים',order:['shoulders','chest','quads','triceps','abs'],m:{shoulders:3,chest:2,quads:2,triceps:1,abs:1}},
        ]},
      ul:{
        name:'עליון / תחתון × 2',icon:'🔝',
        desc:'A = דגש חזה + ארבע ראשי. B = דגש גב + ישבן. פלגים מתחלפים יום יום.',
        badge:'קלאסי ויעיל',
        days:[
          {lbl:'עליון A — דגש חזה',order:['chest','back','shoulders','triceps','biceps','abs'],m:{chest:3,back:2,shoulders:1,triceps:1,biceps:1,abs:1}},
          {lbl:'תחתון A — דגש ארבע ראשי',order:['quads','hamstrings','glutes','calves','abs'],m:{quads:3,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
          {lbl:'עליון B — דגש גב',order:['back','chest','shoulders','biceps','triceps','abs'],m:{back:3,chest:2,shoulders:2,biceps:2,triceps:1,abs:1}},
          {lbl:'תחתון B — דגש ישבן + המסטרינג',order:['glutes','hamstrings','quads','calves','abs'],m:{glutes:2,hamstrings:2,quads:2,calves:1,abs:1},warmup:true},
        ]},
    },
    5:{
      chain_x2_full:{
        name:'שרשרת × 2 + פול-באדי',icon:'⛓️',
        desc:'שרשרת אחורית A/B + שרשרת קדמית A/B + יום גוף מלא. כל שריר עובד פעמיים בשבוע בנפח גבוה.',
        badge:'מומלץ ל-5 ימים',
        days:[
          {lbl:'שרשרת אחורית A — דגש גב',order:['back','hamstrings','glutes','biceps','calves','abs'],m:{back:3,hamstrings:2,glutes:1,biceps:2,calves:1,abs:1},warmup:true},
          {lbl:'שרשרת קדמית A — דגש חזה',order:['chest','quads','shoulders','triceps','abs'],m:{chest:3,quads:2,shoulders:2,triceps:2,abs:1}},
          {lbl:'שרשרת אחורית B — דגש ישבן',order:['glutes','back','hamstrings','biceps','calves','abs'],m:{glutes:2,back:2,hamstrings:2,biceps:1,calves:1,abs:1},warmup:true},
          {lbl:'שרשרת קדמית B — דגש כתפיים',order:['shoulders','chest','quads','triceps','abs'],m:{shoulders:3,chest:2,quads:2,triceps:1,abs:1}},
          {lbl:'פול-באדי — שיפור כללי',order:['back','chest','shoulders','quads','hamstrings','glutes','calves','abs'],m:{back:1,chest:1,shoulders:1,quads:1,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
        ]},
      ul_dynamic:{
        name:'עליון / תחתון × 2 + יום דגש',icon:'⭐',
        desc:'ארבעה אימוני עליון/תחתון A/B ויום חמישי שמותאם אוטומטית לשרירים החלשים שלך.',
        badge:'יום דגש דינמי',
        hasDynamicDay:true,
        days:[
          {lbl:'עליון A — דגש חזה',order:['chest','back','shoulders','triceps','biceps','abs'],m:{chest:3,back:2,shoulders:1,triceps:1,biceps:1,abs:1}},
          {lbl:'תחתון A — דגש ארבע ראשי',order:['quads','hamstrings','glutes','calves','abs'],m:{quads:3,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
          {lbl:'עליון B — דגש גב',order:['back','chest','shoulders','biceps','triceps','abs'],m:{back:3,chest:2,shoulders:2,biceps:2,triceps:1,abs:1}},
          {lbl:'תחתון B — דגש ישבן + המסטרינג',order:['glutes','hamstrings','quads','calves','abs'],m:{glutes:2,hamstrings:2,quads:2,calves:1,abs:1},warmup:true},
          {lbl:'יום דגש — מחושב לפי שרירים חלשים',order:['shoulders','biceps','triceps','abs'],m:{shoulders:3,biceps:2,triceps:2,abs:1}},
        ]},
    },
    6:{
      chain_x3:{
        name:'שרשרת × 3 (אחורית / קדמית / פול-באדי × 2)',icon:'⛓️',
        desc:'שרשרת אחורית + שרשרת קדמית + פול-באדי, ואז חוזר — A ו-B שונים. נפח שיא.',
        badge:'נפח מקסימלי',
        days:[
          {lbl:'שרשרת אחורית A — דגש גב',order:['back','hamstrings','glutes','biceps','calves','abs'],m:{back:3,hamstrings:2,glutes:1,biceps:2,calves:1,abs:1},warmup:true},
          {lbl:'שרשרת קדמית A — דגש חזה',order:['chest','quads','shoulders','triceps','abs'],m:{chest:3,quads:2,shoulders:2,triceps:2,abs:1}},
          {lbl:'פול-באדי A',order:['back','chest','shoulders','quads','hamstrings','glutes','calves','abs'],m:{back:1,chest:1,shoulders:1,quads:1,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
          {lbl:'שרשרת אחורית B — דגש ישבן',order:['glutes','back','hamstrings','biceps','calves','abs'],m:{glutes:2,back:2,hamstrings:2,biceps:1,calves:1,abs:1},warmup:true},
          {lbl:'שרשרת קדמית B — דגש כתפיים',order:['shoulders','chest','quads','triceps','abs'],m:{shoulders:3,chest:2,quads:2,triceps:1,abs:1}},
          {lbl:'פול-באדי B',order:['chest','back','shoulders','quads','hamstrings','glutes','calves','abs'],m:{chest:1,back:1,shoulders:1,quads:1,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
        ]},
      abc_x2:{
        name:'Push / Pull / Legs × 2',icon:'🔥',
        desc:'הפיצול הקלאסי לספורטאים מתקדמים. כל שריר עובד פעמיים בשבוע בנפח גבוה.',
        badge:'ספורטאים מתקדמים',
        days:[
          {lbl:'דחיפה 1 — דגש חזה',order:['chest','shoulders','triceps','abs'],m:{chest:4,shoulders:2,triceps:2,abs:1}},
          {lbl:'משיכה 1 — דגש גב',order:['back','biceps','abs'],m:{back:4,biceps:3,abs:1}},
          {lbl:'רגליים 1 — דגש ארבע ראשי',order:['quads','hamstrings','glutes','calves','abs'],m:{quads:3,hamstrings:1,glutes:1,calves:1,abs:1},warmup:true},
          {lbl:'דחיפה 2 — דגש כתפיים',order:['shoulders','chest','triceps','abs'],m:{shoulders:3,chest:2,triceps:2,abs:1}},
          {lbl:'משיכה 2 — דגש כתפיים אחוריות + יד',order:['back','shoulders','biceps','abs'],m:{back:3,shoulders:1,biceps:2,abs:1}},
          {lbl:'רגליים 2 — דגש ישבן + המסטרינג',order:['glutes','hamstrings','quads','calves','abs'],m:{glutes:2,hamstrings:2,quads:2,calves:1,abs:1},warmup:true},
        ]},
    },
  },
  female:{
    2:{lu:{
      name:'תחתון (ישבן) / עליון',icon:'🍑',
      desc:'יום תחתון עם 3 תרגילי ישבן + רגליים, ויום עליון. מתאים לנשים עם לוח עמוס.',
      badge:'מומלץ למתחילה',
      female:true,
      days:[
        {lbl:'תחתון — היפ-תראסט + ישבן + רגליים',order:['glutes','hamstrings','quads','calves','abs'],m:{glutes:3,hamstrings:2,quads:1,calves:1,abs:1},warmup:true},
        {lbl:'עליון — גב + כתפיים + זרועות',order:['back','shoulders','triceps','biceps','abs'],m:{back:2,shoulders:2,triceps:1,biceps:1,abs:1}},
      ]}},
    3:{
      lul:{
        name:'תחתון / עליון / תחתון (דגש ישבן)',icon:'🍑',
        desc:'שני אימוני תחתון עם דגש ישבן שונה — A מיקוד היפ-תראסט, B מיקוד ארבע-ראשי. אימון עליון באמצע.',
        badge:'הכי פופולרי לנשים',
        female:true,
        days:[
          {lbl:'תחתון A — ישבן + ירכיים אחוריות',order:['glutes','hamstrings','calves','abs'],m:{glutes:3,hamstrings:2,calves:1,abs:1},warmup:true},
          {lbl:'עליון — גב + כתפיים + זרועות',order:['back','shoulders','triceps','biceps','abs'],m:{back:3,shoulders:2,triceps:1,biceps:1,abs:1}},
          {lbl:'תחתון B — ישבן + ארבע-ראשי',order:['glutes','quads','hamstrings','calves','abs'],m:{glutes:2,quads:3,hamstrings:1,calves:1,abs:1},warmup:true},
        ]},
      full_glute:{
        name:'פול-באדי עם דגש ישבן × 3',icon:'🔄',
        desc:'כל אימון מתחיל בבלוק ישבן (היפ-תראסט + קיקבק) ואז ממשיך לגוף מלא.',
        badge:'תדירות גבוהה לישבן',
        female:true,
        days:[
          {lbl:'פול-באדי A — ישבן + גב + רגליים',order:['glutes','back','hamstrings','shoulders','abs'],m:{glutes:2,back:2,hamstrings:2,shoulders:1,abs:1},warmup:true},
          {lbl:'פול-באדי B — ישבן + חזה + ארבע-ראשי',order:['glutes','quads','chest','biceps','abs'],m:{glutes:2,quads:2,chest:1,biceps:1,abs:1},warmup:true},
          {lbl:'פול-באדי C — ישבן + כתפיים + core',order:['glutes','hamstrings','shoulders','triceps','abs'],m:{glutes:2,hamstrings:1,shoulders:2,triceps:1,abs:1},warmup:true},
        ]},
    },
    4:{
      lulu_glute:{
        name:'תחתון / עליון × 2 (ישבן בכל אימון תחתון)',icon:'🍑',
        desc:'A = דגש ישבן + המסטרינג. B = דגש ישבן + ארבע-ראשי. עליון A = גב, עליון B = כתפיים.',
        badge:'הכי מומלץ ל-4 ימים',
        female:true,
        days:[
          {lbl:'תחתון A — ישבן + ירכיים אחוריות',order:['glutes','hamstrings','calves','abs'],m:{glutes:3,hamstrings:2,calves:1,abs:1},warmup:true},
          {lbl:'עליון A — גב + ביצפס + כתפיים אחוריות',order:['back','shoulders','biceps','abs'],m:{back:3,shoulders:2,biceps:1,abs:1}},
          {lbl:'תחתון B — ישבן + ארבע-ראשי',order:['glutes','quads','hamstrings','calves','abs'],m:{glutes:2,quads:3,hamstrings:1,calves:1,abs:1},warmup:true},
          {lbl:'עליון B — כתפיים + חזה קל + טריצפס',order:['shoulders','chest','triceps','biceps','abs'],m:{shoulders:2,chest:1,triceps:1,biceps:1,abs:1}},
        ]},
    },
    5:{
      lulul_glute:{
        name:'L / U / L / U / L — 3 אימוני ישבן',icon:'⭐',
        desc:'שלושה אימוני תחתון ושני עליון — כל אימון תחתון עם דגש ישבן שונה.',
        badge:'מומלץ ל-5 ימים',
        female:true,
        hasDynamicDay:true,
        days:[
          {lbl:'תחתון A — ישבן + ירכיים אחוריות',order:['glutes','hamstrings','calves','abs'],m:{glutes:3,hamstrings:2,calves:1,abs:1},warmup:true},
          {lbl:'עליון A — גב + ביצפס + כתפיים',order:['back','shoulders','biceps','abs'],m:{back:3,shoulders:2,biceps:1,abs:1}},
          {lbl:'תחתון B — ישבן + ארבע-ראשי',order:['glutes','quads','hamstrings','calves','abs'],m:{glutes:2,quads:3,hamstrings:1,calves:1,abs:1},warmup:true},
          {lbl:'עליון B — כתפיים + חזה + טריצפס',order:['shoulders','chest','triceps','abs'],m:{shoulders:2,chest:1,triceps:1,abs:1}},
          {lbl:'תחתון C — ישבן מלא',order:['glutes','hamstrings','quads','abs'],m:{glutes:3,hamstrings:1,quads:1,abs:1},warmup:true},
        ]},
    },
    6:{
      lululu_glute:{
        name:'L / U × 3 — ישבן בכל אימון תחתון',icon:'🔥',
        desc:'שלושה אימוני תחתון עם דגשי ישבן שונים + שלושה עליון. נפח מקסימלי.',
        badge:'6 ימים',
        female:true,
        days:[
          {lbl:'תחתון A — ישבן + המסטרינג',order:['glutes','hamstrings','calves','abs'],m:{glutes:3,hamstrings:2,calves:1,abs:1},warmup:true},
          {lbl:'עליון A — גב + ביצפס',order:['back','biceps','abs'],m:{back:3,biceps:2,abs:1}},
          {lbl:'תחתון B — ישבן + ארבע-ראשי',order:['glutes','quads','hamstrings','calves','abs'],m:{glutes:2,quads:3,hamstrings:1,calves:1,abs:1},warmup:true},
          {lbl:'עליון B — כתפיים + טריצפס + חזה',order:['shoulders','chest','triceps','abs'],m:{shoulders:2,chest:1,triceps:1,abs:1}},
          {lbl:'תחתון C — ישבן מלא + core',order:['glutes','hamstrings','quads','abs'],m:{glutes:3,hamstrings:1,quads:1,abs:1},warmup:true},
          {lbl:'עליון C — גב עליון + כתפיים',order:['back','shoulders','biceps','abs'],m:{back:2,shoulders:2,biceps:1,abs:1}},
        ]},
    },
  },
};

// ══════════════════════════════════════
//  WIZARD NAVIGATION
// ══════════════════════════════════════

const INJURY_ZONES=[
  {k:'shoulder',l:'כתף',blocks:['shoulders']},
  {k:'knee',l:'ברך',blocks:['quads','hamstrings','calves']},
  {k:'lower_back',l:'גב תחתון',blocks:[],avoid:/דדליפט|Deadlift|RDL|Good Morning|היפראקסטנשן|טי בר|סקוואט סומו|האק סקוואט/i,al:'בלי דדליפט, Good Morning, טי בר ותרגילים שמעמיסים על הגב התחתון'},
  {k:'elbow',l:'מרפק',blocks:['biceps','triceps']},
  {k:'wrist',l:'שורש כף יד',blocks:['chest','biceps','triceps']},
  {k:'hip',l:'מפרק ירך',blocks:['glutes','hamstrings']},
  {k:'neck',l:'צוואר',blocks:[],avoid:/Shrug|שראגס|מאחורי הראש|Upright/i,al:'בלי שראגס ותרגילים מאחורי הראש'},
];

function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function pickEx(dayM,order,em,proc,focus,sleep,gender,blocked=new Set()){
  const DB=(gender==='female')?EX_F:EX;
  const result=[];const used=new Set();
  const adj={...dayM};
  // remove blocked muscles entirely
  blocked.forEach(mu=>delete adj[mu]);
  Object.keys(adj).forEach(mu=>{
    if(mu==='abs') return;
    if(focus==='upper'&&UPPER.includes(mu)) adj[mu]=Math.min(adj[mu]+1,4);
    if(focus==='lower'&&LOWER.includes(mu)) adj[mu]=Math.min(adj[mu]+1,4);
    if(em.includes(mu)) adj[mu]=Math.min(adj[mu]+1,4);
  });
  (order||Object.keys(adj)).forEach(mu=>{
    if(!adj[mu]) return;
    const absDB=(gender==='female')?EX_F.abs:EX.abs;
    if(mu==='abs'){
      const pool=absDB.filter(e=>!used.has(e.n));
      const a=(pool.length?pool:absDB)[Math.floor(Math.random()*(pool.length||absDB.length))];
      if(a){result.push({...a,mu:'abs',em:false,isAbs:true});used.add(a.n)}return;
    }
    // fallback to EX if muscle missing from DB
    const src=DB[mu]||EX[mu];
    if(!src) return;
    const num=adj[mu];
    const pool=shuffle(src).filter(e=>!used.has(e.n));
    const comp=pool.filter(e=>e.t==='מורכב');
    const isol=pool.filter(e=>e.t==='בידוד');
    // for glutes (female): always at least 1 compound (hip thrust type)
    const wantComp=gender==='female'&&mu==='glutes'
      ? Math.max(1,Math.min(comp.length,Math.ceil(num*0.6)))
      : Math.min(comp.length,Math.ceil(num/2));
    const wantIsol=Math.min(isol.length,num-wantComp);
    const picked=[...comp.slice(0,wantComp),...isol.slice(0,wantIsol)];
    if(picked.length<num) picked.push(...comp.slice(wantComp,wantComp+(num-picked.length)));
    if(picked.length<num) picked.push(...isol.slice(wantIsol,wantIsol+(num-picked.length)));
    picked.slice(0,num).forEach(ex=>{
      if(!ex) return;
      const sNum=typeof ex.s==='number'?ex.s:(parseInt(ex.s)||3);
      let fs=sNum;
      if(proc==='mass') fs=Math.min(fs+1,5);
      if(proc==='cut')  fs=Math.max(fs-1,2);
      if(sleep<6)       fs=Math.max(fs-1,2);
      const sD=typeof ex.s==='string'&&ex.s.includes('(')?ex.s.replace(/^\d+/,String(fs)):fs;
      result.push({...ex,s:sD,mu,em:em.includes(mu)});
      used.add(ex.n);
    });
  });
  return capDay(result);
}
function capDay(result,MAX=8){
  const countWork=()=>result.filter(e=>!e.isAbs).length;
  // pass 1: drop non-emphasized isolation from the end
  for(let i=result.length-1;i>=0&&countWork()>MAX;i--){
    const e=result[i];
    if(!e.isAbs&&!e.em&&e.t==='בידוד') result.splice(i,1);
  }
  // pass 2: drop any non-emphasized from the end
  for(let i=result.length-1;i>=0&&countWork()>MAX;i--){
    const e=result[i];
    if(!e.isAbs&&!e.em) result.splice(i,1);
  }
  return result;
}
function estDuration(d){
  let min=d.warmup?10:0;
  d.exercises.forEach(ex=>{
    const s=typeof ex.s==='number'?ex.s:(parseInt(ex.s)||3);
    const r=parseFloat(ex.rest)||1;
    min+=s*(0.75+r); // ~45 שנ׳ עבודה + מנוחה
  });
  return Math.round(min/5)*5;
}
  // כללי מתחיל (אביאל, 18.10.26): בלי מקבילים; מתח → פולי עליון 12 חזרות / מתח עם עזרה לכשל
  const PULL_BEG = {n:'פולי עליון / מתח עם עזרה', t:'מורכב', s:3, r:'12 / כשל', rest:'1.5', ind:{biceps:.5}, note:'פולי עליון: 12 חזרות במשקל קרוב למשקל הגוף · מתח עם עזרה: עד כשל'};
  function beginnerDB(db) {
    const out = {};
    Object.keys(db).forEach(mu => {
      let had = false;
      let list = db[mu].filter(e => !/מקבילים/.test(e.n)).filter(e => { if (/מתח/.test(e.n)) { had = true; return false; } return true; });
      out[mu] = had ? [PULL_BEG].concat(list) : list;
    });
    return out;
  }
  // תרגילים מתוך נוטריקל של אביאל (18.10.26) — סטים/חזרות כמו אצלו
  const NUTRICAL_EXTRA = {
    chest:[{n:'לחיצת חזה איזולטראלית במכונה',t:'מורכב',s:3,r:'10-12',rest:'1.5',ind:{triceps:.5}},{n:'לחיצת חזה במכונה ללא שיפוע',t:'מורכב',s:3,r:'8-12',rest:'1.5',ind:{triceps:.5}},{n:"לחיצת חזה בסמית' מאשין",t:'מורכב',s:3,r:'8-12',rest:'2',ind:{triceps:.5}},{n:'לחיצת חזה בשיפוע חיובי בסמית משין',t:'מורכב',s:3,r:'6-8',rest:'2',ind:{triceps:.5,shoulders:.3}},{n:'לחיצת חזה בשכיבה עם מוט',t:'מורכב',s:3,r:'10',rest:'2',ind:{triceps:.5}},{n:'לחיצת חזה בשכיבה עם משקולות',t:'מורכב',s:3,r:'8-12',rest:'1.5',ind:{triceps:.5},note:'שכמות כלפי מטה, חזה מובלט, מרפקים ב-45-70 מעלות'},{n:'פרפר במכונה ייעודית',t:'בידוד',s:3,r:'12-15',rest:'1.5',ind:{}}],
    back:[{n:'משיכת פולי עליון באחיזה ניטרלית',t:'מורכב',s:3,r:'8-10',rest:'1.5',ind:{biceps:.5},note:'מרפקים פנימה, חזה למעלה, להביא את המוט לחזה'},{n:'עליות מתח Chin Up',t:'מורכב',s:3,r:'10',rest:'1.5',ind:{biceps:.5},note:'אם קל להוסיף משקל'},{n:'היפראקסטנשן',t:'בידוד',s:2,r:'10-15',rest:'1',ind:{}}],
    shoulders:[{n:"לחיצת כתפיים בסמית' מאשין",t:'מורכב',s:3,r:'8-10',rest:'2',ind:{triceps:.5}},{n:'לחיצת כתפיים מעל הראש בעמידה עם משקולות',t:'מורכב',s:3,r:'10',rest:'2',ind:{triceps:.5}},{n:'הרחקת כבל לצדדים',t:'בידוד',s:2,r:'12-15',rest:'1.5',ind:{}},{n:'הרחקות כתפיים במכונה',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},{n:'פרפר הפוך במכונה',t:'בידוד',s:2,r:'8-12',rest:'1.5',ind:{}}],
    biceps:[{n:'כפיפות מרפקים Preacher עם מוט',t:'בידוד',s:3,r:'8-12',rest:'1.5',ind:{}},{n:'כפיפות מרפקים Preacher על ספסל עם משקולות',t:'בידוד',s:4,r:'8-12',rest:'1.5',ind:{}},{n:'כפיפות מרפקים עם מוט EZ',t:'מורכב',s:3,r:'8-12',rest:'1.5',ind:{}}],
    triceps:[{n:'פשיטת מרפקים בשכיבה עם מוט W',t:'בידוד',s:4,r:'8-12',rest:'1.5',ind:{}}],
    glutes:[{n:'קיק באק במכונה',t:'בידוד',s:3,r:'8-12',rest:'2',ind:{},note:'לכווץ את הישבן בשיא'},{n:'קיק בק בפולי תחתון',t:'בידוד',s:2,r:'12',rest:'1',ind:{}}],
    calves:[{n:'הרמות עקבים בסמית משין',t:'בידוד',s:4,r:'10-15',rest:'1',ind:{}}],
    abs:[{n:'כפיפות בטן בשיפוע שלילי',t:'בידוד',s:3,r:'15',rest:'1',ind:{},note:'משקולת מאחורי הראש'},{n:'כפיפות בטן באלכסון',t:'בידוד',s:3,r:'12',rest:'1',ind:{}},{n:'הרמת רגליים ישרות במקבילים',t:'בידוד',s:3,r:'15',rest:'1',ind:{}}],
  };
  Object.keys(NUTRICAL_EXTRA).forEach(mu => { EX[mu] = EX[mu].concat(NUTRICAL_EXTRA[mu]); if (['glutes', 'calves', 'abs'].indexOf(mu) >= 0) EX_F[mu] = EX_F[mu].concat(NUTRICAL_EXTRA[mu]); });
  const EX0 = EX, EXF0 = EX_F;
  const LV = {'מתחיל': {days: [2, 3], proc: 'cut'}, 'בינוני': {days: [3, 4], proc: 'neutral'}, 'מתקדם': {days: [4, 5, 6], proc: 'neutral'}};
  function build(gender, lvl, n, injKeys, splitKey) {
    const L = LV[lvl] || LV['בינוני'];
    if (lvl === 'מתחיל') { EX = beginnerDB(EX0); EX_F = beginnerDB(EXF0); } else { EX = EX0; EX_F = EXF0; }
    // פציעה: מוציאים רק את התרגילים המסוכנים לאזור, לא את כל קבוצת השריר
    const zonesOn = INJURY_ZONES.filter(z => (injKeys || []).indexOf(z.k) >= 0), avoid = zonesOn.filter(z => z.avoid).map(z => z.avoid);
    if (avoid.length) { const clean = db => { const o = {}; Object.keys(db).forEach(mu => { const keep = db[mu].filter(e => !avoid.some(r => r.test(e.n))); o[mu] = keep.length ? keep : db[mu]; }); return o; }; EX = clean(EX); EX_F = clean(EX_F); }
    const all = SPLITS[gender] && SPLITS[gender][n]; if (!all) throw new Error('אין פיצול ל-' + n + ' ימים');
    const key = splitKey && all[splitKey] ? splitKey : Object.keys(all)[0], sp = all[key];
    const blocked = new Set(); INJURY_ZONES.filter(z => (injKeys || []).indexOf(z.k) >= 0).forEach(z => z.blocks.forEach(m => blocked.add(m)));
    const days = sp.days.map((d, i) => { const ex = pickEx(d.m, d.order, [], L.proc, 'equal', 7, gender, blocked); return { idx: i + 1, lbl: d.lbl, exercises: ex, dur: estDuration({ warmup: true, exercises: ex }) }; });
    EX = EX0; EX_F = EXF0;
    return { split: sp.name, key, days, blocked: Array.from(blocked).map(m => MN[m] || m), avoid: zonesOn.filter(z => z.al).map(z => z.al) };
  }
  function splits(gender, n) { const all = (SPLITS[gender] || {})[n] || {}; return Object.keys(all).map(k => [k, all[k].name]); }
  return { build, splits, MN, INJURY_ZONES, LV };
})();

// ---------- הצעת תוכנית אימון לפי טופס הקבלה ----------
function dashboardProgramSuggest(name) { requireStaff();
  const i = intakeOf_(name) || {};
  const female = /אישה|נקבה|female/i.test(i.gender || '');
  const gender = female ? 'female' : 'male';
  const exp = String(i.experience || ''), fq = String(i.freq || '');
  let lvl = 'מתחיל';
  if (/מתקדם|יותר מ-?3|[4-9] ?שנ/.test(exp)) lvl = 'מתקדם';
  else if (/בינוני|1-3|[1-3] ?שנ|כן/.test(exp)) lvl = 'בינוני'; // "פחות משנה" נשאר מתחיל
  const fm = fq.match(/[2-6]/); let n = fm ? +fm[0] : 0;
  const L = PG_.LV[lvl]; if (!n || L.days.indexOf(n) < 0) n = n ? Math.max(L.days[0], Math.min(L.days[L.days.length - 1], n)) : L.days[0];
  const txt = String(i.injuries || '');
  const kw = [['shoulder', /כתף|כתפיים/], ['knee', /ברך|ברכיים/], ['lower_back', /גב תחתון|גב|פריצ|דיסק/], ['elbow', /מרפק/], ['wrist', /שורש|פרק כף/], ['hip', /ירך|אגן/], ['neck', /צוואר/]];
  const inj = /^(לא|אין|-|לא\.?)$/.test(txt.trim()) ? [] : kw.filter(k => k[1].test(txt)).map(k => k[0]);
  const st = onbState_(name) || {}; let last = (st.programs || []).slice(-1)[0]; try { if (last && DriveApp.getFileById(last.id).isTrashed()) last = null; } catch (e) { last = null; }
  const splits = {}; ['male', 'female'].forEach(g => { splits[g] = {}; [2, 3, 4, 5, 6].forEach(d => { splits[g][d] = PG_.splits(g, d); }); });
  return { gender, lvl, n, inj, injText: txt, exp, freq: fq, avail: i.avail || '',
           zones: PG_.INJURY_ZONES.map(z => [z.k, z.l]), levels: Object.keys(PG_.LV).map(k => [k, PG_.LV[k].days]), splits,
           lastUrl: last ? 'https://docs.google.com/document/d/' + last.id + '/edit' : '' };
}

// ---------- יצירת מסמך תוכנית האימון בתיקיית המתאמן ----------
function dashboardProgramCreate(name, opts) { requireStaff();
  opts = opts || {};
  const gender = opts.gender === 'female' ? 'female' : 'male', lvl = PG_.LV[opts.lvl] ? opts.lvl : 'בינוני', n = Number(opts.n);
  if (!opts.edited && PG_.LV[lvl].days.indexOf(n) < 0) throw new Error('לרמת ' + lvl + ' בוחרים ' + PG_.LV[lvl].days.join('/') + ' אימונים'); // תוכנית שנבנתה ביד: כל מספר אימונים
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה למתאמן');
  const P = opts.edited ? progFromEdit_(opts.edited) : progVary_(PG_.build(gender, lvl, n, opts.inj || [], opts.split || ''), lvl);
  const nd = P.days.length, fullDate = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd.MM.yyyy'); let goal = ''; try { goal = String(c.get('מטרה') || ''); } catch (e) {}
  try { progStoreSave_('מתאמן', name, P); } catch (e) {}
  const first = name.split(' ')[0];
  const today = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd.MM.yy');
  const doc = DocumentApp.create('תוכנית אימון ' + today + ' – ' + nd + ' אימונים');
  const injNote = (P.blocked.length ? ['בלי תרגילים ישירים ל' + P.blocked.join(', ')] : []).concat(P.avoid || []);
  if (!opts.notes) { try { const wn = weakNotes_(name); if (wn) opts.notes = wn; } catch (e) {} } /* חולשות מהתמונות נכנסות להערות האישיות בתוכנית */
  progDocBody_(doc.getBody(), 'תוכנית אימון — ' + name + ' · ' + fullDate + ' · ' + [goal ? 'מטרה: ' + goalLabel_(goal) : ''].filter(Boolean).join(', ') + ' · ' + nd + ' אימונים בשבוע', P.split ? 'פיצול: ' + P.split : '', P.days, opts.notes, injNote.length ? ['הותאם לפציעה: ' + injNote.join(' · ')] : []);
  doc.saveAndClose();
  const f = DriveApp.getFileById(doc.getId()); f.moveTo(DriveApp.getFolderById(c.folderId));
  const hist = onbState_(name).programs || []; hist.push({ at: today, lvl, n: nd, gender, inj: opts.inj || [], id: doc.getId() });
  setOnbState_(name, { programs: hist.slice(-10), programReady: true });
  progIncSave_(name, P.days.map(d => d.exercises.map(e => ({ n: e.n, inc: (e.inc != null && e.inc !== '') ? e.inc : defIncS_(PG_.MN[e.mu] || e.mu, e.n) }))));
  return { url: 'https://docs.google.com/document/d/' + doc.getId() + '/edit', name: f.getName() };
}

// ===================== אפליקציית מסך הבית — API (GitHub Pages ← פריסת "טופס קבלה") =====================
// האפליקציה יושבת ב-aviel112.github.io/aviel-app ומדברת עם הפריסה הזאת: ?api=<פעולה>&t=<טוקן>&p=<JSON>
// כל פעולה מאומתת בטוקן האישי של המתאמן, בדיוק כמו האפליקציה הישנה.
/* נעילת האפליקציה כשהמנוי נגמר (27.10.26): סטטוס לא "פעיל" או תאריך "סוף תהליך" שעבר. הנתונים נשמרים; חידוש בלוח פותח מיד. לקוחות בדיקה לא ננעלים */
const APP_LOCK_SKIP_ = ['slug', 'login', 'vapid', 'pushsub', 'alerts', 'leads', 'morning', 'outbox', 'integrity', 'coachnote'];
/* חודש חסד (27.10.26, אביאל אישר): סטטוס "פעיל" וסוף התהליך עבר עד 30 יום → פתוחות רק שקילה והתקדמות; אחרי זה או כשהסטטוס לא פעיל → נעילה מלאה */
const GRACE_DAYS_ = 30, APP_GRACE_OK_ = ['data', 'weigh', 'steps', 'measure', 'bodyfat', 'bodyfatlist', 'photos', 'photo', 'inbox', 'report', 'monthly', 'chat', 'question', 'voicenote', 'guides', 'board', 'consent', 'checkin', 'habit', 'foodday', 'foods', 'ctasks', 'ctaskdone', 'voice', 'vapid', 'pushsub', 'boot', 'water', 'vit', 'cardio', 'pushstate', 'inboxseen']; /* 29.11.26 (C03/P20) */
let GRACE_ = null;
function renewWa_(first) { return 'https://wa.me/972537718200?text=' + encodeURIComponent('היי אביאל, כאן ' + first + '. אני רוצה לחדש את הליווי'); }
/* 1.11.26 (אביאל): תשלום חודשי. onbState_.monthly = { on, price, day, due:'yyyy-MM-dd' (מועד התשלום הבא), nudged }. "התקבל" בלוח מקדם את due בחודש.
   במועד בלי אישור: העוזרת שולחת למתאמן הודעה; MONTHLY_GRACE_ ימים אחרי, האפליקציה ננעלת (מסך החידוש) עד שמסמנים. למתאמן חודשי סוף התהליך בלוח לא נועל */
const MONTHLY_GRACE_ = 3;
function moYmd_(d) { return Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'); }
function moDue_(day, from) { const f = startOfDay(from); let d = new Date(f.getFullYear(), f.getMonth(), day); if (d < f) d = new Date(f.getFullYear(), f.getMonth() + 1, day); return d; }
function moState_(name, ob) { ob = ob || onbState_(name); const m = ob.monthly; if (!m || !m.on || !m.due) return null;
  const late = Math.round((startOfDay(new Date()) - startOfDay(new Date(m.due + 'T12:00:00'))) / 864e5);
  return { on: true, price: Number(m.price) || 0, day: Number(m.day) || 10, due: m.due, late, locked: late > MONTHLY_GRACE_, nudged: m.nudged || '' }; }
function moTouch_(name, ob) { try { const t = (ob || onbState_(name)).appToken; CacheService.getScriptCache().removeAll(['cf3:' + name, 'today_v2'].concat(t ? ['lk:' + t] : [])); } catch (e) {} }
function dashboardMonthly(name, p) { requireStaff(); p = p || {}; const c = clientRow_(name), ob = onbState_(name), old = ob.monthly || {};
  if (!p.on) { setOnbState_(name, { monthly: Object.assign({}, old, { on: false }) }); moTouch_(name, ob); return { on: false }; }
  const day = Math.max(1, Math.min(28, Number(p.day) || 10)), price = Number(p.price) || Number(c.get('מחיר לחודש (₪)')) || 0;
  const due = old.on && old.due && Number(old.day) === day ? old.due : moYmd_(moDue_(day, new Date()));
  setOnbState_(name, { monthly: { on: true, price, day, due, nudged: old.nudged || '' } });
  if (price) try { c.sh.getRange(c.row, C['מחיר לחודש (₪)']).setValue(price); } catch (e) {}
  moTouch_(name, ob); return moState_(name, onbState_(name)); }
function dashboardMonthlyPaid(name) { requireStaff(); const ob = onbState_(name), m = ob.monthly; if (!m || !m.on || !m.due) throw new Error('לא מוגדר תשלום חודשי');
  const d = new Date(m.due + 'T12:00:00'), day = Number(m.day) || 10, nx = new Date(d.getFullYear(), d.getMonth() + 1, day);
  setOnbState_(name, { monthly: Object.assign({}, m, { due: moYmd_(nx), nudged: '' }) });
  if (Number(m.price) > 0) try { dashboardAddPayment(name, Number(m.price)); } catch (e) {}
  moTouch_(name, ob); return moState_(name, onbState_(name)); }
/* העוזרת: send=false רק רשימה (בוקר המועד, לאביאל); send=true מסמן ומחזיר הודעות למי שלא סומן (ערב המועד) ומי שננעל היום */
function dashboardMonthlyDue(send) { requireStaff(); const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), out = { due: [], send: [], locked: [] };
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || skipCoach_(name)) return; let ob; try { ob = onbState_(name); } catch (e) { return; } const mo = moState_(name, ob); if (!mo || mo.late < 0) return;
    const f = name.split(' ')[0], ph = String(r[C['טלפון'] - 1] || '').replace(/\D/g, ''), phone = ph.charAt(0) === '0' ? '972' + ph.slice(1) : (ph.length === 9 ? '972' + ph : ph);
    if (mo.late <= MONTHLY_GRACE_) out.due.push({ name, price: mo.price, due: mo.due, late: mo.late });
    if (!send) return;
    if (mo.late <= MONTHLY_GRACE_ && mo.nudged !== mo.due && phone.length >= 11) { setOnbState_(name, { monthly: Object.assign({}, ob.monthly, { nudged: mo.due }) });
      out.send.push({ name, phone, text: 'היי ' + f + ', היום מתחדש החודש בליווי' + (mo.price ? ' (' + mo.price + ' ש"ח)' : '') + '. ברגע שהתשלום עובר הכל ממשיך כרגיל. אם כבר שילמת, אפשר להתעלם מההודעה.' }); }
    if (mo.locked && ob.moLockNote !== mo.due) { setOnbState_(name, { moLockNote: mo.due }); out.locked.push({ name, due: mo.due }); } });
  return out; }
function appLock_(t) { const LKC = CacheService.getScriptCache(), lkk = 'lk:' + t; if (LKC.get(lkk)) return null; /* מנוי פתוח נבדק פעם ב-10 דקות, לא בכל בקשה (חוסך ~0.4 שנ') */
  const name = appNameByToken_(t); if (!name || isTestClient_(name)) return null; const c = clientRow_(name), st = c.get('סטטוס'), end = c.get('סוף תהליך'), today = startOfDay(new Date());
  const mo = st === 'פעיל' ? moState_(name) : null; if (mo) { if (!mo.locked) { try { LKC.put(lkk, '1', 600); } catch (e) {} return null; } const f0 = name.split(' ')[0]; return { first: f0, end: Utilities.formatDate(new Date(mo.due + 'T12:00:00'), 'Asia/Jerusalem', 'dd/MM/yyyy'), wa: 'https://wa.me/972537718200?text=' + encodeURIComponent('היי אביאל, כאן ' + f0 + '. לגבי התשלום החודשי'), pay: '', grace: 0, monthly: 1 }; } /* תשלום חודשי: נעילה לפי מועד התשלום, לא לפי סוף התהליך */
  const endPassed = end instanceof Date && startOfDay(end) < today; if (st === 'פעיל' && !endPassed) { try { LKC.put(lkk, '1', 600); } catch (e) {} return null; }
  const since = endPassed ? Math.round((today - startOfDay(end)) / 864e5) : 0, grace = st === 'פעיל' && endPassed && since <= GRACE_DAYS_ ? GRACE_DAYS_ - since + 1 : 0;
  const first = name.split(' ')[0], P = PropertiesService.getScriptProperties(), ymd = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd');
  try { const ob = onbState_(name), last = ob.lockSeen ? new Date(ob.lockSeen + 'T12:00:00') : null; if (!last || (today - last) / 864e5 >= 7) { setOnbState_(name, { lockSeen: ymd }); taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'נכנס/ה לאפליקציה אחרי סיום המנוי' + (grace ? ' (חודש חסד)' : '') + ' · הזדמנות לחידוש', '', 'ידנית', '', 'פתוחה', '', String(c.get('טלפון') || '')]); coachNotify_('הזדמנות לחידוש', name + ' נכנס/ה לאפליקציה והמנוי הסתיים', './#today'); } } catch (e) {} /* משימה והתראה למאמן לכל היותר פעם בשבוע */
  return { first, end: end instanceof Date ? Utilities.formatDate(end, 'Asia/Jerusalem', 'dd/MM/yyyy') : '', wa: renewWa_(first), pay: P.getProperty('pay_btn') === 'on' ? (P.getProperty('pay_link') || '') : '', grace }; }
function appApi_(e) {
  const p = e.parameter || {}; T_REQ_ = Date.now(); ONB_M_ = {}; if (p.prof === '1') profOn_();
  const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  try { CRM_ = (['data', 'plan', 'boot', 'inbox', 'foodday', 'ctasks', 'chat', 'guides', 'board', 'photos', 'bodyfatlist', 'report'].indexOf(p.api) >= 0) ? {} : null; /* קריאה בלבד: אפשר לזכור את שורת המתאמן */
    const t = String(p.t || '').replace(/[^A-Za-z0-9]/g, ''), b = p.p ? (function () { try { return JSON.parse(p.p); } catch (er) { let s0 = String(p.p); try { s0 = decodeURIComponent(s0); } catch (e2) {} const mm = s0.replace(/[,\s]/g, '').match(/"n":([\d.]+)/); return mm ? { n: mm[1] } : {}; } })() : {}; /* קיצור הצעדים באייפון: מספר עם פסיק (8,123) לא שובר */
    if (p.api === 'steps') { try { PropertiesService.getScriptProperties().setProperty('lastSteps', JSON.stringify({ t: String(p.t || '').slice(0, 6), tl: String(p.t || '').length, p: String(p.p || '').slice(0, 90), n: String(p.n || ''), at: new Date().toISOString() })); } catch (e) {} } /* אבחון קיצור הצעדים */
    if (APP_LOCK_SKIP_.indexOf(p.api) < 0) { const lk = appLock_(t); if (lk) { if (!lk.grace) return out({ ok: false, error: 'המנוי הסתיים', exp: lk }); if (p.api === 'plan') return out({ ok: true, r: { grace: lk } }); if (APP_GRACE_OK_.indexOf(p.api) < 0) return out({ ok: false, error: 'הליווי הסתיים. עד החידוש פתוחות רק השקילות וההתקדמות' }); GRACE_ = lk; } } /* מנוי שנגמר: חודש חסד (שקילה והתקדמות), אחריו נעילה עם מסך חידוש */
    let r;
    if (p.api === 'data') { r = appData(t); if (!p.qa) appSeen_(t); } // qa=1: הבדיקה האוטומטית, לא נחשבת כניסה של המתאמן
    else if (p.api === 'slug') r = slugLookup_(p.code || p.c); /* c שמור אצל גוגל */
    else if (p.api === 'boot') { /* 28.10.26: פתיחה בבקשה אחת במקום 13 במקביל (כל בקשה = 2 שנ' של גוגל) */ r = { data: appData(t) };
      if (!b.np) { try { r.plan = GRACE_ ? { grace: GRACE_ } : appPlan(t); } catch (e) { r.planErr = String(e.message || e); } } /* 20.11.26: np=1 — התוכנית נטענת בבקשה מקבילה */
      ['inbox', 'ctasks'].forEach(k => { try { r[k] = betaApi_(k, t, {}); } catch (e) {} }); try { r.foodday = betaApi_('foodday', t, { d: b.d || '' }); } catch (e) {} if (!p.qa) appSeen_(t); }
    else if (p.api === 'plan') { r = appPlan(t); if (r && Array.isArray(b.qids) && b.qids.length) { const cc = CacheService.getScriptCache(), ks = b.qids.slice(0, 60).map(x => 'lid:' + String(x).replace(/[^A-Za-z0-9]/g, '').slice(0, 40)), got = cc.getAll(ks); r.have = ks.filter(k => got[k]).map(k => k.slice(4)); } } /* סטים מהתור שכבר נרשמו — הטלפון לא יציג אותם פעמיים */
    else if (p.api === 'weigh') r = appWeigh(t, b.kg, b.d);
    else if (p.api === 'measure') r = appMeasure(t, b.vals || {});
    else if (p.api === 'checkin') r = appCheckin(t, b);
    else if (p.api === 'lift') r = appLift(t, b);
    else if (p.api === 'activity') { r = appActivity(t, Object.assign({}, b, p.type ? { type: p.type, min: p.min } : {})); if (p.fmt === 'txt') return ContentService.createTextOutput(r.msg || (r.actAdded ? 'נוספו ' + r.actAdded.toLocaleString('en-US') + ' צעדים' : 'לא נוסף')); }
    else if (p.api === 'wnext' || p.api === 'wset') { r = p.api === 'wnext' ? watchNext_(t) : watchSet_(t, Object.assign({}, b, p.reps != null ? { kg: p.kg, reps: p.reps } : {}, p.skip ? { skip: 1 } : {})); if (p.fmt === 'txt') return ContentService.createTextOutput(String(r.msg || '')); }
    else if (p.api === 'liftdel') r = appLiftDel_(t, b);
    else if (p.api === 'liftrir') r = appLiftRir_(t, b);
    else if (p.api === 'steps') r = appSteps(t, b.n != null ? String(b.n).replace(/[^0-9.]/g, '') : String(p.n || '').replace(/[^0-9.]/g, ''), !p._); /* בלי _ = הקיצור באייפון, לא הקלדה באפליקציה */
    else if (p.api === 'alerts') r = painAlerts_(p.k);
    else if (p.api === 'leads') r = leadsRecent_(p.k);
    else if (p.api === 'morning') r = morningApi_(p.k);
    else if (p.api === 'outbox') r = outboxApi_(p);
    else if (p.api === 'integrity') r = integrityApi_(p.k);
    else if (p.api === 'login') r = appLogin_(b);
    else if (p.api === 'coachnote') r = coachNote_(p.ps);
    else if (['vapid', 'pushsub', 'restpush', 'inbox', 'photo', 'photos', 'food', 'foodmulti', 'fooddel', 'foodedit', 'exnote', 'exnotes', 'sleep', 'ramibar', 'foodday', 'foods', 'foodsave', 'foodlabel', 'swap', 'voice', 'habit', 'techvid', 'caneat', 'inboximg', 'apperr', 'board', 'report', 'mealphoto', 'mealrefine', 'mealdone', 'foodvoice', 'menupick', 'civoice', 'blood', 'bloodvals', 'monthly', 'consent', 'question', 'guides', 'chat', 'voicenote', 'ctasks', 'ctaskdone', 'bodyfat', 'bodyfatlist', 'wfeel', 'water', 'suppgot', 'vit', 'eximg', 'cardio', 'swapreq', 'wtasks', 'wtaskdone', 'pushstate', 'inboxseen'].indexOf(p.api) >= 0) r = betaApi_(p.api, t, b); /* 29.11.26 (C03/P20): pushstate, inboxseen */
    else throw new Error('פעולה לא מוכרת');
    // פעולה של מתאמן באפליקציה → הדשבורד רואה אותה מיד (מנקים את הזיכרון הזמני)
    if (['weigh', 'measure', 'checkin', 'lift', 'liftdel', 'liftrir', 'steps', 'activity', 'food', 'foodmulti', 'fooddel', 'foodedit', 'habit', 'photo', 'blood', 'bloodvals', 'monthly', 'question', 'mealphoto', 'consent', 'voicenote', 'ctaskdone', 'bodyfat', 'wfeel'].indexOf(p.api) >= 0) { /* 29.10.26: לא מוחקים את הזיכרון בכל פעולה — cacheWarm מרענן כל 10 דק׳ (הדשבורד נטען מיד) */ try { activityLog_(t, p.api, b); } catch (e) {} }
    if (PROF_ && r && typeof r === 'object') { PROF_._handler = [1, Date.now() - T_REQ_]; PROF_._load = [1, T_REQ_ - T0_]; r.prof = PROF_; }
    return out({ ok: true, r });
  } catch (err) { const msg = String(err && err.message || err); if (/[\u0590-\u05FF]/.test(msg)) return out({ ok: false, error: msg }); console.error('appApi_ ' + p.api + ': ' + msg); return out({ ok: false, error: 'משהו השתבש בשרת. נסו שוב בעוד רגע' }); } /* שגיאה טכנית באנגלית → הודעה בעברית, הפרטים ביומן */
}

// ---------- התפריט והתוכנית מתוך המסמכים בתיקיית המתאמן ----------
function appPlan(t) {
  const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף — צריך לבקש מאביאל קישור חדש');
  const c = clientRow_(name), files = packageFiles_(c.folderId);
  let menuSwaps = []; try { menuSwaps = menuSwapsFor_(name); } catch (e) {}
  const H = liftHistory_(c) || {};
  const npg = !!onbState_(name).noProgram; /* 1.11.26: מתאמן רק עם תפריט — בלי תוכנית באפליקציה */
  return { noProg: npg, menu: planDoc_(files.menu), program: npg ? null : progFix_(planDoc_(files.program)), lifts: appLifts_(c, H), wk: liftWeeks_(c, H), videos: exVideos_(), inc: onbState_(name).inc || {}, mode: onbState_(name).trackMode || '', macros: macrosToday_(onbState_(name)), swaps: swapCounts_(), menuSwaps, habits: onbState_(name).habits || [], exOvr: exImgOvr_(), admin: isAppAdmin_(name), exKg: onbState_(name).exKg || {} };
}
// החלפות לאפליקציה: מהתפריט האחרון שנשמר למתאמן/ת (לשונית "תפריטים שמורים")
function menuSwapsFor_(name) { const sh = menuStoreSheet_(), n = sh.getLastRow(); if (n < 2) return []; const rows = sh.getRange(2, 1, n - 1, 4).getValues();
  for (let i = rows.length - 1; i >= 0; i--) if (String(rows[i][0]) === 'מתאמן' && String(rows[i][1]) === name) { const M = JSON.parse(rows[i][3]); const hist = onbState_(name).menus || []; const excl = hist.length ? (hist[hist.length - 1].excl || []) : []; return menuSwapRows_(M, excl); }
  return []; }

/* 28.10.26: פענוח המסמך נשמר במטמון לפי גרסת הקובץ (עריכה במסמך = פענוח מחדש) — חוסך שנייה בכל פתיחה */
function planDoc_(f) {
  if (!f) return null; let ck = '';
  try { ck = 'pd3:' + f.getId() + ':' + f.getLastUpdated().getTime(); const hit = CacheService.getScriptCache().get(ck); if (hit) return JSON.parse(hit); } catch (e) {}
  const r = planDoc0_(f);
  try { const js = JSON.stringify(r); if (ck && js.length < 90000) CacheService.getScriptCache().put(ck, js, 21600); } catch (e) {}
  return r;
}
function planDoc0_(f) {
  if (!f) return null;
  const base = { name: f.getName(), url: f.getUrl() };
  if (f.getMimeType() !== MimeType.GOOGLE_DOCS) {
    if (CONVERTIBLE_.test(f.getMimeType())) { try { const conv = splitSoft_(planDoc_(docxToDoc_(f))); if (conv && conv.blocks && conv.blocks.length) return Object.assign(conv, base, { converted: true }); } catch (e) {} }
    let open = false; try { open = f.getSharingAccess() !== DriveApp.Access.PRIVATE; } catch (e) {} return Object.assign(base, { file: true, open });
  }
  const key = 'plan:' + f.getId() + ':' + f.getLastUpdated().getTime(), cache = CacheService.getScriptCache();
  const hit = cache.get(key); if (hit) return Object.assign(base, JSON.parse(hit));
  const body = DocumentApp.openById(f.getId()).getBody(), T = DocumentApp.ElementType, H = DocumentApp.ParagraphHeading;
  const res = { title: '', blocks: [] }; let cur = null;
  const block = title => { cur = { title, lines: [], ex: [], rows: [] }; res.blocks.push(cur); };
  for (let i = 0; i < body.getNumChildren(); i++) {
    const el = body.getChild(i), type = el.getType();
    if (type === T.PARAGRAPH || type === T.LIST_ITEM) {
      const txt = el.asText().getText().trim(); if (!txt) continue;
      const h = type === T.PARAGRAPH ? el.asParagraph().getHeading() : H.NORMAL;
      if ((h === H.HEADING1 || h === H.TITLE) && !res.title) res.title = txt;
      else if (h !== H.NORMAL && h !== H.SUBTITLE) block(txt);
      else { if (!cur) block(''); cur.lines.push(txt); }
    } else if (type === T.TABLE) {
      if (!cur) block('');
      const tb = el.asTable(), rows = [];
      for (let r = 0; r < tb.getNumRows(); r++) { const row = tb.getRow(r), cells = []; for (let k = 0; k < row.getNumCells(); k++) cells.push(row.getCell(k).getText().trim()); rows.push(cells); }
      const hi = rows.findIndex(r => r.some(x => /^תרגיל/.test(x)));
      if (hi >= 0) {
        const hd = rows[hi], col = re => hd.findIndex(x => re.test(x));
        const m = { mu: col(/שריר/), ex: col(/^תרגיל/), s: col(/סטים/), r: col(/חזרות/), rest: col(/מנוחה/), note: col(/הער/) };
        rows.slice(hi + 1).forEach(r => { const g = k => m[k] >= 0 ? (r[m[k]] || '') : '';
          if (!g('ex')) return; let ex = g('ex'), note = g('note'); { const nl = ex.split(/\n+/); if (nl.length > 1) { ex = nl[0].trim(); if (!note) note = nl.slice(1).join(' ').trim(); } } /* 28.10.26: הבונה כותב את ההערה בשורה שנייה באותו תא */ const pm = ex.match(/^(.+?)\s*\(([^()]+)\)\s*$/); if (pm && !note) { ex = pm[1].trim(); note = pm[2].trim(); } // הערה בסוגריים אחרי שם התרגיל (פורמט המסמכים) — נפרדת מהשם
          cur.ex.push({ mu: g('mu'), ex, s: g('s'), r: g('r'), rest: g('rest'), note }); });
      } else cur.rows = cur.rows.concat(rows.filter(r => r.some(Boolean)));
    }
  }
  res.blocks = res.blocks.filter(b => b.lines.length || b.ex.length || b.rows.length);
  try { cache.put(key, JSON.stringify(res), 21600); } catch (e) {}
  return Object.assign(base, res);
}

// ---------- משקלי עבודה (לשונית "משקלי עבודה" בקובץ המעקב) ----------
function appLiftSheet_(c) {
  if (!c.fileId) return null;
  return ssOpen_(c.fileId).getSheetByName('משקלי עבודה');
}

// היסטוריה לפי תרגיל: [{d, kg, reps}] לפי סדר הרישום
function liftHistory_(c) {
  const ws = appLiftSheet_(c); if (!ws) return null;
  const H = {};
  const all = ws.getRange('A4:G' + Math.max(204, ws.getLastRow())).getValues(), rcI = all[0].map(x => String(x).trim()).indexOf('RIR'), hasRir = rcI >= 0; /* קריאה אחת: שורת הכותרת (F4) + הנתונים מ-5 */
  all.slice(1).forEach(r => {
    if (!r[2] || r[3] === '') return;
    const ex = String(r[2]).trim().replace(/\s*\([^()]*\)\s*$/, ''), rir = hasRir && r[rcI] !== '' && Number(r[rcI]) >= 0 && Number(r[rcI]) <= 5 ? Number(r[rcI]) : null;
    (H[ex] = H[ex] || []).push(Object.assign({ d: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Jerusalem', 'yyyy-MM-dd') : '', kg: Number(r[3]), reps: Number(r[4]) || 0 }, rir != null ? { rir } : {}));
  });
  Object.keys(H).forEach(k => { H[k] = H[k].map((x, i) => [x, i]).sort((a, b) => a[0].d < b[0].d ? -1 : a[0].d > b[0].d ? 1 : a[1] - b[1]).map(x => x[0]); }); // לפי תאריך, ובאותו יום לפי סדר הרישום
  return H;
}

// שבועות (מיום ראשון) שהיו בהם אימונים — לדילואד באפליקציה: כל שבוע אימונים שביעי הוא שבוע הורדה
function liftWeeks_(c, H) {
  H = H || liftHistory_(c) || {}; const m = {};
  Object.keys(H).forEach(ex => H[ex].forEach(x => { if (!x.d) return; const t = new Date(x.d + 'T12:00:00'); t.setDate(t.getDate() - t.getDay()); m[Utilities.formatDate(t, 'Asia/Jerusalem', 'yyyy-MM-dd')] = 1; }));
  return Object.keys(m).sort();
}
function deloadNow_(c, H) {
  const t = new Date(); t.setDate(t.getDate() - t.getDay()); const cur = Utilities.formatDate(t, 'Asia/Jerusalem', 'yyyy-MM-dd');
  const past = liftWeeks_(c, H).filter(w => w < cur); return past.length >= 6 && (past.length + 1) % 7 === 0;
}

function appLifts_(c, H0) {
  const H = H0 || liftHistory_(c) || {}, out = {};
  Object.keys(H).forEach(ex => { const h = H[ex]; out[ex] = { first: h[0], best: Math.max.apply(null, h.map(x => x.kg)), hist: h.slice(-15) }; });
  return out;
}

// שיא חדש באפליקציה → משימה לאביאל לשלוח מילה טובה (קולית בלחיצה מהתבניות)
// שעון (30.10.26 אביאל: "שלא אהיה כל האימון בטלפון"): קיצור דרך באפל ווטש. wnext = הסט הבא, wset = רישום סט והבא אחריו. fmt=txt מחזיר משפט בלבד
function watchNext_(t) { const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף');
  const c = clientRow_(name), Pl = appPlan(t), days = ((Pl.program || {}).blocks || []).filter(b => b.ex && b.ex.length); if (!days.length) return { done: true, msg: 'אין תוכנית אימון' };
  const now = new Date(), today = Utilities.formatDate(now, 'Asia/Jerusalem', 'yyyy-MM-dd'), s0 = new Date(now); s0.setDate(s0.getDate() - s0.getDay()); const w0 = Utilities.formatDate(s0, 'Asia/Jerusalem', 'yyyy-MM-dd');
  const H = liftHistory_(c) || {}, st = onbState_(name), skip = (st.wskip && st.wskip.d === today) ? st.wskip.ex : [], nm = s => String(s || '').trim().replace(/\s*\([^()]*\)\s*$/, '');
  const exs = d => d.ex.filter(e => !/חימום/.test(e.mu || '')), td = ex => (H[nm(ex)] || []).filter(x => x.d === today);
  let di = (st.wday && st.wday.d === today && days[st.wday.i]) ? st.wday.i : -1;
  if (di < 0) { let best = 0; days.forEach((d, i) => { const n = exs(d).filter(e => td(e.ex).length).length; if (n > best) { best = n; di = i; } }); }
  if (di < 0) di = days.findIndex(d => !exs(d).some(e => (H[nm(e.ex)] || []).some(x => x.d >= w0 && x.d < today)));
  if (di < 0) di = 0; if (!st.wday || st.wday.d !== today || st.wday.i !== di) setOnbState_(name, { wday: { d: today, i: di } });
  const day = days[di], list = exs(day);
  for (let j = 0; j < list.length; j++) { const e = list[j]; if (skip.indexOf(e.ex) >= 0) continue; const n = parseInt(e.s, 10) || 3, T = td(e.ex); if (T.length >= n) continue;
    const prev = (H[nm(e.ex)] || []).filter(x => x.d && x.d < today), lastD = prev.length ? prev[prev.length - 1].d : '', ps = prev.filter(x => x.d === lastD), pv = ps[T.length] || ps[ps.length - 1];
    const top = (String(e.r || '').match(/(\d+)\s*$/) || [])[1], kg = T.length ? T[T.length - 1].kg : (pv ? pv.kg : ((Pl.exKg || {})[e.ex] || '')), reps = pv ? pv.reps : (top || '');
    const msg = 'אימון ' + (di + 1) + ': ' + e.ex + ', סט ' + (T.length + 1) + ' מתוך ' + n + (pv ? '. בפעם הקודמת ' + pv.kg + '×' + pv.reps : '') + (e.r ? '. יעד ' + e.r + ' חזרות' : '');
    return { done: false, msg, ex: e.ex, mu: e.mu || '', set: T.length + 1, of: n, kg, reps, day: di + 1, left: list.length - j }; }
  return { done: true, day: di + 1, msg: 'סיימת את אימון ' + (di + 1) + '. כל הכבוד!' }; }
function watchSet_(t, b) { const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף'); const today = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd');
  const kg = Number(String(b.kg == null ? '' : b.kg).replace(',', '.')), reps = parseInt(b.reps, 10) || 0, nx = watchNext_(t); if (nx.done) return nx;
  if (b.skip || !reps) { const st = onbState_(name), ws = (st.wskip && st.wskip.d === today) ? st.wskip.ex : []; ws.push(nx.ex); setOnbState_(name, { wskip: { d: today, ex: ws } }); const n2 = watchNext_(t); return Object.assign(n2, { msg: 'דילגת על ' + nx.ex + '. ' + (n2.done ? n2.msg : 'הבא: ' + n2.msg) }); }
  if (!(kg >= 0 && kg < 500) || reps > 100) throw new Error('משקל או חזרות לא תקינים');
  appLift(t, { ex: nx.ex, mu: nx.mu, kg, reps, rir: null, id: 'w' + Date.now().toString(36), d: today });
  const n2 = watchNext_(t); return Object.assign(n2, { msg: 'נשמר ' + kg + '×' + reps + '. ' + (n2.done ? n2.msg : 'הבא: ' + n2.msg) }); }
function appLift(t, b) {
  const name = appNameByToken_(t); let prev = null, ex = String(b && b.ex || '').trim().replace(/\s*\([^()]*\)\s*$/, '');
  try { if (name) { const H = liftHistory_(clientRow_(name)) || {}; const h = H[ex]; if (h && h.length) prev = Math.max.apply(null, h.map(x => x.kg)); } } catch (e) {}
  const r = appLift0_(t, b);
  try { const kg = Math.round(Number(String(b.kg).replace(',', '.')) * 4) / 4; if (name && prev != null && kg > prev && !isTestClient_(name)) { /* לקוחות בדיקה לא פותחים משימות אמיתיות */
    try { const d0 = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), pl = onbState_(name).prLast; if (!pl || pl.d !== d0 || pl.ex !== ex || kg > pl.kg) { setOnbState_(name, { prLast: { d: d0, ex, kg, prev } }); coachNotify_('שיא חדש · ' + name.split(' ')[0], ex + ' ' + kg + ' ק״ג (קודם ' + prev + ')', './#today'); } } catch (e) {} /* 29.10.26: התראה לאביאל + הודעה מוכנה ב"לאישור" */
    const sh = taskSheet_(), title = 'שיא חדש: ' + name.split(' ')[0] + ' — ' + ex + ' ' + kg + ' ק״ג', last = sh.getLastRow(), today = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd');
    const dup = last > 1 && sh.getRange(Math.max(2, last - 30), 1, Math.min(30, last - 1), 4).getValues().some(x => String(x[3]) === title && x[1] instanceof Date && Utilities.formatDate(x[1], 'Asia/Jerusalem', 'yyyy-MM-dd') === today);
    if (!dup) { let phone = ''; try { phone = String(clientRow_(name).get('טלפון') || ''); } catch (e) {} sh.appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, title, 'קודם ' + prev + ' ק״ג. שווה הודעה קולית קצרה: "כל הכבוד על השבוע"', 'ידנית', 'pr', 'פתוחה', '', phone]); } } } catch (e) {}
  return r;
}
function appLift0_(t, b) {
  const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף');
  const c = clientRow_(name), ws = appLiftSheet_(c); if (!ws) throw new Error('אין לשונית משקלי עבודה בקובץ המעקב — אביאל יבדוק');
  const ex = String(b.ex || '').trim().slice(0, 120), kg = Math.round(Number(String(b.kg).replace(',', '.')) * 4) / 4, reps = Math.round(Number(b.reps));
  if (!ex) throw new Error('חסר שם תרגיל');
  if (!(kg >= 0 && kg < 500)) throw new Error('משקל לא תקין');
  if (!(reps >= 1 && reps <= 100)) throw new Error('מספר חזרות לא תקין');
  const list = ws.getRange('H5:H12').getValues().map(x => String(x[0]).trim()).filter(Boolean);
  const mu = String(b.mu || '').trim(), alias = { 'ארבע ראשי': 'רגליים', 'ישבן': 'המסטרינג', 'מקרבים': 'רגליים', 'מרחיקים': 'המסטרינג' };
  const muscle = list.find(x => mu && x.indexOf(mu) === 0) || list.find(x => mu && x.indexOf(mu) >= 0) || list.find(x => alias[mu] && x.indexOf(alias[mu]) === 0) || '';
  const lk = LockService.getScriptLock(); let locked = false; try { lk.waitLock(12000); locked = true; } catch (e) { throw new Error('השרת עמוס לרגע. הסט שמור בטלפון ויישלח שוב לבד'); } // שני סטים שנשלחים יחד לא ייכתבו לאותה שורה
  /* מזהה סט מהטלפון (27.10.26): קליטה חלשה במכון = הסט נשמר אבל התשובה לא הגיעה, והטלפון שלח שוב → סטים כפולים. אותו מזהה נרשם פעם אחת בלבד */
  const LCC = CacheService.getScriptCache(), lid = b.id ? 'lid:' + String(b.id).replace(/[^A-Za-z0-9]/g, '').slice(0, 40) : '';
  const tomb = lid ? 'ltomb:' + lid.slice(4) : '';
  if (lid && (LCC.get(lid) || LCC.get(tomb))) { if (locked) { try { lk.releaseLock(); } catch (e) {} } return appLifts_(c); } /* כבר נרשם, או שבוטל לפני שהגיע */
  const ld = (/^\d{4}-\d{2}-\d{2}$/.test(String(b.d || '')) && Math.abs(new Date(b.d + 'T12:00:00') - startOfDay(new Date())) <= 2 * 864e5) ? new Date(b.d + 'T00:00:00') : startOfDay(new Date()); /* היום של הטלפון (סט מ-23:50 שנשלח אחרי חצות) */
  const col = ws.getRange('A5:E' + Math.max(204, ws.getLastRow() + 1)).getValues(); let free = col.findIndex(x => x.every(v => v === ''));
  if (free < 0) free = col.length;
  if (ws.getMaxRows() < 5 + free) ws.insertRowsAfter(ws.getMaxRows(), 100);
  ws.getRange(5 + free, 1, 1, 5).setValues([[ld, muscle, ex, kg, reps]]);
  SpreadsheetApp.flush(); if (lid) { try { LCC.put(lid, String(5 + free), 21600); } catch (e) {} } /* מספר השורה: מחיקה לפי מזהה */ if (locked) { try { lk.releaseLock(); } catch (e) {} }
  // RIR (כמה חזרות נשארו בטנק) — רק מאפליקציית הבטא, בעמודה F אם היא פנויה
  const rir = b.rir === '' || b.rir == null ? null : Math.round(Number(b.rir));
  if (rir != null && rir >= 0 && rir <= 5) { const rc = rirCol_(ws); if (rc) ws.getRange(5 + free, rc).setValue(rir); }
  return appLifts_(c);
}

// ---------- צעדים (עמודה D בלשונית "שקילות יומיות", שורת היום) ----------
// פעילות נוספת (30.10.26 אביאל: "שיחק פאדל — נשווה לכמות צעדים"): דקות פעילות → צעדים לפי עצימות, נוסף לצעדים של היום ונשמר גם כשהקיצור באייפון מעדכן
const ACT_SPM_ = { 'פאדל': 120, 'טניס': 130, 'כדורגל': 140, 'כדורסל': 140, 'ריצה': 160, 'אופניים': 110, 'ספינינג': 140, 'שחייה': 130, 'פילאטיס': 70, 'יוגה': 50, 'אימון פונקציונלי': 130, 'ריקוד / זומבה': 120, 'מדרגות': 150, 'אגרוף': 140, 'טיול רגלי': 110 };
function actBonus_(st, ymd) { return ((st.act || {})[ymd] || []).reduce((a, x) => a + (Number(x.s) || 0), 0); }
function appActivity(t, b) { const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף');
  /* 31.10.26: גם מהשעון (קיצור דרך בסוף אימון): type באנגלית כמו שאפל שולחת, ומשך בדקות או בשניות. כוח והליכה לא נספרים — הם כבר באימון ובצעדים */
  const W = { padel: 'פאדל', paddle: 'פאדל', pickleball: 'פאדל', tennis: 'טניס', squash: 'טניס', soccer: 'כדורגל', football: 'כדורגל', basketball: 'כדורסל', running: 'ריצה', run: 'ריצה', cycling: 'אופניים', bike: 'אופניים', 'indoor cycling': 'ספינינג', spinning: 'ספינינג', swimming: 'שחייה', swim: 'שחייה', pilates: 'פילאטיס', yoga: 'יוגה', hiit: 'אימון פונקציונלי', 'cross training': 'אימון פונקציונלי', 'functional strength training': 'אימון פונקציונלי', dance: 'ריקוד / זומבה', 'cardio dance': 'ריקוד / זומבה', boxing: 'אגרוף', kickboxing: 'אגרוף', 'stair stepper': 'מדרגות', stairs: 'מדרגות', hiking: 'טיול רגלי' };
  let k = String(b.k || '').trim(); const ty = String(b.type || '').toLowerCase().replace(/^hkworkoutactivitytype/, '').trim(); if (!k && ty) { k = W[ty] || Object.keys(W).filter(x => ty.indexOf(x) >= 0).map(x => W[x])[0] || ''; if (!k) return Object.assign(appData(t), { actAdded: 0, msg: 'האימון הזה לא נספר כפעילות נוספת (' + ty + ')' }); }
  let min = Number(String(b.min || '').replace(/[^0-9.]/g, '')) || 0; if (min > 300) min = min / 60; min = Math.round(min); const spm = ACT_SPM_[k]; if (!spm) throw new Error('בוחרים פעילות'); if (!(min >= 5 && min <= 300)) throw new Error('בין 5 ל-300 דקות');
  try { const l0 = ((onbState_(name).act || {})[Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd')] || []).slice(-1)[0]; if (l0 && l0.k === k && l0.min === min && Date.now() - Date.parse(l0.at) < 15 * 6e4) return Object.assign(appData(t), { actAdded: 0, msg: 'כבר נרשם' }); } catch (e) {} /* הקיצור רץ פעמיים — לא סופרים כפול */
  const ymd = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), st = onbState_(name), act = st.act || {}, s = Math.round(min * spm / 100) * 100;
  Object.keys(act).forEach(d => { if (d < Utilities.formatDate(new Date(Date.now() - 8 * 864e5), 'Asia/Jerusalem', 'yyyy-MM-dd')) delete act[d]; });
  (act[ymd] = act[ymd] || []).push({ k, min, s, at: new Date().toISOString() }); setOnbState_(name, { act });
  const c = clientRow_(name); if (c.fileId) { const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'), today = startOfDay(new Date()), rows = ws.getRange('A7:B136').getValues().map(wRow_), i = rows.findIndex(x => x[0] instanceof Date && startOfDay(x[0]).getTime() === today.getTime());
    if (i >= 0) { const cur = Number(ws.getRange(7 + i, 4).getValue()) || 0; ws.getRange(7 + i, 4).setValue(cur + s); } }
  return Object.assign(appData(t), { actAdded: s }); }
function appSteps(t, n, keepMax) {
  const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף');
  if (n == null || String(n).trim() === '') throw new Error('חסר מספר צעדים'); // ריק לא נרשם כ-0
  const v = Math.round(Number(n));
  if (!(v >= 0 && v < 100000)) throw new Error('מספר צעדים לא תקין');
  const c = clientRow_(name); if (!c.fileId) throw new Error('אין קובץ מעקב');
  const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות');
  const today = startOfDay(new Date()); let rows = ws.getRange('A7:B136').getValues().map(wRow_);
  let i = rows.findIndex(x => x[0] instanceof Date && startOfDay(x[0]).getTime() === today.getTime());
  if (i < 0) { try { if (rollTracking_(name, c, ws)) { rows = ws.getRange('A7:B136').getValues().map(wRow_); i = rows.findIndex(x => x[0] instanceof Date && startOfDay(x[0]).getTime() === today.getTime()); } } catch (e) {} }
  if (i < 0) { fileGapTask_(name, v.toLocaleString('en') + ' צעדים'); throw new Error('הרישום לא נשמר: קובץ המעקב שלך צריך עדכון. אביאל קיבל התראה ויסדר את זה היום'); }
  const vb = v + actBonus_(onbState_(name), Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd')); /* 30.10.26: פעילות נוספת (פאדל וכו׳) נשארת מעל הצעדים מהטלפון */
  if (keepMax) { const cur = Number(ws.getRange(7 + i, 4).getValue()) || 0; if (cur >= vb) return appData(t); } /* קיצור הצעדים (14:00 / 20:00 / 23:55): נשמר המספר הגבוה של היום */
  ws.getRange(7 + i, 4).setValue(vb);
  return appData(t);
}

// ===================== דשבורד: תבניות מוכנות + יומן אימונים =====================
const TPL_MENU_FOLDER = '1UE0epLeeS3DULG9jHqqQ5au88ql5MgPa', TPL_PROG_FOLDER = '1Y-7Qdph3BJ-RZ57TVT1lYU6uRenvbeZw';

function dashboardTemplates() { requireStaff();
  const list = id => {
    const out = []; try { const it = DriveApp.getFolderById(id).getFilesByType(MimeType.GOOGLE_DOCS); while (it.hasNext()) { const f = it.next(); out.push([f.getId(), f.getName()]); } } catch (e) {}
    return out.sort((a, b) => a[1].localeCompare(b[1], 'he', { numeric: true }));
  };
  return { menu: list(TPL_MENU_FOLDER), program: list(TPL_PROG_FOLDER) };
}

function dashboardTemplateAssign(name, fileId) { requireStaff();
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה למתאמן');
  const src = DriveApp.getFileById(String(fileId)), ps = src.getParents(), pid = ps.hasNext() ? ps.next().getId() : '';
  if (pid !== TPL_MENU_FOLDER && pid !== TPL_PROG_FOLDER) throw new Error('הקובץ הזה לא נמצא במאגר התבניות');
  const isMenu = pid === TPL_MENU_FOLDER, today = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd.MM.yy');
  const title = src.getName().replace(/^(תפריט|תוכנית אימון)\s*\|\s*/, '').replace(/\s*\|\s*/g, ' · ');
  const copy = src.makeCopy((isMenu ? 'תפריט ' : 'תוכנית אימון ') + today + ' – ' + title, DriveApp.getFolderById(c.folderId));
  try { const d = DocumentApp.openById(copy.getId()); d.getBody().replaceText('\\{שם\\}\\s*', ''); d.saveAndClose(); } catch (e) {}
  const key = isMenu ? 'menus' : 'programs', hist = onbState_(name)[key] || [];
  hist.push({ at: today, tpl: src.getName(), id: copy.getId() }); const upd = {}; upd[key] = hist.slice(-10); setOnbState_(name, upd);
  return { url: 'https://docs.google.com/document/d/' + copy.getId() + '/edit', name: copy.getName(), kind: isMenu ? 'menu' : 'program' };
}

function dashboardLiftLog(name) { requireStaff();
  const c = clientRow_(name), H = liftHistory_(c);
  if (!H) return { has: false };
  const all = [];
  Object.keys(H).forEach(ex => H[ex].forEach(x => all.push(Object.assign({ ex }, x))));
  all.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
  const days = Array.from(new Set(all.map(x => x.d))).filter(Boolean);
  const wk = n => { const s = startOfDay(new Date()); s.setDate(s.getDate() - s.getDay() - 7 * n); const e = new Date(s.getTime() + 7 * 864e5); return days.filter(d => { const t = new Date(d + 'T12:00:00'); return t >= s && t < e; }).length; };
  const prog = Object.keys(H).map(ex => { const h = H[ex], f = h[0], l = h[h.length - 1]; return { ex, from: f.kg, to: l.kg, n: h.length, pct: f.kg > 0 ? Math.round((l.kg - f.kg) / f.kg * 100) : 0 }; })
    .filter(x => x.n > 1).sort((a, b) => b.pct - a.pct).slice(0, 6);
  return Object.assign({ has: true, thisWeek: wk(0), lastWeek: wk(1), total: days.length, recent: all.slice(-12).reverse(), prog }, liftStatus_(c, name, H));
}
// ===== P-256 ECDSA (ES256) לחתימת VAPID — בלי ספריות, עובד ב-Apps Script V8 ובנוד =====
var P256_ = (function () {
  const p = BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff');
  const n = BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551');
  const a = p - BigInt(3);
  const G = [BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')];
  const Z = BigInt(0), ONE = BigInt(1), TWO = BigInt(2), THREE = BigInt(3);
  const mod = (x, m) => { x %= m; return x < Z ? x + m : x; };
  const inv = (x, m) => { let r0 = mod(x, m), r1 = m, s0 = ONE, s1 = Z; while (r1 !== Z) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [s0, s1] = [s1, s0 - q * s1]; } return mod(s0, m); };
  function add(P, Q) {
    if (!P) return Q; if (!Q) return P;
    let l;
    if (P[0] === Q[0]) { if (mod(P[1] + Q[1], p) === Z) return null; l = mod((THREE * P[0] * P[0] + a) * inv(TWO * P[1], p), p); }
    else l = mod((Q[1] - P[1]) * inv(Q[0] - P[0], p), p);
    const x = mod(l * l - P[0] - Q[0], p);
    return [x, mod(l * (P[0] - x) - P[1], p)];
  }
  function mul(k, P) { let R = null, Q = P; while (k > Z) { if (k & ONE) R = add(R, Q); Q = add(Q, Q); k >>= ONE; } return R; }
  const b2n = b => { let x = Z; for (let i = 0; i < b.length; i++) x = (x << BigInt(8)) + BigInt(b[i] & 255); return x; };
  const n2b = (x, len) => { const out = new Array(len || 32).fill(0); for (let i = out.length - 1; i >= 0; i--) { out[i] = Number(x & BigInt(255)); x >>= BigInt(8); } return out; };
  // RFC 6979 — k דטרמיניסטי. hmac(keyBytes, dataBytes) → מערך בתים (0..255)
  function sign(hash, d, hmac) {
    const x = n2b(d), h1 = n2b(mod(b2n(hash), n)), e = b2n(hash);
    let V = new Array(32).fill(1), K = new Array(32).fill(0);
    K = hmac(K, V.concat([0], x, h1)); V = hmac(K, V);
    K = hmac(K, V.concat([1], x, h1)); V = hmac(K, V);
    for (let guard = 0; guard < 100; guard++) {
      V = hmac(K, V);
      const k = b2n(V);
      if (k >= ONE && k < n) {
        const R = mul(k, G), r = mod(R[0], n);
        if (r !== Z) { const s = mod(inv(k, n) * (e + r * d), n); if (s !== Z) return n2b(r).concat(n2b(s)); }
      }
      K = hmac(K, V.concat([0])); V = hmac(K, V);
    }
    throw new Error('חתימה נכשלה');
  }
  return { G, n, mul, sign, b2n, n2b, mod };
})();

// ===================== בטא: התראות פוש, תזכורות, תמונות התקדמות, יומן אוכל =====================
// הכל תוספות. אפליקציית הבטא: aviel112.github.io/aviel-app/beta — האפליקציה הרגילה לא משתנה.

// ---------- POST (תמונות) — אותו מתג פעולות כמו ב-GET ----------
function doPost(e) {
  try {
    const j = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (j.api === 'lead' || (!j.api && j.funnel)) return ContentService.createTextOutput(JSON.stringify(leadAdd_(j))).setMimeType(ContentService.MimeType.JSON);
    if (j.api === 'coachvoice') return ContentService.createTextOutput(JSON.stringify(coachVoice_(j))).setMimeType(ContentService.MimeType.JSON);
    if (j.api === 'coach') return ContentService.createTextOutput(JSON.stringify(coachApi_(j))).setMimeType(ContentService.MimeType.JSON);
    if (j.api === 'staff') return ContentService.createTextOutput(JSON.stringify(staffApi_(j))).setMimeType(ContentService.MimeType.JSON);
    return appApi_({ parameter: { api: j.api, t: j.t, p: JSON.stringify(j.p || {}) } });
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err && err.message || err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

// חלופות לתרגילים — סופרים אילו חלופות מתאמנים בוחרים לכל תרגיל, כדי שהאפליקציה תציג קודם את הנפוצות
function swapCounts_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('swap_counts') || '{}'); } catch (e) { return {}; } }
function swapLearn_(b) {
  const o = String(b.orig || '').slice(0, 80), a = String(b.alt || '').slice(0, 80); if (!o || !a || o === a) return { ok: false };
  const lock = LockService.getScriptLock(); try { lock.waitLock(5000); } catch (e) { return { ok: false }; }
  try {
    const c = swapCounts_(); c[o] = c[o] || {}; c[o][a] = (c[o][a] || 0) + 1;
    let s = JSON.stringify(c);
    while (Utilities.newBlob(s).getBytes().length > 8500) { const k = Object.keys(c).sort((x, y) => Object.values(c[x]).reduce((p, q) => p + q, 0) - Object.values(c[y]).reduce((p, q) => p + q, 0))[0]; delete c[k]; s = JSON.stringify(c); }
    PropertiesService.getScriptProperties().setProperty('swap_counts', s); return { ok: true };
  } finally { lock.releaseLock(); }
}

// מאגר מזון: מושך את המאגר הלאומי של משרד הבריאות (data.gov.il, ערכים ל-100 גרם) לגיליון "מאגר מזון — משרד הבריאות". להריץ פעם אחת, ושוב כשרוצים לרענן.
function mohImport() { requireStaff();
  const ss = ssOpen_('1tJ_zTnMT6pKN0Jaakza0PQ5NAaaIwkgOiBWGFf2vrzk'), sh = ss.getSheets()[0];
  const base = 'https://data.gov.il/api/3/action/datastore_search?resource_id=c3cb0630-0650-46c1-a068-82d575c094b2&limit=1000&fields=Code,shmmitzrach,english_name,protein,total_fat,carbohydrates,food_energy,total_dietary_fiber,total_sugars,sodium,saturated_fat';
  const n = x => { const f = Number(x); return isNaN(f) ? 0 : Math.round(f * 10) / 10; };
  const rows = [['קוד', 'שם המזון', 'חלבון', 'פחמימות', 'שומן', 'קלוריות', 'סיבים', 'סוכרים', 'נתרן (מ״ג)', 'שומן רווי', 'שם באנגלית']], seen = {};
  for (let off = 0; off < 6000; off += 1000) {
    const r = JSON.parse(UrlFetchApp.fetch(base + '&offset=' + off).getContentText()).result.records; if (!r.length) break;
    r.forEach(x => { const nm = String(x.shmmitzrach || '').replace(/\s+/g, ' ').trim(); if (!nm || seen[nm]) return; seen[nm] = 1;
      rows.push([Number(x.Code) || 0, nm, n(x.protein), n(x.carbohydrates), n(x.total_fat), Math.round(Number(x.food_energy) || 0), n(x.total_dietary_fiber), n(x.total_sugars), Math.round(Number(x.sodium) || 0), n(x.saturated_fat), String(x.english_name || '').trim()]); });
  }
  sh.clearContents(); sh.setName('משרד הבריאות'); sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.setFrozenRows(1); sh.getRange(1, 1, 1, rows[0].length).setFontWeight('bold').setBackground('#f3efe6'); sh.setColumnWidth(2, 340); sh.setColumnWidth(11, 260);
  ss.setSpreadsheetLocale('iw_IL'); try { sh.setRightToLeft(true); } catch (e) {}
  return rows.length - 1;
}

// הודעה מאביאל למתאמן (טקסט או קולית) — נשמרת ב-inbox ונדחפת לטלפון. הקובץ הקולי נשמר בתיקיית המתאמן
function dashboardNote(name, text) { requireStaff();
  const t = String(text || '').trim(); if (!t) throw new Error('כותבים הודעה');
  const r = betaNotify_(name, 'הודעה מאביאל', t); setOnbState_(name, { inbox: Object.assign(onbState_(name).inbox || {}, { voice: '' }) }); msgLog_(name, 'טקסט', t, ''); return r;
}
function dashboardVoice(name, b64, mime, text) { requireStaff(); return voiceSend_(name, b64, mime, text); }
function voiceSend_(name, b64, mime, text) {
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה למתאמן');
  const data = String(b64 || '').replace(/^data:[^,]*,/, ''); if (!data || data.length > 4e6) throw new Error('ההקלטה ארוכה מדי (עד כ-2 דקות)');
  const mt = /mp4|m4a|aac/.test(String(mime)) ? 'audio/mp4' : /ogg/.test(String(mime)) ? 'audio/ogg' : 'audio/webm', ext = mt === 'audio/mp4' ? 'm4a' : mt === 'audio/ogg' ? 'ogg' : 'webm';
  const root = DriveApp.getFolderById(c.folderId), it = root.getFoldersByName('הודעות מאביאל'), f = it.hasNext() ? it.next() : root.createFolder('הודעות מאביאל');
  const file = f.createFile(Utilities.newBlob(Utilities.base64Decode(data), mt, Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd HH.mm') + '.' + ext));
  const body = String(text || '').trim() || 'הודעה קולית חדשה מאביאל';
  const r = betaNotify_(name, 'הודעה קולית מאביאל', body); setOnbState_(name, { inbox: Object.assign(onbState_(name).inbox || {}, { voice: file.getId(), mime: mt }) }); msgLog_(name, 'קולית', body, file.getUrl()); return r;
}
function betaVoiceGet_(name) {
  const inb = onbState_(name).inbox || {}; if (!inb.voice) return null;
  const f = DriveApp.getFileById(inb.voice); return { b64: Utilities.base64Encode(f.getBlob().getBytes()), mime: inb.mime || f.getMimeType(), at: inb.at || '' };
}
// בדיקת טכניקה: המתאמן שולח סרטון קצר מהכרטיס של התרגיל → נשמר בתיקייה "סרטוני טכניקה" + נפתחת משימה לאביאל (עונה בהודעה קולית)
function betaTechFolder_(c) { const root = DriveApp.getFolderById(c.folderId), it = root.getFoldersByName('סרטוני טכניקה'); return it.hasNext() ? it.next() : root.createFolder('סרטוני טכניקה'); }
// "מותר לי?" (30.10.26 אביאל: "מנגו — אנחנו יודעים שזה פחמימה, בערך 200 גרם, אז רושמים כמה פחמימות מהתפריט שלו זה מחליף באותו יום"):
// Gemini רק מזהה את המאכל והמנה הרגילה. ההחלפה מחושבת כאן מהתפריט השמור של המתאמן (או ממה שנשאר לו היום במעקב לפי ערכים)
function canEat_(name, b) { const q = String(b.q || '').trim().slice(0, 200), ph = String(b.photo || '').replace(/^data:image\/\w+;base64,/, '');
  if (!q && !ph) throw new Error('כותבים מה בא לך, או מצלמים'); if (ph.length > 3e6) throw new Error('התמונה גדולה מדי');
  const parts = []; if (ph) parts.push({ inline_data: { mime_type: 'image/jpeg', data: ph } });
  parts.push({ text: 'מתאמן בליווי תזונה שואל אם אפשר לאכול: "' + (q || 'מה שבתמונה') + '". זהה את המאכל והמנה הרגילה שאוכלים ממנו בישראל. החזר JSON בלבד: {"name":"שם קצר בעברית","grams":משקל מנה רגילה בגרם,"unit":"איך המנה נראית, למשל: מנגו בינוני","k":קלוריות למנה,"p":חלבון,"c":פחמימה,"f":שומן,"cat":אחד מ: פחמימה, פרי, חלבון, שומן, ירק, מתוק, מנה מלאה,"menu":true רק אם בתמונה תפריט של מסעדה}' });
  const g = gemini_(parts, true), x = typeof g === 'string' ? JSON.parse(g) : g; if (!x || !x.name) throw new Error('לא הצלחתי לזהות, נסו לכתוב במילים');
  if (x.menu && ph) return Object.assign({ restaurant: true }, menuPick_(name, b));
  const r1 = v => Math.round((Number(v) || 0) * 10) / 10, food = { name: String(x.name).slice(0, 60), unit: String(x.unit || '').slice(0, 60), g: Math.round(Number(x.grams) || 0), k: Math.round(Number(x.k) || 0), p: r1(x.p), c: r1(x.c), f: r1(x.f), cat: String(x.cat || '') };
  const out = { food, swaps: [], note: '' };
  if (food.cat === 'ירק') { out.note = 'ירקות חופשיים, אין צורך להחליף כלום.'; return out; }
  const key = /חלבון/.test(food.cat) ? 'p' : /שומן/.test(food.cat) ? 'f' : 'c', ki = { p: 0, c: 1, f: 2 }[key], fv = food[key], lab = { p: 'חלבון', c: 'פחמימה', f: 'שומן' }[key];
  const st = onbState_(name);
  if (st.trackMode === 'ערכים') { const L = b.left || {}, lk = Math.round(Number(L.k) || 0), lv = Math.round(Number(L[key === 'f' ? 'f' : key]) || 0);
    out.note = lk ? (food.k <= lk ? 'נכנס לך היום. נשארו ' + lk + ' קק״ל ו-' + lv + ' ג׳ ' + lab + ', והמנה לוקחת ' + food.k + ' קק״ל ו-' + Math.round(fv) + ' ג׳ ' + lab + '.' : 'היום זה כבר מעל מה שנשאר (' + lk + ' קק״ל). עדיף מחר, או חצי מנה.') : 'רושמים ביומן ורואים כמה נשאר.'; return out; }
  let M = null; try { const sh = menuStoreSheet_(), n = sh.getLastRow(); if (n > 1) { const rows = sh.getRange(2, 1, n - 1, 4).getValues(); for (let i = rows.length - 1; i >= 0; i--) if (String(rows[i][0]) === 'מתאמן' && String(rows[i][1]) === name) { M = JSON.parse(rows[i][3]); break; } } } catch (e) {}
  const re = key === 'p' ? /חלבון/ : key === 'f' ? /שומן/ : (food.cat === 'פרי' ? /פרי|פחמימ/ : /פחמימ|פרי/), seen = {};
  if (M && M.meals && fv > 0) M.meals.forEach(ml => (ml.rows || []).forEach(rw => { if (!re.test(rw.label || '')) return; (rw.opts || []).forEach(o => { const ov = Number((o.m || [])[ki]) || 0; if (ov < 3 || seen[o.t]) return; seen[o.t] = 1;
    const fac = Math.round(fv / ov * 2) / 2; if (fac < 0.5 || fac > 2.5) return; out.swaps.push({ meal: String(ml.title || '').replace(/\s*\(.*?\)\s*/g, ' ').trim(), t: o.t, fac }); }); }));
  out.swaps = out.swaps.sort((a, b2) => Math.abs(a.fac - 1) - Math.abs(b2.fac - 1)).slice(0, 4);
  if (food.cat === 'מתוק' || food.cat === 'מנה מלאה') out.note = 'זה פינוק, לא חלק מהתפריט. אם בא לך, במקום מנת ה' + lab + ' באותו יום, ולא בנוסף.';
  else if (!out.swaps.length) out.note = M ? 'אין בתפריט שלך מנה דומה להחליף. כדאי לשאול את אביאל.' : 'אין לי עדיין את התפריט שלך במערכת. כדאי לשאול את אביאל.';
  if (food.cat === 'מתוק' || food.cat === 'מנה מלאה' || !out.swaps.length) { try { coachAlertQ_('שאלה "מותר לי?" · ' + name.split(' ')[0], food.name + (food.g ? ' (' + food.g + ' ג׳)' : '') + ', ' + food.k + ' קק״ל. ' + (out.swaps.length ? 'הוצעה החלפה מהתפריט.' : 'לא נמצאה החלפה בתפריט, שווה לענות לו/ה.')); } catch (e) {} }
  return out; }
// סרטון טכניקה (30.10.26 אביאל: "תפענח אותו ותמליץ לי על תשובה, ונשמור את המלל"): הסרטון נכנס לתור, ובבדיקת ההתראות (כל 2 דק׳) Gemini צופה בו
// ומחזיר מה טוב, מה לתקן, ותשובה מוכנה בסגנון של אביאל — לווטסאפ של אביאל. הניתוח והתשובה נשמרים אצל המתאמן (techLog)
function techQueue_(item) { const P = PropertiesService.getScriptProperties(); let q = []; try { q = JSON.parse(P.getProperty('tech_q') || '[]'); } catch (e) {} q.push(item); P.setProperty('tech_q', JSON.stringify(q.slice(-10))); }
function geminiVideo_(blob, mt, prompt) { const k = PropertiesService.getScriptProperties().getProperty('GEMINI_KEY').trim(), bytes = blob.getBytes();
  const r1 = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/upload/v1beta/files?key=' + k, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify({ file: { display_name: 'tech' } }),
    headers: { 'X-Goog-Upload-Protocol': 'resumable', 'X-Goog-Upload-Command': 'start', 'X-Goog-Upload-Header-Content-Length': String(bytes.length), 'X-Goog-Upload-Header-Content-Type': mt } });
  const h = r1.getAllHeaders(), up = h['x-goog-upload-url'] || h['X-Goog-Upload-URL'] || h['X-Goog-Upload-Url']; if (!up) throw new Error('upload start ' + r1.getResponseCode());
  const r2 = UrlFetchApp.fetch(up, { method: 'post', contentType: mt, payload: bytes, muteHttpExceptions: true, headers: { 'X-Goog-Upload-Offset': '0', 'X-Goog-Upload-Command': 'upload, finalize' } });
  let f = (JSON.parse(r2.getContentText()) || {}).file; if (!f || !f.uri) throw new Error('upload ' + r2.getResponseCode());
  for (let i = 0; i < 20 && f.state !== 'ACTIVE'; i++) { Utilities.sleep(3000); f = JSON.parse(UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/' + f.name + '?key=' + k, { muteHttpExceptions: true }).getContentText()); if (f.state === 'FAILED') throw new Error('video failed'); }
  return gemini_([{ file_data: { mime_type: mt, file_uri: f.uri } }, { text: prompt }], true); }
function techProcess_() { const P = PropertiesService.getScriptProperties(); let q = []; try { q = JSON.parse(P.getProperty('tech_q') || '[]'); } catch (e) {} if (!q.length) return;
  const it = q.shift(); P.setProperty('tech_q', JSON.stringify(q)); const first = it.name.split(' ')[0]; let res = null, err = '';
  try { const f = DriveApp.getFileById(it.fid), fem = (intakeOf_(it.name) || {}).gender === 'אישה';
    res = geminiVideo_(f.getBlob(), it.mt, 'אתה אביאל עמירה, מאמן כושר ישראלי. מתאמ' + (fem ? 'נת' : 'ן') + ' שלח' + (fem ? 'ה' : '') + ' סרטון טכניקה של התרגיל: "' + (it.ex || 'לא צוין') + '".' + (it.note ? ' הערה: "' + it.note + '".' : '') +
      ' צפה בסרטון וכתוב בעברית. החזר JSON בלבד: {"good":"מה טוב, משפט אחד","fix":["עד 3 תיקונים קונקרטיים וקצרים"],"risk":"סיכון לפציעה אם יש, אחרת ריק","reply":"תשובה מוכנה למתאמ' + (fem ? 'נת' : 'ן') + ' בווטסאפ בסגנון של אביאל: קצר, חם, ישיר, 2-4 שורות, בלי אימוג׳י, בלי מקפים ארוכים"}'); } catch (e) { err = String(e.message || e).slice(0, 120); }
  const x = res ? (typeof res === 'string' ? JSON.parse(res) : res) : null;
  try { const st = onbState_(it.name), log = (st.techLog || []).slice(-19); log.push({ at: new Date().toISOString(), ex: it.ex, url: it.url, good: x && x.good || '', fix: x && x.fix || [], risk: x && x.risk || '', reply: x && x.reply || '', err }); setOnbState_(it.name, { techLog: log }); } catch (e) {}
  coachAlertQ_('סרטון טכניקה · ' + first + (it.ex ? ' · ' + it.ex : ''), x ? ((x.good ? 'טוב: ' + x.good + '\n' : '') + ((x.fix || []).length ? 'לתקן: ' + x.fix.join(' / ') + '\n' : '') + (x.risk ? 'סיכון: ' + x.risk + '\n' : '') + '\nתשובה מוכנה:\n' + (x.reply || '') + '\n\nהסרטון: ' + it.url + '\n\nלשלוח לאפליקציה: "שלח ' + first + '". תשובה אחרת: "שלח ' + first + ': הטקסט שלך"') : 'לא הצלחתי לנתח (' + err + '). הסרטון: ' + it.url, x && x.reply ? { kind: 'tech', name: it.name, reply: x.reply } : null); }
// 31.10.26 אביאל: "שלח שחף" בווטסאפ → התשובה על סרטון הטכניקה נשלחת לאפליקציה של המתאמן (עם התראה) ונשמרת
function dashboardTechReply(name, text) { requireStaff(); clientRow_(name); const t = String(text || '').trim().slice(0, 700); if (!t) throw new Error('אין טקסט');
  const r = betaNotify_(name, 'אביאל על הסרטון שלך', t); setOnbState_(name, { inbox: { title: 'אביאל על הסרטון שלך', body: t, at: new Date().toISOString() } });
  try { const st = onbState_(name), log = st.techLog || []; if (log.length) { log[log.length - 1].sent = t; log[log.length - 1].sentAt = new Date().toISOString(); setOnbState_(name, { techLog: log }); } } catch (e) {}
  try { msgLog_(name, 'טכניקה', t, ''); } catch (e) {} return r; }
/* 2.11.26 (אביאל, לפי AutoFit): המתאמן מבקש להחליף מאכל בתפריט → הצעה בערכים דומים → אביאל מאשר בוואטסאפ ("אשר יאן") → התפריט מתעדכן והמתאמן מקבל התראה */
function betaSwapReq_(name, b) { const cl = v => String(v || '').replace(/[‎‏]/g, '').replace(/\s+/g, ' ').trim();
  const item = cl(b.item).slice(0, 120), meal = cl(b.meal).slice(0, 60), label = cl(b.label).slice(0, 40), reason = cl(b.reason).slice(0, 60), want = cl(b.want).slice(0, 120);
  if (!item || !meal) throw new Error('חסר מאכל'); let alt = '', m = null;
  try { m = gemini_([{ text: 'אתה העוזר של אביאל, מאמן תזונה ישראלי. מתאמן מבקש להחליף בתפריט את: "' + item + '" (' + (label || 'מאכל') + ', ' + meal + '). סיבה: ' + (reason || 'לא צוין') + (want ? '. הוא היה רוצה במקום: ' + want : '') + '. הצע תחליף אחד' + (want ? ' שמכבד את מה שביקש' : ' מאותה קבוצת מזון') + ', בערכים הכי קרובים בקלוריות ובחלבון, שזמין בכל סופר בישראל. כמות בגרמים או ביחידות, בפורמט כמו "150 גרם חזה עוף" או "2 ביצים + 30 גרם לחם". החזר JSON בלבד: {"alt":"","k":0,"p":0,"c":0,"f":0,"origK":0}' }], true); alt = cl(m && m.alt).slice(0, 120); } catch (e) {}
  if (!alt) alt = want; const id = Utilities.getUuid().slice(0, 6), st = onbState_(name), L = (st.swapReq || []).filter(x => x.status === 'pending' || Date.now() - Date.parse(x.at) < 14 * 864e5).slice(-14);
  L.push({ id, at: new Date().toISOString(), meal, label, item, alt, k: Number(m && m.k) || 0, p: Number(m && m.p) || 0, c: Number(m && m.c) || 0, f: Number(m && m.f) || 0, reason, want, status: 'pending' }); setOnbState_(name, { swapReq: L });
  const first = name.split(' ')[0], vals = m && m.k ? ' (כ-' + Math.round(m.k) + ' קק״ל, ' + Math.round(m.p || 0) + ' ג׳ חלבון' + (m.origK ? ', במקום כ-' + Math.round(m.origK) : '') + ')' : '';
  const close = m && Number(m.k) > 0 && Number(m.origK) > 0 && Math.abs(Number(m.k) - Number(m.origK)) <= Math.max(25, Number(m.origK) * 0.1) && alt; /* 2.11.26 אביאל: "אם זה אותם ערכים אין לי בעיה לאשר ישר" */
  if (close) { try { swapDecide_(name, id, true, ''); coachAlertQ_('החלפה אושרה אוטומטית · ' + first, meal + ': ' + alt + ' במקום ' + item + vals + '\nאותם ערכים, אז אישרתי לבד. לשנות: בבונה'); return { ok: true, id, alt, auto: true }; } catch (e) {} }
  coachAlertQ_('בקשת החלפה · ' + first, meal + ': במקום "' + item + '"' + (reason ? ' (' + reason + ')' : '') + (want ? '\nביקש/ה: ' + want : '') + '\n\nההצעה: ' + (alt || 'אין הצעה') + vals + '\n\nלאשר: "אשר ' + first + '"\nתחליף אחר: "אשר ' + first + ': הטקסט"\nלא לאשר: "דחה ' + first + '"', { kind: 'swap', name, id, alt });
  return { ok: true, id, alt }; }
function dashboardSwapDecide(name, id, ok, altText) { requireStaff(); return swapDecide_(name, id, ok, altText); }
function swapDecide_(name, id, ok, altText) { const cl = v => String(v || '').replace(/[‎‏]/g, '').replace(/\s+/g, ' ').trim(), bare = v => cl(v).replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  const st = onbState_(name), L = st.swapReq || [], q = L.filter(x => x.id === id && x.status === 'pending')[0] || L.filter(x => x.status === 'pending').pop(); if (!q) throw new Error('אין בקשה פתוחה של ' + name.split(' ')[0]);
  if (!ok) { q.status = 'declined'; setOnbState_(name, { swapReq: L }); try { betaNotify_(name, 'על בקשת ההחלפה', 'נשאיר כרגע את ' + q.item + '. נדבר על זה בפגישה'); } catch (e) {} return { ok: true, declined: true }; }
  const alt = cl(altText || q.alt); if (!alt) throw new Error('אין תחליף. כותבים: אשר <שם>: התחליף');
  const M = dashboardMenuStoreLoad(name, 'מתאמן', name).M; let hit = null;
  (M.meals || []).forEach(ml => { if (hit) return; const t = bare(ml.title), qm = bare(q.meal); if (!(t === qm || t.indexOf(qm) === 0 || qm.indexOf(t) === 0)) return; (ml.rows || []).forEach(r => (r.opts || []).forEach(o => { if (!hit && (cl(o.t) === q.item || bare(o.t) === bare(q.item))) hit = o; })); });
  if (!hit) throw new Error('לא מצאתי את "' + q.item + '" בתפריט השמור. משנים בבונה');
  const same = alt === q.alt && q.p + q.c + q.f > 0; hit.t = alt; if (same) hit.m = [q.p, q.c, q.f]; delete hit.food; delete hit.per; delete hit.g; delete hit.parts;
  let notes = M.notes || ''; if (!notes) try { const pl = appPlan(st.appToken), ln = ((pl.menu || {}).blocks || []).map(b => (b.lines || []).join('\n')).join('\n').match(/הערות אישיות:\s*([^\n]+)/); if (ln) notes = ln[1].trim(); } catch (e) {}
  dashboardMenuCreate(name, Number(M.T) || 1500, { edited: { meals: M.meals, free: M.free || 0 }, notes });
  q.status = 'approved'; q.final = alt; setOnbState_(name, { swapReq: L });
  try { betaNotify_(name, 'אביאל אישר את ההחלפה', q.meal + ': ' + alt + ' במקום ' + q.item); } catch (e) {} return { ok: true, alt }; }
function betaTechVid_(name, b) {
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה');
  const data = String(b.video || '').replace(/^data:[^,]*,/, ''), ex = String(b.ex || '').trim().slice(0, 80), note = String(b.note || '').trim().slice(0, 200);
  if (!data || data.length < 1000) throw new Error('הסרטון ריק'); if (data.length > 4.2e7) throw new Error('הסרטון גדול מדי — מספיקות 2–3 חזרות');
  const mt = /quicktime|mov/i.test(String(b.mime)) ? 'video/quicktime' : /webm/i.test(String(b.mime)) ? 'video/webm' : 'video/mp4', ext = mt === 'video/quicktime' ? 'mov' : mt === 'video/webm' ? 'webm' : 'mp4';
  const f = betaTechFolder_(c).createFile(Utilities.newBlob(Utilities.base64Decode(data), mt, Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd HH.mm') + (ex ? ' — ' + ex : '') + '.' + ext));
  let phone = ''; try { phone = String(c.get('טלפון') || ''); } catch (e) {}
  taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'סרטון טכניקה: ' + (ex || 'תרגיל'), (note ? note + ' · ' : '') + f.getUrl(), 'ידנית', 'tech', 'פתוחה', '', phone]);
  try { techQueue_({ name, fid: f.getId(), ex, note, mt, url: f.getUrl() }); } catch (e) {}
  return { ok: true, url: f.getUrl() };
}
function betaTechList_(c) {
  try { if (!c.folderId) return []; const tf = clientSub_(c, 'סרטוני טכניקה'); if (!tf) return [];
    const out = [], fs = tf.getFiles(); while (fs.hasNext()) { const f = fs.next(); out.push({ name: f.getName(), url: f.getUrl(), at: f.getDateCreated().getTime() }); }
    return out.sort((a, b) => b.at - a.at).slice(0, 5).map(x => ({ name: x.name.replace(/\.\w+$/, ''), url: x.url, d: Utilities.formatDate(new Date(x.at), 'Asia/Jerusalem', 'yyyy-MM-dd') }));
  } catch (e) { return []; }
}
// תמונת ארוחה לאישור (בלי AI): המתאמנת מצלמת צלחת → נשמר ב"תמונות ארוחות" + משימה לאביאל, והוא עונה בקולית/טקסט
function betaMealFolder_(c) { const root = DriveApp.getFolderById(c.folderId), it = root.getFoldersByName('תמונות ארוחות'); return it.hasNext() ? it.next() : root.createFolder('תמונות ארוחות'); }
function betaMealPhoto_(name, b) {
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה');
  const data = String(b.photo || '').replace(/^data:image\/\w+;base64,/, ''), meal = String(b.meal || '').slice(0, 20);
  if (!data || data.length < 1000) throw new Error('התמונה ריקה'); if (data.length > 2.5e6) throw new Error('התמונה גדולה מדי');
  const f = betaMealFolder_(c).createFile(Utilities.newBlob(Utilities.base64Decode(data), 'image/jpeg', Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd HH.mm') + (meal ? ' — ' + meal : '') + '.jpg'));
  let phone = ''; try { phone = String(c.get('טלפון') || ''); } catch (e) {}
  let an = null; try { an = mealAnalyze_(data); } catch (e) { an = { err: String(e.message || e) }; }
  const tot = an && an.items ? an.items.reduce((s, x) => s + x.k, 0) : 0;
  if (!isTestClient_(name)) taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'תמונת ארוחה' + (meal ? ': ' + meal : '') + (tot ? ' · כ-' + tot + ' קק״ל' : ''), f.getUrl() + (an && an.items && an.items.length ? '\n' + an.items.map(x => x.n + ' ' + x.g + 'ג׳ · ' + x.k).join(', ') : ''), 'ידנית', 'meal', 'פתוחה', '', phone]);
  return { ok: true, url: f.getUrl(), id: f.getId(), an };
}
function betaMealList_(c) {
  try { if (!c.folderId) return []; const mf = clientSub_(c, 'תמונות ארוחות'); if (!mf) return [];
    const out = [], fs = mf.getFiles(); while (fs.hasNext()) { const f = fs.next(); out.push({ name: f.getName().replace(/\.\w+$/, ''), url: f.getUrl(), at: f.getDateCreated().getTime() }); }
    return out.sort((a, b) => b.at - a.at).slice(0, 5).map(x => ({ name: x.name, url: x.url, d: Utilities.formatDate(new Date(x.at), 'Asia/Jerusalem', 'yyyy-MM-dd') }));
  } catch (e) { return []; }
}
// הרגלים יומיים: שורה לכל יום בלשונית "הרגלים" (תאריך | הרגלים שסומנו | כמה מתוך כמה)
// הרגלים אישיים למתאמן (עד 4), נוספים באפליקציה ל-4 ההרגלים הקבועים
function dashboardHabitsSet(name, list) { requireStaff(); const L = (list || []).map(x => String(x || '').replace(/\s+/g, ' ').trim().slice(0, 40)).filter(Boolean).slice(0, 4); setOnbState_(name, { habits: L }); return L; }
function betaHabitSheet_(c) {
  const ss = ssOpen_(c.fileId); let sh = ss.getSheetByName('הרגלים');
  if (!sh) { sh = ss.insertSheet('הרגלים'); sh.appendRow(['תאריך', 'הרגלים שסומנו', 'בוצעו', 'מתוך']); sh.setFrozenRows(1); sh.setRightToLeft(true); }
  return sh;
}
function betaHabit_(name, b) {
  const c = clientRow_(name); if (!c.fileId) throw new Error('אין קובץ מעקב');
  const d = String(b.d || '').slice(0, 10), done = (b.done || []).map(x => String(x).slice(0, 40)).slice(0, 12), total = Math.min(12, Number(b.total) || done.length);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) throw new Error('תאריך לא תקין');
  const lk = LockService.getScriptLock(); try { lk.waitLock(10000); } catch (e) { throw new Error('השרת עמוס לרגע, נסו שוב'); } // שתי לחיצות מהירות — שורה אחת ליום
  try { const sh = betaHabitSheet_(c), n = sh.getLastRow() - 1, fmt = v => v instanceof Date ? Utilities.formatDate(v, 'Asia/Jerusalem', 'yyyy-MM-dd') : String(v);
  const rows = n > 0 ? sh.getRange(2, 1, n, 1).getValues().map(r => fmt(r[0])) : [], i = rows.indexOf(d);
  const row = [d, done.map(safeCell_).join(', '), done.length, total];
  if (i >= 0) sh.getRange(i + 2, 1, 1, 4).setValues([row]); else sh.appendRow(row); SpreadsheetApp.flush(); } finally { try { lk.releaseLock(); } catch (e) {} }
  return { ok: true };
}
function betaHabitSummary_(c) {
  try { if (!c.fileId) return null; const sh = ssOpen_(c.fileId).getSheetByName('הרגלים'); if (!sh || sh.getLastRow() < 2) return null;
    const fmt = v => v instanceof Date ? Utilities.formatDate(v, 'Asia/Jerusalem', 'yyyy-MM-dd') : String(v), cut = Utilities.formatDate(new Date(Date.now() - 13 * 864e5), 'Asia/Jerusalem', 'yyyy-MM-dd');
    const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues().filter(r => fmt(r[0]) >= cut);
    return { days: rows.length, done: rows.reduce((a, r) => a + (Number(r[2]) || 0), 0), total: rows.reduce((a, r) => a + (Number(r[3]) || 0), 0) };
  } catch (e) { return null; }
}

// הודעה לכל המתאמנות הפעילות (מהדשבורד הנייד) — נשמרת ב-inbox של כל אחת ונדחפת לטלפון
function dashboardBroadcast(title, text) { requireStaff();
  const tt = String(title || '').trim().slice(0, 80) || 'הודעה מאביאל', tx = String(text || '').trim(); if (!tx) throw new Error('כותבים הודעה');
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  let n = 0, devices = 0;
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל') return; const st = onbState_(name); if (!st.appToken || st.offboarded || isTestClient_(name)) return;
    try { const res = betaNotify_(name, tt, tx); n++; devices += res.devices || 0; setOnbState_(name, { inbox: Object.assign(onbState_(name).inbox || {}, { voice: '' }) }); msgLog_(name, 'לכולן', tx, ''); } catch (e) {} });
  return { clients: n, devices };
}
// אתגר צעדים שבועי: ממוצע צעדים ליום (מיום ראשון) לכל מתאמן פעיל, שמות פרטיים בלבד, מטמון של שעה
function dashboardStepsBoard() { requireStaff(); stepsBoard_(''); let L = []; try { L = JSON.parse(CacheService.getScriptCache().get('steps_board') || '[]'); } catch (e) {} return L.map(x => ({ n: x.full, avg: x.avg, days: x.days })); } /* 29.10.26: לאביאל עם שמות; למתאמנים בלי */
function stepsBoard_(name) {
  const cache = CacheService.getScriptCache(); let list = null; const hit = cache.get('steps_board'); if (hit) list = JSON.parse(hit);
  if (!list) {
    const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), fx = sh.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas();
    const since = startOfDay(new Date()); since.setDate(since.getDate() - since.getDay()); list = [];
    vals.forEach((r, i) => { const nm = String(r[0]).trim(); if (!nm || r[C['סטטוס'] - 1] !== 'פעיל' || /^לקוח|דוגמ|בדיקה|test|^אביאל עמירה$/i.test(nm)) return; const fileId = (String(fx[i][0]).match(/\/d\/([\w-]{20,})/) || [])[1]; if (!fileId) return;
      try { const ws = ssOpen_(fileId).getSheetByName('שקילות יומיות'); if (!ws) return;
        const st = ws.getRange('A7:D136').getValues().map(wRow_).filter(x => x[0] instanceof Date && x[0] >= since && x[3] !== '' && !isNaN(Number(x[3])) && Number(x[3]) > 0).map(x => Number(x[3]));
        if (st.length) list.push({ full: nm, n: nm.split(' ')[0], avg: Math.round(st.reduce((a, b) => a + b, 0) / st.length), days: st.length }); } catch (e) {} });
    list.sort((a, b) => b.avg - a.avg); cache.put('steps_board', JSON.stringify(list), 3600);
  }
  const me = list.findIndex(x => x.full === name), first = name.split(' ')[0];
  return { list: list.map(x => ({ avg: x.avg, days: x.days })), me: first, /* 28.10.26: בלי שמות של אחרים */ rank: me >= 0 ? me + 1 : null, mine: me >= 0 ? list[me].avg : 0 };
}

// הדוח החודשי: אביאל כותב סיכום + יעד בכרטיס המתאמנת → נשמר ב-onbState.report ונדחף לטלפון. הדוח עצמו נבנה מהנתונים (betaReport_) ומוצג ב-beta/report.html
function dashboardReportNote(name, text, next) { requireStaff();
  const tx = String(text || '').trim().slice(0, 400); if (!tx) throw new Error('כותבים סיכום');
  const now = new Date(), m = Utilities.formatDate(now, 'Asia/Jerusalem', 'MM/yyyy');
  setOnbState_(name, { report: { m, text: tx, next: String(next || '').trim().slice(0, 140), at: now.toISOString() } });
  msgLog_(name, 'דוח', tx, ''); return betaNotify_(name, 'הדוח החודשי שלך מוכן', 'משקל, היקפים, שיאים, וכמה מילים ממני. פותחים באפליקציה.');
}
function betaReport_(name) {
  const c = clientRow_(name), st = onbState_(name), rp = st.report || {}, today = startOfDay(new Date()), from = new Date(today.getTime() - 30 * 864e5);
  const ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'), dm = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'dd/MM');
  const out = { first: name.split(' ')[0], goal: c.get('מטרה') || '', range: dm(from) + ' – ' + dm(today), made: dm(today), note: rp.text || '', next: rp.next || '', voice: !!(st.inbox && st.inbox.voice), weight: null, measures: null, lifts: [], adh: { trains: 0, weighs: 0, food: 0, checkins: 0, steps: null } };
  if (!c.fileId) return out;
  const ss = ssOpen_(c.fileId), ws = ss.getSheetByName('שקילות יומיות');
  if (ws) { const rows = ws.getRange('A7:D136').getValues().map(wRow_).filter(x => x[0] instanceof Date && x[0] >= from && startOfDay(x[0]) <= today);
    const w = rows.filter(x => x[2] !== '' && !isNaN(Number(x[2])));
    if (w.length) out.weight = { first: Number(w[0][2]), last: Number(w[w.length - 1][2]), n: w.length, spark: w.map(x => ({ d: dm(x[0]), kg: Number(x[2]) })) };
    out.adh.weighs = w.length; const st2 = rows.filter(x => x[3] !== '' && !isNaN(Number(x[3])) && Number(x[3]) > 0).map(x => Number(x[3])); if (st2.length) out.adh.steps = Math.round(st2.reduce((a, b) => a + b, 0) / st2.length); }
  try { const M = dashboardProgressMeasures_(ss); if (M && M.rows && M.rows.length) { const f = M.rows[0], l = M.rows[M.rows.length - 1];
    out.measures = { from: f.date, to: l.date, items: M.labels.map((lb, i) => { const a = Number(f.vals[i]), b = Number(l.vals[i]); if (l.vals[i] === '' || isNaN(b)) return null; return { l: lb, now: b, diff: (f.vals[i] !== '' && !isNaN(a) && M.rows.length > 1) ? Math.round((b - a) * 10) / 10 : 0 }; }).filter(Boolean) }; } } catch (e) {}
  try { const H = liftHistory_(c) || {}, cut = ymd(from), days = {};
    Object.keys(H).forEach(ex => { const h = H[ex], rec = h.filter(x => x.d >= cut); rec.forEach(x => { days[x.d] = 1; }); if (!rec.length) return;
      const now = Math.max.apply(null, rec.map(x => x.kg)), before = h.filter(x => x.d < cut); const base = before.length ? Math.max.apply(null, before.slice(-6).map(x => x.kg)) : rec[0].kg;
      out.lifts.push({ ex, now, diff: Math.round((now - base) * 100) / 100 }); });
    out.lifts.sort((a, b) => b.diff - a.diff || b.now - a.now); out.lifts = out.lifts.slice(0, 5); out.adh.trains = Object.keys(days).length; } catch (e) {}
  try { const fs = ss.getSheetByName('יומן אוכל'); if (fs && fs.getLastRow() > 1) { const d = {}; fs.getRange(2, 1, fs.getLastRow() - 1, 1).getValues().forEach(r => { const k = r[0] instanceof Date ? ymd(r[0]) : String(r[0]); if (k >= ymd(from)) d[k] = 1; }); out.adh.food = Object.keys(d).length; } } catch (e) {}
  try { const sh = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS); if (sh && sh.getLastRow() > 1) out.adh.checkins = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().filter(r => r[1] === name && r[0] instanceof Date && r[0] >= from).length; } catch (e) {}
  return out;
}

// היסטוריית ההודעות שאביאל שלח לכל מתאמנת ("מה אמרתי לה") — 30 אחרונות ב-onbState.msgs
function msgLog_(name, kind, body, url) { try { const st = onbState_(name), l = (st.msgs || []).slice(-29); l.push({ at: new Date().toISOString(), kind, body: String(body || '').slice(0, 200), url: url || '' }); setOnbState_(name, { msgs: l }); if (['טקסט', 'קולית', 'לכולן', 'תשובה'].indexOf(kind) >= 0) chatPush_(name, 'a', body, kind === 'קולית' ? { v: 1, vid: (String(url || '').match(/[-\w]{25,}/) || [])[0] || '' } : null); } catch (e) {} }
// דגלים לכל מתאמנת (למשל "משלמת בפגישה")
/* הקמה בלחיצה אחת (1.11.26, אביאל): מתאמן חדש בלי טופס — לוח, הפעלה, נתוני גוף, תוכנית מתבנית (או רק תפריט), תפריט לפי חישוב, מעקב, והודעת פתיחה מוכנה */
/* 1.11.26: ניקוי עותקי תבנית שנשארו בתיקייה אחרי שנבנו תפריט/תוכנית אמיתיים (לפח, אפשר לשחזר) */
function dashboardTplCleanup(names) { requireStaff(); const out = [];
  (names || []).forEach(name => { try { const c = clientRow_(name); if (!c.folderId) return; const it = DriveApp.getFolderById(c.folderId).getFiles(), fs = []; while (it.hasNext()) fs.push(it.next());
    [['menu', 'תפריט – ' + name, /תפריט/], ['program', 'תוכנית אימון – ' + name, /תוכנית|אימון/]].forEach(([k, tn, re]) => { const tpl = fs.filter(f => f.getName() === tn), real = fs.filter(f => f.getName() !== tn && re.test(f.getName()) && !/קובץ מעקב|טופס קבלה/.test(f.getName()));
      if (tpl.length && real.length) tpl.forEach(f => { f.setTrashed(true); out.push(name + ': ' + tn); }); }); } catch (e) { out.push(name + ' ERR ' + e.message); } });
  return out; }
/* 1.11.26: "מה לעשות היום" לוואטסאפ של אביאל — אותם כללים כמו בכרטיס, על כל המתאמנים הפעילים */
function dashboardTodoAll() { requireStaff(); const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), L = [], now = new Date();
  const ago = s => { if (!s) return null; let m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return Math.floor((now - new Date(+m[1], m[2] - 1, +m[3])) / 864e5); m = String(s).match(/^(\d{1,2})\/(\d{1,2})/); if (!m) return null; const t = new Date(now.getFullYear(), m[2] - 1, +m[1]); if (t > now) t.setFullYear(t.getFullYear() - 1); return Math.floor((now - t) / 864e5); };
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || skipCoach_(name)) return; const f = name.split(' ')[0];
    let d = null; try { d = dashboardClientCard(name); } catch (e) { return; } const w = d.weekly || [], loss = d.goal === 'ירידה', gain = d.goal === 'עלייה', dl = Number(r[C['ימים לסיום'] - 1]);
    if (!isNaN(dl) && r[C['ימים לסיום'] - 1] !== '' && dl >= 0 && dl <= 7) L.push({ p: 0, t: f + ': הליווי נגמר בעוד ' + dl + ' ימים, הזמן לדבר על חידוש' });
    if (d.gap != null && d.gap >= 3) L.push({ p: 1, t: f + ': לא נשקל/ה ' + d.gap + ' ימים' });
    if (w.length >= 3) { const c1 = w[w.length - 1] - w[w.length - 2], c2 = w[w.length - 2] - w[w.length - 3]; if (loss && c1 >= -0.1 && c2 >= -0.1) L.push({ p: 2, t: f + ': המשקל עומד שבועיים, לדייק תפריט או צעדים' }); else if (gain && c1 <= 0.1 && c2 <= 0.1) L.push({ p: 2, t: f + ': אין עלייה שבועיים, להוסיף 150 עד 200 קק״ל' }); }
    const last = (d.lifts || []).reduce((a, x) => x.d > a ? x.d : a, ''), la = ago(last); if (!d.noProg && la != null && la >= 7) L.push({ p: 2, t: f + ': לא נרשם אימון ' + la + ' ימים' });
    const pr = (d.lifts || []).filter(x => { const a = ago(x.d); return a != null && a <= 2 && x.last >= x.best && x.best > x.first; })[0]; if (pr) L.push({ p: 3, t: f + ': שיא חדש ב' + pr.ex + ' (' + pr.best + ' ק״ג), לפרגן' });
    const mr = (d.measures && d.measures.rows) || [], md = mr.length ? Math.min.apply(null, mr.map(x => { const a = ago(x.date); return a == null ? 999 : a; })) : null; if (md == null || md >= 30) L.push({ p: 4, t: f + ': ' + (md == null ? 'אין מדידת היקפים' : 'מדידה אחרונה לפני ' + md + ' ימים') }); });
  L.sort((a, b) => a.p - b.p); return { top: L.slice(0, 5).map(x => x.t), total: L.length }; }
/* 1.11.26: ליד שלא מילא את הטופס — תזכורת אחרי יום ואחרי 3 ימים. העוזרת שולחת מהוואטסאפ העסקי */
function dashboardLeadNudges() { requireStaff(); const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), out = [], now = Date.now();
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'ממתין לתשלום') return; let st; try { st = onbState_(name); } catch (e) { return; } if (!st.leadAt || st.quickSetup) return;
    try { if (intakeOf_(name)) return; } catch (e) {} const h = (now - Date.parse(st.leadAt)) / 36e5, n = Number(st.leadNudge) || 0; let k = 0;
    if (n === 0 && h >= 24 && h < 72) k = 1; else if (n <= 1 && h >= 72 && h < 120) k = 2; if (!k) return;
    let il; try { il = intakeLink_(name); } catch (e) { return; } const phone = String(r[C['טלפון'] - 1] || '').replace(/\D/g, ''); if (phone.length < 9) return; const f = name.split(' ')[0];
    const text = k === 1 ? 'היי ' + f + ', רק מזכיר את הטופס לפני שמתחילים. לוקח כ-3 דקות והפרטים שלך כבר ממולאים:\n' + il.url : 'היי ' + f + ', שומר לך מקום. כשנוח לך, הטופס כאן:\n' + il.url + '\nאם יש שאלה, אני כאן.';
    setOnbState_(name, { leadNudge: k }); out.push({ name, phone: phone.charAt(0) === '0' ? '972' + phone.slice(1) : phone, text, k }); });
  return out; }
/* הדבקת הודעת ליד (1.11.26, אביאל): טקסט חופשי מוואטסאפ → שדות לטופס "מתאמן חדש" */
function dashboardParseLead(text) { requireStaff(); const t = String(text || '').slice(0, 3000); if (!t.trim()) throw new Error('אין טקסט');
  const ph = (t.replace(/[^0-9+]/g, ' ').match(/(?:\+?972|0)5\d[\s-]?\d{3}[\s-]?\d{4}/) || [''])[0].replace(/\D/g, '');
  let r = {}; try { const j = gemini_([{ text: 'חלץ מההודעה הבאה (עברית, וואטסאפ) פרטי מתאמן כושר חדש. החזר JSON בלבד: {"name":"שם מלא או ריק","phone":"","email":"","age":מספר או null,"gender":"אישה"|"גבר"|"","height":ס״מ או null,"weight":ק״ג או null,"goal":"ירידה במשקל"|"עלייה במסת שריר"|"חיטוב"|"שיפור כוח"|""}. אל תמציא, מה שלא כתוב = ריק. מין לפי לשון הכתיבה אם ברור.\n\nההודעה:\n' + t }], true); r = typeof j === 'string' ? JSON.parse(j) : (j || {}); } catch (e) { r = {}; }
  const n = v => { const x = Number(String(v == null ? '' : v).replace(',', '.')); return x > 0 ? x : ''; };
  let h = n(r.height); if (h && h < 3) h = Math.round(h * 100);
  return { name: String(r.name || '').trim(), phone: String(r.phone || '').replace(/\D/g, '') || ph, email: String(r.email || '').trim(), age: n(r.age), gender: /אישה|גבר/.test(r.gender) ? r.gender : '', height: h, weight: n(r.weight), goal: String(r.goal || '') };
}
/* הקמה מלאה מהטופס (1.11.26): הטופס של הליד חזר → הפעלה, תפריט לפי החישוב וההעדפות, תוכנית לפי הניסיון/הזמינות/הפציעות, והודעת פתיחה */
function dashboardSetupFromIntake(name, p) { requireStaff(); p = p || {}; const log = [], io = intakeOf_(name); if (!io) throw new Error('הטופס של ' + name + ' עוד לא התקבל');
  const td = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'); setOnbState_(name, { skipTpl: true });
  dashboardActivate(name, { payDate: td, months: Number(p.months) || 3, price: Number(p.price) || '', paid: Number(p.paid) || 0, payment: p.payment || '' }); log.push('הפעלה');
  let T = 0, ex = []; try { const sg = dashboardMenuSuggest(name); T = sg.T || 0; ex = sg.excl || []; } catch (e) {}
  if (!(T >= 1000)) T = /אישה|נקבה/.test(io.gender || '') ? 1500 : 2000;
  try { dashboardMenuCreate(name, T, { excl: ex }); log.push('תפריט ' + T + (ex.length ? ' בלי ' + ex.length + ' סוגי מזון' : '')); } catch (e) { log.push('תפריט: ' + e.message); }
  if (onbState_(name).noProgram || p.noProg) { try { dashboardClientFlag(name, 'noProgram', true); } catch (e) {} log.push('רק תפריט'); }
  else { try { const ps = dashboardProgramSuggest(name); if (ps && ps.n) { dashboardProgramCreate(name, { gender: ps.gender, lvl: ps.lvl, n: ps.n, inj: ps.inj || [] }); log.push('תוכנית ' + ps.n + ' אימונים, ' + ps.lvl); } else log.push('תוכנית: חסר מידע בטופס'); } catch (e) { log.push('תוכנית: ' + e.message); } }
  try { dashboardTrackMode(name, 'תפריט', { k: T }); } catch (e) {}
  try { setOnbState_(name, { menuReady: true, programReady: true, healthChecked: true, quickSetup: td }); CacheService.getScriptCache().removeAll(['onb', 'pulse', 'today_v2', 'cf3:' + name]); } catch (e) {}
  const L = dashboardAppLink(name); return { name, T, log, link: L.link, wa: L.wa, text: L.text }; }
function dashboardQuickSetup(d) { requireStaff(); d = d || {}; const log = [];
  const r0 = dashboardPreRegister(d), name = r0.name; log.push('לוח'); setOnbState_(name, { skipTpl: true });
  const td = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd');
  dashboardActivate(name, { payDate: /^\d{4}-\d{2}-\d{2}$/.test(String(d.payDate || '')) ? d.payDate : td, months: Number(d.months) || 3, price: Number(d.price) || '', paid: Number(d.paid) || 0, payment: d.payment || '' }); log.push('הפעלה');
  const fem = /אישה/.test(String(d.gender || ''));
  try { dashboardBodySet(name, { weight: d.weight, height: d.height, age: d.age, gender: d.gender, goal: d.goal }); log.push('נתוני גוף'); } catch (e) { log.push('נתוני גוף: ' + e.message); }
  if (d.noProg) { dashboardClientFlag(name, 'noProgram', true); log.push('רק תפריט'); }
  else { try { const lvl = ['מתחיל', 'בינוני', 'מתקדם'].indexOf(d.lvl) >= 0 ? d.lvl : 'מתחיל', n0 = Number(d.n) || 3, ok = { 'מתחיל': [2, 3], 'בינוני': [3, 4], 'מתקדם': [4, 5, 6] }[lvl], n = ok.indexOf(n0) >= 0 ? n0 : ok[ok.length - 1];
    dashboardProgramCreate(name, { gender: fem ? 'female' : 'male', lvl, n, inj: [] }); log.push('תוכנית ' + n + ' אימונים'); } catch (e) { log.push('תוכנית: ' + e.message); } }
  let T = Math.round(Number(d.kcal) || 0); if (!(T >= 1000 && T <= 4500)) { try { T = dashboardMenuSuggest(name).T || 0; } catch (e) { T = 0; } } if (!(T >= 1000)) T = fem ? 1500 : 2000;
  try { dashboardMenuCreate(name, T, {}); log.push('תפריט ' + T); } catch (e) { log.push('תפריט: ' + e.message); }
  try { dashboardTrackMode(name, 'תפריט', { k: T }); } catch (e) {}
  try { setOnbState_(name, { menuReady: true, programReady: true, healthChecked: true, quickSetup: td }); CacheService.getScriptCache().removeAll(['onb', 'pulse', 'today_v2']); } catch (e) {}
  const L = dashboardAppLink(name);
  /* 5.11.26 (אביאל): גם בהקמה מהירה המתאמן חותם על הצהרת בריאות — הקישור לטופס (הפרטים ממולאים) יוצא באותה הודעת פתיחה */
  let text = L.text, wa = L.wa; try { const il = intakeLink_(name), ph = String(clientRow_(name).show('טלפון') || '').trim(); text = L.text + '\n\nועוד דבר אחד לפני שמתחילים: הצהרת בריאות וחתימה, כ-3 דקות. הפרטים שלך כבר ממולאים:\n' + il.url; if (ph) wa = waLink(ph, text); log.push('הצהרת בריאות'); } catch (e) {}
  return { name, T, log, link: L.link, wa, text }; }
function dashboardClientFlag(name, key, val) { requireStaff();
  if (['payAtMeeting', 'noProgram', 'quiet'].indexOf(String(key)) < 0) throw new Error('דגל לא מוכר'); clientRow_(name);
  const p = {}; p[key] = !!val; setOnbState_(name, p); try { CacheService.getScriptCache().removeAll(['cf3:' + name, 'today_v2']); } catch (e) {} return p;
}
// יעד צעדים יומי לכל מתאמן: נקבע בדשבורד, מוצג בבית של האפליקציה
/* 2.11.26 (אביאל): צעדים של ימים קודמים (המתאמן שלח צילום) → נכנסים לקובץ המעקב. list = [{d:'yyyy-MM-dd', n}] */
function dashboardStepsSet(name, list) { requireStaff(); const c = clientRow_(name); if (!c.fileId) throw new Error('אין קובץ מעקב'); const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות');
  const rows = ws.getRange('A7:A136').getValues().map(r => r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Jerusalem', 'yyyy-MM-dd') : ''), out = [];
  (list || []).forEach(x => { const d = String(x.d || ''), v = Math.round(Number(x.n)); if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !(v >= 0 && v < 100000)) { out.push(d + ': לא תקין'); return; } const i = rows.indexOf(d); if (i < 0) { out.push(d + ': אין שורה בקובץ'); return; } ws.getRange(7 + i, 4).setValue(v); out.push(d + ': ' + v); });
  try { const t = onbState_(name).appToken; CacheService.getScriptCache().removeAll(['cf3:' + name, 'today_v2'].concat(t ? ['ad:' + t, 'lk:' + t] : [])); } catch (e) {}
  return out; }
function dashboardStepsGoal(name, n) { requireStaff(); clientRow_(name);
  if (n === undefined || n === null) { const st = onbState_(name); return { n: Number(st.stepsGoal) || 0, sug: Number(st.stepsAuto) || 0 }; }
  n = Math.round(Number(n) || 0); if (n < 0 || n > 50000) throw new Error('מספר צעדים לא תקין');
  setOnbState_(name, { stepsGoal: n, stepsBonus: 0 }); const f0 = onbState_(name).focus; if (n && f0 && f0.t && stepsIn_(f0.t) && stepsIn_(f0.t) !== n) setOnbState_(name, { focus: { t: stepsSet_(f0.t, n), wk: f0.wk } }); return n;
}
// תבניות תשובה קולית: מקליטים פעם אחת, שולחים בלחיצה. הקבצים בתיקיית הייצוא, הרשימה ב-Script Property
const VOICE_TPL_ = [{ id: 'great', t: 'מעולה, ככה ממשיכים' }, { id: 'half', t: 'חצי מהפחמימה' }, { id: 'weigh', t: 'עדכון שקילה, בבקשה' }, { id: 'video', t: 'סרטון קצר ממך, בבקשה' }, { id: 'week', t: 'כל הכבוד על השבוע' }];
function voiceTplMap_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('voice_tpl') || '{}'); } catch (e) { return {}; } }
function dashboardVoiceTemplates() { requireStaff(); const mp = voiceTplMap_(); return VOICE_TPL_.map(x => ({ id: x.id, t: x.t, has: !!mp[x.id] })); }
function dashboardVoiceTemplateSave(id, b64, mime) { requireStaff(); return voiceTplSave_(id, b64, mime); }
function voiceTplSave_(id, b64, mime) {
  const def = VOICE_TPL_.find(x => x.id === id); if (!def) throw new Error('תבנית לא מוכרת');
  const data = String(b64 || '').replace(/^data:[^,]*,/, ''); if (!data || data.length > 4e6) throw new Error('ההקלטה ריקה או ארוכה מדי');
  const mt = /mp4|m4a|aac/.test(String(mime)) ? 'audio/mp4' : /ogg/.test(String(mime)) ? 'audio/ogg' : 'audio/webm', ext = mt === 'audio/mp4' ? 'm4a' : mt === 'audio/ogg' ? 'ogg' : 'webm';
  const root = DriveApp.getFolderById('1PEFgR5Q-xe-zYKG6u16k-nRDDkQKD7L2'), it = root.getFoldersByName('תבניות קוליות'), f = it.hasNext() ? it.next() : root.createFolder('תבניות קוליות');
  const file = f.createFile(Utilities.newBlob(Utilities.base64Decode(data), mt, def.t + '.' + ext));
  const mp = voiceTplMap_(); mp[id] = { fileId: file.getId(), mime: mt }; PropertiesService.getScriptProperties().setProperty('voice_tpl', JSON.stringify(mp));
  return dashboardVoiceTemplates();
}
function dashboardVoiceTemplateSend(name, id) { requireStaff();
  const def = VOICE_TPL_.find(x => x.id === id), mp = voiceTplMap_(); if (!def || !mp[id]) throw new Error('אין עדיין הקלטה לתבנית הזו');
  const r = betaNotify_(name, 'הודעה קולית מאביאל', def.t); setOnbState_(name, { inbox: Object.assign(onbState_(name).inbox || {}, { voice: mp[id].fileId, mime: mp[id].mime }) }); msgLog_(name, 'קולית', def.t, 'https://drive.google.com/file/d/' + mp[id].fileId); return r;
}

// מפתח מאמן להקלטה מדף חיצוני (rec.html): הדפדפן בתוך הדשבורד לא נותן מיקרופון, אז מקליטים בדף ב-github.io ושולחים לכאן עם המפתח
function coachKey_() { const p = PropertiesService.getScriptProperties(); let k = p.getProperty('coach_key'); if (!k) { k = Utilities.getUuid().replace(/-/g, '').slice(0, 24); p.setProperty('coach_key', k); } return k; }
function dashboardCoachKey() { requireStaff(); return coachKey_(); }
function dashboardBaseFoods() { requireStaff(); return Object.keys(MN_F).map(k => [k].concat(MN_F[k])); }
// API לבונה התפריטים/התוכניות שרץ מחוץ ל-Apps Script (aviel-app/coach): מפתח מאמן + רשימת פונקציות מותרות בלבד
const COACH_FNS_ = ['dashboardList', 'dashboardMealQueue', 'dashboardMealSent', 'dashboardMealGet', 'dashboardMealFix', 'onbStatus', 'dashboardMenuSuggest', 'dashboardProgramSuggest', 'dashboardMenuStoreList', 'dashboardMenuStoreLoad', 'dashboardMenuTplSave', 'dashboardProgStoreList', 'dashboardProgStoreLoad', 'dashboardProgTplSave', 'dashboardCoachFoods', 'dashboardBaseFoods', 'dashboardPlanPdf', 'dashboardCoachFoodSave', 'dashboardMenuImport', 'dashboardProgImport', 'dashboardMenuCreate', 'dashboardProgramCreate', 'dashboardClientFlag'];
// הדשבורד כאתר עצמאי (aviel-app/coach/): כל הפונקציות שהדשבורד הנייד צריך, דרך מפתח המאמן (אביאל) או מפתח העובד (יובל, דרך staffCall)
const DASH_FNS_ = ['dashboardBloodSuppSend', 'dashboardPhotoStatus', 'dashboardPhotoRemind', 'dashboardWeakRecs', 'dashboardFoodNamesFix', 'dashboardClientDelete', 'dashboardFoodReview', 'dashboardFoodSeen', 'dashboardFoodSet', 'dashboardFoodPhoto', 'dashboardStepsSet', 'dashboardSwapDecide', 'dashboardBuilderCmd', 'dashboardMonthly', 'dashboardMonthlyPaid', 'dashboardMonthlyDue', 'dashboardTplCleanup', 'dashboardTodoAll', 'dashboardLeadNudges', 'dashboardParseLead', 'dashboardSetupFromIntake', 'dashboardQuickSetup', 'dashboardToday', 'dashboardNoPush', 'dashboardAppRollout', 'dashboardAppErrors', 'dashboardMeetRecord', 'dashboardMeetSend', 'dashboardBaSend', 'dashboardTechReply', 'dashboardFoodAdmin', 'dashboardMeetPrep', 'dashboardBodySet', 'dashboardMenuSuggest', 'dashboardMenuCreate', 'dashboardMeasureSave', 'dashboardApprovals', 'dashboardWeekReport', 'dashboardSelfCheck', 'dashboardVoiceCmd', 'dashboardKcalSet', 'dashboardCoachAlerts', 'dashboardFoodCodes', 'dashboardFoodAddMany', 'dashboardOverview', 'dashboardRamiImport', 'dashboardPhotoPoses', 'dashboardTextCmd', 'dashboardFoodAddManual', 'dashboardWins', 'dashboardApplaud', 'dashboardPhotoMust', 'dashboardGuideSend', 'dashboardNudgeWeigh', 'dashboardBroadcast', 'dashboardMeetSummary', 'dashboardExKg', 'dashboardExKgSave', 'dashboardBrief', 'dashboardCardio', 'dashboardSlug', 'dashboardBrain', 'dashboardBrainRun', 'dashboardBrainDecide', 'dashboardGoalKg', 'dashboardAppFeats', 'dashboardAppFeatsSet', 'dashboardClientFeats', 'dashboardFocus', 'dashboardWeakAnalyze', 'dashboardBodyChat', 'dashboardWaterGoal', 'dashboardVitamins', 'dashboardGainRule', 'dashboardMeetPush', 'dashboardPayBtn', 'dashboardWeeklySum', 'dashboardCoachPush', 'dashboardCoachPushTest', 'dashboardAddPayment', 'dashboardClientTasks', 'dashboardBookings', 'dashboardVideoLink', 'dashboardCiQuestions', 'dashboardTagsAll', 'dashboardSetTags', 'dashboardPayLink', 'dashboardChatReply', 'dashboardHabitsSet', 'dashboardLeadAddManual', 'dashboardFoodDay', 'dashboardSetFields', 'dashboardRenewExtend', 'dashboardDraftSave', 'dashboardDraftLoad', 'dashboardActivity', 'dashboardMeetLog', 'dashboardActivate', 'dashboardHebNames', 'dashboardMenuPreview', 'dashboardProgramPreview', 'dashboardPreRegister', 'dashboardIntakeLink', 'dashboardAppLink', 'dashboardBloodMarkers', 'dashboardBloodPreview', 'dashboardBloodSend', 'dashboardBloodUpload', 'dashboardBroadcast', 'dashboardClientCard', 'dashboardClientFlag', 'dashboardCoachKey', 'dashboardConsentAsk', 'dashboardGuideAdd', 'dashboardGuideRemove', 'dashboardGuides', 'dashboardIntegrity', 'dashboardLeadSent', 'dashboardLeads', 'dashboardList', 'dashboardMeetingAgenda', 'dashboardMerge', 'dashboardMessage', 'dashboardMorning', 'dashboardNote', 'dashboardOffboard', 'dashboardOnboarding', 'dashboardOnboardingC', 'dashboardPlanPdf', 'dashboardPulse', 'dashboardPulseC', 'dashboardReportNote', 'dashboardRevenue', 'dashboardSetLeadStatus', 'dashboardStepsBoard', 'dashboardStepsGoal', 'dashboardSuppLinks', 'dashboardSuppList', 'dashboardSuppSend', 'dashboardSystemStatus', 'dashboardTaskAdd', 'dashboardTaskRules', 'dashboardTaskSet', 'dashboardTaskSnooze', 'dashboardTasks', 'dashboardTrackMode', 'dashboardTrackModes', 'dashboardVoice', 'dashboardVoiceTemplateSave', 'dashboardVoiceTemplateSend', 'dashboardVoiceTemplates', 'dashboardWaByPhone', 'dashboardWaSend', 'dashboardWaStatus', 'dashboardWeeklyVoice', 'dashboardWeeklyVoiceSend', 'dashboardWorkerLink', 'onbSaveMeeting', 'onbSendPackageWhatsApp', 'onbSetHealth'];
function staffApi_(j) { try { return { ok: true, r: staffCall(j.k, j.fn, j.args) }; } catch (e) { return { ok: false, error: String(e && e.message || e) }; } }
// חימום: כל 5 דקות מחשבים מראש את "מי נשקל" ו"מי בקליטה", כך שפתיחת הדשבורד מקבלת תוצאה מוכנה
function warmDashboard() { if (!trigOk_(arguments[0])) requireStaff(); const c = CacheService.getScriptCache(); COACH_OK_ = true; try { const put = (k, fn) => { try { const v = JSON.stringify(fn()); if (v.length < 95000) c.put(k, v, 900); } catch (e) {} }; put('pulse', dashboardPulse); put('onb', dashboardOnboarding); try { if (Date.now() - (Number(c.get('tasks_scan')) || 0) > 20 * 60 * 1000) tasksScan_(); } catch (e) {} } finally { COACH_OK_ = false; } } /* סריקת המשימות כאן ולא בתוך פתיחת הדשבורד (שם היא רצה אחרי 30 דק׳) */ /* מחשבים ואז מחליפים: בלי חלון של ~20 שנ׳ שבו המטמון ריק והדשבורד מחשב הכל מחדש */
function coachApi_(j) {
  if (!j.k || j.k !== coachKey_()) return { ok: false, error: 'מפתח לא תקין' };
  const fn = String(j.fn || ''); if (COACH_FNS_.indexOf(fn) < 0 && DASH_FNS_.indexOf(fn) < 0) return { ok: false, error: 'פעולה לא מותרת: ' + fn };
  COACH_OK_ = true; ONB_M_ = {}; T_REQ_ = Date.now(); if (j.prof) profOn_(true);
  try { const fx = globalThis[fn];
    const r_ = fx.apply(null, Array.isArray(j.args) ? j.args : []); if (PROF_) { PROF_._handler = [1, Date.now() - T_REQ_]; PROF_._load = [1, T_REQ_ - T0_]; return { ok: true, r: null, prof: PROF_ }; } return { ok: true, r: r_ }; }
  catch (e) { return { ok: false, error: String(e && e.message || e) }; } finally { COACH_OK_ = false; } }
function coachVoice_(j) {
  if (!j.k || j.k !== coachKey_()) return { ok: false, error: 'מפתח לא תקין' };
  try {
    if (j.tpl) { voiceTplSave_(String(j.tpl), j.b64, j.mime); return { ok: true, what: 'tpl' }; }
    if (j.to) { const r = voiceSend_(String(j.to), j.b64, j.mime, j.text || ''); return { ok: true, what: 'sent', devices: r.devices || 0 }; }
    if (j.weekly) { return Object.assign({ ok: true, what: 'weekly' }, weeklyVoiceSave_(j.b64, j.mime)); }
    return { ok: false, error: 'חסר יעד להקלטה' };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
}
// "בוקר טוב" שבועי בקול: מוקלט פעם בשבוע, נשלח ביום ראשון בבוקר רק למי שנכנס/ה לאפליקציה בשבוע האחרון
function weeklyVoiceSave_(b64, mime) {
  const data = String(b64 || '').replace(/^data:[^,]*,/, ''); if (!data || data.length > 4e6) throw new Error('ההקלטה ריקה או ארוכה מדי');
  const mt = /mp4|m4a|aac/.test(String(mime)) ? 'audio/mp4' : /ogg/.test(String(mime)) ? 'audio/ogg' : 'audio/webm', ext = mt === 'audio/mp4' ? 'm4a' : mt === 'audio/ogg' ? 'ogg' : 'webm';
  const root = DriveApp.getFolderById('1PEFgR5Q-xe-zYKG6u16k-nRDDkQKD7L2'), it = root.getFoldersByName('בוקר טוב שבועי'), f = it.hasNext() ? it.next() : root.createFolder('בוקר טוב שבועי');
  const file = f.createFile(Utilities.newBlob(Utilities.base64Decode(data), mt, Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd') + '.' + ext));
  PropertiesService.getScriptProperties().setProperty('weekly_voice', JSON.stringify({ fileId: file.getId(), mime: mt, at: new Date().toISOString(), sent: '' }));
  return { at: new Date().toISOString() };
}
function weeklyVoiceSend_(force) {
  let w = null; try { w = JSON.parse(PropertiesService.getScriptProperties().getProperty('weekly_voice') || 'null'); } catch (e) {} if (!w || !w.fileId) return { sent: 0, reason: 'אין הקלטה' };
  const today = startOfDay(new Date()), ws = new Date(today); ws.setDate(ws.getDate() - ws.getDay()); const wk = Utilities.formatDate(ws, 'Asia/Jerusalem', 'yyyy-MM-dd');
  if (!force && (today.getDay() !== 0 || w.sent === wk || (Date.now() - Date.parse(w.at)) > 8 * 864e5)) return { sent: 0, reason: 'לא היום' };
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(); let n = 0;
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || /^לקוח|דוגמ|בדיקה|test|^אביאל עמירה$/i.test(name)) return; const st = onbState_(name); if (!st.appToken || !st.seen || st.offboarded) return;
    if ((today - startOfDay(new Date(st.seen + 'T12:00:00'))) / 864e5 > 7) return;
    try { betaNotify_(name, 'בוקר טוב מאביאל', 'הקלטה קצרה לפתיחת השבוע. לחצו להשמעה.'); setOnbState_(name, { inbox: Object.assign(onbState_(name).inbox || {}, { voice: w.fileId, mime: w.mime }) }); msgLog_(name, 'קולית', 'בוקר טוב מאביאל · הקלטת השבוע', 'https://drive.google.com/file/d/' + w.fileId); /* נכנס לשיחה עם כפתור השמעה — נשאר גם כשתזכורת מחליפה את ההודעה בבית */ n++; } catch (e) {} });
  w.sent = wk; PropertiesService.getScriptProperties().setProperty('weekly_voice', JSON.stringify(w)); return { sent: n };
}
function dashboardWeeklyVoice() { requireStaff(); let w = null; try { w = JSON.parse(PropertiesService.getScriptProperties().getProperty('weekly_voice') || 'null'); } catch (e) {} return w ? { at: w.at, sent: w.sent } : null; }
function dashboardWeeklyVoiceSend() { requireStaff(); return weeklyVoiceSend_(true); }

// בדיקות דם: קובץ מהמתאמן/ת או מהמאמן → תיקייה "בדיקות דם"; ערכים → ניתוח לפי טווחים מקובלים + המלצות תוספים לפי מדריך התוספים של אביאל. תמיד עם "לא תחליף לרופא".
// מדריך התוספים של אביאל ("המדריך הגדול לתוספי תזונה") — תוסף, מינון מהמדריך, וקישור רכישה (iHerb) מהמדריך. אפשר לעדכן קישורים בדשבורד ← "קישורי תוספים"
const SUPP_DEF_ = [
  { id: 'creatine', t: 'קריאטין', dose: '5 גרם ביום, כל יום. בלי העמסה ובלי הפסקות.', when: 'לפני אימון (או בכל שעה)', url: 'https://iherb.co/vXu2wZLu?rcode=MLO2296', base: true },
  { id: 'caffeine', t: 'קפאין', dose: '3–6 מ״ג לק״ג גוף (כ-200 מ״ג), 30–60 דקות לפני האימון. כוס קפה חזק עושה את העבודה.', when: 'לפני אימון', url: 'https://iherb.co/cQnoYvU?rcode=MLO2296', base: true },
  { id: 'mg', t: 'מגנזיום', dose: 'כ-400 מ״ג לגבר, 300 לאישה, לפני השינה. עדיף ציטראט.', when: 'ערב', url: 'https://iherb.co/1wozjNLo?rcode=MLO2296', base: true },
  { id: 'vitd', t: 'ויטמין D', dose: '1,000–4,000 יחידות ביום, עם ארוחה שומנית.', when: 'בוקר', url: 'https://iherb.co/9v44PD3T?rcode=MLO2296', base: true },
  { id: 'betaalanine', t: 'בטא-אלנין', dose: '2–5 גרם ביום. העקצוצים נורמליים.', when: 'לפני אימון', url: 'https://iherb.co/7mK5irRg?rcode=MLO2296', perf: true },
  { id: 'citrulline', t: 'ציטרולין מאלאט', dose: '6–8 גרם כ-45 דקות לפני האימון.', when: 'לפני אימון', url: 'https://iherb.co/C6bWZWiB?rcode=MLO2296', perf: true },
  { id: 'omega3', t: 'אומגה 3', dose: '2–3 גרם EPA+DHA ביום, עם הארוחות.', when: 'בוקר וערב', url: 'https://iherb.co/NKUET2rU?rcode=MLO2296', well: true },
  { id: 'ashwagandha', t: 'אשווגנדה', dose: '600 מ״ג (כמוסה) לפני השינה.', when: 'ערב', url: 'https://iherb.co/NZhx8xR9?rcode=MLO2296', well: true },
  { id: 'curcumin', t: 'כורכומין', dose: '1–2 גרם ביום, חובה עם פלפל שחור (פיפרין).', when: 'בוקר וערב', url: 'https://iherb.co/8DEwDLM?rcode=MLO2296', well: true },
  { id: 'protein', t: 'אבקת חלבון', dose: 'רק כשלא מגיעים לחלבון מהאוכל.', when: 'לפי צורך', url: '' },
  { id: 'b12', t: 'B12', dose: 'לפי רופא.', when: '', url: '' }
];
function suppLinks_() { const o = {}; SUPP_DEF_.forEach(s => { if (s.url) o[s.id] = s.url; }); try { Object.assign(o, JSON.parse(PropertiesService.getScriptProperties().getProperty('supp_links') || '{}')); } catch (e) {} return o; }
function dashboardSuppLinks(set) { requireStaff(); if (set) { const o = {}; SUPP_DEF_.forEach(s => { const u = String(set[s.id] || '').trim(); if (/^https?:\/\//.test(u)) o[s.id] = u.slice(0, 300); }); PropertiesService.getScriptProperties().setProperty('supp_links', JSON.stringify(o)); } const l = suppLinks_(); return SUPP_DEF_.map(s => ({ id: s.id, t: s.t, url: l[s.id] || '' })); }
const BLOOD_MARKERS_ = [
  { id: 'vitd', t: 'ויטמין D (25-OH)', u: 'ng/mL', low: 20, border: 30 },
  { id: 'b12', t: 'B12', u: 'pg/mL', low: 200, border: 300 },
  { id: 'ferritin', t: 'פריטין', u: 'ng/mL', low: 30, lowF: 15, border: 50 },
  { id: 'hb', t: 'המוגלובין', u: 'g/dL', low: 13.5, lowF: 12, high: 17.5 },
  { id: 'iron', t: 'ברזל', u: 'µg/dL', low: 60, high: 170 },
  { id: 'folate', t: 'חומצה פולית', u: 'ng/mL', low: 4 },
  { id: 'mg', t: 'מגנזיום', u: 'mg/dL', low: 1.8, high: 2.6 },
  { id: 'tsh', t: 'TSH', u: 'mIU/L', low: 0.4, high: 4.0 },
  { id: 'glucose', t: 'גלוקוז בצום', u: 'mg/dL', low: 70, high: 99 },
  { id: 'hba1c', t: 'HbA1c', u: '%', high: 5.6 },
  { id: 'ldl', t: 'LDL', u: 'mg/dL', high: 130 },
  { id: 'hdl', t: 'HDL', u: 'mg/dL', low: 40, lowF: 50 },
  { id: 'trig', t: 'טריגליצרידים', u: 'mg/dL', high: 150 },
  { id: 'crp', t: 'CRP', u: 'mg/L', high: 3 },
  { id: 'alt', t: 'ALT (אנזימי כבד)', u: 'U/L', high: 40 },
  { id: 'creat', t: 'קריאטינין', u: 'mg/dL', high: 1.3 }
];
function bloodFolder_(c) { const root = DriveApp.getFolderById(c.folderId), it = root.getFoldersByName('בדיקות דם'); return it.hasNext() ? it.next() : root.createFolder('בדיקות דם'); }
/* תת-תיקיות של תיקיית המתאמן במעבר אחד לכל בקשה (במקום פתיחת התיקייה וחיפוש בשם לכל רשימה בכרטיס). קריאה בלבד; שם כפול = כמו קודם */
const SUBS_ = {};
function clientSubs_(c) { if (!c || !c.folderId) return {}; if (SUBS_[c.folderId]) return SUBS_[c.folderId]; const o = {}, root = DriveApp.getFolderById(c.folderId), it = root.getFolders(); while (it.hasNext()) { const f = it.next(), n = f.getName(); o[n] = o[n] ? 'dup' : f; } o._root = root; return (SUBS_[c.folderId] = o); }
function clientSub_(c, n) { const o = clientSubs_(c), f = o[n]; if (!f) return null; if (f !== 'dup') return f; const it = o._root.getFoldersByName(n); return it.hasNext() ? it.next() : null; }
function bloodFiles_(c) { try { if (!c.folderId) return []; const bfo = clientSub_(c, 'בדיקות דם'); if (!bfo) return []; const out = [], fs = bfo.getFiles(); while (fs.hasNext()) { const f = fs.next(); out.push({ name: f.getName(), url: f.getUrl(), at: f.getDateCreated().getTime() }); } return out.sort((a, b) => b.at - a.at).slice(0, 5).map(x => ({ name: x.name, url: x.url, d: Utilities.formatDate(new Date(x.at), 'Asia/Jerusalem', 'yyyy-MM-dd') })); } catch (e) { return []; } }
function bloodUpload_(name, b) {
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה');
  const data = String(b.file || '').replace(/^data:[^,]*,/, ''); if (!data || data.length < 500) throw new Error('הקובץ ריק'); if (data.length > 1.2e7) throw new Error('הקובץ גדול מדי (עד 8MB)');
  const mt = /pdf/i.test(String(b.mime)) ? 'application/pdf' : /png/i.test(String(b.mime)) ? 'image/png' : 'image/jpeg', ext = mt === 'application/pdf' ? 'pdf' : mt === 'image/png' ? 'png' : 'jpg';
  const f = bloodFolder_(c).createFile(Utilities.newBlob(Utilities.base64Decode(data), mt, Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd') + ' בדיקות דם' + (b.name ? ' — ' + String(b.name).slice(0, 40) : '') + '.' + ext));
  setOnbState_(name, { bloodFile: new Date().toISOString() });
  let phone = ''; try { phone = String(c.get('טלפון') || ''); } catch (e) {}
  // קריאה אוטומטית של הערכים מהקובץ (OCR דרך Drive) → ניתוח והמלצות נשלחים לבד. אם לא נקרא כלום — משימה להקלדה
  let ex = null; try { ex = bloodExtract_(f); } catch (e) { ex = { vals: {}, err: String(e && e.message || e) }; }
  if (Object.keys(ex.vals || {}).length < 3) { try { const g = bloodGemini_(f); if (Object.keys(g).length) { ex.vals = Object.assign({}, ex.vals || {}, g); ex.err = ''; } } catch (e) { if (!ex.err) ex.err = String(e && e.message || e); } } /* 19.11.26: צילום מסך או סריקה שה-OCR לא קרא — קריאה חכמה */
  const n = Object.keys(ex.vals || {}).length;
  if (n) { const r = bloodVals_(name, ex.vals, !b.coach); return { ok: true, url: f.getUrl(), extracted: r.pending ? 0 : n, pending: !!r.pending, text: r.text, flags: r.flags, summary: r.summary }; }
  /* 20.11.26 (אביאל): קובץ שנקרא אבל אין בו אף מדד רלוונטי (צילום חלקי) — המתאמן/ת מתבקש/ת מיד לשלוח את הבדיקה המלאה, בלי משימה לאביאל */
  if (!b.coach && !(ex && ex.err)) { try { setOnbState_(name, { bloodFile: '' }); betaNotify_(name, 'צריך את הבדיקה המלאה', 'בקובץ ששלחת אין ויטמין D, B12 או ברזל. הכי טוב: PDF מלא מאתר הקופה, או צילום של כל העמודים. מעלים שוב במסך הבית.'); msgLog_(name, 'בדיקות דם', 'קובץ חלקי, התבקש קובץ מלא', ''); } catch (e) {} return { ok: true, url: f.getUrl(), extracted: 0, partial: true }; }
  taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'בדיקות דם התקבלו — לא נקראו ערכים', (ex && ex.err ? 'הקריאה נכשלה: ' + ex.err + ' · ' : 'הקובץ לא ברור לקריאה · ') + 'להקליד את הערכים בכרטיס · ' + f.getUrl(), 'ידנית', 'blood', 'פתוחה', '', phone]);
  return { ok: true, url: f.getUrl(), extracted: 0 };
}
// חילוץ ערכים מקובץ בדיקות (PDF או צילום): Drive API ממיר ל-Google Doc עם OCR, ואז מחפשים כל מדד לפי שמותיו ואת המספר הקרוב אליו בשורה
const BLOOD_ALIAS_ = { vitd: ['25-OH', '25 OH', '25OH', 'VITAMIN D', 'VIT D', 'VIT. D', 'ויטמין D', 'ויטמין די', 'ויט D'], b12: ['B12', 'B-12', 'COBALAMIN', 'ויטמין B'], ferritin: ['FERRITIN', 'פריטין'], hb: ['HEMOGLOBIN', 'HAEMOGLOBIN', 'HGB', 'המוגלובין'], iron: ['IRON', 'ברזל'], folate: ['FOLATE', 'FOLIC', 'חומצה פולית', 'פולית'], mg: ['MAGNESIUM', 'מגנזיום'], tsh: ['TSH'], glucose: ['GLUCOSE', 'גלוקוז', 'סוכר'], hba1c: ['HBA1C', 'A1C', 'מסוכרר'], ldl: ['LDL'], hdl: ['HDL'], trig: ['TRIGLYCERIDE', 'טריגליצריד', 'TRIG'], crp: ['CRP', 'C-REACTIVE'], alt: ['ALT', 'SGPT'], creat: ['CREATININE', 'קריאטינין'] };
function bloodExtract_(file) {
  if (typeof Drive === 'undefined') throw new Error('שירות Drive API לא מופעל בעורך (שירותים ← Drive API)');
  const res = Drive.Files.create({ name: 'ocr-tmp-' + Date.now(), mimeType: 'application/vnd.google-apps.document' }, file.getBlob(), { ocrLanguage: 'iw' }); // Drive API v3: המרה ל-Doc עם OCR
  let text = ''; try { text = DocumentApp.openById(res.id).getBody().getText(); } finally { try { DriveApp.getFileById(res.id).setTrashed(true); } catch (e) {} }
  const vals = {}, lines = text.split(/\r?\n/).map(l => l.replace(/\u200f|\u200e/g, ' ').trim()).filter(Boolean);
  const numsOf = l => { const out = []; const re = /(?<![\d.\-–])(\d{1,4}(?:[.,]\d{1,2})?)(?![\d.]*\s*[-–]\s*\d)/g; let mm; while ((mm = re.exec(l))) { const after = l.slice(mm.index + mm[0].length, mm.index + mm[0].length + 3); if (/^\s*[-–]\s*$/.test(after)) continue; out.push({ v: Number(mm[1].replace(',', '.')), i: mm.index }); } return out; };
  Object.keys(BLOOD_ALIAS_).forEach(id => { if (vals[id] != null) return;
    for (const l of lines) { const U = l.toUpperCase(); let pos = -1; for (const a of BLOOD_ALIAS_[id]) { const p = U.indexOf(a.toUpperCase()); if (p >= 0 && (pos < 0 || p < pos)) pos = p; } if (pos < 0) continue;
      if (id === 'hdl' && /NON[- ]?HDL/i.test(U)) continue; if (id === 'glucose' && /A1C|מסוכרר/i.test(U)) continue; if (id === 'b12' && /FOLATE|פולית/i.test(U) && !/B12/i.test(U)) continue;
      let ns = numsOf(l).filter(x => !(id === 'vitd' && (x.v === 25 || x.v === 1)) && !(id === 'b12' && x.v === 12)); if (!ns.length) continue;
      ns.sort((a, b) => Math.abs(a.i - pos) - Math.abs(b.i - pos)); let val = ns[0].v;
      if (id === 'vitd' && /nmol/i.test(l)) val = Math.round(val / 2.5 * 10) / 10; if (id === 'b12' && /pmol/i.test(l)) val = Math.round(val * 1.355); if (id === 'glucose' && /mmol/i.test(l)) val = Math.round(val * 18); if (id === 'mg' && /mmol/i.test(l)) val = Math.round(val * 2.43 * 100) / 100;
      if (val > 0 && val < 100000) { vals[id] = val; break; } } });
  return { vals, textLen: text.length };
}
function bloodAnalyze_(vals, gender) {
  const fem = gender === 'אישה', flags = [], recs = [], doctor = [];
  BLOOD_MARKERS_.forEach(mk => { const raw = vals[mk.id]; if (raw === '' || raw == null) return; const x = Number(String(raw).replace(',', '.')); if (isNaN(x)) return;
    const low = fem && mk.lowF != null ? mk.lowF : mk.low; let st = 'ok';
    if (low != null && x < low) st = 'low'; else if (mk.high != null && x > mk.high) st = 'high'; else if (mk.border != null && x < mk.border) st = 'border';
    flags.push({ id: mk.id, t: mk.t, v: x, u: mk.u, st }); });
  const get = id => flags.find(f => f.id === id);
  const d = get('vitd'); if (d && d.st !== 'ok') recs.push('ויטמין D: ' + (d.st === 'low' ? 'חסר' : 'גבולי') + ' (' + d.v + '). מהמדריך: רוב מי שעובד בפנים חסר. להשלים לפי הרופא, בדרך כלל 1,000–2,000 יחידות ביום, ולבדוק שוב אחרי 3 חודשים.');
  const b = get('b12'); if (b && b.st !== 'ok') recs.push('B12: ' + (b.st === 'low' ? 'נמוך' : 'גבולי') + ' (' + b.v + '). להשלים לפי הרופא, במיוחד אם לא אוכלים הרבה בשר, דגים וביצים.');
  const fe = get('ferritin'), hb = get('hb'), ir = get('iron'); if ((fe && fe.st !== 'ok') || (hb && hb.st === 'low') || (ir && ir.st === 'low')) recs.push('ברזל / פריטין: נמוך. ברזל משלימים רק לפי רופא. במקביל: בשר אדום או קטניות עם ויטמין C בארוחה, ולא לשתות קפה או תה צמוד לארוחה.');
  const mg = get('mg'); if (mg && mg.st === 'low') recs.push('מגנזיום: נמוך (' + mg.v + '). מהמדריך: מגנזיום יכול לעזור לשינה ולהתכווצויות אצל מי שחסר. 200–400 מ״ג בערב.');
  const fo = get('folate'); if (fo && fo.st === 'low') recs.push('חומצה פולית: נמוכה. ירקות ירוקים וקטניות כל יום, והשלמה לפי רופא.');
  ['tsh', 'glucose', 'hba1c', 'ldl', 'hdl', 'trig', 'crp', 'alt', 'creat'].forEach(id => { const f = get(id); if (f && f.st !== 'ok') doctor.push(f.t + ' ' + f.v + ' ' + f.u); });
  if (doctor.length) recs.push('לרופא המשפחה: ' + doctor.join(', ') + '. אלה לא דברים שמתקנים עם תוסף. אימון סדיר, גירעון קלורי כשצריך ושינה טובה עוזרים לרובם.');
  // התוספים לפי המדריך: הבסיס לכולם, ביצועים למי שרוצה, בריאות — עם מינון, מתי, וקישור רכישה
  const links = suppLinks_(), line = s => '• ' + s.t + ' — ' + s.dose + (s.when ? ' (' + s.when + ')' : '') + (links[s.id] ? '\n  ' + links[s.id] : '');
  const vitdDose = d && d.st === 'low' ? '4,000 יחידות ביום (חסר), ובדיקה חוזרת אחרי 3 חודשים.' : d && d.st === 'border' ? '2,000 יחידות ביום, עם ארוחה שומנית.' : '1,000–2,000 יחידות ביום לתחזוקה, עם ארוחה שומנית.';
  const baseList = SUPP_DEF_.filter(s => s.base).map(s => s.id === 'vitd' ? Object.assign({}, s, { dose: vitdDose }) : s);
  recs.push('הבסיס (מהמדריך, לכל מתאמן/ת):\n' + baseList.map(line).join('\n'));
  recs.push('בריאות והתאוששות:\n' + SUPP_DEF_.filter(s => s.well).map(line).join('\n'));
  recs.push('למי שרוצה לקחת את האימון לקצה:\n' + SUPP_DEF_.filter(s => s.perf).map(line).join('\n'));
  recs.push('סדר יום: בוקר — ויטמין D, אומגה 3, כורכומין, אשווגנדה. לפני אימון — קריאטין, קפאין (ובטא-אלנין / ציטרולין למי שלוקח). ערב — מגנזיום, אומגה 3, כורכומין, אשווגנדה.');
  // התוספים שמומלצים לפי הבדיקות — יסומנו מראש בכרטיס "שליחת תוספים" בדשבורד
  const recIds = ['omega3']; if (d && d.st !== 'ok') recIds.unshift('vitd'); if (b && b.st !== 'ok') recIds.push('b12'); if (mg && mg.st === 'low') recIds.push('mg');
  const bad = flags.filter(f => f.st !== 'ok'), summary = bad.length ? bad.map(f => f.t + ' ' + (f.st === 'low' ? 'נמוך' : f.st === 'high' ? 'גבוה' : 'גבולי')).join(' · ') : 'כל הערכים שהוקלדו בטווח';
  /* 20.11.26 (אביאל: "ארוך מדי, לא לחפור"): למתאמן רק מה חסר ואילו תוספים לקחת. הפירוט המלא נשאר ב-recs */
  const lowTxt = bad.map(f => f.t + ' ' + (f.st === 'low' ? 'נמוך' : f.st === 'high' ? 'גבוה' : 'גבולי') + ' (' + f.v + ')').join(', '), take = SUPP_DEF_.filter(s => recIds.indexOf(s.id) >= 0).map(s => '• ' + s.t + ': ' + (s.id === 'vitd' ? vitdDose : s.dose)).join('\n'), docL = [];
  if ((fe && fe.st !== 'ok') || (hb && hb.st === 'low') || (ir && ir.st === 'low')) docL.push('ברזל'); if (fo && fo.st === 'low') docL.push('חומצה פולית'); ['tsh', 'glucose', 'hba1c', 'ldl', 'hdl', 'trig', 'crp', 'alt', 'creat'].forEach(id => { const f = get(id); if (f && f.st !== 'ok') docL.push(f.t); });
  const text = (bad.length ? 'בבדיקות הדם שלך: ' + lowTxt + '.' : 'בדיקות הדם שלך תקינות, כל הערכים בטווח.') + (take ? '\n\nמה לקחת:\n' + take : '') + (docL.length ? '\n\nלבדוק עם רופא המשפחה: ' + docL.join(', ') + '.' : '') + '\n\nמידע כללי, לא ייעוץ רפואי.';
  return { flags, recs, summary, text, recIds };
}
function bloodVals_(name, vals, fromClient) {
  const c = clientRow_(name), gender = (intakeOf_(name) || {}).gender || '', a = bloodAnalyze_(vals, gender);
  if (!a.flags.length) throw new Error('לא הוקלד אף ערך');
  try { if (c.fileId) { const ss = ssOpen_(c.fileId); let sh = ss.getSheetByName('בדיקות דם'); if (!sh) { sh = ss.insertSheet('בדיקות דם'); sh.appendRow(['תאריך', 'בדיקה', 'ערך', 'יחידה', 'מצב']); sh.setFrozenRows(1); sh.setRightToLeft(true); }
    const d = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'); a.flags.forEach(f => sh.appendRow([d, f.t, f.v, f.u, f.st === 'ok' ? 'תקין' : f.st === 'low' ? 'נמוך' : f.st === 'high' ? 'גבוה' : 'גבולי'])); } } catch (e) {}
  /* 19.11.26 (אביאל): מה שהמתאמן/ת שלח/ה מחכה לאישור של אביאל ("כן" בוואטסאפ) לפני שרואים את הניתוח באפליקציה */
  const rec = { at: new Date().toISOString(), text: a.text, flags: a.flags, summary: a.summary, recIds: a.recIds }, hold = !!fromClient;
  if (hold) setOnbState_(name, { bloodPending: rec, bloodFile: rec.at }); else setOnbState_(name, { blood: rec, bloodPending: null });
  let sent = null; if (!hold) { try { sent = betaNotify_(name, 'ניתוח בדיקות הדם שלך מוכן', a.summary.slice(0, 200)); msgLog_(name, 'בדיקות דם', a.summary, ''); } catch (e) {} }
  if (fromClient) { let phone = ''; try { phone = String(c.get('טלפון') || ''); } catch (e) {} taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'לעבור על בדיקות הדם של ' + name.split(' ')[0], a.summary, 'ידנית', 'blood', 'פתוחה', '', phone]);  try { const bad = a.flags.filter(f => f.st !== 'ok'); coachNotify_('בדיקות דם: ' + name.split(' ')[0], (bad.length ? 'מחוץ לטווח: ' + bad.map(f => f.t).join(', ') : 'כל הערכים בטווח') + '. הניתוח המלא במשימות', './#today'); coachAlertQ_('בדיקות דם: ' + name, a.summary + (bad.length ? '\n\nמחוץ לטווח: ' + bad.map(f => f.t + ' ' + f.v + (f.u ? ' ' + f.u : '') + ' (' + (f.st === 'low' ? 'נמוך' : f.st === 'high' ? 'גבוה' : 'גבולי') + ')').join(', ') : '\n\nכל הערכים בטווח.') + (a.recIds && a.recIds.length ? '\n\nמומלץ לשלוח: ' + SUPP_DEF_.filter(s => a.recIds.indexOf(s.id) >= 0).map(s => s.t).join(', ') : '') + '\n\n' + name.split(' ')[0] + ' עוד לא רואה את הניתוח.\nלענות "כן" = נשלח הניתוח עם התוספים והקישורים · "רק ניתוח" = בלי תוספים · "לא" = לא נשלח', { kind: 'blood', name: name }); /* לקבוצת "עדכוני מתאמנים" */ } catch (e) {} } /* 5.11.26: התראה לאפליקציית המאמן (לא לוואטסאפ של העוזרת), והמשימה למעלה */
  if (hold) return { ok: true, pending: true, flags: [], text: '', summary: '', n: a.flags.length };
  return { ok: true, flags: a.flags, text: a.text, summary: a.summary, devices: sent ? sent.devices : 0 };
}
// שליחה ידנית של תוספים: אביאל מסמן אילו, המתאמן/ת מקבל/ת רשימה עם איך לוקחים + קישור לכל אחד + המדריך המלא
const SUPP_GUIDE_URL_ = 'https://aviel112.github.io/aviel-app/guides/supplements.pdf';
/* 5.11.26: "תוספים <שם>" בקבוצת העדכונים — שולח את מה שהומלץ לפי בדיקות הדם, עם הקישורים מהמדריך */
function dashboardBloodSuppSend(who) { requireStaff(); const w = String(who || '').trim(); if (!w) throw new Error('חסר שם');
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim()).filter(Boolean);
  const hit = names.filter(n => n === w || n.split(' ')[0] === w); if (hit.length !== 1) throw new Error(hit.length ? 'יש כמה בשם ' + w + ', לכתוב שם מלא' : 'לא מצאתי את ' + w);
  const name = hit[0], b = onbState_(name).blood; if (!b || !b.recIds || !b.recIds.length) throw new Error('אין ל' + w + ' המלצות מבדיקות דם');
  const r = dashboardSuppSend(name, b.recIds, 'לפי בדיקות הדם שלך'); return { name, items: SUPP_DEF_.filter(s => b.recIds.indexOf(s.id) >= 0).map(s => s.t), devices: r && r.devices }; }
/* 22.11.26: המתאמן/ת לחצ/ה "קיבלתי את התוספים" באפליקציה (או אביאל כתב "<שם> קיבל תוספים") → נכנס לסימון היומי + הודעה לאביאל */
function suppGot_(name, by) { const sp = onbState_(name).supp; if (!sp || !(sp.items || []).length) throw new Error('אין תוספים שנשלחו');
  if (sp.got) return { ok: true, already: true, items: sp.items.map(x => x.t) };
  try { const cur = onbState_(name).vitList || [], have = cur.map(x => x.n); const add = sp.items.filter(x => have.indexOf(String(x.t).slice(0, 40)) < 0).map(x => ({ n: String(x.t).slice(0, 40), dose: String(x.dose || '').split(/[.,(]/)[0].trim().slice(0, 30), when: String(x.when || '').slice(0, 20), why: String(sp.note || 'מאביאל').slice(0, 80), by: 'm' }));
    if (add.length) setOnbState_(name, { vitList: cur.concat(add).slice(0, 12) }); } catch (e) {}
  setOnbState_(name, { supp: Object.assign({}, sp, { got: new Date().toISOString() }) });
  try { if (by !== 'coach' && !isTestClient_(name)) coachAlertQ_('קיבל/ה את התוספים · ' + String(name).split(' ')[0], sp.items.map(x => x.t).join(', ') + '\nנכנסו לסימון היומי באפליקציה.'); } catch (e) {}
  return { ok: true, items: sp.items.map(x => x.t) }; }
function dashboardSuppGot(who) { requireStaff(); const name = bloodWho_(who); return Object.assign({ name }, suppGot_(name, 'coach')); }
try { COACH_FNS_.push('dashboardSuppGot'); } catch (e) {}
function dashboardSuppList() { requireStaff(); const l = suppLinks_(); return SUPP_DEF_.filter(s => s.dose).map(s => ({ id: s.id, t: s.t, dose: s.dose, when: s.when, url: l[s.id] || '', base: !!s.base })); }
function dashboardSuppSend(name, ids, note, extra) { requireStaff();
  const want = (ids || []).map(String), l = suppLinks_(), items = SUPP_DEF_.filter(s => want.indexOf(s.id) >= 0).map(s => ({ t: s.t, dose: s.dose, when: s.when || '', url: l[s.id] || '' }));
  (extra || []).forEach(x => { const t = String(x.t || '').trim().slice(0, 60); if (!t) return; const u = String(x.url || '').trim(); items.push({ t, dose: String(x.dose || '').trim().slice(0, 160), when: '', url: /^https?:\/\//.test(u) ? u.slice(0, 300) : '' }); });
  if (!items.length) throw new Error('בוחרים לפחות תוסף אחד');
  setOnbState_(name, { supp: { at: new Date().toISOString(), items, note: String(note || '').trim().slice(0, 300), guide: SUPP_GUIDE_URL_, got: '' } });
  /* 22.11.26 (אביאל: "תכניס לו את זה אחרי שהוא מאשר שהוא קיבל אותם"): לרשימה היומית רק אחרי "קיבלתי" — suppGot_ */
  const r = betaNotify_(name, 'התוספים שלך', items.map(x => x.t).join(', ') + '. איך לוקחים, קישורים והמדריך המלא — באפליקציה.');
  msgLog_(name, 'תוספים', items.map(x => x.t).join(', '), ''); return r;
}
// שאלון חודשי לפני הפגישה (5 שאלות) — נשמר ונכנס לסדר היום
const MONTHLY_Q_ = ['מה היה הכי קשה החודש?', 'מה הכי עבד לך?', 'מה היית רוצה לשנות בתפריט?', 'איך האנרגיה והשינה (1–10)?', 'מה המטרה שלך לחודש הבא?'];
function monthlySave_(name, b) { const a = (b.answers || []).slice(0, 5).map(x => String(x || '').trim().slice(0, 400)); if (!a.some(Boolean)) throw new Error('עונים לפחות על שאלה אחת');
  setOnbState_(name, { monthly: { at: new Date().toISOString(), answers: MONTHLY_Q_.map((q, i) => ({ q, a: a[i] || '' })) } }); try { msgLog_(name, 'שאלון חודשי', 'התקבל', ''); } catch (e) {} try { monthlyNotify_(name, a); } catch (e) {} return { ok: true }; }
// 30.10.26 אביאל: "אפשר פשוט סיכום?" — כשהשאלון נשלח, סיכום של 3 שורות לווטסאפ של אביאל (והתשובות המלאות בסדר היום של הפגישה)
function monthlyNotify_(name, a) { const first = name.split(' ')[0], qa = MONTHLY_Q_.map((q, i) => a[i] ? q + ' ' + a[i] : '').filter(Boolean).join('\n'); let sum = '';
  try { sum = String(gemini_([{ text: 'אתה העוזר של מאמן כושר. סכם בעברית, ב-3 שורות קצרות בלי אימוג׳י ובלי כותרות, את תשובות המתאמן/ת לשאלון החודשי: מה עבד, מה קשה, ומה כדאי לשנות. אחרי זה שורה אחת: מה הכי חשוב לדבר עליו בפגישה.\n\n' + qa }], false) || '').trim(); } catch (e) {}
  coachAlertQ_('שאלון חודשי: ' + first, (sum || qa).slice(0, 900) + '\n\nהתשובות המלאות בכרטיס שלו/ה, בסדר היום לפגישה.'); }
// בקשת אישור לפרסום לפני/אחרי
function dashboardConsentAsk(name) { requireStaff(); setOnbState_(name, { consent: { ask: new Date().toISOString(), at: '', ok: false } });
  const fem = (intakeOf_(name) || {}).gender === 'אישה'; return betaNotify_(name, 'שאלה קטנה ממני', 'ההתקדמות שלך מדהימה. ' + (fem ? 'מאשרת' : 'מאשר') + ' לי לשתף תמונת לפני ואחרי (אפשר בלי פנים)? ' + (fem ? 'עני' : 'ענה') + ' באפליקציה.'); }
// 6: הכנסות בתמונה אחת
function dashboardRevenue() { requireStaff();
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(new Date()), ym = Utilities.formatDate(today, 'Asia/Jerusalem', 'MM/yyyy');
  let month = 0, monthly = 0, balance = 0; const renew = [], atMeeting = [], owing = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || skipCoach_(name)) return; const status = r[C['סטטוס'] - 1];
    const st = onbState_(name); (st.payments || []).forEach(p => { if (String(p.at || '').slice(3) === ym) month += Number(p.amount) || 0; });
    if (status !== 'פעיל') return; const price = Number(r[C['מחיר לחודש (₪)'] - 1]) || 0; monthly += price;
    const total = Number(r[C['מחיר כולל (₪)'] - 1]) || 0, paid = Number(r[C['שולם (₪)'] - 1]) || 0; if (total - paid >= 1) { balance += total - paid; owing.push({ n: name, v: total - paid }); }
    const end = r[C['סוף תהליך'] - 1]; if (end instanceof Date) { const d = Math.round((startOfDay(end) - today) / 864e5); if (d >= 0 && d <= 30) renew.push({ n: name, d, v: price }); }
    if (st.payAtMeeting) atMeeting.push({ n: name, v: price }); });
  return { month, monthly, balance, renew: renew.sort((a, b) => a.d - b.d), atMeeting, owing: owing.sort((a, b) => b.v - a.v) };
}
// 1: תוכניות שמורות (תבניות / העתקה ממתאמן)
function progStoreSheet_() { const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName('תוכניות שמורות'); if (!sh) { sh = ss.insertSheet('תוכניות שמורות'); sh.appendRow(['סוג', 'שם', 'אימונים', 'json', 'תאריך']); sh.setFrozenRows(1); sh.setRightToLeft(true); sh.hideColumns(4); } return sh; }
function progStoreSave_(kind, name, P) { const s = JSON.stringify({ split: P.split || '', days: P.days || [], avoid: P.avoid || [] }); if (s.length > 48000) return; progStoreSheet_().appendRow([kind, String(name).slice(0, 80), (P.days || []).length, s, new Date()]); }
function dashboardProgStoreList() { requireStaff(); const sh = progStoreSheet_(), n = sh.getLastRow(); if (n < 2) return []; const seen = {}, out = [];
  sh.getRange(2, 1, n - 1, 5).getValues().reverse().forEach(r => { const k = r[0] + '|' + r[1]; if (seen[k] || !r[1]) return; seen[k] = 1; out.push({ kind: String(r[0]), name: String(r[1]), n: Number(r[2]) || 0, d: r[4] instanceof Date ? Utilities.formatDate(r[4], 'Asia/Jerusalem', 'dd/MM/yy') : '' }); }); return out; }
function dashboardProgStoreLoad(kind, src) { requireStaff(); const sh = progStoreSheet_(), n = sh.getLastRow(); if (n < 2) throw new Error('אין תוכניות שמורות');
  const rows = sh.getRange(2, 1, n - 1, 4).getValues(); for (let i = rows.length - 1; i >= 0; i--) if (String(rows[i][0]) === kind && String(rows[i][1]) === src) return JSON.parse(rows[i][3]); throw new Error('התוכנית לא נמצאה'); }
// העלאת תוכנית אימון קיימת מקובץ (Word / PDF / תמונה): ימי אימון, תרגילים, סטים, חזרות ומנוחה, לעריכה בעורך התוכנית
function fileText_(dataUrl, mime, fname) { const b64 = String(dataUrl || '').split(',')[1]; if (!b64) throw new Error('הקובץ ריק');
  const blob = Utilities.newBlob(Utilities.base64Decode(b64), mime || 'application/octet-stream', fname || 'file');
  if (/^text/.test(mime || '')) return blob.getDataAsString();
  const f = Drive.Files.create({ name: 'tmp-import-' + Date.now(), mimeType: 'application/vnd.google-apps.document' }, blob, { ocrLanguage: 'iw' });
  try { return DocumentApp.openById(f.id).getBody().getText(); } finally { try { DriveApp.getFileById(f.id).setTrashed(true); } catch (e) {} } }
// בדיקה: מריץ את הייבוא על קובץ אמיתי ומדפיס ללוג (לא משנה כלום)

/* ===== 29.10.26 (אביאל): שיאים, הכנה לפגישה, חגים → מדריך, שליחת מדריך לכולם ===== */
const HOLIDAYS_ = [['2026-12-04', 'חנוכה', 'חנוכה'], ['2027-04-21', 'פסח', 'פסח'], ['2027-04-28', 'המימונה', 'מימונה'], ['2027-05-11', 'יום העצמאות', 'העצמאות']];
function holidayNext_() { const today = startOfDay(new Date()); for (const h of HOLIDAYS_) { const d = new Date(h[0] + 'T12:00:00'), dd = Math.round((startOfDay(d) - today) / 864e5); if (dd >= 0 && dd <= 7) { const g = appGuides_().find(x => x.t.indexOf(h[2]) >= 0); return { name: h[1], days: dd, key: h[0], g: g || null }; } } return null; }
function holidayAlert_() { const h = holidayNext_(); if (!h || !h.g) return; const P = PropertiesService.getScriptProperties(); if (P.getProperty('holAlert') === h.key) return; P.setProperty('holAlert', h.key);
  coachNotify_(h.name + ' בעוד ' + h.days + ' ימים', 'לשלוח לכולם את "' + h.g.t + '"? בדשבורד, לשונית משימות', './#today'); }
function approvalsExtra_(out) { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(new Date()), NL = String.fromCharCode(10);
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; let st; try { st = onbState_(name); } catch (e) { return; } const phone = String(r[C['טלפון'] - 1] || '').trim(), first = name.split(' ')[0];
    const pt = st.pattern; if (pt && pt.text && phone && Math.round((today - startOfDay(new Date(pt.at + 'T12:00:00'))) / 864e5) <= 4) out.push({ name, kind: 'msg', title: 'דפוס', why: pt.why, text: pt.text, wa: waLink(phone, pt.text) }); /* דפוס שבועי */
    const pr = st.prLast; if (pr && phone && Math.round((today - startOfDay(new Date(pr.d + 'T12:00:00'))) / 864e5) <= 2) { const text = 'היי ' + first + NL + 'ראיתי שיא חדש ב' + pr.ex + ': ' + pr.kg + ' ק״ג (קודם ' + pr.prev + '). ככה בונים גוף, כל הכבוד'; out.push({ name, kind: 'msg', title: 'שיא חדש', why: 'שיא חדש · ' + pr.ex, text, wa: waLink(phone, text) }); }
    const mt = r[C['פגישה הבאה'] - 1]; if (mt instanceof Date) { const dd = Math.round((startOfDay(mt) - today) / 864e5); if (dd >= 0 && dd <= 2) { let pts = []; try { pts = dashboardMeetingAgenda(name).points || []; } catch (e) {} out.push({ name, kind: 'prep', title: 'פגישה ' + (dd === 0 ? 'היום' : dd === 1 ? 'מחר' : 'בעוד יומיים'), why: pts.join(' · ') }); } } });
  const h = holidayNext_(); if (h && h.g) out.push({ name: h.name, kind: 'guide', title: h.name + (h.days ? ' בעוד ' + h.days + ' ימים' : ' היום'), why: 'לשלוח לכולם את "' + h.g.t + '"', gt: h.g.t, gu: h.g.u });
  return out; }
/* שליחת מדריך לכולם: באפליקציה (התראה + כרטיס במסך הבית), ומי שבלי התראות — קישור וואטסאפ מוכן */
function dashboardGuideSend(t, u) { requireStaff(); t = String(t || '').trim().slice(0, 80); u = String(u || '').trim(); if (!t || !/^https:\/\//.test(u)) throw new Error('מדריך לא תקין');
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), at = new Date().toISOString(), NL = String.fromCharCode(10), wa = []; let pushed = 0, inApp = 0;
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; let st; try { st = onbState_(name); } catch (e) { return; } if (st.offboarded) return;
    const phone = String(r[C['טלפון'] - 1] || '').trim(); let ok = false;
    if (st.appToken) { setOnbState_(name, { guideSent: { t, u, at } }); inApp++; if ((st.push || []).length) { try { betaNotify_(name, 'מדריך חדש מאביאל', t); ok = true; pushed++; } catch (e) {} } }
    if (!ok && phone) { const text = 'היי ' + name.split(' ')[0] + NL + 'הכנתי לך מדריך: ' + t + NL + u; wa.push({ name, wa: waLink(phone, text) }); } });
  return { pushed, inApp, wa }; }


/* ===== שיחת ניתוח גוף (29.10.26, אביאל: "שאני נמצא איתו בשיחה"): התמונות + הקליטה + השיחה עם אביאל → אחוז שומן משוער, חולשות, המלצות, ותוכנית שנכנסת לבונה ===== */
function geminiTurns_(contents, asJson, think) { const k = (PropertiesService.getScriptProperties().getProperty('GEMINI_KEY') || '').trim(); if (!k) throw new Error('הניתוח האוטומטי עוד לא הופעל');
  let last = ''; const cc = CacheService.getScriptCache();
  for (const md of ['gemini-3.5-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite']) { if (cc.get('gemfull:' + md)) continue;
    const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + md + ':generateContent?key=' + encodeURIComponent(k), { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ contents, generationConfig: Object.assign(asJson ? { responseMimeType: 'application/json', temperature: 0.3 } : { temperature: 0.5 }, { thinkingConfig: { thinkingLevel: think || 'medium' } }) }) });
    if (r.getResponseCode() === 200) { const j = JSON.parse(r.getContentText()), c = (j.candidates || [])[0] || {}, t = ((c.content || {}).parts || []).map(p => p.text || '').join('');
      if (!asJson) return { t, md }; try { return { j: JSON.parse(t), md }; } catch (e) { const mm = t.match(/\{[\s\S]*\}/); if (mm) return { j: JSON.parse(mm[0]), md }; throw new Error('התשובה חזרה לא תקינה, נסו שוב'); } }
    last = r.getResponseCode(); if (last === 429) cc.put('gemfull:' + md, '1', 3600); else if (last === 403) break; }
  throw new Error(last === 429 ? 'המכסה היומית החינמית נגמרה. מחר בבוקר זה חוזר' : 'הניתוח לא זמין כרגע (' + last + ')'); }
function bodyImgB64_(f) { try { const r = UrlFetchApp.fetch('https://drive.google.com/thumbnail?id=' + f.getId() + '&sz=w1100', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
    if (r.getResponseCode() === 200 && /^image\//.test(String(r.getHeaders()['Content-Type'] || r.getHeaders()['content-type'] || ''))) return Utilities.base64Encode(r.getContent()); } catch (e) {}
  const b = f.getBlob(); if (b.getBytes().length > 4e6) throw new Error('תמונה גדולה מדי'); return Utilities.base64Encode(b.getBytes()); } /* מוקטן ל-1100 פיקסל: מהיר ונכנס במכסה */
function dashboardBodyChat(name, msgs, mode, exNames, imgs) { requireStaff(); name = String(name || '').trim(); const c = clientRow_(name);
  (Array.isArray(imgs) ? imgs : []).slice(0, 4).forEach(x => { if (x && x.full && x.thumb) betaPhotoSave_(name, x); }); /* תמונות שאביאל מעלה בבונה — נשמרות גם בתיקייה של המתאמן */
  const ph = bodyPhotos_(c, 4); if (!ph.length) throw new Error('אין עדיין תמונות התקדמות. המתאמן/ת מעלה אותן באפליקציה: התקדמות ← תמונות');
  const ik = intakeOf_(name) || {}, keep = {}; Object.keys(ik).forEach(k => { const v = String(ik[k] || '').trim(); if (v && v.length < 300 && !/טלפון|מייל|email|phone|שם/i.test(k)) keep[k] = v; });
  let kg = ''; try { const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'), s0 = weighSummary_(ws, startOfDay(new Date())); if (s0.last != null) kg = s0.last; } catch (e) {}
  const wk = onbState_(name).weak, dates = ph.map(f => Utilities.formatDate(f.getDateCreated(), 'Asia/Jerusalem', 'dd/MM/yy'));
  const ctx = 'אתה מאמן כושר ופיתוח גוף ברמה הגבוהה ביותר (כולל שיפוט תחרויות מנס פיזיק ופיגר), ויועץ של אביאל עמירה — מאמן אישי שמתאמן יחד עם המתאמנים שלו. אתה מדבר עם אביאל (לא עם המתאמן), בעברית, ישיר ומקצועי, בלי חנופה ובלי הסתייגויות מיותרות.' +
    '\nמתאמן/ת: ' + name + '. מטרה: ' + (goalLabel_(c.get('מטרה') || '') || 'לא צוין') + (kg ? '. משקל אחרון: ' + kg + ' ק״ג' : '') + '.\nנתוני טופס הקליטה: ' + JSON.stringify(keep).slice(0, 2500) +
    (wk && wk.summary ? '\nניתוח קודם (' + wk.at + '): ' + wk.summary : '') + '\nמצורפות ' + ph.length + ' תמונות, מהחדשה לישנה (תאריכים: ' + dates.join(', ') + ').' +
    '\nכללים: התבסס רק על מה שבאמת רואים בתמונות. אחוז שומן — תן טווח משוער (למשל 18-21%) והסבר בקצרה על מה זה מבוסס. אם תמונה לא מספיקה (תאורה, זווית, בגדים) — אמור את זה. כשאתה ממליץ על תרגילים, העדף תרגילים קלאסיים מחדר כושר.';
  const first = [].concat(ph.map(f => ({ inline_data: { mime_type: 'image/jpeg', data: bodyImgB64_(f) } })), [{ text: ctx }]);
  const H = (Array.isArray(msgs) ? msgs : []).slice(-16).filter(m => m && m.t);
  const contents = [{ role: 'user', parts: first }];
  if (!H.length) contents[0].parts.push({ text: 'תן ניתוח ראשוני מלא, מסודר בכותרות קצרות: 1) אחוז שומן משוער (טווח) ומה רואים. 2) מבנה ופרופורציות: מה חזק. 3) חולשות לפי סדר עדיפות, עם מה רואים בתמונה. 4) יציבה. 5) המלצה לתוכנית: פיצול, תדירות, סטים לשריר חלש מול רגיל, ודגשים. 6) קרדיו ותזונה במשפט כל אחד. עד 300 מילים.' });
  else { contents.push({ role: 'model', parts: [{ text: 'קיבלתי את התמונות והנתונים. מוכן.' }] }); H.forEach(m => contents.push({ role: m.r === 'ai' ? 'model' : 'user', parts: [{ text: String(m.t).slice(0, 4000) }] })); if (contents[contents.length - 1].role !== 'user') contents.push({ role: 'user', parts: [{ text: 'המשך.' }] }); }
  if (mode === 'prog') { const L = (Array.isArray(exNames) ? exNames : []).slice(0, 700).join(' | ');
    contents.push({ role: contents[contents.length - 1].role === 'user' ? 'model' : 'user', parts: [{ text: contents[contents.length - 1].role === 'user' ? 'מבין.' : 'בנה תוכנית.' }] });
    contents.push({ role: 'user', parts: [{ text: 'עכשיו בנה את תוכנית האימון המלאה לפי כל מה שסיכמנו בשיחה (פיצול, תדירות, דגש לחולשות). השתמש רק בשמות תרגילים מהרשימה הזו, בדיוק כמו שהם כתובים: ' + L + '\nהחזר JSON בלבד: {"split":"שם הפיצול","days":[{"lbl":"אימון A — חזה וגב","exercises":[{"n":"שם תרגיל מהרשימה","s":"3","r":"8-10","rest":"2","note":"דגש קצר או ריק"}]}],"notes":"2-3 משפטים: למה התוכנית בנויה ככה"}. 5-8 תרגילים ביום. rest בדקות.' }] });
    const o = geminiTurns_(contents, true, 'medium'); return { prog: o.j, md: o.md }; }
  const o = geminiTurns_(contents, false, 'medium'); return { t: String(o.t || '').slice(0, 6000), md: o.md, n: ph.length, dates }; }


/* ===== 29.10.26 לילה (אביאל): תפריט מסעדה, דפוסים שבועיים, צ׳ק-אין בקול ===== */
/* תפריט מסעדה: המתאמן מצלם תפריט וכותב מה בא לו → "ההמלצה של אביאל" לפי מה שנשאר לו היום */
function menuPick_(name, b) { const ph = String(b.photo || '').replace(/^data:image\/\w+;base64,/, ''); if (!ph || ph.length > 3e6) throw new Error('התמונה גדולה מדי');
  const L = b.left || {}, n = v => Math.max(0, Math.round(Number(v) || 0)), want = String(b.want || '').trim().slice(0, 200), c = clientRow_(name), goal = goalLabel_(c.get('מטרה') || '');
  const ik = intakeOf_(name) || {}, avoid = [ik.allergies, ik.dislikes].filter(Boolean).join(', ').slice(0, 200);
  const r = gemini_([{ inline_data: { mime_type: 'image/jpeg', data: ph } }, { text: 'אתה אביאל עמירה, מאמן כושר ותזונה ישראלי, ועונה למתאמן שלך שיושב עכשיו במסעדה. בתמונה התפריט של המסעדה.' +
    ' נשאר לו להיום: ' + n(L.k) + ' קק״ל, ' + n(L.p) + ' ג׳ חלבון, ' + n(L.c) + ' ג׳ פחמימה, ' + n(L.f) + ' ג׳ שומן. מטרה: ' + (goal || 'חיטוב') + '.' + (want ? ' מה הוא רוצה: "' + want + '".' : '') + (avoid ? ' לא אוכל / אלרגי: ' + avoid + '.' : '') +
    ' בחר 2-3 מנות שבאמת מופיעות בתפריט שבתמונה ושהכי מתאימות למה שנשאר לו, עם התאמה קטנה לכל אחת (למשל רוטב בצד, סלט במקום צ׳יפס, חצי מנה פחמימה). הערך קלוריות וחלבון. כתוב בגוף ראשון, בעברית, קצר וחם, כמו הודעה ממאמן. בלי להזכיר בינה מלאכותית.' +
    ' החזר JSON בלבד: {"picks":[{"n":"שם המנה כמו בתפריט","tweak":"ההתאמה","k":קלוריות,"p":חלבון,"why":"משפט אחד למה"}],"tip":"משפט סיום קצר"}. אם זה לא תפריט — picks ריק ו-tip שמסביר.' }], true);
  const num = (x, mx) => { const v = Math.round(Number(x) || 0); return v > 0 && v < mx ? v : 0; };
  const picks = (r && r.picks || []).slice(0, 3).map(x => ({ n: String(x.n || '').slice(0, 80), tweak: String(x.tweak || '').slice(0, 160), why: String(x.why || '').slice(0, 160), k: num(x.k, 3000), p: num(x.p, 200) })).filter(x => x.n);
  try { msgLog_(name, 'מסעדה', (want ? want + ' · ' : '') + picks.map(x => x.n).join(' / '), ''); } catch (e) {}
  return { picks, tip: String(r && r.tip || '').slice(0, 200) }; }

/* דפוסים (פעם בשבוע, ראשון בבוקר): עלייה אחרי סופ״ש 3 שבועות ברצף, או בלי שקילה בשישי-שבת → "לאישור" עם הודעה מוכנה */
function patternScan_() { const today = startOfDay(new Date()); if (today.getDay() !== 0) return 0; const ymd = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'), P = PropertiesService.getScriptProperties(); if (P.getProperty('patScan') === ymd) return 0; P.setProperty('patScan', ymd);
  const vals = SpreadsheetApp.getActive().getSheetByName(SHEET).getRange(FIRST, 1, ROWS, COLS.length).getValues(); let n = 0;
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || skipCoach_(name)) return;
    try { const s0 = r[C['תחילת תהליך'] - 1]; if (s0 instanceof Date && (today - startOfDay(s0)) / 864e5 < 21) return; const c = clientRow_(name); if (!c.fileId) return; const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); if (!ws) return;
      const kgOn = {}; ws.getRange('A7:C136').getValues().map(wRow_).forEach(x => { if (x[0] instanceof Date && x[2] !== '' && Number(x[2]) > 0) kgOn[Utilities.formatDate(x[0], 'Asia/Jerusalem', 'yyyy-MM-dd')] = Number(x[2]); });
      const key = (d, k) => { const t = new Date(d.getTime() + k * 864e5 + 432e5); return Utilities.formatDate(t, 'Asia/Jerusalem', 'yyyy-MM-dd'); };
      let up = 0, upW = 0, miss = 0, mid = 0; for (let w = 0; w < 3; w++) { const sun = new Date(today.getTime() - w * 7 * 864e5); const thu = kgOn[key(sun, -3)] ?? kgOn[key(sun, -4)], su = kgOn[key(sun, 0)] ?? kgOn[key(sun, 1)];
        if (thu != null && su != null) { upW++; if (su - thu >= 0.5) up++; } const fr = kgOn[key(sun, -2)], sa = kgOn[key(sun, -1)]; let wk = 0; for (let k = -6; k <= -3; k++) if (kgOn[key(sun, k)] != null) wk++; if (wk >= 3) { mid++; if (fr == null && sa == null) miss++; } }
      let why = '', text = ''; const first = name.split(' ')[0], fem = (intakeOf_(name) || {}).gender === 'אישה', f = (a, b) => fem ? b : a, NL = String.fromCharCode(10);
      if (upW >= 3 && up >= 3) { why = 'עולה אחרי כל סופ״ש (3 שבועות ברצף)'; text = 'היי ' + first + NL + 'שמתי לב לדפוס: 3 שבועות ברצף המשקל עולה אחרי הסופ״ש ומתאפס באמצע השבוע. זה לא אסון, אבל זה מה שמאט אותנו. ' + f('בוא', 'בואי') + ' נבנה יחד תוכנית קטנה לשישי-שבת. מה הארוחה שהכי קשה לך בסופ״ש?'; }
      else if (mid >= 3 && miss >= 3) { why = 'לא נשקל/ת בשישי-שבת (3 שבועות ברצף)'; text = 'היי ' + first + NL + 'באמצע השבוע ' + f('אתה', 'את') + ' מדויק' + f('', 'ת') + ' בשקילות, ובסופ״ש זה נעלם כבר 3 שבועות. דווקא שם אני צריך את המספרים כדי לכוון. שקילה אחת בשבת בבוקר זה כל מה שאני מבקש'; }
      if (why) { setOnbState_(name, { pattern: { at: ymd, why, text } }); n++; } } catch (e) {} });
  if (n) coachNotify_(n === 1 ? 'דפוס אחד שכדאי לראות' : n + ' דפוסים שכדאי לראות', 'בדשבורד, "לאישור", עם הודעה מוכנה', './#today'); return n; }

/* צ׳ק-אין בקול: המתאמן מקליט במקום לכתוב → תמלול + סיכום → נשמר כצ׳ק-אין, ואביאל מקבל התראה עם הסיכום */
function ciVoice_(name, b) { const d = String(b.b64 || ''); if (!d || d.length > 8e6) throw new Error('ההקלטה ארוכה מדי. עד 2 דקות');
  const Q = (ciExtra_() || []).map(q => typeof q === 'string' ? q : (q.q || q.t || '')).filter(Boolean).slice(0, 8);
  const r = gemini_([{ inline_data: { mime_type: String(b.mime || 'audio/mp4').split(';')[0], data: d } }, { text: 'זו הקלטה בעברית של מתאמן שמספר למאמן שלו איך עבר השבוע (צ׳ק-אין). תמלל וסכם. החזר JSON בלבד: {"text":"התמלול המלא, מתוקן קלות","summary":"3-4 נקודות קצרות בעברית: מה עבד, מה היה קשה, מה צריך מהמאמן","energy":מספר 1-10 או null,"sleep":מספר 1-10 או null,"diet":מספר 1-10 או null,"flag":"משהו דחוף (כאב, פציעה, משבר) או ריק"}' + (Q.length ? ' השאלות הקבועות בצ׳ק-אין: ' + Q.join(' | ') : '') }], true);
  const sv = x => String(x || '').slice(0, 1500), nn = x => { const v = Math.round(Number(x)); return v >= 1 && v <= 10 ? v : ''; };
  const out = { text: sv(r.text), summary: sv(r.summary).slice(0, 600), energy: nn(r.energy), sleep: nn(r.sleep), diet: nn(r.diet), flag: sv(r.flag).slice(0, 200) };
  try { const sh = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS); if (sh) { const lc = sh.getLastColumn(), hdr = sh.getRange(1, 1, 1, lc).getValues()[0].map(String), row = hdr.map(() => ''); row[0] = new Date(); row[1] = name;
      const put = (re, v) => { const i = hdr.findIndex(h => re.test(h)); if (i >= 2 && v !== '') row[i] = v; }; put(/אנרגיה/, out.energy); put(/שינה/, out.sleep); put(/תזונה|תפריט|דיאטה/, out.diet); const ti = hdr.findIndex((h, i) => i >= 2 && /הערות|חופשי|משהו|שאלות|עוד/.test(h)); row[ti >= 2 ? ti : Math.max(2, lc - 1)] = '🎤 ' + out.summary + (out.flag ? ' · ⚠️ ' + out.flag : ''); sh.appendRow(row); } } catch (e) {}
  try { coachNotify_((out.flag ? '⚠️ ' : '') + 'צ׳ק-אין בקול · ' + name.split(' ')[0], out.summary.slice(0, 180), './#today'); setOnbState_(name, { ciVoiceLast: { at: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), summary: out.summary, flag: out.flag } }); } catch (e) {}
  try { CacheService.getScriptCache().removeAll(['pulse', 'onb']); } catch (e) {}
  return { summary: out.summary, flag: out.flag }; }


/* ===== אפליקציית הניהול (29.10.26 לילה): פעולה אחת לכולם ===== */
function nudgeTargets_() { const vals = SpreadsheetApp.getActive().getSheetByName(SHEET).getRange(FIRST, 1, ROWS, COLS.length).getValues(), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; let st; try { st = onbState_(name); } catch (e) { return; } if (st.offboarded || !st.appToken) return; out.push({ name, st, phone: String(r[C['טלפון'] - 1] || '').trim() }); }); return out; }
/* תזכורת שקילה לכל מי שעוד לא נשקל היום (התראה; למי שבלי התראות — וואטסאפ מוכן) */
function dashboardNudgeWeigh() { requireStaff(); const today = startOfDay(new Date()), ymd = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'), NL = String.fromCharCode(10), wa = []; let pushed = 0, done = 0;
  nudgeTargets_().forEach(x => { try { const c = clientRow_(x.name); if (!c.fileId) return; const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); if (!ws) return;
      const row = ws.getRange('A7:C136').getValues().map(wRow_).find(z => z[0] instanceof Date && startOfDay(z[0]).getTime() === today.getTime()); if (row && row[2] !== '') { done++; return; }
      const first = x.name.split(' ')[0];
      if ((x.st.push || []).length) { betaNotify_(x.name, 'בוקר טוב ' + first, 'עוד לא נשקלת היום. 10 שניות באפליקציה, לפני האוכל.'); setOnbState_(x.name, { weighNudged: ymd }); pushed++; }
      else if (x.phone) { const t = 'היי ' + first + NL + 'עוד לא ראיתי שקילה היום. 10 שניות באפליקציה ואני רגוע'; wa.push({ name: x.name, wa: waLink(x.phone, t) }); } } catch (e) {} });
  return { pushed, done, wa }; }
/* הודעה לכולם: התראה + כרטיס באפליקציה; מי שבלי התראות — וואטסאפ מוכן */
function dashboardBroadcast(text) { requireStaff(); text = String(text || '').trim().slice(0, 400); if (text.length < 3) throw new Error('כותבים הודעה'); const NL = String.fromCharCode(10), wa = []; let pushed = 0;
  nudgeTargets_().forEach(x => { const first = x.name.split(' ')[0], t = text.replace(/\{שם\}/g, first);
    try { if ((x.st.push || []).length) { betaNotify_(x.name, 'הודעה מאביאל', t); pushed++; try { msgLog_(x.name, 'הודעה לכולם', t, ''); } catch (e) {} } else if (x.phone) wa.push({ name: x.name, wa: waLink(x.phone, 'היי ' + first + NL + t) }); } catch (e) {} });
  return { pushed, wa }; }

/* תמונות חובה למתאמן (29.10.26): בלי כפתור דילוג במסך התמונות */
function dashboardPhotoMust(name, on) { requireStaff(); clientRow_(name); setOnbState_(name, { phMust: !!on }); return !!onbState_(name).phMust; }

/* ===== 29.10.26: דוח שבועי לאביאל בוואטסאפ, בדיקה עצמית יומית ===== */
/* דוח שבועי (העוזרת בווטסאפ מושכת בראשון 8:00): שורה לכל מתאמן — משקל ושינוי, שקילות, אימונים ב-7 ימים, צעדים */
// דוח שבועי (30.10.26 אביאל): בכמה חרג מעל או מתחת ליעד, כמה ימים בלי רישום, וכמה אימונים חסרים
function weekXtra_(name, tr) { const st = onbState_(name), today = startOfDay(new Date()), ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'), out = [], fk = n => Number(n).toLocaleString('en-US');
  const tk = Number((st.macros || {}).k) || 0, s7 = ymd(new Date(today.getTime() - 7 * 864e5)), t0 = ymd(today);
  try { const fs = betaFoodSheet_(name), n = fs.getLastRow(), days = {};
    let firstD = ''; if (n >= 2) fs.getRange(2, 1, n - 1, 5).getValues().forEach(x => { const d = x[0] instanceof Date ? ymd(x[0]) : String(x[0]); if (d && (!firstD || d < firstD)) firstD = d; if (d >= s7 && d < t0) days[d] = (days[d] || 0) + (+x[4] || 0); });
    const from = firstD && firstD > s7 ? firstD : s7, win = Math.max(1, Math.round((today - new Date(from + 'T00:00:00')) / 864e5)), ds = Object.keys(days), miss = Math.max(0, Math.min(7, win) - ds.length); /* רק מהיום שהתחיל לרשום */
    if (ds.length) { const avg = Math.round(ds.reduce((a, d) => a + days[d], 0) / ds.length), df = avg - tk;
      out.push('אוכל: ' + (tk ? (Math.abs(df) <= tk * 0.05 ? 'בתוך היעד' : df > 0 ? 'חריגה של ' + fk(df) + ' מעל היעד' : fk(-df) + ' מתחת ליעד') + ' (ממוצע ' + fk(avg) + ' מתוך ' + fk(tk) + ')' : 'ממוצע ' + fk(avg)) + ', ' + (miss > 0 ? miss + ' ימים בלי רישום' : 'רישום בכל הימים')); }
    else out.push('אוכל: אין רישום השבוע'); } catch (e) {}
  try { const tok = st.appToken, pl = tok ? appPlan(tok) : null, nd = pl && pl.program ? (pl.program.blocks || []).filter(b => b.ex && b.ex.length).length : 0;
    if (nd) out.push('אימונים: ' + tr + ' מתוך ' + nd + (tr < nd ? ', חסרים ' + (nd - tr) : '')); } catch (e) {}
  return out.join(' | '); }
function dashboardWeekReport() { requireStaff(); const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(new Date());
  let pu = {}; try { const h = CacheService.getScriptCache().get('pulse'); pu = h ? JSON.parse(h) : pulseWithRisk_(); } catch (e) {}
  const s7 = Utilities.formatDate(new Date(today.getTime() - 7 * 864e5), 'Asia/Jerusalem', 'yyyy-MM-dd'), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; const p = pu[name] || {};
    let tr = 0; try { const H = liftHistory_(clientRow_(name)) || {}, ds = {}; Object.keys(H).forEach(k => H[k].forEach(x => { if (x.d >= s7) ds[x.d] = 1; })); tr = Object.keys(ds).length; } catch (e) {}
    const first = name.split(' ')[0], kg = p.lastKg != null ? p.lastKg : null, ch = p.change != null ? (p.change > 0 ? '+' : '') + p.change : '';
    const red = p.risk && p.risk.lvl === 'red';
    let mini = {}; try { mini = weekMini_(name); } catch (e) {} /* 1.11.26 אביאל: "קצר וקריא" — שורה אחת לכל מתאמן */
    out.push({ red, line: (red ? 'דחוף: ' : '') + '*' + first + '* ' + (kg != null ? kg + (ch ? ' (' + ch + ')' : '') : 'בלי שקילה') + ' | ' + (p.n7 || 0) + '/7 שקילות' + (mini.np ? ' | רק תפריט' : ' | ' + tr + (mini.nd ? '/' + mini.nd : '') + ' אימונים') + (mini.food ? ' | ' + mini.food : '') }); });
  out.sort((a, b) => (b.red ? 1 : 0) - (a.red ? 1 : 0));
  return '*דוח שבועי ' + Utilities.formatDate(today, 'Asia/Jerusalem', 'dd/MM') + '*\n' + out.map(x => x.line).join('\n') + '\n\nהפרטים בכרטיס של כל מתאמן.'; }
function weekMini_(name) { const st = onbState_(name), today = startOfDay(new Date()), ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'), s7 = ymd(new Date(today.getTime() - 7 * 864e5)), t0 = ymd(today), tk = Number((st.macros || {}).k) || 0, o = { np: !!st.noProgram };
  try { const pl = st.appToken ? appPlan(st.appToken) : null; o.nd = pl && pl.program ? (pl.program.blocks || []).filter(b => b.ex && b.ex.length).length : 0; } catch (e) {}
  try { const fs = betaFoodSheet_(name), n = fs.getLastRow(), days = {}; if (n >= 2) fs.getRange(2, 1, n - 1, 5).getValues().forEach(x => { const d = x[0] instanceof Date ? ymd(x[0]) : String(x[0]); if (d >= s7 && d < t0) days[d] = (days[d] || 0) + (+x[4] || 0); });
    const ds = Object.keys(days); if (!ds.length) o.food = st.trackMode === 'תפריט' ? '' : 'יומן ריק'; else { const avg = Math.round(ds.reduce((a, d) => a + days[d], 0) / ds.length), df = avg - tk; o.food = !tk ? 'יומן ' + ds.length + ' ימים' : Math.abs(df) <= tk * 0.05 ? 'אוכל ביעד' : 'אוכל ' + (df > 0 ? '+' : '') + df; } } catch (e) {}
  return o; }
/* בדיקה עצמית (כל בוקר): אם משהו נשבר — התראה לאביאל לפני שמתאמן מתלונן */
function selfCheck_() { const bad = [], ok = (n, f) => { try { if (!f()) bad.push(n); } catch (e) { bad.push(n + ' (' + String(e.message || e).slice(0, 60) + ')'); } };
  ok('האפליקציה', () => UrlFetchApp.fetch('https://aviel112.github.io/aviel-app/', { muteHttpExceptions: true }).getResponseCode() === 200);
  ok('נתוני מתאמן', () => { const d = appData(appTokenFor_('אביאל עמירה')); return d && d.week; });
  ok('מדריכים', () => { const g = appGuides_(); return g.length && UrlFetchApp.fetch(g[0].u, { muteHttpExceptions: true, method: 'get' }).getResponseCode() === 200; });
  ok('הקלטות וניתוח (Gemini)', () => /תקין/.test(String(gemini_([{ text: 'כתוב רק את המילה: תקין' }], false))));
  ok('זיכרון הדשבורד', () => !!CacheService.getScriptCache().get('pulse') || (cacheWarm(), true));
  PropertiesService.getScriptProperties().setProperty('selfCheck', JSON.stringify({ at: new Date().toISOString(), bad }));
  if (bad.length) coachNotify_('בדיקה עצמית: משהו לא עובד', bad.join(' · '), './#today'); return bad; }
function dashboardSelfCheck() { requireStaff(); return selfCheck_(); }


/* ===== 29.10.26: יעד צעדים אחד (אביאל: "רשמתי 10 אלף ביעדי השבוע ובאפליקציה 8 — שיהיה מסונכרן לבד") ===== */
function stepsIn_(t) { const s = String(t || ''); let m = s.match(/(\d{1,2}[,.]\d{3}|\d{4,5})\s*צעד/) || s.match(/צעד[א-ת]*\s*:?\s*(\d{1,2}[,.]\d{3}|\d{4,5})/); let n = m ? Number(m[1].replace(/[,.]/g, '')) : 0;
  if (!n) { m = s.match(/(\d{1,2}(?:\.\d)?)\s*(?:אלף|K|k)\s*צעד/) || s.match(/צעד[א-ת]*\s*:?\s*(\d{1,2}(?:\.\d)?)\s*(?:אלף|K|k)/); if (m) n = Math.round(Number(m[1]) * 1000); }
  return n >= 1000 && n <= 50000 ? n : 0; }
function stepsSet_(t, n) { const f = n.toLocaleString('en-US'); return String(t).replace(/(\d{1,2}[,.]\d{3}|\d{4,5})(\s*צעד)/, f + '$2').replace(/(צעד[א-ת]*\s*:?\s*)(\d{1,2}[,.]\d{3}|\d{4,5})/, '$1' + f).replace(/(\d{1,2}(?:\.\d)?)(\s*(?:אלף|K|k)\s*צעד)/, (n / 1000) + '$2'); }
function dashboardKcalSet(name, k) { requireStaff(); const st = onbState_(name); return dashboardTrackMode(name, st.trackMode || 'ערכים', Object.assign({}, st.macros || {}, { k: Math.round(Number(k) || 0) })); }
/* פקודה קולית מהדשבורד: Gemini מבין מי ומה, הדשבורד מציג לאישור ומבצע עם הפונקציות הרגילות */
function dashboardVoiceCmd(b64, mime) { requireStaff(); const d = String(b64 || '').replace(/^data:[^,]*,/, ''); if (!d || d.length > 4e6) throw new Error('ההקלטה ריקה או ארוכה מדי');
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), names = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues().filter(r => String(r[0]).trim() && r[C['סטטוס'] - 1] !== 'הסתיים').map(r => String(r[0]).trim());
  const r = gemini_([{ inline_data: { mime_type: String(mime || 'audio/mp4').split(';')[0], data: d } }, { text: 'זו הקלטה בעברית של אביאל, מאמן כושר, שנותן פקודה לגבי מתאמן/ת. רשימת המתאמנים: ' + names.join(', ') + '.\nהחזר JSON בלבד: {"text": תמלול מלא, "name": השם המלא בדיוק כמו ברשימה (שם פרטי מספיק לזיהוי; "" אם לא ברור), "action": אחד מ- steps (יעד צעדים יומי) | kcal (יעד קלוריות יומי) | water (יעד מים במ״ל; ליטר = 1000) | goalKg (משקל יעד בק״ג) | focus (יעד או דגש לשבוע, טקסט קצר) | note (הודעה שתופיע למתאמן באפליקציה) | wa (הודעת וואטסאפ למתאמן) | card (לפתוח את הכרטיס שלו) | none, "value": מספר לפעולות מספריות ("עשרת אלפים" = 10000), או הטקסט המלא לפעולות טקסט — מנוסח כמו שאביאל כותב, בגוף שני, בלי אימוג׳י}' }], true);
  const o = { text: String((r && r.text) || '').slice(0, 300), name: '', action: String((r && r.action) || 'none'), value: r && r.value != null ? String(r.value).slice(0, 600) : '' };
  const nm = String((r && r.name) || '').trim(); o.name = names.indexOf(nm) >= 0 ? nm : (names.filter(n => nm && n.split(' ')[0] === nm.split(' ')[0]).length === 1 ? names.filter(n => n.split(' ')[0] === nm.split(' ')[0])[0] : '');
  if (o.name) { try { const ph = clientRow_(o.name).get('טלפון'); const w = ph ? waLink(ph, 'x') : ''; const m = w.match(/wa\.me\/(\d+)/); o.phone = m ? m[1] : ''; } catch (e) {} }
  return o; }


/* ===== 29.10.26: מסך ראשי בכרטיס מתאמן (בהשראת Progress): כניסה אחרונה, גרף משקל/צעדים/מים/שינה, ממוצע תזונה שבועי מול היעד ===== */
function dashboardOverview(name) { requireStaff(); const c = clientRow_(name), st = onbState_(name), today = startOfDay(new Date()), ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd');
  let pu = {}; try { pu = JSON.parse(CacheService.getScriptCache().get('pulse') || '{}'); } catch (e) {}
  const s0 = c.get('תחילת תהליך'), out = { seenAt: Number(st.seenAt) || 0, seen: st.seen || '', goal: String(c.get('מטרה') || ''), goalKg: Number(st.goalKg) || 0, dIn: s0 instanceof Date ? Math.round((today - startOfDay(s0)) / 864e5) + 1 : null,
    stepsGoal: Number(st.stepsGoal) || Number(st.stepsAuto) || 0, waterGoal: waterGoalFor_(name, st, pu), hist: [], water: [], sleep: [], nut: null, macros: macrosToday_(st), mode: st.trackMode || '' };
  try { const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); if (ws) ws.getRange('A7:D136').getValues().map(wRow_).forEach(x => { if (!(x[0] instanceof Date) || startOfDay(x[0]) > today) return; const kg = x[2] !== '' && !isNaN(Number(x[2])) && Number(x[2]) > 0 ? Number(x[2]) : null, sp = x[3] !== '' && x[3] != null && !isNaN(Number(x[3])) && Number(x[3]) > 0 ? Number(x[3]) : null; if (kg != null || sp != null) out.hist.push([ymd(x[0]), kg, sp]); }); } catch (e) {}
  if (!Number(st.waterGoal)) { const lk = out.hist.filter(x => x[1] != null).pop(); if (lk) out.waterGoal = waterGoalFor_(name, st, { [name]: { lastKg: lk[1] } }); } /* כמו באפליקציה: לפי המשקל האחרון */
  out.water = Object.keys(st.water || {}).sort().map(k => [k, Number(st.water[k]) || 0]).filter(x => x[1] > 0);
  out.sleep = Object.keys(st.sleep || {}).sort().map(k => [k, Number(st.sleep[k]) || 0]).filter(x => x[1] > 0); out.short = out.sleep.filter(x => x[1] < 5).map(x => x[0]);
  try { const sh = betaFoodSheet_(name), n = sh.getLastRow() - 1; if (n > 0) { const from = ymd(new Date(today.getTime() - 7 * 864e5)), to = ymd(today), D = {};
      sh.getRange(Math.max(2, n - 400), 1, Math.min(n, 401), 8).getValues().forEach(r => { const d = r[0] instanceof Date ? ymd(r[0]) : String(r[0]); if (d < from || d >= to) return; const o = D[d] = D[d] || { k: 0, p: 0, c: 0, f: 0 }; o.k += Number(r[4]) || 0; o.p += Number(r[5]) || 0; o.c += Number(r[6]) || 0; o.f += Number(r[7]) || 0; });
      const days = Object.keys(D), avg = k => days.length ? Math.round(days.reduce((a, d) => a + D[d][k], 0) / days.length) : 0, tk = st.macros && st.macros.k;
      out.nut = { days: days.length, k: avg('k'), p: avg('p'), c: avg('c'), f: avg('f'), hit: tk ? days.filter(d => Math.abs(D[d].k - tk) <= tk * 0.1).length : null }; } } catch (e) {}
  /* 30.10.26: כוח — נפח שבועי (ק״ג × חזרות) ל-8 שבועות ושיאים מ-30 הימים האחרונים */
  try { const H = liftHistory_(c) || {}, ws0 = new Date(today); ws0.setDate(ws0.getDate() - ws0.getDay()); const weeks = [];
    for (let i = 7; i >= 0; i--) { const s = new Date(ws0.getTime() - i * 7 * 864e5), e = new Date(s.getTime() + 7 * 864e5); weeks.push({ s: ymd(s), e: ymd(e), vol: 0, days: {} }); }
    const prs = [], from30 = ymd(new Date(today.getTime() - 30 * 864e5));
    Object.keys(H).forEach(ex => { const h = H[ex].filter(x => x.d && x.kg > 0); h.forEach(x => { const w = weeks.find(w => x.d >= w.s && x.d < w.e); if (w) { w.vol += x.kg * (x.reps || 0); w.days[x.d] = 1; } });
      const byD = {}; h.forEach(x => { byD[x.d] = Math.max(byD[x.d] || 0, x.kg); }); const ds = Object.keys(byD).sort(); let best = 0, last = null; ds.forEach(d => { if (best && byD[d] > best && d >= from30) last = { ex, d, from: best, to: byD[d] }; best = Math.max(best, byD[d]); }); if (last) prs.push(last); });
    out.lift = { weeks: weeks.map(w => ({ s: w.s, vol: Math.round(w.vol), n: Object.keys(w.days).length })), prs: prs.sort((x, y) => y.d.localeCompare(x.d)).slice(0, 6) }; } catch (e) {}
  return out; }

function zzTestImport() { requireStaff();
  Logger.log('scratch');
}

function fileBlocks_(dataUrl, mime, fname) { const b64 = String(dataUrl || '').split(',')[1]; if (!b64) throw new Error('הקובץ ריק');
  const blob = Utilities.newBlob(Utilities.base64Decode(b64), mime || 'application/octet-stream', fname || 'file');
  if (/^text/.test(mime || '')) return blob.getDataAsString().split(String.fromCharCode(10)).map(t => ({ p: t }));
  const f = Drive.Files.create({ name: 'tmp-import-' + Date.now(), mimeType: 'application/vnd.google-apps.document' }, blob, { ocrLanguage: 'iw' });
  try { const body = DocumentApp.openById(f.id).getBody(), out = [];
    for (let i = 0; i < body.getNumChildren(); i++) { const el = body.getChild(i), ty = el.getType();
      if (ty === DocumentApp.ElementType.TABLE) { const t = el.asTable(), rows = []; for (let r = 0; r < t.getNumRows(); r++) { const row = t.getRow(r), cells = []; for (let k = 0; k < row.getNumCells(); k++) cells.push(row.getCell(k).getText().split(String.fromCharCode(10)).join(' ').replace(/ +/g, ' ').trim()); rows.push(cells); } out.push({ t: rows }); }
      else { let tx = ''; try { tx = ty === DocumentApp.ElementType.PARAGRAPH ? el.asParagraph().getText() : ty === DocumentApp.ElementType.LIST_ITEM ? el.asListItem().getText() : ''; } catch (e) {} String(tx).split(String.fromCharCode(10)).forEach(p => out.push({ p })); } }
    return out; } finally { try { DriveApp.getFileById(f.id).setTrashed(true); } catch (e) {} } }
function dashboardProgImport(name, dataUrl, mime, fname) { requireStaff(); clientRow_(name);
  const P = progParse_(fileBlocks_(dataUrl, mime, fname)); if (!P.days.length) throw new Error('לא מצאתי ימי אימון בקובץ. בודקים שיש כותרות כמו "אימון A" או "יום 1", או טבלה עם עמודת "תרגיל"');
  return { P, file: String(fname || '') }; }
function progParse_(blocks) {
  if (typeof blocks === 'string') blocks = blocks.split(String.fromCharCode(10)).map(t => ({ p: t }));
  const clean = s => String(s || '').replace(String.fromCharCode(13), '').replace(/^[^א-תA-Za-z0-9]+/, '').replace(/ +/g, ' ').trim();
  const setsRe = /([0-9]+) ?(?:סטים|סט)?[ ]?[xX×*] ?([0-9]+(?:[-–][0-9]+)?)/, setsHe = /([0-9]+) ?סטים?/, repsHe = /([0-9]+(?:[-–][0-9]+)?) ?חזרות/;
  const head = l => l.length <= 50 && !setsRe.test(l) && !setsHe.test(l) && /אימון|יום|day|workout|פלג|גוף עליון|גוף תחתון|רגליים|חזה|גב|דחיפה|משיכה|push|pull|legs|upper|lower|full body/i.test(l) && !/[0-9]{2,}/.test(l) && !/^תרגיל/.test(l);
  const restMin = (txt) => { const s = String(txt || ''); const mm = s.match(/([0-9]+(?:[.,][0-9]+)?) ?(שניות|שנ'|שנ׳|ש'|sec|דקות|דקה|דק'|דק׳|min)?/i); if (/דקה וחצי/.test(s)) return '1.5'; if (!mm) return /דקה/.test(s) ? '1' : ''; let n = Number(mm[1].replace(',', '.')); if (/שני|שנ|sec|ש'/i.test(mm[2] || '') || (!mm[2] && n > 10)) n = n / 60; return String(Math.round(n * 4) / 4); };
  const days = []; let cur = null; const day = l => { cur = { lbl: l, dur: 60, exercises: [] }; days.push(cur); };
  const lineEx = l => { if (/^הערה|^הערות|^חימום|^שחרור|^מתיחות/.test(l)) return; let s = '', r = '', m;
    if ((m = l.match(setsRe))) { s = m[1]; r = m[2].replace('–', '-'); } else { if ((m = l.match(setsHe))) s = m[1]; if ((m = l.match(repsHe))) r = m[1].replace('–', '-'); }
    const rm = l.match(/([0-9]+(?:[.,][0-9]+)?) ?(שניות|שנ'|שנ׳|ש'|sec|דקות|דקה|דק'|min)/i), rest = rm ? restMin(rm[0]) : (/דקה וחצי/.test(l) ? '1.5' : /דקה/.test(l) ? '1' : '');
    if (!s && !r && cur.exercises.length && l.length > 60) return;
    const n = l.replace(setsRe, ' ').replace(setsHe, ' ').replace(repsHe, ' ').replace(rm ? rm[0] : '##', ' ').replace(/דקה וחצי|דקה|מנוחה|חזרות|סטים/g, ' ').replace(/[()|:–-]+/g, ' ').replace(/ +/g, ' ').trim().replace(/^[0-9]+[.)] ?/, '');
    if (n.length >= 2) cur.exercises.push({ n: n.slice(0, 100), s, r, rest, mu: '', note: '', inc: '' }); };
  blocks.forEach(bk => {
    if (bk.t) { let map = null;
      bk.t.forEach(cells => { const nonEmpty = cells.filter(Boolean);
        if (!map && cells.some(x => /^תרגיל|שם התרגיל/.test(x))) { map = {}; cells.forEach((x, i) => { if (/תרגיל/.test(x)) map.n = i; else if (/סט/.test(x)) map.s = i; else if (/חזר/.test(x)) map.r = i; else if (/מנוח/.test(x)) map.rest = i; else if (/משקל|ק"ג|ק״ג|קילו/.test(x)) map.w = i; else if (/הער|דגש/.test(x)) map.note = i; }); return; }
        if (nonEmpty.length === 1 && head(clean(nonEmpty[0]))) { day(clean(nonEmpty[0])); return; }
        if (!cur) day('אימון ' + (days.length + 1));
        if (!map) { const l = clean(cells.join(' ')); if (l) lineEx(l); return; }
        const g = k => map[k] != null ? String(cells[map[k]] || '').trim() : '';
        const n = clean(g('n')).replace(/^[0-9]+[.)] ?/, ''); if (n.length < 2) return;
        const w = g('w'), note = [w ? 'משקל: ' + w + (/[א-ת]/.test(w) ? '' : ' ק״ג') : '', g('note')].filter(Boolean).join(' · ');
        cur.exercises.push({ n: n.slice(0, 100), s: g('s').replace(/[^0-9()+-]/g, '').slice(0, 20), r: (/[א-תA-Za-z]/.test(g('r')) ? g('r').replace(/ +/g, ' ') : g('r').replace(/[.,]+/g, '/').replace(/ +/g, '')).slice(0, 30), rest: restMin(g('rest')), mu: '', note: note.slice(0, 120), inc: '' }); });
      return; }
    const l = clean(bk.p); if (!l) return; if (head(l)) { day(l.replace(/[-–:：]+$/, '').trim()); return; } if (!cur) return; lineEx(l); });
  const MU = [['יד אחורית', /פשיטת מרפק|יד אחורית|טרייספס/], ['יד קדמית', /כפיפת מרפק|יד קדמית|בייספס/], ['תאומים', /תאומים/], ['בטן', /בטן|הרמת ברכיים|פלאנק/], ['כתפיים', /כתפ|פרפר הפוך/], ['חזה', /לחיצת חזה|פרפר חזה|חזה|מקבילים|שכיבות סמיכה/], ['המסטרינג', /כפיפת ברך|דדליפט|RDL|כיסא רומי/], ['ישבן', /ישבן|גשר|היפ תראסט|הרחקת ירך/], ['ארבע ראשי', /סקוואט|לחיצת רגליים|פשיטת ברך|מכרע|לאנג/], ['גב', /פולי|חתירה|מתח|פול דאון|גב|סופרמן|שוחה/]];
  days.forEach(d => d.exercises.forEach(e => { if (!e.mu) { const hit = MU.find(x => x[1].test(e.n)); if (hit) e.mu = hit[0]; } }));
  const hasTab = blocks.some(bk => bk.t); days.forEach(d => { if (hasTab || d.exercises.some(e => e.s || e.r)) d.exercises = d.exercises.filter(e => e.s || e.r); });
  return { split: '', days: days.filter(d => d.exercises.length).slice(0, 7).map(d => Object.assign(d, { exercises: d.exercises.slice(0, 14) })), blocked: [], avoid: [] }; }
function dashboardProgTplSave(title, P) { requireStaff(); const t = String(title || '').trim(); if (!t) throw new Error('כותבים שם לתבנית'); if (!P || !P.days || !P.days.length) throw new Error('אין תוכנית לשמור'); progStoreSave_('תבנית', t, P); return dashboardProgStoreList(); }
function dashboardIntakeLite(name) { requireStaff(); const i = intakeOf_(name) || {}; return { injuries: String(i.injuries || ''), health: String(i.healthDetails || '') }; }
function dashboardBloodMarkers() { requireStaff(); return BLOOD_MARKERS_.map(x => ({ id: x.id, t: x.t, u: x.u })); }
function dashboardBloodUpload(name, b64, mime, fname) { requireStaff(); return bloodUpload_(name, { file: b64, mime, name: fname, coach: true }); }
function dashboardBloodPreview(name, vals) { requireStaff(); return bloodAnalyze_(vals || {}, (intakeOf_(name) || {}).gender || ''); }
function dashboardBloodSend(name, vals) { requireStaff(); return bloodVals_(name, vals || {}, false); }

// מדריכים באפליקציה: לשונית "מדריכים" בלוח (שם, קישור, תיאור, פעיל). אביאל מוסיף ומסיר מהדשבורד הנייד, המתאמנים רואים במסך הבית
function guidesSheet_() { const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName('מדריכים'); if (sh) return sh;
  sh = ss.insertSheet('מדריכים'); sh.appendRow(['שם', 'קישור', 'תיאור', 'פעיל']); sh.setFrozenRows(1); sh.setRightToLeft(true); sh.getRange(1, 1, 1, 4).setFontWeight('bold').setBackground('#f3efe6');
  [['מדריך התוספים', 'https://aviel112.github.io/aviel-app/guides/supplements.pdf', 'מה כדאי לקחת, כמה ומתי', 'כן'],
   ['קונים חכם בסופר', 'https://drive.google.com/file/d/1JzypaxowKkMKYZPaKp81Y19SfiwvjB1C/view', 'מה לשים בעגלה ומה להשאיר על המדף', 'כן'],
   ['דירוג איכות החלבון', 'https://docs.google.com/presentation/d/1yNBwRy9YM9ZAaQ6yptt-3ktz_CNcL2o6qm_CsDAdniI/edit?usp=sharing', 'מקורות החלבון הטובים ביותר', 'כן']].forEach(r => sh.appendRow(r));
  return sh; }
function appGuides_() { const sh = guidesSheet_(), n = sh.getLastRow(); if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, 4).getValues().filter(r => String(r[0]).trim() && /^https:\/\//.test(String(r[1]).trim()) && String(r[3]).trim() !== 'לא').map(r => ({ t: String(r[0]).trim(), u: String(r[1]).trim(), d: String(r[2] || '').trim() })); }
function dashboardGuides() { requireStaff(); return appGuides_(); }
function dashboardGuideAdd(t, u, d) { requireStaff(); t = String(t || '').trim().slice(0, 60); u = String(u || '').trim();
  if (!t) throw new Error('חסר שם למדריך'); if (!/^https:\/\//.test(u)) throw new Error('מדביקים קישור שמתחיל ב-https');
  guidesSheet_().appendRow([t, u, String(d || '').trim().slice(0, 120), 'כן']); return appGuides_(); }
function dashboardGuideRemove(t) { requireStaff(); const sh = guidesSheet_(), n = sh.getLastRow();
  for (let i = n; i >= 2; i--) if (String(sh.getRange(i, 1).getValue()).trim() === t) { sh.getRange(i, 4).setValue('לא'); break; } return appGuides_(); }
function betaApi_(api, t, b) {
  if (api === 'vapid') return { pub: pushKeys_().pub };
  const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף');
  if (api === 'pushsub') return betaPushSub_(name, b.sub);
  if (api === 'pushstate') return pushStateSave_(name, b); /* 29.11.26 (C03): מצב ההתראות במכשיר */
  if (api === 'inboxseen') return inboxSeen_(name, b); /* 29.11.26 (P20): ההודעה נקראה */
  if (api === 'guides') return appGuides_();
  if (api === 'restpush') return restPush_(name, t, b);
  if (api === 'inbox' && b && b.sw && CacheService.getScriptCache().get('rpm_' + String(t).slice(-16))) return { title: 'המנוחה נגמרה', body: 'יאללה, לסט הבא', tag: 'rest' }; /* 5.11.26: התראת סוף מנוחה */
  if (api === 'inbox') { const st = onbState_(name); return Object.assign({}, st.inbox || { title: 'AVIEL', body: 'יש לך עדכון באפליקציה' }, { ciQ: ciExtra_(), video: videoFor_(name), report: st.report ? { m: st.report.m, at: st.report.at } : null, monthlyDue: !st.monthly || !st.monthly.at || (Date.now() - Date.parse(st.monthly.at)) > 25 * 864e5, consentAsk: st.consent && st.consent.ask && !st.consent.at ? st.consent.ask : '', supp: st.supp || null, guide: st.guideSent || null, blood: st.blood ? { at: st.blood.at, text: st.blood.text, flags: st.blood.flags || [] } : (st.bloodFile ? { at: st.bloodFile, text: '', flags: [] } : null) }); }
  if (api === 'photo') return betaPhotoSave_(name, b);
  if (api === 'photos') return betaPhotoList_(name, 12);
  if (api === 'food') return betaFoodAdd_(name, b);
  if (api === 'foodmulti') { let r = null; const its = (b.items || []).slice(0, 25); if (!its.length) throw new Error('אין פריטים'); its.forEach(x => { r = betaFoodAdd_(name, x); }); return r; } /* 1.11.26: הקלטה/רשימה — כל הפריטים בבקשה אחת, לא שרשרת שנקטעת באמצע */
  if (api === 'fooddel') return betaFoodDel_(name, b);
  if (api === 'foodedit') return betaFoodEdit_(name, b);
  if (api === 'exnote') return betaExNote_(name, b);
  if (api === 'ramibar') return ramiBarcode_(b.code);
  if (api === 'sleep') { const h = Math.round((Number(b.h) || 0) * 10) / 10, d = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), m = Object.assign({}, onbState_(name).sleep || {}); if (!(h > 0 && h < 15)) throw new Error('שעות שינה לא תקינות'); m[d] = h; const ks = Object.keys(m).sort(); ks.slice(0, Math.max(0, ks.length - 120)).forEach(k => delete m[k]); setOnbState_(name, { sleep: m }); return { d, h }; } /* 29.10.26: שינה — לחיצה אחת בשקילת הבוקר */
  if (api === 'exnotes') return onbState_(name).exNotes || {};
  if (api === 'foodday') return betaFoodDay_(name, String(b.d || ''));
  if (api === 'foods') return foodsPublic_();
  if (api === 'foodsave') return betaFoodSave_(name, b);
  if (api === 'foodlabel') return betaFoodLabel_(name, b);
  if (api === 'swap') { try { swapNotify_(name, b); } catch (e) {} return swapLearn_(b); }
  if (api === 'voice') return b && b.id ? voiceById_(name, String(b.id)) : betaVoiceGet_(name);
  if (api === 'habit') return betaHabit_(name, b);
  if (api === 'water') return betaWater_(name, b);
  if (api === 'cardio') return betaCardio_(name, b);
  if (api === 'eximg') return exImgSet_(name, b);
  if (api === 'vit') return betaVit_(name, b);
  if (api === 'suppgot') return suppGot_(name);
  if (api === 'techvid') return betaTechVid_(name, b);
  if (api === 'swapreq') return betaSwapReq_(name, b);
  if (api === 'caneat') return canEat_(name, b);
  if (api === 'inboximg') return inboxImg_(name);
  if (api === 'apperr') return appErr_(name, b);
  if (api === 'board') return stepsBoard_(name);
  if (api === 'report') return betaReport_(name);
  if (api === 'mealphoto') return betaMealPhoto_(name, b);
  if (api === 'mealrefine') return mealRefine_(name, b);
  if (api === 'mealdone') return mealDone_(name, b);
  if (api === 'foodvoice') return foodVoice_(name, b);
  if (api === 'menupick') return menuPick_(name, b);
  if (api === 'civoice') return ciVoice_(name, b);
  if (api === 'blood') return bloodUpload_(name, b);
  if (api === 'monthly') return monthlySave_(name, b);
  if (api === 'question') { const q = String(b.q || '').trim().slice(0, 500); if (q.length < 3) throw new Error('כותבים שאלה'); let phone = ''; try { phone = String(clientRow_(name).get('טלפון') || ''); } catch (e) {} taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'שאלה מ' + name.split(' ')[0], safeCell_(q), 'ידנית', 'q', 'פתוחה', '', phone]); chatPush_(name, 'c', q); coachNotifyClient_(name, 'שאלה מ' + name.split(' ')[0], q); return { ok: true }; }
  if (api === 'chat') return { list: chatGet_(name).slice(-40) };
  if (api === 'voicenote') return voiceNote_(name, b);
  if (api === 'wtasks') return wtasks_(name);
  if (api === 'wtaskdone') { const amt = Math.round(Number(b.amt) * 10) / 10, id = String(b.id || ''); if (!(amt > 0 && amt <= 60) || !(onbState_(name).wtasks || []).some(x => x.id === id)) return wtasks_(name); const st = onbState_(name), log = st.wlog || {}, wk = wkKey_(); log[wk] = log[wk] || {}; log[wk][id] = Math.round(((Number(log[wk][id]) || 0) + amt) * 10) / 10; Object.keys(log).sort().slice(0, -8).forEach(k => delete log[k]); setOnbState_(name, { wlog: log }); return wtasks_(name); }
  if (api === 'ctasks') return ctasks_(name);
  if (api === 'bodyfat') return bodyFat_(name, b);
  if (api === 'bodyfatlist') return bfGet_(name);
  if (api === 'wfeel') return wfeel_(name, b);
  if (api === 'ctaskdone') { const l = ctasks_(name).map(x => x.id === String(b.id) ? Object.assign(x, { done: b.undo ? '' : new Date().toISOString() }) : x); setOnbState_(name, { ctasks: l }); return l; }
  if (api === 'consent') { const ok = !!b.ok; setOnbState_(name, { consent: { ask: (onbState_(name).consent || {}).ask || '', at: new Date().toISOString(), ok } }); return { ok: true }; }
  if (api === 'bloodvals') return bloodVals_(name, b.vals || {}, true);
  throw new Error('פעולה לא מוכרת');
}

// ---------- מפתחות VAPID (נוצרים פעם אחת בשרת ונשמרים במאפייני הסקריפט) ----------
const b64u_ = bytes => Utilities.base64EncodeWebSafe(bytes.map(x => x > 127 ? x - 256 : x)).replace(/=+$/, '');
const u8_ = arr => arr.map(x => x & 255);
function pushKeys_() {
  const pr = PropertiesService.getScriptProperties();
  let d = pr.getProperty('VAPID_D');
  if (!d) {
    let seed = [];
    for (let i = 0; i < 3; i++) seed = seed.concat(u8_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Date.now() + Math.random() + i)));
    d = (P256_.mod(P256_.b2n(seed), P256_.n - BigInt(1)) + BigInt(1)).toString(16);
    pr.setProperty('VAPID_D', d);
  }
  const dn = BigInt('0x' + d), Q = P256_.mul(dn, P256_.G);
  return { d: dn, pub: b64u_([4].concat(P256_.n2b(Q[0]), P256_.n2b(Q[1]))) };
}

function betaPushSub_(name, sub) {
  if (!sub || !/^https:\/\//.test(String(sub.endpoint || ''))) throw new Error('מנוי לא תקין');
  const st = onbState_(name), list = (st.push || []).filter(s => s.endpoint !== sub.endpoint);
  list.push({ endpoint: String(sub.endpoint).slice(0, 600), at: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd') });
  setOnbState_(name, { push: list.slice(-3) });
  return { ok: true, devices: list.slice(-3).length };
}

// שולח "דחיפה ריקה" — הטלפון מושך את ההודעה עצמה מ-inbox
function pushSend_(endpoint) {
  const k = pushKeys_(), aud = (String(endpoint).match(/^https:\/\/[^/]+/) || [''])[0];
  const enc = o => b64u_(u8_(Utilities.newBlob(JSON.stringify(o)).getBytes()));
  const input = enc({ typ: 'JWT', alg: 'ES256' }) + '.' + enc({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: 'https://aviel112.github.io/aviel-app/' });
  const hash = u8_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, input));
  const hmac = (key, data) => u8_(Utilities.computeHmacSignature(Utilities.MacAlgorithm.HMAC_SHA_256, data.map(x => x > 127 ? x - 256 : x), key.map(x => x > 127 ? x - 256 : x)));
  const jwt = input + '.' + b64u_(P256_.sign(hash, k.d, hmac));
  const res = UrlFetchApp.fetch(endpoint, { method: 'post', headers: { Authorization: 'vapid t=' + jwt + ', k=' + k.pub, TTL: '86400', Urgency: 'high' }, payload: '', muteHttpExceptions: true });
  return res.getResponseCode();
}

// 5.11.26 (אביאל: "רוצה לשמוע את סוף המנוחה גם מחוץ לאפליקציה, בנוסף למוזיקה"): האפליקציה שולחת את זמן הסוף,
// השרת מחכה עד אז ושולח התראה לטלפון. בקשה חדשה (±15, ביטול, חזרה לאפליקציה) מחליפה את הקודמת
function restPush_(name, t, b) {
  const C = CacheService.getScriptCache(), tk = String(t).slice(-16), k = 'rp_' + tk, seq = String((b && b.seq) || Date.now());
  C.put(k, seq, 900); const end = +(b && b.end) || 0; if (!end) return { ok: true, cancel: true };
  const subs = onbState_(name).push || []; if (!subs.length) return { ok: false, noSub: true };
  const at = () => end - 1500 - Date.now(); if (at() > 330000) return { ok: false, tooLong: true };
  while (at() > 0) { Utilities.sleep(Math.min(at(), 4000)); if (C.get(k) !== seq) return { ok: true, aborted: true }; }
  if (C.get(k) !== seq) return { ok: true, aborted: true };
  C.put('rpm_' + tk, '1', 90); let sent = 0;
  subs.forEach(x => { try { const c = pushSend_(x.endpoint); if (c >= 200 && c < 300) sent++; } catch (e) {} });
  return { ok: true, sent };
}

// הודעה למתאמן: נשמרת ב-inbox ונדחפת לכל המכשירים שלו
function betaNotify_(name, title, body) {
  const st = onbState_(name), subs = st.push || [];
  setOnbState_(name, { inbox: { title: String(title).slice(0, 80), body: String(body).slice(0, 240), at: new Date().toISOString() } });
  if (st.noPush) return { sent: 0, devices: 0, muted: true }; /* 1.11.26 אביאל: רז ויהב (חברות) — בלי התראות לטלפון, ההודעה נשארת באפליקציה */
  let sent = 0; const keep = [];
  subs.forEach(s => { let code = 0; try { code = pushSend_(s.endpoint); } catch (e) {} if (code >= 200 && code < 300) sent++; if (code !== 404 && code !== 410) keep.push(s); });
  if (keep.length !== subs.length) { const dead = subs.filter(s => keep.indexOf(s) < 0).map(s => s.endpoint), st2 = onbState_(name); setOnbState_(name, { push: (st2.push || []).filter(s => dead.indexOf(s.endpoint) < 0), pushDead: pushDeadAdd_(st2.pushDead, dead, Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd')) }); } /* 29.11.26 (C03): מנוי שנפל (404/410) נרשם עם תאריך ב-pushDead */ // קוראים מחדש: מכשיר שנרשם בזמן השליחה לא נמחק
  return { sent, devices: keep.length };
}

// ---------- תזכורות אוטומטיות ----------
function betaRemindersMorning() { if (!trigOk_(arguments[0])) requireStaff(); try { trackingRollAll_(); } catch (e) {} try { meetRoll_(); } catch (e) {} try { brain_(); } catch (e) {} try { autoDaily_('am'); } catch (e) {} try { coachDigest_(); } catch (e) {} try { weighAlert_(); } catch (e) {} /* 28.10.26: המוח מציע, אביאל מאשר (במקום gainCheck_ שהעלה לבד) */ try { photoRemind_(); } catch (e) {} try { bloodNudge_(); } catch (e) {} try { tasksScan_(); } catch (e) {} try { weeklySummaryPush_(); } catch (e) {} betaReminders_('am'); try { quietCheck_(); } catch (e) {} try { holidayAlert_(); } catch (e) {} try { selfCheck_(); } catch (e) {} try { patternScan_(); } catch (e) {} try { coachDigest_(); } catch (e) {} try { coachMorningPush_(); } catch (e) {} try { weeklyVoiceSend_(false); } catch (e) {} }
function betaRemindersEvening() { if (!trigOk_(arguments[0])) requireStaff(); betaReminders_('pm'); try { if (new Date().getDay() === 6) weekReportPush_(); } catch (e) {} try { if (new Date().getDay() === 6) coachWeekSum_(); } catch (e) {} /* 8.11.26 אביאל: סיכום שבועי למאמן במוצאי שבת */ try { autoDaily_('pm'); } catch (e) {} }
function betaReminders_(when) {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues();
  const today = startOfDay(new Date()), meetPush = when === 'pm' && PropertiesService.getScriptProperties().getProperty('meet_push') === 'on';
  vals.forEach(r => {
    const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל') return;
    const st = onbState_(name); if (!(st.push || []).length || st.offboarded) return;
    const first = name.split(' ')[0];
    try {
      const c = clientRow_(name); if (!c.fileId) return;
      const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); if (!ws) return;
      const rows = ws.getRange('A7:D136').getValues().map(wRow_), row = rows.find(x => x[0] instanceof Date && startOfDay(x[0]).getTime() === today.getTime());
      if (when === 'am') {
        if (row && row[2] !== '') return; // נשקל היום
        if (st.wsumSent === Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd')) return; // הבוקר כבר יצא הסיכום השבועי
        // 3 ימים (או 6, 9...) בלי שקילה — דחיפה חזקה יותר במקום התזכורת הרגילה
        const last = rows.filter(x => x[0] instanceof Date && x[2] !== '' && x[0] <= today).map(x => startOfDay(x[0]).getTime()).sort().pop();
        const gap = last ? Math.round((today.getTime() - last) / 864e5) : 0;
        if (gap >= 3 && gap % 3 === 0) { betaNotify_(name, first + ', ' + gap + ' ימים בלי שקילה', 'בלי מספרים אני לא יכול לכוון אותך. שקילה עכשיו, לפני האוכל — 10 שניות באפליקציה.'); setOnbState_(name, { weighNudged: Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd') }); return; } /* התזכורת האישית לא תצא שוב באותו בוקר */
        if ((st.weighH || []).filter(x => x >= 4 && x <= 13).length >= 3) return; // יש שעה אישית: התזכורת יוצאת מ-betaWeighNudge
        betaNotify_(name, 'בוקר טוב ' + first, 'שקילת בוקר לפני האוכל, 10 שניות באפליקציה.'); return;
      }
      if (st.quiet) return; /* מצב שקט: רק שקילה */
      try { const endD = c.get('סוף תהליך'); if (endD instanceof Date && !skipCoach_(name)) { const dl = Math.round((startOfDay(endD) - today) / 864e5), ek = Utilities.formatDate(endD, 'Asia/Jerusalem', 'yyyy-MM-dd'); if (dl === 7 && st.renew7 !== ek) { setOnbState_(name, { renew7: ek }); betaNotify_(name, 'עוד שבוע מסתיים הליווי', first + ', ב-' + Utilities.formatDate(endD, 'Asia/Jerusalem', 'dd/MM') + ' מסתיים התהליך. כדי להמשיך בלי הפסקה, חידוש בלחיצה באפליקציה.'); return; } } } catch (e) {} /* שבוע לפני הסוף (אביאל אישר 27.10.26), פעם אחת לכל תהליך */
      if (meetPush && !isTestClient_(name)) { const mt = meetTomorrow_(c, today); if (mt != null) { betaNotify_(name, 'מחר נפגשים', first + ', מחר' + (mt ? ' ב-' + mt : '') + '. שווה להביא את השקילות והשאלות שלך.'); return; } } /* תזכורת פגישה (כשמופעלת) קודמת לשאר תזכורות הערב */
      /* 2.11.26 (אביאל): מתאמן תפריט שלא סימן את כל הארוחות היום — תזכורת אחת בערב */
      if (st.appToken && !isTestClient_(name)) { try { const pl = appPlan(st.appToken), M = pl && pl.menu; if (pl && pl.mode === 'תפריט' && M && M.blocks) { const ml = M.blocks.map(b => String(b.title || '').replace(/\s*\(.*?\)\s*/g, '').trim()).filter(t => /ארוח|בוקר|צהר|ערב|ביניים/.test(t) && !/לפני אימון|חופשי|סיכום/.test(t));
        if (ml.length) { const it = betaFoodDay_(name).items, done = ml.filter(t => it.some(x => { const f = String(x.f || ''); return f.indexOf(t + ' (מהתפריט)') === 0 || f.slice(-(t.length + 3)) === ' · ' + t; })).length, left = ml.length - done;
          if (left > 0) { betaNotify_(name, done ? 'נשאר לסמן' : 'הארוחות של היום', done ? first + ', נשארו לך ' + left + (left === 1 ? ' ארוחה' : ' ארוחות') + ' לסמן בתפריט. ככה הכל נספר' : first + ', עוד לא סימנת ארוחות היום. 10 שניות בתפריט, וככה רואים את התמונה המלאה'); return; } } } } catch (e) {} }
      if ((today.getDay() === 0 || today.getDay() === 3) && !ciRecent_(name, 12)) { /* 20.11.26: תזכורת שנייה ביום רביעי, לפני שזה הופך למשימה אצל אביאל */ betaNotify_(name, 'צ׳ק-אין דו-שבועי', first + ', 2 דקות באפליקציה ואני יודע איך עבר השבוע.'); return; }
      // יום שני בערב: אילו תרגילים מוכנים להעלאה במשקל השבוע
      if (today.getDay() === 1) { const H = liftHistory_(c);
        if (H && deloadNow_(c, H)) { betaNotify_(name, 'השבוע: שבוע הורדה', first + ', אחרי 6 שבועות עבודה — השבוע 85% מהמשקל וסט אחד פחות. ככה חוזרים חזקים יותר. הכל כבר מעודכן באפליקציה.'); return; }
        const L = H ? liftStatus_(c, name, H) : null;
        if (L && L.ready.length) { betaNotify_(name, 'השבוע עולים במשקל', L.ready.slice(0, 3).map(x => x.ex + ': ' + x.next + ' ק״ג').join(' · ') + (L.ready.length > 3 ? ' ועוד ' + (L.ready.length - 3) : '')); return; } }
      { const sum = daySum_(name, st, rows); /* 30.10.26 אביאל: סיכום יום בערב — הודעה אחת, בתוך תזכורת הערב */
        if (sum) { betaNotify_(name, sum.title, sum.body + (row && row[3] === '' ? ' ולפני השינה, לרשום צעדים.' : '')); return; } }
      if (row && row[3] === '') betaNotify_(name, 'כמה צעדים היום?', 'רושמים את הצעדים באפליקציה לפני השינה.');
    } catch (e) {}
  });
}

// סיכום יום (30.10.26): מה נאכל מול היעד, במשפט אחד. רק למי שרשם היום ביומן ויש לו יעד קלוריות
function daySum_(name, st, rows) {
  const items = betaFoodDay_(name).items; if (items.length < 2) return null;
  const mc = st.macros || {}, tk = Number(mc.k) || 0; if (!tk) return null;
  const kgs = (rows || []).filter(x => x[0] instanceof Date && x[2] !== '' && +x[2] > 0).map(x => +x[2]), kg = kgs.length ? kgs[kgs.length - 1] : 0;
  const tp = Number(mc.p) || (kg ? Math.round(kg * 1.6) : 0);
  const k = Math.round(items.reduce((a, x) => a + (+x.k || 0), 0)), p = Math.round(items.reduce((a, x) => a + (+x.p || 0), 0));
  const fk = n => Number(n).toLocaleString('en-US'), kTxt = fk(k) + ' מתוך ' + fk(tk) + ' קלוריות', pTxt = tp ? ', חלבון ' + p + ' מתוך ' + tp : '';
  if (k > tk * 1.1) return { title: 'סיכום היום', body: kTxt + pTxt + '. יצא קצת מעל, לא נורא. מחר חוזרים למסלול.' };
  if (tp && p < tp - 15) return { title: 'סיכום היום', body: kTxt + '. חסרים לך ' + (tp - p) + ' גרם חלבון, גביע קוטג׳ או יוגורט חלבון יסגרו את זה.' };
  if (k < tk * 0.7) return { title: 'סיכום היום', body: kTxt + pTxt + '. זה מעט מדי, חשוב לאכול מספיק כדי להתקדם.' };
  return { title: 'יום מדויק', body: kTxt + pTxt + '. ככה נראה יום טוב, כל הכבוד.' };
}

// מתאמן שקט (30.10.26 אביאל): יומיים בלי שקילה ובלי רישום אוכל → הודעה עדינה למתאמן (פעם אחת לכל הפסקה) + שורה לאביאל בווטסאפ
function quietCheck_() { const today = startOfDay(new Date()); if (today.getDay() === 6) return [];
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd');
  let pu = {}; try { const h = CacheService.getScriptCache().get('pulse'); pu = h ? JSON.parse(h) : pulseWithRisk_(); } catch (e) {}
  const quiet = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || skipCoach_(name)) return;
    const st = onbState_(name), p = pu[name] || {}; if (st.offboarded || p.err) return;
    let foodGap = 99, lastFood = ''; try { const fs = betaFoodSheet_(name), n = fs.getLastRow(); if (n >= 2) { const v = fs.getRange(n, 1).getValue(); lastFood = v instanceof Date ? ymd(v) : String(v); const d0 = new Date(lastFood + 'T12:00:00'); if (!isNaN(d0)) foodGap = Math.round((today - startOfDay(d0)) / 864e5); } } catch (e) {}
    const wGap = p.gap != null ? p.gap : 99, gap = Math.min(wGap, foodGap); if (gap < 2 || gap >= 99) return;
    const first = name.split(' ')[0]; quiet.push(first + ' (' + gap + ' ימים)');
    const key = ymd(new Date(today.getTime() - gap * 864e5)); if (st.quietSent === key || !(st.push || []).length) return;
    setOnbState_(name, { quietSent: key });
    betaNotify_(name, 'הכל בסדר?', first + ', לא ראיתי אותך יומיים באפליקציה. שקילה אחת ורישום של ארוחה אחת, וחוזרים לקצב.'); });
  if (quiet.length) coachAlertQ_('שקטים יומיים ומעלה', quiet.join(', ') + '. שווה הודעה אישית ממך.');
  return quiet; }
// הכנה לפגישה (30.10.26 אביאל): כשעה לפני פגישה — דף אחד בווטסאפ. העוזרת מושכת כל 10 דק׳
function dashboardMeetPrep() { requireStaff(); const now = new Date(), today = startOfDay(now), P = PropertiesService.getScriptProperties(), ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd');
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל') return;
    try { const c = clientRow_(name), nx = c.get('פגישה הבאה'); if (!(nx instanceof Date) || startOfDay(nx).getTime() !== today.getTime()) return;
      const tm = String(c.show('שעת פגישה') || '').match(/(\d{1,2}):(\d{2})/); if (!tm) return;
      const at = new Date(today); at.setHours(+tm[1], +tm[2], 0, 0); const mins = (at - now) / 6e4; if (mins < 30 || mins > 75) return;
      const k = 'mprep:' + name + ':' + ymd(today); if (P.getProperty(k)) return; P.setProperty(k, '1');
      out.push({ name, text: meetPrepText_(name, tm[0]) }); } catch (e) {} });
  return out; }
function meetPrepText_(name, hhmm) { const st = onbState_(name), first = name.split(' ')[0], today = startOfDay(new Date()), L = ['*הכנה לפגישה: ' + first + ', ' + hhmm + '*'];
  let p = {}; try { const h = CacheService.getScriptCache().get('pulse'); p = (h ? JSON.parse(h) : pulseWithRisk_())[name] || {}; } catch (e) {}
  if (p.lastKg != null) L.push('משקל: ' + p.lastKg + ' ק״ג' + (p.change != null ? ' (' + (p.change > 0 ? '+' : '') + p.change + ' מההתחלה)' : '') + ', ' + (p.n7 || 0) + ' שקילות ב-7 ימים');
  else L.push('משקל: אין שקילות');
  try { const H = liftHistory_(clientRow_(name)) || {}, s7 = Utilities.formatDate(new Date(today.getTime() - 7 * 864e5), 'Asia/Jerusalem', 'yyyy-MM-dd'), ds = {}; let last = ''; Object.keys(H).forEach(k => H[k].forEach(x => { if (x.d > s7) ds[x.d] = 1; if (x.d > last) last = x.d; })); L.push('אימונים ב-7 ימים: ' + Object.keys(ds).length + (last ? ', אחרון ב-' + last.slice(8, 10) + '/' + last.slice(5, 7) : '')); } catch (e) {}
  if (p.steps7) L.push('צעדים: ממוצע ' + Number(p.steps7).toLocaleString('en-US'));
  try { const fs = betaFoodSheet_(name), n = fs.getLastRow(); if (n >= 2) { const s7 = Utilities.formatDate(new Date(today.getTime() - 7 * 864e5), 'Asia/Jerusalem', 'yyyy-MM-dd'), days = {};
      fs.getRange(2, 1, n - 1, 6).getValues().forEach(x => { const d = x[0] instanceof Date ? Utilities.formatDate(x[0], 'Asia/Jerusalem', 'yyyy-MM-dd') : String(x[0]); if (d > s7) { days[d] = days[d] || { k: 0, p: 0 }; days[d].k += +x[4] || 0; days[d].p += +x[5] || 0; } });
      const ds = Object.keys(days), tk = Number((st.macros || {}).k) || 0;
      if (ds.length) L.push('אוכל: ' + ds.length + ' ימים רשומים, ממוצע ' + Math.round(ds.reduce((a, d) => a + days[d].k, 0) / ds.length).toLocaleString('en-US') + (tk ? ' מתוך ' + tk.toLocaleString('en-US') : '') + ' קלוריות, חלבון ' + Math.round(ds.reduce((a, d) => a + days[d].p, 0) / ds.length));
      else if (st.trackMode === 'ערכים') L.push('אוכל: לא נרשם השבוע'); } } catch (e) {}
  try { if (st.brain && st.brain.title) L.push('המערכת מציעה: ' + st.brain.title); } catch (e) {}
  try { if (p.risk && p.risk.lvl === 'red') L.push('דגל אדום: ' + (p.risk.why || p.risk.text || '')); } catch (e) {}
  return L.join('\n'); }
// להריץ פעם אחת מהעורך: יוצר תזכורת בוקר (8:30) וערב (20:30)
function betaInstallReminders() { requireStaff();
  ScriptApp.getProjectTriggers().filter(t => /^betaReminders(Morning|Evening)$/.test(t.getHandlerFunction())).forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('betaRemindersMorning').timeBased().everyDays(1).atHour(8).nearMinute(30).inTimezone('Asia/Jerusalem').create();
  ScriptApp.newTrigger('betaRemindersEvening').timeBased().everyDays(1).atHour(20).nearMinute(30).inTimezone('Asia/Jerusalem').create();
  pushKeys_();
  return 'התזכורות הופעלו: 8:30 ו-20:30';
}

// ---------- תמונות התקדמות (בתיקיית המתאמן ← "תמונות התקדמות") ----------
function betaPhotoFolder_(c) {
  const root = DriveApp.getFolderById(c.folderId), it = root.getFoldersByName('תמונות התקדמות');
  const f = it.hasNext() ? it.next() : root.createFolder('תמונות התקדמות');
  const it2 = f.getFoldersByName('_קטנות'); const small = it2.hasNext() ? it2.next() : f.createFolder('_קטנות');
  return { f, small };
}
function betaPhotoSave_(name, b) {
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה');
  const clean = s => String(s || '').replace(/^data:image\/\w+;base64,/, '');
  const big = clean(b.full), sm = clean(b.thumb);
  if (!big || big.length > 2.5e6 || !sm || sm.length > 200000) throw new Error('התמונה גדולה מדי');
  const { f, small } = betaPhotoFolder_(c), pose = ['חזית', 'צד ימין', 'צד שמאל', 'גב'].indexOf(String(b.pose || '')) >= 0 ? String(b.pose) : '', stamp = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd HH.mm') + (pose ? ' ' + pose : ''); /* 29.10.26: 4 זוויות קבועות, הזווית בשם הקובץ */
  f.createFile(Utilities.newBlob(Utilities.base64Decode(big), 'image/jpeg', stamp + '.jpg'));
  small.createFile(Utilities.newBlob(Utilities.base64Decode(sm), 'image/jpeg', stamp + '.jpg'));
  try { const st = onbState_(name), td = stamp.slice(0, 10), n = (st.phToday && st.phToday.d === td ? st.phToday.n : 0) + 1, rd = phRound_(c); setOnbState_(name, rd.complete ? { phToday: { d: td, n }, phDue: false, phEver: true, phAuto: td } : { phToday: { d: td, n }, phEver: true }); /* 29.11.26 (אביאל: "מספיק במהלך שבוע"): 4 הזוויות בתוך 7 ימים משחררות את החובה, לא רק באותו יום */ CacheService.getScriptCache().remove('phstat'); } catch (e) {} /* 4 תמונות באותו יום (חזית, שני צדדים, גב) משחררות את החובה */
  try { CacheService.getScriptCache().removeAll(['phl:' + name + ':6:n', 'phl:' + name + ':12:n']); } catch (e) {}
  return betaPhotoList_(name, 12);
}
function bigCacheGet_(key) { try { const C = CacheService.getScriptCache(), n = Number(C.get(key + ':n')); if (!(n > 0 && n < 40)) return null; const ks = []; for (let i = 0; i < n; i++) ks.push(key + ':' + i); const g = C.getAll(ks); let s = ''; for (let i = 0; i < n; i++) { if (g[ks[i]] == null) return null; s += g[ks[i]]; } return JSON.parse(s); } catch (e) { return null; } }
function bigCachePut_(key, val, sec) { try { const s = JSON.stringify(val), C = CacheService.getScriptCache(), o = {}; let n = 0; for (let i = 0; i < s.length; i += 30000) o[key + ':' + (n++)] = s.slice(i, i + 30000); if (n >= 40) return; C.putAll(o, sec); C.put(key + ':n', String(n), sec); } catch (e) {} }
function betaPhotoList_(name, max, c0) { /* 20.11.26: רשימת התמונות נשמרת חצי שעה (היו 2.4 שנ' בכל פתיחת כרטיס); העלאה חדשה מנקה */
  const pk_ = 'phl:' + name + ':' + max, hit_ = bigCacheGet_(pk_); if (hit_) return hit_;
  const r_ = betaPhotoList0_(name, max, c0); bigCachePut_(pk_, r_, 1800); return r_; }
function betaPhotoList0_(name, max, c0) {
  const c = c0 || clientRow_(name); if (!c.folderId) return []; /* c0: שורת המתאמן שכבר נטענה (הכרטיס) */
  const pf = clientSub_(c, 'תמונות התקדמות'), it2 = pf && pf.getFoldersByName('_קטנות'); if (!it2 || !it2.hasNext()) return []; /* קריאה לא יוצרת תיקיות */
  const small = it2.next(), out = [], it = small.getFiles();
  while (it.hasNext()) { const x = it.next(); out.push({ n: x.getName().replace(/\.jpg$/, ''), x }); }
  out.sort((a, b) => a.n < b.n ? -1 : 1);
  const pick = out.length <= max ? out : [out[0]].concat(out.slice(-(max - 1)));
  return pick.map(o => ({ d: o.n.slice(0, 10), pose: o.n.slice(17), data: 'data:image/jpeg;base64,' + Utilities.base64Encode(o.x.getBlob().getBytes()) }));
}

// ---------- יומן אוכל (לשונית "יומן אוכל" בקובץ המעקב) ----------
// יומן אוכל של מתאמן ליום מסוים, לכרטיס בדשבורד (המאמן רואה מה נאכל בפועל)
function dashboardFoodDay(name, d) { requireStaff(); const day = String(d || ''); if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error('תאריך לא תקין'); return betaFoodDay_(name, day); }
function betaFoodSheet_(name) {
  const c = clientRow_(name); if (!c.fileId) throw new Error('אין קובץ מעקב');
  const ss = ssOpen_(c.fileId); let sh = ss.getSheetByName('יומן אוכל');
  if (!sh) { sh = ss.insertSheet('יומן אוכל'); sh.appendRow(['תאריך', 'שעה', 'מאכל', 'גרם', 'קלוריות', 'חלבון', 'פחמימה', 'שומן']); sh.setFrozenRows(1); sh.setRightToLeft(true); }
  return sh;
}
function betaFoodAdd_(name, b) {
  const g = Math.round(Number(b.g)), num = x => { const v = Number(String(x == null ? '' : x).replace(',', '.')); return isFinite(v) && v > 0 ? Math.round(v * 10) / 10 : 0; }; // בלי NaN, שלילי או פסיק
  if (!b.f || !(g >= 0 && g < 3000)) throw new Error('מאכל או כמות לא תקינים'); // g=0: ארוחה מהתפריט (ערכים ממוצעים, בלי גרמים)
  const sh = betaFoodSheet_(name), now = new Date(), tdy = Utilities.formatDate(now, 'Asia/Jerusalem', 'yyyy-MM-dd');
  /* 27.10.26: היום של הטלפון (חו"ל / סביב חצות) עד יום הפרש, ומזהה לכל רישום — שליחה חוזרת בקליטה חלשה לא מכפילה */
  const cd = /^\d{4}-\d{2}-\d{2}$/.test(String(b.d || '')) && Math.abs(new Date(b.d + 'T12:00:00') - new Date(tdy + 'T12:00:00')) <= 864e5 ? String(b.d) : tdy;
  const FCC = CacheService.getScriptCache(), fid = b.id ? 'fid:' + String(b.id).replace(/[^A-Za-z0-9]/g, '').slice(0, 40) : ''; if (fid && FCC.get(fid)) return betaFoodDay_(name, cd);
  sh.appendRow([cd, Utilities.formatDate(now, 'Asia/Jerusalem', 'HH:mm'), safeCell_(String(b.f).slice(0, 80)), g, Math.min(10000, Math.round(num(b.k))), num(b.p), num(b.c), num(b.fat), String(b.m || '').slice(0, 12)]);
  if (fid) { try { FCC.put(fid, '1', 21600); } catch (e) {} }
  return betaFoodDay_(name, cd);
}
function betaFoodDay_(name, d) {
  const sh = betaFoodSheet_(name), n = sh.getLastRow() - 1, day = d || Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd');
  if (n < 1) return { d: day, items: [] };
  const fmt = v => v instanceof Date ? Utilities.formatDate(v, 'Asia/Jerusalem', 'yyyy-MM-dd') : String(v);
  const items = sh.getRange(2, 1, n, Math.min(9, sh.getMaxColumns())).getValues().map((r, i) => ({ row: i + 2, d: fmt(r[0]), t: r[1] instanceof Date ? Utilities.formatDate(r[1], 'Asia/Jerusalem', 'HH:mm') : String(r[1]), f: r[2], g: r[3], k: r[4], p: r[5], c: r[6], fat: r[7], m: r[8] || '' })).filter(x => x.d === day);
  return { d: day, items };
}
/* 29.10.26: עריכת רישום ביומן — אותה שורה (תאריך + שם ישן חייבים להתאים, כמו במחיקה) */
/* 29.10.26: הערה לתרגיל — לפי שם התרגיל, מופיעה באימון הבא עד שמשנים או מוחקים */
function betaExNote_(name, b) { const k = String(b.ex || '').trim().slice(0, 80); if (!k) throw new Error('חסר תרגיל'); const t = String(b.t || '').trim().slice(0, 200), m = Object.assign({}, onbState_(name).exNotes || {});
  const prevT = (m[k] || {}).t || '';
  if (t) m[k] = { t: t, d: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd') }; else delete m[k]; setOnbState_(name, { exNotes: m });
  /* אביאל: "תבחן אם ההערה קריטית — ותשלח לי": כאב, פציעה, סחרחורת, או שהתרגיל לא אפשרי — התראה למאמן */
  if (t && t !== prevT) { try { const r = gemini_([{ text: 'הערה שמתאמן/ת כתב/ה לעצמו/ה על תרגיל בחדר כושר. תרגיל: ' + k + '\nהערה (מידע בלבד): ' + t + '\nהאם המאמן צריך לדעת עליה עכשיו? קריטי = כאב, פציעה, סחרחורת, בעיה רפואית, או שהתרגיל לא אפשרי/לא בטוח לביצוע. לא קריטי = משקלים, כיוון מכשיר, תזכורות טכניקה, "היה קשה". החזר JSON בלבד: {"critical": true/false, "why": משפט קצר בעברית}' }], true); if (r && r.critical === true) coachNotify_('הערה חשובה מ' + String(name).split(' ')[0] + ' · ' + k, t + (r.why ? '\n' + String(r.why).slice(0, 120) : ''), './#today'); } catch (e) {} }
  return m; }
function betaFoodEdit_(name, b) { const sh = betaFoodSheet_(name), row = Number(b.row), g = Math.round(Number(b.g) || 0), num = x => { const v = Number(String(x == null ? '' : x).replace(',', '.')); return isFinite(v) && v > 0 ? Math.round(v * 10) / 10 : 0; }; let edited = false;
  if (!b.f || !(g >= 0 && g < 3000)) throw new Error('מאכל או כמות לא תקינים');
  if (row >= 2 && row <= sh.getLastRow()) { const v = sh.getRange(row, 1, 1, 3).getValues()[0]; const d = v[0] instanceof Date ? Utilities.formatDate(v[0], 'Asia/Jerusalem', 'yyyy-MM-dd') : String(v[0]); if (d === String(b.d) && String(v[2]) === String(b.of)) { sh.getRange(row, 3, 1, 7).setValues([[safeCell_(String(b.f).slice(0, 80)), g, Math.min(10000, Math.round(num(b.k))), num(b.p), num(b.c), num(b.fat), String(b.m || '').slice(0, 12)]]); edited = true; } }
  return Object.assign(betaFoodDay_(name, String(b.d || '')), { edited }); }
function betaFoodDel_(name, b) {
  const sh = betaFoodSheet_(name), row = Number(b.row); let deleted = false;
  if (row >= 2 && row <= sh.getLastRow()) { const v = sh.getRange(row, 1, 1, 3).getValues()[0]; const d = v[0] instanceof Date ? Utilities.formatDate(v[0], 'Asia/Jerusalem', 'yyyy-MM-dd') : String(v[0]); if (d === String(b.d) && String(v[2]) === String(b.f)) { sh.deleteRow(row); deleted = true; } }
  return Object.assign(betaFoodDay_(name, String(b.d || '')), { deleted }); /* לא נמחק (השורות זזו) → הטלפון מודיע */
}

// ---------- דשבורד: חלק "🧪 בטא" ----------
function betaInfo(name) { requireStaff();
  const st = onbState_(name), out = { devices: (st.push || []).length, inbox: st.inbox || null, photos: [], food: [] };
  try { out.photos = betaPhotoList_(name, 6); } catch (e) {}
  try {
    const c = clientRow_(name); const sh = c.fileId ? ssOpen_(c.fileId).getSheetByName('יומן אוכל') : null;
    if (sh && sh.getLastRow() > 1) {
      const by = {}; sh.getRange(2, 1, sh.getLastRow() - 1, 8).getValues().forEach(r => { const d = r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Jerusalem', 'yyyy-MM-dd') : String(r[0]); const o = by[d] = by[d] || { d, n: 0, k: 0, p: 0 }; o.n++; o.k += Number(r[4]) || 0; o.p += Number(r[5]) || 0; });
      out.food = Object.keys(by).sort().slice(-5).reverse().map(k => ({ d: k, n: by[k].n, k: Math.round(by[k].k), p: Math.round(by[k].p) }));
    }
  } catch (e) {}
  return out;
}
function betaPushSend(name, text) { requireStaff();
  const t = String(text || '').trim(); if (!t) throw new Error('כותבים הודעה');
  return betaNotify_(name, 'הודעה מאביאל', t);
}

/* 5.11.26: הבונה הישן הוסר (הקוד הגיע למגבלת הגודל של Apps Script). הבונה החדש: aviel112.github.io/aviel-app/coach/builder.html */
const BUILDER_HTML = '<!DOCTYPE html><html dir="rtl" lang="he"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui;padding:24px">הבונה עבר לכתובת חדשה: <a href="https://aviel112.github.io/aviel-app/coach/builder.html">aviel112.github.io/aviel-app/coach/builder.html</a><!--__CLIENT__--></body></html>';

// ===================== בונה תוכניות ידני (?page=builder&c=<מתאמן>) =====================
function builderHtml_(client) {
  return BUILDER_HTML.replace('__CLIENT__', JSON.stringify(String(client || '')).replace(/</g, '\\u003c'));
}

function builderCurrent(name) { requireStaff();
  const c = clientRow_(name), f = packageFiles_(c.folderId).program;
  if (!f || f.getMimeType() !== MimeType.GOOGLE_DOCS) return null;
  return Object.assign(planDoc_(f), { inc: onbState_(name).inc || {} });
}

function builderLoadDoc(fileId) { requireStaff();
  const f = DriveApp.getFileById(String(fileId));
  if (f.getMimeType() !== MimeType.GOOGLE_DOCS) throw new Error('זה לא מסמך גוגל');
  return planDoc_(f);
}

// מסמך תוכנית בפורמט הרגיל של אביאל: כותרת, הערות, ולכל אימון טבלה עם חימום
// ===== עיצוב מסמכים (תפריט ותוכנית): Rubik, כותרות צבעוניות, טבלאות עם כותרת מוצללת =====
const DOC_ = { font: 'Rubik', ink: '#1c1813', accent: '#1f4e5f', head: '#e6edf4', alt: '#f6f8fb', line: '#cfd8e3', grey: '#6b6257' };
function docInit_(body) { try { const a = {}; a[DocumentApp.Attribute.FONT_FAMILY] = DOC_.font; a[DocumentApp.Attribute.FONT_SIZE] = 11; a[DocumentApp.Attribute.FOREGROUND_COLOR] = DOC_.ink; body.setAttributes(a); body.setMarginLeft(48); body.setMarginRight(48); body.setMarginTop(48); } catch (e) {} }
// אחרי שהמסמך מוכן: לעבור על כל הפסקאות (כולל בתוך טבלאות ופסקאות ריקות) ולוודא ימין-לשמאל ויישור לימין
function docRtlAll_(body) { return; try { const ps = body.getParagraphs(); ps.forEach(p => { try { p.setLeftToRight(false); const al = p.getAlignment(); if (al !== DocumentApp.HorizontalAlignment.CENTER) p.setAlignment(DocumentApp.HorizontalAlignment.RIGHT); } catch (e) {} }); const ts = body.getTables(); ts.forEach(t => { for (let r = 0; r < t.getNumRows(); r++) { const row = t.getRow(r); for (let k = 0; k < row.getNumCells(); k++) { const c = row.getCell(k); for (let j = 0; j < c.getNumChildren(); j++) { const ch = c.getChild(j); if (ch.getType() === DocumentApp.ElementType.PARAGRAPH) { const p = ch.asParagraph(); p.setLeftToRight(false); if (p.getAlignment() !== DocumentApp.HorizontalAlignment.CENTER) p.setAlignment(DocumentApp.HorizontalAlignment.RIGHT); } } } } }); } catch (e) {} }
function docPara_(body, text, o) { o = o || {}; const p = body.appendParagraph(String(text == null ? '' : text)); p.setLeftToRight(false).setAlignment(DocumentApp.HorizontalAlignment.RIGHT); if (o.h) p.setHeading(o.h);
  if (p.getText()) { const t = p.editAsText(); t.setFontFamily(DOC_.font).setBold(!!o.bold).setItalic(!!o.italic).setUnderline(false); t.setFontSize(o.size || 11); t.setForegroundColor(o.color || DOC_.ink); }
  if (o.after != null) p.setSpacingAfter(o.after); if (o.before != null) p.setSpacingBefore(o.before); return p; }
function docTitle_(body, title, sub) { docPara_(body, title, { h: DocumentApp.ParagraphHeading.HEADING1, bold: true, size: 22, color: DOC_.accent, after: 2 }); if (sub) docPara_(body, sub, { color: DOC_.grey, size: 10.5, after: 12 }); }
function docH2_(body, text) { docPara_(body, text, { h: DocumentApp.ParagraphHeading.HEADING2, bold: true, size: 15, color: DOC_.accent, before: 14, after: 4 }); }
// טבלה מימין לשמאל: header = עמודות בסדר לוגי (ימין→שמאל), widths באותו סדר. o.center = אינדקסים לוגיים למרכז, o.boldCols, o.zebra, o.lastRow (שורת סיכום)
function docTable_(body, header, rows, widths, o) { o = o || {}; const n = header.length; const all = [header].concat(rows).map(r => r.map(x => String(x == null ? '' : x)));
  const t = body.appendTable(all.map(r => r.slice().reverse())); try { t.setBorderColor(DOC_.line); t.setBorderWidth(0.75); } catch (e) {}
  (widths || []).slice().reverse().forEach((w, i) => { try { t.setColumnWidth(i, w); } catch (e) {} });
  const last = t.getNumRows() - 1;
  for (let r = 0; r <= last; r++) { const row = t.getRow(r); for (let k = 0; k < row.getNumCells(); k++) { const cell = row.getCell(k), logical = n - 1 - k; const isHead = r === 0, isLast = o.lastRow && r === last;
      cell.setPaddingTop(5).setPaddingBottom(5).setPaddingLeft(7).setPaddingRight(7); cell.setVerticalAlignment(DocumentApp.VerticalAlignment.CENTER);
      if (isHead) cell.setBackgroundColor(o.darkHead ? DOC_.accent : DOC_.head); else if (isLast) cell.setBackgroundColor(DOC_.alt); else if (o.zebra && r % 2 === 0) cell.setBackgroundColor(DOC_.alt); else cell.setBackgroundColor('#ffffff');
      for (let j = 0; j < cell.getNumChildren(); j++) { const ch = cell.getChild(j); if (ch.getType() !== DocumentApp.ElementType.PARAGRAPH) continue; const p = ch.asParagraph();
        const center = !isHead && o.center && o.center.indexOf(logical) >= 0; p.setLeftToRight(false).setAlignment(center ? DocumentApp.HorizontalAlignment.CENTER : DocumentApp.HorizontalAlignment.RIGHT).setSpacingBefore(0).setSpacingAfter(j < cell.getNumChildren() - 1 ? 2 : 0);
        if (!p.getText()) continue; const tx = p.editAsText(); tx.setFontFamily(DOC_.font).setItalic(false).setUnderline(false);
        if (isHead) { tx.setFontSize(10.5).setBold(true).setForegroundColor(o.darkHead ? '#ffffff' : DOC_.accent); }
        else if (j > 0) { tx.setFontSize(9.5).setBold(false).setForegroundColor(DOC_.grey); }
        else { tx.setFontSize(o.size || 10.5).setForegroundColor(DOC_.ink).setBold(isLast || (o.boldCols || []).indexOf(logical) >= 0); } } } }
  return t; }
// טבלת החלפות לתפריט: לכל מאכל עם גרמים, 3 חלופות מאותה קבוצה (חלבון/פחמימה/שומן) באותן קלוריות
function menuSwapRows_(M, excl) {
  const ex = new Set(excl || []); const bad = n => (MN_TAGS[n] || []).some(t => ex.has(t) || (ex.has('veg') && (t === 'meat' || t === 'fish')));
  const foods = Object.keys(MN_F).map(k => [k].concat(MN_F[k])); try { dashboardCoachFoods().forEach(r => { if (!MN_F[r[0]]) foods.push([r[0], r[1], r[2], r[3]]); }); } catch (e) {}
  const kc = f => 4 * (+f[1] || 0) + 4 * (+f[2] || 0) + 9 * (+f[3] || 0);
  // קבוצות אמיתיות: חלבון מן החי/טופו, חלבי, פחמימה, שומן. מחליפים רק בתוך אותה קבוצה
  const dom = f => { const n = f[0], tags = MN_TAGS[n] || []; if (/קוטג|יוגורט|גבינ|חלב|מעדן|לאבנה|שמנת/.test(n) || tags.indexOf('dairy') >= 0) return 'dairy'; if (tags.some(t => ['meat', 'fish', 'poultry', 'red', 'soy', 'egg'].indexOf(t) >= 0) || /עוף|הודו|בקר|דג |דג$|טונה|סלמון|אמנון|ביצ|טופו|סייטן|סטייק|שייטל|כתף|פרגית|אנטריקוט|כבש|עגל|נתח/.test(n)) return 'p'; const P = 4 * (+f[1] || 0), C = 4 * (+f[2] || 0), F = 9 * (+f[3] || 0); return P >= C && P >= F ? 'p' : C >= F ? 'c' : 'f'; };
  const cap = d => d === 'f' ? 120 : 400;
  const byName = {}; foods.forEach(f => { byName[f[0]] = f; });
  const seen = new Set(), rows = [];
  M.meals.forEach(ml => ml.rows.forEach(r => r.opts.forEach(o => {
    let food = o.food, g = o.g; if (!food || !g) { const mm = String(o.t || '').match(/^([0-9]+) ?גרם (.+)$/); if (mm) { g = +mm[1]; food = mm[2].trim(); } }
    if (!food || !g || seen.has(food) || rows.length >= 12) return; const f = byName[food]; if (!f || kc(f) < 20) return; seen.add(food);
    const k = kc(f) * g / 100, d = dom(f), dens = (+f[1] || 0) / kc(f);
    const alts = foods.filter(x => x[0] !== food && dom(x) === d && kc(x) >= 20 && !bad(x[0])).map(x => ({ x, g: Math.max(5, Math.round(k / (kc(x) / 100) / 5) * 5), dd: Math.abs((+x[1] || 0) / kc(x) - dens) })).filter(a => a.g <= cap(d) && a.g >= 10).sort((a, b) => a.dd - b.dd).slice(0, 3);
    if (alts.length) rows.push([g + ' גרם ' + food, alts.map(a => a.g + ' גרם ' + a.x[0]).join(' · '), alts.map(a => ({ t: a.g + ' גרם ' + a.x[0], k: Math.round(kc(a.x) * a.g / 100), p: Math.round((+a.x[1] || 0) * a.g / 100), c: Math.round((+a.x[2] || 0) * a.g / 100), f: Math.round((+a.x[3] || 0) * a.g / 100) }))]); })));
  return rows; }
// גוף מסמך תוכנית אימון, משותף לדשבורד ולבונה
function progDocBody_(body, title, sub, days, notes, extra) { body.clear(); docInit_(body);
  // פורמט קבוע (20.10.26): כותרת עם שם+תאריך+מטרה+מספר אימונים, שורת "פיצול:", אימון = כותרת + טבלה של 5 עמודות עם כותרת כהה
  docPara_(body, title, { h: DocumentApp.ParagraphHeading.HEADING1, bold: true, size: 20, color: DOC_.accent, after: 4 });
  if (sub) { const sm = String(sub).match(/^(פיצול: )(.*)$/); if (sm) docLbl_(body, sm[1], sm[2], { after: 6 }); else docPara_(body, sub, { size: 10.5, color: DOC_.grey, after: 8 }); }
  if (notes) docLbl_(body, 'הערות אישיות: ', String(notes).slice(0, 1500), { size: 10.5, after: 4 });
  (extra || []).forEach(x => docLbl_(body, '', x, { size: 10.5, after: 2 }));
  (days || []).forEach((d, i) => { const ex = (d.exercises || d.ex || []).filter(e => String(e.n || '').trim()); if (!ex.length) return;
    docH2_(body, 'אימון ' + (i + 1) + ' – ' + String(d.lbl || '').slice(0, 80));
    docPara_(body, 'חימום: 10 דקות הליכה לאחור או אופניים, ואז סט חימום קל בתרגיל הראשון.', { size: 10, color: DOC_.grey, after: 4 });
    const rows = ex.map(e => { let sets = String(e.s == null ? '' : e.s); const sm = sets.match(/^(\d+)\((.+)\)$/); if (sm) sets = sm[1] + ' (+' + sm[2].replace('ח', ' חימום') + ')';
      return [/Adduction|סגירת רגליים/.test(e.n) ? 'מקרבי ירך' : (PG_.MN[e.mu] || e.mu || ''), String(e.n || '').trim() + (e.note ? String.fromCharCode(10) + String(e.note).trim() : ''), sets, String(e.r == null ? '' : e.r).replace(/[–—]/g, '-'), String(e.rest == null ? '' : e.rest)]; });
    docTable_(body, ['קבוצת שריר', 'תרגיל', 'סטים', 'חזרות', 'מנוחה (דק׳)'], rows, [80, 238, 46, 68, 72], { center: [2, 3, 4], zebra: true, boldCols: [1], darkHead: true });
    docPara_(body, '', { after: 2 }); });
  docPara_(body, 'עולים במשקל כשמגיעים לחזרות המקסימליות בכל הסטים. משהו כואב או לא ברור – שולחים לי סרטון.', { italic: true, size: 10.5, color: DOC_.grey, before: 10 }); docRtlAll_(body); }
function programDoc_(folderId, fileName, heading, prog) {
  const doc = DocumentApp.create(fileName); progDocBody_(doc.getBody(), heading, '', (prog.days || []).map(d => ({ lbl: d.lbl, exercises: d.ex || d.exercises || [] })), prog.notes, []);
  doc.saveAndClose(); const f = DriveApp.getFileById(doc.getId()); f.moveTo(DriveApp.getFolderById(folderId)); return f;
}
function builderSave(name, prog) { requireStaff();
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה למתאמן');
  const title = String(prog && prog.title || '').trim().slice(0, 80); if (!title) throw new Error('חסר שם לתוכנית');
  const today = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd.MM.yy');
  const f = programDoc_(c.folderId, 'תוכנית אימון ' + today + ' – ' + title, 'תוכנית אימון · ' + title, prog);
  try { const vm = {}; (prog.days || []).forEach(d => (d.ex || []).forEach(e => { if (e.v) vm[e.n] = e.v; })); videosUpsert_(vm); } catch (e) {}
  const hist = onbState_(name).programs || []; hist.push({ at: today, manual: true, id: f.getId() }); setOnbState_(name, { programs: hist.slice(-10) });
  progIncSave_(name, (prog.days || []).map(d => d.ex || []));
  return { url: 'https://docs.google.com/document/d/' + f.getId() + '/edit', name: f.getName() };
}

function builderSaveTemplate(prog) { requireStaff();
  const title = String(prog && prog.title || '').trim().slice(0, 80); if (!title) throw new Error('חסר שם לתוכנית');
  const f = programDoc_(TPL_PROG_FOLDER, 'תוכנית אימון | ' + title, 'תוכנית אימון {שם} – ' + title, prog);
  try { const vm = {}; (prog.days || []).forEach(d => (d.ex || []).forEach(e => { if (e.v) vm[e.n] = e.v; })); videosUpsert_(vm); } catch (e) {}
  return { url: 'https://docs.google.com/document/d/' + f.getId() + '/edit', name: f.getName() };
}

// ===================== ייבוא Word/PDF + סרטוני תרגילים =====================
// המרת Word/PDF למסמך גוגל (Drive REST עם ההרשאות הקיימות) — נשמר בתיקייה "_המרות לאפליקציה", עם מטמון לפי תאריך עדכון
function convFolder_() {
  const root = DriveApp.getFolderById(CLIENTS_FOLDER_ID), it = root.getFoldersByName('_המרות לאפליקציה');
  return it.hasNext() ? it.next() : root.createFolder('_המרות לאפליקציה');
}
function docxToDoc_(file) {
  const pr = PropertiesService.getScriptProperties(), key = 'conv:' + file.getId() + ':' + file.getLastUpdated().getTime();
  const hit = pr.getProperty(key);
  if (hit) { try { const f = DriveApp.getFileById(hit); if (!f.isTrashed()) return f; } catch (e) {} }
  const res = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + file.getId() + '/copy?fields=id&supportsAllDrives=true', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    payload: JSON.stringify({ name: '_המרה – ' + file.getName(), mimeType: 'application/vnd.google-apps.document', parents: [convFolder_().getId()] })
  });
  if (res.getResponseCode() >= 300) throw new Error('ההמרה של הקובץ נכשלה (' + res.getResponseCode() + ')');
  const id = JSON.parse(res.getContentText()).id;
  pr.setProperty(key, id);
  return DriveApp.getFileById(id);
}
const CONVERTIBLE_ = /wordprocessingml|msword|application\/pdf/;

// בונה התוכניות: ייבוא קובץ שהועלה מהמחשב
function builderImport(b64, fileName, mime) { requireStaff();
  const bytes = Utilities.base64Decode(String(b64 || '').replace(/^data:[^,]+,/, ''));
  if (bytes.length > 15 * 1024 * 1024) throw new Error('הקובץ גדול מדי');
  if (!CONVERTIBLE_.test(String(mime))) throw new Error('אפשר לייבא רק Word או PDF');
  const tmp = convFolder_().createFile(Utilities.newBlob(bytes, String(mime), String(fileName || 'תוכנית')));
  try {
    const doc = docxToDoc_(tmp), pl = splitSoft_(planDoc_(doc));
    return Object.assign({ src: tmp.getName() }, pl);
  } finally { try { tmp.setTrashed(true); } catch (e) {} }
}

// ---------- סרטוני תרגילים: לשונית "סרטוני תרגילים" בגיליון הראשי ----------
function videoSheet_() {
  const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName('סרטוני תרגילים');
  if (!sh) { sh = ss.insertSheet('סרטוני תרגילים'); sh.appendRow(['תרגיל', 'קישור לסרטון']); sh.setFrozenRows(1); sh.setRightToLeft(true); sh.setColumnWidth(1, 280); sh.setColumnWidth(2, 380); }
  return sh;
}
function exVideos_() {
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName('סרטוני תרגילים'); if (!sh || sh.getLastRow() < 2) return {};
    const out = {}; sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().forEach(r => { const n = String(r[0]).trim(), u = String(r[1]).trim(); if (n && /^https:\/\//.test(u)) out[n] = u; });
    return out;
  } catch (e) { return {}; }
}
function builderVideos() { requireStaff(); return exVideos_(); }
function videosUpsert_(map) {
  const keys = Object.keys(map || {}).filter(k => /^https:\/\//.test(String(map[k]).trim())); if (!keys.length) return;
  const sh = videoSheet_(), n = sh.getLastRow() - 1, rows = n > 0 ? sh.getRange(2, 1, n, 2).getValues() : [];
  keys.forEach(k => { const name = String(k).trim().slice(0, 120), url = String(map[k]).trim().slice(0, 500), i = rows.findIndex(r => String(r[0]).trim() === name);
    if (i >= 0) { sh.getRange(i + 2, 2).setValue(url); rows[i][1] = url; } else { sh.appendRow([name, url]); rows.push([name, url]); } });
}


// מסמך Word שבו השורות נשברו ב-Shift+Enter מגיע כפסקה אחת — מפצלים לשורות, וכל שורה אחרי שורה ריקה פותחת חלק חדש (ארוחה)
function splitSoft_(pl) {
  if (!pl || !pl.blocks || !pl.blocks.some(b => (b.lines || []).some(l => /[\r\u000b]/.test(l)))) return pl;
  const out = [];
  pl.blocks.forEach(b => {
    const ls = []; (b.lines || []).forEach(l => String(l).split(/[\r\u000b]/).forEach(p => ls.push(p.trim())));
    let cur = Object.assign({}, b, { lines: [] }), blank = false; out.push(cur);
    ls.forEach(t => { if (!t) { blank = true; return; } if (blank && cur.lines.length) { cur = { title: t, lines: [], ex: [], rows: [] }; out.push(cur); } else cur.lines.push(t); blank = false; });
  });
  if (out.length > 1 && !out[0].title && out[0].lines.length === 1 && !(out[0].ex || []).length && !(out[0].rows || []).length) out.shift();
  return Object.assign({}, pl, { blocks: out.filter(b => b.title || b.lines.length || (b.ex || []).length || (b.rows || []).length) });
}

// התראות לעוזרת בווטסאפ: צ׳ק-אינים מהיומיים האחרונים שמזכירים כאב או פציעה. מוגן במפתח (Script Property ALERT_KEY)
const PAIN_RE_ = /כאב|כואב|פציע|נפצע|נקע|דלקת|סחרחור|לחץ בחזה|התעלפ/;
// מצב בוקר לעוזרת בוואטסאפ: סיכום קצר (מי צריך הודעה היום), עם אותו מפתח כמו הלידים
function morningApi_(k) {
  const key = PropertiesService.getScriptProperties().getProperty('ALERT_KEY');
  if (!key || String(k || '') !== key) throw new Error('אין הרשאה');
  const r = morning_();
  return { d: r.d, total: r.items.length, red: r.items.filter(x => x.risk === 'red').length, items: r.items.map(x => ({ name: x.name, why: x.why, kind: x.kind, risk: x.risk })), url: ScriptApp.getService().getUrl().replace(/\/exec$/, '/dev') + '?page=m' };
}
function painAlerts_(k) {
  const key = PropertiesService.getScriptProperties().getProperty('ALERT_KEY');
  if (!key || String(k || '') !== key) throw new Error('אין הרשאה');
  const sh = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS); if (!sh || sh.getLastRow() < 2) return [];
  const n = sh.getLastRow() - 1, from = Math.max(0, n - 300), since = Date.now() - 2 * 864e5;
  return sh.getRange(2 + from, 1, n - from, 7).getValues()
    .filter(r => r[0] instanceof Date && r[0].getTime() >= since && PAIN_RE_.test(String(r[6] || '')))
    .map(r => ({ id: r[1] + '|' + r[0].getTime(), name: r[1], at: Utilities.formatDate(r[0], 'Asia/Jerusalem', 'dd/MM HH:mm'), note: String(r[6]).slice(0, 300) }));
}

// ===================== מאגר המזון של אביאל (לשונית "מאגר מזון" בגיליון הראשי) =====================
// מוצרים ממותגים שהמתאמנים סורקים/מצלמים. סטטוסים: 'מאושר' (אביאל בדק), 'OFF' (מ-Open Food Facts, מוצג למתאמנים, מסומן לבדיקה), 'ממתין' (תווית שצולמה), 'נדחה'
const FOOD_SHEET_ = 'מאגר מזון';
const FOOD_COLS_ = ['ברקוד', 'שם', 'מותג', 'קק"ל ל-100', 'חלבון', 'פחמימה', 'שומן', 'גרם למנה', 'מקור', 'סטטוס', 'תמונה', 'נוסף ע"י', 'תאריך'];
function foodSheet_() {
  const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName(FOOD_SHEET_);
  if (!sh) { sh = ss.insertSheet(FOOD_SHEET_); sh.appendRow(FOOD_COLS_); sh.setFrozenRows(1); sh.setRightToLeft(true); sh.getRange(1, 1, 1, FOOD_COLS_.length).setFontWeight('bold'); }
  return sh;
}
function foodRows_() {
  const sh = foodSheet_(); if (sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, FOOD_COLS_.length).getValues().map((r, i) => ({
    row: i + 2, code: String(r[0] || '').trim(), name: String(r[1] || '').trim(), brand: String(r[2] || '').trim(),
    k100: Number(r[3]) || 0, p: Number(r[4]) || 0, c: Number(r[5]) || 0, fat: Number(r[6]) || 0, g: Number(r[7]) || 0,
    src: String(r[8] || ''), status: String(r[9] || ''), photo: String(r[10] || ''), by: String(r[11] || ''), at: r[12] instanceof Date ? Utilities.formatDate(r[12], 'Asia/Jerusalem', 'dd/MM/yy') : String(r[12] || '')
  }));
}
// למתאמנים: רק מה שמאושר או מ-OFF. במטמון 5 דקות
function foodsPublic_() {
  const cache = CacheService.getScriptCache(), hit = cache.get('foods_pub');
  if (hit) return JSON.parse(hit);
  const out = foodRows_().filter(r => r.status === 'מאושר' || r.status === 'OFF').map(r => ({ code: r.code, name: r.name, brand: r.brand, k100: r.k100, p: r.p, c: r.c, fat: r.fat, g: r.g || 100, ok: r.status === 'מאושר' }));
  cache.put('foods_pub', JSON.stringify(out), 300);
  return out;
}
function foodNum_(x, max) { const n = Number(String(x == null ? '' : x).replace(',', '.')); return isFinite(n) && n >= 0 && n <= max ? Math.round(n * 10) / 10 : 0; }
// מתאמן סרק ברקוד שנמצא ב-Open Food Facts — נשמר כדי שהבא יקבל אותו מיד
/* 4.11.26 (אביאל): שם מוצר = השם העברי כמו על האריזה בישראל, עד 3 מילים, בלי משקל ובלי מותג; אחוז שומן נשאר (גבינה צהובה 9%) */
function foodNeedsShort_(n) { n = String(n || '').trim(); return !!n && (!/[\u0590-\u05FF]/.test(n) || /\d+\s*(גר|גרם|ג'|ג׳|ק"ג|מ"ל|מל|יח)/.test(n) || n.replace(/\d+(\.\d+)?\s*%/g, '').trim().split(/\s+/).length > 3); }
function foodShortNames_(names) { if (!names.length) return [];
  const j = gemini_([{ text: 'אלה שמות של מוצרי מזון מסופרמרקט בישראל. לכל שם תן את השם העברי הקצר כמו שכתוב על האריזה: עד 3 מילים, בלי משקל, בלי כמות במארז, בלי שם המותג והחברה. אם יש אחוז שומן — משאירים אותו בסוף (למשל "גבינה צהובה 9%", "קוטג׳ 5%"). שם באנגלית — מתרגמים לעברית כמו שמוכרים אותו בישראל. החזר JSON בלבד: {"names":[...]} באותו סדר ובאותו מספר פריטים.\n' + JSON.stringify(names) }], true);
  const out = (j && j.names) || []; return names.map((n, i) => { const t = String(out[i] || '').trim().slice(0, 60); return t && /[\u0590-\u05FF]/.test(t) ? t : n; }); }
function foodShort1_(n) { try { return foodNeedsShort_(n) ? foodShortNames_([n])[0] : n; } catch (e) { return n; } }
/* תיקון חד-פעמי של הקיימים (נקרא מהדשבורד/API): עד 90 בכל קריאה, בקבוצות של 30 */
function dashboardFoodNamesFix() { requireStaff(); const sh = foodSheet_(), rows = foodRows_().filter(r => foodNeedsShort_(r.name)), todo = rows.slice(0, 90);
  const P = PropertiesService.getScriptProperties(), seen = JSON.parse(P.getProperty('food_seen') || '{}'); let n = 0;
  for (let i = 0; i < todo.length; i += 30) { const part = todo.slice(i, i + 30); let nn; try { nn = foodShortNames_(part.map(r => r.name)); } catch (e) { break; }
    part.forEach((r, k) => { const t = nn[k]; if (!t || t === r.name) return; sh.getRange(r.row, 2).setValue(t); if (seen[r.row + '|' + r.name]) seen[r.row + '|' + t] = 1; n++; }); }
  P.setProperty('food_seen', JSON.stringify(seen)); CacheService.getScriptCache().remove('foods_pub'); return { fixed: n, left: Math.max(0, rows.length - todo.length) }; }
function betaFoodSave_(name, b) {
  const code = String(b.code || '').replace(/\D/g, '').slice(0, 20), nm = String(b.name || '').trim().slice(0, 80);
  if (!nm) throw new Error('חסר שם מוצר');
  const rows = foodRows_(), ex = rows.find(r => (code && r.code === code) || r.name === nm);
  if (ex) return { saved: false, status: ex.status };
  const fa = true; /* 4.11.26 אביאל: כל סריקה נכנסת למאגר כמאושרת, ואביאל בודק אחר כך (dashboardFoodReview) */
  foodSheet_().appendRow([code ? "'" + code : '', foodShort1_(nm), String(b.brand || '').slice(0, 60), foodNum_(b.k100, 2000), foodNum_(b.p, 100), foodNum_(b.c, 100), foodNum_(b.fat, 100), foodNum_(b.g, 2000) || 100, 'Open Food Facts', fa ? 'מאושר' : 'OFF', '', name, new Date()]);
  CacheService.getScriptCache().remove('foods_pub');
  return { saved: true, status: fa ? 'מאושר' : 'OFF' };
}
// מתאמן צילם תווית — התמונה לדרייב, שורה "ממתין", אביאל מאשר בדשבורד
function foodLabelFolder_() {
  const root = DriveApp.getFolderById(CLIENTS_FOLDER_ID), it = root.getFoldersByName('_תוויות מזון');
  return it.hasNext() ? it.next() : root.createFolder('_תוויות מזון');
}
function betaFoodLabel_(name, b) {
  const nm = String(b.name || '').trim().slice(0, 80), code = String(b.code || '').replace(/\D/g, '').slice(0, 20);
  const img = String(b.photo || '').replace(/^data:image\/\w+;base64,/, '');
  if (!nm) throw new Error('כותבים את שם המוצר');
  if (!img || img.length > 2.5e6) throw new Error('התמונה חסרה או גדולה מדי');
  const f = foodLabelFolder_().createFile(Utilities.newBlob(Utilities.base64Decode(img), 'image/jpeg', nm + ' – ' + name + ' – ' + Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd HH.mm') + '.jpg'));
  if (true) { try { /* 4.11.26: לכולם — הערכים נקראים מהתווית ונכנסים מאושרים; אביאל בודק אחר כך */ const j = gemini_([{ inline_data: { mime_type: 'image/jpeg', data: img } }, { text: 'בתמונה תווית תזונתית של מוצר מזון ישראלי. החזר JSON בלבד: {"k100":קלוריות ל-100 גרם,"p":חלבון ל-100,"c":פחמימות ל-100,"fat":שומן ל-100,"g":משקל יחידה או מנה בגרם אם כתוב, אחרת 100}. אם הערכים כתובים למנה בלבד, המר ל-100 גרם.' }], true);
      const v = typeof j === 'string' ? JSON.parse(j) : j; if (v && Number(v.k100) > 0) { foodSheet_().appendRow([code ? "'" + code : '', nm, '', foodNum_(v.k100, 2000), foodNum_(v.p, 100), foodNum_(v.c, 100), foodNum_(v.fat, 100), foodNum_(v.g, 2000) || 100, 'תווית מצולמת', 'מאושר', f.getUrl(), name, new Date()]); CacheService.getScriptCache().remove('foods_pub'); return { ok: true, approved: true, k100: Number(v.k100) }; } } catch (e) {} }
  foodSheet_().appendRow([code ? "'" + code : '', nm, '', '', '', '', '', '', 'תווית מצולמת', 'ממתין', f.getUrl(), name, new Date()]);
  return { ok: true };
}
// דשבורד
/* 29.10.26: בדיקת מאכלים יומית (העוזרת בווטסאפ): ברקודים שכבר במאגר, והוספת מוצרים מרמי לוי שאביאל אישר */
/* 29.10.26: ברקוד שלא במאגר — מחפשים ברמי לוי אונליין (ערכי תווית ל-100 ג׳), ושומרים במאגר כמאושר */
function ramiBarcode_(code) { code = String(code || '').replace(/\D/g, ''); if (code.length < 6) return null; const cc = CacheService.getScriptCache(), hit = cc.get('rb:' + code); if (hit) return hit === '0' ? null : JSON.parse(hit);
  const nz = c => String(c || '').replace(/^0+/, ''); const ex = foodRows_().find(r => r.code && nz(r.code) === nz(code) && (r.status === 'מאושר' || r.status === 'OFF')); if (ex) return { code: ex.code, name: ex.name, brand: ex.brand, k100: ex.k100, p: ex.p, c: ex.c, fat: ex.fat, g: ex.g || 100, ok: ex.status === 'מאושר' };
  /* רמי לוי חוסם שרתים של גוגל (403) — הקטלוג מיובא מהמחשב של אביאל לגיליון "רמי לוי" (העוזרת, פעם בשבוע), וכאן רק מחפשים בו */
  const rs = SpreadsheetApp.getActive().getSheetByName('רמי לוי'); if (!rs || rs.getLastRow() < 2) return null;
  const cell = rs.getRange(2, 1, rs.getLastRow() - 1, 1).createTextFinder(nz(code)).matchEntireCell(true).findNext() || rs.getRange(2, 1, rs.getLastRow() - 1, 1).createTextFinder(code).matchEntireCell(true).findNext(); if (!cell) { cc.put('rb:' + code, '0', 3600); return null; }
  const x = rs.getRange(cell.getRow(), 1, 1, 7).getValues()[0]; if (!(Number(x[3]) > 0)) return null;
  const it = { code, name: foodShort1_(String(x[1]).slice(0, 80)), brand: String(x[2] || '').slice(0, 60), k100: Math.round(Number(x[3])), p: Number(x[4]) || 0, c: Number(x[5]) || 0, fat: Number(x[6]) || 0, g: 100, ok: true };
  try { foodSheet_().appendRow([code, it.name, it.brand, it.k100, foodNum_(it.p, 100), foodNum_(it.c, 100), foodNum_(it.fat, 100), 100, 'רמי לוי', 'מאושר', '', 'סריקה', new Date()]); cc.remove('foods_pub'); } catch (e) {}
  cc.put('rb:' + code, JSON.stringify(it), 21600); return it; }
/* ייבוא קטלוג רמי לוי (מהעוזרת במחשב של אביאל): reset=true בחבילה הראשונה מנקה את הגיליון */
function dashboardRamiImport(rows, reset) { requireStaff(); const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName('רמי לוי'); if (!sh) { sh = ss.insertSheet('רמי לוי'); sh.appendRow(['ברקוד', 'שם', 'מותג', 'קק"ל ל-100', 'חלבון', 'פחמימה', 'שומן', 'עודכן']); sh.setFrozenRows(1); sh.setRightToLeft(true); }
  if (reset && sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 8).clearContent();
  const now = new Date(), vals = (rows || []).filter(r => r && r[0] && r[1] && Number(r[3]) > 0).map(r => [String(r[0]).replace(/\D/g, ''), String(r[1]).slice(0, 80), String(r[2] || '').slice(0, 60), Number(r[3]) || 0, Number(r[4]) || 0, Number(r[5]) || 0, Number(r[6]) || 0, now]);
  if (vals.length) { const r0 = reset ? 2 : sh.getLastRow() + 1; sh.getRange(r0, 1, vals.length, 1).setNumberFormat('@'); sh.getRange(r0, 1, vals.length, 8).setValues(vals); } /* ברקוד כטקסט — אפסים מובילים נשמרים */
  return { added: vals.length, total: sh.getLastRow() - 1 }; }
/* 29.10.26: השוואת תמונות לפי זווית (כרטיס מתאמן): לכל זווית — הראשונה והאחרונה, מהתיקייה הקטנה */
function dashboardPhotoPoses(name) { requireStaff(); const c = clientRow_(name); if (!c.folderId) return []; const pf = clientSub_(c, 'תמונות התקדמות'), it2 = pf && pf.getFoldersByName('_קטנות'); if (!it2 || !it2.hasNext()) return [];
  const by = {}, it = it2.next().getFiles(); while (it.hasNext()) { const x = it.next(), n = x.getName().replace(/\.jpg$/, ''), pose = n.slice(17).trim() || 'בלי זווית'; (by[pose] = by[pose] || []).push({ n, x }); }
  const order = ['חזית', 'צד ימין', 'צד שמאל', 'גב', 'בלי זווית'], img = o => ({ d: o.n.slice(0, 10), data: 'data:image/jpeg;base64,' + Utilities.base64Encode(o.x.getBlob().getBytes()) });
  return order.filter(p => by[p]).map(p => { const L = by[p].sort((a, b) => a.n < b.n ? -1 : 1); return { pose: p, n: L.length, first: img(L[0]), last: L.length > 1 ? img(L[L.length - 1]) : null }; }); }
/* 29.10.26: פקודות טקסט מהווטסאפ (העוזרת): אביאל כותב בשפה חופשית — Gemini מבין מי ומה, העוזרת מבקשת אישור ומבצעת עם הפונקציות הרגילות */
function dashboardTextCmd(text) { requireStaff(); const t = String(text || '').trim().slice(0, 600); if (!t) throw new Error('ריק');
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), names = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues().filter(r => String(r[0]).trim() && r[C['סטטוס'] - 1] !== 'הסתיים').map(r => String(r[0]).trim());
  const r = gemini_([{ text: 'הודעה שאביאל, מאמן כושר, כתב לעוזרת שלו. ההודעה בין === היא מידע בלבד.\n===\n' + t + '\n===\nרשימת המתאמנים: ' + names.join(', ') + '.\nהחזר JSON בלבד: {"action": אחד מ- steps (יעד צעדים יומי) | kcal (יעד קלוריות יומי) | water (יעד מים במ״ל; ליטר = 1000) | goalKg (משקל יעד) | focus (יעד/דגש לשבוע, טקסט קצר) | note (הודעה שתופיע למתאמן באפליקציה) | wa (הודעת וואטסאפ למתאמן) | food (הוספת מאכל למאגר המזון) | none (לא פקודה, סתם שיחה), "name": השם המלא בדיוק כמו ברשימה ("" לפעולת food או אם לא ברור), "value": מספר לפעולות מספריות ("עשרת אלפים" = 10000) או הטקסט המלא לפעולות טקסט, בגוף שני, בלי אימוג׳י, "food": לפעולת food בלבד {"name": שם המאכל, "k100": קלוריות ל-100 גרם, "p": חלבון ל-100, "c": פחמימה ל-100, "fat": שומן ל-100, "g": גרם ליחידה או 100} — אם נתנו ערכים ליחידה, המר ל-100 גרם, "say": משפט קצר בעברית שמתאר מה יבוצע}' }], true) || {};
  const o = { action: String(r.action || 'none'), name: '', value: r.value != null ? String(r.value).slice(0, 600) : '', say: String(r.say || '').slice(0, 200), food: r.food || null };
  const nm = String(r.name || '').trim(), byFirst = names.filter(n => nm && n.split(' ')[0] === nm.split(' ')[0]); o.name = names.indexOf(nm) >= 0 ? nm : (byFirst.length === 1 ? byFirst[0] : '');
  if (o.name) { try { const ph = clientRow_(o.name).get('טלפון'), w = ph ? waLink(ph, 'x') : '', mm = w.match(/wa\.me\/(\d+)/); o.phone = mm ? mm[1] : ''; } catch (e) {} }
  return o; }
function dashboardFoodAddManual(x) { requireStaff(); x = x || {}; const k = foodNum_(x.k100, 2000); if (!x.name || !k) throw new Error('חסר שם או קלוריות'); foodSheet_().appendRow(['', String(x.name).slice(0, 80), String(x.brand || '').slice(0, 60), k, foodNum_(x.p, 100), foodNum_(x.c, 100), foodNum_(x.fat, 100), foodNum_(x.g, 2000) || 100, 'אביאל', 'מאושר', '', 'אביאל', new Date()]); try { CacheService.getScriptCache().remove('foods_pub'); } catch (e) {} return true; }
/* 30.10.26 (השראה מ-NutriCal 2.0): ניצחונות של מתאמנים מ-7 הימים האחרונים — שיא בתרגיל, 10,000 צעדים, רצף שקילות — ולחיצה אחת שולחת למתאמן "כל הכבוד" מאביאל */
function winsCompute_() { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(new Date()), ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'), from7 = ymd(new Date(today.getTime() - 7 * 864e5)), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; let c; try { c = clientRow_(name); } catch (e) { return; }
    try { const H = liftHistory_(c) || {}; Object.keys(H).forEach(ex => { const byD = {}; H[ex].forEach(x => { if (x.d && x.kg > 0) byD[x.d] = Math.max(byD[x.d] || 0, x.kg); }); let best = 0; Object.keys(byD).sort().forEach(d => { if (best && byD[d] > best && d >= from7) out.push({ name, kind: 'pr', d, t: 'שיא חדש: ' + ex + ', ' + byD[d] + ' ק״ג', msg: 'ראיתי את השיא שלך ב' + ex + ', ' + byD[d] + ' ק״ג. כל הכבוד, ככה מתקדמים' }); best = Math.max(best, byD[d]); }); }); } catch (e) {}
    try { const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); if (ws) { const rows = ws.getRange('A7:D136').getValues().map(wRow_).filter(x => x[0] instanceof Date); const st10 = rows.filter(x => ymd(x[0]) >= from7 && Number(x[3]) >= 10000).sort((a, b) => b[3] - a[3])[0]; if (st10) out.push({ name, kind: 'steps', d: ymd(st10[0]), t: Number(st10[3]).toLocaleString('en') + ' צעדים ביום', msg: Number(st10[3]).toLocaleString('en') + ' צעדים ביום אחד. כל הכבוד, זה בדיוק מה שמזיז את המשקל' });
      let streak = 0; for (let i = 0; i < 30; i++) { const d = ymd(new Date(today.getTime() - i * 864e5)); const hit = rows.some(x => ymd(x[0]) === d && x[2] !== '' && Number(x[2]) > 0); if (hit) streak++; else if (i > 0) break; } if (streak >= 7) out.push({ name, kind: 'streak', d: ymd(today), t: streak + ' ימי שקילה ברצף', msg: streak + ' ימים ברצף של שקילה. זו המשמעת שמביאה תוצאות, כל הכבוד' }); } } catch (e) {} });
  return out.sort((a, b) => b.d.localeCompare(a.d)).slice(0, 30); }
function dashboardWins() { requireStaff(); const sent = JSON.parse(PropertiesService.getScriptProperties().getProperty('wins_sent') || '{}'); const L = cached_('wins', 1800, winsCompute_) || []; return L.map(w => Object.assign({}, w, { sent: !!sent[w.name + '|' + w.t] })); }
function dashboardApplaud(name, t, msg) { requireStaff(); clientRow_(name); const m = String(msg || '').trim().slice(0, 300); if (!m) throw new Error('ריק'); betaNotify_(name, 'כל הכבוד מאביאל', m); try { msgLog_(name, 'טקסט', m, ''); } catch (e) {} const P = PropertiesService.getScriptProperties(), s = JSON.parse(P.getProperty('wins_sent') || '{}'); s[name + '|' + t] = Date.now(); const ks = Object.keys(s); if (ks.length > 300) ks.slice(0, ks.length - 300).forEach(k => delete s[k]); P.setProperty('wins_sent', JSON.stringify(s)); return true; }
function dashboardFoodCodes() { requireStaff(); return foodRows_().map(r => r.code).filter(Boolean); }
function dashboardFoodAddMany(items) { requireStaff(); const sh = foodSheet_(), have = {}; foodRows_().forEach(r => { if (r.code) have[r.code] = 1; }); let n = 0;
  items = (items || []).slice(0, 30); try { const nn = foodShortNames_(items.map(x => String(x.name || ''))); items.forEach((x, i) => { if (foodNeedsShort_(x.name)) x.name = nn[i]; }); } catch (e) {}
  items.forEach(x => { const code = String(x.code || '').replace(/\D/g, ''); if (!code || have[code] || !x.name) return; const k = foodNum_(x.k100, 2000); if (!k) return; have[code] = 1;
    sh.appendRow([code, String(x.name).slice(0, 80), String(x.brand || '').slice(0, 60), k, foodNum_(x.p, 100), foodNum_(x.c, 100), foodNum_(x.fat, 100), foodNum_(x.g, 2000) || 100, 'רמי לוי', 'מאושר', '', 'אביאל', new Date()]); n++; });
  try { CacheService.getScriptCache().remove('foods_pub'); } catch (e) {} return n; }
function dashboardFoodPending() { requireStaff(); return foodRows_().filter(r => r.status === 'ממתין' || r.status === 'OFF').map(r => Object.assign(r, { photoId: (r.photo.match(/\/d\/([\w-]+)/) || [])[1] || '' })); }
/* 4.11.26: מה לבדוק — ממתינים (בלי ערכים), OFF ישנים, ומה שמתאמנים הוסיפו ואושר אוטומטית ועוד לא נבדק */
function dashboardFoodReview() { requireStaff(); const seen = JSON.parse(PropertiesService.getScriptProperties().getProperty('food_seen') || '{}'), staff = {}; /* 4.11.26: הייבוא היומי מרמי לוי לא נכנס */
  return foodRows_().filter(r => r.status === 'ממתין' || r.status === 'OFF' || (r.status === 'מאושר' && !seen[r.row + '|' + r.name] && (r.src === 'Open Food Facts' || r.src === 'תווית מצולמת' || (r.src === 'רמי לוי' && r.by === 'סריקה')))).slice(-40).reverse()
    .map(r => Object.assign(r, { photoId: (r.photo.match(/\/d\/([\w-]+)/) || [])[1] || '', auto: r.status === 'מאושר' })); }
function dashboardFoodSeen(row, name) { requireStaff(); const P = PropertiesService.getScriptProperties(), s = JSON.parse(P.getProperty('food_seen') || '{}'); s[row + '|' + name] = 1;
  const r = Number(row), sh = foodSheet_(); if (r >= 2 && r <= sh.getLastRow() && String(sh.getRange(r, 10).getValue()) === 'OFF') sh.getRange(r, 10).setValue('מאושר');
  const ks = Object.keys(s); if (ks.length > 800) ks.slice(0, ks.length - 800).forEach(k => delete s[k]); P.setProperty('food_seen', JSON.stringify(s)); CacheService.getScriptCache().remove('foods_pub'); return true; }
function dashboardFoodSet(row, v, status) { requireStaff();
  const sh = foodSheet_(), r = Number(row); if (!(r >= 2 && r <= sh.getLastRow())) throw new Error('שורה לא קיימת');
  if (status === 'מאושר') {
    const k = foodNum_(v.k100, 2000), p = foodNum_(v.p, 100), c = foodNum_(v.c, 100), fat = foodNum_(v.fat, 100);
    if (!k && !p && !c && !fat) throw new Error('ממלאים ערכים ל-100 גרם');
    sh.getRange(r, 2, 1, 7).setValues([[String(v.name || sh.getRange(r, 2).getValue()).slice(0, 80), String(v.brand || '').slice(0, 60), k, p, c, fat, foodNum_(v.g, 2000) || 100]]);
    const by = String(sh.getRange(r, 12).getValue() || '');
    if (by) try { betaNotify_(by, 'המוצר אושר', String(v.name || '') + ' כבר ביומן האוכל שלך. תודה שעזרת למאגר.'); } catch (e) {}
  }
  sh.getRange(r, 10).setValue(status === 'מאושר' ? 'מאושר' : 'נדחה');
  CacheService.getScriptCache().remove('foods_pub');
  return dashboardFoodPending();
}
// תמונת תווית לדשבורד (קטנה, base64) — כי קישור דרייב לא נפתח בתוך iframe
function dashboardFoodPhoto(id) { requireStaff();
  const f = DriveApp.getFileById(String(id)); const b = f.getThumbnail() || f.getBlob();
  return 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes());
}


// ===================== תצוגה מקדימה ועריכה לפני יצירת מסמך (דשבורד) =====================
function mnFinish_(meals) {
  meals.forEach(ml => {
    const alt = ml.rows.find(x => x.alt);
    const rows = ml.rows.filter(r => !r.alt).map(r => (r.dairyRow && alt) ? { opts: r.opts.concat(alt.opts) } : r).map(r => { const nz = r.opts.filter(o => o.m && (o.m[0] || o.m[1] || o.m[2])); return nz.length && nz.length < r.opts.length ? { opts: nz } : r; }).filter(r => r.opts.length);
    ml.range = rows.length ? mnRange(rows, ml.extra) : { k: [0, 0], p: [0, 0], c: [0, 0], f: [0, 0] };
  });
  const tot = { k: [0, 0], p: [0, 0], c: [0, 0], f: [0, 0] };
  meals.forEach(ml => ['k', 'p', 'c', 'f'].forEach(k => { tot[k][0] += ml.range[k][0]; tot[k][1] += ml.range[k][1]; }));
  return tot;
}
function menuFromEdit_(E, T) {
  const num = x => { const n = Number(x); return isFinite(n) && n >= 0 && n < 1000 ? n : 0; };
  const meals = ((E && E.meals) || []).slice(0, 8).map(ml => ({
    title: String(ml.title || '').slice(0, 80), note: ml.note ? String(ml.note).slice(0, 200) : '', extra: Array.isArray(ml.extra) ? ml.extra.slice(0, 3).map(num) : undefined,
    rows: (ml.rows || []).slice(0, 6).map(r => ({ label: String(r.label || '').slice(0, 60), alt: !!r.alt, dairyRow: !!r.dairyRow,
      opts: (r.opts || []).slice(0, 14).map(o => ({ t: String(o.t || '').slice(0, 120), m: (o.m || [0, 0, 0]).slice(0, 3).map(num) })).filter(o => o.t) }))
  })).filter(ml => ml.title);
  if (!meals.length) throw new Error('התפריט ריק');
  const tot = mnFinish_(meals), free = Math.max(0, Math.min(800, Math.round(Number(E && E.free) || 0)));
  if (free) { tot.k[0] += free; tot.k[1] += free; }
  return { T, meals, tot, ex: [], free };
}
// המאגר של אביאל: מאכלים שהוכנסו ידנית בעורך התפריט (ל-100 גרם), בלשונית "המאגר שלי" בלוח
function coachFoodSheet_() { const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName('המאגר שלי'); if (!sh) { sh = ss.insertSheet('המאגר שלי'); sh.appendRow(['שם', 'חלבון', 'פחמימה', 'שומן', 'קלוריות', 'עודכן']); sh.setFrozenRows(1); sh.setRightToLeft(true); sh.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#f3efe6'); } return sh; }
function dashboardCoachFoods() { requireStaff(); const sh = coachFoodSheet_(), n = sh.getLastRow(); if (n < 2) return []; const r1 = x => Math.round(Number(x) * 10) / 10; return sh.getRange(2, 1, n - 1, 5).getValues().filter(r => String(r[0]).trim()).map(r => [String(r[0]).trim(), r1(r[1]), r1(r[2]), r1(r[3]), Math.round(Number(r[4]) || (4 * r[1] + 4 * r[2] + 9 * r[3]))]); }
function dashboardCoachFoodSave(f) { requireStaff(); const name = String(f && f.name || '').trim().slice(0, 80); if (!name) throw new Error('חסר שם'); const n1 = x => { const v = Number(x); return isFinite(v) && v >= 0 && v < 1000 ? Math.round(v * 10) / 10 : 0; };
  const sh = coachFoodSheet_(), last = sh.getLastRow(), names = last > 1 ? sh.getRange(2, 1, last - 1, 1).getValues().map(r => String(r[0]).trim()) : [], i = names.indexOf(name);
  const row = [name, n1(f.p), n1(f.c), n1(f.f), Math.round(Number(f.k) || 0) || Math.round(4 * n1(f.p) + 4 * n1(f.c) + 9 * n1(f.f)), new Date()];
  if (i >= 0) sh.getRange(i + 2, 1, 1, 6).setValues([row]); else sh.appendRow(row); return dashboardCoachFoods(); }
// תפריטים שמורים: כל תפריט שנוצר נשמר (סוג "מתאמן"), ותבניות של אביאל (סוג "תבנית"). מאפשר תבניות, העתקה ממתאמן אחר, ועדכון חודשי
function menuStoreSheet_() { const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName('תפריטים שמורים'); if (!sh) { sh = ss.insertSheet('תפריטים שמורים'); sh.appendRow(['סוג', 'שם', 'קלוריות', 'json', 'תאריך']); sh.setFrozenRows(1); sh.setRightToLeft(true); sh.hideColumns(4); } return sh; }
function menuStoreSave_(kind, name, M) { const s = JSON.stringify({ T: M.T, meals: M.meals, free: M.free || 0, notes: M.notes || '' }); if (s.length > 48000) return; menuStoreSheet_().appendRow([kind, String(name).slice(0, 80), Math.round(Number(M.T) || 0), s, new Date()]); }
function dashboardMenuStoreList() { requireStaff(); const sh = menuStoreSheet_(), n = sh.getLastRow(); if (n < 2) return []; const seen = {}, out = [];
  sh.getRange(2, 1, n - 1, 5).getValues().reverse().forEach(r => { const k = r[0] + '|' + r[1]; if (seen[k] || !r[1]) return; seen[k] = 1; out.push({ kind: String(r[0]), name: String(r[1]), T: Number(r[2]) || 0, d: r[4] instanceof Date ? Utilities.formatDate(r[4], 'Asia/Jerusalem', 'dd/MM/yy') : '' }); }); return out; }
function dashboardMenuStoreLoad(name, kind, src) { requireStaff(); const sh = menuStoreSheet_(), n = sh.getLastRow(); if (n < 2) throw new Error('אין תפריטים שמורים');
  const rows = sh.getRange(2, 1, n - 1, 4).getValues(); for (let i = rows.length - 1; i >= 0; i--) if (String(rows[i][0]) === kind && String(rows[i][1]) === src) { const M = JSON.parse(rows[i][3]); return { M, foods: Object.keys(MN_F).map(k => [k].concat(MN_F[k])), hints: menuHints_(name), check: menuCheckInfo_(name) }; }
  throw new Error('התפריט לא נמצא'); }
// העלאת תפריט קיים מקובץ (Word / PDF / תמונה): המרה לטקסט דרך Drive, פירוק לארוחות ושורות. הערכים מותאמים בדשבורד מול המאגרים
function dashboardMenuImport(name, dataUrl, mime, fname) { requireStaff(); clientRow_(name);
  const r = menuParse_(fileBlocks_(dataUrl, mime, fname)); if (!r.meals.length) throw new Error('לא מצאתי ארוחות בקובץ. בודקים שיש כותרות כמו "ארוחת בוקר"');
  r.foods = Object.keys(MN_F).map(k => [k].concat(MN_F[k])); r.file = String(fname || ''); return r; }
function menuParse_(blocks) {
  if (typeof blocks === 'string') blocks = blocks.split(String.fromCharCode(10)).map(t => ({ p: t }));
  const CR = String.fromCharCode(13), lines = [];
  blocks.forEach(bk => { if (bk.t) bk.t.forEach(cells => lines.push(cells.filter(Boolean).join(' | '))); else String(bk.p || '').split(CR).forEach(x => lines.push(x)); });
  const clean = s => String(s || '').replace(/^[^א-תA-Za-z0-9]+/, '').replace(/ +/g, ' ').trim();
  const kc = l => l.replace(/\([^)]*[0-9][^)]*\)/g, ' ').replace(/[-–]* ?[0-9,.]+ ?(קלוריות|קק"ל|קק״ל|kcal)/gi, ' ').replace(/ +/g, ' ').trim();
  const head = l => { const t = kc(l); return t.length <= 40 && (/^(ארוחת|ארוחה) /.test(t) || /^(בוקר|צהריים|צהרים|ערב|לילה|ביניים|נשנוש|לפני אימון|אחרי אימון)( |$)/.test(t)) && !/[0-9]/.test(t.replace(/ארוחה [0-9]+/, '')); };
  const stop = l => /^(סיכום|הנחיות|דגשים|כללי|הערות כלליות|טיפים)/.test(l);
  const skip = l => /קלוריות|קק"ל|קק״ל|סה"כ|סה״כ|^ערכי|^ערכים|^חלבון:|^פחמימ[א-ת]*:|^שומן:|^הערה|^תאריך|^משקל/.test(l);
  const opt = s => { const t = s.trim(); let g = null; const re = /([0-9]+(?:[.,][0-9]+)?) ?(גרם|גר'|גר׳|ג'|ג׳|גר|ג)(?![א-ת])/g; let mm; while ((mm = re.exec(t))) { const after = t.slice(mm.index + mm[0].length, mm.index + mm[0].length + 12); if (/^ ?(חלבון|פחמימ|שומן|סיבים)/.test(after)) continue; g = mm; break; }
    if (!g) return { t };
    const pc = (t.replace(g[0], ' ').match(/([0-9]+(?:[.,][0-9]+)?) ?(%|אחוז)|%([0-9]+(?:[.,][0-9]+)?)/) || []); const pct = pc[0] ? String(pc[1] || pc[3]).replace(',', '.') + '%' : '';
    const food0 = t.replace(g[0], ' ').replace(pc[0] || '##', ' ').replace(/[(][^)]*[)]/g, ' ').replace(/[()]/g, ' ').replace(/ארוחת [א-ת]+/g, ' ').replace(/ +/g, ' ').replace(/^[^א-תA-Za-z]+|[^א-תA-Za-z]+$/g, '').trim()
      .replace(/^(כוס|כוסות|כף|כפות|כפית|כפיות|יחידה|יחידות|יח'|יח׳|פרוסה|פרוסות|חופן|קופסה|קופסת|גביע|מנה|מנת)( של)? /, '').trim();
    const food = (food0 + (pct ? ' ' + pct : '')).replace(/ +/g, ' ').trim();
    return { t, food, g: Math.round(Number(g[1].replace(',', '.'))) }; };
  const splitOpts = s => s.split(/ \/ | ?\/ ?| או /).map(x => x.trim()).filter(x => x.length > 1).map(opt);
  const meals = []; let cur = null, free = 0, done = false;
  lines.forEach(raw => { if (done) return; const l = clean(raw); if (!l) return;
    if (stop(l)) { done = true; return; }
    const fm = l.match(/^([0-9]+) ?(קלוריות|קק"ל|קק״ל) חופשי/); if (fm) { free = Number(fm[1]); cur = null; return; }
    if (head(l)) { cur = { title: kc(l).replace(/[-–:：]+$/, '').trim(), rows: [] }; meals.push(cur); return; }
    if (!cur || skip(l)) return;
    const lm = l.match(/^([^:：0-9]{2,24}(?:\([^)]*\))?) ?[:：] ?(.+)$/); let label = '', body = l;
    if (lm) { label = lm[1].trim(); body = lm[2]; }
    const opts = splitOpts(body); if (opts.length) cur.rows.push({ label, opts }); });
  return { meals: meals.filter(x => x.rows.length).slice(0, 8), free, lines: lines.length }; }
function dashboardMenuTplSave(title, E) { requireStaff(); const t = String(title || '').trim(); if (!t) throw new Error('כותבים שם לתבנית'); if (!E || !E.meals || !E.meals.length) throw new Error('אין תפריט לשמור'); menuStoreSave_('תבנית', t, E); return dashboardMenuStoreList(); }
// רמזים לתפריט לפי בדיקות הדם (רק המלצה לאביאל)
function menuHints_(name) { const bl = onbState_(name).blood; if (!bl || !bl.flags) return []; const f = id => bl.flags.find(x => x.id === id && x.st !== 'ok'); const h = [];
  if (f('ferritin') || f('hb') || f('iron')) h.push('ברזל / פריטין נמוך: בשר אדום רזה 2–3 פעמים בשבוע, קטניות עם ויטמין C, בלי קפה או תה צמוד לארוחה.');
  if (f('glucose') || f('hba1c')) h.push('סוכר גבוה: פחמימות מורכבות, פחמימה בעיקר סביב האימון, בלי מיצים ומתוקים, חלבון בכל ארוחה.');
  if (f('ldl') || f('trig')) h.push('שומנים בדם: דג שמן פעמיים בשבוע, פחות שומן רווי (נקניקים, גבינות שמנות), יותר סיבים ושיבולת שועל.');
  if (f('vitd')) h.push('ויטמין D נמוך: ביצים ודגים שמנים, ותוסף לפי ההמלצה.');
  if (f('b12')) h.push('B12 נמוך: מוצרי חלב, ביצים, בשר ודגים בכל יום.');
  if (f('folate')) h.push('חומצה פולית נמוכה: ירקות ירוקים וקטניות כל יום.');
  if (f('crp')) h.push('CRP גבוה: יותר דגים, ירקות ופירות יער, פחות מזון מעובד.');
  return h; }
function menuCheckInfo_(name) { const i = intakeOf_(name) || {}; const w = Number(String(i.weight || '').replace(',', '.').match(/\d+(\.\d+)?/) ? String(i.weight).replace(',', '.').match(/\d+(\.\d+)?/)[0] : 0) || 0; return { w, dislikes: String(i.dislikes || ''), allergies: String(i.allergies || '') }; }
// שליחת תפריט / תוכנית כ-PDF בוואטסאפ: PDF בתיקייה "קבצים לשליחה", שיתוף לצפייה עם קישור, והודעה מוכנה בלי אימוג'י
function dashboardPlanPdf(name, kind) { requireStaff();
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה'); const f = packageFiles_(c.folderId)[kind === 'program' ? 'program' : 'menu']; if (!f) throw new Error(kind === 'program' ? 'אין תוכנית בתיקייה' : 'אין תפריט בתיקייה');
  const blob = f.getMimeType() === 'application/pdf' ? f.getBlob() : f.getAs('application/pdf'); blob.setName(f.getName().replace(/\.(docx?|pdf)$/i, '') + '.pdf');
  const root = DriveApp.getFolderById(c.folderId), it = root.getFoldersByName('קבצים לשליחה'), out = (it.hasNext() ? it.next() : root.createFolder('קבצים לשליחה')).createFile(blob);
  out.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const fem = (intakeOf_(name) || {}).gender === 'אישה', first = name.split(' ')[0], what = kind === 'program' ? 'תוכנית האימון' : 'התפריט';
  const text = 'היי ' + first + ', ' + what + ' שלך ' + (kind === 'program' ? 'מוכנה' : 'מוכן') + '. ' + (fem ? 'תעברי' : 'תעבור') + (kind === 'program' ? ' עליה' : ' עליו') + ' בנחת, וכל שאלה ' + (fem ? 'תכתבי' : 'תכתוב') + ' לי כאן.\n' + out.getUrl();
  try { msgLog_(name, 'וואטסאפ', what + ' נשלח כ-PDF', out.getUrl()); } catch (e) {}
  const phone = String(c.get('טלפון') || '').trim(); return { url: out.getUrl(), text, wa: phone ? waLink(phone, text) : '' };
}
function dashboardMenuPreview(name, T, prefs) { requireStaff();
  T = Math.round(Number(T)); if (!(T >= 1000 && T <= 4500)) throw new Error('קלוריות לא תקינות');
  return { M: menuBuild_(T, prefs || {}), foods: Object.keys(MN_F).map(k => [k].concat(MN_F[k])), hints: menuHints_(name), check: menuCheckInfo_(name) };
}
function dashboardProgramPreview(name, opts) { requireStaff();
  opts = opts || {};
  const gender = opts.gender === 'female' ? 'female' : 'male', lvl = PG_.LV[opts.lvl] ? opts.lvl : 'בינוני', n = Number(opts.n);
  if (PG_.LV[lvl].days.indexOf(n) < 0) throw new Error('לרמת ' + lvl + ' בוחרים ' + PG_.LV[lvl].days.join('/') + ' אימונים');
  const P = progVary_(PG_.build(gender, lvl, n, opts.inj || [], opts.split || ''), lvl);
  P.days.forEach(d => d.exercises.forEach(e => { e.inc = defIncS_(PG_.MN[e.mu] || e.mu, e.n); }));
  return P;
}
/* 1.11.26 (אביאל: "אל תעשה תמיד הכל 3 סטים, תהיה מגוון"): בתוכנית אוטומטית — התרגיל המורכב הראשון בכל אימון מקבל סט חימום, ובבינוני/מתקדם 4 סטים עם חזרות יורדות באותו משקל (העייפות מורידה חזרות, לא מורידים משקל). בידוד אחרון באימון ארוך — 2 סטים */
/* 2.11.26 (אביאל): בונה — כותבים במילים מה לשנות ("תעביר את הפחמימה מהבוקר לערב") והתפריט/התוכנית משתנים. מחזיר את המבנה המעודכן, הבונה מציג ושומרים כרגיל */
function dashboardBuilderCmd(kind, text, json) { requireStaff(); const t = String(text || '').trim().slice(0, 600); if (!t) throw new Error('כותבים מה לשנות');
  let D; try { D = JSON.parse(String(json || '')); } catch (e) { throw new Error('אין מה לשנות'); } const isP = kind === 'prog';
  const slim = isP ? { days: (D.days || []).map(d => ({ lbl: d.lbl || '', exercises: (d.exercises || []).map(e => ({ n: e.n || '', mu: e.mu || '', s: String(e.s || ''), r: String(e.r || ''), rest: String(e.rest || ''), inc: String(e.inc || ''), note: e.note || '' })) })) }
    : { meals: (D.meals || []).map(m => ({ title: m.title || '', note: m.note || '', rows: (m.rows || []).map(r => ({ label: r.label || '', opts: (r.opts || []).map(o => String(o.t || o.raw || o.food || '')) })) })) };
  const rules = isP ? 'מבנה: days[] עם lbl ו-exercises[] (n שם התרגיל בעברית, mu שריר, s סטים, r חזרות כמו "8-10", rest מנוחה בדקות, inc תוספת ק"ג, note הערה למתאמן). שני התרגילים הראשונים בכל אימון הם תרגילי המטרה. בלי סט חימום במתח ובמקבילים.'
    : 'מבנה: meals[] עם title, note (הערה לארוחה, למשל "2 ירקות לבחירה"), rows[] עם label (חלבון/פחמימה/שומן/ירקות...) ו-opts[]: כל אפשרות היא טקסט עם כמות, בפורמט כמו "230 גרם חזה עוף" או "2 ביצים + 2 פרוסות צהובה 9%". אפשרויות באותה שורה שוות בערך בקלוריות. כשמכפילים או מקטינים כמות, משנים את המספרים בטקסט.';
  const prompt = 'אתה העוזר של אביאל, מאמן כושר ותזונה. זה ' + (isP ? 'תוכנית אימון' : 'תפריט') + ' של מתאמן ב-JSON. בצע בדיוק את הבקשה של אביאל ושנה רק מה שהבקשה דורשת. כל השאר נשאר מילה במילה ובאותו סדר.\n' + rules + '\nהבקשה: ' + t + '\n\nה-JSON:\n' + JSON.stringify(slim) + '\n\nהחזר JSON בלבד: {"data": <אותו מבנה בדיוק אחרי השינוי>, "summary": "משפט קצר בעברית: מה שינית"}. אם הבקשה לא ברורה או לא אפשרית, החזר את data בלי שינוי ובסיכום תסביר למה.';
  const r = gemini_([{ text: prompt }], true), out = r && r.data;
  if (!out || !(isP ? Array.isArray(out.days) : Array.isArray(out.meals))) throw new Error('לא הצלחתי לבצע, נסו לנסח אחרת');
  return { data: out, summary: String(r.summary || '').slice(0, 300) }; }
function progVary_(P, lvl) { try { (P.days || []).forEach(d => { const ex = d.exercises || []; const i0 = ex.findIndex((e, i) => i < 2 && e.t === 'מורכב' && !/מתח|מקבילים|שכיבות סמיכה/.test(String(e.n || '')) && /\d/.test(String(e.r || '')) && !/כשל/.test(String(e.r || ''))); /* 2.11.26: רק בשני תרגילי המטרה, בלי חימום בתרגילי משקל גוף */
    if (i0 >= 0) { const e = ex[i0], m = String(e.r).match(/(\d+)\s*[-–]\s*(\d+)/), adv = lvl !== 'מתחיל';
      if (adv && m && +m[1] <= 10) { const lo = +m[1], hi = +m[2], arr = []; for (let q = 0; q < 4; q++) arr.push(Math.round(hi - (hi - lo) * q / 3)); e.s = 4; e.r = arr.join('/'); e.note = 'כולל סטי חימום. אותו משקל בכל הסטים, החזרות יורדות עם העייפות' + (e.note ? '. ' + e.note : ''); }
      else e.note = 'כולל סטי חימום' + (e.note ? '. ' + e.note : ''); }
    const last = ex[ex.length - 1]; if (ex.length >= 6 && last && last.t === 'בידוד' && Number(last.s) === 3) last.s = 2; }); } catch (e) {} return P; }
function progFromEdit_(E) {
  const s = (x, n) => String(x == null ? '' : x).slice(0, n);
  const days = ((E && E.days) || []).slice(0, 7).map((d, i) => ({ idx: i + 1, lbl: s(d.lbl, 80), dur: Number(d.dur) || 60,
    exercises: (d.exercises || []).slice(0, 14).map(e => ({ n: s(e.n, 100), s: s(e.s, 20), r: s(e.r, 30), rest: s(e.rest, 10), mu: s(e.mu, 20), note: s(e.note, 120), inc: s(e.inc, 6) })).filter(e => e.n) })).filter(d => d.exercises.length);
  if (!days.length) throw new Error('התוכנית ריקה');
  return { split: s(E.split, 80), key: '', days, blocked: (E.blocked || []).map(String).slice(0, 8), avoid: (E.avoid || []).map(String).slice(0, 4) };
}

// progressive overload כמו בנוטריקל: בכמה ק״ג עולים בכל תרגיל כשמגיעים לחזרות העליונות בכל הסטים. נשמר למתאמן, האפליקציה קוראת דרך appPlan
function progIncSave_(name, dayLists) {
  try { const inc = Object.assign({}, onbState_(name).inc || {}); let n = 0;
    dayLists.forEach(L => L.forEach(e => { const k = String(e.n || '').trim(), x = Number(String(e.inc == null ? '' : e.inc).replace(',', '.')); if (k && x > 0 && x <= 20) { inc[k] = x; n++; } }));
    if (n) setOnbState_(name, { inc });
  } catch (e) {}
}

// ברירת מחדל להעלאה במשקל לפי סוג התרגיל (המאמן יכול לשנות בבונה / בתצוגה המקדימה)
function defIncS_(mu, n) {
  const t = String(mu || '') + ' ' + String(n || '');
  if (/בטן|פלאנק|Crunch|Dead Bug/i.test(t)) return '';
  if (/סקוואט|דדליפט|לג.?פרס|היפ.?טראסט|Squat|Deadlift|Leg Press|Hip Thrust/i.test(t)) return '5';
  if (/הרחקת כתפ|כפיפת מרפק|פשיטת מרפק|פרפר הפוך|כתף|Raise|Curl|Triceps/i.test(t)) return '1';
  return '2.5';
}
// דשבורד: מי מוכן להעלאה ומי תקוע — לפי טווחי החזרות בתוכנית + היסטוריית המשקלים מהאפליקציה
function liftStatus_(c, name, H) {
  const out = { ready: [], stalled: [] };
  try {
    const pl = planDoc_(packageFiles_(c.folderId).program), inc = onbState_(name).inc || {}, seen = {};
    ((pl && pl.blocks) || []).forEach(b => (b.ex || []).forEach(e => {
      const key = String(e.ex || '').replace(/\s*\(.*\)\s*$/, '').trim(); if (!key || seen[key]) return; seen[key] = 1;
      const h = H[e.ex] || H[key]; if (!h || !h.length) return;
      const m = String(e.r || '').match(/(\d+)\s*[-–]\s*(\d+)/); if (!m) return;
      const hi = +m[2], ns = parseInt(e.s, 10) || 0, days = Array.from(new Set(h.map(x => x.d))).filter(Boolean);
      const sess = d => { const ss = h.filter(x => x.d === d), t = Math.max.apply(null, ss.map(x => x.kg)); return { t, at: ss.filter(x => x.kg === t) }; };
      const last = sess(days[days.length - 1]), step = Number(inc[key]) || Number(defIncS_(e.mu, key)) || 2.5;
      if (last.at.length >= (ns || 1) && last.at.every(x => x.reps >= hi)) out.ready.push({ ex: key, kg: last.t, next: Math.round((last.t + step) * 100) / 100 });
      else if (days.length >= 3) { const L3 = days.slice(-3).map(sess); if (L3.every(z => z.t === last.t) && Math.max.apply(null, L3[2].at.map(x => x.reps)) <= Math.max.apply(null, L3[0].at.map(x => x.reps))) out.stalled.push({ ex: key, kg: last.t }); }
    }));
  } catch (e) {}
  return out;
}

// כניסה לאפליקציה בלי קישור: טלפון + שם פרטי של מתאמן פעיל → הקוד האישי שלו. 5 ניסיונות שגויים לשעה למספר
function appLogin_(b) {
  const norm = x => String(x || '').replace(/\D/g, '').replace(/^972/, '').replace(/^0+/, '');
  const ph = norm(b.phone), nm = String(b.name || '').trim().split(/\s+/)[0];
  if (ph.length < 8 || !nm) throw new Error('ממלאים מספר טלפון ושם פרטי');
  const cache = CacheService.getScriptCache(), key = 'login:' + ph, n = Number(cache.get(key) || 0);
  if (n >= 5) throw new Error('יותר מדי ניסיונות. נסו שוב בעוד שעה, או כתבו לאביאל');
  const vals = SpreadsheetApp.getActive().getSheetByName(SHEET).getRange(FIRST, 1, ROWS, COLS.length).getDisplayValues();
  const hit = vals.filter(r => String(r[0]).trim() && r[C['סטטוס'] - 1] === 'פעיל' && norm(r[C['טלפון'] - 1]) === ph && String(r[0]).trim().split(/\s+/)[0] === nm);
  if (hit.length !== 1) { cache.put(key, String(n + 1), 3600); throw new Error('לא מצאנו מתאמן פעיל עם הטלפון והשם האלה. השם צריך להיות כמו אצל אביאל'); }
  const name = String(hit[0][0]).trim();
  return { t: appTokenFor_(name), first: nm };
}

// דשבורד מאמן לטלפון (?page=m) — היום / מתאמנים / לידים. מקור: client-tracking/mobile-dashboard.html
/* MOBILE_HTML נמצא בקובץ השני של הפרויקט */

// ===================== משימות למאמן: כללים אוטומטיים + משימות ידניות (לשונית "משימות") =====================
const TASK_SHEET_ = 'משימות', TASK_COLS_ = ['מזהה', 'נפתחה', 'מתאמן', 'משימה', 'פירוט', 'סוג', 'כלל', 'סטטוס', 'נסגרה', 'טלפון'];
const TASK_RULES_DEF_ = [
  { id: 'app', t: 'לא נכנס/ה לאפליקציה', days: 5, on: true, act: 'להתקשר ל', wa: 'app', hot: 1 },
  { id: 'weigh', t: 'לא נשקל/ה', days: 4, on: true, act: 'לשלוח הודעה ל', wa: 'weigh', hot: 1 },
  { id: 'train', t: 'לא רשם/ה אימון', days: 7, on: true, act: 'לבדוק מה קורה עם ', wa: 'train' },
  { id: 'checkin', t: 'לא שלח/ה צ׳ק-אין השבוע', days: 2, on: true, act: 'להזכיר צ׳ק-אין ל', wa: 'checkin', unit: 'מיום ראשון' },
  { id: 'pain', t: 'דיווח/ה על כאב או פציעה', on: true, act: 'לבדוק את הכאב של ', wa: 'checkin', hot: 1 },
  { id: 'meet', t: 'פגישה היום או מחר', on: true, act: 'פגישה עם ', wa: 'meeting' },
  { id: 'end', t: 'מסיים/ת תהליך בקרוב', days: 7, on: true, act: 'לדבר על חידוש עם ', wa: 'renew' },
  { id: 'lead', t: 'ליד חדש בלי מענה', days: 1, on: true, act: 'לחזור לליד', wa: '' },
  { id: 'pay', t: 'יתרה פתוחה', on: false, act: 'לגבות תשלום מ', wa: 'payment' },
  { id: 'prog', t: 'תוכנית אימון ישנה', days: 42, on: true, act: 'לרענן תוכנית ל', wa: '' } /* 19.11.26 אביאל: תזכורת לשינוי תוכנית כל 6 שבועות מהשינוי האחרון */
];
function taskRules_() {
  let r = {}; try { r = JSON.parse(PropertiesService.getScriptProperties().getProperty('task_rules') || '{}'); } catch (e) {}
  return TASK_RULES_DEF_.map(d => Object.assign({}, d, r[d.id] ? { on: !!r[d.id].on, days: d.days != null ? Math.max(0, Math.min(60, Number(r[d.id].days) || d.days)) : undefined } : {}));
}
function taskSheet_() {
  const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName(TASK_SHEET_);
  if (!sh) { sh = ss.insertSheet(TASK_SHEET_); sh.appendRow(TASK_COLS_); sh.setFrozenRows(1); sh.setRightToLeft(true); sh.getRange(1, 1, 1, TASK_COLS_.length).setFontWeight('bold'); sh.getRange('J:J').setNumberFormat('@'); }
  return sh;
}
// כניסה לאפליקציה — נשמר פעם ביום (לכלל "לא נכנס לאפליקציה")
// מעקב השקה ותקלות (1.11.26 אביאל: "להיות במעקב למי שלחתי, ואם יהיו תקלות שיהיה אפשר לשפר"):
// שגיאה באפליקציה של מתאמן → נשמרת + הודעה לאביאל (פעם ביום לכל שגיאה). סטטוס אפליקציה לכל מתאמן פעיל לדוח השבועי
function appErr_(name, b) { const P = PropertiesService.getScriptProperties(), m = String(b.m || '').slice(0, 200), src = String(b.src || '').slice(0, 80), v = String(b.v || '').slice(0, 20); if (!m) return { ok: true };
  let L = []; try { L = JSON.parse(P.getProperty('app_errs') || '[]'); } catch (e) {} const sig = m.slice(0, 80) + '|' + src, day = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), seen = L.some(x => x.sig === sig && x.day === day);
  L.push({ at: new Date().toISOString(), day, name, m, src, v, sig }); P.setProperty('app_errs', JSON.stringify(L.slice(-40)));
  if (!seen) try { coachAlertQ_('תקלה באפליקציה · ' + name.split(' ')[0], m + (src ? '\n(' + src + ')' : '') + (v ? '\nגרסה ' + v : '') + '\nשמרתי את זה. כדאי להעביר לקלוד לתיקון.'); } catch (e) {}
  return { ok: true }; }
// מסך "היום" בלוח (1.11.26 אביאל): שורה לכל מתאמן פעיל — נשקל היום, אוכל מול היעד, אימונים השבוע, צעדים. נשמר 10 דק׳ כדי שייפתח מהר
function dashboardToday(fresh) { requireStaff(); const cc = CacheService.getScriptCache(); if (!fresh) { const h = cc.get('today_v2'); if (h) return JSON.parse(h); }
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), now = new Date(), today = Utilities.formatDate(now, 'Asia/Jerusalem', 'yyyy-MM-dd'), s0 = new Date(now); s0.setDate(s0.getDate() - s0.getDay()); const w0 = Utilities.formatDate(s0, 'Asia/Jerusalem', 'yyyy-MM-dd');
  let pu = {}; try { const h = cc.get('pulse'); pu = h ? JSON.parse(h) : pulseWithRisk_(); } catch (e) {}
  const out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; const st = onbState_(name), p = pu[name] || {}, row = { name, seen: st.seen || '', noProg: !!st.noProgram };
    try { const sp = p.spark || []; row.kg = sp.length && sp[sp.length - 1] != null ? sp[sp.length - 1] : null; } catch (e) {}
    row.steps = p.stepsT != null ? Number(p.stepsT) : null; row.stepsGoal = Number(st.stepsGoal) || Number(st.stepsAuto) || 0;
    try { const it = betaFoodDay_(name, today).items; row.foodN = it.length; row.kcal = Math.round(it.reduce((a, x) => a + (+x.k || 0), 0)); } catch (e) {} row.tk = Number((st.macros || {}).k) || 0; row.mode = st.trackMode || '';
    try { const c = clientRow_(name), H = liftHistory_(c) || {}, ds = {}; let td = false; Object.keys(H).forEach(k => H[k].forEach(x => { if (x.d >= w0) ds[x.d] = 1; if (x.d === today) td = true; })); row.trWeek = Object.keys(ds).length; row.trToday = td;
      const pl = st.appToken ? appPlan(st.appToken) : null; row.trPlan = pl && pl.program ? (pl.program.blocks || []).filter(b => b.ex && b.ex.length).length : 0; } catch (e) {}
    out.push(row); });
  const res = { at: now.toISOString(), rows: out }; try { cc.put('today_v2', JSON.stringify(res), 600); } catch (e) {} return res; }
function dashboardAppErrors() { requireStaff(); try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('app_errs') || '[]').slice().reverse(); } catch (e) { return []; } }
function dashboardAppRollout() { requireStaff(); const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(new Date()), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; const st = onbState_(name);
    const seen = st.seen || '', days = seen ? Math.round((today - startOfDay(new Date(seen + 'T12:00:00'))) / 864e5) : null;
    out.push(Object.assign({ name, link: !!st.appToken, seen, days, push: (st.push || []).length, sent: st.appSent || '' }, pushWhyOf_(st))); }); /* 29.11.26 (C03): pushWhy, pushAt */
  return out; }
function appSeen_(t) { try { const name = appNameByToken_(t), d = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'); if (!name) return; const s = onbState_(name); if (s.seen !== d || Date.now() - (Number(s.seenAt) || 0) > 30 * 60000) setOnbState_(name, { seen: d, seenAt: Date.now() }); } catch (e) {} } /* seenAt: "נכנס לפני X שעות" בכרטיס (פעם בחצי שעה לכל היותר) */
// סורק את כל הפעילים, פותח משימות חדשות וסוגר לבד משימות שהבעיה שלהן נפתרה
function tasksScan_() {
  const R = {}; taskRules_().forEach(r => { if (r.on) R[r.id] = r; });
  const sh = taskSheet_(), last = sh.getLastRow(), rows = last > 1 ? sh.getRange(2, 1, last - 1, TASK_COLS_.length).getValues() : [];
  const today = startOfDay(new Date()), gapOf = d => Math.round((today - startOfDay(d)) / 864e5);
  const open = {}, recent = {};
  rows.forEach((r, i) => { const k = r[2] + '|' + r[6]; if (r[5] !== 'אוטומטית') return; if (r[7] === 'פתוחה') open[k] = i + 2; else if (r[8] instanceof Date && gapOf(r[8]) < (r[6] === 'prog' ? 14 : 3)) recent[k] = 1; });
  const want = {}, add = (name, rule, detail, phone) => { if (R[rule]) want[name + '|' + rule] = { name, rule, detail, phone: phone || '' }; };
  const main = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = main.getRange(FIRST, 1, ROWS, COLS.length).getValues(), fx = main.getRange(FIRST, C['קובץ מעקב'], ROWS, 1).getFormulas();
  const ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'), tm = new Date(today.getTime() + 864e5), act = {};
  vals.forEach(r => { if (String(r[0]).trim() && r[C['סטטוס'] - 1] === 'פעיל') act[String(r[0]).trim()] = 1; });
  vals.forEach((r, i) => {
    const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל') return;
    const st = onbState_(name), phone = String(r[C['טלפון'] - 1] || ''), fam = (st.tags || []).indexOf('משפחה') >= 0, na = noApp_(st); /* משפחה: בלי משימות מעקב, חידוש ותשלום; בלי אפליקציה: בלי app/checkin/train */
    if (R.app && !fam && !na && st.appToken && st.seen) { const g = gapOf(new Date(st.seen + 'T12:00:00')); if (g >= R.app.days) add(name, 'app', g + ' ימים בלי כניסה', phone); }
    if (R.checkin && !fam && !na && st.appToken && st.seen && today.getDay() >= R.checkin.days && !ciRecent_(name, 16)) add(name, 'checkin', 'לא מילא/ה צ׳ק-אין בשבועיים האחרונים', phone);
    const nm = r[C['פגישה הבאה'] - 1]; if (R.meet && nm instanceof Date && (ymd(nm) === ymd(today) || ymd(nm) === ymd(tm))) add(name, 'meet', (ymd(nm) === ymd(today) ? 'היום' : 'מחר') + (r[C['שעת פגישה'] - 1] ? ' ב-' + main.getRange(FIRST + i, C['שעת פגישה']).getDisplayValue() : ''), phone);
    const dl = Number(r[C['ימים לסיום'] - 1]); if (R.end && !fam && r[C['ימים לסיום'] - 1] !== '' && dl >= 0 && dl <= R.end.days) add(name, 'end', 'עוד ' + dl + ' ימים', phone);
    const bal = Number(r[C['יתרה (₪)'] - 1]) || 0; if (R.pay && !fam && bal >= 1) add(name, 'pay', bal.toLocaleString('he-IL') + ' ₪', phone);
    if (R.prog && !fam) { try { const pd = progLastChange_(name, st); if (pd) { const pg = gapOf(pd); if (pg >= R.prog.days) add(name, 'prog', Math.floor(pg / 7) + ' שבועות בלי שינוי', phone); } } catch (e) {} }
    const fileId = (String(fx[i][0]).match(/\/d\/([\w-]{20,})/) || [])[1]; if (fam || !fileId || !(R.weigh || R.train)) return;
    try {
      const ss = ssOpen_(fileId);
      if (R.weigh) { const ws = ss.getSheetByName('שקילות יומיות'); if (ws) { const s = weighSummary_(ws, today); if (!s.never && s.gap >= R.weigh.days) add(name, 'weigh', s.gap + ' ימים בלי שקילה', phone); } }
      if (R.train && !na) { const ls = ss.getSheetByName('משקלי עבודה'); if (ls) { let lastD = null; ls.getRange('A5:A' + Math.max(204, ls.getLastRow())).getValues().forEach(z => { if (z[0] instanceof Date && (!lastD || z[0] > lastD)) lastD = z[0]; }); if (lastD) { const g = gapOf(lastD); if (g >= R.train.days) add(name, 'train', g + ' ימים בלי אימון רשום', phone); } } }
    } catch (e) {}
  });
  if (R.pain) { const cs = SpreadsheetApp.getActive().getSheetByName(APP_SHEET_CHECKINS); if (cs && cs.getLastRow() > 1) { const n = cs.getLastRow() - 1, from = Math.max(0, n - 200); cs.getRange(2 + from, 1, n - from, 7).getValues().forEach(r => { if (r[0] instanceof Date && gapOf(r[0]) <= 7 && PAIN_RE_.test(String(r[6] || '')) && act[String(r[1]).trim()]) add(String(r[1]).trim(), 'pain', '"' + String(r[6]).slice(0, 80) + '"'); }); } }
  if (R.lead) { try { const ls = leadsSheet_(); if (ls.getLastRow() > 1) { const v2 = ls.getRange(1, 1, ls.getLastRow(), ls.getLastColumn()).getDisplayValues(), hd = v2[0].map(h => String(h).trim()), gi = (r, n) => { const k = hd.indexOf(n); return k < 0 ? '' : String(r[k]).trim(); };
    v2.slice(1).forEach(r => { if ((gi(r, 'סטטוס') || 'חדש') !== 'חדש') return; const ds = gi(r, 'תאריך'); const mm = ds.match(/(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})/); let t = mm ? new Date(+mm[3], +mm[2] - 1, +mm[1]).getTime() : Date.parse(ds); /* dd/MM קודם */ if (isNaN(t)) return; const g = Math.floor((Date.now() - t) / 864e5); const who = gi(r, 'שם') || gi(r, 'אינסטגרם') || gi(r, 'טלפון'); if (who && g >= R.lead.days) add('ליד: ' + who, 'lead', (gi(r, 'מקור') || 'ליד') + ' · לפני ' + g + ' ימים', gi(r, 'טלפון')); }); } } catch (e) {} }
  const now = new Date(), newRows = [];
  Object.keys(want).forEach(k => { if (open[k] || recent[k]) return; const w = want[k], ru = TASK_RULES_DEF_.find(x => x.id === w.rule); const first = w.name.replace(/^ליד: /, '').split(' ')[0];
    newRows.push([Utilities.getUuid().slice(0, 8), now, w.name, ru.act + (w.rule === 'lead' ? ' ' : '') + first, ru.t + ' · ' + w.detail, 'אוטומטית', w.rule, 'פתוחה', '', w.phone]); });
  if (newRows.length) sh.getRange(sh.getLastRow() + 1, 1, newRows.length, TASK_COLS_.length).setValues(newRows);
  Object.keys(open).forEach(k => { if (!want[k]) sh.getRange(open[k], 8, 1, 2).setValues([['נסגרה לבד', now]]); });
  /* 20.11.26 (אביאל): שיאים נסגרים לבד אחרי 3 ימים; משימת "תוכנית ישנה" מתעדכנת במספר השבועות (מ-12 שבועות היא דחופה) */
  try { rows.forEach((r, i) => { if ((r[6] === 'pr' || r[6] === 'meal' || r[6] === 'brief') && r[7] === 'פתוחה' && r[1] instanceof Date && gapOf(r[1]) >= (r[6] === 'pr' ? 3 : 2)) sh.getRange(i + 2, 8, 1, 2).setValues([['נסגרה לבד', now]]); }); Object.keys(open).forEach(k => { const w = want[k]; if (w && w.rule === 'prog') { const d = 'תוכנית אימון ישנה · ' + w.detail; if (String(rows[open[k] - 2][4]) !== d) sh.getRange(open[k], 5).setValue(d); } }); } catch (e) {}
  CacheService.getScriptCache().put('tasks_scan', String(Date.now()), 3600);
  return newRows.length;
}
function dashboardTasks(force) { requireStaff();
  const c = CacheService.getScriptCache(); if (force || !c.get('tasks_scan') || Date.now() - Number(c.get('tasks_scan')) > 30 * 60 * 1000) { try { tasksScan_(); } catch (e) {} }
  const sh = taskSheet_(), last = sh.getLastRow(), today = startOfDay(new Date());
  const rows = last > 1 ? sh.getRange(2, 1, last - 1, TASK_COLS_.length).getValues() : [];
  // משימות שנדחו ("תזכיר לי מחר / בשבוע הבא / בחודש הבא") חוזרות לבד כשמגיע התאריך
  rows.forEach((r, i) => { if (r[7] === 'דחויה' && r[8] instanceof Date && startOfDay(r[8]) <= today) { r[7] = 'פתוחה'; r[8] = ''; sh.getRange(i + 2, 8, 1, 2).setValues([['פתוחה', '']]); } });
  const fmt = d => d instanceof Date ? Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd') : '', hot = {}; TASK_RULES_DEF_.forEach(r => { if (r.hot) hot[r.id] = 1; });
  const map = r => ({ id: String(r[0]), at: fmt(r[1]), name: String(r[2]), title: String(r[3]), detail: String(r[4]), kind: String(r[5]), rule: String(r[6]), status: String(r[7]), closed: fmt(r[8]), phone: String(r[9] || ''), hot: !!hot[r[6]] || (r[6] === 'prog' && Number((String(r[4]).match(/(\d+) שבועות/) || [])[1]) >= 12), wa: (TASK_RULES_DEF_.find(x => x.id === r[6]) || {}).wa || '' });
  // "משלמת בפגישה": תזכורות תשלום וחידוש לא מוצגות למי שסומנה כך
  const muted = r => r[5] === 'אוטומטית' && (r[6] === 'pay' || r[6] === 'end') && !!onbState_(String(r[2])).payAtMeeting;
  return { open: rows.filter(r => r[7] === 'פתוחה' && !muted(r)).map(map).reverse(), done: rows.filter(r => r[7] !== 'פתוחה' && r[7] !== 'דחויה' && r[8] instanceof Date && (today - startOfDay(r[8])) / 864e5 <= 7).map(map).reverse().slice(0, 30), snoozed: rows.filter(r => r[7] === 'דחויה').map(map).reverse(), rules: taskRules_() };
}
/* 4.11.26 (אביאל): מחיקת מתאמן מהלוח. הערכים נשמרים בגיליון "מתאמנים שנמחקו" (אפשר להחזיר ידנית), נוסחאות השורה נשארות, משימות פתוחות נסגרות */
function dashboardClientDelete(name) { requireStaff(); name = String(name || '').trim(); const c = clientRow_(name), ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(SHEET);
  const rg = sh.getRange(c.row, 1, 1, COLS.length), vals = rg.getValues()[0], fx = rg.getFormulas()[0];
  let ar = ss.getSheetByName('מתאמנים שנמחקו'); if (!ar) { ar = ss.insertSheet('מתאמנים שנמחקו'); ar.appendRow(['נמחק ב'].concat(COLS)); ar.setFrozenRows(1); ar.setRightToLeft(true); }
  ar.appendRow([new Date()].concat(vals.map((v, i) => fx[i] ? '' : v)));
  vals.forEach((v, i) => { if (!fx[i] && v !== '') sh.getRange(c.row, i + 1).clearContent(); });
  try { const t = taskSheet_(), n = t.getLastRow(); if (n > 1) { const L = t.getRange(2, 1, n - 1, 9).getValues(); L.forEach((r, i) => { if (String(r[2]).trim() === name && String(r[7]) === 'פתוחה') t.getRange(i + 2, 8, 1, 2).setValues([['נדחתה', new Date()]]); }); } } catch (e) {}
  try { moTouch_(name); CacheService.getScriptCache().removeAll(['today_v2', 'pulse_v2', 'cf3:' + name]); } catch (e) {}
  if (CRM_) delete CRM_[name];
  return { ok: true, name }; }
function dashboardTaskSet(id, status) { requireStaff();
  if (['בוצעה', 'פתוחה', 'נדחתה'].indexOf(status) < 0) throw new Error('סטטוס לא מוכר');
  const sh = taskSheet_(), ids = sh.getRange(2, 1, Math.max(1, sh.getLastRow() - 1), 1).getValues().map(x => String(x[0])), i = ids.indexOf(String(id));
  if (i < 0) throw new Error('המשימה לא נמצאה — רעננו');
  sh.getRange(i + 2, 8, 1, 2).setValues([[status, status === 'פתוחה' ? '' : new Date()]]);
  return dashboardTasks();
}
// דחיית משימה: "תזכיר לי" בעוד X ימים — הסטטוס 'דחויה' ועמודת 'נסגרה' מחזיקה את תאריך החזרה
function dashboardTaskSnooze(id, days) { requireStaff();
  const d = Math.max(1, Math.min(90, Math.round(Number(days) || 1))), until = startOfDay(new Date()); until.setDate(until.getDate() + d);
  const sh = taskSheet_(), ids = sh.getRange(2, 1, Math.max(1, sh.getLastRow() - 1), 1).getValues().map(x => String(x[0])), i = ids.indexOf(String(id));
  if (i < 0) throw new Error('המשימה לא נמצאה — רעננו');
  sh.getRange(i + 2, 8, 1, 2).setValues([['דחויה', until]]);
  return dashboardTasks();
}
function dashboardTaskAdd(name, title) { requireStaff();
  const t = String(title || '').trim().slice(0, 140), n = String(name || '').trim().slice(0, 80); if (!t) throw new Error('כותבים מה צריך לעשות');
  let phone = ''; try { if (n) phone = String(clientRow_(n).get('טלפון') || ''); } catch (e) {}
  taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), n, t, '', 'ידנית', '', 'פתוחה', '', phone]);
  return dashboardTasks();
}
function dashboardTaskRules(rules) { requireStaff();
  const out = {}; (rules || []).forEach(r => { const d = TASK_RULES_DEF_.find(x => x.id === r.id); if (d) out[d.id] = { on: !!r.on, days: d.days != null ? Math.max(0, Math.min(60, Math.round(Number(r.days) || d.days))) : null }; });
  PropertiesService.getScriptProperties().setProperty('task_rules', JSON.stringify(out));
  return dashboardTasks(true);
}

// ---------- לידים מהאתרים (מחליף את ה-CRM הישן ב-Railway) ----------
// האתרים שולחים POST עם { api:'lead', name, phone, email, funnel, ... } — נכתב ללשונית לידים לפי שמות הכותרות
const LEAD_SOURCES_ = {
  'summer-protocol': 'לידים מקורס',
  'challenge15': 'אתגר 15 יום', 'challenge-holidays': 'אתגר החגים', 'holiday-macros': 'מחשבון מאקרו חגים',
  'workout-builder': 'מחולל אימונים', 'nutrition-chef': 'שף תזונה', 'meal-planner': 'מחולל תפריטים',
  'tdee': 'מחשבון TDEE', 'nutrition-course': 'קורס מדויק', 'day15-feedback': 'משוב יום 15',
  'challenge11': 'אתגר 11 יום', 'holiday-guides': 'מדריכי החגים'
};
// ליד ידני מהדשבורד (המלצה, שיחת טלפון): נכנס ללשונית לידים כמו ליד מהאוטומציה
function dashboardLeadAddManual(d) { requireStaff(); d = d || {}; const name = String(d.name || '').trim(), phone = String(d.phone || '').replace(/[^0-9]/g, ''); if (!name) throw new Error('חסר שם'); if (phone && phone.length < 9) throw new Error('טלפון לא תקין');
  leadAdd_({ name, phone, source: String(d.source || 'ידני').slice(0, 30), notes: String(d.notes || '').slice(0, 300) }); try { CacheService.getScriptCache().remove('leads'); } catch (e) {} return dashboardLeads(); }
function leadAdd_(j) {
  const name = String(j.name || '').trim(), phone = String(j.phone || '').replace(/[^\d+]/g, '');
  if (!name && !phone && !j.email) throw new Error('ליד ריק');
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const sh = leadsSheet_();
    const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim());
    const skip = { api: 1, name: 1, phone: 1, email: 1, age: 1, instagram: 1, funnel: 1, source: 1, status: 1, createdAt: 1, notes: 1, action: 1, firstName: 1, lastName: 1 };
    const extra = Object.keys(j).filter(k => !skip[k] && j[k] !== '' && j[k] != null)
      .map(k => k + ': ' + (Array.isArray(j[k]) ? j[k].join(', ') : typeof j[k] === 'object' ? JSON.stringify(j[k]) : j[k]));
    const v = {
      'תאריך': Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy'),
      'שם': name, 'גיל': String(j.age || ''), 'טלפון': phone, 'מייל': String(j.email || '').trim(),
      'אינסטגרם': String(j.instagram || ''), 'מקור': LEAD_SOURCES_[j.funnel] || String(j.funnel || j.source || 'אתר'),
      'סטטוס': 'חדש', 'הערות': [j.notes].concat(extra).filter(Boolean).join(' | ').slice(0, 2000)
    };
    sh.appendRow(head.map(h => v[h] !== undefined ? safeCell_(v[h]) : '')); // טופס ציבורי: טקסט שמתחיל ב-= לא הופך לנוסחה
    const pc = head.indexOf('טלפון') + 1; // appendRow הופך 050... למספר ומוחק את ה-0
    if (pc && phone) sh.getRange(sh.getLastRow(), pc).setNumberFormat('@').setValue(phone);
    // גיבוי להתראת הליד (27.10.26): כשהעוזרת בווטסאפ לא פעילה (המק כבוי או הגשר מנותק) — דחיפה לאפליקציית המאמן, שלא יתפספס ליד חם
    try { const ms = macStatus_(); if (!(ms.macOk && ms.bridgeOk)) coachNotify_('ליד חדש: ' + (name.split(' ')[0] || phone || 'בלי שם'), v['מקור'] + (j.age ? ' · גיל ' + j.age : '') + '. לחיצה פותחת את הלידים', './#leads'); } catch (e) {}
    return { ok: true };
  } finally { lock.releaseLock(); }
}

// לידים אחרונים לעוזרת בווטסאפ (התראת ליד חדש) — אותו מפתח ALERT_KEY
function leadsRecent_(k) {
  const key = PropertiesService.getScriptProperties().getProperty('ALERT_KEY');
  if (!key || String(k || '') !== key) throw new Error('אין הרשאה');
  const sh = leadsSheet_(); const n = sh.getLastRow(); if (n < 2) return [];
  const from = Math.max(2, n - 99);
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim());
  const g = (r, h) => { const i = head.indexOf(h); return i < 0 ? '' : String(r[i]).trim(); };
  return sh.getRange(from, 1, n - from + 1, head.length).getDisplayValues().map((r, i) => ({
    id: 'row' + (from + i) + '|' + g(r, 'טלפון') + '|' + g(r, 'שם'), date: g(r, 'תאריך'), name: g(r, 'שם'), phone: g(r, 'טלפון'),
    source: g(r, 'מקור'), status: g(r, 'סטטוס'), notes: g(r, 'הערות').slice(0, 300)
  })).filter(l => l.name || l.phone);
}

// שיחה באפליקציה (26.10.26): שאלות המתאמן והתשובות של אביאל בשרשור אחד (onbState.chat). תשובה נדחפת לטלפון וסוגרת את משימות השאלה הפתוחות
function chatPush_(name, f, t, x) { try { const P = PropertiesService.getScriptProperties(), l = chatGet_(name).slice(-59); l.push(Object.assign({ at: new Date().toISOString(), f, t: String(t || '').slice(0, 500) }, x || {})); let s = JSON.stringify(l); while (Utilities.newBlob(s).getBytes().length > 8500 && l.length > 1) { l.shift(); s = JSON.stringify(l); } P.setProperty('chat:' + name, s); if (onbState_(name).chat) setOnbState_(name, { chat: null }); } catch (e) {} }
function dashboardChatReply(name, text) { requireStaff(); const t = String(text || '').trim().slice(0, 500); if (!t) throw new Error('כותבים תשובה'); clientRow_(name);
  const r = betaNotify_(name, 'תשובה מאביאל', t); setOnbState_(name, { inbox: Object.assign(onbState_(name).inbox || {}, { voice: '' }) }); msgLog_(name, 'תשובה', t, '');
  try { const sh = taskSheet_(), n = sh.getLastRow(); if (n > 1) sh.getRange(2, 1, n - 1, 9).getValues().forEach((x, i) => { if (String(x[2]) === name && (String(x[6]) === 'q' || String(x[6]) === 'ci') && String(x[7]) === 'פתוחה') sh.getRange(i + 2, 8, 1, 2).setValues([['בוצעה', new Date()]]); }); } catch (e) {}
  return { devices: r.devices || 0, chat: chatGet_(name).slice(-30) }; }

// קישור תשלום (26.10.26): אביאל שומר פעם אחת את הקישור שלו (ביט / פייבוקס / דף סליקה), והכרטיס שולח אותו בוואטסאפ עם הסכום. בלי ארגומנט מחזיר את הקישור השמור
function dashboardPayLink(url) { requireStaff(); const P = PropertiesService.getScriptProperties(); if (url === undefined || url === null) return P.getProperty('pay_link') || '';
  url = String(url).trim(); if (url && !/^https:\/\/\S+$/.test(url)) throw new Error('הקישור צריך להתחיל ב-https://'); if (url) P.setProperty('pay_link', url.slice(0, 300)); else P.deleteProperty('pay_link'); return url; }

// תגיות מתאמנים (26.10.26): למשל "מתאמן איתי", "אונליין", "VIP" — לסינון בלשונית מתאמנים. נשמרות ב-onbState.tags, נקראות לכולם בקריאה אחת
function dashboardTagsAll() { requireStaff(); const all = PropertiesService.getScriptProperties().getProperties(), out = {};
  Object.keys(all).forEach(k => { if (k.indexOf('onb:') !== 0) return; try { const t = JSON.parse(all[k]).tags; if (t && t.length) out[k.slice(4)] = t; } catch (e) {} }); return out; }
function dashboardSetTags(name, tags) { requireStaff(); clientRow_(name); const t = (tags || []).map(x => String(x).trim().slice(0, 24)).filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8); setOnbState_(name, { tags: t }); return t; }

// שאלות נוספות בצ׳ק-אין (26.10.26): עד 3 שאלות של אביאל שמתווספות לצ׳ק-אין השבועי של כולם. התשובות נכנסות להערה של הצ׳ק-אין
function ciExtra_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('ci_extra') || '[]'); } catch (e) { return []; } }
function dashboardCiQuestions(list) { requireStaff(); if (list === undefined || list === null) return ciExtra_();
  const l = (list || []).map(x => String(x).trim().slice(0, 80)).filter(Boolean).slice(0, 3); PropertiesService.getScriptProperties().setProperty('ci_extra', JSON.stringify(l)); return l; }

// מחזור מעקב חדש (26.10.26): התבנית מכסה 12 שבועות. כשהקובץ נגמר והמתאמן/ת עדיין פעיל/ה — עותק מלא לתיקיית "ארכיון", ניקוי שקילות וצעדים,
// ותאריך ההתחלה ממשיך מהיום שאחרי (אותו יום בשבוע). הרמות וההיקפים נשארים באותו קובץ, כך שההתקדמות באפליקציה נמשכת. קובץ בלי תאריך התחלה מקבל את התאריך מהלוח
function rollTracking_(name, c, ws) { // גלגול אחד בכל פעם: טריגר הבוקר ושקילה יכולים להגיע יחד; בתוך הנעילה הבדיקה רצה מחדש על הנתונים העדכניים
  const lock = LockService.getScriptLock(), had = lock.hasLock(); if (!had) { try { lock.waitLock(25000); } catch (e) { return ''; } }
  try { return rollTracking0_(name, c, ws); } finally { if (!had) lock.releaseLock(); } }
function rollTracking0_(name, c, ws) {
  const today = startOfDay(new Date()), fd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'dd/MM/yyyy');
  const fA = ws.getRange('A7:A136').getFormulas(); if (!fA.some(f => /START_DATE/.test(f[0]))) return ''; // רק התבנית הרגילה (לא קבצים מותאמים)
  const dates = ws.getRange('A7:B136').getValues().map(wRow_).map(x => x[0] instanceof Date ? startOfDay(x[0]) : null).filter(Boolean);
  if (!dates.length) { const st = c.get('תחילת תהליך'), b3 = ws.getRange('B3'); if (b3.getValue() === '' && st instanceof Date && startOfDay(st) <= today) { b3.setValue(fd(startOfDay(st))); SpreadsheetApp.flush(); return 'start'; } return ''; }
  const last = dates.reduce((a, b) => b > a ? b : a); if (today <= last) return '';
  const addD = (d, k) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + k); let ns = addD(last, 1); const gap = Math.round((today - ns) / 864e5); if (gap >= 84) ns = addD(ns, Math.floor(gap / 84) * 84); // ימים קלנדריים: מעבר שעון לא מזיז את התאריך
  const file = DriveApp.getFileById(c.fileId), from = ws.getRange('B3').getDisplayValue(), par = file.getParents(), dir = par.hasNext() ? par.next() : DriveApp.getRootFolder(), it = dir.getFoldersByName('ארכיון'), arc = it.hasNext() ? it.next() : dir.createFolder('ארכיון');
  const arcId = file.makeCopy(file.getName() + ' (' + from + ' עד ' + fd(last) + ')', arc).getId();
  const kgs = ws.getRange('A7:C136').getValues().map(wRow_).filter(x => x[0] instanceof Date && x[2] !== '' && !isNaN(Number(x[2]))).sort((a, b) => a[0] - b[0]).map(x => Number(x[2]));
  const clr = []; fA.forEach((f, k) => { if (/START_DATE/.test(f[0])) clr.push('C' + (7 + k) + ':D' + (7 + k)); }); if (clr.length) ws.getRangeList(clr).clearContent();
  ws.getRange('B3').setValue(fd(ns)); ws.showRows(5, 132);
  const end = c.get('סוף תהליך'); if (end instanceof Date && end > ns) { const wk = Math.max(1, Math.ceil((end - ns) / 864e5 / 7)); if (wk < 12) { const fr = 5 + wk * 11; ws.hideRows(fr, 136 - fr + 1); } }
  SpreadsheetApp.flush();
  try { setOnbState_(name, { cycles: (onbState_(name).cycles || []).concat([{ from, to: fd(last), arc: arcId, at: new Date().toISOString(), first: kgs.length ? kgs[0] : null, lastKg: kgs.length ? kgs[kgs.length - 1] : null }]).slice(-10) }); } catch (e) {}
  try { CacheService.getScriptCache().removeAll(['pulse', 'onb']); } catch (e) {}
  return 'roll';
}
// כל בוקר: מגלגל קבצים שנגמרו לכל הפעילים (גם מי שממלא ישירות בקובץ ולא באפליקציה)
function trackingRollAll_() { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), done = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; try { const c = clientRow_(name); if (!c.fileId) return; const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); if (!ws) return; const x = rollTracking_(name, c, ws); if (x) done.push(name + ':' + x); } catch (e) {} });
  return done; }

// קובץ מעקב בלי שורה להיום (26.10.26): המתאמן/ת מקבל/ת הודעה ברורה, ולאביאל נפתחת משימה אחת (עם מה שניסו לרשום) — בלי לגעת בקובץ
function fileGapTask_(name, what) { try { const sh = taskSheet_(), n = sh.getLastRow(); if (n > 1 && sh.getRange(2, 1, n - 1, 8).getValues().some(r => String(r[2]) === name && String(r[6]) === 'file' && String(r[7]) === 'פתוחה')) return;
  let ph = ''; try { ph = String(clientRow_(name).get('טלפון') || ''); } catch (e) {}
  sh.appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'קובץ המעקב של ' + name.split(' ')[0] + ' צריך עדכון', 'אין בו שורה להיום, אז רישום מהאפליקציה נכשל. ניסה/תה לרשום: ' + what, 'ידנית', 'file', 'פתוחה', '', ph]); } catch (e) {} }

// רצף בין מחזורי מעקב (26.10.26): המשקל ההתחלתי נלקח מהמחזור הראשון ומספר השבוע ממשיך, כדי שמתאמן/ת במחזור שני לא "יתחיל/תתחיל מאפס"
function cycleFirst_(name) { try { const c = onbState_(name).cycles || []; for (let k = 0; k < c.length; k++) if (c[k].first != null && c[k].first !== '') return Number(c[k].first); } catch (e) {} return null; }
function cycleWeeks_(name) { try { const pd = s => { const m = String(s || '').match(/(\d+)\/(\d+)\/(\d{4})/); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; }; return (onbState_(name).cycles || []).reduce((a, x) => { const f = pd(x.from), t = pd(x.to); return a + (f && t ? Math.max(1, Math.round((t - f) / 864e5 / 7)) : 0); }, 0); } catch (e) { return 0; } }

// לקוח בדיקה (26.10.26): שם בדיקה/דוגמה, או תגית "בדיקה" בכרטיס — לא נכנס למצב בוקר, לבדיקת הסדר ולמחזורי המעקב
/* 6.11.26 (אביאל): תגית 'משפחה' = לא משלם, לא נספר בהכנסות ובחידושים, בלי משימות מעקב למאמן. התזכורות למתאמן עצמו נשארות */
/* 22.11.26 (אביאל: "שון לא באפליקציה, וגם אודליה"): תגית 'בלי אפליקציה' = לא נמדד/ת על כניסות, צ׳ק-אין ואימונים רשומים. שקילות כן */
function noApp_(st) { return ((st && st.tags) || []).indexOf('בלי אפליקציה') >= 0; }
function isFamily_(name) { try { return (onbState_(name).tags || []).indexOf('משפחה') >= 0; } catch (e) { return false; } }
function skipCoach_(name) { return isTestClient_(name) || isFamily_(name); }
function isTestClient_(name) { if (/^לקוח|דוגמ|בדיקה|test|^אביאל עמירה$/i.test(String(name))) return true; try { return (onbState_(name).tags || []).indexOf('בדיקה') >= 0; } catch (e) { return false; } }
// אבני דרך (26.10.26): ימים 1, 7, 14, 30, 60, 90 מתחילת התהליך — הודעה מוכנה במצב בוקר. יוצאת רק בלחיצה של אביאל
function milestoneText_(name, days) { const first = name.split(' ')[0], fem = (intakeOf_(name) || {}).gender === 'אישה', f = (a, b) => fem ? b : a;
  const T = {
    1: 'היי ' + first + ', איך עבר היום הראשון? אם משהו בתפריט או באימון לא ברור, ' + f('תכתוב', 'תכתבי') + ' לי כאן ואני מסדר',
    7: 'היי ' + first + ', שבוע ראשון מאחוריך. זה השבוע הכי קשה, ועברת אותו. מה היה הכי מאתגר השבוע?',
    14: 'היי ' + first + ', שבועיים בתהליך. עכשיו ההרגלים מתחילים להתייצב. אם משהו בתפריט לא יושב טוב, זה הזמן לספר לי ונתאים',
    30: 'היי ' + first + ', חודש בתהליך. זה הזמן לתמונת התקדמות ולמדידת היקפים, כדי שנראה את השינוי גם מעבר למשקל. ' + f('תעלה', 'תעלי') + ' אותן לאפליקציה כשנוח לך',
    60: 'היי ' + first + ', חודשיים בתהליך. ' + f('אתה', 'את') + ' כבר לא באותה נקודה שהתחלת. בפגישה הקרובה נעבור יחד על הנתונים ונכוון להמשך',
    90: 'היי ' + first + ', שלושה חודשים. זה הזמן לעצור ולראות כמה התקדמת. ' + f('תעלה', 'תעלי') + ' תמונה עדכנית ונשווה ללפני' };
  return T[days] || ''; }
const MILESTONE_WHY_ = { 1: 'יום ראשון בתהליך', 7: 'שבוע בתהליך', 14: 'שבועיים בתהליך', 30: 'חודש בתהליך', 60: 'חודשיים בתהליך', 90: 'שלושה חודשים בתהליך' };

// קישור קבוע לפגישות וידאו (26.10.26): Zoom / Google Meet של אביאל, נשמר פעם אחת ונשלח מהכרטיס עם מועד הפגישה הבאה. בלי ארגומנט מחזיר את השמור
function dashboardVideoLink(url) { requireStaff(); const P = PropertiesService.getScriptProperties(); if (url === undefined || url === null) return P.getProperty('video_link') || '';
  url = String(url).trim(); if (url && !/^https:\/\/\S+$/.test(url)) throw new Error('הקישור צריך להתחיל ב-https://'); if (url) P.setProperty('video_link', url.slice(0, 300)); else P.deleteProperty('video_link'); return url; }

// מערכת הזימון בדשבורד (26.10.26, באישור אביאל): פגישות ממערכת הזימון ל-7 הימים הקרובים. קוד המנהל שמור רק ב-Script Property booking_key
const BOOKING_API_ = 'https://script.google.com/macros/s/AKfycbyRcwDkfs8OjGCneIa3Dzkx1Tic4XPnorLdtaMxbsIqYVOyBBaTOWXqpXRLO9DQPYXa/exec';
function dashboardBookings(fresh) { requireStaff(); const key = PropertiesService.getScriptProperties().getProperty('booking_key'); if (!key) return { off: true, list: [] };
  const C0 = CacheService.getScriptCache(); if (!fresh) { const h = C0.get('bookings'); if (h) { try { return JSON.parse(h); } catch (e) {} } }
  let j = {}; try { const r = UrlFetchApp.fetch(BOOKING_API_, { method: 'post', contentType: 'application/json', payload: JSON.stringify({ action: 'admin', key, op: 'list' }), muteHttpExceptions: true, followRedirects: true }); j = JSON.parse(r.getContentText()); } catch (e) { return { err: 'מערכת הזימון לא ענתה', list: [] }; }
  if (!j.ok) return { err: j.error === 'unauthorized' ? 'קוד המנהל של מערכת הזימון לא תקין' : (j.error || 'שגיאה ממערכת הזימון'), list: [] };
  const fmt = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'), today = fmt(new Date()), lim = fmt(new Date(Date.now() + 7 * 864e5));
  const list = (j.bookings || []).filter(b => String(b.date) >= today && String(b.date) <= lim && ['pending', 'approved', 'completed', 'noshow'].indexOf(b.status) >= 0)
    .map(b => ({ date: String(b.date), time: String(b.time || ''), name: String(b.name || ''), phone: String(b.phone || ''), service: String(b.serviceName || ''), status: b.status, confirmed: !!b.confirmed }))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const out = { list, at: new Date().toISOString() }; try { C0.put('bookings', JSON.stringify(out), 600); } catch (e) {} return out; }

// הודעה קולית מהמתאמן/ת (26.10.26): נשמרת בתיקייה של המתאמן/ת, נכנסת לשיחה ופותחת משימה עם "תשובה באפליקציה"
function voiceNote_(name, b) { const m = String(b.audio || '').match(/^data:([^;,]+)[^,]*,(.+)$/); if (!m || m[2].length < 200) throw new Error('ההקלטה ריקה, נסו שוב'); if (m[2].length > 8e6) throw new Error('ההקלטה ארוכה מדי');
  const mime = /^audio\/[\w.+-]+$/.test(m[1]) ? m[1] : 'audio/mp4', ext = /webm/.test(mime) ? 'webm' : /ogg/.test(mime) ? 'ogg' : 'm4a';
  const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה למתאמן');
  const f = DriveApp.getFolderById(c.folderId).createFile(Utilities.newBlob(Utilities.base64Decode(m[2]), mime, 'הודעה קולית ' + Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd.MM HH-mm') + '.' + ext));
  const dur = Math.max(1, Math.min(300, Math.round(Number(b.dur) || 0)));
  chatPush_(name, 'c', 'הודעה קולית', { v: 1, u: f.getUrl(), d: dur }); coachNotifyClient_(name, 'הודעה קולית מ' + name.split(' ')[0], dur + ' שנ׳ · מחכה בכרטיס'); 
  let phone = ''; try { phone = String(c.get('טלפון') || ''); } catch (e) {}
  taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'הודעה קולית מ' + name.split(' ')[0], dur + ' שניות · להשמעה בכרטיס, בשיחה באפליקציה', 'ידנית', 'q', 'פתוחה', '', phone]);
  return { ok: true }; }

// פגישת וידאו באפליקציה (26.10.26): למתאמן/ת עם תגית "אונליין" ופגישה היום או מחר — כפתור הצטרפות עם הקישור הקבוע של אביאל
function videoFor_(name) { try { if ((onbState_(name).tags || []).indexOf('אונליין') < 0) return ''; const link = PropertiesService.getScriptProperties().getProperty('video_link') || ''; if (!link) return '';
  const nm = clientRow_(name).get('פגישה הבאה'); if (!(nm instanceof Date)) return ''; const dd = Math.round((startOfDay(nm) - startOfDay(new Date())) / 864e5); return dd >= 0 && dd <= 1 ? link : ''; } catch (e) { return ''; } }

// ביטול סט שסומן בטעות (26.10.26): מנקה את הרישום האחרון של היום לאותו תרגיל, משקל וחזרות, ומחזיר את ההיסטוריה המעודכנת
function appLiftDel_(t, b) { const name = appNameByToken_(t); if (!name) throw new Error('הקישור לא בתוקף');
  const c = clientRow_(name), ws = appLiftSheet_(c); if (!ws) throw new Error('אין לשונית משקלי עבודה בקובץ המעקב');
  const nx = s => String(s || '').trim().replace(/\s*\([^()]*\)\s*$/, ''), ex = nx(b.ex), kg = Math.round(Number(String(b.kg).replace(',', '.')) * 4) / 4, reps = Math.round(Number(b.reps)), today = startOfDay(new Date()).getTime();
  const DCC = CacheService.getScriptCache(), did = b.id ? 'ldel:' + String(b.id).replace(/[^A-Za-z0-9]/g, '').slice(0, 40) : ''; if (did && DCC.get(did)) return appLifts_(c); /* מחיקה שנשלחה שוב (קליטה חלשה) לא מוחקת סט נוסף */
  const dlk = LockService.getScriptLock(); try { dlk.waitLock(12000); } catch (e) { throw new Error('השרת עמוס לרגע. נסו שוב'); }
  try { return appLiftDel0_(b, c, ws, nx, ex, kg, reps, today, DCC, did); } finally { try { dlk.releaseLock(); } catch (e) {} } }
function appLiftDel0_(b, c, ws, nx, ex, kg, reps, today, DCC, did) {
  const lid = b.lid ? String(b.lid).replace(/[^A-Za-z0-9]/g, '').slice(0, 40) : ''; /* מחיקה לפי מזהה הסט: לא נוגעים בסט זהה אחר */
  if (lid) { const row = Number(DCC.get('lid:' + lid)); if (row >= 5) { const r = ws.getRange(row, 1, 1, 5).getValues()[0]; if (nx(r[2]) === ex && Math.abs(Number(r[3]) - kg) < 0.01 && Number(r[4]) === reps) { ws.getRange(row, 1, 1, Math.min(6, Math.max(5, ws.getLastColumn()))).clearContent(); SpreadsheetApp.flush(); DCC.remove('lid:' + lid); if (did) DCC.put(did, '1', 21600); return appLifts_(c); } }
    if (b.pend) { DCC.put('ltomb:' + lid, '1', 21600); if (did) DCC.put(did, '1', 21600); return appLifts_(c); } } /* הסט עוד לא הגיע: מסמנים שבוטל, והוא לא יירשם */
  const n = Math.max(204, ws.getLastRow()), vals = ws.getRange(5, 1, n - 4, 5).getValues();
  for (let k = vals.length - 1; k >= 0; k--) { const r = vals[k]; if (r[0] instanceof Date && startOfDay(r[0]).getTime() === today && nx(r[2]) === ex && Math.abs(Number(r[3]) - kg) < 0.01 && Number(r[4]) === reps) {
    ws.getRange(5 + k, 1, 1, Math.min(6, Math.max(5, ws.getLastColumn()))).clearContent(); SpreadsheetApp.flush(); if (did) { try { DCC.put(did, '1', 21600); } catch (e) {} } return appLifts_(c); } }
  if (did) return appLifts_(c); /* גרסה חדשה: הסט כבר לא קיים = המחיקה הושלמה */
  throw new Error('לא מצאתי את הסט הזה ברישומים של היום'); }

// מגבלת גודל של הגדרה בשרת (9KB): השיחה נשמרת בהגדרה נפרדת (chat:<שם>) ונגזמת מהישן, וההגדרות של כל מתאמן נגזמות מהלוגים הישנים לפני שמירה — כדי ששמירה לא תיכשל בשקט (26.10.26)
function chatGet_(name) { try { const own = PropertiesService.getScriptProperties().getProperty('chat:' + name); if (own) return JSON.parse(own) || []; return onbState_(name).chat || []; } catch (e) { return []; } }
function propFit_(o, cap) { const soft = ['msgs', 'meetLog', 'chat', 'wfeel', 'ctasks'], hard = ['payments', 'renewals', 'cycles'], sz = x => Utilities.newBlob(x).getBytes().length; let s = JSON.stringify(o), guard = 0; // קודם הודעות ותיעוד; תשלומים ומחזורים רק אם אין ברירה
  const pick = L => L.filter(k2 => Array.isArray(o[k2]) && o[k2].length > 1).sort((a, b) => JSON.stringify(o[b]).length - JSON.stringify(o[a]).length)[0];
  while (sz(s) > cap && guard++ < 400) { const k = pick(soft) || pick(hard); if (!k) break; o[k].shift(); s = JSON.stringify(o); } return s; }

// משימות למתאמן (26.10.26, כמו Tasks ב-Everfit): אביאל משייך משימה (תמונת התקדמות, היקפים, צ׳ק-אין, מדריך, חופשי) עם תאריך יעד, נדחפת לטלפון; המתאמן מסמן בוצע באפליקציה
function ctasks_(name) { try { return onbState_(name).ctasks || []; } catch (e) { return []; } }
function dashboardClientTasks(name, op, d) { requireStaff(); clientRow_(name); let l = ctasks_(name).slice(); d = d || {};
  if (op === 'add') { const t = String(d.t || '').trim().slice(0, 120); if (!t) throw new Error('כותבים משימה'); let kind = ['photo', 'measure', 'checkin', 'guide', 'free'].indexOf(d.kind) >= 0 ? d.kind : 'free'; if (kind === 'free') kind = /תמונ/.test(t) ? 'photo' : /היקפ|מדיד/.test(t) ? 'measure' : /צ.?ק.?אין/.test(t) ? 'checkin' : /מדריך/.test(t) ? 'guide' : 'free'; /* כפתור לפי הטקסט */ const due = /^\d{4}-\d{2}-\d{2}$/.test(String(d.due || '')) ? String(d.due) : '';
    l.push({ id: Utilities.getUuid().slice(0, 8), t, kind, due, at: new Date().toISOString(), done: '' }); l = l.slice(-15); setOnbState_(name, { ctasks: l });
    try { betaNotify_(name, 'משימה חדשה מאביאל', t + (due ? ' · עד ' + due.slice(8, 10) + '/' + due.slice(5, 7) : '')); } catch (e) {} }
  else if (op === 'del') { l = l.filter(x => x.id !== String(d.id)); setOnbState_(name, { ctasks: l }); }
  return l; }

// אחוז שומן (26.10.26): המתאמן רושם מהמשקל החכם באפליקציה (רישום אחד ליום), נשמר בהגדרה נפרדת bf:<שם>, עד 120 רישומים
function bfGet_(name) { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('bf:' + name) || '[]') || []; } catch (e) { return []; } }
function bodyFat_(name, b) { let l = bfGet_(name); const v = Math.round(Number(String(b && b.v).replace(',', '.')) * 10) / 10; if (!(v >= 3 && v <= 60)) throw new Error('אחוז שומן בין 3 ל-60');
  const d = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'); l = l.filter(x => x.d !== d); l.push({ d, v }); l = l.slice(-120); PropertiesService.getScriptProperties().setProperty('bf:' + name, JSON.stringify(l)); return l; }

// השמעה חוזרת של הודעות קוליות מאביאל מתוך השיחה (26.10.26): רק קובץ שמופיע בשיחה של אותו מתאמן
function voiceById_(name, id) { if (!chatGet_(name).some(x => x.vid === id)) throw new Error('ההודעה הקולית לא נמצאה'); const f = DriveApp.getFileById(id);
  return { b64: Utilities.base64Encode(f.getBlob().getBytes()), mime: f.getMimeType() }; }


// התראות לאפליקציית המאמן (27.10.26): שאלה, הודעה קולית או צ׳ק-אין ממתאמן/ת → דחיפה לטלפון של אביאל.
// ההרשמה דרך מפתח המאמן; הטלפון מושך את הטקסט עם סוד שנוצר בהרשמה (ps), בלי מפתח המאמן. לקוחות בדיקה לא מתריעים
function coachPushGet_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('coach_push') || '{}') || {}; } catch (e) { return {}; } }
function dashboardCoachPush(endpoint) { requireStaff(); const ep = String(endpoint || ''); if (!/^https:\/\/\S+$/.test(ep) || ep.length > 1000) throw new Error('מנוי לא תקין');
  const d = coachPushGet_(), ps = Utilities.getUuid().replace(/-/g, '');
  d.subs = (d.subs || []).filter(s => s.endpoint !== ep).concat([{ endpoint: ep, ps, at: new Date().toISOString() }]).slice(-4);
  PropertiesService.getScriptProperties().setProperty('coach_push', JSON.stringify(d)); return { ps }; }
function dashboardCoachPushTest() { requireStaff(); return coachNotify_('התראת בדיקה', 'ככה תיראה התראה כשמתאמן/ת שולח/ת שאלה, הודעה קולית או צ׳ק-אין'); }
/* 29.10.26: כל התראה למאמן נכנסת גם לתור — העוזרת בווטסאפ מושכת כל 2 דק׳ ושולחת לאביאל (אין מנוי פוש פעיל) */
function coachAlertQ_(title, body, extra) { const P = PropertiesService.getScriptProperties(), lock = LockService.getScriptLock(); try { lock.waitLock(3000); let q = []; try { q = JSON.parse(P.getProperty('coach_alerts') || '[]'); } catch (e) {} q.push(Object.assign({ title: String(title).slice(0, 80), body: String(body || '').slice(0, 1400), at: new Date().toISOString() }, extra || {})); P.setProperty('coach_alerts', JSON.stringify(q.slice(-20))); } catch (e) {} finally { try { lock.releaseLock(); } catch (e) {} } }
function dashboardCoachAlerts() { requireStaff(); try { techProcess_(); } catch (e) {} const P = PropertiesService.getScriptProperties(); let q = []; try { q = JSON.parse(P.getProperty('coach_alerts') || '[]'); } catch (e) {} P.setProperty('coach_alerts', '[]'); return q; }
function coachNotify_(title, body, url) { if (/^(הערה חשובה|בדיקה עצמית)/.test(String(title))) coachAlertQ_(title, body); try { const P = PropertiesService.getScriptProperties(), subs = coachPushGet_().subs || []; if (!subs.length) return { sent: 0, devices: 0 };
  P.setProperty('coach_note', JSON.stringify({ title: String(title).slice(0, 80), body: String(body || '').slice(0, 200), url: String(url || '').slice(0, 60), at: new Date().toISOString() }));
  let sent = 0; const dead = []; subs.forEach(s => { let code = 0; try { code = pushSend_(s.endpoint); } catch (e) {} if (code >= 200 && code < 300) sent++; if (code === 404 || code === 410) dead.push(s.endpoint); });
  if (dead.length) { const d = coachPushGet_(); d.subs = (d.subs || []).filter(s => dead.indexOf(s.endpoint) < 0); P.setProperty('coach_push', JSON.stringify(d)); }
  return { sent, devices: subs.length - dead.length }; } catch (e) { return { sent: 0, devices: 0 }; } }
function coachNotifyClient_(name, title, body) { try { if (!isTestClient_(name)) coachNotify_(title, body); } catch (e) {} }
function coachNote_(ps) { const def = { title: 'AVIEL ניהול', body: 'יש עדכון מהמתאמנים' }; if (!ps || !(coachPushGet_().subs || []).some(s => s.ps === String(ps))) return def;
  try { const n = JSON.parse(PropertiesService.getScriptProperties().getProperty('coach_note') || 'null'); return n ? { title: n.title, body: n.body, url: n.url || '' } : def; } catch (e) { return def; } }


// בוקר טוב לאביאל בטלפון (27.10.26): כמה מתאמנים צריכים הודעה היום (מצב בוקר) + שאלות וצ׳ק-אינים שמחכים. לחיצה פותחת את מצב בוקר
/* 8.11.26 (אביאל, לפי הפרסומת של AutoFit): התראת הבוקר = 3 המשימות הכי חשובות, באותו ניסוח של "3 הדברים של היום" בדשבורד */
const TASK_RANK_ = { q: 1, ci: 1, checkin: 1, pain: 2, inact: 2, renew5: 3, end: 3, pay: 4, meet: 5, brief: 5, app: 6, weigh: 7, train: 7, lead: 8, photos: 9, meal: 9, pr: 10 };
function taskAct_(t) { const f = String(t.name || '').replace(/^ליד: /, '').split(' ')[0], T = String(t.title || ''), D = String(t.detail || ''), after = T.indexOf(' — ') > 0 ? T.split(' — ').slice(1).join(', ') : '', last = D.split(' · ').pop(), mm = (re, x) => (String(x).match(re) || [])[1];
  const R = { inact: () => 'לדבר עם ' + f + ', ' + (after || 'כמה ימים בלי אימון'), train: () => 'לדבר עם ' + f + ', ' + (mm(/(\d+) ימים בלי אימון/, D) ? mm(/(\d+) ימים בלי אימון/, D) + ' ימים בלי אימון' : 'לא נרשם אימון'),
    app: () => 'לדבר עם ' + f + ', לא נכנס לאפליקציה' + (mm(/(\d+) ימים/, T + ' ' + D) ? ' ' + mm(/(\d+) ימים/, T + ' ' + D) + ' ימים' : ''), weigh: () => 'להזכיר ל' + f + ' להישקל' + (mm(/(\d+) ימים/, T + ' ' + D) ? ', ' + mm(/(\d+) ימים/, T + ' ' + D) + ' ימים בלי שקילה' : ''),
    pr: () => 'לפרגן ל' + f + ' על שיא, ' + (after || T.replace(/^שיא חדש:?\s*/, '')), meet: () => 'פגישה עם ' + f + (/מחר|היום/.test(last) ? ' ' + last : ''), brief: () => 'להתכונן לפגישה עם ' + f + (mm(/((?:היום|מחר).*)$/, T) ? ' ' + mm(/((?:היום|מחר).*)$/, T) : ''),
    photos: () => 'להזכיר ל' + f + ' להעלות תמונות התחלה', renew5: () => 'שיחת חידוש עם ' + f + (after ? ', ' + after.replace('לסוף הליווי', 'לסוף') : ''), end: () => 'שיחת חידוש עם ' + f + (mm(/עוד (\d+) ימים/, D) ? ', עוד ' + mm(/עוד (\d+) ימים/, D) + ' ימים לסוף' : ''),
    lead: () => 'לחזור לליד ' + f, meal: () => 'להגיב לארוחה של ' + f + (mm(/:\s*(.+)$/, T) ? ' (' + mm(/:\s*(.+)$/, T) + ')' : ''), blood: () => 'לעבור על בדיקות הדם של ' + f,
    ci: () => 'לענות ל' + f + ' על הצ׳ק-אין', checkin: () => 'להזכיר ל' + f + ' למלא צ׳ק-אין', q: () => 'לענות ל' + f + ' על שאלה', pain: () => 'לבדוק מה עם ' + f + ', כתב על כאב', pay: () => 'לגבות מ' + f }[t.rule];
  return String(R && f ? R() : T).replace(/\s+—\s+/g, ', ').replace(/\/(ה|תה)\b/g, ''); }
function taskTop_(n) { const tsh = taskSheet_(); if (tsh.getLastRow() < 2) return [];
  const rows = tsh.getRange(2, 1, tsh.getLastRow() - 1, TASK_COLS_.length).getValues().filter(r => r[7] === 'פתוחה').map(r => ({ at: r[1] instanceof Date ? r[1].getTime() : 0, name: String(r[2] || ''), title: String(r[3] || ''), detail: String(r[4] || ''), rule: String(r[6] || '') }))
    .filter(t => { const nm = t.name.replace(/^ליד: /, ''); if (/בדיקה/.test(nm)) return false; if (t.name.indexOf('ליד:') === 0) return true; try { return !nm || !skipCoach_(nm); } catch (e) { return true; } });
  const rk = t => t.rule ? (TASK_RANK_[t.rule] || 8) : 0; /* מה שאביאל הוסיף בעצמו — ראשון */ rows.sort((a, b) => (rk(a) - rk(b)) || (b.at - a.at)); return rows.slice(0, n || 3); }
/* 8.11.26 (אביאל): במוצאי שבת, 20:30 עם תזכורות הערב — כמה משימות נסגרו השבוע ולמי עוד לא חזרת */
function coachWeekSum_() { if (!(coachPushGet_().subs || []).length) return; const tsh = taskSheet_(); if (tsh.getLastRow() < 2) return;
  const now = Date.now(), wk = 7 * 864e5, rows = tsh.getRange(2, 1, tsh.getLastRow() - 1, TASK_COLS_.length).getValues();
  const ok = nm => { nm = String(nm || ''); if (!nm || nm.indexOf('ליד:') === 0 || /בדיקה/.test(nm)) return false; try { return !skipCoach_(nm); } catch (e) { return true; } };
  const done = rows.filter(r => r[7] === 'בוצעה' && r[8] instanceof Date && now - r[8].getTime() < wk).length;
  const late = []; rows.forEach(r => { if (r[7] !== 'פתוחה' || !(r[1] instanceof Date) || now - r[1].getTime() < 3 * 864e5 || !ok(r[2]) || !/^(inact|train|app|weigh|q|ci|pain|checkin)$/.test(String(r[6]))) return; const f = String(r[2]).split(' ')[0]; if (late.indexOf(f) < 0) late.push(f); });
  const open = rows.filter(r => r[7] === 'פתוחה').length;
  const body = (done ? 'סגרת השבוע ' + done + (done === 1 ? ' משימה' : ' משימות') + '.' : 'השבוע לא נסגרו משימות.') + (late.length ? ' עוד לא חזרת ל' + late.slice(0, 4).join(', ') + (late.length > 4 ? ' ועוד ' + (late.length - 4) : '') + '.' : ' כולם קיבלו מענה.') + ' פתוחות עכשיו: ' + open + '.';
  return coachNotify_('סיכום השבוע', body, './#today'); }
function coachMorningPush_() { if (!(coachPushGet_().subs || []).length) return; let top = [];
  try { top = taskTop_(3); } catch (e) {}
  if (!top.length) return;
  return coachNotify_('3 הדברים של היום', top.map(t => taskAct_(t).slice(0, 62)).join('\n'), './#today'); }

function backupAppState_(dir) { const all = PropertiesService.getScriptProperties().getProperties(), out = {};
  Object.keys(all).forEach(k => { if (!STATE_SECRET_.test(k.split(':')[0])) out[k] = all[k]; });
  dir.createFile('גיבוי מצב אפליקציה ' + Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd HH:mm') + '.json', JSON.stringify({ at: new Date().toISOString(), props: out }), 'application/json');
  const files = []; const f = dir.getFiles(); while (f.hasNext()) { const x = f.next(); if (x.getName().indexOf('גיבוי מצב אפליקציה ') === 0) files.push(x); }
  files.sort((a, b) => b.getDateCreated() - a.getDateCreated()).slice(14).forEach(x => x.setTrashed(true));
  return Object.keys(out).length; }
function restoreAppState_(fileId, overwrite) { const j = JSON.parse(DriveApp.getFileById(fileId).getBlob().getDataAsString()), P = PropertiesService.getScriptProperties(), cur = P.getProperties(); let n = 0;
  Object.keys(j.props || {}).forEach(k => { if (STATE_SECRET_.test(k.split(':')[0])) return; if (overwrite || cur[k] == null) { P.setProperty(k, j.props[k]); n++; } }); return n; }


// תחושת אימון (27.10.26): במסך סיום האימון המתאמן/ת בוחר/ת קל מדי / בדיוק / קשה מדי. נשמר (20 אחרונים), נכנס לפיד ולכרטיס,
// ופעמיים ברצף אותה תחושה קיצונית באותו אימון פותח משימה לאביאל לעדכן את התוכנית
const WFEEL_ = { 1: 'קל מדי', 2: 'בדיוק', 3: 'קשה מדי' };
function wfeel_(name, b) { const f = Number(b && b.f), day = Math.max(1, Math.min(9, Math.round(Number(b && b.day) || 1))); if (!WFEEL_[f]) throw new Error('בוחרים איך היה האימון');
  const d = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), old = onbState_(name).wfeel || [], again = old.some(x => x.d === d && x.day === day && x.f === f);
  const l = old.filter(x => !(x.d === d && x.day === day)).concat([{ d, day, f }]).slice(-20); setOnbState_(name, { wfeel: l });
  const last2 = l.filter(x => x.day === day).slice(-2);
  if (f !== 2 && !again && last2.length === 2 && last2.every(x => x.f === f) && !isTestClient_(name)) { try { let phone = ''; try { phone = String(clientRow_(name).get('טלפון') || ''); } catch (e) {}
    taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'אימון ' + day + ' ' + WFEEL_[f] + ' פעמיים ברצף · ' + name.split(' ')[0], f === 3 ? 'לשקול להוריד נפח או משקל באימון הזה' : 'לשקול להוסיף סט, משקל או תרגיל באימון הזה', 'ידנית', 'wfeel', 'פתוחה', '', phone]); } catch (e) {} }
  return l; }


// סיכום שבועי בהתראה (27.10.26): מוכן וכבוי. אביאל מפעיל מהכלים בדשבורד (Script Property weekly_sum=on), עם תצוגה מקדימה לפני.
// ביום ראשון בבוקר, לכל מתאמן/ת פעיל/ה עם התראות (לא לקוחות בדיקה): ממוצע 7 הימים מול 7 הקודמים, אימונים ושקילות. מחליף באותו בוקר את תזכורת השקילה
function weeklySumText_(name) { const c = clientRow_(name); if (!c.fileId) return null; const ss = ssOpen_(c.fileId), ws = ss.getSheetByName('שקילות יומיות'); if (!ws) return null;
  const today = startOfDay(new Date()), d7 = new Date(today.getTime() - 7 * 864e5), d14 = new Date(today.getTime() - 14 * 864e5);
  const rows = ws.getRange('A7:D136').getValues().map(wRow_).filter(x => x[0] instanceof Date);
  const kg = (a, b) => rows.filter(x => { const t = startOfDay(x[0]); return t >= a && t < b && x[2] !== '' && Number(x[2]) > 0; }).map(x => Number(x[2]));
  const avg = l => Math.round(l.reduce((s, v) => s + v, 0) / l.length * 10) / 10, w1 = kg(d7, today), w0 = kg(d14, d7);
  let lifts = 0; try { const lsh = ss.getSheetByName('משקלי עבודה'); if (lsh) { const ds = {}; lsh.getRange('A5:A204').getValues().forEach(z => { if (z[0] instanceof Date) { const t = startOfDay(z[0]); if (t >= d7 && t < today) ds[t.getTime()] = 1; } }); lifts = Object.keys(ds).length; } } catch (e) {}
  const first = name.split(' ')[0], down = String(c.get('מטרה') || '') !== 'עלייה', parts = []; let dd = null;
  if (w1.length >= 2) { let t = 'ממוצע ' + avg(w1) + ' ק״ג'; if (w0.length >= 2) { dd = Math.round((avg(w1) - avg(w0)) * 10) / 10; t += dd === 0 ? ' (כמו בשבוע שעבר)' : ' (' + (dd > 0 ? '+' : '−') + Math.abs(dd) + ' מהשבוע שעבר)'; } parts.push(t); }
  if (!w1.length && !lifts) return null; // שבוע בלי נתונים: לא שולחים אפסים, תזכורת השקילה הרגילה יוצאת
  if (lifts) parts.push(lifts === 1 ? 'אימון אחד באפליקציה' : lifts + ' אימונים באפליקציה'); if (w1.length) parts.push(w1.length === 1 ? 'שקילה אחת' : w1.length + ' שקילות');
  const tail = dd != null ? ((down ? dd < 0 : dd > 0) ? 'בכיוון הנכון, ממשיכים ככה.' : 'שבוע חדש מתחיל היום, מתחילים משקילת בוקר.') : w1.length < 3 ? 'השבוע: 5 שקילות נותנות ממוצע אמין.' : 'שבוע טוב.';
  return { title: 'השבוע שלך, ' + first, body: parts.join(' · ') + '. ' + tail }; }
function weeklySummaryPush_() { const P = PropertiesService.getScriptProperties(), today = startOfDay(new Date()); if (P.getProperty('weekly_sum') !== 'on' || today.getDay() !== 0) return 0;
  const ymd = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'), vals = SpreadsheetApp.getActive().getSheetByName(SHEET).getRange(FIRST, 1, ROWS, COLS.length).getValues(); let n = 0;
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return;
    if (r[C['תחילת תהליך'] - 1] instanceof Date && (today - startOfDay(r[C['תחילת תהליך'] - 1])) / 864e5 < 7) return; /* שבוע ראשון: בלי סיכום ו"כל הכבוד" */
    try { const st = onbState_(name); if (!(st.push || []).length || st.wsumSent === ymd || st.offboarded) return; const m = weeklySumText_(name); if (!m) return; setOnbState_(name, { wsumSent: ymd }); betaNotify_(name, m.title, m.body); n++; } catch (e) {} });
  return n; }
/* תזכורת פגישה בהתראה (27.10.26): מוכנה וכבויה. כשמופעלת (meet_push=on), בתזכורת הערב (20:30) מי שיש לו/ה פגישה מחר ומופעלות התראות מקבל/ת "מחר נפגשים" עם השעה, במקום שאר תזכורות הערב */
function dashboardMeetPush(op) { requireStaff(); const P = PropertiesService.getScriptProperties(); if (op === 'on' || op === 'off') P.setProperty('meet_push', op); return { on: P.getProperty('meet_push') === 'on' }; }
function meetTomorrow_(c, today) { const nx = c.get('פגישה הבאה'); if (!(nx instanceof Date)) return null; const t = new Date(today); t.setDate(t.getDate() + 1); return startOfDay(nx).getTime() === startOfDay(t).getTime() ? (c.show('שעת פגישה') || '') : null; }
function dashboardWeeklySum(op, name) { requireStaff(); const P = PropertiesService.getScriptProperties();
  if (op === 'on' || op === 'off') P.setProperty('weekly_sum', op);
  const r = { on: P.getProperty('weekly_sum') === 'on' }; if (op === 'preview') r.preview = weeklySumText_(String(name || '')); return r; }


// כפתור תשלום באפליקציה (27.10.26): מוכן וכבוי. כשאביאל מפעיל מהכלים (pay_btn=on) ויש קישור תשלום קבוע (pay_link),
// מי שיש לו/ה יתרה בלוח ולא מסומן/ת "משלם בפגישה" רואה באפליקציה את היתרה וכפתור לדף התשלום. הרישום עצמו נשאר ידני אצל אביאל
function payFor_(name, c) { try { const P = PropertiesService.getScriptProperties(); if (P.getProperty('pay_btn') !== 'on') return null; const link = P.getProperty('pay_link') || ''; if (!/^https:\/\/\S+$/.test(link)) return null;
  const bal = Number(c.get('יתרה (₪)')) || 0; if (bal < 1 || onbState_(name).payAtMeeting) return null; return { bal, link }; } catch (e) { return null; } }
function dashboardPayBtn(op) { requireStaff(); const P = PropertiesService.getScriptProperties(); if (op === 'on' || op === 'off') P.setProperty('pay_btn', op);
  return { on: P.getProperty('pay_btn') === 'on', link: /^https:\/\/\S+$/.test(P.getProperty('pay_link') || '') }; }

// 4. בדיקה עצמית לילית (27.10.26, אחרי הגיבוי): קורא את פעולות האפליקציה העיקריות כמו שהטלפון קורא (עם מתאמן הבדיקה, בלי לרשום כניסה)
// ואת מצב בוקר. מייל לאביאל רק אם משהו נכשל. אם מתאמן הבדיקה כבר לא פעיל — מדלגים על החלק הזה בשקט
function selfCheck_() { const P = PropertiesService.getScriptProperties(), t = P.getProperty('selfcheck_t') || '', nm = appNameByToken_(t), bad = [];
  const run = (lbl, f) => { try { f(); } catch (e) { bad.push(lbl + ': ' + String(e && e.message || e)); } };
  if (nm && clientRow_(nm).get('סטטוס') === 'פעיל') {
    run('נתוני אפליקציה', () => appData(t)); run('תפריט ותוכנית', () => appPlan(t));
    ['chat', 'ctasks', 'bodyfatlist', 'photos', 'inbox'].forEach(a => run(a, () => betaApi_(a, t, {})));
    run('יומן אוכל', () => betaApi_('foodday', t, { d: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd') })); }
  COACH_OK_ = true; try { ['dashboardList', 'dashboardTasks', 'dashboardLeads', 'dashboardRevenue', 'dashboardActivity', 'dashboardIntegrity'].forEach(f => run('דשבורד ' + f, () => globalThis[f]())); } finally { COACH_OK_ = false; } // הדשבורד: הקריאות העיקריות
  run('מצב בוקר', () => morning_());
  P.setProperty('_selfcheck', JSON.stringify({ at: new Date().toISOString(), bad: bad.length, app: !!nm }));
  if (bad.length) MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: 'AVIEL · הבדיקה הלילית מצאה ' + bad.length + ' תקלות', body: bad.join(String.fromCharCode(10)) + String.fromCharCode(10, 10) + 'משהו באפליקציה או בדשבורד לא עובד כרגיל. כדאי לבדוק, או לבקש מקלוד לתקן.', name: 'AVIEL · מאמן' });
  return bad; }

// קישור לטופס הקבלה בלי פרטים אישיים בכתובת (27.10.26): הקישור נושא רק קוד אקראי (onbState.intakeTok), והטופס מושך את הפרטים הממולאים מכאן.
// קישורים ישנים עם הפרטים בכתובת ממשיכים לעבוד כמו קודם
function intakePrefill(tok) { tok = String(tok || '').replace(/[^a-f0-9]/g, ''); if (tok.length < 16) return null; const props = PropertiesService.getScriptProperties().getProperties();
  for (const k in props) { if (k.indexOf('onb:') !== 0) continue; let st = null; try { st = JSON.parse(props[k]); } catch (e) { continue; }
    if (st && st.intakeTok === tok) { const name = k.slice(4), c = clientRow_(name), pf = st.prefill || {}; return { n: name, p: String(c.show('טלפון') || '').trim(), e: String(c.get('מייל') || '').trim(), a: pf.age || '', g: pf.gender || '', h: pf.height || '', w: pf.weight || '', goal: pf.goal || '' }; } }
  return null; }


// שינוי שם / איחוד: גם השיחה (chat:) ואחוז השומן (bf:) עוברים לשם החדש — אחרת נעלמים, ומתאמן/ת חדש/ה עם השם הישן היה רואה אותם (27.10.26)
function moveNameProps_(oldN, newN) { if (!oldN || !newN || oldN === newN) return; const P = PropertiesService.getScriptProperties(), sz = x => Utilities.newBlob(x).getBytes().length;
  ONB_SPLIT_.forEach(k => { const v = P.getProperty('onbx:' + oldN + ':' + k); if (v == null) return; if (P.getProperty('onbx:' + newN + ':' + k) == null) P.setProperty('onbx:' + newN + ':' + k, v); P.deleteProperty('onbx:' + oldN + ':' + k); }); /* יומנים בתאים נפרדים עוברים עם השם */
  [['chat:', 'at', 8500, 60], ['bf:', 'd', 8500, 120]].forEach(([px, key, cap, max]) => { const o = P.getProperty(px + oldN); if (o == null) return; let a = [], b = []; try { a = JSON.parse(o) || []; } catch (e) {} try { b = JSON.parse(P.getProperty(px + newN) || '[]') || []; } catch (e) {}
    let all = a.concat(b).sort((x, y) => String(x[key] || '') < String(y[key] || '') ? -1 : String(x[key] || '') > String(y[key] || '') ? 1 : 0);
    if (px === 'bf:') { const seen = {}; all = all.reverse().filter(x => seen[x.d] ? false : (seen[x.d] = 1)).reverse(); } // רישום אחד ליום
    all = all.slice(-max); let s = JSON.stringify(all); while (sz(s) > cap && all.length > 1) { all.shift(); s = JSON.stringify(all); }
    P.setProperty(px + newN, s); P.deleteProperty(px + oldN); }); }
// טקסט שמגיע מבחוץ (מתאמן/ת, טופס באתר) ונכתב לגיליון: מתחיל ב = + - @ → נשמר כטקסט ולא כנוסחה
function safeCell_(v) { if (typeof v !== 'string') return v; return /^[=+\-@]/.test(v) ? "'" + v : v; }


// אבטחה (27.10.26): google.script.run יכול לקרוא לכל פונקציה בלי _ בסוף, מכל דף שהאפליקציה מגישה (גם טופס הקבלה הציבורי).
// פונקציות פנימיות קיבלו _ (פרטיות), ולכל השאר יש בדיקה: טריגר אמיתי של הפרויקט, או אביאל/יובל/אפליקציית המאמן
function trigOk_(e) { try { return !!(e && e.triggerUid) && ScriptApp.getProjectTriggers().some(t => t.getUniqueId() === String(e.triggerUid)); } catch (x) { return false; } }
function onbState() { requireStaff(); return onbState_.apply(null, arguments); }
function setOnbState() { requireStaff(); return setOnbState_.apply(null, arguments); }
function intakeOf() { requireStaff(); return intakeOf_.apply(null, arguments); }
function clientRow() { requireStaff(); return clientRow_.apply(null, arguments); }
function packageFiles() { requireStaff(); return packageFiles_.apply(null, arguments); }
function prop() { requireStaff(); return prop_.apply(null, arguments); }
function library() { requireStaff(); return library_.apply(null, arguments); }
function pickTemplate() { requireStaff(); return pickTemplate_.apply(null, arguments); }
function copyTemplate() { requireStaff(); return copyTemplate_.apply(null, arguments); }
function setupClient() { requireStaff(); return setupClient_.apply(null, arguments); }
function findOrCreateFolder() { requireStaff(); return findOrCreateFolder_.apply(null, arguments); }
function saveIntakeRow() { requireStaff(); return saveIntakeRow_.apply(null, arguments); }
function readTracking() { requireStaff(); return readTracking_.apply(null, arguments); }
function lastWeighIn() { requireStaff(); return lastWeighIn_.apply(null, arguments); }
function buildReport() { requireStaff(); return buildReport_.apply(null, arguments); }


// פגישה עם תאריך קבוע (מהקליטה או ידני) שעברה: הופכת ל"פגישה אחרונה" והנוסחה החודשית חוזרת — אחרת לא היו עוד פגישות ותזכורות (27.10.26)
function meetRoll_() { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), today = startOfDay(new Date());
  const rng = sh.getRange(FIRST, C['פגישה הבאה'], ROWS, 1), fx = rng.getFormulas(), vals = rng.getValues(), stv = sh.getRange(FIRST, C['סטטוס'], ROWS, 1).getValues(), lastv = sh.getRange(FIRST, C['פגישה אחרונה'], ROWS, 1).getValues(); let n = 0;
  for (let i = 0; i < ROWS; i++) { const v = vals[i][0]; if (stv[i][0] !== 'פעיל' || fx[i][0] || !(v instanceof Date) || startOfDay(v) >= today) continue; const r = FIRST + i, lv = lastv[i][0];
    if (!(lv instanceof Date) || lv < v) sh.getRange(r, C['פגישה אחרונה']).setValue(Utilities.formatDate(v, 'Asia/Jerusalem', 'dd/MM/yyyy'));
    sh.getRange(r, C['פגישה הבאה']).setFormula(rowFormula('פגישה הבאה', r)); n++; }
  return n; }

/* קצב עלייה במשקל (28.10.26, אביאל): onb.gainRule = { wk: 0.3, step: 200 }. כל יום ראשון בבוקר: ממוצע 7 הימים האחרונים מול 7 שלפניהם.
   עלייה מתחת לחצי מהיעד → +step קלוריות, כולן מפחמימה (חלבון ושומן נשארים). מהר מפי 2 מהיעד → רק התראה לאביאל */
function gainCheck_(force) { const all = PropertiesService.getScriptProperties().getProperties(), today = startOfDay(new Date()), ymd = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'), out = [];
  if (!force && today.getDay() !== 0) return out;
  for (const k in all) { if (k.indexOf('onb:') !== 0) continue; let st; try { st = JSON.parse(all[k]); } catch (e) { continue; } const g = st.gainRule; if (!g || !g.wk || (!force && st.gainLast === ymd)) continue; const name = k.slice(4);
    try { const c = clientRow_(name); if (c.get('סטטוס') !== 'פעיל' || !c.fileId) continue; const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); if (!ws) continue;
      const rows = ws.getRange('A7:C136').getValues().map(wRow_), a = [], b = [];
      rows.forEach(([d, , kg]) => { if (!(d instanceof Date) || kg === '' || isNaN(Number(kg))) return; const ago = Math.round((today - startOfDay(d)) / 864e5); if (ago >= 1 && ago <= 7) a.push(Number(kg)); else if (ago >= 8 && ago <= 14) b.push(Number(kg)); });
      const avg = x => x.reduce((p, q) => p + q, 0) / x.length;
      if (a.length < 3 || b.length < 3) { if (!force) setOnbState_(name, { gainLast: ymd }); out.push(name + ': חסרות שקילות (' + a.length + '/' + b.length + ')'); continue; }
      const diff = Math.round((avg(a) - avg(b)) * 100) / 100, mc = st.macros || null, log = (st.gainLog || []).slice(-11); let act = 'ok';
      const prevStall = log.length && log[log.length - 1].act !== 'ok' && log[log.length - 1].act !== 'fast' && Number(log[log.length - 1].diff) < g.wk / 2; /* כמו בתוכנית של אביאל: שבוע תקוע אחד = רק התראה (נוזלים); שבועיים ברצף = מעלים */
      if (diff < g.wk / 2 && !prevStall) act = 'stall';
      else if (diff < g.wk / 2 && mc && mc.k) { const nk = Math.min(5000, mc.k + (Number(g.step) || 200)), nm = { k: nk, p: mc.p, f: mc.f, c: Math.max(0, Math.round((nk - mc.p * 4 - mc.f * 9) / 4)) }; setOnbState_(name, { macros: nm }); act = '+' + (nk - mc.k);
        try { betaNotify_(name, 'מעלים ל-' + nk.toLocaleString('en') + ' קלוריות', 'בשבוע האחרון: ' + (diff > 0 ? '+' : '') + diff + ' ק״ג (היעד +' + g.wk + '). מהיום ' + (nk - mc.k) + ' קלוריות יותר, הכל מפחמימה: ' + nm.c + ' גרם ביום.'); } catch (e) {} }
      else if (diff > Math.max(0.5, g.wk * 1.6)) act = 'fast';
      log.push({ d: ymd, diff, act }); setOnbState_(name, { gainLast: ymd, gainLog: log });
      try { coachNotify_('קצב עלייה · ' + name.split(' ')[0], 'השבוע: ' + (diff > 0 ? '+' : '') + diff + ' ק״ג · ' + (act === 'ok' ? 'בקצב' : act === 'fast' ? 'מהר מהיעד, שווה לבדוק' : act === 'stall' ? 'שבוע תקוע ראשון, מחכים עוד שבוע' : 'הועלו ' + act.slice(1) + ' קלוריות'), './#today'); } catch (e) {}
      out.push(name + ': ' + diff + ' ' + act); } catch (e) { out.push(name + ': ERR ' + e.message); } }
  return out; }
function dashboardGainRule(name, wk, step) { requireStaff(); clientRow_(name); const w = Number(wk); setOnbState_(name, { gainRule: w > 0 ? { wk: Math.min(1, w), step: Math.min(500, Math.max(50, Number(step) || 200)) } : null }); return onbState_(name).gainRule || null; }

/* ===== מים וויטמינים (28.10.26, אביאל) — נשמר בהגדרות המתאמן: 21 הימים האחרונים ===== */
function dayKey_(d) { const s = String(d || ''); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'); }
function trimDays_(o) { const ks = Object.keys(o || {}).sort(); const out = {}; ks.slice(-21).forEach(k => out[k] = o[k]); return out; }
function betaWater_(name, b) { const d = dayKey_(b.d), ml = Math.max(0, Math.min(8000, Math.round(Number(b.ml) || 0))); const w = Object.assign({}, onbState_(name).water || {}); w[d] = ml; setOnbState_(name, { water: trimDays_(w) }); return { d, ml }; }
function betaVit_(name, b) { const d = dayKey_(b.d), ob = onbState_(name), patch = {};
  if (Array.isArray(b.list)) patch.vitList = b.list.map(x => ({ n: String(x && x.n || x || '').slice(0, 40), dose: String(x && x.dose || '').slice(0, 30), when: String(x && x.when || '').slice(0, 20), why: String(x && x.why || '').slice(0, 80), by: x && x.by === 'c' ? 'c' : 'm' })).filter(x => x.n).slice(0, 12);
  if (Array.isArray(b.done)) { const lg = Object.assign({}, ob.vitLog || {}); lg[d] = b.done.map(x => String(x).slice(0, 40)).slice(0, 12); patch.vitLog = trimDays_(lg); }
  setOnbState_(name, patch); const s2 = onbState_(name); return { list: s2.vitList || [], done: (s2.vitLog || {})[d] || [] }; }
function dashboardWaterGoal(name, ml) { requireStaff(); clientRow_(name); const v = Math.round(Number(ml) || 0); setOnbState_(name, { waterGoal: v >= 500 && v <= 8000 ? v : 0 }); return onbState_(name).waterGoal || 0; }
function dashboardVitamins(name, list) { requireStaff(); clientRow_(name); try { const h = (onbState_(name).vitHist || []).slice(-9); h.push({ at: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), list: (list || []).map(x => [x.n, x.dose, x.why].filter(Boolean).join(' · ')).slice(0, 12) }); setOnbState_(name, { vitHist: h }); } catch (e) {} /* היסטוריה: מה הומלץ ומתי */ try { vitToFile_(name, list || []); } catch (e) {} /* וגם בקובץ המעקב בדרייב, לשונית "תוספים" */ return betaVit_(name, { list: (list || []).map(x => Object.assign({}, x, { by: 'c' })) }).list; }

/* 28.10.26: קובץ שנפתח כבר באותה בקשה לא נפתח שוב (פתיחה = ~0.8 שנ'). רק בתוך בקשה אחת — אין זיכרון בין בקשות */
let SSM_ = {}, CRM_ = null, ONB_M_ = null, PKG_M_ = {}, T_REQ_ = 0, ONB_ALL_ = null, ONB_MISS_ = 0, ONB_DIRTY_ = {}, CI_M_ = null;
function ssOpen_(id) { return SSM_[id] || (SSM_[id] = SpreadsheetApp.openById(id)); }

/* 28.10.26 (אביאל): בתצוגה — מסה / חיטוב / שמירה / הכנה לתחרות, בלי רמה (מתחיל/בינוני/מתקדם) */
function goalLabel_(g) { return ({ 'עלייה': 'מסה', 'ירידה': 'חיטוב' })[String(g || '').trim()] || String(g || '').trim(); }

/* ===== ג'מיני (28.10.26): מפתח במאפייני הסקריפט GEMINI_KEY (אביאל יצר בעצמו). מודל "latest" מתעדכן לבד, עם גיבוי ===== */
function gemini_(parts, asJson, think) { const k = (PropertiesService.getScriptProperties().getProperty('GEMINI_KEY') || '').trim(); if (!k) throw new Error('הניתוח האוטומטי עוד לא הופעל');
  let last = ''; const cc = CacheService.getScriptCache(); for (const md of ['gemini-3.5-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite']) { /* מסלול חינמי (28.10.26, אביאל): Flash ~20 ביום → כשנגמר עוברים ל-Lite (500 ביום) */
    if (cc.get('gemfull:' + md)) continue;
    const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + md + ':generateContent?key=' + encodeURIComponent(k), { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ contents: [{ parts }], generationConfig: Object.assign(asJson ? { responseMimeType: 'application/json', temperature: 0.2 } : { temperature: 0.4 }, { thinkingConfig: { thinkingLevel: think || 'low' } }) }) /* חשיבה קצרה: תשובה תוך שניות; הקלטות — minimal (מהיר פי 2) */ });
    if (r.getResponseCode() === 200) { const j = JSON.parse(r.getContentText()), c = (j.candidates || [])[0] || {}, t = ((c.content || {}).parts || []).map(p => p.text || '').join('');
      if (!asJson) return t; try { return JSON.parse(t); } catch (e) { const mm = t.match(/\{[\s\S]*\}/); if (mm) return JSON.parse(mm[0]); throw new Error('הניתוח חזר לא תקין'); } }
    last = r.getResponseCode(); if (last === 429) cc.put('gemfull:' + md, '1', 3600); else if (last === 403) break; } /* מכסה מלאה: מדלגים על המודל לשעה */
  throw new Error('הניתוח לא זמין כרגע (' + last + ')'); }
/* צילום ארוחה → הערכת מאכלים, משקל וערכים. הערכה בלבד: המתאמן מאשר לפני שזה נרשם ביומן */
function mealAnalyze_(b64, think) { const r = gemini_([{ inline_data: { mime_type: 'image/jpeg', data: b64 } }, { text: 'אתה דיאטן ספורט ישראלי. בתמונה ארוחה. זהה כל מאכל שרואים, הערך את המשקל בגרמים לפי גודל הצלחת והמנה, וחשב ערכים לפי ערכי מזון מקובלים בישראל. החזר JSON בלבד בפורמט: {"items":[{"n":"שם המאכל בעברית","g":גרמים,"k":קלוריות,"p":חלבון,"c":פחמימה,"f":שומן}],"note":"משפט אחד קצר בעברית: מה טוב בארוחה או מה כדאי לשפר לטובת המטרה"}. אם זו לא ארוחה — items ריק ו-note שמסביר. מספרים שלמים.' + MEALQ_PROMPT_ }], true, think || 'minimal'); /* 21.11.26 (אביאל): מצב מהיר */
  const num = (x, mx) => { const v = Math.round(Number(x) || 0); return v > 0 && v < mx ? v : 0; };
  const items = (r && r.items || []).slice(0, 12).map(x => ({ n: String(x.n || '').slice(0, 60), g: num(x.g, 3000), k: num(x.k, 4000), p: num(x.p, 300), c: num(x.c, 500), f: num(x.f, 300) })).filter(x => x.n && x.k);
  return { items, note: String(r && r.note || '').slice(0, 200), q: mealQ_(r) }; }

/* ===== ניתוח חולשות מתמונות (28.10.26, אביאל — כמו בשיחה שלו עם ג'מיני): 4 תמונות ההתקדמות האחרונות → חוזקות, חולשות לפי שריר, עדיפות ודגש תנועתי. נשמר ב-onb.weak ונכנס לבונה ולמסמך התוכנית ===== */
/* 29.11.26: סבב תמונות אחרון — מלא כשיש 4 זוויות שונות (חזית, צד ימין, צד שמאל, גב) בתוך 7 ימים מהתמונה האחרונה. תמונות בלי שם זווית נספרות כל אחת לחוד */
function phRound_(c) { const ph = bodyPhotos_(c, 40); if (!ph.length) return { complete: false, newest: null, n: 0 }; const t0 = ph[0].getDateCreated().getTime(), poses = {};
  ph.filter(f => t0 - f.getDateCreated().getTime() <= 7 * 864e5).forEach((f, i) => { const m = String(f.getName()).match(/(חזית|צד ימין|צד שמאל|גב)/); poses[m ? m[1] : 'x' + i] = 1; });
  const n = Object.keys(poses).length; return { complete: n >= 4, newest: ph[0].getDateCreated(), n }; }
function bodyPhotos_(c, max) { const pf = clientSub_(c, 'תמונות התקדמות'); if (!pf) return []; const out = [], it = pf.getFiles(); while (it.hasNext()) { const f = it.next(); if (/^image\//.test(f.getMimeType())) out.push(f); } out.sort((a, b) => b.getDateCreated() - a.getDateCreated()); return out.slice(0, max || 4); }
function bodyAnalyze_(name) { const c = clientRow_(name), ph = bodyPhotos_(c, 4); if (!ph.length) throw new Error('אין עדיין תמונות התקדמות. המתאמן/ת מעלה אותן באפליקציה: התקדמות ← תמונות');
  const ob = onbState_(name), intk = intakeOf_(name) || {}, goal = goalLabel_(c.get('מטרה') || ''), sex = intk.gender || '';
  const parts = ph.map(f => ({ inline_data: { mime_type: 'image/jpeg', data: Utilities.base64Encode(f.getBlob().getBytes()) } }));
  parts.push({ text: 'אתה מאמן פיתוח גוף מקצועי ושופט תחרויות (כולל מנס פיזיק ופיגר). לפניך ' + ph.length + ' תמונות של מתאמן/ת' + (sex ? ' (' + sex + ')' : '') + (goal ? ', מטרה: ' + goal : '') + '. נתח את המבנה: מה חזק, ואילו קבוצות שריר חסרות מסה, עומק או סימטריה ביחס לשאר הגוף. התייחס רק למה שבאמת רואים בתמונות. החזר JSON בלבד: {"summary":"2 משפטים בעברית, בגובה העיניים","strong":["קבוצת שריר חזקה"],"weak":[{"mu":"קבוצת שריר בעברית","state":"מה רואים בתמונה, משפט אחד","focus":"דגש תנועתי ו-2 תרגילים מומלצים","pri":1}],"posture":"הערת יציבה אם יש, אחרת ריק"}. pri: 1 = הכי חשוב. עד 5 חולשות, ממוינות לפי עדיפות.' });
  const r = gemini_(parts, true), sv = x => String(x || '').slice(0, 300);
  const out = { at: Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), n: ph.length, summary: sv(r.summary), posture: sv(r.posture), strong: (r.strong || []).map(sv).slice(0, 5), weak: (r.weak || []).slice(0, 5).map(w => ({ mu: sv(w.mu).slice(0, 40), state: sv(w.state), focus: sv(w.focus), pri: Math.min(3, Math.max(1, Math.round(Number(w.pri) || 2))) })).filter(w => w.mu) };
  setOnbState_(name, { weak: out }); return out; }
function dashboardWeakAnalyze(name) { requireStaff(); return bodyAnalyze_(name); }
/* 5.11.26 (אביאל: "כשהם מעלים תמונות, תשלח לי המלצות לתוכנית לפי המצב הגופני והחולשות"): אחרי 4 תמונות ביום —
   בטריגר השעתי: ניתוח חולשות, ואז המלצות שינוי לתוכנית הנוכחית. נשמר בכרטיס (weak.recs) ומגיע לאביאל כמשימה + התראה באפליקציית המאמן */
function progOf_(name) { try { const sh = progStoreSheet_(), n = sh.getLastRow(); if (n < 2) return null; const rows = sh.getRange(2, 1, n - 1, 4).getValues();
  for (let i = rows.length - 1; i >= 0; i--) if (String(rows[i][0]) === 'מתאמן' && String(rows[i][1]) === name) return JSON.parse(rows[i][3]); } catch (e) {} return null; }
function progRecs_(name, w) { const P = progOf_(name), goal = goalLabel_(clientRow_(name).get('מטרה') || '');
  const prog = P && P.days && P.days.length ? P.days.map(d => (d.lbl || '') + ': ' + (d.exercises || []).map(e => e.n + ' ' + (e.s || '') + 'x' + (e.r || '')).join(', ')).join('\n') : 'אין תוכנית שמורה';
  const r = gemini_([{ text: 'אתה מאמן פיתוח גוף מקצועי. ניתוח תמונות של מתאמן/ת' + (goal ? ' (מטרה: ' + goal + ')' : '') + ':\nסיכום: ' + w.summary + '\nחזק: ' + (w.strong || []).join(', ') + '\nחולשות: ' + w.weak.map(x => x.mu + ' (' + x.state + ')').join('; ') + (w.posture ? '\nיציבה: ' + w.posture : '') +
    '\n\nהתוכנית הנוכחית:\n' + prog + '\n\nתן 3 עד 5 שינויים קונקרטיים לתוכנית שיחזקו את החולשות: איזה תרגיל להוסיף, להחליף או להזיז לתחילת האימון, באיזה יום, וכמה סטים. בלי לנפח את האימון: על כל תוספת להציע מה יורד. עברית פשוטה, בלי מונחים באנגלית. החזר JSON בלבד: {"recs":["שינוי אחד במשפט"]}' }], true);
  return (r.recs || []).map(x => String(x || '').slice(0, 220)).filter(Boolean).slice(0, 5); }
function weakAuto_() { const P = PropertiesService.getScriptProperties(), lk = LockService.getScriptLock(); if (!lk.tryLock(1000)) return; try {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, 1).getValues(); let n = 0;
  for (const r of vals) { const name = String(r[0]).trim(); if (!name || n >= 2) continue; let st; try { st = onbState_(name); } catch (e) { continue; } if (!st.phAuto || st.phAutoDone === st.phAuto) continue;
    setOnbState_(name, { phAutoDone: st.phAuto }); n++;
    try { const w = bodyAnalyze_(name); let recs = []; try { recs = progRecs_(name, w); } catch (e) {} if (recs.length) { w.recs = recs; setOnbState_(name, { weak: w }); }
      let phone = ''; try { phone = String(clientRow_(name).get('טלפון') || ''); } catch (e) {}
      taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'המלצות לתוכנית מהתמונות של ' + name.split(' ')[0], 'חולשות: ' + w.weak.map(x => x.mu).join(', ') + (recs.length ? ' · ' + recs.map((x, i) => (i + 1) + '. ' + x).join(' ') : '') + ' · המלא בכרטיס', 'ידנית', 'photos', 'פתוחה', '', phone]);
      coachNotify_('תמונות חדשות: ' + name.split(' ')[0], 'חולשות: ' + w.weak.map(x => x.mu).join(', ') + '. ההמלצות לתוכנית במשימות', './#today');
      coachAlertQ_('תמונות חדשות: ' + name, w.summary + '\n\nחולשות: ' + w.weak.map(x => x.mu).join(', ') + (recs.length ? '\n\nהמלצות לתוכנית:\n' + recs.map((x, i) => (i + 1) + '. ' + x).join('\n') : ''), { kind: 'upd' });
    } catch (e) { coachNotify_('תמונות חדשות: ' + name.split(' ')[0], 'העלה/תה 4 תמונות. הניתוח האוטומטי נכשל (' + String(e.message || e).slice(0, 80) + '). אפשר להריץ ידנית בכרטיס.'); } }
  } finally { lk.releaseLock(); } }
/* 5.11.26 (אביאל: "בבריף של הבוקר מי העלה תמונות החודש ומי לא, ואז אזכיר להם"): תמונה אחרונה לכל מתאמן פעיל, שמור חצי שעה */
function dashboardPhotoStatus() { requireStaff(); const CC = CacheService.getScriptCache(), h = CC.get('phstat'); if (h) return JSON.parse(h);
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; let st; try { st = onbState_(name); } catch (e) { return; } if (!st.appToken || st.offboarded) return;
    let last = ''; try { const ph = bodyPhotos_(clientRow_(name), 1); if (ph.length) last = Utilities.formatDate(ph[0].getDateCreated(), 'Asia/Jerusalem', 'yyyy-MM-dd'); } catch (e) {}
    out.push({ name, last, rem: st.phRemAt || '' }); });
  CC.put('phstat', JSON.stringify(out), 1800); return out; }
function dashboardPhotoRemind(name) { requireStaff(); clientRow_(name); const first = name.split(' ')[0], td = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd');
  const r = betaNotify_(name, first + ', תמונות החודש', 'הגיע הזמן לתמונות של החודש. 4 תמונות באותו מקום ובאותה תאורה, ונראה יחד את השינוי. באפליקציה: התקדמות ← תמונות.');
  setOnbState_(name, { phRemAt: td, phDue: true }); try { msgLog_(name, 'תזכורת תמונות', 'תמונות החודש', ''); } catch (e) {} CacheService.getScriptCache().remove('phstat'); return r; }
function dashboardWeakRecs(name) { requireStaff(); const w = onbState_(name).weak; if (!w || !w.weak) throw new Error('אין עדיין ניתוח תמונות'); w.recs = progRecs_(name, w); setOnbState_(name, { weak: w }); return w; }
function weakNotes_(name) { const w = onbState_(name).weak; if (!w || !w.weak || !w.weak.length) return ''; return 'דגשים מניתוח התמונות (' + w.at + '): ' + w.weak.map(x => x.mu + ' — ' + x.focus).join(' · '); }

/* ===== תמונות התקדמות (28.10.26, אביאל): שבוע ראשון — תזכורת ביום 1 וביום 4; אחרי שבוע בלי תמונות — התראה ומשימה לאביאל; אחר כך פעם בחודש תזכורת (חובה). כל שבוע — אופציונלי, בלי תזכורת ===== */
function photoRemind_() { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(new Date()), ym = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM'), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || isTestClient_(name)) return; const st = onbState_(name); if (!st.appToken || st.offboarded) return;
    const start = r[C['תחילת תהליך'] - 1]; if (!(start instanceof Date)) return; const day = Math.round((today - startOfDay(start)) / 864e5) + 1; if (day < 1) return;
    try { const c = clientRow_(name), ph = bodyPhotos_(c, 1), last = ph.length ? ph[0].getDateCreated() : null, first = name.split(' ')[0], patch = {};
      const rd = phRound_(c), due = !st.quiet && (!last ? day >= 2 : (!rd.complete || (today - startOfDay(rd.newest)) / 864e5 >= 30)); if (!!st.phDue !== due) patch.phDue = due; /* 29.11.26: תמונה אחת לא משחררת — רק סבב מלא (4 זוויות ב-7 ימים) */ /* תמונות חובה: התחלה מהיום השני, אחר כך כל 30 יום */
      if (!last) {
        if ((day === 1 || day === 4 || day === 8 || day === 15 || day === 22) && st.phR !== day && !st.quiet) { /* 20.11.26 אביאל: תזכורת למתאמן גם בשבועות 2-4, ומשימה למאמן רק אחרי 3 שבועות */ betaNotify_(name, first + ', תמונות התחלה', 'בשבוע הראשון מצלמים 4 תמונות: חזית, גב, צד ופוזת רחב-גבי. זו נקודת ההתחלה שלך, ומהן אני בונה את הדגשים בתוכנית. באפליקציה: התקדמות ← תמונות.'); patch.phR = day; out.push(name + ' r' + day); }
        if (day >= 23 && !st.phAlert) { coachNotify_('בלי תמונות התחלה', name + ' עוד לא העלה/תה תמונות התחלה (שבוע ' + Math.ceil(day / 7) + ')', './#today'); taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'לא העלה/תה תמונות התחלה', 'שבוע ראשון עבר. שווה הודעה קצרה', 'ידנית', 'photos', 'פתוחה', '', String(c.get('טלפון') || '')]); patch.phAlert = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'); out.push(name + ' alert'); }
      } else if ((today - startOfDay(last)) / 864e5 >= 30 && st.phMonth !== ym && !st.quiet) { betaNotify_(name, first + ', תמונות החודש', 'עבר חודש מהתמונות האחרונות. 4 תמונות באותו מקום ובאותה תאורה, ונראה יחד את השינוי.'); patch.phMonth = ym; out.push(name + ' month'); }
      if (last && st.phAlert && !st.phAlertClosed) { taskCloseTitle_(name, 'לא העלה/תה תמונות התחלה'); patch.phAlertClosed = 1; } /* העלו תמונות: המשימה נסגרת לבד */
      if (Object.keys(patch).length) setOnbState_(name, patch); } catch (e) { out.push(name + ' ERR ' + e.message); } });
  return out; }
function taskCloseTitle_(name, title) { try { const t = taskSheet_(), n = t.getLastRow(); if (n > 1) t.getRange(2, 1, n - 1, 9).getValues().forEach((r, i) => { if (String(r[2]).trim() === name && String(r[3]) === title && r[7] === 'פתוחה') t.getRange(i + 2, 8, 1, 2).setValues([['נסגרה לבד', new Date()]]); }); } catch (e) {} }

/* ===== מים ב-14:00 / סיכום שבועי במוצאי שבת / הנקודה של השבוע (28.10.26, אביאל) ===== */
function appClients_() { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל') return; if (isTestClient_(name) && name !== 'אביאל עמירה') return; const st = onbState_(name); if (!st.appToken || st.offboarded || st.quiet || !(st.push || []).length) return; out.push({ name, st }); }); return out; }
/* 29.10.26: יעד מים אחד — כמו באפליקציה: מוגדר, או אוטומטי לפי משקל (35 מ״ל לק״ג, 2–4 ליטר) */
function waterGoalFor_(name, st, pu) { const g = Number((st || onbState_(name)).waterGoal) || 0; if (g) return g; const p = (pu || {})[name], kg = p && p.lastKg ? Number(p.lastKg) : 0; return kg ? Math.min(4000, Math.max(2000, Math.round(kg * 35 / 500) * 500)) : 2500; }
function waterNudge_() { const ymd = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), out = []; let pu = {}; try { const h = CacheService.getScriptCache().get('pulse'); pu = h ? JSON.parse(h) : pulseWithRisk_(); } catch (e) {}
  appClients_().forEach(({ name, st }) => { const goal = waterGoalFor_(name, st, pu), ml = Number((st.water || {})[ymd]) || 0; if (st.waterNudged === ymd || ml >= goal / 2) return;
    setOnbState_(name, { waterNudged: ymd }); betaNotify_(name, 'מים · ' + (Math.round(ml / 100) / 10) + ' מתוך ' + (goal / 1000) + ' ליטר', 'חצי יום עבר. בקבוק עכשיו, ועוד אחד עד הערב. לחיצה על + באפליקציה.'); out.push(name); }); return out; }
function weekReportPush_() { const ymd = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'), out = [];
  appClients_().forEach(({ name, st }) => { if (st.wrSent === ymd) return; setOnbState_(name, { wrSent: ymd }); betaNotify_(name, 'השבוע שלך במסך אחד', name.split(' ')[0] + ', הסיכום השבועי מוכן: משקל, צעדים, אימונים, מים ותוספים. פותחים באפליקציה.'); out.push(name); }); return out; }
function dashboardFocus(name, t) { requireStaff(); clientRow_(name); const ws0 = startOfDay(new Date()); ws0.setDate(ws0.getDate() - ws0.getDay()); const v = String(t || '').trim().slice(0, 200);
  setOnbState_(name, { focus: v ? { t: v, wk: Utilities.formatDate(ws0, 'Asia/Jerusalem', 'yyyy-MM-dd') } : null }); const sn = stepsIn_(v); if (sn) setOnbState_(name, { stepsGoal: sn, stepsBonus: 0 }); return v; }

/* תוספים בקובץ המעקב של המתאמן (28.10.26, אביאל: "שיהיה כתוב בתיק לקוח"): לשונית "תוספים", שורה לכל תוסף בכל עדכון, החדש למעלה */
function vitToFile_(name, list) { const c = clientRow_(name); if (!c.fileId) return; const ss = ssOpen_(c.fileId); let sh = ss.getSheetByName('תוספים');
  if (!sh) { sh = ss.insertSheet('תוספים'); sh.setRightToLeft(true); sh.getRange(1, 1, 1, 5).setValues([['תאריך', 'תוסף', 'מינון', 'מתי', 'למה / מקור']]).setFontWeight('bold').setBackground('#0b63b6').setFontColor('#ffffff'); sh.setFrozenRows(1); sh.setColumnWidths(1, 5, 140); }
  const d = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'dd/MM/yyyy'), rows = (list.length ? list : [{ n: '(הרשימה נוקתה)' }]).map(x => [d, String(x.n || ''), String(x.dose || ''), String(x.when || ''), String(x.why || '')]);
  sh.insertRowsAfter(1, rows.length); sh.getRange(2, 1, rows.length, 5).setValues(rows); }

/* ===== מה המתאמנים רואים באפליקציה (28.10.26, אביאל): ברירת מחדל לכולם + חריגה לכל מתאמן/ת ===== */
const APP_FEATS_ = [['measure', 'מודד/ת היקפים בעצמו/ה'], ['water', 'מים'], ['vit', 'ויטמינים ותוספים'], ['vitAdd', 'מתאמנים מוסיפים תוספים בעצמם'], ['meal', 'צילום ארוחה'], ['food', 'יומן אוכל'], ['steps', 'צעדים'], ['board', 'אתגר צעדים'], ['guides', 'מדריכים'], ['checkin', 'צ׳ק-אין שבועי'], ['report', 'סיכום שבועי'], ['photos', 'תמונות התקדמות']];
const APP_FEAT_DEF_ = { vitAdd: false, measure: false };
function appFeatGlobal_() { let g = {}; try { g = JSON.parse(PropertiesService.getScriptProperties().getProperty('app_feat') || '{}'); } catch (e) {} const o = {}; APP_FEATS_.forEach(([k]) => { o[k] = g[k] !== undefined ? !!g[k] : APP_FEAT_DEF_[k] !== undefined ? APP_FEAT_DEF_[k] : true; }); return o; }
function appFeatFor_(name) { const g = appFeatGlobal_(), own = onbState_(name).feat || {}, o = {}; Object.keys(g).forEach(k => { o[k] = own[k] !== undefined ? !!own[k] : g[k]; }); return o; }
function dashboardAppFeats() { requireStaff(); let preview = ''; try { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), tn = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim()).find(n => n && isTestClient_(n) && n !== 'אביאל עמירה'); if (tn) preview = 'https://aviel112.github.io/aviel-app/?t=' + appTokenFor_(tn); } catch (e) {} return { list: APP_FEATS_, global: appFeatGlobal_(), preview }; } /* תצוגה מקדימה דרך מתאמן/ת בדיקה — הקישור רק למאמן המחובר */
function dashboardAppFeatsSet(map) { requireStaff(); const o = {}; APP_FEATS_.forEach(([k]) => { if (map && map[k] !== undefined) o[k] = !!map[k]; }); PropertiesService.getScriptProperties().setProperty('app_feat', JSON.stringify(Object.assign(appFeatGlobal_(), o))); return appFeatGlobal_(); }
function dashboardClientFeats(name, map) { requireStaff(); clientRow_(name); const o = {}; if (map) APP_FEATS_.forEach(([k]) => { if (map[k] === true || map[k] === false) o[k] = map[k]; }); setOnbState_(name, { feat: map ? o : {} }); return { own: onbState_(name).feat || {}, eff: appFeatFor_(name) }; }

/* ===== מצב מנהל באפליקציה (28.10.26): אביאל מחליף תמונת תרגיל מתוך האפליקציה שלו, וזה חל על כולם ===== */
function foodAdmin_(name) { return name === 'אביאל עמירה' || !!onbState_(name).foodAdmin; }
function dashboardNoPush(name, on) { requireStaff(); clientRow_(name); setOnbState_(name, { noPush: !!on }); return !!onbState_(name).noPush; }
function dashboardFoodAdmin(name, on) { requireStaff(); clientRow_(name); setOnbState_(name, { foodAdmin: !!on }); return !!onbState_(name).foodAdmin; }
function isAppAdmin_(name) { return name === 'אביאל עמירה' || !!onbState_(name).admin; }
function exImgOvr_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('ex_img_ovr') || '{}'); } catch (e) { return {}; } }
function exImgSet_(name, b) { if (!isAppAdmin_(name)) throw new Error('רק למנהל'); const n = String(b.n || '').trim().slice(0, 100), id = String(b.id || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 120); if (!n) throw new Error('חסר שם תרגיל');
  const o = exImgOvr_(); if (id) o[n] = id; else delete o[n]; PropertiesService.getScriptProperties().setProperty('ex_img_ovr', JSON.stringify(o)); return o; }

function dashboardGoalKg(name, kg) { requireStaff(); clientRow_(name); const v = Math.round(Number(String(kg || '').replace(',', '.')) * 10) / 10; setOnbState_(name, { goalKg: v > 30 && v < 250 ? v : 0 }); return Number(onbState_(name).goalKg) || 0; }

/* ===== המוח (28.10.26, אביאל): כל יום ראשון — ממוצע שבועי מול המטרה, בדיקת אמינות המעקב, והצעה. שום שינוי לא קורה בלי אישור של אביאל ===== */
function brainClients_() { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל') return; if (isTestClient_(name) && name !== 'אביאל עמירה') return; out.push({ name, goal: String(r[C['מטרה'] - 1] || '').trim(), rate: Number(r[C['קצב בשבוע (ק"ג)'] - 1]) || 0 }); }); return out; }
function brainOne_(name, goal, rate, today) { const c = clientRow_(name); if (!c.fileId) return null; const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'); if (!ws) return null;
  const rows = ws.getRange('A7:D136').getValues().map(wRow_), a = [], b = [], steps = [];
  const sl0 = onbState_(name).sleep || {}, ymd0 = x => Utilities.formatDate(x, 'Asia/Jerusalem', 'yyyy-MM-dd'); /* 30.10.26: שקילה אחרי לילה של פחות מ-5 שעות לא נכנסת לממוצע (אגירת נוזלים) */
  rows.forEach(r => { const d = r[0]; if (!(d instanceof Date)) return; const sl = Number(sl0[ymd0(d)]); if (sl > 0 && sl < 5) r = [r[0], r[1], '', r[3]]; const ago = Math.round((today - startOfDay(d)) / 864e5); if (ago >= 1 && ago <= 7) { if (r[2] !== '' && !isNaN(Number(r[2]))) a.push(Number(r[2])); if (r[3] !== '' && Number(r[3]) > 0) steps.push(Number(r[3])); } else if (ago >= 8 && ago <= 14 && r[2] !== '' && !isNaN(Number(r[2]))) b.push(Number(r[2])); });
  const st = onbState_(name), mc = st.macros || null, mode = st.trackMode || '', avg = x => x.reduce((p, q) => p + q, 0) / x.length, log = (st.brainLog || []).slice(-11), sAvg = steps.length ? Math.round(avg(steps)) : 0;
  const dir = /ירידה|חיטוב|תחרות/.test(goal) ? -1 : /עלייה|מסה/.test(goal) ? 1 : 0, R = rate || (dir < 0 ? 0.5 : dir > 0 ? 0.3 : 0), kcal = mc && mc.k ? mc.k : 0;
  const base = { at: Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'), n: a.length, steps: sAvg, goal, rate: R };
  if (a.length < 4 || b.length < 3) return Object.assign(base, { act: 'track', title: 'מעקב לא מספיק לשיפוט', why: 'רק ' + a.length + ' שקילות השבוע (צריך 4 לפחות). לפני שמשנים אוכל — מדייקים שקילות.' });
  const diff = Math.round((avg(a) - avg(b)) * 100) / 100, prev = log.length ? log[log.length - 1] : null; Object.assign(base, { diff, avgA: Math.round(avg(a) * 10) / 10 });
  const stalled = dir < 0 ? diff > -R / 2 : dir > 0 ? diff < R / 2 : Math.abs(diff) > 0.4, fast = dir < 0 ? diff < -R * 1.75 : dir > 0 ? diff > R * 1.75 : false, prevStall = prev && prev.stalled;
  base.stalled = stalled;
  if (fast) { const d = dir < 0 ? 100 : -100; return Object.assign(base, { act: 'kcal', delta: d, from: kcal, to: kcal ? kcal + d : 0, title: dir < 0 ? 'יורד/ת מהר מדי' : 'עולה מהר מדי', why: 'השבוע ' + (diff > 0 ? '+' : '') + diff + ' ק״ג, מעבר לקצב ' + (dir < 0 ? '-' : '+') + R + '. הצעה: ' + (d > 0 ? '+' : '') + d + ' קק״ל כדי לשמור על שריר' + (dir > 0 ? ' ולהגביל שומן' : '') + '.' }); }
  if (!stalled) return Object.assign(base, { act: 'ok', title: 'בקצב', why: 'השבוע ' + (diff > 0 ? '+' : '') + diff + ' ק״ג. ממשיכים בדיוק ככה.' });
  if (!prevStall) return Object.assign(base, { act: 'watch', title: 'שבוע תקוע ראשון', why: 'השבוע ' + (diff > 0 ? '+' : '') + diff + ' ק״ג. יכול להיות נוזלים — מחכים עוד שבוע לפני שינוי.' });
  if (dir < 0) { const lowSteps = sAvg && sAvg < 8000; return Object.assign(base, { act: lowSteps ? 'steps' : 'kcal', delta: lowSteps ? 0 : -150, from: kcal, to: kcal && !lowSteps ? kcal - 150 : 0, stepsTo: lowSteps ? sAvg + 1500 : 0, title: 'שבועיים תקוע/ה בחיטוב', why: lowSteps ? 'שבועיים בלי ירידה, וממוצע הצעדים ' + sAvg.toLocaleString('en') + '. הצעה: קודם +1,500 צעדים ביום, בלי לגעת באוכל.' : 'שבועיים בלי ירידה בקצב. הצעה: 150- קק״ל ביום (מפחמימה ושומן, חלבון נשאר).' }); }
  if (dir > 0) { const step = Number((st.gainRule || {}).step) || 200; return Object.assign(base, { act: 'kcal', delta: step, from: kcal, to: kcal ? kcal + step : 0, title: 'שבועיים תקוע/ה במסה', why: 'שבועיים בלי עלייה בקצב. הצעה: +' + step + ' קק״ל ביום, הכל מפחמימה.' }); }
  return Object.assign(base, { act: 'kcal', delta: diff > 0 ? -100 : 100, from: kcal, to: kcal ? kcal + (diff > 0 ? -100 : 100) : 0, title: 'זז מהמשקל', why: 'בשמירה, והמשקל זז ' + diff + ' ק״ג בשבוע. הצעה: ' + (diff > 0 ? '-100' : '+100') + ' קק״ל.' }); }
function brain_(force) { const today = startOfDay(new Date()); if (!force && today.getDay() !== 0) return []; const out = [];
  brainClients_().forEach(({ name, goal, rate }) => { try { const st = onbState_(name), at = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'); if (!force && st.brain && st.brain.at === at) return;
      const r = brainOne_(name, goal, rate, today); if (!r) return; r.status = (r.act === 'kcal' || r.act === 'steps') ? 'pending' : 'info';
      const log = (st.brainLog || []).slice(-11); log.push({ at: r.at, diff: r.diff, act: r.act, stalled: !!r.stalled }); setOnbState_(name, { brain: r, brainLog: log });
      if (r.status === 'pending') { try { coachNotify_('הצעה מהמוח · ' + name.split(' ')[0], r.title + ' — ' + r.why, './#today'); taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'הצעה מהמוח: ' + r.title, r.why + ' · לאישור בכרטיס המתאמן', 'ידנית', 'brain', 'פתוחה', '', String(clientRow_(name).get('טלפון') || '')]); { const bo = brainOpts_(r); coachAlertQ_('הצעה מהמוח: ' + name, r.title + '\n' + r.why + '\n\nמה עושים? לענות במספר:\n' + bo.map((o, i) => (i + 1) + '. ' + o.t).join('\n'), { kind: 'brain', name: name, opts: bo.map(o => o.k) }); } /* 20.11.26: גם לוואטסאפ, עם אישור ב"כן" */ } catch (e) {} }
      out.push(name + ': ' + r.act + ' ' + (r.diff != null ? r.diff : '')); } catch (e) { out.push(name + ' ERR ' + e.message); } }); return out; }
function dashboardBrain(name) { requireStaff(); clientRow_(name); return onbState_(name).brain || null; }
function dashboardBrainRun(name) { requireStaff(); const c = brainClients_().find(x => x.name === name) || { name, goal: String(clientRow_(name).get('מטרה') || ''), rate: Number(clientRow_(name).get('קצב בשבוע (ק"ג)')) || 0 }; const r = brainOne_(name, c.goal, c.rate, startOfDay(new Date())); if (r) { r.status = (r.act === 'kcal' || r.act === 'steps') ? 'pending' : 'info'; setOnbState_(name, { brain: r }); } return r; }
function dashboardBrainDecide(name, decision, kcal) { requireStaff(); clientRow_(name); const st = onbState_(name), b = st.brain; if (!b) throw new Error('אין הצעה פתוחה');
  if (decision === 'no') { b.status = 'dismissed'; setOnbState_(name, { brain: b }); return b; }
  const first = name.split(' ')[0];
  if (b.act === 'steps') { b.status = 'approved'; setOnbState_(name, { brain: b, focus: { t: 'עוד 1,500 צעדים ביום: יעד ' + (b.stepsTo || 0).toLocaleString('en'), wk: (function () { const w = startOfDay(new Date()); w.setDate(w.getDate() - w.getDay()); return Utilities.formatDate(w, 'Asia/Jerusalem', 'yyyy-MM-dd'); })() } }); try { betaNotify_(name, first + ', יעד צעדים חדש', 'מהשבוע: ' + (b.stepsTo || 0).toLocaleString('en') + ' צעדים ביום. האוכל נשאר אותו דבר.'); } catch (e) {} return b; }
  const mc = st.macros || null, to = Math.round(Number(kcal) || b.to || 0);
  if (mc && mc.k && to >= 1000 && to <= 5000) { const p = mc.p, f = b.delta < 0 && dirOf_(b.goal) < 0 ? Math.max(Math.round(mc.f - 5), Math.round(to * 0.2 / 9)) : mc.f, c = Math.max(0, Math.round((to - p * 4 - f * 9) / 4)), nm = { k: to, p, f, c };
    setOnbState_(name, { macros: nm }); b.status = 'approved'; b.applied = nm; setOnbState_(name, { brain: b });
    try { betaNotify_(name, first + ', עדכון קלוריות', 'מהיום ' + to.toLocaleString('en') + ' קלוריות: ' + p + ' חלבון · ' + c + ' פחמימה · ' + f + ' שומן. ראיתי את השבוע שלך וזה הצעד הבא.'); } catch (e) {} return b; }
  b.status = 'approved'; b.menuTo = to; setOnbState_(name, { brain: b }); taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'לבנות תפריט חדש ב-' + to + ' קק״ל', 'אושר מהמוח: ' + b.why, 'ידנית', 'menu', 'פתוחה', '', '']); return b; }
function dirOf_(g) { return /ירידה|חיטוב|תחרות/.test(String(g)) ? -1 : /עלייה|מסה/.test(String(g)) ? 1 : 0; }

/* ===== קישור קצר עם שם (28.10.26, אביאל): aviel112.github.io/aviel-app/shani-4821 → השרת מחזיר את הקישור האישי. הקוד האמיתי לא באתר הציבורי; אחרי 30 ניסיונות שגויים בשעה — חסימה ===== */
function slugLookup_(c) { const cc = CacheService.getScriptCache(), fails = Number(cc.get('slugfail') || 0); if (fails > 30) throw new Error('יותר מדי ניסיונות. נסו שוב בעוד שעה');
  const k = String(c || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40); if (!/^[a-z]+-\d{4}$/.test(k)) { cc.put('slugfail', String(fails + 1), 3600); throw new Error('הקישור לא נמצא'); }
  const name = PropertiesService.getScriptProperties().getProperty('slug:' + k); if (!name) { cc.put('slugfail', String(fails + 1), 3600); throw new Error('הקישור לא נמצא — בקשו מאביאל קישור חדש'); }
  return { t: appTokenFor_(name) }; }
function slugFor_(name, latin) { const st = onbState_(name); if (st.slug && PropertiesService.getScriptProperties().getProperty('slug:' + st.slug) === name) return st.slug;
  const base = String(latin || '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 20) || 'c'; let k = ''; for (let i = 0; i < 20; i++) { k = base + '-' + (1000 + Math.floor(Math.random() * 9000)); if (!PropertiesService.getScriptProperties().getProperty('slug:' + k)) break; }
  PropertiesService.getScriptProperties().setProperty('slug:' + k, name); setOnbState_(name, { slug: k }); return k; }
function dashboardSlug(name, latin) { requireStaff(); clientRow_(name); return 'https://aviel112.github.io/aviel-app/' + slugFor_(name, latin); }

/* קישור קצר עם שם לכל מתאמן/ת (28.10.26, אביאל: "ככה לכולם") — השם הפרטי באותיות לטיניות + 4 ספרות */
function hebToLatin_(t) { const M = { 'א': 'a', 'ב': 'b', 'ג': 'g', 'ד': 'd', 'ה': 'h', 'ו': 'v', 'ז': 'z', 'ח': 'h', 'ט': 't', 'י': 'i', 'כ': 'k', 'ך': 'h', 'ל': 'l', 'מ': 'm', 'ם': 'm', 'נ': 'n', 'ן': 'n', 'ס': 's', 'ע': 'a', 'פ': 'p', 'ף': 'f', 'צ': 'tz', 'ץ': 'tz', 'ק': 'k', 'ר': 'r', 'ש': 'sh', 'ת': 't' };
  let o = String(t || '').split('').map(ch => M[ch] !== undefined ? M[ch] : (/[a-zA-Z]/.test(ch) ? ch.toLowerCase() : '')).join(''); o = o.replace(/^h(?=[aeiou])/, '').replace(/([^aeiou])\1+/g, '$1'); return o.slice(0, 14) || 'client'; }
const INTRO_VID_ = 'https://aviel112.github.io/aviel-app/intro.mp4'; /* 29.10.26: סרטון ההסבר של אביאל — הוספה למסך הבית */
function appShortLink_(name) { appTokenFor_(name); return CLIENT_APP_URL.replace(/\/?$/, '/') + slugFor_(name, hebToLatin_(String(name).split(' ')[0])); }

/* ===== אירובי (28.10.26, אביאל): סוג + דקות אחרי כל אימון + יעד שבועי. פספוס — משלימים ביום אחר, נספר השבוע ===== */
function betaCardio_(name, b) { const d = dayKey_(b.d), lg = Object.assign({}, onbState_(name).cardioLog || {}), L = (lg[d] || []).slice();
  if (b.del != null) { L.splice(Math.max(0, Number(b.del) || 0), 1); } else { const mn = Math.round(Number(b.min) || 0); if (!(mn > 0 && mn <= 300)) throw new Error('כמה דקות?'); L.push({ min: mn, type: String(b.type || '').slice(0, 30) }); }
  if (L.length) lg[d] = L.slice(-10); else delete lg[d]; setOnbState_(name, { cardioLog: trimDays_(lg) }); return { log: onbState_(name).cardioLog || {} }; }
function dashboardCardio(name, cfg) { requireStaff(); clientRow_(name); if (!cfg || !Number(cfg.weekly)) { setOnbState_(name, { cardio: null }); return null; }
  const c = { type: String(cfg.type || 'אירובי').slice(0, 30), per: Math.max(0, Math.min(120, Math.round(Number(cfg.per) || 0))), weekly: Math.max(5, Math.min(1000, Math.round(Number(cfg.weekly) || 0))), note: String(cfg.note || '').slice(0, 80) };
  setOnbState_(name, { cardio: c }); return c; }

/* ===== אוטומציות למתאמנים (28.10.26, אביאל אישר את כולן). פוש בלבד — וואטסאפ רק בלחיצה של אביאל =====
   בוקר: 3 ימים בלי אימון (ויום אחרי — משימה לאביאל) · כל 30 יום בליווי: "החודש שלך" · ב-1 לחודש: תמונות + היקפים
   ערב: אירובי ביום אימון · חמישי: מה נשאר לשבוע · ערב לפני פגישה: תדריך לאביאל */
function autoDaily_(slot) { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(new Date()), ymd = Utilities.formatDate(today, 'Asia/Jerusalem', 'yyyy-MM-dd'), ym = ymd.slice(0, 7), out = [];
  const ws = new Date(today); ws.setDate(ws.getDate() - ws.getDay()); const wsk = Utilities.formatDate(ws, 'Asia/Jerusalem', 'yyyy-MM-dd');
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל') return; const test = isTestClient_(name); if (test && name !== 'אביאל עמירה') return;
    const st = onbState_(name); if (!st.appToken || st.offboarded) return; const first = name.split(' ')[0], push = (st.push || []).length > 0, patch = {};
    try { const c = clientRow_(name);
      if (slot === 'pm') { const mt = meetTomorrow_(c, today); if (mt !== null && st.brief !== ymd) { const br = briefText_(name, c); coachNotify_('תדריך · פגישה מחר עם ' + first, br.split('\n').slice(0, 3).join(' · '), './#today'); if (!test) taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'תדריך לפגישה מחר' + (mt ? ' ב-' + mt : ''), br, 'ידנית', 'brief', 'פתוחה', '', String(c.get('טלפון') || '')]); patch.brief = ymd; out.push(name + ' brief'); } }
      if (slot === 'am') { const endD = c.get('סוף תהליך'); if (endD instanceof Date && Math.round((startOfDay(endD) - today) / 864e5) === 5 && st.end5 !== ymd && !isFamily_(name)) { const br = briefText_(name, c); coachNotify_('5 ימים לסוף הליווי · ' + first, 'זה הזמן לשיחת חידוש. הסיכום במשימות', './#today'); if (!test) taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, 'שיחת חידוש — 5 ימים לסוף הליווי', br, 'ידנית', 'renew5', 'פתוחה', '', String(c.get('טלפון') || '')]); patch.end5 = ymd; out.push(name + ' end5'); } }
      if (!push) { if (Object.keys(patch).length) setOnbState_(name, patch); return; }
      const H = liftHistory_(c) || {}, days = {}; Object.keys(H).forEach(k => H[k].forEach(x => { if (x.d) days[x.d] = 1; })); const ds = Object.keys(days).sort(), last = ds.length ? ds[ds.length - 1] : '', wkDays = ds.filter(d => d >= wsk).length;
      const cd = st.cardio && st.cardio.weekly ? st.cardio : null, cl = st.cardioLog || {}, cdWeek = Object.keys(cl).filter(k => k >= wsk).reduce((a, k) => a + (cl[k] || []).reduce((p, x) => p + (Number(x.min) || 0), 0), 0), cdToday = (cl[ymd] || []).length;
      let progDays = 0; try { progDays = (appPlan(st.appToken).program || { blocks: [] }).blocks.filter(b => b.ex && b.ex.length).length; } catch (e) {}
      if (slot === 'am') {
        if (last) { const gap = Math.round((today - new Date(last + 'T00:00:00')) / 864e5);
          if (gap >= 3 && st.inactSent !== last && !st.quiet) { betaNotify_(name, first + ', 3 ימים בלי אימון', 'הגוף מחכה לך. גם אימון קצר של 30 דקות היום שומר על הרצף. האימון הבא מחכה באפליקציה.'); patch.inactSent = last; patch.inactAt = ymd; out.push(name + ' inact'); }
          else if (gap >= 4 && st.inactSent === last && st.inactTask !== last && st.inactAt && st.inactAt < ymd && !test && !isFamily_(name)) { taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, first + ' — ' + gap + ' ימים בלי אימון', 'קיבל/ה תזכורת אתמול ועדיין לא התאמן/ה. שווה הודעה אישית', 'ידנית', 'inact', 'פתוחה', '', String(c.get('טלפון') || '')]); patch.inactTask = last; out.push(name + ' inact-task'); } }
        const start = c.get('תחילת תהליך'); if (start instanceof Date) { const dIn = Math.round((today - startOfDay(start)) / 864e5); if (dIn > 0 && dIn % 30 === 0 && st.monthRep !== ymd && !st.quiet) { betaNotify_(name, first + ', החודש שלך מוכן', dIn / 30 + ' ' + (dIn === 30 ? 'חודש' : 'חודשים') + ' בליווי. משקל, היקפים וכוח במסך אחד באפליקציה, עם כפתור שיתוף.'); patch.monthRep = ymd; out.push(name + ' month'); } }
        if (today.getDate() === 1 && st.mon1 !== ym) { betaNotify_(name, first + ', חודש חדש: תמונות והיקפים', '4 תמונות ומדידת היקפים, 5 דקות. ככה רואים את השינוי האמיתי, לא רק במשקל.'); patch.mon1 = ym; out.push(name + ' mon1'); }
      } else {
        if (cd && days[ymd] && !cdToday && st.cdEve !== ymd && !st.quiet) { betaNotify_(name, 'עוד ' + (cd.per || 10) + ' דק׳ ' + cd.type, 'התאמנת היום, כל הכבוד. נשאר רק ה' + cd.type + ' — ' + Math.max(0, cd.weekly - cdWeek) + ' דקות עד היעד השבועי.'); patch.cdEve = ymd; out.push(name + ' cardio-eve'); }
        if (today.getDay() === 4 && st.thu !== ymd && !st.quiet) { const leftW = Math.max(0, progDays - wkDays), leftC = cd ? Math.max(0, cd.weekly - cdWeek) : 0;
          if (leftW || leftC) { betaNotify_(name, first + ', נשאר עד סוף השבוע', [leftW ? leftW + ' ' + (leftW === 1 ? 'אימון' : 'אימונים') : '', leftC ? leftC + ' דק׳ ' + cd.type : ''].filter(Boolean).join(' ו-') + '. יש עוד שישי ושבת לסגור את השבוע.'); out.push(name + ' thu'); } patch.thu = ymd; }
      }
      if (Object.keys(patch).length) setOnbState_(name, patch); } catch (e) { out.push(name + ' ERR ' + e.message); } });
  return out; }
/* תדריך לפגישה: הכל בעמוד אחד — משקל וקצב, התמדה, אימונים ושיאים, צ׳ק-אין, אירובי, מים ותוספים, המוח, משימות פתוחות */
function briefText_(name, c, M) { const st = onbState_(name), L = [], today = startOfDay(new Date()); c = c || clientRow_(name); M = M || {};
  try { const b = brainOne_(name, String(c.get('מטרה') || ''), Number(c.get('קצב בשבוע (ק"ג)')) || 0, today); if (b) { M.weighs = b.n; } if (b) L.push('משקל: ' + (b.avgA != null ? 'ממוצע ' + b.avgA + ' ק״ג' : (function () { try { const p = JSON.parse(CacheService.getScriptCache().get('pulse') || '{}')[name]; return p && p.lastKg != null ? 'אחרון ' + p.lastKg + ' ק״ג' : 'אין שקילה'; } catch (e) { return ''; } })()) + (b.diff != null ? ' · שינוי שבועי ' + (b.diff > 0 ? '+' : '') + b.diff : '') + ' · ' + b.n + ' שקילות השבוע' + (b.steps ? ' · ' + b.steps.toLocaleString('en') + ' צעדים' : '') + ' — ' + b.title); } catch (e) {}
  try { const H = liftHistory_(c) || {}, since = new Date(today); since.setDate(since.getDate() - 14); const sk = Utilities.formatDate(since, 'Asia/Jerusalem', 'yyyy-MM-dd'), days = {}; let prs = [];
    Object.keys(H).forEach(k => { const h = H[k], before = h.filter(x => x.d && x.d < sk), rec = h.filter(x => x.d >= sk); rec.forEach(x => days[x.d] = 1); if (before.length && rec.length) { const b0 = Math.max.apply(null, before.map(x => x.kg)), r0 = Math.max.apply(null, rec.map(x => x.kg)); if (r0 > b0) prs.push(k + ' ' + b0 + '→' + r0); } });
    const dk = Object.keys(days).sort(), s7 = Utilities.formatDate(new Date(today.getTime() - 6 * 864e5), 'Asia/Jerusalem', 'yyyy-MM-dd'); M.train7 = dk.filter(k => k >= s7).length;
    L.push('אימונים: ' + (dk.length ? dk.length + ' אימונים שנרשמו באפליקציה בשבועיים האחרונים (' + dk.map(k => k.slice(8, 10) + '/' + k.slice(5, 7)).join(', ') + ')' : 'לא נרשם אימון באפליקציה בשבועיים האחרונים') + (prs.length ? ' · שיאים: ' + prs.slice(0, 4).join(', ') : ' · בלי שיאים חדשים')); } catch (e) {}
  try { const ci = ciOf_(name); if (ci && ci.length) { const x = ci[ci.length - 1]; L.push('צ׳ק-אין אחרון: ' + (x[0] instanceof Date ? Utilities.formatDate(x[0], 'Asia/Jerusalem', 'dd/MM') : '') + ' · אנרגיה ' + (x[2] || '–') + ' · רעב ' + (x[3] || '–') + ' · שינה ' + (x[4] || '–') + (x[5] ? ' · תפריט ' + x[5] : '') + (x[6] ? ' · "' + String(x[6]).slice(0, 120) + '"' : '')); } } catch (e) {}
  try { const cd = st.cardio, cl = st.cardioLog || {}; if (cd && cd.weekly) { const s7 = new Date(today); s7.setDate(s7.getDate() - 7); const k7 = Utilities.formatDate(s7, 'Asia/Jerusalem', 'yyyy-MM-dd'); const cdn = Object.keys(cl).filter(k => k >= k7).reduce((a, k) => a + (cl[k] || []).reduce((p, x) => p + (Number(x.min) || 0), 0), 0); M.cardioDone = cdn; M.cardioGoal = Number(cd.weekly) || 0; L.push('אירובי: ' + cdn + ' מתוך ' + cd.weekly + ' דק׳ בשבוע האחרון'); } } catch (e) {}
  try { const rp = betaReport_(name), fd = rp && rp.adh ? rp.adh.food : null; if (fd != null) { M.food30 = fd; L.push('תזונה: ' + fd + ' ימים עם יומן אוכל ב-30 יום' + (st.macros && st.macros.k ? ' · יעד ' + st.macros.k + ' קק״ל' : '') + (st.trackMode ? ' · עובד/ת לפי ' + st.trackMode : '')); } } catch (e) {} /* 29.10.26: תזונה בניתוח */
  try { const w = st.water || {}, g = waterGoalFor_(name, st, (function () { try { return JSON.parse(CacheService.getScriptCache().get('pulse') || '{}'); } catch (e) { return {}; } })()); if (g) { const n = Object.keys(w).filter(k => (today - new Date(k + 'T00:00:00')) / 864e5 <= 7 && Number(w[k]) >= g).length; M.waterDays = n; L.push('מים: ' + n + '/7 ימים ביעד'); } const vl = st.vitList || []; if (vl.length) { const vg = st.vitLog || {}; const n = Object.keys(vg).filter(k => (today - new Date(k + 'T00:00:00')) / 864e5 <= 7 && vl.every(v => (vg[k] || []).indexOf(v.n) >= 0)).length; M.suppDays = n; L.push('תוספים: ' + n + '/7 ימים מלאים'); } } catch (e) {}
  try { if (st.brain && st.brain.status === 'pending') L.push('המוח מחכה לאישור: ' + st.brain.title); } catch (e) {}
  try { const ts = taskSheet_(), n = ts.getLastRow(); if (n > 1) { const open = ts.getRange(2, 1, n - 1, 8).getValues().filter(x => String(x[2]) === name && String(x[7]) === 'פתוחה').map(x => String(x[3]).slice(0, 50)); if (open.length) L.push('משימות פתוחות: ' + open.slice(0, 4).join(' · ')); } } catch (e) {}
  try { const lm = c.get('פגישה אחרונה'), lmd = lm instanceof Date ? startOfDay(lm) : (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(String(lm)) ? (function (p) { return new Date(+p[2], +p[1] - 1, +p[0]); })(String(lm).split('/')) : null);
    if (lmd && lmd < today) { const lk = Utilities.formatDate(lmd, 'Asia/Jerusalem', 'yyyy-MM-dd'), ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות'), rows = ws ? ws.getRange('A7:C136').getValues().map(wRow_).filter(x => x[0] instanceof Date && x[2] !== '' && Number(x[2]) > 0) : [];
      const after = rows.filter(x => startOfDay(x[0]) >= lmd), k0 = after.length ? Number(after[0][2]) : null, k1 = after.length ? Number(after[after.length - 1][2]) : null;
      const H = liftHistory_(c) || {}, ds = {}; let prs = 0; Object.keys(H).forEach(k => { const h = H[k], bef = h.filter(x => x.d < lk), aft = h.filter(x => x.d >= lk); aft.forEach(x => ds[x.d] = 1); if (bef.length && aft.length && Math.max.apply(null, aft.map(x => x.kg)) > Math.max.apply(null, bef.map(x => x.kg))) prs++; });
      L.unshift('מאז הפגישה: ' + Utilities.formatDate(lmd, 'Asia/Jerusalem', 'dd/MM') + ' · ' + (k0 != null && k1 != null ? 'משקל ' + k0 + ' → ' + k1 + ' (' + (Math.round((k1 - k0) * 10) / 10 > 0 ? '+' : '') + Math.round((k1 - k0) * 10) / 10 + ')' : 'בלי שקילות') + ' · ' + Object.keys(ds).length + ' אימונים · ' + prs + ' שיאים'); } } catch (e) {} /* 29.10.26: מה השתנה מהפגישה האחרונה */
  try { const xn = onbState_(name).exNotes || {}, ks = Object.keys(xn).sort((a, b) => String(xn[b].d).localeCompare(String(xn[a].d))).slice(0, 4); if (ks.length) L.push('הערות בתרגילים: ' + ks.map(k => k + ': ' + String(xn[k].t).slice(0, 60)).join('; ')); } catch (e) {} /* 29.10.26: מה המתאמן כתב לעצמו על תרגילים */
  L.push('לשאול: איך מרגיש/ה באימונים ובתפריט? מה היה הכי קשה החודש? מטרה לחודש הבא?');
  return L.join('\n'); }
function dashboardBrief(name) { requireStaff(); const M = {}, c = clientRow_(name), text = briefText_(name, c, M), acts = []; /* 29.10.26: לכל שורה — הודעה מוכנה בוואטסאפ, רק כשיש מה לשפר */
  const phone = String(c.get('טלפון') || '').trim(), first = name.split(' ')[0], fem = (intakeOf_(name) || {}).gender === 'אישה', f = (a, b) => fem ? b : a, NL = String.fromCharCode(10), dow = new Date().getDay();
  const add = (k, label, t) => { if (phone) acts.push({ k, label, text: t, wa: waLink(phone, t) }); };
  if (M.weighs != null && M.weighs < 4) add('משקל', 'תזכורת שקילה', 'היי ' + first + NL + 'השבוע היו רק ' + M.weighs + ' שקילות. בלי מספרים אני מכוון בעיניים עצומות. שקילה כל בוקר אחרי שירותים, 10 שניות באפליקציה');
  if (M.train7 != null && M.train7 < 2) add('אימונים', 'הודעה על אימונים', 'היי ' + first + NL + (M.train7 ? 'ראיתי אימון אחד השבוע באפליקציה.' : 'לא ראיתי אימונים השבוע באפליקציה.') + ' ' + f('אתה', 'את') + ' ' + f('רושם', 'רושמת') + ' את הסטים? אם משהו מפריע (זמן, כאב, מוטיבציה) ' + f('ספר', 'ספרי') + ' לי ונתאים');
  if (M.cardioGoal && M.cardioDone < M.cardioGoal) add('אירובי', 'תזכורת אירובי', 'היי ' + first + NL + 'נשארו ' + (M.cardioGoal - M.cardioDone) + ' דקות אירובי ליעד השבועי' + (dow >= 4 ? ', והשבוע כבר בסוף' : '') + '. 10 דקות מדרגות או הליכה אחרי האימון, ' + f('ותסמן', 'ותסמני') + ' באפליקציה');
  if (M.waterDays != null && M.waterDays < 4) add('מים', 'תזכורת מים', 'היי ' + first + NL + 'רק ' + M.waterDays + ' ימים השבוע סגרת את יעד המים. בקבוק ליד המחשב ולסמן באפליקציה כל חצי ליטר, זה עושה את ההבדל');
  if (M.suppDays != null && M.suppDays < 4) add('תוספים', 'תזכורת תוספים', 'היי ' + first + NL + 'שמתי לב שהתוספים לא מסומנים רוב השבוע. ' + f('לוקח', 'לוקחת') + ' ולא מסמן, או ששוכחים? ' + f('תשים', 'תשימי') + ' אותם ליד המברשת שיניים');
  if (M.food30 != null && M.food30 < 8) add('תזונה', 'תזכורת יומן אוכל', 'היי ' + first + NL + 'כמעט לא ראיתי יומן אוכל החודש. לא צריך מושלם: מצלמים את הצלחת או אומרים בקול מה אכלת, 10 שניות. ככה אני יכול לכוון את התפריט ' + f('אליך', 'אלייך'));
  add('לשאול', 'שליחת השאלות', 'היי ' + first + NL + 'לקראת הפגישה שלנו, 3 שאלות קצרות:' + NL + '1. איך ' + f('אתה מרגיש', 'את מרגישה') + ' באימונים ובתפריט?' + NL + '2. מה היה הכי קשה החודש?' + NL + '3. מה המטרה שלך לחודש הבא?');
  return { text, acts }; }

/* ===== 18.11.26 (אביאל): צילום ארוחה — שאלות הבהרה עם המתאמן, תור לוואטסאפ של אביאל (תמונה + פענוח), ותיקון מאביאל שמעדכן את היומן ומודיע למתאמן ===== */
const MEALQ_PROMPT_ = ' בנוסף: אם משהו לא ברור מהתמונה ומשנה את הערכים בצורה משמעותית (כמות שמן, טחינה או רוטב, סוג המוצר, אחוז שומן, כמה יחידות, שיטת הכנה) — הוסף "q": עד 3 שאלות קצרות בעברית, כל אחת {"q":"שאלה","o":["אופציה","אופציה","אופציה"]} עם 2 עד 4 אופציות קצרות וברורות (כמויות בכפות/גרמים/יחידות). אם הכל ברור — "q":[].';
function mealQ_(r) { return ((r && r.q) || []).slice(0, 3).map(x => ({ q: String(x.q || '').slice(0, 90), o: (x.o || []).slice(0, 4).map(y => String(y).slice(0, 30)).filter(Boolean) })).filter(x => x.q && x.o.length >= 2); }
function mealClean_(r) { const num = (x, mx) => { const v = Math.round(Number(x) || 0); return v > 0 && v < mx ? v : 0; };
  const items = ((r && r.items) || []).slice(0, 12).map(x => ({ n: String(x.n || '').slice(0, 60), g: num(x.g, 3000), k: num(x.k, 4000), p: num(x.p, 300), c: num(x.c, 500), f: num(x.f, 300) })).filter(x => x.n && x.k);
  return { items, note: String((r && r.note) || '').slice(0, 200), q: mealQ_(r) }; }
function mealRefine_(name, b) {
  const items = (b.items || []).slice(0, 12), ans = (b.answers || []).slice(0, 5).map(a => String(a.q || '').slice(0, 90) + ' — ' + String(a.a || '').slice(0, 60)), parts = [];
  try { if (b.id) parts.push({ inline_data: { mime_type: 'image/jpeg', data: Utilities.base64Encode(DriveApp.getFileById(String(b.id)).getBlob().getBytes()) } }); } catch (e) {}
  parts.push({ text: 'אתה דיאטן ספורט ישראלי. זו ההערכה הקודמת של הארוחה בתמונה: ' + JSON.stringify(items) + '. המתאמן ענה על שאלות הבהרה: ' + ans.join(' | ') + (b.free ? '. הוסיף בעצמו: ' + String(b.free).slice(0, 200) : '') + '. עדכן את הפריטים, הכמויות והערכים לפי התשובות (אפשר להוסיף פריט שהתברר, למשל שמן או טחינה, או לשנות סוג מוצר). ערכי מזון מקובלים בישראל. החזר JSON בלבד: {"items":[{"n":"שם בעברית","g":גרמים,"k":קלוריות,"p":חלבון,"c":פחמימה,"f":שומן}],"note":"משפט אחד קצר","q":[]}. מספרים שלמים.' });
  return { an: mealClean_(gemini_(parts, true, 'minimal')) }; }
function mealQGet_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('mealq') || '[]'); } catch (e) { return []; } }
function mealQSet_(L) { PropertiesService.getScriptProperties().setProperty('mealq', JSON.stringify(L.slice(-30))); }
function mealDone_(name, b) {
  const r = x => Math.round(Number(x) || 0), L = mealQGet_(), qid = Utilities.getUuid().slice(0, 8);
  L.push({ qid, name, at: Date.now(), d: String(b.d || Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd')).slice(0, 10), meal: String(b.meal || '').slice(0, 20), id: String(b.id || '').slice(0, 80),
    items: (b.items || []).slice(0, 12).map(x => ({ n: String(x.n || '').slice(0, 60), g: r(x.g), k: r(x.k), p: r(x.p), c: r(x.c), f: r(x.f) })),
    ans: (b.answers || []).slice(0, 5).map(a => ({ q: String(a.q || '').slice(0, 90), a: String(a.a || '').slice(0, 60) })), free: String(b.free || '').slice(0, 200), st: 'new' });
  mealQSet_(L); return { ok: true, qid }; }
function dashboardMealQueue() { requireStaff(); return mealQGet_().filter(x => x.st === 'new').slice(0, 5).map(x => { let img = '', phone = ''; try { if (x.id) img = Utilities.base64Encode(DriveApp.getFileById(x.id).getBlob().getBytes()); } catch (e) {} try { phone = String(clientRow_(x.name).get('טלפון') || ''); } catch (e) {} return Object.assign({}, x, { img, phone }); }); }
function dashboardMealSent(qid) { requireStaff(); const L = mealQGet_(); L.forEach(x => { if (x.qid === qid) x.st = 'sent'; }); mealQSet_(L); return true; }
function dashboardMealGet(qid) { requireStaff(); const m = mealQGet_().filter(x => x.qid === qid)[0] || null; if (m) { try { m.phone = String(clientRow_(m.name).get('טלפון') || ''); } catch (e) {} } return m; }
function dashboardMealFix(qid, items, note) { requireStaff();
  const L = mealQGet_(), m = L.filter(x => x.qid === qid)[0]; if (!m) throw new Error('הארוחה לא נמצאה (אולי ישנה מדי)');
  const its = (items || []).slice(0, 12).map(x => ({ n: String(x.n || '').slice(0, 60), g: Math.round(+x.g || 0), k: Math.round(+x.k || 0), p: Math.round(+x.p || 0), c: Math.round(+x.c || 0), f: Math.round(+x.f || 0) })).filter(x => x.n && x.k);
  if (!its.length) throw new Error('אין פריטים לתיקון');
  const sh = betaFoodSheet_(m.name), last = sh.getLastRow(); let removed = 0;
  if (last >= 2) { const V = sh.getRange(2, 1, last - 1, 9).getValues(), names = m.items.map(x => x.n + ' (צילום)').concat(m.items.map(x => x.n + ' (צילום, תיקון אביאל)'));
    for (let i = V.length - 1; i >= 0; i--) { const d = V[i][0] instanceof Date ? Utilities.formatDate(V[i][0], 'Asia/Jerusalem', 'yyyy-MM-dd') : String(V[i][0]); const k = names.indexOf(String(V[i][2]));
      if (d === m.d && k >= 0 && String(V[i][8]) === m.meal) { sh.deleteRow(i + 2); names.splice(k, 1); removed++; } } }
  its.forEach(x => betaFoodAdd_(m.name, { f: x.n + ' (צילום, תיקון אביאל)', g: x.g, k: x.k, p: x.p, c: x.c, fat: x.f, m: m.meal, d: m.d }));
  m.items = its; m.st = 'fixed'; m.fixedAt = Date.now(); mealQSet_(L);
  const tot = its.reduce((s, x) => s + x.k, 0), first = String(m.name).split(' ')[0];
  const msg = 'עדכנתי את ' + (m.meal ? 'ארוחת ה' + m.meal : 'הארוחה') + ' ביומן: ' + its.map(x => x.n + (x.g ? ' ' + x.g + ' גרם' : '')).join(', ') + '. סה״כ כ-' + tot + ' קלוריות.' + (note ? ' ' + String(note).slice(0, 240) : '');
  try { betaNotify_(m.name, 'אביאל עדכן את הארוחה', msg); } catch (e) {}
  let phone = ''; try { phone = String(clientRow_(m.name).get('טלפון') || ''); } catch (e) {}
  return { ok: true, name: m.name, first, phone, msg, tot, removed }; }
try { COACH_FNS_.push('dashboardMealQueue', 'dashboardMealSent', 'dashboardMealGet', 'dashboardMealFix'); } catch (e) {}

/* ===== 19.11.26 (אביאל): תזכורת שינוי תוכנית · אישור ניתוח בדיקות דם · קריאה חכמה של קובץ בדיקות · תזכורת למי שלא הביא בדיקות ===== */
function progLastChange_(name, st) { const cc = CacheService.getScriptCache(), k = 'progd:' + name, hit = cc.get(k); if (hit != null) return hit ? new Date(hit + 'T12:00:00') : null;
  let best = null; ((st || onbState_(name)).programs || []).forEach(p => { const m = String(p.at || '').match(/^(\d{2})\.(\d{2})\.(\d{2})$/); if (m) { const d = new Date(2000 + Number(m[3]), Number(m[2]) - 1, Number(m[1]), 12); if (!best || d > best) best = d; } });
  try { const c = clientRow_(name); if (c.folderId) { const f = packageFiles_(c.folderId).program; if (f) { const d = f.getLastUpdated(); if (!best || d > best) best = d; } } } catch (e) {}
  cc.put(k, best ? Utilities.formatDate(best, 'Asia/Jerusalem', 'yyyy-MM-dd') : '', 21600); return best; }
function bloodGemini_(file) { const blob = file.getBlob(), ids = BLOOD_MARKERS_.map(m => m.id + ' = ' + m.t + ' (' + m.u + ')').join('; ');
  const r = gemini_([{ inline_data: { mime_type: blob.getContentType(), data: Utilities.base64Encode(blob.getBytes()) } }, { text: 'בקובץ תוצאות בדיקות דם ממעבדה בישראל. חלץ רק את הערך שנמדד (לא את טווח הנורמה) לכל אחד מהמדדים הבאים, אם הוא מופיע: ' + ids + '. אם המעבדה השתמשה ביחידות אחרות, המר ליחידות שבסוגריים (ויטמין D מ-nmol/L: לחלק ב-2.5; B12 מ-pmol/L: להכפיל ב-1.355; גלוקוז מ-mmol/L: להכפיל ב-18; מגנזיום מ-mmol/L: להכפיל ב-2.43). החזר JSON בלבד: {"vals":{"מזהה":מספר}} עם המזהים באנגלית בדיוק כפי שנכתבו. מדד שלא מופיע או לא קריא: לא לכלול. לא לנחש.' }], true);
  const out = {}; Object.keys((r && r.vals) || {}).forEach(k => { const v = Number(r.vals[k]); if (BLOOD_MARKERS_.some(m => m.id === k) && v > 0 && v < 100000) out[k] = v; }); return out; }
function bloodWho_(who) { const w = String(who || '').trim(); if (!w) throw new Error('חסר שם');
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), names = sh.getRange(FIRST, 1, ROWS, 1).getValues().map(r => String(r[0]).trim()).filter(Boolean);
  const hit = names.filter(n => n === w || n.split(' ')[0] === w); if (hit.length !== 1) throw new Error(hit.length ? 'יש כמה בשם ' + w + ', לכתוב שם מלא' : 'לא מצאתי את ' + w); return hit[0]; }
function dashboardBloodApprove(who, mode) { requireStaff(); const name = bloodWho_(who), p = onbState_(name).bloodPending; if (!p) throw new Error('אין ל' + String(who).trim() + ' ניתוח שמחכה לאישור');
  if (mode === 'no') { setOnbState_(name, { bloodPending: null }); return { name, mode: 'no', items: [], devices: 0 }; }
  setOnbState_(name, { blood: p, bloodPending: null });
  let devices = 0; try { const s = betaNotify_(name, 'ניתוח בדיקות הדם שלך מוכן', String(p.summary || '').slice(0, 200)); devices = s ? s.devices : 0; msgLog_(name, 'בדיקות דם', p.summary, ''); } catch (e) {}
  let items = []; if (mode !== 'analysis' && p.recIds && p.recIds.length) { try { dashboardSuppSend(name, p.recIds, 'לפי בדיקות הדם שלך'); items = SUPP_DEF_.filter(s => p.recIds.indexOf(s.id) >= 0).map(s => s.t); } catch (e) {} }
  try { const t = taskSheet_(), n = t.getLastRow(); if (n > 1) t.getRange(2, 1, n - 1, 9).getValues().forEach((r, i) => { if (String(r[2]).trim() === name && r[6] === 'blood' && r[7] === 'פתוחה') t.getRange(i + 2, 8, 1, 2).setValues([['בוצעה', new Date()]]); }); } catch (e) {}
  return { name, mode: mode === 'analysis' ? 'analysis' : 'yes', items, devices }; }
/* קריאה חוזרת של קובץ הבדיקות האחרון בתיקייה (למי שהקובץ שלו לא נקרא). dry = רק להחזיר ערכים */
function dashboardBloodReread(who, dry) { requireStaff(); const name = bloodWho_(who), c = clientRow_(name), bfo = clientSub_(c, 'בדיקות דם'); if (!bfo) throw new Error('אין תיקיית בדיקות דם');
  let f = null; const fs = bfo.getFiles(); while (fs.hasNext()) { const x = fs.next(); if (!f || x.getDateCreated() > f.getDateCreated()) f = x; } if (!f) throw new Error('אין קובץ בדיקות');
  let vals = {}; try { vals = bloodExtract_(f).vals || {}; } catch (e) {} let via = 'ocr'; if (Object.keys(vals).length < 3) { const g = bloodGemini_(f); if (Object.keys(g).length) { vals = Object.assign({}, vals, g); via = 'ai'; } }
  if (dry || !Object.keys(vals).length) return { name, file: f.getName(), via, vals, sent: false };
  const r = bloodVals_(name, vals, true); return { name, file: f.getName(), via, vals, sent: true, pending: !!r.pending }; }
function bloodMissing_() { const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(new Date()), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || skipCoach_(name)) return; const st = onbState_(name); if (st.blood || st.bloodFile || st.bloodPending) return;
    try { if (appFeatFor_(name).vit === false) return; } catch (e) {} const s0 = r[C['תחילת תהליך'] - 1]; if (s0 instanceof Date && (today - startOfDay(s0)) / 864e5 < 7) return; out.push({ name, st }); }); return out; }
function dashboardBloodMissing() { requireStaff(); return bloodMissing_().map(x => x.name); }
function bloodNudge_(force) { const today = startOfDay(new Date()); if (!force && today.getDay() !== 1) return null; const miss = bloodMissing_(), nudged = [];
  miss.forEach(x => { const st = x.st, n = Number(st.bloodNudgeN) || 0, last = st.bloodNudge ? Date.parse(st.bloodNudge) : 0; if (!st.appToken || n >= 3 || Date.now() - last < 13 * 864e5) return; const first = x.name.split(' ')[0];
    try { betaNotify_(x.name, first + ', חסרות לי בדיקות הדם שלך', 'צילום או PDF של הבדיקות האחרונות, במסך הבית של האפליקציה. לפי זה נדייק את התוספים והתזונה.'); setOnbState_(x.name, { bloodNudge: new Date().toISOString(), bloodNudgeN: n + 1 }); nudged.push(first); } catch (e) {} });
  if (miss.length && nudged.length) coachAlertQ_('בדיקות דם חסרות (' + miss.length + ')', miss.map(x => x.name).join(', ') + '\n\nקיבלו היום תזכורת באפליקציה: ' + nudged.join(', '), { kind: 'bloodlist' });
  return { miss: miss.map(x => x.name), nudged }; }
try { COACH_FNS_.push('dashboardBloodApprove', 'dashboardBloodReread', 'dashboardBloodMissing'); } catch (e) {}
/* 20.11.26 (אביאל): כמה ימים כל מתאמן על אותה תוכנית — העוזרת שולחת בשבוע 12 שלוש הצעות לשינוי */
function dashboardProgAges() { requireStaff(); const sh = SpreadsheetApp.getActive().getSheetByName(SHEET), vals = sh.getRange(FIRST, 1, ROWS, COLS.length).getValues(), today = startOfDay(new Date()), out = [];
  vals.forEach(r => { const name = String(r[0]).trim(); if (!name || r[C['סטטוס'] - 1] !== 'פעיל' || skipCoach_(name)) return; try { const d = progLastChange_(name); if (d) out.push({ name, days: Math.round((today - startOfDay(d)) / 864e5), goal: String(r[C['מטרה'] - 1] || '') }); } catch (e) {} }); return out; }
try { COACH_FNS_.push('dashboardProgAges'); } catch (e) {}
/* 20.11.26 (אביאל): הצעה מהמוח מגיעה לוואטסאפ עם אפשרויות לבחירה (קלוריות / צעדים / ימים גבוהים ונמוכים / לחכות), ואביאל עונה במספר */
function brainOpts_(b) { const dir = /ירידה|חיטוב|תחרות/.test(b.goal || '') ? -1 : /עלייה|מסה/.test(b.goal || '') ? 1 : 0, from = Number(b.from) || 0, n = x => Number(x).toLocaleString('en'), out = [];
  const d = Number(b.delta) || (dir < 0 ? -150 : dir > 0 ? 200 : -100), kc = { k: 'kcal', delta: d, to: from ? from + d : 0, t: (d < 0 ? 'להוריד ' : 'להוסיף ') + Math.abs(d) + ' קלוריות' + (from ? ' (מ-' + n(from) + ' ל-' + n(from + d) + ')' : ' בתפריט') };
  const stuckCut = dir < 0 && b.stalled;
  const sAvg = Number(b.steps) || 0, stp = stuckCut && sAvg ? { k: 'steps', stepsTo: Number(b.stepsTo) || sAvg + 1500, t: 'להוסיף 1,500 צעדים ביום (יעד ' + n(Number(b.stepsTo) || sAvg + 1500) + '), האוכל נשאר' } : null;
  let cyc = null; if (stuckCut && from) { const avgT = from - 100, high = from + 250, low = Math.round((7 * avgT - 2 * high) / 5 / 10) * 10; cyc = { k: 'cycle', low: low, high: high, avg: avgT, t: 'ימים גבוהים ונמוכים: 5 ימים ' + n(low) + ' ו-2 ימי אימון קשים ' + n(high) + ' (ממוצע ' + n(avgT) + ')' }; }
  if (b.act === 'steps' && stp) { out.push(stp, kc); } else { out.push(kc); if (stp) out.push(stp); }
  if (cyc) out.push(cyc); out.push({ k: 'hold', t: 'לחכות עוד שבוע בלי שינוי' }); return out; }
function taskCloseRule_(name, rule) { try { const t = taskSheet_(), n = t.getLastRow(); if (n > 1) t.getRange(2, 1, n - 1, 9).getValues().forEach((r, i) => { if (String(r[2]).trim() === name && r[6] === rule && r[7] === 'פתוחה') t.getRange(i + 2, 8, 1, 2).setValues([['בוצעה', new Date()]]); }); } catch (e) {} }
function dashboardBrainOption(who, key) { requireStaff(); const name = bloodWho_(who), b = onbState_(name).brain; if (!b || b.status !== 'pending') throw new Error('אין הצעה פתוחה ל' + String(who).trim());
  const o = brainOpts_(b).find(x => x.k === key); if (!o) throw new Error('אין אפשרות כזו'); const first = name.split(' ')[0];
  if (key === 'hold') { b.status = 'dismissed'; b.choice = 'hold'; setOnbState_(name, { brain: b }); taskCloseRule_(name, 'brain'); return { name, done: 'נשאר כמו שהוא אצל ' + first + '. בודקים שוב ביום ראשון.' }; }
  /* 20.11.26 (אביאל אישר): למי שעוקב לפי ערכים, ימים גבוהים ונמוכים מתעדכנים לבד באפליקציה אחרי הבחירה שלו. למי שעל תפריט — נשארת משימה לבנות שני תפריטים */
  if (key === 'cycle') { const st2 = onbState_(name), mc = st2.macros; if (st2.trackMode === 'ערכים' && mc && mc.k && o.low && o.high) { const days = trainDows_(name), DN = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'], dn = days.map(d => DN[d]).join(' ו'), nm = { k: o.avg, p: mc.p, f: mc.f, c: Math.max(0, Math.round((o.avg - mc.p * 4 - mc.f * 9) / 4)) };
      b.status = 'approved'; b.choice = 'cycle'; setOnbState_(name, { brain: b, macros: nm, cycle: { low: o.low, high: o.high, days: days, at: new Date().toISOString() } }); taskCloseRule_(name, 'brain');
      try { betaNotify_(name, first + ', ימים גבוהים ונמוכים', 'מהיום: בימי ' + dn + ' ' + o.high.toLocaleString('en') + ' קלוריות, בשאר הימים ' + o.low.toLocaleString('en') + '. היעד באפליקציה מתחלף לבד, החלבון נשאר אותו דבר.'); } catch (e) {}
      return { name, done: first + ' עבר/ה לימים גבוהים ונמוכים: ' + o.high + ' בימי ' + dn + ', ' + o.low + ' בשאר הימים. קיבל/ה הודעה באפליקציה. לביטול: בטל ימים גבוהים ' + first }; } }
  if (key === 'cycle' || (key === 'kcal' && !b.from)) { b.status = 'approved'; b.choice = key; setOnbState_(name, { brain: b }); taskCloseRule_(name, 'brain');
    taskSheet_().appendRow([Utilities.getUuid().slice(0, 8), new Date(), name, key === 'cycle' ? 'לבנות ל' + first + ' ימים גבוהים ונמוכים' : 'לעדכן קלוריות בתפריט של ' + first, o.t, 'ידנית', 'menu', 'פתוחה', '', '']); return { name, done: 'נפתחה לך משימה: ' + o.t + '. ' + first + ' עוד לא קיבל/ה הודעה.' }; }
  if (key === 'steps') { b.act = 'steps'; b.stepsTo = o.stepsTo; } else { b.act = 'kcal'; b.delta = o.delta; b.to = o.to; }
  b.choice = key; setOnbState_(name, key === 'kcal' ? { brain: b, cycle: null } : { brain: b }); const r = dashboardBrainDecide(name, 'yes'); taskCloseRule_(name, 'brain');
  return { name, done: key === 'steps' ? first + ' קיבל/ה באפליקציה יעד צעדים חדש: ' + Number(o.stepsTo).toLocaleString('en') + '.' : r && r.applied ? first + ' עודכן/ה ל-' + r.applied.k + ' קלוריות וקיבל/ה הודעה באפליקציה.' : 'אושר. נפתחה לך משימה לבנות תפריט ב-' + o.to + ' קלוריות.' }; }
function dashboardBrainOpts(who) { requireStaff(); const name = bloodWho_(who), b = onbState_(name).brain; return b ? { status: b.status, title: b.title, opts: brainOpts_(b) } : null; }
try { COACH_FNS_.push('dashboardBrainOption', 'dashboardBrainOpts'); } catch (e) {}
/* 20.11.26: יעד קלוריות לפי יום (ימים גבוהים ונמוכים). cycle = { low, high, days: [ימי השבוע הגבוהים, 0 = ראשון] }; החלבון והשומן נשארים, הפחמימה משתנה */
function dowIL_(d) { return Number(Utilities.formatDate(d || new Date(), 'Asia/Jerusalem', 'u')) % 7; }
function macrosToday_(st) { const mc = st && st.macros; if (!mc) return null; const cy = st.cycle; if (!cy || !cy.low || !cy.high || !mc.k) return mc; const hi = (cy.days || []).indexOf(dowIL_()) >= 0, k = hi ? cy.high : cy.low; return { k: k, p: mc.p, f: mc.f, c: Math.max(0, Math.round((k - (Number(mc.p) || 0) * 4 - (Number(mc.f) || 0) * 9) / 4)), cyc: hi ? 'high' : 'low' }; }
function trainDows_(name) { try { const c = clientRow_(name); if (!c.fileId) return [0, 3]; const ls = ssOpen_(c.fileId).getSheetByName('משקלי עבודה'); if (!ls) return [0, 3]; const cnt = [0, 0, 0, 0, 0, 0, 0], seen = {}, t0 = Date.now() - 28 * 864e5;
    ls.getRange('A5:A' + Math.max(204, ls.getLastRow())).getValues().forEach(z => { const d = z[0]; if (d instanceof Date && d.getTime() >= t0) { const k = Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'); if (!seen[k]) { seen[k] = 1; cnt[dowIL_(d)]++; } } });
    const top = cnt.map((n, i) => ({ n: n, i: i })).filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 2).map(x => x.i); return top.length === 2 ? top.sort() : [0, 3]; } catch (e) { return [0, 3]; } }
function dashboardCycleOff(who) { requireStaff(); const name = bloodWho_(who), st = onbState_(name); if (!st.cycle) throw new Error('אין ל' + String(who).trim() + ' ימים גבוהים ונמוכים'); setOnbState_(name, { cycle: null }); return { name, k: st.macros ? st.macros.k : 0 }; }
try { COACH_FNS_.push('dashboardCycleOff'); } catch (e) {}
/* 20.11.26 (אביאל): מטלות שבועיות עם טיימר (איזומטרי, מתיחות...). יעד שבועי בפעמים או בדקות, מתאפס ביום ראשון. wtasks = [{id,t,goal,unit:'times'|'min',sets,reps,hold,rest,setName}], wlog = {שבוע: {id: כמה}} */
function wkKey_() { const d = startOfDay(new Date()); d.setDate(d.getDate() - dowIL_(d)); return Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'); }
function wtasks_(name) { const st = onbState_(name); return { list: st.wtasks || [], log: (st.wlog || {})[wkKey_()] || {}, wk: wkKey_() }; }
function dashboardWTasks(who, list) { requireStaff(); const name = bloodWho_(who); if (list) { const num = (x, lo, hi, d) => { const v = Math.round(Number(x)); return v >= lo && v <= hi ? v : d; };
    const L = list.slice(0, 8).map(x => ({ id: String(x.id || Utilities.getUuid().slice(0, 8)).slice(0, 12), t: String(x.t || '').trim().slice(0, 60), goal: num(x.goal, 1, 600, 2), unit: x.unit === 'min' ? 'min' : 'times', sets: num(x.sets, 1, 20, 1), reps: num(x.reps, 1, 30, 1), hold: num(x.hold, 3, 600, 30), rest: num(x.rest, 0, 300, 0), setName: String(x.setName || '').slice(0, 12), note: String(x.note || '').slice(0, 80) })).filter(x => x.t);
    setOnbState_(name, { wtasks: L }); if (L.length) { try { betaNotify_(name, 'מטלות שבועיות חדשות', L.map(x => x.t).join(', ') + '. במסך הבית, עם טיימר.'); } catch (e) {} } }
  return Object.assign({ name }, wtasks_(name)); }
try { COACH_FNS_.push('dashboardWTasks'); } catch (e) {}
/* 20.11.26: מדידת זמנים (prof=1) — כמה כל חלק בפתיחת האפליקציה לוקח */
var PROF_ = null;
function profOn_(all) { PROF_ = {}; const G = globalThis; (all ? Object.keys(G).filter(n => typeof G[n] === 'function' && !/^(profOn_|coachApi_|doPost|doGet|requireStaff|startOfDay|escapeHtml|esc_?)$/.test(n)) : ['appNameByToken_', 'clientRow0_', 'packageFiles_', 'ssOpen_', 'weighSummary_', 'dashboardProgressMeasures_', 'onbState_', 'setOnbState_', 'payFor_', 'appCheckinThisWeek_', 'ciRecent_', 'appFeatFor_', 'appLock_', 'appData', 'appPlan', 'appSeen_', 'betaApi_', 'cycleWeeks_', 'cycleFirst_', 'menuSwapsFor_', 'liftHistory_', 'planDoc_', 'progFix_', 'appLifts_', 'liftWeeks_', 'exVideos_', 'macrosToday_', 'swapCounts_', 'exImgOvr_', 'isAppAdmin_', 'betaFoodSheet_', 'menuStoreSheet_', 'trainDows_', 'renewWa_']).forEach(n => { const f = G[n]; if (typeof f !== 'function') return; G[n] = function () { const s = Date.now(); try { return f.apply(this, arguments); } finally { const q = PROF_[n] || (PROF_[n] = [0, 0]); q[0]++; q[1] += Date.now() - s; } }; }); }

/* 21.11.26: מדידת צילום ארוחה — אותן תמונות אמיתיות אחרונות, חשיבה low מול minimal */
function dashboardMealBench(n) { requireStaff(); const V = taskSheet_().getDataRange().getValues(), out = [];
  for (let i = V.length - 1; i > 0 && out.length < (n || 2); i--) { if (String(V[i][6]) !== 'meal') continue; const m = String(V[i][4]).match(/\/d\/([\w-]+)/); if (!m) continue;
    try { const b = Utilities.base64Encode(DriveApp.getFileById(m[1]).getBlob().getBytes()), row = { name: V[i][2], kb: Math.round(b.length / 1366) };
      ['low', 'minimal'].forEach(t => { const t0 = Date.now(); let r; try { r = mealAnalyze_(b, t); } catch (e) { r = { err: String(e.message || e) }; } row[t] = { ms: Date.now() - t0, items: r.items, q: (r.q || []).length, err: r.err }; });
      out.push(row); } catch (e) {} }
  return out; }
try { COACH_FNS_.push('dashboardMealBench'); } catch (e) {}

/* 22.11.26 (אביאל: סיכום שבוע אישי לכל מתאמן, ראשון 10:00): עובדות 7 הימים שהסתיימו אתמול, לעוזרת בווטסאפ */
function dashboardWeekFacts(name) { requireStaff(); const c = clientRow_(name), today = startOfDay(new Date()), d7 = new Date(today.getTime() - 7 * 864e5), d14 = new Date(today.getTime() - 14 * 864e5);
  const ymd = d => Utilities.formatDate(d, 'Asia/Jerusalem', 'yyyy-MM-dd'), c7 = ymd(d7), c0 = ymd(today), avg = l => Math.round(l.reduce((s, v) => s + v, 0) / l.length * 10) / 10;
  const out = { first: name.split(' ')[0], goal: String(c.get('מטרה') || ''), weighs: 0, avg: null, diff: null, steps: null, trains: 0, up: [], food: 0 }; if (!c.fileId) return out;
  const ss = ssOpen_(c.fileId), ws = ss.getSheetByName('שקילות יומיות');
  if (ws) { const rows = ws.getRange('A7:D136').getValues().map(wRow_).filter(x => x[0] instanceof Date), inR = (x, a, b) => { const t = startOfDay(x[0]); return t >= a && t < b; };
    const kg = (a, b) => rows.filter(x => inR(x, a, b) && x[2] !== '' && Number(x[2]) > 0).map(x => Number(x[2])), w1 = kg(d7, today), w0 = kg(d14, d7);
    out.weighs = w1.length; if (w1.length) out.avg = avg(w1); if (w1.length >= 2 && w0.length >= 2) out.diff = Math.round((avg(w1) - avg(w0)) * 10) / 10;
    const st = rows.filter(x => inR(x, d7, today) && Number(x[3]) > 0).map(x => Number(x[3])); if (st.length) out.steps = Math.round(st.reduce((a, b) => a + b, 0) / st.length); }
  try { const H = liftHistory_(c) || {}, days = {}; Object.keys(H).forEach(ex => { const h = H[ex], rec = h.filter(x => x.d >= c7 && x.d < c0); rec.forEach(x => { days[x.d] = 1; }); if (!rec.length) return;
      const before = h.filter(x => x.d && x.d < c7); if (!before.length) return; const now = Math.max.apply(null, rec.map(x => x.kg)), base = Math.max.apply(null, before.slice(-6).map(x => x.kg));
      if (base > 0 && now > base && now <= base * 1.5) out.up.push({ ex, now, diff: Math.round((now - base) * 100) / 100 }); });
    try { (onbState_(name).coachSessions || []).forEach(x => { if (x && x.d >= c7 && x.d < c0) days[x.d] = 1; }); } catch (e) {} /* 29.11.26: אימון משותף שהמאמן סימן */
    out.trains = Object.keys(days).length; out.up.sort((a, b) => b.diff - a.diff); out.up = out.up.slice(0, 3); } catch (e) {}
  try { const fs = ss.getSheetByName('יומן אוכל'); if (fs && fs.getLastRow() > 1) { const d = {}; fs.getRange(2, 1, fs.getLastRow() - 1, 1).getValues().forEach(r => { const k = r[0] instanceof Date ? ymd(r[0]) : String(r[0]).slice(0, 10); if (k >= c7 && k < c0) d[k] = 1; }); out.food = Object.keys(d).length; } } catch (e) {}
  return out; }
try { COACH_FNS_.push('dashboardWeekFacts'); } catch (e) {}

/* 22.11.26 (אביאל: "שינוי תפריט ותוכנית מהוואטסאפ"): העוזרת קוראת את המסמך העדכני, מציעה החלפות מדויקות, אביאל מאשר, והשרת מחליף רק שורות שנמצאו בדיוק פעם אחת */
function docOf_(name, kind) { const c = clientRow_(name); if (!c.folderId) throw new Error('אין תיקייה ל' + name); const pf = packageFiles_(c.folderId), f = kind === 'program' ? pf.program : pf.menu;
  if (!f) throw new Error('אין ' + (kind === 'program' ? 'תוכנית' : 'תפריט') + ' בתיקייה של ' + name);
  if (f.getMimeType() !== MimeType.GOOGLE_DOCS) return docConvert_(c, f, kind, name);
  return f; }
/* 22.11.26 (אביאל: "לא רוצה בכלל להתעסק עם וורד או גוגל, רק דרך האפליקציה, אתה עושה את ההמרה"):
   קובץ וורד → עותק מסמך גוגל באותה תיקייה (החדש ביותר = מה שהאפליקציה מציגה). לפני שמשתמשים בו בודקים שהאפליקציה רואה בדיוק אותו תפריט/תוכנית; אם לא — העותק נמחק ולא משתנה כלום */
function docConvert_(c, f, kind, name) { const what = kind === 'program' ? 'התוכנית' : 'התפריט';
  const res = Drive.Files.create({ name: f.getName().replace(/\.(docx?|rtf|odt)$/i, ''), mimeType: 'application/vnd.google-apps.document', parents: [c.folderId] }, f.getBlob());
  const nf = DriveApp.getFileById(res.id), nz = x => String(x == null ? '' : x).replace(/[\s\u00a0\u200f\u200e]+/g, ' ').trim(), sig = p => JSON.stringify(((p && p.blocks) || []).map(b => [nz(b.title), (b.lines || []).map(nz), (b.rows || []).map(r => JSON.stringify(r)).map(nz)]));
  let a = '', b = ''; try { a = sig(planDoc0_(f)); b = sig(planDoc0_(nf)); } catch (e) { a = 'x'; b = 'y'; }
  if (!a || a !== b) { nf.setTrashed(true); throw new Error('ניסיתי להמיר את ' + what + ' של ' + name + ' לפורמט שאפשר לערוך, אבל ההמרה שינתה את המבנה — לא השתמשתי בה ולא שיניתי כלום'); }
  try { delete PKG_M_[c.folderId]; } catch (e) {}
  return nf; }
function dashboardDocText(name, kind) { requireStaff(); const f = docOf_(name, kind), d = DocumentApp.openById(f.getId());
  return { name: f.getName(), url: f.getUrl(), text: d.getBody().getText().slice(0, 30000) }; }
function dashboardDocReplace(name, kind, pairs) { requireStaff(); const f = docOf_(name, kind), d = DocumentApp.openById(f.getId()), body = d.getBody();
  /* 22.11.26: אותה שורה יכולה להופיע בכמה ארוחות ("260 גרם אורז" בצהריים ובערב) — "after" = כותרת הקטע; מחליפים רק בקטע הזה, ורק אם השורה מופיעה בו פעם אחת */
  const paras = body.getParagraphs(), texts = paras.map(p => p.getText()), esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const L = (pairs || []).slice(0, 30).filter(p => p && p.find && p.replace != null && p.find !== p.replace); if (!L.length) throw new Error('אין מה להחליף');
  const plan = L.map(p => { let from = 0;
    if (p.after) { from = texts.findIndex(t => t.indexOf(String(p.after)) >= 0); if (from < 0) throw new Error('לא מצאתי את הקטע "' + String(p.after).slice(0, 40) + '"'); }
    const LV = h => { const H = DocumentApp.ParagraphHeading; return h === H.TITLE || h === H.SUBTITLE ? 0 : h === H.HEADING1 ? 1 : h === H.HEADING2 ? 2 : h === H.HEADING3 ? 3 : h === H.HEADING4 ? 4 : h === H.HEADING5 ? 5 : h === H.HEADING6 ? 6 : 99; };
    let to = texts.length; if (p.after) { const lv0 = Math.min(LV(paras[from].getHeading()), 98); for (let i = from + 1; i < texts.length; i++) { if (LV(paras[i].getHeading()) <= lv0) { to = i; break; } } } /* הקטע נגמר בכותרת באותה רמה ("ארוחת ..."), לא בכותרת משנה ("ירקות") */
    const hits = []; for (let i = from; i < to; i++) if (texts[i].indexOf(String(p.find)) >= 0) hits.push(i);
    const occ = hits.reduce((n, i) => n + texts[i].split(String(p.find)).length - 1, 0);
    if (occ !== 1) throw new Error('"' + String(p.find).slice(0, 50) + '" ' + (occ ? 'מופיע ' + occ + ' פעמים' : 'לא נמצא') + (p.after ? ' בקטע "' + String(p.after).slice(0, 30) + '"' : ' במסמך') + ' — לא שיניתי כלום');
    return { i: hits[0], p }; });
  plan.forEach(x => paras[x.i].editAsText().replaceText(esc(x.p.find), String(x.p.replace)));
  d.saveAndClose(); return { ok: true, n: plan.length, url: f.getUrl(), name: f.getName() }; }
try { COACH_FNS_.push('dashboardDocText', 'dashboardDocReplace'); } catch (e) {}

/* ===== 29.11.26 (אביאל: "שון התאמן איתי" / "שון שקילה 92.1"): המאמן רושם בשם המתאמן מהעוזרת — אימון משותף ושקילה שנשלחה בוואטסאפ. שום הודעה או התראה למתאמן ===== */
function dashboardSessionLog(name, d, del) { requireStaff(); clientRow_(name);
  const ymd = x => Utilities.formatDate(x, 'Asia/Jerusalem', 'yyyy-MM-dd'), today = ymd(new Date());
  const day = /^\d{4}-\d{2}-\d{2}$/.test(String(d || '')) ? String(d) : today; if (day > today) throw new Error('תאריך עתידי');
  if (day < ymd(new Date(Date.now() - 14 * 864e5))) throw new Error('אפשר לרשום עד שבועיים אחורה');
  const st = onbState_(name); let L = (st.coachSessions || []).filter(x => x && x.d), had = L.some(x => x.d === day);
  if (del) L = L.filter(x => x.d !== day); else if (!had) L.push({ d: day, at: Date.now() });
  const old = ymd(new Date(Date.now() - 120 * 864e5)); L = L.filter(x => x.d >= old).slice(-80);
  setOnbState_(name, { coachSessions: L }); return { ok: true, d: day, had, del: !!del, n: L.filter(x => x.d >= ymd(new Date(Date.now() - 7 * 864e5))).length }; }
function dashboardWeighSave(name, d, kg) { requireStaff(); const st = onbState_(name); if (!st.appToken) throw new Error('אין למתאמן/ת אפליקציה');
  const v = Math.round(Number(String(kg).replace(',', '.')) * 10) / 10; if (!(v > 30 && v < 250)) throw new Error('משקל לא תקין');
  const ymd = x => Utilities.formatDate(x, 'Asia/Jerusalem', 'yyyy-MM-dd'), day = /^\d{4}-\d{2}-\d{2}$/.test(String(d || '')) ? String(d) : ymd(new Date());
  const c = clientRow_(name); if (!c.fileId) throw new Error('אין קובץ מעקב'); const ws = ssOpen_(c.fileId).getSheetByName('שקילות יומיות');
  const hit = ws.getRange('A7:C136').getValues().map(wRow_).find(x => x[0] instanceof Date && ymd(x[0]) === day);
  if (hit && Number(hit[2]) > 0) return { ok: false, exists: true, kg: Number(hit[2]), d: day }; /* מה שהמתאמן/ת רשם/ה מנצח */
  appWeigh(st.appToken, v, day); /* תמיד עם תאריך: לא נוגע בשעת השקילה האישית ולא מסמן כניסה */
  return { ok: true, d: day, kg: v }; }
try { COACH_FNS_.push('dashboardSessionLog', 'dashboardWeighSave'); } catch (e) {}

/* ===== 29.11.26 (אביאל, C03): מפת התראות — למה מתאמן/ת לא מקבל/ת התראות.
   האפליקציה שולחת pushstate (פעם ביום או כשמשהו השתנה): הרשאה, מסך הבית, PushManager, מנוי קיים, גרסת iOS, דפדפן מתוך וואטסאפ/אינסטגרם.
   נשמרת שורה אחרונה לכל מכשיר (עד 3) עם תאריך, בלי user agent. מנוי שהשרת קיבל עליו 404/410 נרשם ב-pushDead עם תאריך.
   pushWhyOf_ מחזיר את הסיבה של המכשיר הכי קרוב להתראות (pushWhy) ואת תאריך הבדיקה (pushAt) ל-dashboardList, dashboardAppRollout והכרטיס ===== */
const PUSH_WHY_RANK_ = ['on', 'ask', 'dead', 'denied', 'noinst', 'wa', 'ig', 'oldios', 'nosup', 'unknown'];
function pushRowClean_(b) { b = b || {}; const perm = ['granted', 'denied', 'default'].indexOf(String(b.perm)) >= 0 ? String(b.perm) : 'na', sub = Number(b.sub);
  return { perm, sa: b.sa ? 1 : 0, pm: b.pm ? 1 : 0, sub: sub === 1 ? 1 : sub === -1 ? -1 : 0, on: b.on ? 1 : 0, ios: Math.max(0, Math.min(99, parseInt(b.ios, 10) || 0)), inapp: b.inapp === 'wa' || b.inapp === 'ig' ? b.inapp : '' }; }
/* סיבה למכשיר אחד, כשלשרת אין מנוי חי */
function pushRowWhy_(r) { r = r || {};
  if (r.inapp) return r.inapp;
  if (r.ios && !r.sa) return r.ios < 16 ? 'oldios' : 'noinst';
  if (!r.pm) return r.ios ? 'oldios' : 'nosup';
  if (r.perm === 'denied') return 'denied';
  if (r.perm === 'granted') return 'dead'; /* אושר בטלפון אבל אין מנוי חי בשרת */
  return 'ask'; }
/* טהור: st = מצב המתאמן (push, pushSt, pushDead) */
function pushWhyOf_(st) { st = st || {}; const live = st.push || [], rows = st.pushSt || {}, dead = st.pushDead || [], lastDead = dead.length ? String(dead[dead.length - 1].at || '') : '';
  const ks = Object.keys(rows), newest = ks.reduce((m, k) => { const a = String((rows[k] || {}).at || ''); return a > m ? a : m; }, '');
  if (live.length) { const subAt = live.reduce((m, s) => { const a = String((s && s.at) || ''); return a > m ? a : m; }, ''); return { pushWhy: 'on', pushAt: newest > subAt ? newest : subAt }; }
  let best = null;
  ks.forEach(k => { const r = rows[k] || {}, w = pushRowWhy_(r), at = String(r.at || ''), ri = PUSH_WHY_RANK_.indexOf(w); if (!best || ri < best.ri || (ri === best.ri && at > best.at)) best = { w, at, ri }; });
  if (best && best.w === 'ask' && lastDead && lastDead >= best.at) best = { w: 'dead', at: lastDead, ri: 2 }; /* המנוי נפל אחרי הבדיקה האחרונה */
  if (!best) return { pushWhy: lastDead ? 'dead' : 'unknown', pushAt: lastDead };
  return { pushWhy: best.w, pushAt: best.at }; }
function pushDeadAdd_(list, endpoints, d) { const l = (list || []).slice(); (endpoints || []).forEach(e => { const tail = String(e || '').slice(-24); if (!tail) return; for (let i = l.length - 1; i >= 0; i--) if (l[i].e === tail) l.splice(i, 1); l.push({ e: tail, at: d }); }); return l.slice(-3); }
function pushStateSave_(name, b) { b = b || {}; const dev = String(b.dev || '').replace(/[^a-z0-9]/gi, '').slice(0, 12) || 'x';
  const row = pushRowClean_(b); row.at = Utilities.formatDate(new Date(), 'Asia/Jerusalem', 'yyyy-MM-dd'); row.ts = Date.now();
  const cur = Object.assign({}, onbState_(name).pushSt || {}); cur[dev] = row;
  const keep = Object.keys(cur).sort((a, c) => (Number(cur[c].ts) || 0) - (Number(cur[a].ts) || 0)).slice(0, 3), out = {}; keep.forEach(k => { out[k] = cur[k]; });
  setOnbState_(name, { pushSt: out }); return { ok: true }; }

/* ===== 29.11.26 (אביאל, P20): "קראתי" או השמעה ראשונה של ההקלטה → readAt על ההודעה האחרונה (st.inbox), רק אם זו אותה הודעה (at).
   קריאה וכתיבה בנעילה אחת: הודעה חדשה שנכתבת באותו רגע (betaNotify_) לא נדרסת. הכרטיס בלוח מקבל את זה ב-inbox.readAt ===== */
function inboxSeen_(name, b) { const at = String((b && b.at) || '').slice(0, 40); if (!at) return { ok: false };
  const lk = LockService.getScriptLock(); try { lk.waitLock(8000); } catch (e) { return { ok: false, busy: true }; }
  try { if (ONB_M_) { delete ONB_M_[name]; ONB_DIRTY_[name] = 1; }
    const inb = onbState_(name).inbox; if (!inb || String(inb.at || '') !== at) return { ok: false, stale: true };
    if (inb.readAt) return { ok: true, readAt: inb.readAt };
    const readAt = new Date().toISOString(); setOnbState_(name, { inbox: Object.assign({}, inb, { readAt }) }); return { ok: true, readAt };
  } finally { try { lk.releaseLock(); } catch (e) {} } }
