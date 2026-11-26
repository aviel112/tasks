#!/usr/bin/env node
// 26.11.26 (אביאל: "העוזרת שולחת לי הודעות שכבר דיברתי עם האנשים"): אביאל דיבר עם מתאמן (שיחה/פגישה/טלפון) → מוחקים את הטיוטות היזומות שמחכות לו.
// שימוש: node whatsapp-assistant/tools/drop-drafts.js "<שם או שם פרטי>"   (תשובות למשהו שהמתאמן כתב — לא נמחקות)
const d = require('../drafts')
const q = String(process.argv[2] || '').trim(); if (!q) { console.error('חסר שם'); process.exit(2) }
const ids = d.pendingIds ? d.pendingIds() : []
let n = 0
for (const id of ids) { const it = d.get(id); if (!it || it.clientText) continue
  const nm = String(it.name || ''); if (nm === q || nm.split(' ')[0] === q || String(it.alias || '') === q) { d.remove(id); n++ } }
console.log(n ? `נמחקו ${n} טיוטות של ${q}` : `אין טיוטות יזומות שמחכות ל${q}`)
