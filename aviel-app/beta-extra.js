var SHOWALL=false, SUBAT=0; /* אימונים שבוצעו השבוע מוסתרים, אלא אם ביקשו לפתוח */

/* progressive overload כמו בנוטריקל: המאמן קובע בכמה ק״ג עולים בכל תרגיל (P.inc), אחרת ברירת מחדל לפי סוג התרגיל */
function incFor(e,top){ var I=(typeof P!=='undefined'&&P&&P.inc)||{}, k=String(e.ex||'').replace(/\s*\(.*\)\s*$/,'').trim(), x=+I[k]||+I[e.ex]; if(x>0) return x; return top<=10?1:(/סקוואט|דדליפט|לג.?פרס|היפ.?טראסט|היפ.?תראסט|Squat|Deadlift|Leg Press|Hip Thrust/i.test(e.ex)?5:2.5); }
/* דילואד: כל שבוע אימונים שביעי (6 שבועות עבודה + שבוע הורדה). סופרים רק שבועות שהיו בהם אימונים, כך שחופשה לא "שורפת" שבועות */
function wkKey(d){ var t=new Date(d+'T12:00:00'); t.setDate(t.getDate()-t.getDay()); return t.toISOString().slice(0,10); }
var DL=null;
function deloadState(){ if(DL) return DL; var ws=(P&&P.wk)||[];
  if(!ws.length&&P&&P.lifts){ var m={}; Object.keys(P.lifts).forEach(function(k){ ((P.lifts[k]&&P.lifts[k].hist)||[]).forEach(function(x){ if(x.d) m[wkKey(x.d)]=1; }); }); ws=Object.keys(m); }
  var cur=wkKey(TODAY), past=ws.filter(function(w){ return w<cur; }).sort(), dw={};
  var PG=P&&P.program, adv=/מתקדם/.test(String((PG&&PG.title)||''))||((PG&&PG.blocks)||[]).filter(function(b){ return b.ex&&b.ex.length; }).length>=5, C=8; /* מתקדם = כתוב בתוכנית, או 5+ אימונים בשבוע */ /* 3.11.26 (אביאל): דילואד רק למתקדמים, כל 8 שבועות (7 עבודה + שבוע קל) */
  past.forEach(function(w,i){ if(adv&&(i+1)%C===0) dw[w]=1; });
  DL={on:adv&&past.length>=C-1&&(past.length+1)%C===0, dw:dw, n:past.length%C+1, adv:adv}; return DL; }
/* חזרות שונות לכל סט (1.11.26, אביאל): "12/10/8" = 12 בסט הראשון, 10 בשני, 8 בשלישי */
function repsArr(r){ var t=String(r||''); if(t.indexOf('/')<0) return null; var a=t.split('/').map(function(x){ return parseInt(x,10); }).filter(function(x){ return x>0; }); return a.length>1?a:null; }
function warmOf(e){ return /סטי?\s*חימום/.test(String(e.note||'')+' '+String(e.s||'')); } /* "כולל סטי חימום" מהבונה. לא "חימום מפרקי" בהערה */
/* 9.11.26 (אביאל: 50×17 בפשיטת ברך ולא עלה): סט ראשון קל יותר (חימום/גישוש) לא חוסם עלייה — מספיק כל הסטים פחות אחד במשקל העליון, ולפחות 2 */
function NTOP(ns){ return Math.min(ns,Math.max(2,ns-1)); }
sugg=function(e,L){
  if(!L||!L.hist||!L.hist.length) return null;
  var S=deloadState(), prev=L.hist.filter(function(x){ return x.d && x.d<TODAY && !S.dw[wkKey(x.d)]; }); if(!prev.length) return null;
  if(S.on){ var lt=prev[prev.length-1].d, tp=Math.max.apply(null,prev.filter(function(x){ return x.d===lt; }).map(function(x){ return x.kg; })), Rd=/כשל/.test(e.r)?null:rng(e.r), dk=tp<=10?Math.round(tp*0.85):r25(tp*0.85);
    return {kg:dk,reps:Rd?Rd[0]:prev[prev.length-1].reps,why:'שבוע הורדה: 85% מהמשקל, סט אחד פחות, עוצרים 3 חזרות לפני כשל',deload:true}; }
  var lastD=prev[prev.length-1].d, ses=prev.filter(function(x){ return x.d===lastD; });
  var top=Math.max.apply(null,ses.map(function(x){ return x.kg; })), atTop=ses.filter(function(x){ return x.kg===top; }), minR=Math.min.apply(null,atTop.map(function(x){ return x.reps; }));
  var R=/כשל/.test(e.r)?null:rng(e.r), inc=incFor(e,top), ns=parseInt(e.s,10)||0;
  var PA=repsArr(e.r); if(PA){ var miss=PA.map(function(t,k){ var x=ses.filter(function(z){ return z.kg===top; })[k]; return x?t-x.reps:t; }), left=miss.filter(function(m){ return m>0; }).length;
    if(!left) return {up:true,from:top,kg:Math.round((top+inc)*100)/100,reps:PA[0],why:'בפעם הקודמת השלמת '+PA.join('/')+' בכל הסטים. זה הסימן שהגוף מוכן, אז עולים '+inc+' ק״ג ומתחילים שוב מהחזרות של התוכנית'};
    return {kg:top,reps:PA[0],why:left===1?'כמעט: חסר סט אחד כדי להשלים '+PA.join('/')+'. נשארים על '+top+' ק״ג וסוגרים אותו היום':'נשארים על '+top+' ק״ג עד שכל הסטים מגיעים ל-'+PA.join('/')+'. ככה העלייה הבאה תהיה יציבה'}; }
  var rr=atTop.map(function(x){ return x.rir; }).filter(function(x){ return x!=null&&x!==''; }).map(Number), rirAll=rr.length&&rr.length===atTop.length, rirMin=rirAll?Math.min.apply(null,rr):null;
  if(R&&minR>=R[1]&&(!ns||atTop.length>=NTOP(ns))){ var big=rirMin!=null&&rirMin>=3, up=big?inc*2:inc; return {up:true,from:top,kg:Math.round((top+up)*100)/100,reps:R[0],why:big?'הגעת ל-'+R[1]+' חזרות והיה לך כוח לעוד 3 חזרות לפחות, אז קפיצה כפולה: +'+up+' ק״ג':'בפעם הקודמת הגעת ל-'+R[1]+' חזרות בכל הסטים, אז עולים '+inc+' ק״ג וחוזרים ל-'+R[0]}; }
  /* 9.11.26 (אביאל: "לא רוצה להגיע לגבול גבוה מדי של חזרות"): בטווח רחב (3+) — באמצע הטווח עם 2+ בטנק בכל הסטים עולים במשקל, לא מחכים לקצה העליון */
  var MID=R?Math.floor((R[0]+R[1])/2):0;
  if(R&&R[1]-R[0]>=3&&rirMin!=null&&rirMin>=2&&minR>=MID&&(!ns||atTop.length>=NTOP(ns))) return {up:true,from:top,kg:Math.round((top+inc)*100)/100,reps:R[0],why:'עשית '+minR+' חזרות ועוד נשארו לך '+rirMin+' בטנק. לא מחכים ל-'+R[1]+': עולים '+inc+' ק״ג וחוזרים ל-'+R[0]};
  // RIR 0 בכל הסטים ועדיין מתחת לטווח — המשקל כבד מדי
  if(R&&rirMin===0&&minR<R[0]&&top>inc){ var st2=Math.max(inc,top>10?2.5:inc), dn2=Math.round((top-st2)*100)/100; /* 3.11.26 אביאל: "שידחפו, לא ילכו אחורה" — מקסימום מדרגה אחת למטה */ /* 30.10.26: לפי הערכת 1RM ובקפיצות של 2.5 לפחות (לא 29 במכונה) */ return {kg:dn2,reps:R[0],why:'בפעם הקודמת הגעת לכשל לפני '+R[0]+' חזרות. יורדים ל-'+dn2+' ק״ג ונכנסים לטווח',stall:true}; }
  // תקיעות: 3 אימונים אחרונים באותו משקל עליון בלי שיפור בחזרות — יורדים 10% ובונים מחדש
  var ds=[]; prev.forEach(function(x){ if(ds.indexOf(x.d)<0) ds.push(x.d); }); ds=ds.slice(-4);
  if(ds.length===4&&top>0){ var st=ds.map(function(d){ var ss=prev.filter(function(x){ return x.d===d; }), t=Math.max.apply(null,ss.map(function(x){ return x.kg; })); return {t:t, r:Math.max.apply(null,ss.filter(function(x){ return x.kg===t; }).map(function(x){ return x.reps; }))}; });
    if(st.every(function(z){ return z.t===top; })&&st[3].r<=st[0].r){ var stp=Math.max(inc||2.5,top>10?2.5:1), dl=Math.round((top-stp)*100)/100; return {kg:dl,reps:R?R[1]:minR,why:'ארבעה אימונים באותו משקל בלי שיפור. מדרגה אחת למטה ל-'+dl+' ק״ג, כל החזרות עד הסוף, ושבוע הבא חוזרים ל-'+top+' ושוברים אותו',stall:true}; } }
  /* 3.11.26 (אביאל: "שהאפליקציה תדחוף קדימה לפי RIR"): כוח משוער לפי אפליי כולל החזרות שנשארו בטנק, e1=ק״ג×(1+(חזרות+RIR)/30).
     היעד: לעבוד עם חזרה אחת בטנק. אם במשקל הנוכחי אפשר יותר מהקצה העליון — עולים במשקל (עד 10% באימון); אחרת יעד החזרות לפי הכוח, ותמיד לפחות +1 */
  if(R&&rirAll&&(!ns||atTop.length>=NTOP(ns))){ var TR=1, e1=atTop.reduce(function(a,x){ return a+x.kg*(1+(x.reps+(+x.rir))/30); },0)/atTop.length, can=Math.floor(30*(e1/top-1)+1e-9)-TR;
    if(can>R[1]&&inc>0){ var kT=e1/(1+(R[0]+TR)/30), nk=top+inc; while(nk+inc<=kT&&nk+inc<=top*1.1) nk+=inc; nk=Math.round(nk*100)/100;
      return {up:true,from:top,kg:nk,reps:R[0],why:'לפי מה שנשאר לך בטנק, אתה חזק יותר מ-'+top+' ק״ג. עולים ל-'+nk+' ומתחילים מ-'+R[0]+' חזרות'}; }
    var tr3=Math.max(minR+1,Math.min(R[1],can));
    return {kg:top,reps:tr3,why:'אותו משקל, הפעם '+tr3+' חזרות'+(tr3-minR>1?' כי נשאר לך כוח בפעם הקודמת':'')+' (כשמגיעים ל-'+R[1]+' בכל הסטים עולים '+inc+' ק״ג)'}; }
  /* 28.10.26: RIR 4+ בכל הסטים בתוך הטווח = המשקל קל מדי — עולים כבר עכשיו, לא מחכים לחזרות העליונות */
  if(R&&rirMin!=null&&rirMin>=4&&minR>=R[0]&&(!ns||atTop.length>=NTOP(ns))) return {up:true,from:top,kg:Math.round((top+inc)*100)/100,reps:R[0],why:'בפעם הקודמת נשארו לך 4+ חזרות בטנק בכל הסטים. המשקל קל מדי, אז עולים '+inc+' ק״ג כבר עכשיו'};
  var add=rirMin!=null&&rirMin>=2?2:1, tr=R?Math.min(R[1],minR+add):minR+add;
  return {kg:top,reps:tr,why:'אותו משקל, הפעם '+tr+' חזרות'+(add>1?' כי נשאר לך כוח בפעם הקודמת':'')+(R?' (כשמגיעים ל-'+R[1]+' בכל הסטים עולים '+inc+' ק״ג)':'')};
};
var IC_CAM='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="12.5" r="3.5"/></svg>';
var IC_SWAP='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h12l-3-3M17 17H5l3 3"/></svg>';
var IC_UP='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
var IC_PLAY='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>', IC_SRCH='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>', IC_CHECK='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
/* ===== בטא 2: טבלת סטים, סרטון לתרגיל, החלפת מאכל ===== */
function vidLink(e){ var V=(P&&P.videos)||{}, u=V[e.ex]; return u?'<a class="vid" href="'+esc(u)+'" target="_blank" rel="noopener">'+IC_PLAY+'איך עושים</a>':'<a class="vid ghost" href="https://www.youtube.com/results?search_query='+encodeURIComponent(e.ex+' תרגיל')+'" target="_blank" rel="noopener">'+IC_SRCH+'חיפוש ביוטיוב</a>'; }
/* כוח משוער (1RM) — אפליי, כולל RIR אם נרשם */
function e1rm(x){ var r=(x.reps||0)+(x.rir||0); return r>0&&r<=20&&x.kg>0?x.kg*(1+r/30):0; }
function e1Line(L){ if(!L||!L.hist) return ''; var by={}; L.hist.forEach(function(x){ if(!x.d) return; var v=e1rm(x); if(v>(by[x.d]||0)) by[x.d]=v; });
  var ds=Object.keys(by).sort(); if(ds.length<2) return ''; var cur=by[ds[ds.length-1]], lim=new Date(Date.now()-28*864e5).toISOString().slice(0,10), base=ds.filter(function(d){ return d<=lim; }).pop()||ds[0], b=by[base], pc=b?Math.round((cur-b)/b*100):0;
  return '<div class="exnote">כוח משוער (1RM): <b dir="ltr">'+Math.round(cur)+' ק״ג</b>'+(pc?' · <b style="color:var('+(pc>0?'--good':'--mute')+')">'+(pc>0?'↑':'↓')+Math.abs(pc)+'%</b> מאז '+base.slice(8,10)+'/'+base.slice(5,7):'')+'</div>'; }
function r25(x){ return Math.max(0,Math.round(x/2.5)*2.5); }
function renderTrain(){
  DL=null;
  var p=P&&P.program, box=$('#progBox');
  $('#progName').textContent=p?String(p.title||'').replace(/,\s*(מתחיל|בינוני|מתקדם)(?=\s*(·|$))/g,'').replace(/מטרה: עלייה/,'מטרה: מסה').replace(/מטרה: ירידה/,'מטרה: חיטוב'):''; /* בלי רמה בכותרת */
  if(!P){ box.innerHTML='<div class="skel"></div><div class="skel"></div>'; return; }
  if(!p){ box.innerHTML=emptyBlock('תוכנית'); return; }
  var days=(p.blocks||[]).filter(function(b){ return b.ex&&b.ex.length; });
  if(p.file||!days.length){ box.innerHTML=fileBlock(p,'תוכנית'); return; }
  var done=doneMap();
  if(!DAYSET){ DAYSET=true; for(var q=0;q<days.length;q++){ if(!done[q]){ DAY=q; break; } } }
  if(DAY>=days.length) DAY=0;
  /* אימון שבוצע השבוע נעלם עד יום ראשון (אביאל, 27.10.26). אפשר לפתוח בכל זאת מהקישור הקטן */
  var left=[]; for(var q2=0;q2<days.length;q2++) if(!done[q2]) left.push(q2);
  if(!SHOWALL&&done[DAY]&&left.length) DAY=left[0];
  if(!SHOWALL&&!left.length){ box.innerHTML='<div class="card wkdone"><b>כל '+days.length+' האימונים של השבוע בוצעו</b><div class="exnote" style="margin-top:6px">כל הכבוד. האימונים חוזרים ביום ראשון, עם המשקלים החדשים. עד אז: צעדים, תפריט ושינה טובה.</div><button type="button" class="linkbtn" id="wkShow" style="margin-top:10px">לפתוח אימון בכל זאת</button></div>';
    $('#wkShow').onclick=function(){ SHOWALL=true; renderTrain(); }; return; }
  var vis=SHOWALL?days.map(function(x,i){ return i; }):left;
  var d=applySwaps(days[DAY]), h='<div class="sub">השבוע: '+Object.keys(done).length+' מתוך '+days.length+' אימונים</div>';
  h+=(vis.length>1?'<div class="chips" role="group" aria-label="בחירת אימון">'+vis.map(function(i){ return '<button type="button" class="chip'+(done[i]?' done':'')+'" data-day="'+i+'" aria-pressed="'+(i===DAY)+'">אימון '+(i+1)+'</button>'; }).join('')+'</div>':'');
  var S0=deloadState(); if(S0.on) h+='<div class="card" style="border-color:var(--gold);margin-top:8px"><b>השבוע: שבוע הורדה (דילואד)</b><div class="exnote" style="margin-top:4px">אחרי 7 שבועות של עבודה הגוף צריך שבוע קל כדי להתאושש ולהתחזק. השבוע עובדים על 85% מהמשקל, סט אחד פחות בכל תרגיל, ולא מגיעים לכשל. בשבוע הבא חוזרים חזקים יותר.</div></div>';
  /* 28.10.26: בלי "שבוע X מתוך 6" — ההסבר מופיע רק בשבוע ההורדה עצמו */
  h+='<div class="sub" style="margin-top:4px">'+esc(String(d.title||'').replace(/^(אימון\s*\d+\s*[–-]\s*)(יום\s+)?(ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)\s*[·:,–-]\s*/,'$1'))+'</div>';
  /* 11.11.26 (שני א׳): אימון שהתחילו אתמול ולא סיימו — הסטים שכבר נרשמו נשארים מסומנים, וממשיכים מהמקום שעצרו */
  var CARRYD='';
  try{ var yd=new Date(); yd.setDate(yd.getDate()-1); var Y=trkYmd(yd), nms=d.ex.filter(function(e){ return !/חימום/.test(e.mu); }).map(function(e){ return e.ex; }), LL=P.lifts||{},
      onY=function(n){ return !!(LL[n]&&LL[n].hist&&LL[n].hist.some(function(x){ return x.d===Y; })); }, hitN=nms.filter(onY).length, other=Object.keys(LL).some(function(n){ return nms.indexOf(n)<0&&onY(n); }), dm=ls('aviel_done',{});
    if(hitN&&!other&&hitN<Math.ceil(nms.length*0.6)&&!Object.keys(dm).some(function(k){ return dm[k]===Y; })){ CARRYD=Y; h+='<div class="exnote" style="color:var(--gold);margin-top:6px">ממשיכים את האימון מאתמול: הסטים שכבר נרשמו נשארו מסומנים</div>'; } }catch(er){}
  var heavyN=0, rirHelp=0;
  d.ex.forEach(function(e,i){
    var warm=/חימום/.test(e.mu), L=P.lifts&&P.lifts[e.ex];
    h+='<div class="card ex">'+(e.mu?'<div class="mu">'+esc(e.mu)+'</div>':'')+'<div class="nmrow"><div class="nm">'+esc(e.ex)+'</div><span class="exbtns"><button type="button" class="swapbtn tech" data-tech="'+i+'" aria-label="שליחת סרטון טכניקה לאביאל">'+IC_CAM+'<span>טכניקה</span></button><button type="button" class="swapbtn" data-sw="'+i+'" aria-label="החלפת התרגיל בחלופה">'+IC_SWAP+'<span>חלופה</span></button></span></div>'+(e._orig?'<div class="swapped">במקום: '+esc(e._orig)+' · <button type="button" class="linkbtn" data-unsw="'+esc(e._orig)+'">חזרה למקורי</button></div>':'')+'<div class="swapbox" id="swb'+i+'" hidden></div>'+
      '<div class="spec">'+(e.s&&e.s!=='-'?'<span><i>סטים</i>'+esc(e.s)+'</span>':'')+(e.r?'<span><i>'+(/דק/.test(e.r)?'זמן':'חזרות')+'</i>'+ltr(esc(e.r))+'</span>':'')+(e.rest&&e.rest!=='-'?'<span><i>מנוחה</i>'+esc(e.rest)+(/דק/.test(e.rest)?'':' דק׳')+'</span>':'')+'</div>'+
      (e.note?'<div class="exnote">'+esc(e.note)+'</div>':'')+(P.exKg&&P.exKg[e.ex]?'<div class="exnote" style="color:var(--gold)">משקל עבודה שסיכמנו: <b dir="ltr">'+esc(P.exKg[e.ex])+'</b> ק״ג</div>':''); /* נקבע ע״י אביאל בדשבורד */
    if(!warm){
      h+=vidLink(e);
      var hist=L?L.hist:[], today=hist.filter(function(x){ return x.d===TODAY; }), cfN=0, prev=hist.filter(function(x){ return x.d&&x.d<TODAY; }), n=parseInt(e.s,10)||3, sg=sugg(e,L), R=rng(e.r); if(sg&&sg.deload&&n>1) n--;
      if(CARRYD){ var cs=hist.filter(function(x){ return x.d===CARRYD; }); if(cs.length){ cfN=cs.length; today=cs.concat(today); } }
      var lastD=prev.length?prev[prev.length-1].d:'', ps=prev.filter(function(x){ return x.d===lastD; });
      var Rh=/כשל/.test(e.r)?null:rng(e.r), nsh=parseInt(e.s,10)||0, tdTop=today.length?Math.max.apply(null,today.map(function(x){ return x.kg; })):0, tdAt=today.filter(function(x){ return x.kg===tdTop; });
      if(!repsArr(e.r)&&Rh&&nsh&&tdAt.length>=nsh&&tdAt.every(function(x){ return x.reps>=Rh[1]; })) h+='<div class="hit">'+IC_UP+'<span>יעד הושג היום! בפעם הבאה <b dir="ltr">'+(Math.round((tdTop+incFor(e,tdTop))*100)/100)+' ק״ג</b></span></div>';
      else if(sg&&sg.up&&!today.length) h+='<div class="lvl">'+IC_UP+'<span>עולים במשקל היום</span><b>מ-'+sg.from+' ל-'+sg.kg+' ק״ג</b></div>';
      if(sg&&!(isFinite(+sg.kg)&&isFinite(+sg.reps)&&+sg.reps>0)) sg=null; /* 5.11.26: מתח במשקל גוף עם רישום חלקי נתן "0×NaN" */
      if(sg) h+='<div class="tgt'+(sg.stall?' st':'')+'"><span>היום</span><b dir="ltr">'+sg.kg+'×'+sg.reps+'</b><small>'+esc(sg.why)+'</small></div>'; /* 3.11.26: יעד אחד ברור במקום שורה ירוקה ארוכה; 1RM עבר להתקדמות */
      var wk=sg?sg.kg:(ps.length?Math.max.apply(null,ps.map(function(x){ return x.kg; })):0);
      var WU=warmOf(e)&&!today.length&&wk>0;
      if(!WU&&wk>=30&&incFor(e,wk)>=2.5&&heavyN<2&&!today.length){ heavyN++; h+='<div class="exnote">סטי חימום לפני (לא נרשמים): <bdi dir="ltr">'+r25(wk*0.5)+'×10</bdi> · <bdi dir="ltr">'+r25(wk*0.7)+'×5</bdi> · <bdi dir="ltr">'+r25(wk*0.85)+'×2</bdi></div>'; }
      else if(ps.length&&FXOFF) h+='<div class="last">בפעם הקודמת: '+ps.map(function(x){ return '<bdi dir="ltr">'+x.kg+'×'+x.reps+'</bdi>'; }).join(' · ')+'</div>';
      var gr=growthLine(L); if(gr) h+=gr;
      else if(!prev.length&&!sg&&!today.length) h+='<div class="tgt first"><span>היום</span><b>בוחרים משקל</b><small>פעם ראשונה בתרגיל: משקל שאפשר לעשות איתו את כל החזרות בטכניקה נקייה.</small></div>'; /* 6.11.26: אותו מקום ואותו עיצוב כמו יעד רגיל */
      else if(!prev.length) h+='<div class="exnote">פעם ראשונה בתרגיל: בוחרים משקל שאפשר לעשות איתו את כל החזרות בטכניקה נקייה.</div>';
      h+='<div class="sets"><div class="sh"><span>סט</span><span>ק״ג</span><span>חזרות</span><span>עוד כמה יכולת?</span><span></span></div>';
      /* 1.11.26 (אביאל): "כולל סטי חימום" בתוכנית → שתי שורות חימום לפני סטי העבודה. מסמנים ✓ אבל לא נרשמות להתקדמות */
      if(WU) [[0.5,10],[0.75,5]].forEach(function(w,j){ var wkk=wk<=10?Math.max(1,Math.round(wk*w[0])):r25(wk*w[0]); h+='<div class="wurow" data-wu="'+i+'|'+j+'"><span class="num">ח</span><span class="wv"><bdi dir="ltr">'+wkk+' ק״ג</bdi></span><span class="wv">'+w[1]+'</span><span class="wl">חימום'+(j?' כבד':' קל')+'</span><button type="button" class="wuck" aria-label="סט חימום בוצע" aria-pressed="false">✓</button></div>'; });
      for(var k=0;k<Math.max(n,today.length);k++){
        var dn=today[k], pv=ps[k]||ps[ps.length-1], li=LASTIN[e.ex]||{};
        var kg=dn?dn.kg:(li.kg!=null?li.kg:(sg?sg.kg:(pv?pv.kg:''))), PA0=repsArr(e.r), rp=dn?dn.reps:(PA0?(PA0[k]||PA0[PA0.length-1]):(sg&&sg.reps?sg.reps:(li.reps!=null?li.reps:(R?R[0]:(pv?pv.reps:''))))); /* 1.11.26 (אביאל): החזרות הממולאות = היעד של היום, לא הקצה העליון של הטווח ולא הסט הקודם */
        h+='<form class="setrow'+(dn?' ok':'')+'" data-i="'+i+'"><span class="num">'+(k+1)+'</span><input inputmode="decimal"'+(sg&&sg.up&&!dn?' class="upk"':'')+' value="'+kg+'" aria-label="ק״ג סט '+(k+1)+'"'+(dn?' disabled':'')+'><input inputmode="numeric" value="'+rp+'" aria-label="חזרות סט '+(k+1)+'"'+(dn?' disabled':'')+'><select data-rk="'+k+'" aria-label="כמה קשה היה סט '+(k+1)+'"'+(dn&&k<cfN?' disabled':'')+'>'+['','0','1','2','3','4','5'].map(function(o){ var cur=dn&&dn.rir!=null?String(dn.rir):(RIRD[e.ex+'|'+k]!=null?String(RIRD[e.ex+'|'+k]):''); return '<option value="'+o+'"'+(o===cur?' selected':'')+'>'+({'':'בחירה','0':'0 · כשל','1':'עוד 1','2':'עוד 2','3':'עוד 3','4':'עוד 4','5':'5 ומעלה'})[o]+'</option>'; }).join('')+'</select>'+(dn&&k<cfN?'<button type="button" class="cf" disabled aria-label="סט '+(k+1)+' מאתמול">'+IC_CHECK+'</button>':dn?'<button type="button" class="sundo" aria-label="ביטול סט '+(k+1)+' שסומן">'+IC_CHECK+'</button>':'<button type="submit" aria-label="סיום סט '+(k+1)+'">'+IC_CHECK+'</button>')+'</form>';
      }
      h+='</div>';
      if(!ls('aviel_rir_seen',0)&&!rirHelp&&(rirHelp=1)) h+='<div class="rirhelp">"עוד כמה יכולת?" = כמה חזרות עוד נשארו בכוח בסוף הסט. 0 = לא הייתה עוד חזרה. לא חובה, אבל ככה ההמלצה לפעם הבאה מדויקת יותר</div>';
    }
    h+='</div>';
  });
  h+='<button type="button" class="installbtn" id="finish">'+(done[DAY]?'✓ האימון הזה כבר סומן השבוע':'✓ סיימתי את אימון '+(DAY+1))+'</button>';
  box.innerHTML=h;
  box.querySelectorAll('.chip').forEach(function(c){ c.onclick=function(){ DAY=+c.dataset.day; renderTrain(); window.scrollTo(0,0); }; });
  $('#finish').onclick=function(){ var m=ls('aviel_done',{}); m[DAY]=TODAY; lsSet('aviel_done',m);
    var sets=0, vol=0, prs=0, rdy=0; d.ex.forEach(function(e){ var L=P.lifts&&P.lifts[e.ex]; if(!L||!L.hist) return; var td=L.hist.filter(function(x){ return x.d===TODAY; }); if(!td.length) return; var pb=L.hist.filter(function(x){ return x.d&&x.d<TODAY; }).reduce(function(a,x){ return Math.max(a,x.kg); },0), tt=Math.max.apply(null,td.map(function(x){ return x.kg; }));
      sets+=td.length; td.forEach(function(x){ vol+=x.kg*x.reps; }); if(pb&&tt>pb) prs++; var R3=/כשל/.test(e.r)?null:rng(e.r), at=td.filter(function(x){ return x.kg===tt; }), ns=parseInt(e.s,10)||1; if(R3&&at.length>=ns&&at.every(function(x){ return x.reps>=R3[1]; })) rdy++; });
    if(sets) showFinish(DAY+1,sets,vol,prs,rdy); else toast('כל הכבוד! אימון '+(DAY+1)+' הושלם'); var dm=doneMap(); for(var q=0;q<days.length;q++){ if(!dm[q]){ DAY=q; break; } } renderTrain(); window.scrollTo(0,0); };
  box.querySelectorAll('form.setrow').forEach(function(f){ if(f.querySelector('.sundo')) wireUndo(f,d.ex[+f.dataset.i]); });
  box.querySelectorAll('form.setrow').forEach(function(f){ f.onsubmit=function(ev){ ev.preventDefault(); if(f.classList.contains('ok')) return; var tnow=Date.now(); if(tnow-SUBAT<700) return; SUBAT=tnow; /* לחיצה כפולה לא רושמת עוד סט */
    var e=d.ex[+f.dataset.i], ins=f.querySelectorAll('input'), kg=parseFloat(String(ins[0].value).replace(',','.')), reps=parseInt(ins[1].value,10), rs=f.querySelector('select'), rir=rs&&rs.value!==''?+rs.value:null;
    if(!(kg>=0&&kg<500)||!(reps>=1&&reps<=100)){ toast('ממלאים משקל וחזרות',1); return; }
    var L0=P.lifts&&P.lifts[e.ex], best=L0&&L0.hist.length?L0.best:null, btn=f.querySelector('button'); btn.disabled=true; f.classList.add('ok'); LASTIN[e.ex]={kg:kg,reps:reps};
    // המשקל עובר מיד לסטים הבאים שעוד לא בוצעו — בלי לחכות לשמירה
    var nx=f.nextElementSibling; while(nx&&nx.classList.contains('setrow')){ if(!nx.classList.contains('ok')){ var ni=nx.querySelectorAll('input'); if(ni[0]&&!ni[0].value) ni[0].value=kg; } nx=nx.nextElementSibling; }
    if(rir!=null) lsSet('aviel_rir_seen',1);
    ins.forEach(function(x){ x.disabled=true; }); restStart(restMin(e.rest)); restNext(f,d,kg); /* "כמה קשה" נשאר פתוח: אפשר לבחור גם אחרי הסימון */
    var lid=Date.now().toString(36)+Math.random().toString(36).slice(2,8), lb={ex:e.ex,mu:e.mu,kg:kg,reps:reps,rir:rir,id:lid,d:TODAY}; /* מזהה: שליחה חוזרת לא רושמת פעמיים */
    api('lift',lb).then(function(r){ P.lifts=normLifts(r); LASTIN[e.ex]={kg:kg,reps:reps};
      var R2=/כשל/.test(e.r)?null:rng(e.r), L2=P.lifts&&P.lifts[e.ex], td=L2?L2.hist.filter(function(x){ return x.d===TODAY&&x.kg===kg; }):[], ns=parseInt(e.s,10)||0;
      var done=R2&&ns&&td.length>=ns&&td.every(function(x){ return x.reps>=R2[1]; });
      toast(done?'הגעת ל-'+R2[1]+' חזרות בכל הסטים! בפעם הבאה עולים '+incFor(e,kg)+' ק״ג':(best!=null&&kg>best?'שיא חדש! '+kg+' ק״ג':'סט נשמר · '+kg+'×'+reps));
      var ae=document.activeElement, typing=ae&&ae.closest&&ae.closest('form.setrow')&&ae.closest('form.setrow')!==f;
      if(typing){ btn.type='button'; btn.classList.add('sundo'); btn.disabled=false; wireUndo(f,e); } else { var y=window.scrollY; renderTrain(); window.scrollTo(0,y); }
      drawStrength(); })
    .catch(function(er){ if(/חיבור|לא זמין/.test(er&&er.message||'')){ liftQAdd(lb); toast('אין קליטה. הסט נשמר בטלפון ויישלח לבד כשתחזור הקליטה',1); f.classList.add('lq'); return; } /* בלי קליטה במכון: לא מאבדים את הסט */
      toast(er.message||'לא נשמר',1); btn.disabled=false; f.classList.remove('ok'); ins.forEach(function(x){ x.disabled=false; }); if(rs) rs.disabled=false; });
  }; });
  /* "כמה קשה" (28.10.26): בחירה נזכרת גם כשעוברים תרגיל, ובסט שכבר נרשם היא נשמרת מיד בשרת */
  box.querySelectorAll('select[data-rk]').forEach(function(sl){ sl.onchange=function(){ var f=sl.closest('form.setrow'), e=d.ex[+f.dataset.i], k=+sl.dataset.rk, v=sl.value===''?null:+sl.value; RIRD[e.ex+'|'+k]=v; if(v!=null) lsSet('aviel_rir_seen',1);
    if(!f.classList.contains('ok')) return; var L=P.lifts&&P.lifts[e.ex], td=L?L.hist.filter(function(x){ return x.d===TODAY; }):[]; if(td[k]) td[k].rir=v;
    api('liftrir',{ex:e.ex,d:TODAY,idx:k,rir:v==null?'':v}).then(function(r){ if(r) P.lifts=normLifts(r); toast('נשמר'); }).catch(function(er){ toast(er.message||'לא נשמר',1); }); }; });
}
var RIRD={};
/* תפריט: לוחצים על האפשרות שבחרת — ההחלפה נשמרת להיום */
var _renderMenuBase=renderMenu;
var MEAL_RE=/ארוח|בוקר|צהר|ערב|ביניים|נשנוש|אימון|לילה|שייק/;
function splitOr(l){ var out=[], d=0, cur=''; for(var i=0;i<l.length;i++){ var ch=l[i]; if(ch==='(') d++; else if(ch===')'&&d) d--; if(!d&&l.substr(i,4)===' או '){ out.push(cur.trim()); cur=''; i+=3; continue; } cur+=ch; } out.push(cur.trim()); return out.filter(Boolean); } /* "א או ב או ג" — בלי לפצל בתוך סוגריים */
function tidyMenu(m){
  if(!m||!m.blocks||m._tidy) return; m._tidy=1;
  m.blocks.forEach(function(b){
    // כותרת שהיא בעצם הערה ("אני רוצה 8-10 אלף צעדים") — לא ארוחה, בלי כפתור "אכלתי"
    if(b.title&&!MEAL_RE.test(b.title)){ b.lines.unshift(b.title); b.title=''; b.note=1; }
    // "ארוחת צהריים(לשים דגש...)" — ההערה בסוגריים יורדת לשורה מתחת לכותרת
    var mm=b.title&&b.title.match(/^([^()]+?)\s*\(([^)]+)\)\s*$/); if(mm){ b.title=mm[1].trim(); b.hint=mm[2].trim(); }
    // שורה שמתחילה ב"או" ממשיכה את החלופות של השורה שמעליה
    var L2=[]; b.lines.forEach(function(l){ var t=String(l).trim(), pv=L2.length?String(L2[L2.length-1]):''; if(/^או\s/.test(t)&&pv&&pv.trim()!=='+'&&pv.indexOf(': ')<0&&!/^ערכי הארוחה/.test(pv)) L2[L2.length-1]=pv+' '+t; else L2.push(l); }); b.lines=L2;
    // "200 גרם בורגול/200 גרם תפוח אדמה/..." — רשימת אפשרויות לבחירה
    b.lines=b.lines.map(function(l){ var parts=l.split('/').map(function(x){ return x.trim(); });
      if(l.indexOf(': ')<0&&l.indexOf(' / ')<0){ var ors=splitOr(l); if(ors.length>=3&&ors.every(function(x){ return x.length>=4; })) return 'לבחירה: '+ors.join(' / '); } /* שורה ארוכה של חלופות ב"או" → בחירה אחת בכל פעם */
      return (l.indexOf(': ')<0&&!/ או /.test(l)&&parts.length>=3&&parts.every(function(x){ return /^\d/.test(x)&&x.length>=4; }))?'לבחירה: '+parts.join(' / '):l; });
  });
}
renderMenu=function(){
  if(typeof P!=='undefined'&&P) tidyMenu(P.menu);
  _renderMenuBase();
  var M=P&&P.menu, heads=document.querySelectorAll('#menuBox .meal');
  if(M&&M.blocks) heads.forEach(function(card,i){ var b=M.blocks[i]; if(!b) return;
    if(b.hint&&!card.querySelector('.mhint')){ var mh=card.querySelector('.mealhead'); if(mh) mh.insertAdjacentHTML('afterend','<div class="mhint">'+esc(b.hint)+'</div>'); }
    if(b.note) card.classList.add('mnote'); });
  document.querySelectorAll('#menuBox .plain').forEach(function(p){ if(p.textContent.trim()==='+'){ p.className='plus'; p.textContent='ועוד'; } });
  var pick=ls('aviel_pick_'+TODAY,{});
  wireAteLog(M); renderShopBtn(M);
  document.querySelectorAll('#menuBox .meal').forEach(function(card){
    var meal=(card.querySelector('h3')||{}).textContent||'', seen={};
    card.querySelectorAll('.opt').forEach(function(o){
      var lab=(o.querySelector('b')||{}).textContent||'', nth=seen[lab]=(seen[lab]||0)+1, key=meal+'|'+lab+(nth>1?'#'+nth:''), lis=o.querySelectorAll('li'); /* אותה כותרת פעמיים בארוחה = מפתח נפרד */
      if(lis.length<2) return;
      /* 11.11.26 (שני א׳: "הירקות לא נותן לבחור את שניהם"): שורה של "לבחור 2–3" = בחירה מרובה, לא בחירה אחת */
      if(/לבחור\s*([2-9]|\d\s*[–-]\s*\d)/.test(lab)){ var PM=ls('aviel_pickm_'+TODAY,{}), cur=PM[key]||[]; if(!o.querySelector('.swaphint')) o.insertAdjacentHTML('beforeend','<div class="swaphint">לוחצים על כל מה שאכלת, אפשר כמה.</div>');
        lis.forEach(function(li,i){ li.classList.toggle('picked',cur.indexOf(i)>=0); li.onclick=function(){ var m2=ls('aviel_pickm_'+TODAY,{}), c2=(m2[key]||[]).slice(), at=c2.indexOf(i); if(at>=0) c2.splice(at,1); else c2.push(i); if(c2.length) m2[key]=c2; else delete m2[key]; lsSet('aviel_pickm_'+TODAY,m2); var y=window.scrollY; renderMenu(); window.scrollTo(0,y); }; });
        return; }
      if(!o.querySelector('.swaphint')) o.insertAdjacentHTML('beforeend','<div class="swaphint">מחליפים עם החצים ולוחצים על מה שאכלת. כל האפשרויות שוות בערך.</div>');
      lis.forEach(function(li,i){ li.classList.toggle('picked',pick[key]===i); li.onclick=function(){ var p2=ls('aviel_pick_'+TODAY,{}); if(p2[key]===i) delete p2[key]; else p2[key]=i; lsSet('aviel_pick_'+TODAY,p2); renderMenu(); }; });
      menuCarousel(o,key,lis,pick);
    });
  });
};
if(typeof P!=='undefined'&&P){ renderTrain(); renderMenu(); }
/* ===== "היום שלך": מה נשאר לעשות היום, במבט אחד (מסך הבית) ===== */
var IC_OK='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
var IC_GO='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 6-6 6 6 6"/></svg>';
var FDAY_TRIED=false;
function todayItems(){
  var d=D||{}, wk=d.week||[], last=wk[wk.length-1], it=[];
  it.push({k:'w', t:'שקילת בוקר', s:last&&last.kg?last.kg.toFixed(1)+' ק״ג':'לפני אוכל ושתייה', done:!!(last&&last.kg)});
  var p=P&&P.program, days=p&&p.blocks?p.blocks.filter(function(b){ return b.ex&&b.ex.length; }):[];
  if(days.length){ var dm=doneMap(), finToday=Object.keys(dm).some(function(x){ return dm[x]===TODAY; }), setsToday=Object.keys((P&&P.lifts)||{}).some(function(x){ return (P.lifts[x].hist||[]).some(function(h){ return h.d===TODAY; }); });
    var nx=0; for(var q=0;q<days.length;q++){ if(!dm[q]){ nx=q; break; } }
    var wkDone=Object.keys(dm).length;
    /* סטים נרשמו אבל לא לחצו "סיימתי": האימון לא נספר בשבוע — מזכירים לסיים במקום לסמן כבוצע */
    it.push({k:'t', t:finToday?'האימון של היום הושלם':setsToday?'אימון בתהליך':'האימון הבא: אימון '+(nx+1), s:setsToday&&!finToday?'בסוף לוחצים "סיימתי" כדי שייספר':wkDone+' מתוך '+days.length+' השבוע', done:finToday}); }
  var ate=(ls('aviel_ate_'+TODAY,[])||[]).length, fd=(typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY&&FDAY.items)?FDAY.items.length:0;
  it.push({k:'f', t:'אוכל', s:ate?ate+' ארוחות סומנו':fd?fd+' רישומים ביומן':'מסמנים מה אכלת', done:!!(ate||fd)});
  it.push({k:'c', t:'צ׳ק-אין', s:d.checkinDone?'נשלח':'2 דקות, פעם בשבועיים', done:!!d.checkinDone});
  var hb=habitsToday(); if(hb.total) it.push({k:'h', t:'הרגלים', s:hb.done+' מתוך '+hb.total+(hb.done===hb.total?', יום מלא':''), done:hb.done===hb.total});
  var wv=waterNow(); it.push({k:'wa', t:'מים', s:litres(wv.ml)+' מתוך '+litres(wv.goal)+' ליטר', done:wv.ml>=wv.goal});
  var sg=+(d.stepsGoal)||8000, tw=wk.filter(function(x){ return x.d===TODAY; })[0], sn=tw&&tw.steps||0; if(sg||sn) it.push({k:'st', t:'צעדים', s:(sn?Number(sn).toLocaleString('he-IL'):'0')+(sg?' מתוך '+sg.toLocaleString('he-IL'):'')+(sg&&sn>=sg?', סגרת':''), done:!!(sg&&sn>=sg)}); /* 29.10.26: צעדים כמו מים */
  return it;
}
/* הרגלים יומיים (נשמרים בטלפון וגם בקובץ המעקב) + רצף ימים */
var HABITS=[]; /* 28.10.26 (אביאל): בלי הרגלי ברירת מחדל (שינה / אוכל / צעדים). מים — בבקבוק. נשארים רק הרגלים שאביאל מגדיר */
function habitsToday(){ var m=ls('aviel_habits',{}), d=m[TODAY]||{}, n=HABITS.filter(function(h){ return d[h.id]; }).length; return {done:n,total:HABITS.length,map:d}; }
function habitSet(id,on){ var m=ls('aviel_habits',{}); m[TODAY]=m[TODAY]||{}; if(on) m[TODAY][id]=1; else delete m[TODAY][id];
  var keys=Object.keys(m).sort(); if(keys.length>120) keys.slice(0,keys.length-120).forEach(function(k){ delete m[k]; }); lsSet('aviel_habits',m);
  var done=HABITS.filter(function(h){ return m[TODAY][h.id]; }).map(function(h){ return h.t; });
  clearTimeout(HAB_T); HAB_T=setTimeout(function(){ HAB_Q=HAB_Q.then(function(){ return api('habit',{d:TODAY,done:done,total:HABITS.length}).catch(function(){}); }); },800); } /* לחיצות מהירות: נשלח רק המצב האחרון, לפי הסדר */
var HAB_T=null, HAB_Q=Promise.resolve();
function activeDay(){ var a=ls('aviel_active',{}); if(!a[TODAY]){ a[TODAY]=1; var ks=Object.keys(a).sort(); if(ks.length>400) delete a[ks[0]]; lsSet('aviel_active',a); } }
function streak(){ var a=ls('aviel_active',{}), n=0, d=new Date(); if(!a[TODAY]) d.setDate(d.getDate()-1);
  for(var i=0;i<400;i++){ var k=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); if(!a[k]) break; n++; d.setDate(d.getDate()-1); } return n; }
var IC_FLAME='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2c1 4 4 5.5 4 10a4 4 0 0 1-8 0c0-1.5.5-2.5 1-3.5.3 1.2 1 2 2 2.5C11 8 10 5 12 2z"/><path d="M8.5 7C7 9 6 11 6 13.5a6 6 0 0 0 12 0c0-1-.2-2-.6-3-.4 2-1.6 3.2-3.2 3.7A5 5 0 0 1 8.5 7z" opacity=".55"/></svg>';
/* סוג מעקב שאביאל קבע: "ערכים" = יעדי מאקרו ויומן אוכל, בלי לשונית תפריט */
function applyMode(){ var mm=P&&P.mode, mb=document.querySelector('#tabs button[data-tab="menu"]'); if(mb) mb.style.display=mm==='ערכים'?'none':''; HABITS.forEach(function(h){ if(h.id==='menu') h.t=mm==='ערכים'?'רשמתי את כל האוכל':'אכלתי לפי התפריט'; });
  /* הרגלים אישיים שאביאל הגדיר (עד 4) */ var cu=(P&&P.habits)||[]; HABITS=HABITS.filter(function(h){ return !/^c\d$/.test(h.id); }).concat(cu.map(function(t,i){ return {id:'c'+i,t:String(t)}; })); }
function renderTodayCard(){ try{ applyMode(); }catch(e){}
  if(!D) return; var host=document.getElementById('wForm'); if(!host) return; var anchor=host.closest('.card'); if(!anchor) return;
  var el=document.getElementById('todayCard'); if(!el){ el=document.createElement('div'); el.id='todayCard'; el.className='card today'; anchor.parentNode.insertBefore(el,anchor); }
  var it=todayItems(), n=it.filter(function(x){ return x.done; }).length, pc=Math.round(n/it.length*100);
  if(n>0) activeDay(); var sk=streak(), hb=habitsToday();
  el.innerHTML='<div class="row"><h2 class="tdh">היום שלך</h2><span class="tdn num">'+n+'/'+it.length+'</span></div>'+(sk>=2?'<div class="streak">'+IC_FLAME+'<b>'+sk+'</b> ימים ברצף שעשית משהו למען עצמך</div>':'')+inboxHtml()+'<div class="tdbar" role="progressbar" aria-valuemin="0" aria-valuemax="'+it.length+'" aria-valuenow="'+n+'" aria-label="מה הושלם היום"><i style="width:'+pc+'%"></i></div>'+
    it.map(function(x){ return '<button type="button" class="tdi'+(x.done?' ok':'')+'" data-k="'+x.k+'"><span class="tdc">'+(x.done?IC_OK:'')+'</span><span class="tdt"><b>'+esc(x.t)+'</b><small>'+esc(x.s)+'</small></span><span class="tdg">'+IC_GO+'</span></button>'; }).join('')+
    '<div class="habits" role="group" aria-label="הרגלים להיום">'+HABITS.map(function(h){ var on=!!hb.map[h.id]; return '<button type="button" class="hb'+(on?' on':'')+'" data-h="'+h.id+'" aria-pressed="'+on+'"><span class="tdc">'+(on?IC_OK:'')+'</span>'+esc(h.t)+'</button>'; }).join('')+'</div>'+
    (n===it.length?'<div class="tdall">הכל סגור להיום. ככה בונים תוצאות.</div>':'');
  el.querySelectorAll('.hb').forEach(function(b){ b.onclick=function(){ habitSet(b.dataset.h,b.getAttribute('aria-pressed')!=='true'); renderTodayCard(); }; });
  if(!HABITS.length){ var hxe=el.querySelector('.habits'); if(hxe) hxe.remove(); } /* בלי הרגלים — בלי שורה ריקה */
  wireInbox(el); ciExtraRender(); try{ renderWV(el); }catch(e){}
  el.querySelectorAll('.tdi').forEach(function(b){ b.onclick=function(){ var k=b.dataset.k;
    if(k==='w'){ var w=document.getElementById('wIn'); w.scrollIntoView({behavior:'smooth',block:'center'}); setTimeout(function(){ w.focus(); },350); }
    else if(k==='t') show('train'); else if(k==='f') show(P&&P.mode!=='ערכים'&&P.menu&&P.menu.blocks&&P.menu.blocks.length?'menu':'food'); /* מעקב לפי ערכים: תמיד ליומן */
    else if(k==='st'){ var sf=document.getElementById('sForm'); if(sf) sf.closest('.card').scrollIntoView({behavior:'smooth',block:'center'}); }
    else if(k==='wa'){ var wc=document.getElementById('wvCard'); if(wc) wc.scrollIntoView({behavior:'smooth',block:'center'}); }
    else if(k==='h'){ var hx=el.querySelector('.habits'); if(hx) hx.scrollIntoView({behavior:'smooth',block:'center'}); }
    else { var c=document.getElementById('ciForm')||document.getElementById('ciDone'); if(c) c.scrollIntoView({behavior:'smooth',block:'start'}); } }; });
  if(!INBOX_TRIED&&typeof api==='function'){ INBOX_TRIED=true; api('inbox',{}).then(function(r){ INBOX=r&&r.at?r:null; renderTodayCard(); }).catch(function(){}); }
  renderExtras(el);
  if(!FDAY_TRIED&&typeof api==='function'){ FDAY_TRIED=true; api('foodday',{}).then(function(r){ FDAY=r; renderTodayCard(); }).catch(function(){}); }
}
var _renderToday0=render; render=function(){ _renderToday0.apply(this,arguments); renderTodayCard(); };
var _show0=show; show=function(t){ _show0.apply(this,arguments); if(t==='home') renderTodayCard(); };
var _renderTrainTC=renderTrain; renderTrain=function(){ _renderTrainTC.apply(this,arguments); renderTodayCard(); };

/* ===== מסך סיום אימון: כמה הרמת, ולמה זה שווה ===== */
var LIFTED=[{w:40000,n:'קרון רכבת',p:'קרונות רכבת',e:'🚃'},{w:12000,n:'אוטובוס',p:'אוטובוסים',e:'🚌'},{w:6000,n:'פיל',p:'פילים',e:'🐘'},{w:5000,n:'לווייתן אורקה',p:'לווייתני אורקה',e:'🐋'},{w:4000,n:'טרקטור',p:'טרקטורים',e:'🚜'},{w:2500,n:'טנדר',p:'טנדרים',e:'🛻'},{w:2300,n:'קרנף',p:'קרנפים',e:'🦏'},{w:1500,n:'היפופוטם',p:'היפופוטמים',e:'🦛'},{w:1300,n:'מכונית',p:'מכוניות',e:'🚗'},{w:1200,n:'ג׳ירפה',p:'ג׳ירפות',e:'🦒'},{w:1100,n:'כריש לבן',p:'כרישים לבנים',e:'🦈'},{w:900,n:'שור',p:'שוורים',e:'🐂'},{w:600,n:'גמל',p:'גמלים',e:'🐪'},{w:500,n:'סוס',p:'סוסים',e:'🐎'},{w:450,n:'דוב קוטב',p:'דובי קוטב',e:'🐻‍❄️'},{w:250,n:'פסנתר',p:'פסנתרים',e:'🎹'},{w:200,n:'אופנוע',p:'אופנועים',e:'🏍️'},{w:190,n:'אריה',p:'אריות',e:'🦁'},{w:180,n:'גורילה',p:'גורילות',e:'🦍'},{w:100,n:'פנדה',p:'פנדות',e:'🐼'},{w:35,n:'כלב גדול',p:'כלבים גדולים',e:'🐕'}];
/* 30.10.26 אביאל: "תגדיל ארסנל" — כל אימון משווה למשהו אחר מהרשימה (2 עד 15 יחידות). התמונה בסטורי משתמשת באותו אחד */
var LIKE_O=null; function liftedPick(v){ var c=LIFTED.filter(function(o){ var k=v/o.w; return k>=2&&k<=15; }); if(!c.length) return null; var last=ls('aviel_like_last',''), c2=c.filter(function(o){ return o.n!==last; }), pool=c2.length?c2:c, o=pool[Math.floor(Math.random()*pool.length)]; lsSet('aviel_like_last',o.n); LIKE_O=o; return o; }
/* תמונה של מה שהרימו (28.10.26, אביאל): האייקון של ההשוואה, כמה פעמים שהוא נכנס בנפח (עד 10) */
function liftedPic(v){ if(LIKE_O&&v/LIKE_O.w>=1) return {e:LIKE_O.e,n:Math.max(1,Math.min(10,Math.round(v/LIKE_O.w)))}; var big=LIFTED.filter(function(o){ return v/o.w>=2; })[0], o=big&&v/big.w<12?big:LIFTED.filter(function(o){ return v/o.w>=1; })[0]; if(!o) return null; var n=Math.max(1,Math.min(10,Math.round(v/o.w))); return {e:o.e,n:n}; }
function liftedLike(v){ try{ var pk=liftedPick(v); if(pk) return liftedLike1(v,pk); }catch(e){} var big=LIFTED.filter(function(o){ return v/o.w>=2; })[0]; if(big&&v/big.w<12) return liftedLike1(v,big); for(var i=0;i<LIFTED.length;i++){ var o=LIFTED[i], c=v/o.w; if(c>=1){ var r=c<10?Math.round(c*2)/2:Math.round(c); return r===1?o.n+' שלם':(String(r).replace('.5','.5')+' '+o.p); } } return ''; }
function liftedLike1(v,o){ var c=v/o.w, r=c<10?Math.round(c*2)/2:Math.round(c); return r+' '+o.p; }
function showFinish(day,sets,vol,prs,rdy){
  var like=liftedLike(vol), s=document.createElement('div'); s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true'); s.setAttribute('aria-labelledby','fnT');
  s.innerHTML='<div class="sheet-in fin"><div class="label" id="fnT">אימון '+day+' הושלם</div><div class="fbig num">'+Math.round(vol).toLocaleString('he-IL')+'<small> ק״ג</small></div>'+
    (like?'<div class="flike">הרמת היום בערך כמו <b>'+esc(like)+'</b></div>'+'':'')+
    '<div class="fstats"><div><b class="num">'+sets+'</b><span>סטים</span></div><div><b class="num">'+prs+'</b><span>שיאים חדשים</span></div><div><b class="num">'+rdy+'</b><span>מוכנים להעלאה</span></div></div>'+
    (prs>0?'<div class="fpr">שיא חדש. שווה סטורי: לשתף ולתייג את <b dir="ltr">@avielife1</b>, ואני משתף בחזרה.</div>':'')+
    '<div class="wfeel" role="group" aria-label="איך היה האימון"><span>איך היה?</span>'+[[1,'קל מדי'],[2,'בדיוק'],[3,'קשה מדי']].map(function(o){ return '<button type="button" class="chip" data-wf="'+o[0]+'" aria-pressed="false">'+o[1]+'</button>'; }).join('')+'</div>'+
    '<button type="button" class="'+(prs>0?'fshare':'ghost fshare')+'">שיתוף לסטורי</button><button type="button" class="'+(prs>0?'ghost fclose':'fclose')+'">סגירה</button></div>'; /* כפתור ראשי אחד בכל פעם */
  var close=function(){ s.remove(); document.removeEventListener('keydown',onk); }, onk=function(e){ if(e.key==='Escape') close(); };
  s.addEventListener('click',function(e){ if(e.target===s) close(); }); s.querySelector('.fclose').onclick=close;
  s.querySelectorAll('[data-wf]').forEach(function(b){ b.onclick=function(){ var f=+b.dataset.wf, prev=s.querySelector('[data-wf][aria-pressed="true"]'); s.querySelectorAll('[data-wf]').forEach(function(x){ x.setAttribute('aria-pressed',x===b?'true':'false'); });
    toast(f===2?'מעולה. ככה זה אמור להרגיש':'נשמר. אביאל יראה ויכוון את האימון'); api('wfeel',{day:day,f:f}).catch(function(er){ s.querySelectorAll('[data-wf]').forEach(function(x){ x.setAttribute('aria-pressed',x===prev?'true':'false'); }); toast((er&&er.message)||'לא נשמר',1); }); }; }); s.querySelector('.fshare').onclick=function(){ shareStory(this,{day:day,sets:sets,vol:vol,prs:prs,like:like}); }; document.addEventListener('keydown',onk);
  document.body.appendChild(s); s.querySelector('.fclose').focus();
  try{ if(navigator.vibrate) navigator.vibrate([30,40,60]); }catch(e){}
}

/* ===== שיתוף לסטורי: תמונה 1080×1920 בשחור-זהב, נפתחת בתפריט השיתוף של הטלפון ===== */
function storyCanvas(o){
  var c=document.createElement('canvas'); c.width=1080; c.height=1920; var x=c.getContext('2d'), W=1080, G='#d6b066', IV='#f3ede2', MU='#a59c8d';
  x.fillStyle='#0e0d0b'; x.fillRect(0,0,W,1920);
  x.strokeStyle='rgba(214,176,102,.55)'; x.lineWidth=3; x.strokeRect(54,54,W-108,1920-108);
  x.direction='rtl'; x.textAlign='center'; x.textBaseline='alphabetic';
  var serif="'Frank Ruhl Libre', Georgia, serif", sans="'Assistant', Arial, sans-serif";
  x.fillStyle=G; x.font='800 46px '+sans; x.save(); x.direction='ltr'; x.fillText('A V I E L   A M I R A',W/2,200); x.restore();
  x.fillStyle=IV; x.font='700 58px '+serif; x.fillText('אביאל עמירה',W/2,280); x.fillStyle=MU; x.font='600 32px '+sans; x.fillText('ליווי אישי · מתאמן איתך',W/2,330);
  x.fillStyle=G; x.fillRect(W/2-60,385,120,3);
  x.fillStyle=IV; x.font='700 92px '+serif; x.fillText('הרמתי היום',W/2,640);
  var num=Math.round(o.vol).toLocaleString('he-IL'); x.fillStyle=G; x.font='700 250px '+serif; x.save(); x.direction='ltr'; x.fillText(num,W/2,920); x.restore();
  x.fillStyle=IV; x.font='700 76px '+sans; x.fillText('ק״ג',W/2,1030);
  if(o.like){ x.fillStyle=IV; x.font='600 60px '+sans; x.fillText('בערך כמו '+o.like,W/2,1130); var pc=liftedPic(o.vol); if(pc){ var per=Math.min(5,pc.n), sz=pc.n>5?96:130, rows=Math.ceil(pc.n/per); x.save(); x.font=sz+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textAlign='center'; for(var k=0;k<pc.n;k++){ var row=Math.floor(k/per), inRow=Math.min(per,pc.n-row*per), col=k%per, gx=W/2+(col-(inRow-1)/2)*(sz+18); x.fillText(pc.e,gx,1150+sz+row*(sz+14)); } x.restore(); } }
  x.fillStyle='rgba(214,176,102,.35)'; x.fillRect(180,1500,W-360,2);
  /* 19.11.26 (אביאל, לפי סיכום האימון של המתחרים): משך האימון, בכמה תרגילים השתפרו מהפעם הקודמת, ושורת הפניה מעל התיוג */
  var dur=0, imp=0; try{ dur=WDUR_LAST||0; }catch(e){} try{ imp=(FIN_ROWS||[]).filter(function(r){ return r.v>0||(!r.v&&r.r>0); }).length; }catch(e){}
  var line=o.sets+' סטים'+(o.prs?'  ·  '+(o.prs===1?'שיא אחד':o.prs+' שיאים'):'')+(dur?'  ·  '+dur+' דק׳':'')+'  ·  אימון '+o.day, fz=46; x.fillStyle=MU; x.font='600 '+fz+'px '+sans; while(fz>30&&x.measureText(line).width>W-200){ fz-=2; x.font='600 '+fz+'px '+sans; } x.fillText(line,W/2,1568);
  if(imp){ x.fillStyle=G; x.font='700 44px '+sans; x.fillText(imp===1?'השתפרתי בתרגיל אחד מהפעם הקודמת':'השתפרתי ב-'+imp+' תרגילים מהפעם הקודמת',W/2,1634); }
  var d=new Date(); x.fillStyle=MU; x.font='600 38px '+sans; x.save(); x.direction='ltr'; x.fillText(('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear(),W/2,imp?1694:1650); x.restore();
  x.fillStyle=IV; x.font='600 36px '+sans; x.fillText('רוצים גם? דברו עם',W/2,1762);
  x.fillStyle=G; x.font='800 48px '+sans; x.save(); x.direction='ltr'; x.fillText('@avielife1',W/2,1820); x.restore();
  return c;
}
function shareStory(btn,o){
  btn.disabled=true; var old=btn.textContent; btn.textContent='מכין תמונה...';
  var ready=(document.fonts&&document.fonts.load)?Promise.all([document.fonts.load("700 100px 'Frank Ruhl Libre'"),document.fonts.load("800 40px 'Assistant'"),document.fonts.load("600 40px 'Assistant'")]).catch(function(){}):Promise.resolve();
  ready.then(function(){ var c=o&&o.canvas?o.canvas():storyCanvas(o); c.toBlob(function(b){ btn.disabled=false; btn.textContent=old; if(!b){ toast('לא הצלחנו ליצור תמונה',1); return; }
    var f; try{ f=new File([b],'aviel-workout.png',{type:'image/png'}); }catch(e){}
    var pv=function(){ var u=URL.createObjectURL(b), v=document.createElement('div'); v.className='sheet'; v.setAttribute('role','dialog'); v.setAttribute('aria-modal','true'); v.setAttribute('aria-label','תמונה לסטורי');
    v.innerHTML='<div class="sheet-in" style="text-align:center"><img src="'+u+'" alt="תמונת סיכום האימון לסטורי" style="width:62%;border-radius:14px;border:1px solid var(--line)"><div class="sub" style="margin-top:10px">לחיצה ארוכה על התמונה ← שמירה, ואז מעלים לסטורי</div><button type="button">סגירה</button></div>';
    var cl=function(){ v.remove(); URL.revokeObjectURL(u); }; v.querySelector('button').onclick=cl; v.addEventListener('click',function(e){ if(e.target===v) cl(); }); document.body.appendChild(v); };
    /* 29.11.26 (P26): השיתוף נדחה (באייפון אחרי שהלחיצה "פגה") — פותחים את התמונה לשמירה. ביטול של המתאמן — בשקט */
    if(f&&navigator.canShare&&navigator.canShare({files:[f]})){ navigator.share({files:[f]}).catch(function(er){ if(er&&er.name==='AbortError') return; toast('השיתוף לא נפתח, אפשר לשמור מכאן'); pv(); }); return; }
    pv();
  },'image/png'); });
}
/* ===== לפני ואחרי: סליידר השוואה בין התמונה הראשונה לכל תמונה אחרת ===== */
var BA_IDX=-1;
renderPhotos=function(L){ PHOTOS_L=L||[]; try{ var te=document.getElementById('todayCard'); if(te) renderExtras(te); }catch(e){} var box=$('#phBox'); if(!box) return;
  if(!L||!L.length){ box.innerHTML='<div class="sub" style="padding-top:8px">עוד אין תמונות. התמונה הראשונה היא נקודת ההתחלה, ואחרי חודש תראו כאן לפני ואחרי.</div>'; return; }
  var d=function(x){ return x.d.slice(8,10)+'/'+x.d.slice(5,7); }, h='';
  if(L.length>1&&L[L.length-1].d!==L[0].d){ var ai=(BA_IDX>0&&BA_IDX<L.length)?BA_IDX:L.length-1, f=L[0], a=L[ai]; if(a.d===f.d){ ai=L.length-1; a=L[ai]; }
    var days=Math.round((new Date(a.d+'T12:00:00')-new Date(f.d+'T12:00:00'))/864e5);
    h+='<div class="ba" style="--p:50%"><img class="ba-a" src="'+a.data+'" alt="עכשיו, '+d(a)+'"><img class="ba-b" src="'+f.data+'" alt="התחלה, '+d(f)+'"><i class="ba-l" aria-hidden="true"><b></b></i>'+
      '<span class="ba-t ba-tr">לפני · '+d(f)+'</span><span class="ba-t ba-tl">'+(ai===L.length-1?'עכשיו':'אחרי')+' · '+d(a)+'</span>'+
      '<input type="range" dir="ltr" min="0" max="100" value="50" aria-label="גוררים כדי להשוות לפני ואחרי"></div>'+
      '<div class="ba-sum">'+days+' ימים בין התמונות'+(D&&D.firstKg!=null&&D.lastKg!=null?' · <b>'+(D.lastKg-D.firstKg>0?'+':'')+(Math.round((D.lastKg-D.firstKg)*10)/10)+' ק״ג</b> מההתחלה':'')+'</div>'+
      '<div class="sub" style="font-size:12.5px;margin-top:2px">גוררים את הקו. לחיצה על תמונה למטה משווה אותה להתחלה.</div>'; }
  h+='<div class="photos">'+L.map(function(x,i){ return {x:x,i:i}; }).reverse().map(function(o){ return '<figure'+(o.i>0?' data-i="'+o.i+'" tabindex="0" role="button" aria-label="השוואת התמונה מ-'+d(o.x)+' להתחלה"':'')+(o.i===(BA_IDX>0?BA_IDX:L.length-1)&&L.length>1?' class="on"':'')+'><img src="'+o.x.data+'" alt=""><figcaption>'+d(o.x)+(o.i===0?' · התחלה':'')+'</figcaption></figure>'; }).join('')+'</div>';
  box.innerHTML=h;
  var ba=box.querySelector('.ba'); if(ba){ var r=ba.querySelector('input'); r.oninput=function(){ ba.style.setProperty('--p',r.value+'%'); }; }
  box.querySelectorAll('figure[data-i]').forEach(function(fg){ var go=function(){ BA_IDX=+fg.dataset.i; renderPhotos(L); var b2=box.querySelector('.ba'); if(b2) b2.scrollIntoView({behavior:'smooth',block:'center'}); }; fg.onclick=go; fg.onkeydown=function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); } }; });
};

/* ===== חלופות לתרגילים: חץ להחלפה, מהמאגר של אביאל, ולומד אילו חלופות בוחרים ===== */
var LIB=null, SWAP_LEARN={};
function loadLib(cb){ if(LIB){ if(cb) cb(); return; } var u=/\/beta\//.test(location.pathname)?'../data/exercise-library.json':(location.pathname.replace(/[^\/]*$/,'')+'data/exercise-library.json').replace(/^\/(?!aviel-app)/,'/aviel-app/'); fetch(u,{cache:'no-cache'}).then(function(r){ return r.json(); }).then(function(d){ LIB=d; if(cb) cb(); }).catch(function(){ if(cb) cb(); }); } /* חלופות: נטען גם מקישור קצר, ובלחיצה אם עוד לא נטען */
try{ loadLib(); }catch(e){}
function swapStore(){ var m=ls('aviel_swaps',{}); return {day:(m.day&&m.day.d===TODAY)?m.day.m:{}, perm:m.perm||{}}; }
function swapSave(day,perm){ lsSet('aviel_swaps',{day:{d:TODAY,m:day},perm:perm}); }
function applySwaps(d){ if(!d||!d.ex) return d; var st=swapStore();
  return {title:d.title, ex:d.ex.map(function(e){ var alt=st.day[e.ex]||st.perm[e.ex]; if(!alt) return e; var c={}; for(var k in e) c[k]=e[k]; c.ex=alt; c._orig=e.ex; c._perm=!!st.perm[e.ex]&&!st.day[e.ex]; c.note=''; return c; })}; }
/* 13.11.26 (אביאל): אותו תרגיל לא מופיע פעמיים באותו אימון. אם החלפה הייתה יוצרת כפילות (למשל כפיפת ברכיים שהוחלפה ל-RDL כשכבר יש RDL), החלפה כזאת לא חלה */
var _applySwapsDd=applySwaps; applySwaps=function(d){ var r=_applySwapsDd.apply(this,arguments); try{ if(!r||!r.ex||!d||!d.ex||r===d) return r; var taken={}; r.ex.forEach(function(e){ if(!e._orig) taken[e.ex]=1; });
  r.ex=r.ex.map(function(e,i){ if(!e._orig) return e; if(taken[e.ex]){ taken[d.ex[i].ex]=1; return d.ex[i]; } taken[e.ex]=1; return e; }); }catch(er){} return r; };
var GRP=[[/בטן|פלאנק|כפיפות בטן/,'בטן'],[/תאומים|עקבים/,'תאומים'],[/המסטרינג|כפיפת ברך|דדליפט רומני|RDL/,'המסטרינג'],[/ישבן|היפ.?(טראסט|תראסט)|גלוט|קיק.?ב|מרחיק|הרחקת ירך|פתיחת/,'ישבן'],[/ארבע ראשי|סקוואט|לג.?פרס|פשיטת ברך|לאנג|מקרב|קירוב ירך|סגירת רגליים/,'ארבע ראשי'],[/יד אחורית|פשיטת מרפק|טרייספס|דיפס/,'יד אחורית'],[/יד קדמית|כפיפת מרפק|בייספס|פטיש/,'יד קדמית'],[/כתף|הרחקת כתפ|פייס|פרפר הפוך|לחיצת כתפ/,'כתפיים'],[/גב|רחב|חתירה|מתח|פולי|פול/,'גב'],[/חזה|לחיצת חזה|פרפר|מקבילים|שכיבות/,'חזה']];
function grpOf(e){ var t=(e.mu||'')+' '+e.ex; for(var i=0;i<GRP.length;i++) if(GRP[i][0].test(t)) return GRP[i][1]; return ''; }
function toks(s){ return String(s).replace(/[()\-–,]/g,' ').split(/\s+/).filter(function(w){ return w.length>=3&&!/^(עם|על|בכבל|במכונה|ביד)$/.test(w); }); }
/* חלופות רלוונטיות בלבד (28.10.26, אביאל): לא רק אותו שריר, אלא אותה תנועה — לחיצה מול לחיצה, חתירה מול חתירה, הרחקה מול הרחקה */
var PAT=[['חזה','לחיצה',/לחיצת חזה|לחיצה.*(שיפוע|חזה)|בנץ|bench|שכיבות|מקבילים|dips/i],['חזה','פרפר',/פרפר(?! הפוך)|קרוס|crossover|cross|פלאי|צלב|fly/i],
 ['גב','אנכי',/פולי עליון|מתח|pull.?down|pull.?up|פולאובר|פול אובר|chin/i],['גב','אופקי',/חתיר|row|תי.?בר|t.?bar/i],
 ['כתפיים','לחיצה',/לחיצ(ת|ה).*כתפ|לחיצה צבאית|ארנולד|overhead|shoulder press/i],['כתפיים','צד',/הרחק(ת|ות|ה).*(כתפ|צד)|הרמ(ות|ת) צד|הרחקה (בכבל|במשקולת|במכונה)|lateral/i],['כתפיים','אחורית',/פרפר הפוך|פייס|face|אחורית|reverse|rear/i],['כתפיים','קדמית',/הרמ(ות|ה) קדמי|front raise/i],
 ['ארבע ראשי','סקוואט',/סקוואט|squat|לג.?פרס|leg press|האק|hack/i],['ארבע ראשי','לאנג',/לאנג|lunge|בולגרי|bulgarian|מכרע|סטפ|step|עלייה על/i],['ארבע ראשי','פשיטה',/פשיטת ברך|leg ext/i],['ארבע ראשי','מקרב',/מקרב|קירוב ירך|סגירת רגליים|adduct/i],
 ['המסטרינג','כפיפה',/כפיפת ברך|leg curl/i],['המסטרינג','ציר',/דדליפט|deadlift|RDL|סטיף|stiff|גוד מורנינג|good morning|הינג/i],
 ['ישבן','גשר',/היפ.?(טראסט|תראסט)|hip thrust|גשר|bridge/i],['ישבן','הרחקה',/הרחק(ת|ות) ירך|מרחיק|פתיחת|abduct/i],['ישבן','קיק',/קיק.?ב|kick|בעיט/i]];
function patOf(name,g){ for(var i=0;i<PAT.length;i++) if(PAT[i][0]===g&&PAT[i][2].test(name)) return PAT[i][1]; return ''; }
function altsFor(e){ if(!LIB) return []; var orig=e._orig||e.ex, g=grpOf({mu:e.mu,ex:orig}); if(!g) return []; var pt=patOf(orig,g), pool=LIB.filter(function(x){ return x[0]===g; }), same=pt?pool.filter(function(x){ return patOf(x[2],g)===pt; }):[]; if(same.length>=2) pool=same; else if(pt) pool=pool.filter(function(x){ var q=patOf(x[2],g); return !q||q===pt; });
  var sub=(e.mu||'').trim(), ot=toks(orig), learnG=(P&&P.swaps&&P.swaps[orig])||{}, learnL=(ls('aviel_swap_learn',{})[orig])||{};
  var seen={}; seen[orig]=1;
  return pool.filter(function(x){ return !seen[x[2]]&&(seen[x[2]]=1); }).map(function(x){ var sc=0, nt=toks(x[2]);
      ot.forEach(function(w){ if(nt.indexOf(w)>=0) sc+=2; }); if(x[6]==='a') sc+=3; if(sub&&x[1]&&sub.indexOf(x[1])>=0) sc+=2; sc+=(+learnG[x[2]]||0)*3+(+learnL[x[2]]||0)*4;
      return {n:x[2],s:x[3],r:x[4],sc:sc,pop:(+learnG[x[2]]||0)+(+learnL[x[2]]||0)}; })
    .sort(function(a,b){ return b.sc-a.sc; }).slice(0,8); }
function openSwap(i,e){ var box=document.getElementById('swb'+i); if(!box) return; if(!box.hidden){ box.hidden=true; return; }
  if(!LIB){ box.hidden=false; box.innerHTML='<div class="exnote">טוען חלופות…</div>'; loadLib(function(){ box.hidden=true; if(LIB) openSwap(i,e); else box.hidden=false, box.innerHTML='<div class="exnote">אין חיבור כרגע. נסו שוב בעוד רגע</div>'; }); return; }
  var L=altsFor(e); if(!L.length){ box.hidden=false; box.innerHTML='<div class="exnote">אין חלופות במאגר לתרגיל הזה.</div>'; return; }
  var k=0, draw=function(){ var a=L[k]; /* 2.11.26: גלריה כמו בתפריט — מחליקים, לוחצים על החלופה, ואז "להיום" או "קבוע" */
    box.innerHTML='<div class="mgal swgal">'+L.map(function(x,i){ var im=typeof exImgFor==='function'?exImgFor(x.n):''; if(im&&!/^(https?:|data:)/.test(im)) im=(EXIMG&&EXIMG.base?EXIMG.base:'')+im+'/0.jpg'; return '<button type="button" class="mgc'+(i===k?' on':'')+'" data-k="'+i+'">'+(im?'<img src="'+esc(im)+'" alt="" loading="lazy" style="width:44px;height:44px;border-radius:10px;object-fit:cover;background:#fff">':'')+'<span class="mgk" aria-hidden="true">✓</span><span class="mgt">'+esc(x.n)+'</span><small>'+(x.s&&x.r?esc(x.s)+'×'+esc(x.r):'')+(x.pop?(x.s&&x.r?' · ':'')+'נבחר '+x.pop+' פעמים':'')+'</small></button>'; }).join('')+'</div><div class="swact"><button type="button" data-pick="day">להיום: '+esc(a.n)+'</button><button type="button" class="ghost" data-pick="perm">קבוע</button></div>';
    box.querySelectorAll('.swgal .mgc').forEach(function(b){ b.onclick=function(){ k=+b.dataset.k; var sl=box.querySelector('.swgal').scrollLeft; draw(); box.querySelector('.swgal').scrollLeft=sl; }; });
    box.querySelectorAll('[data-pick]').forEach(function(b){ b.onclick=function(){ var orig=e._orig||e.ex, st=swapStore(); if(b.dataset.pick==='perm'){ st.perm[orig]=a.n; delete st.day[orig]; } else st.day[orig]=a.n; swapSave(st.day,st.perm);
      var lr=ls('aviel_swap_learn',{}); lr[orig]=lr[orig]||{}; lr[orig][a.n]=(lr[orig][a.n]||0)+1; lsSet('aviel_swap_learn',lr);
      try{ api('swap',{orig:orig,alt:a.n,perm:b.dataset.pick==='perm'?1:0}).catch(function(){}); }catch(er){}
      toast(b.dataset.pick==='perm'?'הוחלף קבוע: '+a.n:'להיום: '+a.n); var y=window.scrollY; renderTrain(); window.scrollTo(0,y); }; }); };
  box.hidden=false; draw(); }
document.addEventListener('click',function(ev){ var b=ev.target.closest('.swapbtn'); if(b){ var days=(P.program.blocks||[]).filter(function(x){ return x.ex&&x.ex.length; }), d=applySwaps(days[DAY]); openSwap(+b.dataset.sw,d.ex[+b.dataset.sw]); return; }
  var u=ev.target.closest('[data-unsw]'); if(u){ var st=swapStore(), o=u.dataset.unsw; delete st.day[o]; delete st.perm[o]; swapSave(st.day,st.perm); toast('חזרנו לתרגיל המקורי'); var y=window.scrollY; renderTrain(); window.scrollTo(0,y); } });

/* ===== תפריט: חץ בין האפשרויות, והאפשרויות שבוחרים הכי הרבה עולות ראשונות ===== */
var MSEL={}, MOPEN={};
function menuCarousel(o,key,lis,pick){
  var learn=(ls('aviel_menu_learn',{})[key])||{}, txt=[].map.call(lis,function(li){ return li.textContent.replace(/^✓\s*/,''); });
  var order=txt.map(function(x,i){ return i; }).sort(function(a,b){ return (learn[txt[b]]||0)-(learn[txt[a]]||0)||a-b; });
  if(MSEL[key]==null||MSEL[key]>=order.length) MSEL[key]=pick[key]!=null?pick[key]:order[0];
  var k=Math.max(0,order.indexOf(MSEL[key])), idx=order[k], on=pick[key]===idx, n=learn[txt[idx]]||0;
  o.classList.add('car'); o.classList.toggle('open',!!MOPEN[key]); var old=o.querySelector('.mcar'); if(old) old.remove(); var oa=o.querySelector('.mall'); if(oa) oa.remove();
  var hd=o.querySelector('b');
  hd.insertAdjacentHTML('afterend','<div class="mcar"><button type="button" class="swarr" data-d="-1" aria-label="האפשרות הקודמת">'+IC_GO+'</button><button type="button" class="mcur'+(on?' picked':'')+'" aria-pressed="'+on+'">'+esc(txt[idx])+'<small>'+(on?'✓ זה מה שאכלתי':(k+1)+' מתוך '+order.length+(n?' · בחרת '+n+' פעמים':''))+'</small></button><button type="button" class="swarr prev" data-d="1" aria-label="האפשרות הבאה">'+IC_GO+'</button></div>');
  o.querySelector('.swaphint').insertAdjacentHTML('beforebegin','<button type="button" class="mall">'+(o.classList.contains('open')?'הסתרת הרשימה':'כל '+order.length+' האפשרויות')+'</button>');
  o.querySelectorAll('.mcar .swarr').forEach(function(b){ b.onclick=function(){ MSEL[key]=order[(k+(+b.dataset.d)+order.length)%order.length]; renderMenu(); }; });
  o.querySelector('.mcur').onclick=function(){ var p2=ls('aviel_pick_'+TODAY,{}), L=ls('aviel_menu_learn',{});
    if(p2[key]===idx) delete p2[key]; else { p2[key]=idx; L[key]=L[key]||{}; L[key][txt[idx]]=(L[key][txt[idx]]||0)+1; lsSet('aviel_menu_learn',L); }
    lsSet('aviel_pick_'+TODAY,p2); renderMenu(); };
  o.querySelector('.mall').onclick=function(){ MOPEN[key]=!MOPEN[key]; renderMenu(); };
}

/* ===== הודעה מאביאל (טקסט או קולית) — מופיעה בראש "היום שלך" ===== */
var INBOX=null, INBOX_TRIED=false, VOICE=null;
var IC_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>', IC_PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
function inboxHtml(){ if(!INBOX||!INBOX.at) return ''; var age=(Date.now()-Date.parse(INBOX.at))/864e5; if(isNaN(age)||age>10) return ''; if(ls('aviel_inbox_seen','')===INBOX.at) return '';
  var when=age<1?'היום':age<2?'אתמול':'לפני '+Math.round(age)+' ימים';
  return '<div class="inbox"><div class="row"><b>'+esc(INBOX.title||'הודעה מאביאל')+'</b><small>'+when+'</small></div>'+(INBOX.body?'<p>'+esc(INBOX.body)+'</p>':'')+(INBOX.voice?'<button type="button" class="vplay" id="vPlay">'+IC_PLAY+'<span>השמעה</span></button>':'')+'<button type="button" class="linkbtn" id="inboxX">קראתי</button></div>'; }
function wireInbox(el){ var x=el.querySelector('#inboxX'); if(x) x.onclick=function(){ lsSet('aviel_inbox_seen',INBOX.at); if(VOICE){ VOICE.pause(); VOICE=null; } renderTodayCard(); };
  var p=el.querySelector('#vPlay'); if(!p) return;
  p.onclick=function(){ if(VOICE&&!VOICE.paused){ VOICE.pause(); p.innerHTML=IC_PLAY+'<span>השמעה</span>'; return; }
    if(VOICE){ VOICE.play(); p.innerHTML=IC_PAUSE+'<span>עצירה</span>'; return; }
    p.disabled=true; p.innerHTML=IC_PLAY+'<span>טוען…</span>';
    api('voice',{}).then(function(r){ p.disabled=false; if(!r||!r.b64){ toast('ההודעה הקולית לא נמצאה',1); p.innerHTML=IC_PLAY+'<span>השמעה</span>'; return; }
      VOICE=new Audio('data:'+(r.mime||'audio/mp4')+';base64,'+r.b64); VOICE.onended=function(){ p.innerHTML=IC_PLAY+'<span>שוב</span>'; }; VOICE.onerror=function(){ toast('הטלפון לא מצליח לנגן את ההקלטה',1); p.innerHTML=IC_PLAY+'<span>השמעה</span>'; };
      VOICE.play().then(function(){ p.innerHTML=IC_PAUSE+'<span>עצירה</span>'; }).catch(function(){ p.innerHTML=IC_PLAY+'<span>השמעה</span>'; }); })
    .catch(function(e){ p.disabled=false; toast(e.message||'לא נטען',1); p.innerHTML=IC_PLAY+'<span>השמעה</span>'; }); }; }

/* ===== בדיקת טכניקה: סרטון קצר מכרטיס התרגיל → לאביאל, והוא עונה בהודעה קולית ===== */
var TECH_IN=null, TECH_EX='';
function techInput(){ if(TECH_IN) return TECH_IN; TECH_IN=document.createElement('input'); TECH_IN.type='file'; TECH_IN.accept='video/*'; TECH_IN.setAttribute('capture','environment'); TECH_IN.hidden=true; document.body.appendChild(TECH_IN);
  TECH_IN.addEventListener('change',function(){ var f=TECH_IN.files&&TECH_IN.files[0]; TECH_IN.value=''; if(!f) return;
    if(f.size>30e6){ toast('הסרטון גדול מדי. מספיקות 2–3 חזרות (עד 30MB)',1); return; }
    /* 28.10.26 (אביאל): הסרטון יוצא אליו בוואטסאפ. שיתוף קבצים דורש לחיצה, אז קודם חלון קטן עם כפתור */
    var fl=null; try{ fl=new File([f],'טכניקה.'+((f.type.split('/')[1]||'mp4').replace('quicktime','mov')),{type:f.type||'video/mp4'}); }catch(er){}
    if(false&&fl&&navigator.canShare&&navigator.canShare({files:[fl]})){ /* 30.10.26: הסרטון עולה לשרת לניתוח (ולא דרך שיתוף לוואטסאפ) */ var ov=document.createElement('div'); ov.className='msov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','שליחת סרטון טכניקה');
      ov.innerHTML='<div class="msbox"><h2>הסרטון מוכן</h2><p class="sub">'+esc(TECH_EX)+'</p><button type="button" id="tvWa">שליחה לאביאל בוואטסאפ</button><button type="button" class="ghost" id="tvX">ביטול</button><p class="sub" style="font-size:13px">נפתח חלון שיתוף, בוחרים וואטסאפ ואת השיחה עם אביאל.</p></div>';
      document.body.appendChild(ov); var cl=function(){ ov.remove(); }; ov.querySelector('#tvX').onclick=cl;
      ov.querySelector('#tvWa').onclick=function(){ navigator.share({files:[fl],text:'אביאל, בדיקת טכניקה: '+TECH_EX}).then(function(){ cl(); toast('נשלח'); }).catch(function(er){ if(er&&er.name==='AbortError') return; cl(); toast('השיתוף לא נפתח. שולחים את הסרטון מהגלריה בוואטסאפ',1); }); }; return; }
    toast('מעלה את הסרטון לאביאל… אפשר להמשיך באימון');
    var fr=new FileReader(); fr.onload=function(){ fetch(API,{method:'POST',body:JSON.stringify({api:'techvid',t:T,p:{ex:TECH_EX,video:fr.result,mime:f.type}})}).then(function(r){ return r.json(); })
      .then(function(j){ if(!j.ok) throw new Error(j.error||'לא נשלח'); toast('הסרטון אצל אביאל. התשובה הקולית שלו תגיע לכאן, לאפליקציה'); })
      .catch(function(e){ toast(e.message||'הסרטון לא נשלח, נסו שוב עם וויפיי',1); }); }; fr.readAsDataURL(f); });
  return TECH_IN; }
document.addEventListener('click',function(ev){ var b=ev.target.closest('[data-tech]'); if(!b) return; var days=(P.program.blocks||[]).filter(function(x){ return x.ex&&x.ex.length; }), d=applySwaps(days[DAY]), e=d.ex[+b.dataset.tech]; TECH_EX=e?e.ex:''; techInput().click(); });

/* 29.11.26 (P25): כאן היה "מה חדש באפליקציה" (whatsNewHtml) — אף אחד לא קרא לו. הוסר */
/* ===== השבוע שלך: סיכום קצר מהנתונים שכבר יש בטלפון ===== */
function weekKeys(){ var ws=weekStart(), out=[]; for(var i=0;i<7;i++){ var d=new Date(ws.getTime()+i*864e5); var k=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); if(k>TODAY) break; out.push(k); } return out; }
function recapHtml(){ var d=D||{}, wk=d.week||[], keys=weekKeys(), ws=weekStart().getTime(), p=P&&P.program, days=p&&p.blocks?p.blocks.filter(function(b){ return b.ex&&b.ex.length; }).length:0;
  var weighs=wk.filter(function(x){ return x.kg!=null&&new Date(x.d+'T12:00:00').getTime()>=ws; }).length;
  var trains=Object.keys(doneMap()).length, hb=ls('aviel_habits',{}), hdays=keys.filter(function(k){ return hb[k]&&Object.keys(hb[k]).length>=HABITS.length; }).length;
  var fdays=keys.filter(function(k){ return (ls('aviel_ate_'+k,[])||[]).length||Object.keys(ls('aviel_ate_logged_'+k,{})).length||(k===TODAY&&typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY&&(FDAY.items||[]).length); }).length;
  var best=null; Object.keys((P&&P.lifts)||{}).forEach(function(ex){ (P.lifts[ex].hist||[]).forEach(function(h){ if(h.d>=keys[0]&&h.kg>=P.lifts[ex].best&&(!best||h.kg>best.kg)) best={ex:ex,kg:h.kg}; }); });
  var steps=wk.filter(function(x){ return x.steps!=null&&new Date(x.d+'T12:00:00').getTime()>=ws; }).map(function(x){ return x.steps; }), sAvg=steps.length?Math.round(steps.reduce(function(a,b){ return a+b; },0)/steps.length):null;
  var wv=wkWater(keys), vt=wkVit(keys); /* 28.10.26: במקום הרגלים — ימי יעד מים וימי תוספים */
  var goals=[{t:'שקילות',n:weighs,g:7},{t:'ימי תפריט או יומן',n:fdays,g:7},{t:'ימי יעד מים',n:wv,g:7}]; if(vt!=null) goals.push({t:'ימי תוספים מלאים',n:vt,g:7}); if(days) goals.unshift({t:'אימונים',n:trains,g:days});
  if(!days&&!weighs&&!fdays&&!wv) return '';
  var done=goals.filter(function(g){ return g.n>=g.g; }).length, left=7-keys.length;
  return '<div class="recap"><div class="row"><b>היעדים של השבוע</b><small>'+(left>0?'עוד '+left+' ימים':'היום האחרון')+'</small></div><div class="goals">'+goals.map(function(g){ var pc=Math.min(100,Math.round(g.n/g.g*100)), ok=g.n>=g.g; return '<div class="goal'+(ok?' ok':'')+'"><div class="row"><span>'+g.t+'</span><b class="num">'+g.n+'/'+g.g+'</b></div><div class="tdbar"><i style="width:'+pc+'%"></i></div></div>'; }).join('')+'</div>'+
    (done===goals.length?(window.PERF_GOALS=goals,'<div class="rbest">סגרת את כל היעדים של השבוע. ככה נראית התמדה.</div><button type="button" class="installbtn" id="perfShare" onclick="perfShare(this)">שבוע מושלם: תמונה לסטורי</button>'):best?'<div class="rbest">שיא חדש השבוע: <b>'+esc(best.ex)+'</b> · '+best.kg+' ק״ג</div>':'')+(sAvg!=null?'<div class="swaphint">צעדים: '+sAvg.toLocaleString('he-IL')+' ליום בממוצע</div>':'')+'</div>'; }
/* ===== אתגר צעדים שבועי: מי הולך הכי הרבה (שמות פרטיים בלבד) ===== */
var BOARD=null, BOARD_TRIED=false;
function boardHtml(){ if(!BOARD||!BOARD.list||!BOARD.list.length) return ''; var L=BOARD.list, n=L.length, rk=BOARD.rank, mine=BOARD.mine||0, top=L[0].avg||1, t3=L[Math.min(2,n-1)].avg, f=function(v){ return (+v||0).toLocaleString('he-IL'); };
  /* 28.10.26 (אביאל): בלי שמות. טופ 3 תמיד, המקום שלי, וכמה חסר לטופ 3 */
  var row=function(i,v,me){ return '<div class="brow'+(me?' me':'')+'"><span class="bn num">'+(i+1)+'</span><span class="bname">'+(me?'אני':'מתאמן/ת')+'<i class="bbar"><i style="width:'+Math.max(4,Math.round(v/top*100))+'%"></i></i></span><span class="num">'+f(v)+'</span></div>'; };
  var h='<div class="board"><div class="row"><b>אתגר הצעדים השבועי</b><small>ממוצע ליום, '+n+' משתתפים</small></div>'+L.slice(0,3).map(function(x,i){ return row(i,x.avg,rk===i+1); }).join('');
  if(rk&&rk>3) h+='<div class="bgap">⋯</div>'+row(rk-1,mine,true);
  h+='<div class="swaphint">'+(!rk?'רושמים צעדים השבוע ונכנסים לטבלה.':rk<=3?'את/ה בטופ 3 השבוע. שומרים על זה עד שבת.':'עוד '+f(Math.max(0,t3-mine+1))+' צעדים ביום בממוצע, ואת/ה בטופ 3.')+'</div></div>';
  return h; }
function boardHtmlOld(){ var me='';
  return '<div class="board"><div class="row"><b>אתגר הצעדים השבועי</b><small>ממוצע ליום</small></div>'+BOARD.list.slice(0,5).map(function(x,i){ return '<div class="brow'+(x.n===me?' me':'')+'"><span class="bn num">'+(i+1)+'</span><span class="bname">'+esc(x.n)+(x.n===me?' (אני)':'')+'</span><span class="num">'+x.avg.toLocaleString('he-IL')+'</span></div>'; }).join('')+(BOARD.rank&&BOARD.rank>5?'<div class="brow me"><span class="bn num">'+BOARD.rank+'</span><span class="bname">'+esc(me)+' (אני)</span><span class="num">'+(BOARD.mine||0).toLocaleString('he-IL')+'</span></div>':'')+'<div class="swaphint">מתעדכן כל שעה מהצעדים שכולם רושמים. כל מי שמסיים את השבוע עם 7 ימי רישום מקבל ממני כבוד.</div></div>'; }
function renderExtras(el){ var x=document.getElementById('extras'), wf=document.getElementById('wForm'), wc=wf&&wf.closest('.card'), at=wc||el;
  if(!x){ x=document.createElement('div'); x.id='extras'; } if(x.previousSibling!==at) at.parentNode.insertBefore(x,at.nextSibling);
  var x2=document.getElementById('extras2'); if(!x2){ x2=document.createElement('div'); x2.id='extras2'; } if(x2.parentNode!==at.parentNode||x2.nextSibling) at.parentNode.appendChild(x2);
  /* למעלה: רק מה שדורש פעולה עכשיו. השקילה מעליהם. למטה: שבועי, אתגר, מדריכים ושאלה */
  x.innerHTML=videoMeetHtml()+payHtml()+guideSentHtml()+ctasksHtml()+firstWeekHtml()+consentHtml()+monthlyHtml()+bloodHtml()+suppHtml()+photoDueHtml()+reportHtml();
  x2.innerHTML=recapHtml()+boardHtml(); guidesHtml(); /* 28.10.26: שאלה לאביאל הוסרה (וואטסאפ), המדריכים בלשונית משלהם */
  wireMonthly(x); wireCtasks(x);
  wireBlood(x); var sx=x.querySelector('#suppX'); if(sx) sx.onclick=function(){ lsSet('aviel_supp_seen',INBOX.supp.at); renderExtras(document.getElementById('todayCard')); };
  /* 22.11.26 (אביאל): התוספים נכנסים לסימון היומי רק אחרי "קיבלתי" */
  var sg=x.querySelector('#suppGot'); if(sg) sg.onclick=function(){ sg.disabled=true; sg.textContent='רגע...'; api('suppgot',{}).then(function(){ INBOX.supp.got=new Date().toISOString(); lsSet('aviel_supp_seen',INBOX.supp.at); toast('מעולה. התוספים נכנסו לסימון היומי'); renderExtras(document.getElementById('todayCard')); }).catch(function(){ sg.disabled=false; sg.textContent='קיבלתי את התוספים'; toast('לא הצלחתי לשמור, נסו שוב',1); }); };
  if(!BOARD_TRIED&&typeof api==='function'){ BOARD_TRIED=true; api('board',{}).then(function(r){ BOARD=r; renderExtras(el); }).catch(function(){}); } }

/* ===== נגישות: גודל טקסט (רגיל / גדול / גדול מאוד), נשמר במכשיר ===== */
var A11Y_SIZES=[1,1.12,1.25];
function a11yApply(){ var i=+ls('aviel_textsize',0)||0; document.documentElement.style.setProperty('--zoom',A11Y_SIZES[i]); document.documentElement.classList.toggle('bigtxt',i>0); var b=document.getElementById('txtBtn'); if(b){ b.setAttribute('aria-label','גודל טקסט: '+['רגיל','גדול','גדול מאוד'][i]+'. לחיצה מגדילה'); b.dataset.s=i; } }
(function(){ var top=document.querySelector('.topr'); if(top&&!document.getElementById('txtBtn')){ var b=document.createElement('button'); b.type='button'; b.className='thbtn txtbtn'; b.id='txtBtn'; b.innerHTML='<span aria-hidden="true">א<small>א</small></span>'; b.onclick=function(){ var i=((+ls('aviel_textsize',0)||0)+1)%A11Y_SIZES.length; lsSet('aviel_textsize',i); a11yApply(); toast(['טקסט רגיל','טקסט גדול','טקסט גדול מאוד'][i]); }; top.insertBefore(b,top.firstChild); } a11yApply(); })();

/* ===== "אכלתי" בתפריט רושם את ערכי הארוחה ביומן האוכל (כמו ב-MyFitnessPal, בלי להקליד) ===== */
function mealVals(b){ var out=null; (b.lines||[]).forEach(function(l){ if(!/^(ערכים ממוצעים|ערכי הארוחה)/.test(l)) return; var o={}, re=/כ-?\s*([\d.,]+)\s*(קלוריות|גרם חלבון|גרם פחמימ\S*|גרם שומן)/g, mm; while((mm=re.exec(l))){ var n=+mm[1].replace(/,/g,''); if(/קלור/.test(mm[2])) o.k=n; else if(/חלבון/.test(mm[2])) o.p=n; else if(/פחמ/.test(mm[2])) o.c=n; else o.fat=n; } if(o.k) out=o; }); return out; }
function wireAteLog(M){ if(!M||!M.blocks) return; var logged=ls('aviel_ate_logged_'+TODAY,{});
  document.querySelectorAll('#menuBox .ate').forEach(function(btn){ var title=btn.dataset.meal, b=M.blocks.filter(function(x){ return x.title===title; })[0], vals=b&&mealVals(b); if(!vals) return;
    btn.addEventListener('click',function(){ var tag=title+' (מהתפריט)';
      if(btn.getAttribute('aria-pressed')==='true'){ var it=(typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY&&FDAY.items||[]).filter(function(x){ return x.f===tag&&!x._p; }).pop(); delete logged[title]; lsSet('aviel_ate_logged_'+TODAY,logged);
        if(it) api('fooddel',{row:it.row,f:it.f,d:FDAY.d}).then(function(r){ FDAY=r; if(typeof renderFood==='function') renderFood(); }).catch(function(){}); return; } /* ביטול "אכלתי" מוריד גם מהיומן */
      if(logged[title]&&typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY&&!(FDAY.items||[]).some(function(x){ return x.f===tag; })) delete logged[title]; /* נמחק ביומן → אפשר לרשום שוב */
      if(logged[title]) return; logged[title]=1; lsSet('aviel_ate_logged_'+TODAY,logged);
      var ml=/בוקר/.test(title)?'בוקר':/צהר/.test(title)?'צהריים':/ערב|לילה/.test(title)?'ערב':'ביניים';
      api('food',{f:title+' (מהתפריט)',g:0,k:vals.k,p:vals.p||0,c:vals.c||0,fat:vals.fat||0,m:ml}).then(function(r){ FDAY=r; toast('נרשם ביומן: '+vals.k+' קק״ל'); if(typeof renderFood==='function') renderFood(); }).catch(function(e){ delete logged[title]; lsSet('aviel_ate_logged_'+TODAY,logged); var a2=ls('aviel_ate_'+TODAY,[]), j=a2.indexOf(title); if(j>=0){ a2.splice(j,1); lsSet('aviel_ate_'+TODAY,a2); } toast((e&&e.message)||'לא נרשם, נסו שוב',1); try{ renderMenu(); }catch(er){} }); },true); }); } /* לא נרשם → הסימון יורד, כדי שלא ייראה כאילו נרשם */

/* ===== השוואה לעצמה: כמה עלית בתרגיל מאז ההתחלה / לפני 4 שבועות ===== */
function growthLine(L){ if(!L||!L.hist||L.hist.length<2) return ''; var h=L.hist.filter(function(x){ return x.d&&x.d<TODAY; }); if(!h.length) return '';
  var lastD=h[h.length-1].d, now=Math.max.apply(null,h.filter(function(x){ return x.d===lastD; }).map(function(x){ return x.kg; }));
  var cut=new Date(); cut.setDate(cut.getDate()-28); var ck=cut.getFullYear()+'-'+('0'+(cut.getMonth()+1)).slice(-2)+'-'+('0'+cut.getDate()).slice(-2);
  var old=h.filter(function(x){ return x.d<=ck; }), base=old.length?old[old.length-1]:(L.first&&L.first.d&&L.first.d<lastD?L.first:null); if(!base) return '';
  var baseKg=old.length?Math.max.apply(null,old.filter(function(x){ return x.d===base.d; }).map(function(x){ return x.kg; })):base.kg, diff=Math.round((now-baseKg)*100)/100; if(diff<=0) return '';
  var pc=baseKg>0?Math.round(diff/baseKg*100):0;
  return '<div class="grow">'+IC_UP+'<span>'+(old.length?'לפני 4 שבועות':'בהתחלה ('+base.d.slice(8,10)+'/'+base.d.slice(5,7)+')')+' הרמת <bdi dir="ltr">'+baseKg+'</bdi>, היום <bdi dir="ltr">'+now+'</bdi> ק״ג <b>+'+diff+(pc?' ('+pc+'%)':'')+'</b></span></div>'; }

/* ===== הדוח החודשי: קישור מופיע בבית כשאביאל מכין אותו (עד 45 יום) ===== */
var REPORT=null;
function reportHtml(){ var rp=REPORT||(INBOX&&INBOX.report); if(!rp||!rp.at) return ''; var age=(Date.now()-Date.parse(rp.at))/864e5; if(isNaN(age)||age>45) return '';
  return '<a class="news report" href="report.html?t='+encodeURIComponent(T)+'" target="_blank" rel="noopener"><div class="row"><b>הדוח החודשי שלך מוכן</b><small>'+esc(rp.m||'')+'</small></div><p>משקל, היקפים, שיאי כוח, התמדה, וכמה מילים ממני. פותחים ומתגאים.</p></a>'; }

/* 29.11.26 (P25): כאן היה "אוכלים בחוץ היום?" בתפריט — כבוי מאז 30.10 (renderEatOut חזר מיד). הוסר */

/* ===== בדיקות דם: בתחילת הליווי שולחים קובץ (PDF/צילום) ואפשר להקליד ערכים; הניתוח וההמלצות חוזרים לכאן ===== */
var BLOOD_M=[['vitd','ויטמין D'],['b12','B12'],['ferritin','פריטין'],['hb','המוגלובין'],['iron','ברזל'],['folate','חומצה פולית'],['mg','מגנזיום'],['tsh','TSH'],['glucose','גלוקוז בצום'],['hba1c','HbA1c'],['ldl','LDL'],['hdl','HDL'],['trig','טריגליצרידים'],['crp','CRP'],['alt','ALT'],['creat','קריאטינין']];
var BLOOD_OPEN=false;
function bloodHtml(){ var bl=INBOX&&INBOX.blood;
  if(bl&&bl.text){ if(ls('aviel_blood_seen','')===bl.at) return ''; return '<div class="news blood"><div class="row"><b>ניתוח בדיקות הדם שלך</b><button type="button" class="linkbtn" id="bloodX">קראתי</button></div>'+(bl.flags||[]).filter(function(f){ return f.st!=='ok'; }).map(function(f){ return '<span class="bflag '+f.st+'">'+esc(f.t)+' '+f.v+'</span>'; }).join(' ')+'<p style="white-space:pre-wrap">'+esc(bl.text)+'</p></div>'; }
  if(bl&&bl.at) return '<div class="news blood"><div class="row"><b>בדיקות הדם התקבלו</b></div><p>הקובץ אצל אביאל. הניתוח וההמלצות יופיעו כאן.</p></div>';
  var bsk=+ls('aviel_blood_skip','0')||0; if(bsk>1e12&&Date.now()<bsk) return ''; /* 22.11.26 אביאל: "שיחפור כל 4 ימים" — דילוג רק ל-4 ימים, לא לתמיד (ה-'1' הישן = נגמר) */ if(typeof D!=='undefined'&&D&&D.feat&&D.feat.vit===false) return ''; /* 17.11.26: בלי ויטמינים = בלי בדיקות דם (עומר) */
  return '<div class="news blood"><div class="row"><b>בדיקות דם</b><small>חובה, פעם אחת בתחילת הליווי</small></div><p>שולחים את בדיקות הדם האחרונות (צילום או PDF). המערכת קוראת את הערכים ומחזירה תוך רגע: מה חסר, מה לבדוק אצל הרופא, ואילו תוספים באמת שווים לך.</p><div class="kv"><label class="vplay" for="bloodIn" style="cursor:pointer">שליחת קובץ</label><input type="file" id="bloodIn" accept="image/*,application/pdf" hidden><button type="button" class="linkbtn" id="bloodSkip">אין לי עכשיו, להזכיר בעוד 4 ימים</button></div>'+(BLOOD_OPEN?'<form id="bloodForm" class="bform">'+BLOOD_M.map(function(m){ return '<label><span>'+esc(m[1])+'</span><input inputmode="decimal" name="'+m[0]+'" placeholder="–"></label>'; }).join('')+'<button type="submit">שליחה לניתוח</button><small>ממלאים רק מה שיש. הניתוח הוא מידע כללי ולא ייעוץ רפואי.</small></form>':'')+'</div>'; }
function wireBlood(x){ var inp=x.querySelector('#bloodIn'); if(inp) inp.onchange=function(){ var f=inp.files&&inp.files[0]; inp.value=''; if(!f) return; if(f.size>8e6){ toast('הקובץ גדול מדי (עד 8MB)',1); return; } toast('שולח את הבדיקות לאביאל…');
    var send=function(dataUrl,mime){ fetch(API,{method:'POST',body:JSON.stringify({api:'blood',t:T,p:{file:dataUrl,mime:mime,name:f.name.slice(0,40)}})}).then(function(r){ return r.json(); }).then(function(j){ if(!j.ok) throw new Error(j.error||'לא נשלח'); INBOX=INBOX||{}; var r=j.r||{}; INBOX.blood={at:new Date().toISOString(),text:r.text||'',flags:r.flags||[]}; toast(r.extracted?'הניתוח מוכן':'הקובץ אצל אביאל, הניתוח יגיע לכאן'); renderTodayCard(); }).catch(function(e){ toast(e.message||'לא נשלח',1); }); };
    if(/pdf/i.test(f.type)){ var fr=new FileReader(); fr.onload=function(){ send(fr.result,'application/pdf'); }; fr.readAsDataURL(f); } else shrink(f,1600,.85).then(function(img){ send(img,'image/jpeg'); }); };
  var bv=x.querySelector('#bloodVals'); if(bv) bv.onclick=function(){ BLOOD_OPEN=!BLOOD_OPEN; renderExtras(document.getElementById('todayCard')); };
  var bs=x.querySelector('#bloodSkip'); if(bs) bs.onclick=function(){ lsSet('aviel_blood_skip',String(Date.now()+4*864e5)); toast('בסדר, אזכיר לך שוב בעוד 4 ימים'); renderExtras(document.getElementById('todayCard')); };
  var bx=x.querySelector('#bloodX'); if(bx) bx.onclick=function(){ lsSet('aviel_blood_seen',INBOX.blood.at); renderExtras(document.getElementById('todayCard')); };
  var bf=x.querySelector('#bloodForm'); if(bf) bf.onsubmit=function(e){ e.preventDefault(); var vals={}, n=0; BLOOD_M.forEach(function(m){ var v=bf.elements[m[0]].value.trim(); if(v){ vals[m[0]]=v; n++; } }); if(!n){ toast('ממלאים לפחות ערך אחד',1); return; }
    bf.querySelector('button').disabled=true; api('bloodvals',{vals:vals}).then(function(r){ INBOX=INBOX||{}; INBOX.blood={at:new Date().toISOString(),text:r.text||'',flags:r.flags||[]}; BLOOD_OPEN=false; toast(r.pending?'התקבל. אביאל עובר על זה, והניתוח יגיע לכאן':'הניתוח מוכן'); renderExtras(document.getElementById('todayCard')); }).catch(function(e){ bf.querySelector('button').disabled=false; toast(e.message||'לא נשלח',1); }); }; }

/* ===== התוספים שלך: רשימה שאביאל שלח — איך לוקחים, קישור לכל אחד, והמדריך המלא ===== */
function suppHtml(){ var sp=INBOX&&INBOX.supp; if(!sp||!sp.at||!sp.items||!sp.items.length) return ''; if(ls('aviel_supp_seen','')===sp.at) return '';
  return '<div class="news supp"><div class="row"><b>התוספים שלך</b>'+(sp.got?'<button type="button" class="linkbtn" id="suppX">קראתי</button>':'')+'</div>'+(sp.note?'<p>'+esc(sp.note)+'</p>':'')+'<div class="splist">'+sp.items.map(function(x){ return '<div class="sprow"><b>'+esc(x.t)+'</b><small>'+esc(x.dose)+(x.when?' · '+esc(x.when):'')+'</small>'+(x.url?'<a class="btn-link" href="'+esc(x.url)+'" target="_blank" rel="noopener">לרכישה</a>':'')+'</div>'; }).join('')+'</div>'+(sp.guide?'<a class="vplay" href="'+esc(sp.guide)+'" target="_blank" rel="noopener" style="text-decoration:none;margin-top:10px">המדריך המלא לתוספים (PDF)</a>':'')+(sp.got?'':'<button type="button" class="vplay" id="suppGot" style="margin-top:10px">קיבלתי את התוספים</button><div class="swaphint">כשהתוספים אצלך, לוחצים כאן והם נכנסים לסימון היומי.</div>')+'<div class="swaphint">מידע כללי מאביאל, לא ייעוץ רפואי. תרופות או מצב רפואי? מתייעצים עם רופא.</div></div>'; }

/* ===== שאלון חודשי קצר לפני הפגישה (5 שאלות) ===== */
var MONTHLY_Q=['מה היה הכי קשה החודש?','מה הכי עבד לך?','מה היית רוצה לשנות בתפריט?','איך האנרגיה והשינה (1–10)?','מה המטרה שלך לחודש הבא?'], MONTHLY_OPEN=false;
function monthlyHtml(){ if(!INBOX||!INBOX.monthlyDue) return ''; try{ var mdt=D&&D.meeting&&D.meeting.date?pd(D.meeting.date):null; if(!mdt) return ''; var dd=Math.round((new Date(mdt.getFullYear(),mdt.getMonth(),mdt.getDate(),12)-new Date(TODAY+'T12:00:00'))/864e5); if(dd<0||dd>3) return ''; }catch(e){ return ''; } /* 29.10.26 אביאל: רק 3 ימים לפני הפגישה */ if(ls('aviel_monthly_done','')===TODAY.slice(0,7)) return '';
  return '<div class="news monthly"><div class="row"><b>שאלון חודשי לפני הפגישה</b><small>2 דקות</small></div><p>5 שאלות קצרות, ואביאל מגיע לפגישה מוכן בדיוק למה שחשוב לך.</p>'+(MONTHLY_OPEN?'<form id="moForm" class="moform">'+MONTHLY_Q.map(function(q,i){ return '<label><span>'+esc(q)+'</span><textarea name="q'+i+'" rows="2"></textarea></label>'; }).join('')+'<button type="submit">שליחה לאביאל</button></form>':'<button type="button" class="vplay" id="moOpen" style="margin-top:6px">למילוי</button>')+'</div>'; }
function wireMonthly(x){ var o=x.querySelector('#moOpen'); if(o) o.onclick=function(){ MONTHLY_OPEN=true; renderExtras(document.getElementById('todayCard')); };
  var f=x.querySelector('#moForm'); if(f) f.onsubmit=function(e){ e.preventDefault(); var a=MONTHLY_Q.map(function(q,i){ return f.elements['q'+i].value.trim(); }); if(!a.some(Boolean)){ toast('עונים לפחות על שאלה אחת',1); return; }
    f.querySelector('button').disabled=true; api('monthly',{answers:a}).then(function(){ lsSet('aviel_monthly_done',TODAY.slice(0,7)); INBOX.monthlyDue=false; MONTHLY_OPEN=false; toast('נשלח לאביאל, תודה'); renderExtras(document.getElementById('todayCard')); }).catch(function(er){ f.querySelector('button').disabled=false; toast(er.message||'לא נשלח',1); }); };
  var cy=x.querySelector('#cnYes'), cn=x.querySelector('#cnNo'); var ans=function(ok){ api('consent',{ok:ok}).then(function(){ INBOX.consentAsk=''; toast(ok?'תודה! אביאל יעדכן לפני שמפרסם':'בסדר גמור, לא מפרסמים'); renderExtras(document.getElementById('todayCard')); }).catch(function(er){ toast(er.message||'לא נשלח',1); }); };
  if(cy) cy.onclick=function(){ ans(true); }; if(cn) cn.onclick=function(){ ans(false); }; }
/* ===== בקשת אישור לפרסום לפני/אחרי ===== */
function consentHtml(){ if(!INBOX||!INBOX.consentAsk) return ''; return '<div class="news"><div class="row"><b>שאלה קטנה מאביאל</b></div><p>ההתקדמות שלך מדהימה. אפשר לשתף תמונת לפני ואחרי? אפשר גם בלי פנים, ואביאל מראה לך לפני שמפרסם.</p><div class="kv" style="display:flex;gap:10px"><button type="button" class="vplay" id="cnYes">כן, אפשר</button><button type="button" class="linkbtn" id="cnNo">עדיף שלא</button></div></div>'; }
/* ===== רשימת קניות לשבוע מהתפריט (לפי מה שבחרת, או האפשרות הראשונה) ===== */
function renderShopBtn(M){ var box=document.getElementById('menuBox'); if(!box||document.getElementById('shopCard')||!M||!M.blocks) return; var el=document.createElement('div'); el.id='shopCard'; el.className='card'; el.innerHTML='<div class="row"><h3 style="margin:0;font-size:16px">רשימת קניות לשבוע</h3></div><p class="sub" style="margin:6px 0 10px">לפי האפשרויות שבחרת בתפריט (או הראשונה בכל ארוחה), כפול 7 ימים.</p><button type="button" id="shopBtn">יצירת רשימה</button>'; box.appendChild(el); el.querySelector('#shopBtn').onclick=function(){ openShop(M); }; }
function shopItems(M){ var pick=ls('aviel_pick_'+TODAY,{}), learn=ls('aviel_menu_learn',{}), raw=[];
  M.blocks.forEach(function(b){ if(!b.title) return; var seen={}; (b.lines||[]).forEach(function(l){ if(/^ערכ/.test(l)||/^(קלוריות|חלבון|פחמימות|שומן)\s*[:|]/.test(l)) return; if(/ירקות/.test(l)&&!/: /.test(l)){ raw.push('@ירקות'); return; } var k=l.indexOf(': '); /* 2.11.26: "חלבון – לבחור 1: ..." נכנס לרשימה (קודם דילג על כל החלבונים) */
    if(k>0&&k<40){ var lab=l.slice(0,k), opts=l.slice(k+2).split(' / '), nth=opts.length>1?(seen[lab]=(seen[lab]||0)+1):1, key=b.title+'|'+lab+(nth>1?'#'+nth:''), idx=pick[key]; /* כמו במסך התפריט */ if(idx==null){ var L=learn[key]||{}, best=0; idx=0; opts.forEach(function(o,i){ if((L[o]||0)>best){ best=L[o]; idx=i; } }); } raw.push(opts[idx]||opts[0]); }
    else if(/^\d/.test(l)) raw.push(l); }); });
  var veg=raw.indexOf('@ירקות')>=0; raw=raw.filter(function(x){ return x!=='@ירקות'; }); var rx=[]; raw.forEach(function(x){ String(x).replace(/\([^)]*\)/g,' ').split(/\s\+\s|\s\+|\+\s/).forEach(function(y){ y=y.trim(); if(y) rx.push(y); }); }); raw=rx; /* "2 ביצים + 2 פרוסות צהובה" — כל מאכל בשורה משלו */
  var agg={}, order=[]; raw.forEach(function(s){ s=String(s).replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim().split(' או ')[0].trim(); var m=s.match(/^(\d+(?:[.,]\d+)?)\s*(גרם|ג׳|יח׳|יח'|יחידות|כפות|כפיות|כף|כפית|פרוסות|פרוסה|כוסות|כוס)?\s*(.+)$/);
    var q=m?parseFloat(m[1].replace(',','.')):1, u=m&&m[2]?m[2].replace('ג׳','גרם').replace("יח'",'יח׳'):'', n=(m?m[3]:s).replace(/^(של|מ)\s+/,'').trim(); n=n.replace(/[\u200e\u200f]/g,'').trim(); if(!u&&/^ביצה( L| M)?$/.test(n)) n='ביצים'; var key=u+'|'+n; if(!agg[key]){ agg[key]={q:0,u:u,n:n}; order.push(key); } agg[key].q+=q*7; });
  var out=order.map(function(k){ var a=agg[k], q=a.u==='גרם'&&a.q>=1000?(Math.round(a.q/100)/10)+' ק״ג':(Math.round(a.q*10)/10)+(a.u?' '+a.u:''); return {t:a.n, q:q}; }); if(veg) out.push({t:'ירקות לבחירה, לפי מה שאוהבים', q:''}); return out; }
function openShop(M){ var it=shopItems(M), done=ls('aviel_shop_done',{}), s=document.createElement('div'); s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true');
  var txt=it.map(function(x){ return '• '+x.q+' '+x.t; }).join(String.fromCharCode(10));
  s.innerHTML='<div class="sheet-in"><h2>רשימת קניות לשבוע</h2>'+(it.length?'<div class="shoplist">'+it.map(function(x,i){ return '<label class="shopit"><input type="checkbox" data-sh="'+esc(x.t)+'"'+(done[x.t]?' checked':'')+'><span><b>'+esc(x.q)+'</b> '+esc(x.t)+'</span></label>'; }).join('')+'</div><p class="sub" style="margin:8px 0">כמויות משוערות לשבוע. ירקות ופירות לפי מה שאוהבים.</p><button type="button" id="shCopy" class="ghost">העתקת הרשימה</button>':'<p class="sub">לא מצאתי כמויות בתפריט.</p>')+'<button type="button" id="shClose">סגירה</button></div>';
  document.body.appendChild(s); var close=function(){ s.remove(); }; s.addEventListener('click',function(e){ if(e.target===s) close(); }); s.querySelector('#shClose').onclick=close;
  s.querySelectorAll('[data-sh]').forEach(function(c){ c.onchange=function(){ var d=ls('aviel_shop_done',{}); if(c.checked) d[c.dataset.sh]=1; else delete d[c.dataset.sh]; lsSet('aviel_shop_done',d); }; });
  var cp=s.querySelector('#shCopy'); if(cp) cp.onclick=function(){ try{ navigator.clipboard.writeText('רשימת קניות לשבוע'+String.fromCharCode(10)+txt).then(function(){ toast('הועתק'); }).catch(function(){ toast('לא הצלחתי להעתיק',1); }); }catch(e){ toast('לא הצלחתי להעתיק',1); } }; }

/* ===== תחזית משקל: לפי הקצב של 4 השבועות האחרונים, ויעד אישי ===== */
var _drawChartP=drawChart; drawChart=function(data){ _drawChartP.apply(this,arguments); try{ drawProj(data||((D&&D.weekly)||[])); }catch(e){} };
function drawProj(w){ var host=document.getElementById('chart'); if(!host) return; var card=host.closest('.card'); var el=document.getElementById('proj'); if(!el){ el=document.createElement('div'); el.id='proj'; el.className='card proj'; card.parentNode.insertBefore(el,card.nextSibling); }
  w=(w||[]).filter(function(x){ return x!=null&&!isNaN(x); }); var goal=+ls('aviel_goal_kg',0)||0;
  var h='<div class="row"><span class="label">לאן זה הולך</span><button type="button" class="linkbtn" id="goalSet">'+(goal?'יעד: '+goal+' ק״ג':'הגדרת יעד משקל')+'</button></div>';
  if(w.length<3){ el.innerHTML=h+'<p class="sub" style="margin:6px 0 0">אחרי 3 שבועות של שקילות תופיע כאן תחזית לפי הקצב שלך.</p>'; wireGoal(el); return; }
  var y=w.slice(-4), n=y.length, xs=y.map(function(_,i){ return i; }), mx=(n-1)/2, my=y.reduce(function(a,b){ return a+b; },0)/n, num=0, den=0; xs.forEach(function(x,i){ num+=(x-mx)*(y[i]-my); den+=(x-mx)*(x-mx); });
  var slope=den?num/den:0, last=y[n-1], in4=Math.round((last+slope*4)*10)/10, sp=Math.round(slope*100)/100;
  h+='<div class="projgrid"><div><b class="num">'+(sp>0?'+':'')+sp+'</b><small>ק״ג בשבוע</small></div><div><b class="num">'+in4+'</b><small>בעוד 4 שבועות</small></div></div>';
  if(goal){ var diff=goal-last; if(Math.abs(diff)<0.3) h+='<p class="pgood">הגעת ליעד. עכשיו שומרים.</p>'; else if(slope&&diff/slope>0){ var wk=Math.ceil(diff/slope), d=new Date(); d.setDate(d.getDate()+wk*7); h+='<p class="pgood">בקצב הזה מגיעים ל-'+goal+' ק״ג בעוד כ-'+wk+' שבועות ('+d.getDate()+'/'+(d.getMonth()+1)+').</p>'; } else h+='<p class="sub" style="margin:6px 0 0">הכיוון כרגע לא לעבר היעד. שווה לדבר עם אביאל בצ׳ק-אין.</p>'; }
  el.innerHTML=h; wireGoal(el); }
function wireGoal(el){ var b=el.querySelector('#goalSet'); if(b) b.onclick=function(){ var cur=ls('aviel_goal_kg',''), box=document.createElement('div'); box.className='goalbox'; box.innerHTML='<input type="number" inputmode="decimal" step="0.5" id="goalIn" placeholder="יעד בק״ג" value="'+(cur||'')+'"><button type="button" id="goalOk">שמירה</button>'; b.replaceWith(box);
  box.querySelector('#goalOk').onclick=function(){ var v=+box.querySelector('#goalIn').value; if(v&&(v<30||v>250)){ toast('משקל לא תקין',1); return; } lsSet('aviel_goal_kg',v||0); drawProj((D&&D.weekly)||[]); try{ drawTrk(); }catch(e){} }; }; }

/* ===== שבוע ראשון מודרך: משימה אחת קטנה ביום, 7 ימים מהכניסה הראשונה ===== */
var FIRST_WEEK=[
 ['היום רק דבר אחד: להישקל','בבוקר, אחרי שירותים ולפני אוכל ושתייה. 10 שניות. זה כל מה שצריך היום.'],
 ['מסמנים ארוחה אחת מהתפריט','בלשונית התפריט, לוחצים "אכלתי" על ארוחה אחת. לא צריך מושלם, רק להתחיל.'],
 ['אימון ראשון באפליקציה','בלשונית האימון רושמים משקל וחזרות בכל סט. האפליקציה תגיד לך מתי לעלות.'],
 ['הרגלים יומיים','מסמנים בבית את ההרגלים: מים, שינה, חלבון, צעדים. כל סימון בונה רצף.'],
 ['צעדים','רושמים בערב את הצעדים של היום. רואים את עצמך באתגר השבועי.'],
 ['שואלים את אביאל','משהו לא ברור בתפריט או בתרגיל? "טכניקה" בכרטיס התרגיל שולחת לי סרטון, ואני עונה בקול.'],
 ['שבוע ראשון מאחוריך','בלשונית ההתקדמות רואים את השבוע הראשון בגרף. מכאן ממשיכים באותו קצב, והצ׳ק-אין הראשון מגיע בסוף השבוע השני.']]; /* 29.10.26 אביאל: בשבוע הראשון בלי "כל הכבוד" ובלי צ׳ק-אין */
function firstWeekHtml(){ if(!D||D.weekNo==null||D.weekNo>1||D.lastKg!=null&&D.firstKg!=null&&(D.week||[]).length&&D.weekNo>0) { if(!D||D.weekNo==null||D.weekNo>1) return ''; } var f=ls('aviel_first_day',''); if(!f){ f=TODAY; lsSet('aviel_first_day',f); }
  var n=Math.round((new Date(TODAY+'T12:00:00')-new Date(f+'T12:00:00'))/864e5); if(n<0||n>6) return ''; if(ls('aviel_fw_seen','')===TODAY) return '';
  var it=FIRST_WEEK[n]; if(n===1&&!(P&&P.menu&&P.menu.blocks&&P.menu.blocks.length)) it=['רושמים ארוחה אחת ביומן','בלשונית היומן מוסיפים מה אכלת בארוחה אחת. אפשר גם ללחוץ על המיקרופון ופשוט להגיד. לא צריך מושלם, רק להתחיל.']; /* מי שעובד עם יומן ולא עם תפריט */ return '<div class="news fw"><div class="row"><b>שבוע ראשון, יום '+(n+1)+' מתוך 7</b><button type="button" class="linkbtn" onclick="lsSet(\'aviel_fw_seen\',TODAY); renderExtras(document.getElementById(\'todayCard\'));">בוצע</button></div><p><b>'+esc(it[0])+'.</b> '+esc(it[1])+'</p><div class="tdbar"><i style="width:'+Math.round((n+1)/7*100)+'%"></i></div></div>'; }

/* ===== תזכורת לתמונת התקדמות: אין תמונה, או שהאחרונה לפני יותר מ-30 יום ===== */
var PHOTOS_L=null;
function photoDueHtml(){ if(PHOTOS_L==null) return ''; if(ls('aviel_photo_snooze','')===TODAY) return ''; var last=PHOTOS_L.length?PHOTOS_L[PHOTOS_L.length-1].d:'';
  var days=last?Math.round((new Date(TODAY+'T12:00:00')-new Date(String(last).slice(0,10)+'T12:00:00'))/864e5):999; if(days<30) return '';
  return '<div class="news"><div class="row"><b>'+(last?'עבר חודש מהתמונה האחרונה':'תמונת התחלה')+'</b><button type="button" class="linkbtn" onclick="lsSet(\'aviel_photo_snooze\',TODAY); renderExtras(document.getElementById(\'todayCard\'));">לא היום</button></div><p>'+(last?'תמונה חדשה באותו מקום ובאותה תאורה, וההבדל יופיע בלפני-אחרי.':'תמונה אחת עכשיו, ובעוד חודש רואים את ההבדל. רק לך ולאביאל יש גישה אליה.')+'</p><button type="button" class="vplay" onclick="show(\'prog\'); setTimeout(function(){ var i=document.getElementById(\'phIn\'); if(i) i.click(); },250);">צילום עכשיו</button></div>'; }
/* ===== המדריכים של אביאל: רשימה שהוא מנהל מהדשבורד (לשונית "מדריכים" בלוח) ===== */
var GUIDES=null, GUIDES_TRIED=false;
function guidesHtml(){ if(!GUIDES_TRIED&&typeof api==='function'){ GUIDES_TRIED=true; api('guides',{}).then(function(r){ GUIDES=r||[]; renderGuides(); }).catch(function(){ GUIDES=[]; renderGuides(); }); }
  if(!GUIDES||!GUIDES.length) return '';
  return '<div class="news guides"><div class="row"><b>המדריכים של אביאל</b><small>'+GUIDES.length+' מדריכים</small></div>'+GUIDES.map(function(g){ return '<a class="gd" target="_blank" rel="noopener" href="'+esc(g.u)+'"><span><b>'+esc(g.t)+'</b>'+(g.d?'<small>'+esc(g.d)+'</small>':'')+'</span><i>פתיחה</i></a>'; }).join('')+'</div>'; }
/* 29.11.26 (P25): כאן היו השיחה עם אביאל בתוך האפליקציה (askHtmlOld, wireAsk, chatAgo) וההמתנה לשדה askQ — מאז 28.10 askHtml החזיר ריק ושום דבר לא בנה את הטופס. הוסר */

/* ===== מטרות והתקדמות: פס יעד, משקל/צעדים/היקפים, שבועי/חודשי/הכל, גרף חלק ===== */
var MONF=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
var TRK={m:'kg',p:'m',o:0,ml:0};
function trkYmd(d){ return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
function trkDm(s){ var p=String(s).split('/'), now=new Date(), y=now.getFullYear(); if(+p[1]-1>now.getMonth()) y--; return y+'-'+('0'+p[1]).slice(-2)+'-'+('0'+p[0]).slice(-2); }
function trkRows(){ var d=D||{}, map={};
  if(d.hist&&d.hist.length) d.hist.forEach(function(r){ map[r[0]]={k:r[0],kg:r[1],st:r[2]}; });
  else (d.spark||[]).forEach(function(x){ var k=trkDm(x.d); map[k]={k:k,kg:x.kg,st:null}; });
  (d.week||[]).forEach(function(x){ var o=map[x.d]||(map[x.d]={k:x.d,kg:null,st:null}); if(x.kg!=null) o.kg=x.kg; if(x.steps!=null) o.st=x.steps; });
  return Object.keys(map).sort().map(function(k){ return map[k]; }); }
function trkSeries(){ var d=D||{};
  if(TRK.m==='ms'){ var M=d.measures; if(!M||!M.rows) return []; var lb=MLABELS[TRK.ml]||'', i=(M.labels||[]).indexOf(lb); if(i<0) return [];
    return M.rows.map(function(r){ return {k:trkDm(r.date),v:r.vals[i]===''?null:+r.vals[i]}; }).filter(function(x){ return x.v!=null&&!isNaN(x.v); }); }
  var f=TRK.m==='st'?'st':'kg'; return trkRows().filter(function(r){ return r[f]!=null; }).map(function(r){ return {k:r.k,v:r[f]}; }); }
function trkWindow(){ var now=new Date(); now.setHours(12,0,0,0);
  if(TRK.p==='w'){ var e=new Date(now.getTime()-TRK.o*7*864e5), s=new Date(e.getTime()-6*864e5); return {s:trkYmd(s),e:trkYmd(e),t:s.getDate()+'/'+(s.getMonth()+1)+' – '+e.getDate()+'/'+(e.getMonth()+1)}; }
  if(TRK.p==='m'){ var a=new Date(now.getFullYear(),now.getMonth()-TRK.o,1), b=new Date(a.getFullYear(),a.getMonth()+1,0); return {s:trkYmd(a),e:trkYmd(b),t:MONF[a.getMonth()]+' '+a.getFullYear()}; }
  return {s:'0000',e:'9999',t:'מההתחלה ועד היום'}; }
function trkFmt(v){ return TRK.m==='st'?Math.round(v).toLocaleString('he-IL'):String(Math.round(v*10)/10); }
function trkSmooth(p){ if(p.length<3) return p.map(function(q,i){ return (i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1); }).join(' ');
  var d='M'+p[0][0].toFixed(1)+' '+p[0][1].toFixed(1); for(var i=0;i<p.length-1;i++){ var a=p[i-1]||p[i], b=p[i], c=p[i+1], e=p[i+2]||c;
    var c1x=b[0]+(c[0]-a[0])/6, c1y=b[1]+(c[1]-a[1])/6, c2x=c[0]-(e[0]-b[0])/6, c2y=c[1]-(e[1]-b[1])/6;
    var lo=Math.min(b[1],c[1]), hi=Math.max(b[1],c[1]); c1y=Math.max(lo,Math.min(hi,c1y)); c2y=Math.max(lo,Math.min(hi,c2y));
    d+=' C'+c1x.toFixed(1)+' '+c1y.toFixed(1)+' '+c2x.toFixed(1)+' '+c2y.toFixed(1)+' '+c[0].toFixed(1)+' '+c[1].toFixed(1); } return d; }
function trkGoalHtml(){ var d=D||{}, rows=trkRows().filter(function(r){ return r.kg!=null; }), goal=+ls('aviel_goal_kg',0)||0;
  var start=d.firstKg!=null?+d.firstKg:(rows[0]&&rows[0].kg), cur=rows.length?rows[rows.length-1].kg:(d.lastKg!=null?+d.lastKg:null), h='';
  if(goal&&start!=null&&cur!=null&&Math.abs(start-goal)>=0.5){ var pc=Math.max(0,Math.min(100,Math.round((start-cur)/(start-goal)*100))), up=goal>start;
    h+='<div class="tgoal"><div class="row"><b>'+(up?'עלייה ל-':'ירידה ל-')+goal+' ק״ג</b><button type="button" class="linkbtn" id="trkGoal">שינוי</button></div><div class="tbar"><i style="width:'+pc+'%"></i><span class="tknob" style="right:'+pc+'%"></span></div><div class="tends"><span class="num">'+start+' ק״ג</span><b class="num">'+pc+'%</b><span class="num">'+goal+' ק״ג</span></div><div class="tnote">'+(pc>=100?'הגעת ליעד. עכשיו שומרים.':'עברת '+Math.abs(Math.round((start-cur)*10)/10)+' ק״ג מתוך '+Math.abs(Math.round((start-goal)*10)/10)+'. נשארו '+Math.abs(Math.round((cur-goal)*10)/10)+'.')+'</div></div>'; }
  else h+='<div class="tgoal"><div class="row"><b>היעד שלך</b><button type="button" class="linkbtn" id="trkGoal">הגדרת יעד משקל</button></div><div class="tnote">אביאל יגדיר כאן את היעד שלך, ותראו כמה אחוז מהדרך כבר עשית.</div></div>';
  /* 1.11.26 (אביאל): "שקילות החודש 1/1" ב-1 לחודש לא אמר כלום. עכשיו 7 הימים האחרונים מול יעד של 5 שקילות */
  var now=new Date(), s7=trkYmd(new Date(now.getTime()-6*864e5)), n=rows.filter(function(r){ return r.k>=s7; }).length, ap=Math.min(100,Math.round(n/5*100));
  h+='<div class="tgoal"><div class="row"><b>שקילות ב-7 ימים</b><b class="num'+(n>=5?' tok':'')+'">'+Math.min(n,5)+'/5</b></div><div class="tbar ok"><i style="width:'+ap+'%"></i></div><div class="tnote">'+(n>=5?'התמדה מצוינת. ככה הממוצע אמין.':'עוד '+(5-n)+(5-n===1?' שקילה':' שקילות')+' השבוע, ו-5 בשבוע נותנות ממוצע אמין.')+'</div></div>';
  return h; }
function drawTrk(){ var host=document.getElementById('chart'); if(!host||!D) return; var card=host.closest('.card'), el=document.getElementById('trk');
  if(!el){ el=document.createElement('div'); el.id='trk'; el.className='card trk'; card.parentNode.insertBefore(el,card); }
  var hasM=MLABELS.length&&D.measures&&D.measures.rows&&D.measures.rows.length; if(TRK.m==='ms'&&!hasM) TRK.m='kg';
  var mets=[['kg','משקל'],['st','צעדים']]; if(hasM) mets.push(['ms','היקפים']);
  var W=trkWindow(), all=trkSeries(), pts=all.filter(function(x){ return x.k>=W.s&&x.k<=W.e; }), firstK=all.length?all[0].k:'';
  var canBack=TRK.p!=='a'&&firstK&&firstK<W.s, canFwd=TRK.p!=='a'&&TRK.o>0;
  var h=(TRK.m==='kg'?'<div class="label">מטרות</div>'+trkGoalHtml():'')+
    '<div class="tmets" role="tablist">'+mets.map(function(m){ return '<button type="button" role="tab" aria-selected="'+(TRK.m===m[0])+'" class="tmet'+(TRK.m===m[0]?' on':'')+'" data-tm="'+m[0]+'">'+m[1]+'</button>'; }).join('')+'</div>'+
    (TRK.m==='ms'?'<div class="tml">'+MLABELS.map(function(l,i){ return '<button type="button" class="'+(TRK.ml===i?'on':'')+'" data-tml="'+i+'">'+esc(l)+'</button>'; }).join('')+'</div>':'')+
    '<div class="tseg">'+[[TRK.m==='ms'?'c':'w',TRK.m==='ms'?'השוואה':'שבועי'],['m','חודשי'],['a','הכל']].map(function(p){ return '<button type="button" class="'+(TRK.p===p[0]?'on':'')+'" data-tp="'+p[0]+'">'+p[1]+'</button>'; }).join('')+'</div>';
  /* 1.11.26 (אביאל): מודדים היקפים פעם בחודש, אז במקום "שבועי" — המדידה האחרונה מול הקודמת, כל איבר והשינוי */
  if(TRK.m==='ms'&&TRK.p==='c'){ el.innerHTML=h+trkCmpHtml(); trkWire(el); return; }
  var unit=TRK.m==='st'?'צעדים':TRK.m==='ms'?'ס״מ':'ק״ג';
  if(pts.length){ var vs=pts.map(function(x){ return x.v; }), last=vs[vs.length-1], avg=vs.reduce(function(a,b){ return a+b; },0)/vs.length, ch=last-vs[0];
    var good=TRK.m==='st'?ch>0:((D.goal==='עלייה')?ch>0:ch<0), third=TRK.m==='st'?['שיא',trkFmt(Math.max.apply(null,vs)),'']:['שינוי',(ch>0?'+':ch<0?'−':'')+trkFmt(Math.abs(ch)),ch===0?'':good?'up':'dn'];
    h+='<div class="tstats"><div><small>נוכחי</small><b class="num cur">'+trkFmt(last)+'</b></div><div><small>ממוצע</small><b class="num">'+trkFmt(avg)+'</b></div><div><small>'+third[0]+'</small><b class="num '+third[2]+'">'+third[1]+'</b></div></div>'; }
  h+='<div class="tnav"><button type="button" class="tarr" data-tn="1" aria-label="תקופה קודמת"'+(canBack?'':' disabled')+'><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><b>'+W.t+'</b><button type="button" class="tarr" data-tn="-1" aria-label="תקופה הבאה"'+(canFwd?'':' disabled')+'><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button></div>';
  if(pts.length<2) h+='<div class="tempty">'+(pts.length?'נקודה אחת בתקופה הזו. עוד קצת נתונים והגרף יופיע.':'אין נתונים בתקופה הזו.')+'</div>';
  else { var Wd=360,Hd=190,L=36,R=10,T=14,B=24, t0=TRK.p==='a'?pd(pts[0].k).getTime():pd(W.s).getTime(), t1=TRK.p==='a'?pd(pts[pts.length-1].k).getTime():pd(W.e).getTime(); if(t1<=t0) t1=t0+864e5;
    var mn=Math.min.apply(null,vs), mx=Math.max.apply(null,vs), pad=(mx-mn)*0.15||(TRK.m==='st'?500:0.5); mn-=pad; mx+=pad;
    var X=function(k){ return L+(Wd-L-R)*(pd(k).getTime()-t0)/(t1-t0); }, Y=function(v){ return T+(Hd-T-B)*(mx-v)/(mx-mn); };
    var P=pts.map(function(x){ return [X(x.k),Y(x.v)]; }), line=trkSmooth(P), g='';
    for(var i=0;i<4;i++){ var gv=mn+(mx-mn)*i/3; g+='<line x1="'+L+'" x2="'+(Wd-R)+'" y1="'+Y(gv).toFixed(1)+'" y2="'+Y(gv).toFixed(1)+'"/><text x="'+(L-6)+'" y="'+(Y(gv)+4).toFixed(1)+'" text-anchor="end">'+(TRK.m==='st'?Math.round(gv/1000*10)/10+'K':(mx-mn)<4?gv.toFixed(1):Math.round(gv))+'</text>'; }
    var lp=P[P.length-1], fp=P[0];
    h+='<div class="tchart"><svg viewBox="0 0 '+Wd+' '+Hd+'" role="img" aria-label="'+W.t+': מ-'+trkFmt(vs[0])+' ל-'+trkFmt(last)+' '+unit+'"><defs><linearGradient id="tgf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".32"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><g class="tgrid">'+g+'</g><path class="tarea" d="'+line+' L'+lp[0].toFixed(1)+' '+(Hd-B)+' L'+fp[0].toFixed(1)+' '+(Hd-B)+' Z" fill="url(#tgf)"/><path class="tline" d="'+line+'"/>'+P.map(function(p,i){ return '<circle class="tpt'+(i===P.length-1?' tlast':'')+'" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(i===P.length-1?5:3)+'" data-ti="'+i+'"/>'; }).join('')+'</svg><div class="ttip" id="ttip" hidden></div></div>'; }
  el.innerHTML=h; el.style.color=''; trkWire(el);
  el.querySelectorAll('[data-tn]').forEach(function(b){ b.onclick=function(){ TRK.o=Math.max(0,TRK.o+(+b.dataset.tn)); drawTrk(); }; });
  var svg=el.querySelector('.tchart svg'), tip=el.querySelector('#ttip');
  if(svg) svg.addEventListener('click',function(ev){ var r=svg.getBoundingClientRect(), x=(ev.clientX-r.left)/r.width*360, best=0, bd=1e9; P.forEach(function(p,i){ var dd=Math.abs(p[0]-x); if(dd<bd){ bd=dd; best=i; } });
    el.querySelectorAll('.tpt').forEach(function(c){ c.classList.toggle('sel',+c.dataset.ti===best); }); var dt=pd(pts[best].k);
    tip.textContent=dt.getDate()+'/'+(dt.getMonth()+1)+' · '+trkFmt(pts[best].v)+' '+unit; tip.style.left=Math.max(12,Math.min(88,P[best][0]/360*100))+'%'; tip.style.top=Math.max(0,P[best][1]/190*100-22)+'%'; tip.hidden=false; });
  var gb=el.querySelector('#trkGoal'); if(gb) gb.onclick=function(){ var cur=ls('aviel_goal_kg',''), box=document.createElement('div'); box.className='goalbox'; box.innerHTML='<input type="number" inputmode="decimal" step="0.5" id="trkGoalIn" placeholder="יעד בק״ג" aria-label="יעד משקל בק״ג" value="'+(cur||'')+'"><button type="button" id="trkGoalOk">שמירה</button>'; gb.closest('.tgoal').appendChild(box); gb.remove(); box.querySelector('input').focus();
    box.querySelector('#trkGoalOk').onclick=function(){ var v=+box.querySelector('input').value; if(v&&(v<30||v>250)){ toast('משקל לא תקין',1); return; } lsSet('aviel_goal_kg',v||0); drawTrk(); try{ drawProj((D&&D.weekly)||[]); }catch(e){} }; }; }
var _drawChartT=drawChart; drawChart=function(){ _drawChartT.apply(this,arguments); try{ drawTrk(); }catch(e){} };
var _drawMeasT=drawMeasures; drawMeasures=function(){ _drawMeasT.apply(this,arguments); try{ drawTrk(); }catch(e){} };

/* ===== יעד בבית + רגעי שיא (25/50/75/100%) עם תמונת סטורי לשיתוף ===== */
function goalStat(){ var d=D||{}, goal=+ls('aviel_goal_kg',0)||0; if(!goal) return null; var rows=trkRows().filter(function(r){ return r.kg!=null; });
  var start=d.firstKg!=null?+d.firstKg:(rows[0]&&rows[0].kg), cur=rows.length?rows[rows.length-1].kg:(d.lastKg!=null?+d.lastKg:null);
  if(start==null||cur==null||Math.abs(start-goal)<0.5) return null;
  return {goal:goal,start:start,cur:cur,pc:Math.max(0,Math.min(100,Math.round((start-cur)/(start-goal)*100))),done:Math.abs(Math.round((start-cur)*10)/10),left:Math.abs(Math.round((cur-goal)*10)/10),up:goal>start}; }
function homeGoal(){ var k=document.querySelector('section[data-view="home"] .kpis'); if(!k) return; var el=document.getElementById('hgoal');
  if(!el){ el=document.createElement('button'); el.type='button'; el.id='hgoal'; el.className='hgoal'; k.parentNode.insertBefore(el,k.nextSibling); el.onclick=function(){ show('prog'); setTimeout(function(){ var t=document.getElementById('trk'); if(t) t.scrollIntoView({block:'start'}); },60); }; }
  var g=goalStat(); /* 30.10.26 אביאל: בלי כרטיס ריק — מופיע רק כשיש יעד, ומראה כמה אחוז מהתהליך: ירד 10 מתוך 30 = 33% */
  if(!g){ el.hidden=true; return; } el.hidden=false; var tot=Math.abs(Math.round((g.start-g.goal)*10)/10);
  el.innerHTML='<div class="row"><span class="label">התהליך שלך</span><b class="num">'+g.pc+'%</b></div><div class="tbar"><i style="width:'+g.pc+'%"></i></div><div class="tnote">'+(g.pc>=100?'הגעת ליעד, '+g.goal+' ק״ג.':(g.up?'עלית ':'ירדת ')+'<span class="num">'+g.done+'</span> מתוך <span class="num">'+tot+'</span> ק״ג, נשארו <span class="num">'+g.left+'</span>')+'</div>'; } /* 30.10.26 אביאל: המתאמן לא קובע יעד לבד — אביאל קובע בפגישה הראשונה (בכרטיס המתאמן בלוח) */
var MS=[[25,'רבע מהדרך מאחוריך','ההתחלה היא החלק הכי קשה, ואותו כבר עשית.'],[50,'חצי מהדרך','מכאן זה כבר לא ניסיון. זה הרגל.'],[75,'שלושה רבעים','הקו הסופי כבר נראה באופק.'],[100,'הגעת ליעד','עכשיו לומדים לשמור, וזה החלק שמשנה הכל.']];
function checkMilestone(){ var g=goalStat(); if(!g) return; var key='aviel_ms_'+g.goal, seen=+ls(key,-1);
  if(seen<0){ lsSet(key,Math.floor(g.pc/25)*25); return; } // יעד חדש: לא חוגגים אחורה
  var hit=MS.filter(function(m){ return g.pc>=m[0]&&m[0]>seen; }).pop(); if(!hit) return; lsSet(key,hit[0]); showMilestone(hit,g); }
function showMilestone(m,g){ var s=document.createElement('div'); s.className='msov'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true'); s.setAttribute('aria-label',m[1]);
  s.innerHTML='<div class="msbox"><div class="msring" style="--p:'+m[0]+'"><b class="num">'+m[0]+'%</b></div><h2>'+m[1]+'</h2><p>'+m[2]+'</p><div class="msnums"><div><b class="num">'+g.done+'</b><small>ק״ג '+(g.up?'עלית':'ירדת')+'</small></div><div><b class="num">'+g.cur+'</b><small>ק״ג היום</small></div></div><button type="button" id="msShare">תמונה לסטורי</button><button type="button" class="ghost" id="msX">סגירה</button></div>';
  document.body.appendChild(s); var close=function(){ s.remove(); }; s.querySelector('#msX').onclick=close; s.addEventListener('click',function(e){ if(e.target===s) close(); });
  s.querySelector('#msShare').onclick=function(){ storyImg(m,g).then(function(blob){ var f=null; try{ f=new File([blob],'aviel-'+m[0]+'.png',{type:'image/png'}); }catch(e){}
    if(f&&navigator.canShare&&navigator.canShare({files:[f]})) navigator.share({files:[f]}).catch(function(){});
    else { var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='aviel-'+m[0]+'.png'; document.body.appendChild(a); a.click(); a.remove(); toast('התמונה נשמרה'); } }); }; }
function storyImg(m,g){ return (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){ var c=document.createElement('canvas'); c.width=1080; c.height=1920; var x=c.getContext('2d');
  x.fillStyle='#0d0d0f'; x.fillRect(0,0,1080,1920); x.direction='rtl'; x.textAlign='center';
  x.fillStyle='#d4ac5b'; x.font='700 40px "Assistant",Arial'; x.fillText('AVIEL · ליווי אישי',540,200);
  x.lineWidth=34; x.strokeStyle='#2c2c34'; x.beginPath(); x.arc(540,720,300,0,Math.PI*2); x.stroke();
  x.strokeStyle='#d4ac5b'; x.lineCap='round'; x.beginPath(); x.arc(540,720,300,-Math.PI/2,-Math.PI/2+Math.PI*2*m[0]/100); x.stroke();
  x.fillStyle='#f2efe8'; x.font='800 170px "Assistant",Arial'; x.fillText(m[0]+'%',540,780);
  x.font='700 92px "Frank Ruhl Libre","Secular One",serif'; x.fillText(m[1],540,1210);
  x.fillStyle='#9d9aa6'; x.font='600 46px "Assistant",Arial'; x.fillText('מהדרך ל-'+g.goal+' ק״ג',540,1290);
  x.fillStyle='#d4ac5b'; x.font='800 120px "Assistant",Arial'; x.fillText((g.up?'+':'−')+g.done+' ק״ג',540,1500);
  x.fillStyle='#9d9aa6'; x.font='600 40px "Assistant",Arial'; x.fillText('בליווי אישי של אביאל עמירה',540,1760);
  return new Promise(function(res){ c.toBlob(res,'image/png'); }); }); }
var _drawChartG=drawChart; drawChart=function(){ _drawChartG.apply(this,arguments); try{ homeGoal(); checkMilestone(); }catch(e){} };

/* ===== רצף שקילות בבית + משוב חכם אחרי שקילה ===== */
function weighStreak(){ var set={}; trkRows().forEach(function(r){ if(r.kg!=null) set[r.k]=1; }); var d=new Date(), n=0;
  if(!set[trkYmd(d)]) d.setDate(d.getDate()-1); // היום עוד לא נשקל: הרצף נספר עד אתמול
  while(set[trkYmd(d)]){ n++; d.setDate(d.getDate()-1); }
  var best=+ls('aviel_streak_best',0)||0; if(n>best){ best=n; lsSet('aviel_streak_best',n); } return {n:n,best:best,today:!!set[trkYmd(new Date())]}; }
function homeStreak(){ var w=document.getElementById('weekNote'); if(!w) return; var el=document.getElementById('wstreak');
  if(!el){ el=document.createElement('div'); el.id='wstreak'; el.className='wstreak'; w.parentNode.insertBefore(el,w.nextSibling); }
  /* 29.11.26 (אביאל, P12): במקום רצף ו"כדי לא לשבור" — כמה שקילות היו השבוע (ראשון עד שבת). בלי שקילה השבוע — בלי שורה */
  var ws=trkYmd(weekStart()), m=((D&&D.week)||[]).filter(function(x){ return x&&x.d>=ws&&x.d<=TODAY&&+x.kg>0; }).length;
  if(m<1){ el.hidden=true; return; } el.hidden=false;
  el.innerHTML='<b class="num">'+m+'</b><span>'+(m===1?'שקילה השבוע':'שקילות השבוע')+'</span>'; }
var _toastW=toast; toast=function(t,bad){ var m=!bad&&/^נשמר · ([\d.]+) ק״ג$/.exec(t||'');
  if(m){ try{ var v=+m[1], today=trkYmd(new Date()), prev=trkRows().filter(function(r){ return r.kg!=null&&r.k<today; }).slice(-7).map(function(r){ return r.kg; });
    if(prev.length>=3){ var avg=prev.reduce(function(a,b){ return a+b; },0)/prev.length, df=Math.round((v-avg)*10)/10, loss=!/עלי|מסה/.test(String((D&&D.goal)||'')); /* 29.11.26 (P12): כיוון המטרה כמו בשאר האפליקציה */
      t='נשמר · '+v+' ק״ג. '+(Math.abs(df)<0.2?'בדיוק על הממוצע של השבוע.':((df<0)===loss?(df<0?'מתחת':'מעל')+' לממוצע השבוע ב-'+Math.abs(df)+'. ממשיכים ככה.':(!loss&&df<0)?'מתחת לממוצע השבוע ב-'+Math.abs(df)+'. הממוצע הוא מה שקובע.':'עלייה יומית זה בעיקר מים ומלח. הממוצע הוא מה שקובע.')); }
    /* 29.11.26 (P12): בלי "רצף N ימים". ציון דרך פעם אחת: שקילה מספר 10/25/50/100 */ var tot=trkRows().filter(function(r){ return r.kg!=null&&+r.kg>0; }).length; if([10,25,50,100].indexOf(tot)>=0&&!ls('aviel_wmile_'+tot,0)){ lsSet('aviel_wmile_'+tot,1); t+=' שקילה מספר '+tot+' מאז שהתחלנו.'; } }catch(e){} }
  _toastW(t,bad); if(m){ clearTimeout(window._t); window._t=setTimeout(function(){ var el=document.getElementById('toast'); if(el) el.hidden=true; },4200); } };
var _drawChartS=drawChart; drawChart=function(){ _drawChartS.apply(this,arguments); try{ homeStreak(); }catch(e){} };

/* ===== יעד צעדים יומי (אביאל קובע מהדשבורד): פס היום + 7 ימים ===== */
function stepsGoalHtml(){ var g=+(D&&D.stepsGoal)||0; if(!g) return ''; var wk=(D.week||[]), t=wk.length?wk[wk.length-1]:null, n=t&&t.steps!=null?t.steps:0, pc=Math.min(100,Math.round(n/g*100)), hit=wk.filter(function(x){ return x.steps!=null&&x.steps>=g; }).length;
  return '<div class="row"><span class="label">'+(D.stepsAuto?'יעד צעדים אישי':'יעד צעדים')+' · '+g.toLocaleString('he-IL')+'</span><b class="num'+(pc>=100?' tok':'')+'">'+(pc>=100?'הושג':pc+'%')+'</b></div><div class="tbar'+(pc>=100?' ok':'')+'"><i style="width:'+pc+'%"></i></div>'+
    '<div class="sgdays">'+wk.map(function(x){ var ok=x.steps!=null&&x.steps>=g, part=x.steps!=null&&!ok; return '<i class="'+(ok?'ok':part?'part':'')+'" title="'+x.d+'"></i>'; }).join('')+'<span>'+hit+'/7 ימים ביעד</span></div>'+
    (pc<100?'<div class="tnote">'+(n?'עוד '+(g-n).toLocaleString('he-IL')+' צעדים להיום.':'מעדכנים את הצעדים בסוף היום.')+'</div>':''); }
function homeSteps(){ var f=document.getElementById('sForm'); if(!f) return; var el=document.getElementById('sgoal'), h=stepsGoalHtml();
  if(!h){ if(el) el.remove(); return; } if(!el){ el=document.createElement('div'); el.id='sgoal'; el.className='sgoal'; f.parentNode.insertBefore(el,f.nextSibling); } el.innerHTML=h; }
var _toastS=toast; toast=function(t,bad){ var m=!bad&&/^נשמר · ([\d,]+) צעדים$/.exec(t||''), g=+(D&&D.stepsGoal)||0;
  if(m&&g){ var n=+m[1].replace(/,/g,''); t+=n>=g?'. היעד היומי הושג.':'. עוד '+(g-n).toLocaleString('he-IL')+' ליעד.'; } _toastS(t,bad); };
var _drawChartSG=drawChart; drawChart=function(){ _drawChartSG.apply(this,arguments); try{ homeSteps(); }catch(e){} };

/* ===== שינוי מול השבוע הקודם, מתחת לממוצע האחרון בבית ===== */
function homeWeekDelta(){ var k=document.getElementById('kAvg'); if(!k) return; var w=((D&&D.weekly)||[]).filter(function(x){ return x!=null&&!isNaN(x); }), el=document.getElementById('kAvgD');
  if(w.length<2){ if(el) el.remove(); return; } var df=Math.round((w[w.length-1]-w[w.length-2])*10)/10, loss=(D.goal)!=='עלייה', good=df===0?null:(df<0)===loss;
  if(!el){ el=document.createElement('small'); el.id='kAvgD'; el.className='kdelta'; k.parentNode.insertBefore(el,k.nextSibling); }
  el.className='kdelta num'+(good===null?'':good?' up':' dn'); el.textContent=(df>0?'+':df<0?'−':'')+Math.abs(df)+' בשבוע'; }
var _drawChartWD=drawChart; drawChart=function(){ _drawChartWD.apply(this,arguments); try{ homeWeekDelta(); }catch(e){} };

/* ===== עליית רמה בצעדים: 5 מתוך 7 ימים ביעד → היעד עולה ב-500 (השרת מחשב) ===== */
function checkLevelUp(){ var L=D&&D.levelUp; if(!L||!L.to) return; var key='aviel_lvl_'+L.wk+'_'+L.to; if(ls(key,0)) return; lsSet(key,1);
  var s=document.createElement('div'); s.className='msov'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true'); s.setAttribute('aria-label','עלית רמה');
  s.innerHTML='<div class="msbox"><div class="lvlup num">+500</div><h2>עלית רמה</h2><p>עמדת ביעד הצעדים 5 ימים ומעלה בשבוע שעבר. הגוף כבר רגיל לזה, אז מעלים מדרגה.</p><div class="msnums"><div><b class="num">'+(+L.from).toLocaleString('he-IL')+'</b><small>היעד הקודם</small></div><div><b class="num">'+(+L.to).toLocaleString('he-IL')+'</b><small>היעד החדש</small></div></div><button type="button" id="lvlOk">יאללה</button></div>';
  document.body.appendChild(s); var close=function(){ s.remove(); }; s.querySelector('#lvlOk').onclick=close; s.addEventListener('click',function(e){ if(e.target===s) close(); }); }
var _homeStepsL=homeSteps; homeSteps=function(){ _homeStepsL.apply(this,arguments); var el=document.getElementById('sgoal'); if(el&&D&&D.levelUp&&D.levelUp.to===+D.stepsGoal){ var lb=el.querySelector('.label'); if(lb&&!lb.querySelector('.lvltag')) lb.insertAdjacentHTML('beforeend',' <span class="lvltag">רמה חדשה</span>'); } };
var _drawChartL=drawChart; drawChart=function(){ _drawChartL.apply(this,arguments); try{ checkLevelUp(); }catch(e){} };

/* ===== שקילה וצעדים גם בלי קליטה (מכון במרתף): נשמר בטלפון ונשלח כשיש חיבור, באותו יום ===== */
var OQ_KEY='aviel_offq', _apiO=api;
var OQ_BUSY=false, OQ_RT=null, OQ_INFL='', OQ_FIRST=true, LCONF={};
/* 27.10.26 (סבב בדיקות): תור אחד לסטים, שקילה וצעדים. כל קריאה עם timeout; שגיאה "קבועה" מהשרת — מוותרים ומודיעים, כל השאר — מנסים שוב (בטוח בזכות המזהים) */
var OQ_PERM=/הקישור לא בתוקף|המנוי הסתיים|הליווי הסתיים|הליווי לא פעיל|אין לשונית|לא תקין|חסר |פעולה לא מוכרת|קובץ המעקב|אין קובץ/;
function oqRace(a,p){ return Promise.race([_apiO(a,p), new Promise(function(_,rj){ setTimeout(function(){ rj(new Error('אין חיבור')); },20000); })]); }
function oqKey(x){ return x&&x.p&&x.p.id?x.a+'#'+x.p.id:JSON.stringify(x); }
function oqYest(){ var y=new Date(); y.setDate(y.getDate()-1); return trkYmd(y); }
function oqTyping(){ var ae=document.activeElement; return !!(ae&&ae.closest&&ae.closest('form.setrow')); }
function oqFlush(){ if(OQ_BUSY||!navigator.onLine) return;
  if(OQ_FIRST&&typeof P!=='undefined'&&P&&P.lifts&&!SRVL){ OQ_FIRST=false; P.lifts=oqOver(P.lifts); try{ if(!oqTyping()) renderTrain(); }catch(e){} } /* פתיחה: הסטים שבתור מוצגים מיד */
  var q=ls(OQ_KEY,[]); if(!q.length) return; var y=oqYest(), d3=trkYmd(new Date(Date.now()-3*864e5)), okd=function(x){ return (x.a==='lift'||x.a==='liftdel')?x.d>=y:(x.a==='weigh'||x.a==='water'||x.a==='vit')?x.d>=d3:x.d===trkYmd(new Date()); }, keep=q.filter(okd); /* 29.11.26 (P19): שקילה/מים/תוספים מעד 3 ימים אחורה נשלחים עם התאריך שלהם, לא נמחקים בחצות */
  if(keep.length<q.length){ lsSet(OQ_KEY,keep); toast('עדכון ישן שנשמר בטלפון לא נשלח. כדאי לספר לאביאל.',1); } if(!keep.length) return;
  OQ_BUSY=true; var sent=0, lifted=false, cons={};
  (function next(){ var cur=ls(OQ_KEY,[]).filter(okd);
    if(!cur.length){ OQ_BUSY=false; if(sent){ try{ render(); }catch(e){} toast('נשלח מהטלפון: '+sent+' עדכונים'); } if(lifted&&!oqTyping()){ try{ var sy=window.scrollY; renderTrain(); window.scrollTo(0,sy); drawStrength(); }catch(e){} } return; }
    var x=cur[0];
    if(x.a==='lift'&&!x.p.id&&!SRVL){ oqRace('plan',{}).then(function(r){ if(r&&r.lifts&&P) P.lifts=oqOver(r.lifts); else SRVL={}; next(); }, function(){ OQ_BUSY=false; clearTimeout(OQ_RT); OQ_RT=setTimeout(oqFlush,8000); }); return; } /* תור מגרסה ישנה: קודם בודקים מה השרת כבר רשם */
    if(x.a==='lift'&&!x.p.id){ var ck=exKey(x.p.ex)+'|'+(+x.p.kg)+'|'+(+x.p.reps), have=((SRVL&&SRVL[exKey(x.p.ex)])||{hist:[]}).hist.filter(function(h){ return h.d===x.d&&+h.kg===+x.p.kg&&+h.reps===+x.p.reps; }).length;
      if(have>(cons[ck]||0)){ cons[ck]=(cons[ck]||0)+1; oqDrop(oqKey(x)); return next(); } /* כבר נרשם (לפי כמות, לא "יש אחד") */
      var qf=ls(OQ_KEY,[]), j=qf.map(oqKey).indexOf(oqKey(x)); x.p.id='o'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); if(j>=0){ qf[j]=x; lsSet(OQ_KEY,qf); } }
    if((x.a==='lift'||x.a==='liftdel')&&!x.s){ x.s=1; var qs=ls(OQ_KEY,[]), js=qs.map(oqKey).indexOf(oqKey(x)); if(js>=0){ qs[js].s=1; lsSet(OQ_KEY,qs); } } /* נשלח לפחות פעם אחת — ביטול מעכשיו נשלח לשרת */
    var key=oqKey(x), isL=x.a==='lift'||x.a==='liftdel', run; OQ_INFL=key;
    var xp=x.p; if(x.a==='weigh'&&x.d&&x.d!==trkYmd(new Date())&&!(xp&&xp.d)){ xp=JSON.parse(JSON.stringify(xp||{})); xp.d=x.d; } /* 29.11.26 (P19): שקילה מאתמול נרשמת לאתמול */
    if(isL){ run=LQ.then(function(){ return oqRace(x.a,xp); }); LQ=run.then(function(){},function(){}); } else run=oqRace(x.a,xp);
    run.then(function(r){ OQ_INFL=''; oqDrop(key); if(isL){ lifted=true; if(x.a==='lift'){ var lk=exKey(x.p.ex)+'|'+(+x.p.kg)+'|'+(+x.p.reps); (LCONF[lk]=LCONF[lk]||[]).push(x.p.id); } if(P&&r) P.lifts=oqOver(r); } else { sent++; if(r&&(x.a==='weigh'||x.a==='steps')) D=r; } next(); },
      function(er){ var m=er&&er.message||''; OQ_INFL='';
        if(OQ_PERM.test(m)){ oqDrop(key); toast(m,1); if(isL&&P&&SRVL){ P.lifts=oqOver(SRVL); lifted=true; } next(); return; } /* שגיאה קבועה: לא מנסים שוב לנצח */
        /* 29.11.26 (P19): השרת דחה את הרישום (לא בעיית קליטה) — אחרי 3 פעמים עובר לרשימה נפרדת, אביאל מקבל דיווח, והתור ממשיך */
        if(!/אין חיבור|השרת לא זמין/.test(m)){ var qb=ls(OQ_KEY,[]), jb=qb.map(oqKey).indexOf(key); if(jb>=0){ qb[jb].rj=(+qb[jb].rj||0)+1; if(qb[jb].rj>=3){ var bad=qb.splice(jb,1)[0]; lsSet(OQ_KEY,qb); oqBad(bad,m); if(isL&&P&&SRVL){ P.lifts=oqOver(SRVL); lifted=true; } next(); return; } lsSet(OQ_KEY,qb); } }
        OQ_BUSY=false; clearTimeout(OQ_RT); OQ_RT=setTimeout(oqFlush,8000); }); })(); }
function oqDrop(key){ var q2=ls(OQ_KEY,[]); for(var i=0;i<q2.length;i++){ if(oqKey(q2[i])===key){ q2.splice(i,1); break; } } lsSet(OQ_KEY,q2); }
/* שם תרגיל עם "(…)" בסוף: השרת שומר בלי הסוגריים. כל המפתחות לפי השם הנקי, והשם המלא מצביע לאותו מידע */
function exKey(s){ return String(s||'').trim().replace(/\s*\([^()]*\)\s*$/,''); }
function liftAlias(o){ try{ var names={}; ((P&&P.program&&P.program.blocks)||[]).forEach(function(b){ (b.ex||[]).forEach(function(e){ names[e.ex]=1; }); try{ (applySwaps(b).ex||[]).forEach(function(e){ names[e.ex]=1; }); }catch(er){} });
    Object.keys(names).forEach(function(n){ var k=exKey(n); if(k!==n&&o[k]) o[n]=o[k]; }); }catch(e){} return o; }
function oqLifts(add,del,base){ var src=base||P&&P.lifts||{}, o={}; Object.keys(src).forEach(function(k){ if(exKey(k)===k||!src[exKey(k)]) o[k]=JSON.parse(JSON.stringify(src[k])); });
  var it=add||del, ex=exKey(it.ex), dd=it.d||TODAY, L=o[ex]||(o[ex]={first:null,best:0,hist:[]});
  if(add){ var e={d:dd,kg:add.kg,reps:add.reps}; if(add.rir!=null) e.rir=add.rir; if(add.id) e.id=add.id; L.hist.push(e); if(!L.first) L.first=e; L.best=Math.max(L.best||0,add.kg); }
  else { for(var i=L.hist.length-1;i>=0;i--){ var h=L.hist[i]; if(h.d===dd&&+h.kg===+del.kg&&+h.reps===+del.reps){ L.hist.splice(i,1); break; } }
    if(!L.hist.length) delete o[ex]; else L.best=Math.max.apply(null,L.hist.map(function(z){ return +z.kg||0; })); } /* first נשאר: נקודת ההתחלה של גרף הכוח לא זזה אחרי ביטול */
  return liftAlias(o); }
/* מידע מהשרת + מה שעוד בתור = מה שבאמת נעשה */
var SRVL=null; function oqOver(l,have){ var o=normLifts(l), y=oqYest(); if(l) SRVL=JSON.parse(JSON.stringify(o)); var hv=have||[];
  if(hv.length){ var qh=ls(OQ_KEY,[]).filter(function(x){ return !(x.a==='lift'&&x.p.id&&hv.indexOf(x.p.id)>=0); }); lsSet(OQ_KEY,qh); } /* השרת כבר רשם — יוצא מהתור */
  ls(OQ_KEY,[]).forEach(function(x){ if(x.d<y) return; if(x.a==='lift') o=oqLifts(x.p,null,o); else if(x.a==='liftdel') o=oqLifts(null,x.p,o); }); return liftAlias(o); }
/* סטים נשלחים לשרת אחד אחרי השני (גם כשמסמנים כמה סטים מהר), כדי ששום סט לא יידרס */
var LQ=Promise.resolve(), FQ=Promise.resolve(), FMUT=0, PREUSED={}, BOOTDONE=false;
try{ if(window.BOOTP) window.BOOTP.then(function(){ BOOTDONE=true; },function(){ BOOTDONE=true; }); else BOOTDONE=true; }catch(e){ BOOTDONE=true; } /* גם יומן האוכל: תשובות לא מגיעות בסדר הפוך */
api=function(a,p){ var call;
  /* 28.10.26: מה שהגיע בבקשת הפתיחה (boot) לא נשלח שוב; בקשות משניות מחכות שהפתיחה תסתיים — 13 בקשות במקביל האטו הכל */
  if(window.BOOTP&&!PREUSED[a]&&(a==='inbox'||a==='ctasks'||(a==='foodday'&&(!p||!p.d||p.d===TODAY)))){ PREUSED[a]=1; return window.BOOTP.then(function(b){ return b&&b[a]!==undefined?b[a]:_apiO(a,p); },function(){ return _apiO(a,p); }).then(function(r){ if(a==='foodday'&&r&&r.d&&r.d!==TODAY) return _apiO(a,{d:TODAY}); return r; }); }
  if(!BOOTDONE&&window.BOOTP&&/^(guides|chat|board|bodyfatlist|photos|foods)$/.test(a)){ return window.BOOTP.catch(function(){}).then(function(){ return new Promise(function(r){ setTimeout(r,300); }); }).then(function(){ return api(a,p); }); }
  if((a==='lift'||a==='liftdel')&&p&&!p.id) p.id=Date.now().toString(36)+Math.random().toString(36).slice(2,8); /* מזהה לכל סט: שליחה חוזרת אחרי קליטה חלשה לא יוצרת סט כפול */
  /* באימון לא מחכים לשרת (2-5 שניות לכל בקשה): הסט נרשם בטלפון מיד, ונשלח ברקע לפי הסדר. בלי קליטה — נשלח כשחוזר חיבור */
  if((a==='lift'||a==='liftdel')&&P){ var qa=ls(OQ_KEY,[]), td=TODAY, r0; p.d=p.d||td;
    if(a==='liftdel'){ var k=-1; qa.forEach(function(x,i){ if(x.a==='lift'&&exKey(x.p.ex)===exKey(p.ex)&&+x.p.kg===+p.kg&&+x.p.reps===+p.reps) k=i; });
      if(k>=0&&!qa[k].s&&oqKey(qa[k])!==OQ_INFL) qa.splice(k,1); /* עוד לא יצא — פשוט מוחקים מהתור */
      else { if(k>=0){ p.lid=qa[k].p.id; p.pend=1; } else { var lk=exKey(p.ex)+'|'+(+p.kg)+'|'+(+p.reps), ids=LCONF[lk]; if(ids&&ids.length) p.lid=ids.pop(); } qa.push({a:a,p:p,d:td}); } /* כבר נשלח: מחיקה לפי מזהה הסט, אחריו בתור */
      r0=oqLifts(null,p); }
    else { qa.push({a:a,p:p,d:td}); r0=oqLifts(p,null); }
    lsSet(OQ_KEY,qa); setTimeout(oqFlush,0); return Promise.resolve(r0); }
  if(a==='food'||a==='fooddel'||a==='foodday'){ p=p||{}; if(a==='food'&&!p.id) p.id=Date.now().toString(36)+Math.random().toString(36).slice(2,8); if(a!=='fooddel'&&!p.d) p.d=TODAY; /* מזהה = בלי כפילויות בקליטה חלשה; היום של הטלפון (חו״ל / חצות) */
    if(a==='foodday'){ var seq=FMUT; return _apiO(a,p).then(function(r){ if(seq!==FMUT&&typeof FDAY!=='undefined'&&FDAY&&r&&FDAY.d===r.d) return FDAY; return r; }); } /* תשובה שיצאה לפני רישום חדש לא מוחקת אותו */
    var mine=a==='food'?p:null, fc=FQ.then(function(){ return Promise.race([_apiO(a,p), new Promise(function(_,rj){ setTimeout(function(){ rj(new Error('אין חיבור כרגע. נסו שוב בעוד רגע')); },20000); })]); }); FQ=fc.then(function(){},function(){});
    return fc.then(function(r){ FMUT++; try{ var pend=(typeof FDAY!=='undefined'&&FDAY&&FDAY.items||[]).filter(function(x){ return x._p; }), used=false; if(r&&r.items&&pend.length){ pend.forEach(function(x){ if(!used&&mine&&x.f===String(mine.f).slice(0,80)&&+x.k===+mine.k){ used=true; return; } r.items.push(x); }); } }catch(e){}
      if(a==='fooddel'&&r&&r.deleted===false&&!p.quiet) setTimeout(function(){ toast('לא נמחק: היומן השתנה בינתיים. רעננו ונסו שוב',1); },60); return r; }); }
  if(a==='plan'){ p=p||{}; var qids=ls(OQ_KEY,[]).filter(function(x){ return x.a==='lift'&&x.p.id&&x.s; }).map(function(x){ return x.p.id; }); if(qids.length) p.qids=qids; return _apiO(a,p).then(function(r){ if(r&&r.lifts) r.lifts=oqOver(r.lifts,r.have); return r; }); }
  if(a==='lift'||a==='liftdel'){ call=LQ.then(function(){ return _apiO(a,p); }); LQ=call.then(function(){},function(){}); } else if(a==='food'||a==='fooddel'){ call=FQ.then(function(){ return _apiO(a,p); }); FQ=call.then(function(){},function(){}); } else call=_apiO(a,p);
  return call.catch(function(e){ var off=/אין חיבור/.test(e&&e.message||'');
  if(off&&a==='lift'&&P){ var q0=ls(OQ_KEY,[]); q0.push({a:'lift',p:p,d:trkYmd(new Date())}); lsSet(OQ_KEY,q0); setTimeout(function(){ toast('אין קליטה. הסט נשמר בטלפון ויישלח לבד כשיחזור חיבור.'); },60); return oqLifts(p,null); }
  if(off&&a==='liftdel'&&P){ var q1=ls(OQ_KEY,[]), k=-1; q1.forEach(function(x,i){ if(x.a==='lift'&&x.p.ex===p.ex&&+x.p.kg===+p.kg&&+x.p.reps===+p.reps) k=i; }); if(k>=0){ q1.splice(k,1); lsSet(OQ_KEY,q1); return oqLifts(null,p); } }
  if((a==='weigh'||a==='steps')&&off&&D){
    var qd=(p&&p.d)||trkYmd(new Date()), q=ls(OQ_KEY,[]).filter(function(x){ return !(x.a===a&&(((x.p&&x.p.d)||x.d)===qd)); }); q.push({a:a,p:p,d:qd}); lsSet(OQ_KEY,q); /* 29.11.26 (P19): השלמה ליום קודם לא מוחקת את השקילה של היום שבתור */
    var wk=D.week||[], t=wk.filter(function(x){ return x.d===qd; })[0]; if(t){ if(a==='weigh') t.kg=p.kg; else t.steps=p.n; }
    setTimeout(function(){ toast('אין קליטה. נשמר בטלפון ויישלח לבד כשיחזור חיבור.'); },60); return D; } throw e; }); };
window.addEventListener('online',oqFlush); setTimeout(oqFlush,4000); setInterval(oqFlush,60000); document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') setTimeout(oqFlush,1500); }); /* קליטה חלשה: navigator.onLine נשאר true ו-online לא נורה */

/* ===== החלפות באותן קלוריות (מהשרת, לפי התפריט האחרון) בתחתית לשונית התפריט ===== */
function renderMenuSwaps(){ var box=document.getElementById('menuBox'), S=(P&&P.menuSwaps)||[]; if(!box) return; var old=document.getElementById('mswaps'); if(old) old.remove(); if(!S.length||!P.menu||!P.menu.blocks||!P.menu.blocks.length) return;
  var open=ls('aviel_swaps_open',0);
  box.insertAdjacentHTML('beforeend','<div class="card" id="mswaps"><details'+(open?' open':'')+'><summary><span class="label">החלפות באותן קלוריות</span><span class="sub">'+S.length+' מאכלים</span></summary><p class="sub" style="margin:8px 0 10px">אותה קבוצת מזון, אותן קלוריות בערך. מחליפים לפי מה שיש ובא.</p><div class="swl">'+S.map(function(r,ri){ return '<div class="swr"><b>'+esc(r[0])+'</b>'+(r[2]&&r[2].length?r[2].map(function(a,j){ return '<button type="button" class="swa" data-ri="'+ri+'" data-ai="'+j+'">'+esc(a.t)+' <small>'+a.k+' קק״ל</small></button>'; }).join(''):String(r[1]).split(' · ').map(function(x){ return '<span>'+esc(x)+'</span>'; }).join(''))+'</div>'; }).join('')+'</div></details></div>');
  var d=box.querySelector('#mswaps details'); if(d) d.ontoggle=function(){ lsSet('aviel_swaps_open',d.open?1:0); };
  box.querySelectorAll('#mswaps .swa').forEach(function(b){ b.onclick=function(){ var a=((S[+b.dataset.ri]||[])[2]||[])[+b.dataset.ai]; if(!a) return; b.disabled=true;
    api('food',{f:a.t+' (החלפה)',g:0,k:a.k,p:a.p,c:a.c,fat:a.f,m:''}).then(function(r){ FDAY=r; toast('נרשם ביומן: '+a.t+', '+a.k+' קק״ל'); b.disabled=false; if(typeof renderFood==='function') renderFood(); if(typeof renderTodayCard==='function') renderTodayCard(); }).catch(function(e){ b.disabled=false; toast(e.message||'לא נרשם',1); }); }; });
  if(S.some(function(r){ return r[2]&&r[2].length; })){ var hint=box.querySelector('#mswaps p.sub'); if(hint) hint.textContent='אותה קבוצת מזון, אותן קלוריות בערך. לחיצה על חלופה רושמת אותה ביומן של היום.'; } }
var _renderMenuSw=renderMenu; renderMenu=function(){ _renderMenuSw.apply(this,arguments); try{ renderMenuSwaps(); }catch(e){} };

/* כשהתוכנית (כולל סוג המעקב והיעדים) נטענת: מסתירים/מציגים תפריט ומרעננים את היומן עם היעד */
(function(){ if(typeof renderMenu!=='function') return; var _rmMode=renderMenu; renderMenu=function(){ var r=_rmMode.apply(this,arguments); try{ applyMode(); if(typeof FDAY!=='undefined'&&FDAY&&typeof renderFood==='function') renderFood(); }catch(e){} return r; }; })();

/* ===== תמונות תרגילים: מאגר free-exercise-db (נחלת הכלל) ממופה לשמות בעברית. בלי טקסט באנגלית — רק תמונה ושם ===== */
var EXIMG=null, EXIMG_TRIED=false;
function exNorm(s){ return String(s||'').replace(/[()\[\]'"׳״.,:–—-]/g,' ').replace(/\s+/g,' ').trim(); }
function exImgFor(n){ if(!EXIMG) return null; var m=EXIMG.map, k=String(n||'').trim(), ov=(P&&P.exOvr)||{}; if(ov[k]) return ov[k]; if(ov[exKey(k)]) return ov[exKey(k)]; /* תמונה שאביאל בחר (מצב מנהל) */ if(m[k]) return m[k];
  if(!EXIMG._n){ EXIMG._n={}; Object.keys(m).forEach(function(x){ EXIMG._n[exNorm(x)]=m[x]; }); }
  var nk=exNorm(k); if(EXIMG._n[nk]) return EXIMG._n[nk];
  /* שם שמתחיל בשם מוכר: הארוך ביותר שמתאים. אחרת, שם קצר שמוכר כהתחלה של שמות ארוכים: הקצר מביניהם (התרגיל הבסיסי) */
  var best=null, bl=0; Object.keys(EXIMG._n).forEach(function(x){ if(x.length>bl&&x.length>=3&&(nk===x||nk.indexOf(x+' ')===0)){ best=EXIMG._n[x]; bl=x.length; } }); if(best) return best;
  var sl=1e9; Object.keys(EXIMG._n).forEach(function(x){ if(nk.length>=5&&x.indexOf(nk+' ')===0&&x.length<sl){ best=EXIMG._n[x]; sl=x.length; } }); return best; }
function openExImg(name,id){ var s=document.createElement('div'); s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true');
  s.innerHTML='<div class="sheet-in exsheet"><h2>'+esc(name)+'</h2><div class="exanim"><img alt="תחילת התנועה" src="'+EXIMG.base+id+'/0.jpg"><img alt="סוף התנועה" src="'+EXIMG.base+id+'/1.jpg"></div><div class="sub">התמונות מתחלפות: תחילת התנועה וסוף התנועה. יש ספק בטכניקה? מצלמים סרטון קצר ושולחים לאביאל בכפתור "טכניקה".</div><a class="ytl" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+encodeURIComponent(String(id).replace(/_/g,' ')+' exercise proper form')+'">סרטון הדגמה (יוטיוב)</a><button type="button">סגירה</button></div>';
  var close=function(){ s.remove(); }; s.addEventListener('click',function(e){ if(e.target===s) close(); }); s.querySelector('button').onclick=close;
  if(P&&P.admin){ var ab=document.createElement('button'); ab.type='button'; ab.className='ghost'; ab.textContent='מנהל: החלפת התמונה'; ab.style.marginTop='8px'; ab.onclick=function(){ close(); exImgPick(name); }; s.querySelector('.sheet-in').appendChild(ab); }
  document.body.appendChild(s); s.querySelector('button').focus(); }
function addExImgs(){ if(!EXIMG){ if(!EXIMG_TRIED){ EXIMG_TRIED=true; fetch('../data/exercise-images.json').then(function(r){ return r.json(); }).then(function(j){ EXIMG=j; addExImgs(); }).catch(function(){}); } return; }
  document.querySelectorAll('#progBox .card.ex .nmrow').forEach(function(row){ if(row.querySelector('.exthumb')) return; var nm=row.querySelector('.nm'); if(!nm) return; var id=exImgFor(nm.textContent); if(!id) return;
    var b=document.createElement('button'); b.type='button'; b.className='exthumb'; b.setAttribute('aria-label','איך עושים: '+nm.textContent); b.innerHTML='<img loading="lazy" alt="" src="'+EXIMG.base+id+'/0.jpg">'; b.onclick=function(){ openExImg(nm.textContent,id); }; row.insertBefore(b,row.firstChild); }); }
(function(){ if(typeof renderTrain!=='function') return; var _rtImg=renderTrain; renderTrain=function(){ var r=_rtImg.apply(this,arguments); try{ addExImgs(); }catch(e){} return r; }; })();

/* ===== קלוריות חופשיות כמו יומן (26.10.26): סורקים / מחפשים / כותבים ידנית, ורואים כמה נשאר מהתקציב החופשי ===== */
if(typeof MEALS!=='undefined'&&MEALS.indexOf('חופשי')<0) MEALS.push('חופשי');
var FREE_TRIED=false;
function freeBudget(b){ var m=String((b.title||'')+' '+(b.lines||[]).join(' ')).match(/([\d,]{2,5})\s*קלוריות חופשיות/); return m?+m[1].replace(/,/g,''):0; }
function freeUsed(){ return ((typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY&&FDAY.items)||[]).filter(function(x){ return x.m==='חופשי'; }); }
var FREE_LOG=0; /* 2.11.26: מתאמן במצב תפריט שנכנס ליומן כדי לרשום חופשיות — לא מוחזר לתפריט עד שהוא עובר לשונית בעצמו */
function freeGo(scan){ FMEAL='חופשי'; FREE_LOG=Date.now(); show('food'); try{ FVIEW=null; api('foodday',{}).then(function(r){ FDAY=r; renderFood(); }).catch(function(){}); }catch(e){}
  setTimeout(function(){ if(scan&&typeof scanStart==='function') scanStart(); else { var q=$('#fQ'); if(q){ q.scrollIntoView({block:'center',behavior:'smooth'}); q.focus(); } } if(typeof drawMealChips==='function') drawMealChips(); },250); }
function renderFreeBox(){ var M=P&&P.menu; if(!M||!M.blocks) return; var cards=document.querySelectorAll('#menuBox .meal');
  M.blocks.forEach(function(b,i){ var Y=freeBudget(b), card=cards[i]; if(!Y||!card) return;
    if((typeof FDAY==='undefined'||!FDAY||FDAY.d!==TODAY)&&!FREE_TRIED&&typeof api==='function'){ FREE_TRIED=true; api('foodday',{}).then(function(r){ FDAY=r; renderMenu(); }).catch(function(){}); }
    var xs=freeUsed(), used=Math.round(xs.reduce(function(a,x){ return a+(+x.k||0); },0)), left=Y-used, pc=Math.min(100,Math.round(used/Y*100));
    var old=card.querySelector('.freebox'); if(old) old.remove();
    var h='<div class="freebox" style="margin-top:10px;border-top:1px solid var(--line);padding-top:10px">'+
      '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><b>'+(left>=0?'נשארו '+left:'עברת ב-'+(-left))+' מתוך '+Y+'</b><span class="sub num">'+used+' נרשמו היום</span></div>'+
      '<div class="bar" style="margin:6px 0 8px"><i class="'+(left<0?'over':'')+'" style="width:'+pc+'%"></i></div>'+
      (xs.length?'<div class="sub" style="margin-bottom:8px">'+xs.map(function(x){ return esc(x.f)+' · '+esc(x.k); }).join(' | ')+'</div>':'')+
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="ghost sm" data-free="scan">סריקת ברקוד</button><button type="button" class="ghost sm" data-free="search">חיפוש מאכל</button></div>'+
      '<form class="freeq" style="display:flex;gap:6px;margin-top:8px"><input name="f" placeholder="מה אכלת, למשל: חטיף" aria-label="מה אכלת" style="flex:1;min-width:0;font-size:16px"><input name="k" inputmode="numeric" placeholder="קלוריות" aria-label="קלוריות" style="width:84px;font-size:16px"><button type="submit">הוספה</button></form></div>';
    card.insertAdjacentHTML('beforeend',h); var box=card.querySelector('.freebox');
    box.querySelectorAll('[data-free]').forEach(function(bt){ bt.onclick=function(){ freeGo(bt.dataset.free==='scan'); }; });
    box.querySelector('.freeq').addEventListener('submit',function(e){ e.preventDefault(); var f=this.f.value.trim(), k=Math.round(+this.k.value); if(!f||!(k>0&&k<3000)){ toast('כותבים מה אכלת וכמה קלוריות',1); return; }
      var btn=this.querySelector('button'); btn.disabled=true; api('food',{f:f.slice(0,80),g:0,k:k,p:0,c:0,fat:0,m:'חופשי'}).then(function(r){ FDAY=r; renderMenu(); toast('נרשם · '+k+' קק״ל מהחופשיות'); }).catch(function(er){ toast(er.message||'לא נשמר',1); btn.disabled=false; }); });
  }); }
(function(){ var _rmFree=renderMenu; renderMenu=function(){ var r=_rmFree.apply(this,arguments); try{ renderFreeBox(); }catch(e){} return r; }; })();


(function(){ var st=document.createElement('style'); st.textContent='.ytl{display:block;text-align:center;margin:10px 0 2px;padding:11px;border-radius:12px;border:1px solid var(--line);color:var(--text,inherit);font-weight:700;text-decoration:none}'; document.head.appendChild(st); })();

/* ===== שאלות נוספות של אביאל בצ׳ק-אין השבועי (מגיעות עם ה-inbox) ===== */
function ciExtraRender(){ var f=document.getElementById('ciForm'), L=INBOX&&INBOX.ciQ; if(!f||!L||!L.length) return; var key=L.join('|'); if(f.dataset.ciqk===key) return; f.dataset.ciqk=key;
  f.querySelectorAll('.ciqx').forEach(function(x){ x.remove(); }); var anchor=f.querySelector('label[for="ciNote"]');
  L.forEach(function(q,i){ var w=document.createElement('div'); w.className='ciqx'; w.innerHTML='<label class="q" for="ciq'+i+'">'+esc(q)+'</label><input id="ciq'+i+'" class="ciqin" data-ciq="'+esc(q)+'" maxlength="300" autocomplete="off">'; f.insertBefore(w,anchor); }); }

/* 29.11.26 (P25): כאן הייתה הודעה קולית לאביאל מתוך השיחה (כפתור askMic) — נבנתה רק בשיחה שהוסרה. הוסר */

/* ===== פגישת וידאו עם אביאל (למתאמנים אונליין): מופיע ביום הפגישה ויום לפניה ===== */
function videoMeetHtml(){ if(!INBOX||!INBOX.video||!D||!D.meeting||!D.meeting.date) return ''; var g=Math.round((new Date(D.meeting.date+'T12:00:00')-new Date(TODAY+'T12:00:00'))/864e5); if(g<0||g>1) return '';
  return '<div class="news vmeet"><div class="row"><b>פגישת וידאו עם אביאל</b><small>'+(g===0?'היום':'מחר')+(D.meeting.time?', '+esc(D.meeting.time):'')+'</small></div><p>'+(g===0?'נכנסים כמה דקות לפני, עם השקילות והשאלות שלך.':'מחר נפגשים בווידאו. אפשר לשמור את הכפתור הזה, הוא יחכה כאן.')+'</p><a class="vplay" target="_blank" rel="noopener" href="'+esc(INBOX.video)+'">הצטרפות לפגישה</a></div>'; }

/* ===== ביטול סט שסומן בטעות: לחיצה על הווי → "ביטול?" (3 שניות) → לחיצה שנייה מוחקת את הרישום ===== */
function wireUndo(f,e){ var b=f.querySelector('.sundo'); if(!b) return; var armed=0, tmr=null, html=b.innerHTML;
  b.onclick=function(){ if(!armed){ armed=1; b.classList.add('arm'); b.textContent='ביטול?'; tmr=setTimeout(function(){ armed=0; b.classList.remove('arm'); b.innerHTML=html; },3000); return; }
    clearTimeout(tmr); var ins=f.querySelectorAll('input'), kg=parseFloat(String(ins[0].value).replace(',','.')), reps=parseInt(ins[1].value,10); b.disabled=true; b.textContent='מבטל…';
    api('liftdel',{ex:e.ex,kg:kg,reps:reps}).then(function(r){ P.lifts=normLifts(r); toast('הסט בוטל'); var y=window.scrollY; renderTrain(); window.scrollTo(0,y); drawStrength(); })
    .catch(function(er){ armed=0; b.disabled=false; b.classList.remove('arm'); b.innerHTML=html; toast(er.message||'לא בוטל, נסו שוב',1); }); }; }

/* ===== משימות מאביאל: מה לעשות ועד מתי, סימון "בוצע", וקיצור לפעולה עצמה ===== */
var CTASKS=null, CT_TRIED=false, CTQ=Promise.resolve(); function ctDay(v){ var d=new Date(v); return isNaN(d)?String(v).slice(0,10):trkYmd(d); } /* done נשמר ב-UTC; משווים ליום המקומי */
function ctasksHtml(){ if(!CT_TRIED&&typeof api==='function'){ CT_TRIED=true; api('ctasks',{}).then(function(r){ CTASKS=r||[]; renderExtras(document.getElementById('todayCard')); }).catch(function(){}); }
  var L=(CTASKS||[]).filter(function(x){ return !x.done||ctDay(x.done)===TODAY; }); if(!L.length) return '';
  var GO={photo:'לצילום',measure:'למדידה',checkin:'לצ׳ק-אין',guide:'למדריכים'}, dd=function(s){ return s.slice(8,10)+'/'+s.slice(5,7); };
  return '<div class="news ctl"><div class="row"><b>משימות מאביאל</b><small>'+(function(n){ return n===0?'הכל בוצע':n===1?'אחת פתוחה':n+' פתוחות'; })(L.filter(function(x){ return !x.done; }).length)+'</small></div>'+L.map(function(x){ var late=!x.done&&x.due&&x.due<TODAY, today=!x.done&&x.due===TODAY;
    return '<div class="cti'+(x.done?' ok':'')+'"><button type="button" class="tdc" data-ctid="'+esc(x.id)+'" aria-pressed="'+(!!x.done)+'" aria-label="'+(x.done?'ביטול סימון':'סימון בוצע')+'">'+(x.done?IC_OK:'')+'</button><span class="ctt"><b>'+esc(x.t)+'</b>'+(x.done?'<small>בוצע היום</small>':x.due?'<small class="'+(late?'late':'')+'">'+(late?'באיחור, ':'')+(today?'היום':'עד '+dd(x.due))+'</small>':'')+'</span>'+(!x.done&&GO[x.kind]?'<button type="button" class="linkbtn" data-ctgo="'+x.kind+'">'+GO[x.kind]+'</button>':'')+'</div>'; }).join('')+'</div>'; }
function wireCtasks(x){ x.querySelectorAll('[data-ctid]').forEach(function(b){ b.onclick=function(){ var id=b.dataset.ctid, it=(CTASKS||[]).filter(function(t){ return t.id===id; })[0]; if(!it) return; var undo=!!it.done; it.done=undo?'':new Date().toISOString(); renderExtras(document.getElementById('todayCard')); if(!undo) toast('כל הכבוד. אביאל רואה שסיימת');
      var call=CTQ.then(function(){ return api('ctaskdone',{id:id,undo:undo?1:0}); }); CTQ=call.then(function(){},function(){}); call.then(function(r){ CTASKS=r||CTASKS; }).catch(function(er){ it.done=undo?new Date().toISOString():''; renderExtras(document.getElementById('todayCard')); toast(er.message||'לא נשמר',1); }); }; });
  x.querySelectorAll('[data-ctgo]').forEach(function(b){ b.onclick=function(){ var k=b.dataset.ctgo;
    /* 29.11.26 (אביאל, P10): כל קיצור מגיע לפעולה עצמה — 4 משבצות התמונות, חלונית ההיקפים פתוחה, המדריכים, והסבר כשהצ׳ק-אין עוד סגור */
    if(k==='photo'){ if(typeof phSheet==='function') phSheet(); }
    else if(k==='measure'){ PROG_PANE='me'; lsSet('aviel_ppane','me'); show('prog'); try{ progLayout(); }catch(e){} setTimeout(function(){ var f=document.getElementById('mForm'); if(f){ f.hidden=false; f.scrollIntoView({behavior:'smooth',block:'center'}); } },300); }
    else if(k==='checkin'){ if(typeof ciOpen==='function'&&!ciOpen()){ toast('הצ׳ק-אין נפתח במוצאי שבת'); return; } var c=document.getElementById('ciForm')||document.getElementById('ciDone'); if(c) c.scrollIntoView({behavior:'smooth',block:'start'}); }
    else if(k==='guide'){ var gt=document.querySelector('#tabs button[data-tab="guides"]'); if(gt&&!gt.classList.contains('fhide')&&getComputedStyle(gt).display!=='none'){ show('guides'); return; } var gu=INBOX&&INBOX.guide&&INBOX.guide.u; if(gu){ window.open(gu,'_blank','noopener'); return; } toast('המדריך אצל אביאל בוואטסאפ'); } }; }); }

/* ===== חזרה לאפליקציה (אחרי דקה ומעלה): הודעות, שיחה ומשימות מאביאל מתרעננים בלי לסגור את האפליקציה ===== */
var BACK_AT=Date.now();
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden'){ BACK_AT=Date.now(); return; }
  if(trkYmd(new Date())!==TODAY){ location.reload(); return; } /* האפליקציה נשארה פתוחה מאתמול: התאריך, הסטים והמשימות מתחילים מהיום */
  if(Date.now()-BACK_AT<60000||!D) return; INBOX_TRIED=false; CT_TRIED=false; try{ renderTodayCard(); }catch(e){} });

/* ===== אחוז שומן (מהמשקל החכם): כרטיס בלשונית ההתקדמות, אחרי ההיקפים ===== */
var BF=null, BF_TRIED=false;
function bfSpark(v){ if(!v||v.length<2) return ''; var W=120,H=34,mn=Math.min.apply(null,v),mx=Math.max.apply(null,v),r=(mx-mn)||1; var pts=v.map(function(x,i){ return (i*(W-4)/(v.length-1)+2).toFixed(1)+','+(H-3-(x-mn)/r*(H-6)).toFixed(1); }).join(' '); return '<svg class="bfsp" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" aria-hidden="true"><polyline points="'+pts+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>'; }
function bfEnsure(){ /* 1.11.26 (אביאל): כרטיס אחוז השומן הוסר מהאפליקציה */ var oc=document.getElementById('bfCard'); if(oc) oc.remove(); return; var mt=document.getElementById('mTable'), mc=mt&&mt.closest('.card'); if(!mc) return; var c=document.getElementById('bfCard'); if(!c){ c=document.createElement('div'); c.className='card'; c.id='bfCard'; mc.parentNode.insertBefore(c,mc.nextSibling); }
  if(!BF_TRIED&&typeof api==='function'){ BF_TRIED=true; api('bodyfatlist',{}).then(function(r){ BF=r||[]; bfEnsure(); }).catch(function(){}); }
  var L=BF||[], last=L[L.length-1], first=L[0], dd=last&&first&&L.length>1?Math.round((last.v-first.v)*10)/10:null, today=last&&last.d===TODAY;
  c.innerHTML='<div class="row"><span class="label">אחוז שומן מהמשקל החכם</span>'+(last?'<span class="sub">'+(today?'נרשם היום':'אחרון '+last.d.slice(8,10)+'/'+last.d.slice(5,7))+'</span>':'')+'</div>'+
    (last?'<div class="bfrow"><b class="num bfv">'+last.v+'%</b>'+(dd!=null?'<span class="sub">'+(dd<0?'ירידה של '+(-dd):dd>0?'עלייה של '+dd:'ללא שינוי')+(dd?' מההתחלה':'')+'</span>':'')+bfSpark(L.map(function(x){ return x.v; }))+'</div>':'<p class="sub" style="margin:6px 0">אם יש לך משקל שמודד אחוז שומן, רושמים כאן פעם בשבוע באותו בוקר של השקילה. לא חובה.</p>')+
    '<form id="bfForm" class="bff"><input id="bfIn" inputmode="decimal" placeholder="למשל 22.5" aria-label="אחוז שומן"><button type="submit">שמירה</button></form>';
  c.querySelector('#bfForm').onsubmit=function(e){ e.preventDefault(); var v=parseFloat(String(c.querySelector('#bfIn').value).replace(',','.')); if(!(v>=3&&v<=60)){ toast('רושמים אחוז שומן בין 3 ל-60',1); return; }
    var prev=BF?BF.slice():[]; BF=(BF||[]).filter(function(x){ return x.d!==TODAY; }).concat([{d:TODAY,v:Math.round(v*10)/10}]); bfEnsure(); toast('נשמר · '+v+'%');
    api('bodyfat',{v:v}).then(function(r){ BF=r||BF; bfEnsure(); }).catch(function(er){ BF=prev; bfEnsure(); toast(er.message||'לא נשמר',1); }); }; }
var _renderBF=render; render=function(){ _renderBF.apply(this,arguments); try{ bfEnsure(); }catch(e){} };

/* 29.11.26 (P25): כאן הייתה השמעת הקלטות מתוך השיחה (.cvp) — נבנו רק בשיחה שהוסרה. הוסר */

/* ===== תשלום (רק כשאביאל מפעיל): יתרה מהלוח וכפתור לדף התשלום הקבוע שלו ===== */
function payHtml(){ var p=D&&D.pay; if(!p||!(Number(p.bal)>0)||!/^https:\/\//.test(String(p.link||''))) return '';
  return '<div class="news paycard"><div class="row"><b>יתרה לתשלום</b><small class="num">'+Number(p.bal).toLocaleString('he-IL')+' ₪</small></div><p>אפשר לשלם כאן בכרטיס אשראי, בדף התשלום המאובטח. אחרי התשלום אביאל מעדכן את היתרה.</p><a class="vplay" target="_blank" rel="noopener" href="'+esc(p.link)+'">לתשלום</a></div>'; }
/* ===== חידוש (27.10.26, אביאל אישר): שבוע לפני הסוף — באנר בבית; חודש חסד — תפריט, אימון ויומן מוסתרים מאחורי כרטיס חידוש, השקילה וההתקדמות פתוחות ===== */
function renewHtml(cls,title,txt,x){ return '<div class="card '+cls+'" style="border-color:var(--gold-d)"><b>'+esc(title)+'</b><div class="sub" style="margin:6px 0 12px;line-height:1.6">'+esc(txt)+'</div><a class="wa" style="background:var(--gold);border-color:var(--gold);color:#120f0a" href="'+esc(x.wa||'https://wa.me/972537718200')+'" target="_blank" rel="noopener">חידוש המנוי בוואטסאפ</a>'+(x.pay?'<a class="wa" style="margin-top:8px" href="'+esc(x.pay)+'" target="_blank" rel="noopener">לתשלום</a>':'')+'</div>'; }
function renderRenew(){ var g=D&&D.grace, e=D&&D.endsIn; document.body.classList.toggle('grace',!!g);
  document.querySelectorAll('.renewcard').forEach(function(n){ n.remove(); });
  var home=document.querySelector('section[data-view="home"]'); if(!home) return;
  var atHome=function(html){ var w=document.createElement('div'); w.innerHTML=html; var n=w.firstChild, c=home.querySelector('.card'); if(c) c.parentNode.insertBefore(n,c); else home.appendChild(n); };
  if(g){ atHome(renewHtml('renewcard','הליווי הסתיים',(g.end?'הליווי הסתיים ב-'+g.end+'. ':'')+'עוד '+g.grace+' ימים השקילות וההתקדמות נשארות פתוחות. התפריט והתוכנית חוזרים ברגע שמחדשים.',g));
    ['menu','train','food'].forEach(function(v){ var s=document.querySelector('section[data-view="'+v+'"]'); if(!s) return; var w=document.createElement('div'); w.innerHTML=renewHtml('renewcard gracecard',v==='menu'?'התפריט חוזר עם החידוש':v==='train'?'התוכנית חוזרת עם החידוש':'היומן חוזר עם החידוש','כל מה שרשמת שמור. מחדשים, וממשיכים בדיוק מאיפה שעצרת.',g); s.insertBefore(w.firstChild,s.firstChild); });
  } else if(e){ atHome(renewHtml('renewcard',e.days===0?'היום מסתיים הליווי':e.days===1?'מחר מסתיים הליווי':'עוד '+e.days+' ימים מסתיים הליווי','התהליך מסתיים ב-'+e.end+'. כדי להמשיך בלי הפסקה, מחדשים עכשיו.',e)); } }
var _renderRenew=render; render=function(){ _renderRenew.apply(this,arguments); try{ renderRenew(); }catch(er){} };
(function(){ var st=document.createElement('style'); st.textContent='body.grace section[data-view="menu"]>:not(.gracecard),body.grace section[data-view="train"]>:not(.gracecard),body.grace section[data-view="food"]>:not(.gracecard){display:none!important}'; document.head.appendChild(st); })();

/* ===== עדכון גרסה (27.10.26): אפליקציה שחוזרת מהרקע לא נטענת מחדש לבד. בודקים עדכון כשחוזרים אליה, ומציעים רענון בלחיצה — לא באמצע הקלדה. התור של הסטים שמור בטלפון, אז רענון לא מאבד כלום ===== */
(function(){ if(!('serviceWorker' in navigator)) return; var had=!!navigator.serviceWorker.controller, shown=false;
  var pend=false, inWo=function(){ try{ var w=ls('aviel_wo',null); return !!(w&&w.d===trkYmd(new Date()))||document.body.classList.contains('wkin'); }catch(e){ return false; } }; /* 29.11.26 (P14): לא באמצע אימון — מחכה ל"סיימתי" או ליציאה ממצב אימון */
  setInterval(function(){ if(pend&&!shown&&!inWo()){ pend=false; bar(); } },4000);
  var bar=function(){ if(shown) return; if(inWo()){ pend=true; return; } shown=true; var b=document.createElement('button'); b.type='button'; b.className='updbar'; b.innerHTML='<span>יש גרסה חדשה לאפליקציה</span><b>לרענון</b>';
    b.onclick=function(){ b.disabled=true; b.querySelector('b').textContent='מרענן…'; location.reload(); }; document.body.appendChild(b); };
  navigator.serviceWorker.addEventListener('controllerchange',function(){ if(had) bar(); had=true; });
  var chk=function(){ navigator.serviceWorker.getRegistration().then(function(r){ if(r) r.update(); }).catch(function(){}); };
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') chk(); }); setInterval(chk,30*60000);
  var st=document.createElement('style'); st.textContent='.updbar{position:fixed;left:max(16px,env(safe-area-inset-left,0px));right:max(16px,env(safe-area-inset-right,0px));top:calc(10px + env(safe-area-inset-top,0px));z-index:90;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border:0;border-radius:14px;background:var(--cta,var(--gold));color:var(--cta-t,var(--ink));font:inherit;font-weight:700;box-shadow:0 10px 30px -10px rgba(0,0,0,.45);text-align:start}.updbar b{white-space:nowrap;text-decoration:underline;text-underline-offset:3px}';
  document.head.appendChild(st); })();

/* ===== אימון שנעשה בלי "סיימתי" (27.10.26): יום קודם השבוע שבו נרשמו סטים ברוב התרגילים של האימון נספר כבוצע. היום עצמו לא — אולי עוד באמצע ===== */
var _doneMap0=doneMap; doneMap=function(){ var out=_doneMap0();
  try{ var p=P&&P.program, L=P&&P.lifts; if(!p||!L) return out; var days=(p.blocks||[]).filter(function(b){ return b.ex&&b.ex.length; }); if(!days.length) return out;
    var ws=weekStart(), dates=[]; for(var t=new Date(ws); trkYmd(t)<TODAY; t.setDate(t.getDate()+1)) dates.push(trkYmd(t));
    var used={}, add={}; Object.keys(out).forEach(function(k){ used[out[k]]=1; });
    days.forEach(function(day,i){ if(out[i]) return; var names=[]; try{ applySwaps(day).ex.forEach(function(e){ names.push(e.ex); }); }catch(e){} day.ex.forEach(function(e){ if(names.indexOf(e.ex)<0) names.push(e.ex); });
      var nEx=day.ex.length; for(var j=0;j<dates.length;j++){ var D=dates[j]; if(used[D]) continue; var hit={};
        names.forEach(function(n){ var h=L[n]&&L[n].hist; if(h&&h.some(function(x){ return x.d===D; })) hit[n]=1; });
        /* 29.10.26: תרגיל שמופיע גם באימון אחר לא מוכיח שעשו דווקא את האימון הזה (אימון 4 של אביאל סומן בטעות) — סופרים רק תרגילים ייחודיים */
        var uq=names.filter(function(n){ return days.every(function(d2,j2){ return j2===i||!d2.ex.some(function(e2){ return e2.ex===n; }); }); }), hu=uq.filter(function(n){ return hit[n]; }).length;
        var ok=uq.length>=2?hu>=Math.max(2,Math.ceil(uq.length*0.6)):Object.keys(hit).length>=Math.max(3,Math.ceil(nEx*0.8));
        if(ok){ out[i]=D; add[i]=D; used[D]=1; break; } } });
    if(Object.keys(add).length){ var m=ls('aviel_done',{}); Object.keys(add).forEach(function(k){ m[k]=add[k]; }); lsSet('aviel_done',m); } }catch(e){}
  return out; };

/* ===== רינדור מחדש של האימון לא מוחק משקל/חזרות שהוקלדו בשורה שעוד לא סומנה (27.10.26) ===== */
var _renderTrainK=renderTrain; renderTrain=function(){ var keep={}, cnt={};
  var DR=ls('aviel_draft',{}); if(DR.d!==TODAY) DR={d:TODAY,v:{}}; Object.keys(DR.v).forEach(function(k){ if(k.indexOf(DAY+'|')===0) keep[k.slice(String(DAY).length+1)]=DR.v[k]; }); /* טיוטה מהפעם הקודמת */
  try{ document.querySelectorAll('#progBox form.setrow').forEach(function(f){ var i=f.dataset.i; cnt[i]=(cnt[i]||0)+1; if(f.classList.contains('ok')) return; var ins=f.querySelectorAll('input'), sel=f.querySelector('select'); if(f.dataset.typed) keep[i+'|'+cnt[i]]=[ins[0].value,ins[1].value,sel?sel.value:'']; }); }catch(e){}
  _renderTrainK.apply(this,arguments); cnt={};
  try{ document.querySelectorAll('#progBox form.setrow').forEach(function(f){ var i=f.dataset.i; cnt[i]=(cnt[i]||0)+1; var v=keep[i+'|'+cnt[i]], ins=f.querySelectorAll('input'), sel=f.querySelector('select');
    if(v&&!f.classList.contains('ok')){ ins[0].value=v[0]; ins[1].value=v[1]; if(sel) sel.value=v[2]; f.dataset.typed=1; }
    var dk=DAY+'|'+i+'|'+cnt[i]; if(f.classList.contains('ok')){ if(DR.v[dk]){ delete DR.v[dk]; lsSet('aviel_draft',DR); } return; }
    var sv=function(){ f.dataset.typed=1; DR.v[dk]=[ins[0].value,ins[1].value,sel?sel.value:'']; lsSet('aviel_draft',DR); }; f.addEventListener('input',sv); f.addEventListener('change',sv); }); }catch(e){} };

/* נעילת מנוי: חוזרים לאפליקציה אחרי חידוש בוואטסאפ → טוענים מחדש ובודקים שוב (27.10.26) */
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible'&&typeof LOCKED!=='undefined'&&LOCKED) location.reload(); });

/* ===== מים (28.10.26, אביאל): בקבוק עם קווי ml, כל "+" = חצי ליטר עד היעד. היעד מאביאל (מתאמן/ת), אחרת 35 מ״ל לק״ג ===== */
function litres(ml){ var v=Math.round((+ml||0)/100)/10; return (v%1?v.toFixed(1):String(v)); }
function waterNow(){ var w=(D&&D.water)||{}, kg=D&&D.lastKg?+D.lastKg:0, goal=+w.goal||(kg?Math.min(4000,Math.max(2000,Math.round(kg*35/500)*500)):2500);
  var loc=ls('aviel_water',{}), ml=loc.d===TODAY?+loc.ml:(+w.ml||0); return {ml:ml,goal:goal}; }
var WAT_T=null, WAT_Q=Promise.resolve();
function waterSet(ml){ var g=waterNow().goal; ml=Math.max(0,Math.min(g,ml)); lsSet('aviel_water',{d:TODAY,ml:ml}); try{ if(D){ D.water=D.water||{}; D.water.ml=ml; } }catch(e){}
  clearTimeout(WAT_T); WAT_T=setTimeout(function(){ WAT_Q=WAT_Q.then(function(){ return api('water',{d:TODAY,ml:ml}).catch(function(e){ oqPut('water',{d:TODAY,ml:ml},e); }); }); },800); } /* 29.11.26 (P19): בלי קליטה — הערך האחרון נשמר בתור ויישלח כשחוזר חיבור */
function bottleSvg(ml,goal){ var H=150, top=22, h=H-top-8, f=Math.max(0,Math.min(1,ml/goal)), fy=top+h*(1-f), n=Math.round(goal/500), ticks='';
  for(var i=1;i<n;i++){ var y=top+h*(1-i/n); ticks+='<line x1="34" x2="46" y1="'+y+'" y2="'+y+'" class="btk"/><text x="50" y="'+(y+3.5)+'" class="btx">'+litres(i*500)+'</text>'; }
  return '<svg class="bottle" viewBox="0 0 80 '+H+'" role="img" aria-label="'+litres(ml)+' מתוך '+litres(goal)+' ליטר"><defs><clipPath id="bclip"><rect x="16" y="'+top+'" width="48" height="'+h+'" rx="12"/></clipPath></defs>'+
    '<rect x="30" y="4" width="20" height="12" rx="3" class="bcap"/><rect x="16" y="'+top+'" width="48" height="'+h+'" rx="12" class="bbody"/>'+
    '<rect clip-path="url(#bclip)" x="16" y="'+fy+'" width="48" height="'+(top+h-fy)+'" class="bfill"/>'+ticks+'</svg>'; }
/* 22.11.26 (אביאל): לחיצה על המים הקפיצה את המסך למטה — כל הבית נבנה מחדש והכפתור שבפוקוס נעלם. שומרים את כרטיס המים באותו מקום על המסך */
function scrollBoxOf(n){ for(var e=n&&n.parentElement;e&&e!==document.body;e=e.parentElement){ var o=getComputedStyle(e).overflowY; if((o==='auto'||o==='scroll')&&e.scrollHeight>e.clientHeight) return e; } return null; }
function keepSpot(id,fn){ var a=document.getElementById(id); if(a&&!a.getClientRects().length) a=null; var y0=a?a.getBoundingClientRect().top:null, box=a?scrollBoxOf(a):null;
  try{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); }catch(e){}
  fn(); if(y0==null) return;
  var fix=function(){ var b=document.getElementById(id); if(!b) return; var dy=b.getBoundingClientRect().top-y0; if(Math.abs(dy)<1) return; if(box) box.scrollTop+=dy; else window.scrollBy(0,dy); };
  fix(); try{ requestAnimationFrame(fix); }catch(e){} setTimeout(fix,60); setTimeout(fix,250); }
function renderWV(today){ if(!D) return; var el=document.getElementById('wvCard'); if(!el){ el=document.createElement('div'); el.id='wvCard'; el.className='card wv'; today.parentNode.insertBefore(el,today.nextSibling); }
  var w=waterNow(), full=w.ml>=w.goal, V=(D&&D.vit)||{list:[],done:[]}, vl=V.list||[], vd=(ls('aviel_vit',{}).d===TODAY?ls('aviel_vit',{}).done:V.done)||[];
  el.innerHTML='<div class="wvrow"><div class="wvb">'+bottleSvg(w.ml,w.goal)+'</div><div class="wvt"><h2 class="tdh">מים</h2><div class="wvn num"><b>'+litres(w.ml)+'</b> / '+litres(w.goal)+' ליטר</div>'+
    '<div class="sub">'+(full?'סגרת את יעד המים להיום':'עוד '+litres(w.goal-w.ml)+' ליטר להיום')+'</div><div class="wvbtn"><button type="button" id="wPlus"'+(full?' disabled':'')+'>+ חצי ליטר</button>'+(w.ml>0?'<button type="button" class="ghost sm" id="wMinus" aria-label="הורדת חצי ליטר">−</button>':'')+'</div></div></div>'+
    '<div class="vit"><div class="row"><h2 class="tdh">ויטמינים ותוספים</h2>'+(vl.length?'<span class="tdn num">'+vd.filter(function(x){ return vl.some(function(v){ return v.n===x; }); }).length+'/'+vl.length+'</span>':'')+'</div>'+
    (vl.length?'<div class="habits" role="group" aria-label="ויטמינים להיום">'+vl.map(function(v){ var on=vd.indexOf(v.n)>=0; return '<button type="button" class="hb'+(on?' on':'')+'" data-v="'+esc(v.n)+'" aria-pressed="'+on+'"><span class="tdc">'+(on?IC_OK:'')+'</span><span>'+esc(v.n)+(v.dose||v.when?' <small>'+esc([v.dose,v.when].filter(Boolean).join(' · '))+'</small>':'')+'</span>'+(v.by!=='c'?'<span class="vx" data-x="'+esc(v.n)+'" role="button" aria-label="הסרה">×</span>':'')+'</button>'; }).join('')+'</div>':'<div class="sub">מה לוקחים כל יום? מוסיפים כאן ומסמנים כל יום.</div>')+
    '<form class="vadd"><input maxlength="40" placeholder="למשל: ויטמין D, אומגה 3, קריאטין" aria-label="הוספת ויטמין"><button type="submit" class="ghost sm">הוספה</button></form></div>';
  var pl=el.querySelector('#wPlus'); if(pl) pl.onclick=function(){ keepSpot('wvCard',function(){ waterSet(w.ml+500); renderTodayCard(); }); if(waterNow().ml>=w.goal) toast('יעד המים הושלם'); };
  var mi=el.querySelector('#wMinus'); if(mi) mi.onclick=function(){ keepSpot('wvCard',function(){ waterSet(w.ml-500); renderTodayCard(); }); };
  var saveVit=function(done,list){ lsSet('aviel_vit',{d:TODAY,done:done}); if(D){ D.vit=D.vit||{}; D.vit.done=done; if(list) D.vit.list=list; } api('vit',list?{d:TODAY,done:done,list:list}:{d:TODAY,done:done}).then(function(r){ if(r&&D){ D.vit.list=r.list; } }).catch(function(e){ oqPut('vit',list?{d:TODAY,done:done,list:list}:{d:TODAY,done:done},e); }); }; /* 29.11.26 (P19) */
  el.querySelectorAll('[data-v]').forEach(function(b){ b.onclick=function(ev){ if(ev.target.closest('.vx')) return; var n=b.dataset.v, d=vd.slice(), i=d.indexOf(n); if(i>=0) d.splice(i,1); else d.push(n); keepSpot('wvCard',function(){ saveVit(d); renderWV(today); }); }; });
  el.querySelectorAll('.vx').forEach(function(x){ x.onclick=function(){ var n=x.dataset.x, L=vl.filter(function(v){ return v.n!==n; }); saveVit(vd.filter(function(z){ return z!==n; }),L); renderWV(today); }; });
  el.querySelector('.vadd').onsubmit=function(ev){ ev.preventDefault(); var i=this.querySelector('input'), n=String(i.value||'').trim().slice(0,40); if(!n) return; if(vl.some(function(v){ return v.n===n; })){ i.value=''; return; } saveVit(vd,vl.concat([{n:n,by:'m'}])); i.value=''; renderWV(today); }; }
(function(){ var st=document.createElement('style'); st.textContent='.wv .wvrow{display:flex;gap:16px;align-items:center}.wv .wvb{flex:0 0 74px}.bottle{width:74px;height:auto;display:block}.bottle .bbody{fill:none;stroke:var(--line,#2c2c34);stroke-width:2}.bottle .bcap{fill:var(--line,#2c2c34)}.bottle .bfill{fill:var(--gold,#d4ac5b);opacity:.85;transition:y .5s ease,height .5s ease}.bottle .btk{stroke:var(--mute,#9d9aa6);stroke-width:1.2}.bottle .btx{font-size:8px;fill:var(--mute,#9d9aa6)}.wv .wvt{flex:1;min-width:0}.wv .wvn{font-size:15px;margin:2px 0}.wv .wvn b{font-size:26px}.wv .wvbtn{display:flex;gap:8px;margin-top:10px}.wv .wvbtn button:first-child{flex:1}.wv .vit{margin-top:16px;border-top:1px solid var(--line,#2c2c34);padding-top:12px}.wv .vit small{color:var(--mute,#9d9aa6);font-weight:500}.wv .vx{margin-inline-start:auto;padding:0 6px;color:var(--mute,#9d9aa6);font-size:18px;line-height:1}.wv .vadd{display:flex;gap:8px;margin-top:10px}.wv .vadd input{flex:1;min-width:0}@media (prefers-reduced-motion:reduce){.bottle .bfill{transition:none}}'; document.head.appendChild(st); })();

/* צילום ארוחה גם מתוך התפריט (28.10.26) — אותו ניתוח כמו ביומן */
var _renderMenuShot=renderMenu; renderMenu=function(){ _renderMenuShot.apply(this,arguments); try{ var mb=document.getElementById('menuBox'); if(!mb||document.getElementById('menuShot')) return; var b=document.createElement('button'); b.type='button'; b.id='menuShot'; b.className='ghost shotbtn'; b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>צילום ארוחה והערכת קלוריות</span>'; b.onclick=function(){ var i=document.getElementById('msIn'); if(i) i.click(); }; mb.parentNode.insertBefore(b,mb); }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='.shotbtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin:0 0 12px}.shotbtn svg{width:20px;height:20px}'; document.head.appendChild(st); })();

/* ===== מסך התקדמות (28.10.26, אביאל: "יותר ברור ופחות מסובך"): סיכום של 3 מספרים + משפט אחד, ואז לשונית אחת בכל פעם ===== */
var PROG_PANE=ls('aviel_ppane','w');
function progPaneOf(card){ var t=((card.querySelector('h2,h3,.label,.lbl,.gh,b')||card).textContent||''); return /תמונות/.test(t)?'ph':/^\s*כוח/.test(t)?'st':/היקפים/.test(t)?'me':'w'; }
function progLayout(){ var sec=document.querySelector('section[data-view="prog"]'); if(!sec||!D) return; var stack=sec.querySelector('.stack'); if(!stack) return;
  var sub=sec.querySelector(':scope > .sub'); if(sub) sub.hidden=true;
  var hero=document.getElementById('progHero'); if(!hero){ hero=document.createElement('div'); hero.id='progHero'; hero.className='card phero'; stack.parentNode.insertBefore(hero,stack); }
  var wk=D.weekly||[], last=D.lastKg!=null?+D.lastKg:(wk.length?wk[wk.length-1]:null), first=D.firstKg!=null?+D.firstKg:(wk.length?wk[0]:null), tot=(last!=null&&first!=null)?Math.round((last-first)*10)/10:null, wd=wk.length>1?Math.round((wk[wk.length-1]-wk[wk.length-2])*10)/10:null;
  try{ var a7=wkAvg(7,0), a14=wkAvg(14,7); if(a7!=null&&a14!=null) wd=Math.round((a7-a14)*10)/10; }catch(e){} /* 29.11.26 (P21): אותו מספר שבועי כמו בבית — ממוצע 7 ימים בלי שקילה חריגה */
  var since=new Date(); since.setDate(since.getDate()-30); var s30=trkYmd(since), days={}; Object.keys((P&&P.lifts)||{}).forEach(function(k){ (P.lifts[k].hist||[]).forEach(function(h){ if(h.d&&h.d>=s30) days[h.d]=1; }); }); var tr=Object.keys(days).length;
  var down=goalDir()<0, up=goalDir()>0, good=wd==null?null:(down?wd<0:up?wd>0:Math.abs(wd)<=0.3); /* 29.11.26 (P21): כיוון המטרה כמו בבית */
  var fmt=function(v){ return v==null?'—':(v>0?'+':'')+v; };
  /* 1.11.26 (אביאל): בלי "לא זז לכיוון" שמבאס. שבוע הפוך מקבל הסבר רגוע + כמה כבר עשית מההתחלה */
  var totGood=tot!=null&&(down?tot<0:up?tot>0:false), ab=function(v){ return Math.abs(v); };
  var verdict=wd==null?'עוד שבוע של שקילות, ונראה כאן אם הכיוון נכון':good?'השבוע בכיוון הנכון. ממשיכים בדיוק ככה':(down||up)?(totGood?'קפיצה קטנה השבוע, זה טבעי. מההתחלה: '+(down?'ירידה':'עלייה')+' של '+ab(tot)+' ק״ג':'שבוע של תנודות, זה חלק מהדרך. ממשיכים לפי התוכנית'):'השבוע יציב';
  if(good===false&&totGood) good=null;
  hero.innerHTML='<div class="phv'+(good===false?' warn':good?' ok':'')+'">'+esc(verdict)+'</div><div class="phg"><div><b class="num" dir="ltr">'+fmt(tot)+'</b><small>ק״ג מההתחלה</small></div><div><b class="num" dir="ltr">'+fmt(wd)+'</b><small>ק״ג השבוע</small></div><div><b class="num">'+tr+'</b><small>אימונים ב-30 יום</small></div></div>';
  var seg=document.getElementById('progSeg'); if(!seg){ seg=document.createElement('div'); seg.id='progSeg'; seg.className='pseg'; seg.setAttribute('role','tablist'); stack.parentNode.insertBefore(seg,stack); }
  var P4=[['w','משקל'],['st','כוח'],['me','היקפים'],['ph','תמונות']]; if(typeof npOn==='function'&&npOn()){ P4=P4.filter(function(x){ return x[0]!=='st'; }); if(PROG_PANE==='st') PROG_PANE='w'; } /* 5.11.26: רק תפריט — בלי לשונית כוח */
  seg.innerHTML=P4.map(function(x){ return '<button type="button" role="tab" data-pp="'+x[0]+'" aria-selected="'+(PROG_PANE===x[0])+'">'+x[1]+'</button>'; }).join('');
  seg.querySelectorAll('[data-pp]').forEach(function(b){ b.onclick=function(){ PROG_PANE=b.dataset.pp; lsSet('aviel_ppane',PROG_PANE); progLayout(); }; });
  [].forEach.call(stack.children,function(c){ c.classList.toggle('pphide',progPaneOf(c)!==PROG_PANE); }); }
var _showPL=show; show=function(v){ _showPL.apply(this,arguments); if(v==='prog') setTimeout(function(){ try{ progLayout(); }catch(e){} },0); };
var _renderPL=render; render=function(){ _renderPL.apply(this,arguments); try{ if(!document.querySelector('section[data-view="prog"]').hidden) progLayout(); }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='.pphide{display:none!important}.phero{display:flex;flex-direction:column;gap:12px}.phv{font-weight:700;font-size:16px;padding:10px 12px;border-radius:12px;background:var(--panel2,#202026)}.phv.ok{color:var(--good,#5cc489)}.phv.warn{color:var(--warn,#e8a54a)}.phg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}.phg b{display:block;font-size:24px}.phg small{color:var(--mute,#9d9aa6);font-size:12px}.pseg{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:4px;margin:12px 0;border-radius:14px;background:var(--panel2,#202026);border:1px solid var(--line,#2c2c34)}.pseg button{border:0;background:none;color:var(--mute,#9d9aa6);font:inherit;font-weight:700;padding:9px 4px;border-radius:10px}.pseg button[aria-selected="true"]{background:var(--gold,#d4ac5b);color:var(--ink,#0d0d0f)}'; document.head.appendChild(st); })();

/* ===== לשונית המדריכים (28.10.26) ===== */
function renderGuides(){ var box=document.getElementById('gdBox'); if(!box) return; if(GUIDES==null){ guidesHtml(); return; }
  if(!GUIDES.length){ box.innerHTML='<div class="card gempty"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg><b>המדריכים בדרך</b><div class="sub">כל מדריך שאביאל מעלה יופיע כאן.</div></div>'; return; }
  var tp=function(g){ var x=(g.t||'')+' '+(g.d||''); return /מתכונ|בישול/.test(x)?'מתכונים':/תוסף|תוספי|קריאטין|ויטמין/.test(x)?'תוספים':/פסח|מימונה|חנוכה|כיפור|העצמאות|שבת|שישי|טסים|חופש|אלכוהול|יציאות|בחוץ/.test(x)?'חגים ויציאות':/אימון|ידיים|בטן|גב|חזה|רגליים|ישבן|שריר|כוח|מסה|פיק|תחרות/.test(x)?'אימון':/סופר|עגלה|עגלת|קני|נקניק|מעדני|חלבון|מזונ|קלורי|תזונ|אוכל|נשנוש|ארוח/.test(x)?'תזונה':'אורח חיים'; }; /* 29.10.26: 40 מדריכים → קטגוריות */
  var T=['הכל'].concat(['תזונה','אימון','חגים ויציאות','תוספים','מתכונים','אורח חיים'].filter(function(k){ return GUIDES.some(function(g){ return tp(g)===k; }); }));
  var gid=function(u){ var m=String(u||'').match(/\/d\/([\w-]{20,})|[?&]id=([\w-]{20,})/); return m?(m[1]||m[2]):''; };
  box.innerHTML='<input type="search" id="gdQ" class="gdq" placeholder="חיפוש מדריך…" aria-label="חיפוש מדריך"><div class="gdt2">'+T.map(function(k,i){ return '<button type="button" data-gt="'+k+'" class="'+(i?'':'on')+'">'+k+'</button>'; }).join('')+'</div><div class="gdgrid" id="gdGrid"></div>';
  var cur='הכל', draw=function(){ var q=String($('#gdQ').value||'').trim(), L=GUIDES.filter(function(g){ return (cur==='הכל'||tp(g)===cur)&&(!q||((g.t||'')+' '+(g.d||'')).indexOf(q)>=0); });
    $('#gdGrid').innerHTML=L.length?L.map(function(g){ var id=gid(g.u); var cov=/aviel112\.github\.io\/aviel-app\/guides\/.+\.pdf$/.test(g.u)?g.u.replace(/\.pdf$/,'.jpg'):(id?'https://drive.google.com/thumbnail?id='+id+'&sz=w400':''); /* 29.10.26: מדריכים מהאתר — כריכה מקומית, נפתח מיד */
      return '<a class="gdcv" target="_blank" rel="noopener" href="'+esc(g.u)+'"><span class="gdim">'+(cov?'<img loading="lazy" alt="" src="'+esc(cov)+'" onerror="this.remove()">':'')+'<em>'+esc(tp(g))+'</em></span><b>'+esc(g.t)+'</b>'+(g.d?'<small>'+esc(g.d)+'</small>':'')+'</a>'; }).join(''):'<div class="sub">לא נמצא מדריך כזה.</div>'; };
  $('#gdQ').oninput=draw; box.querySelectorAll('[data-gt]').forEach(function(b){ b.onclick=function(){ cur=b.dataset.gt; box.querySelectorAll('[data-gt]').forEach(function(x){ x.classList.toggle('on',x===b); }); draw(); }; }); draw(); }
(function(){ var st=document.createElement('style'); st.textContent='.gdq{width:100%;margin:0 0 10px;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:inherit;font-size:16px}.gdt2{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;padding-bottom:2px}.gdt2 button{flex:none;min-height:0;border-radius:999px;padding:7px 14px;border:1px solid var(--line);background:var(--panel);color:var(--mute);font-weight:700;font-size:14px}.gdt2 button.on{background:var(--gold);border-color:var(--gold);color:#16130c}.gdgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.gdcv{display:flex;flex-direction:column;gap:4px;text-decoration:none;color:inherit;background:var(--panel);border:1px solid var(--line);border-radius:16px;overflow:hidden;padding-bottom:10px;min-width:0}.gdcv .gdim{position:relative;display:block;aspect-ratio:4/3;background:linear-gradient(135deg,#1d1a14,#2a2416);overflow:hidden}.gdcv img{width:100%;height:100%;object-fit:cover;display:block}.gdcv em{position:absolute;top:8px;right:8px;font-style:normal;font-size:11px;font-weight:800;background:rgba(0,0,0,.6);color:var(--gold);padding:2px 8px;border-radius:99px}.gdcv b{padding:0 10px;font-size:14.5px;line-height:1.35}.gdcv small{padding:0 10px;color:var(--mute);font-size:12px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'; document.head.appendChild(st); })();
var _showGd=show; show=function(v){ _showGd.apply(this,arguments); if(v==='guides') renderGuides(); };
(function(){ var st=document.createElement('style'); st.textContent='.gdc{display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit}.gdc .gdn{flex:0 0 34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--panel2,#202026);color:var(--gold,#d4ac5b);font-weight:800}.gdc .gdt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.gdc small{color:var(--mute,#9d9aa6)}.gdc .gdo{color:var(--gold,#d4ac5b);font-weight:700;font-size:14px}.board .bbar{display:block;height:5px;margin-top:5px;border-radius:9px;background:var(--line,#2c2c34);overflow:hidden}.board .bbar i{display:block;height:100%;background:var(--gold,#d4ac5b);border-radius:9px}.board .bname{display:flex;flex-direction:column}.board .bgap{text-align:center;color:var(--mute,#9d9aa6);line-height:1}'; document.head.appendChild(st); })();
/* ===== צ׳ק-אין שבועי פתוח רק משבת בערב (17:00) עד ראשון בערב (21:00) — אביאל, 28.10.26 ===== */
function ciOpen(){ var d=new Date(), w=d.getDay(), h=d.getHours(); if(D&&D.ciDue===false) return false; return (w===6&&h>=17)||(w===0&&h<21); } /* כל שבועיים: השרת קובע אם הסופ״ש הזה בתור */
var _renderCi=render; render=function(){ _renderCi.apply(this,arguments); try{ var f=document.getElementById('ciForm'), card=f&&f.closest('.card'); if(card) card.hidden=!ciOpen()&&!(D&&D.checkinDone&&new Date().getDay()===0); }catch(e){} };
var _todayItemsCi=todayItems; todayItems=function(){ var it=_todayItemsCi.apply(this,arguments); return ciOpen()?it:it.filter(function(x){ return x.k!=='c'; }); };

/* ===== סיכום שבועי (28.10.26): ימי מים ותוספים מההיסטוריה בשרת + היום מהטלפון ===== */
function wkWater(keys){ var w=(D&&D.water)||{}, lg=w.log||{}, g=waterNow().goal; return keys.filter(function(k){ var ml=k===TODAY?waterNow().ml:+lg[k]||0; return ml>=g; }).length; }
function wkVit(keys){ var V=(D&&D.vit)||{}, L=V.list||[]; if(!L.length) return null; var lg=V.log||{}, loc=ls('aviel_vit',{}); return keys.filter(function(k){ var dn=k===TODAY&&loc.d===TODAY?loc.done:(lg[k]||[]); return L.every(function(v){ return (dn||[]).indexOf(v.n)>=0; }); }).length; }
function reportOpen(){ var d=new Date(), w=d.getDay(), h=d.getHours(); return (w===6&&h>=17)||(w===0&&h<21); }
function weekReport(){ var keys=weekKeys(), wk=(D&&D.weekly)||[], wd=wk.length>1?Math.round((wk[wk.length-1]-wk[wk.length-2])*10)/10:null, week=(D&&D.week)||[], ws=weekStart().getTime();
  var st=week.filter(function(x){ return x.steps!=null&&new Date(x.d+'T12:00:00').getTime()>=ws; }).map(function(x){ return +x.steps; }), sAvg=st.length?Math.round(st.reduce(function(a,b){ return a+b; },0)/st.length):null;
  var p=P&&P.program, days=p&&p.blocks?p.blocks.filter(function(b){ return b.ex&&b.ex.length; }).length:0, tr=Object.keys(doneMap()).length, wv=wkWater(keys), vt=wkVit(keys);
  var best=null; Object.keys((P&&P.lifts)||{}).forEach(function(ex){ (P.lifts[ex].hist||[]).forEach(function(hh){ if(hh.d>=keys[0]&&hh.kg>=P.lifts[ex].best&&(!best||hh.kg>best.kg)) best={ex:ex,kg:hh.kg}; }); });
  var f=function(v){ return v==null?'—':(v>0?'+':'')+v; };
  return {rows:[['משקל (ממוצע שבועי)',f(wd)+' ק״ג',1],['צעדים ביום',sAvg!=null?sAvg.toLocaleString('he-IL'):'—'],['אימונים',days?tr+' מתוך '+days:String(tr)],['ימי יעד מים',wv+' מתוך 7']].concat(vt!=null?[['ימי תוספים מלאים',vt+' מתוך 7']]:[]), best:best}; }
function weekReportShow(){ var r=weekReport(), first=(D&&D.first)||'', ov=document.createElement('div'); ov.className='msov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','השבוע שלך');
  ov.innerHTML='<div class="msbox wrep"><h2>השבוע של '+esc(first)+'</h2><div class="wrl">'+r.rows.map(function(x){ return '<div><span>'+x[0]+'</span><b class="num">'+(x[2]?'<bdi dir="ltr">'+esc(String(x[1]).replace(' ק״ג',''))+'</bdi> ק״ג':esc(x[1]))+'</b></div>'; }).join('')+'</div>'+(r.best?'<p class="msnote">שיא של השבוע: <b>'+esc(r.best.ex)+'</b> · '+r.best.kg+' ק״ג</p>':'')+(D&&D.focus?'<p class="sub">הנקודה של השבוע: '+esc(D.focus)+'</p>':'')+'<button type="button" id="wrShare">שיתוף</button><button type="button" class="ghost" id="wrX">סגירה</button></div>';
  document.body.appendChild(ov); var close=function(){ ov.remove(); }; ov.querySelector('#wrX').onclick=close; ov.addEventListener('click',function(e){ if(e.target===ov) close(); });
  ov.querySelector('#wrShare').onclick=function(){ var t='השבוע שלי עם אביאל:\n'+r.rows.map(function(x){ return x[0]+': '+x[1]; }).join('\n')+(r.best?'\nשיא: '+r.best.ex+' '+r.best.kg+' ק״ג':''); if(navigator.share) navigator.share({text:t}).catch(function(){}); else { try{ navigator.clipboard.writeText(t); toast('הועתק'); }catch(e){} } }; }
/* כרטיסים בראש הבית: הנקודה של השבוע (מאביאל, כל השבוע) + הסיכום השבועי (שבת בערב עד ראשון בערב) */
var _renderTodayWR=renderTodayCard; renderTodayCard=function(){ _renderTodayWR.apply(this,arguments); try{ var el=document.getElementById('todayCard'); if(!el||!D) return; var top=document.getElementById('wkTop'); if(!top){ top=document.createElement('div'); top.id='wkTop'; el.parentNode.insertBefore(top,el); }
  top.innerHTML=(D.focus?'<div class="card wfocus"><small>היעדים שלך השבוע מאביאל</small>'+String(D.focus).split(' · ').map(function(x){ return '<b>'+esc(x)+'</b>'; }).join('')+'</div>':'')+(reportOpen()?'<button type="button" class="card wrbtn" id="wrOpen"><span><b>השבוע שלך במסך אחד</b><small>משקל, צעדים, אימונים, מים ותוספים</small></span>'+IC_GO+'</button>':'');
  var b=document.getElementById('wrOpen'); if(b) b.onclick=weekReportShow; }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='.wfocus{display:flex;flex-direction:column;gap:4px;border-color:var(--gold,#d4ac5b)}.wfocus small{color:var(--gold,#d4ac5b);font-weight:700}.wfocus b{font-size:18px}.wrbtn{display:flex;align-items:center;gap:10px;width:100%;text-align:start;font:inherit;color:inherit}.wrbtn span{flex:1;display:flex;flex-direction:column}.wrbtn small{color:var(--mute,#9d9aa6)}.wrbtn svg{width:20px;height:20px}.wrep{text-align:start}.wrep h2{text-align:center}.wrl{display:flex;flex-direction:column}.wrl div{display:flex;justify-content:space-between;align-items:baseline;padding:10px 2px;border-bottom:1px solid var(--line,#2c2c34)}.wrl b{font-size:18px}#wkTop{display:flex;flex-direction:column;gap:12px;margin-bottom:12px}#wkTop:empty{display:none}'; document.head.appendChild(st); })();

/* ===== מה רואים באפליקציה (28.10.26): אביאל מדליק/מכבה חלקים לכולם או למתאמן/ת מסוים/ת. D.feat מהשרת ===== */
function FEAT(k){ return !(D&&D.feat&&D.feat[k]===false); }
function applyFeat(){ try{ var mv=document.querySelector('section[data-view="menu"]'); if(P&&P.mode==='ערכים'&&mv&&!mv.hidden) show('food'); }catch(e){} /* לשונית התפריט מוסתרת במעקב לפי ערכים — גם אם נשמרה כלשונית האחרונה */
  if(!D||!D.feat) return; var hide=function(sel,off){ document.querySelectorAll(sel).forEach(function(e){ e.classList.toggle('fhide',!!off); }); };
  hide('#mOpen,#mForm',!FEAT('measure')&&!(CTASKS||[]).some(function(t){ return t.kind==='measure'&&!t.done; })); /* היקפים: אביאל מפעיל למי שמודד לבד */
  hide('#tabs button[data-tab="guides"]',!FEAT('guides')); hide('#tabs button[data-tab="food"]',!FEAT('food'));
  hide('.mealshot,#menuShot',!FEAT('meal'));
  hide('#sForm,#sgoal',!FEAT('steps')); /* רק טופס הצעדים — הוא באותו כרטיס של השקילה */
  hide('#progSeg [data-pp="ph"]',!FEAT('photos')); if(!FEAT('photos')&&PROG_PANE==='ph'){ PROG_PANE='w'; }
  var wc=document.getElementById('wvCard'); if(wc){ var wr=wc.querySelector('.wvrow'), vt=wc.querySelector('.vit'), vl=(D.vit&&D.vit.list)||[]; if(wr) wr.classList.toggle('fhide',!FEAT('water')); if(vt) vt.classList.toggle('fhide',!FEAT('vit')||(!vl.length&&!FEAT('vitAdd'))); hide('#wvCard .vadd,#wvCard .vx',!FEAT('vitAdd')); wc.classList.toggle('fhide',!FEAT('water')&&(!FEAT('vit')||(!vl.length&&!FEAT('vitAdd')))); if(vt&&!FEAT('water')) vt.style.borderTop='0'; } }
var _ciOpenF=ciOpen; ciOpen=function(){ return FEAT('checkin')&&_ciOpenF(); };
var _repOpenF=reportOpen; reportOpen=function(){ return FEAT('report')&&_repOpenF(); };
var _boardF=boardHtml; boardHtml=function(){ return FEAT('board')?_boardF.apply(this,arguments):''; };
var _photoDueF=photoDueHtml; photoDueHtml=function(){ return FEAT('photos')?_photoDueF.apply(this,arguments):''; };
var _todayItemsF=todayItems; todayItems=function(){ var it=_todayItemsF.apply(this,arguments); return it.filter(function(x){ return !(x.k==='wa'&&!FEAT('water')); }); };
var _renderF=render; render=function(){ _renderF.apply(this,arguments); try{ applyFeat(); }catch(e){} };
var _renderTodayF=renderTodayCard; renderTodayCard=function(){ _renderTodayF.apply(this,arguments); try{ applyFeat(); }catch(e){} };
var _progLayoutF=progLayout; progLayout=function(){ if(D&&!FEAT('photos')&&PROG_PANE==='ph') PROG_PANE='w'; _progLayoutF.apply(this,arguments); try{ applyFeat(); }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='.fhide{display:none!important}'; document.head.appendChild(st); })();

/* ===== מצב מנהל: בחירת תמונה לתרגיל מתוך 873 התרגילים של המאגר. נשמר בשרת לכל המתאמנים ===== */
var EXDB=null;
function exImgPick(name){ var ov=document.createElement('div'); ov.className='msov'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','בחירת תמונה');
  ov.innerHTML='<div class="msbox expick"><h2>תמונה ל: '+esc(name)+'</h2><input id="xpQ" placeholder="חיפוש באנגלית, למשל reverse fly / pec deck" dir="ltr"><div id="xpL" class="xpgrid"><div class="sub">טוען…</div></div><button type="button" class="ghost" id="xpReset">חזרה לתמונה האוטומטית</button><button type="button" class="ghost" id="xpX">סגירה</button></div>';
  document.body.appendChild(ov); var close=function(){ ov.remove(); }; ov.querySelector('#xpX').onclick=close;
  var save=function(id){ ov.querySelector('#xpL').innerHTML='<div class="sub">שומר…</div>'; api('eximg',{n:exKey(name),id:id}).then(function(o){ P.exOvr=o; close(); document.querySelectorAll('.exthumb').forEach(function(b){ b.remove(); }); addExImgs(); toast(id?'התמונה הוחלפה לכל המתאמנים':'חזר לתמונה האוטומטית'); }).catch(function(e){ toast(e.message||'לא נשמר',1); close(); }); };
  ov.querySelector('#xpReset').onclick=function(){ save(''); };
  var draw=function(q){ var L=EXDB||[], w=String(q||'').toLowerCase().split(/\s+/).filter(Boolean), r=L.filter(function(x){ var t=(x[1]+' '+x[0]+' '+x[2]+' '+x[3]).toLowerCase(); return w.every(function(k){ return t.indexOf(k)>=0; }); }).slice(0,30);
    ov.querySelector('#xpL').innerHTML=r.length?r.map(function(x){ return '<button type="button" data-xp="'+esc(x[0])+'"><img loading="lazy" alt="" src="'+EXIMG.base+x[0]+'/0.jpg"><small dir="ltr">'+esc(x[1])+'</small></button>'; }).join(''):'<div class="sub">אין תוצאות. מנסים מילה אחרת באנגלית.</div>';
    ov.querySelectorAll('[data-xp]').forEach(function(b){ b.onclick=function(){ save(b.dataset.xp); }; }); };
  var go=function(){ var q=ov.querySelector('#xpQ'); q.oninput=function(){ draw(q.value); }; var cur=exImgFor(name)||''; q.value=cur.replace(/_/g,' ').toLowerCase().split(' ').slice(0,2).join(' '); draw(q.value); q.focus(); };
  if(EXDB) go(); else fetch('../data/exercise-db-ids.json').then(function(r){ return r.json(); }).then(function(d){ EXDB=d; go(); }).catch(function(){ ov.querySelector('#xpL').innerHTML='<div class="sub">לא נטען, נסו שוב</div>'; }); }
(function(){ var st=document.createElement('style'); st.textContent='.expick{max-height:88vh;overflow:auto;text-align:start}.expick h2{font-size:20px;text-align:center}.xpgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.xpgrid button{display:flex;flex-direction:column;gap:4px;padding:6px;border-radius:12px;border:1px solid var(--line,#2c2c34);background:var(--panel2,#202026);color:var(--text,#f2efe8);font:inherit}.xpgrid img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;background:#fff}.xpgrid small{font-size:10px;line-height:1.2;overflow:hidden;max-height:2.4em}'; document.head.appendChild(st); })();

/* ===== אביאל קובע, המתאמן רואה (28.10.26): יעד משקל מהשרת בלבד, תפריט או יומן — לא שניהם, בלי "סיכום ערכים" בתפריט ===== */
function coachRules(){ try{ lsSet('aviel_goal_kg',(D&&+D.goalKg)||0); }catch(e){}
  var mode=P&&P.mode, hasMenu=!!(P&&P.menu&&P.menu.blocks&&P.menu.blocks.length), useMenu=mode==='תפריט'||(mode!=='ערכים'&&hasMenu);
  document.querySelectorAll('#tabs button[data-tab="food"]').forEach(function(b){ b.classList.toggle('mhide',useMenu); });
  document.querySelectorAll('#tabs button[data-tab="menu"]').forEach(function(b){ b.classList.toggle('mhide',!useMenu); });
  var cur=(document.querySelector('section[data-view]:not([hidden])')||{}).dataset; cur=cur&&cur.view; if(useMenu&&cur==='food'&&!FREE_LOG) show('menu'); if(!useMenu&&cur==='menu') show('food'); }
var _renderMenuCR=renderMenu; renderMenu=function(){ if(P&&P.menu&&P.menu.blocks) P.menu.blocks=P.menu.blocks.filter(function(b){ return !/סיכום ערכים/.test(b.title||''); }); _renderMenuCR.apply(this,arguments); try{ coachRules(); }catch(e){} };
(function(){ var _shFL=show; show=function(v){ if(v!=='food') FREE_LOG=0; return _shFL.apply(this,arguments); }; })();
var _renderCR=render; render=function(){ try{ lsSet('aviel_goal_kg',(D&&+D.goalKg)||0); }catch(e){} _renderCR.apply(this,arguments); try{ coachRules(); }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='#trkGoal,#goalSet{display:none!important}.mhide{display:none!important}'; document.head.appendChild(st); })();

/* ===== אירובי (28.10.26, אביאל): אחרי כל אימון X דקות, יעד שבועי. מה שמפספסים — משלימים ביום אחר, נספר בשבוע ===== */
function cardioWeek(){ var C=D&&D.cardio; if(!C||!C.cfg) return null; var lg=C.log||{}, ws=weekStart(), tot=0, today=[];
  Object.keys(lg).forEach(function(k){ var t=new Date(k+'T12:00:00'); if(t>=ws){ (lg[k]||[]).forEach(function(x){ tot+=+x.min||0; }); } }); today=lg[TODAY]||[]; return {cfg:C.cfg, tot:tot, today:today}; }
function cardioLog(min,del){ var C=D&&D.cardio; if(!C) return; C.log=C.log||{}; var L=(C.log[TODAY]||[]).slice(); if(del!=null) L.splice(del,1); else L.push({min:min,type:C.cfg.type}); if(L.length) C.log[TODAY]=L; else delete C.log[TODAY];
  try{ renderCardio(); renderTodayCard(); }catch(e){} api('cardio',del!=null?{d:TODAY,del:del}:{d:TODAY,min:min,type:C.cfg.type}).then(function(r){ if(r&&r.log&&D.cardio) D.cardio.log=r.log; }).catch(function(e){ toast(e.message||'לא נשמר',1); }); }
function cardioHtml(where){ var w=cardioWeek(); if(!w) return ''; var c=w.cfg, pc=Math.min(100,Math.round(w.tot/c.weekly*100)), left=Math.max(0,c.weekly-w.tot), per=c.per||10;
  return '<div class="card cardio" data-where="'+where+'"><div class="cdh"><span>'+esc(c.type)+(where==='train'?' אחרי האימון':' השבוע')+'</span><small>'+(left?'עוד '+left+' דק׳':'היעד נסגר')+'</small></div>'+
    '<div class="cdn num"><b>'+w.tot+'</b><small>מתוך '+c.weekly+' דק׳</small></div><div class="cdbar'+(left?'':' ok')+'"><i style="width:'+pc+'%"></i></div>'+
    '<div class="sub cdsub">'+(left?(c.note?esc(c.note)+'. ':'')+'פספסת יום? משלימים בכל יום אחר':'סגרת את היעד השבועי, כל הכבוד')+'</div>'+
    '<div class="wvbtn"><button type="button" data-cmin="'+per+'">עשיתי '+per+' דק׳</button></div><div class="cqk">'+[5,10,15,20].filter(function(x){ return x!==per; }).map(function(x){ return '<button type="button" class="ghost sm" dir="ltr" data-cmin="'+x+'">+'+x+'</button>'; }).join('')+'<button type="button" class="ghost sm" data-cother>אחר</button></div>'+
    (w.today.length?'<div class="sub" style="margin-top:8px">היום: '+w.today.map(function(x,i){ return '<span class="cchip">'+x.min+' דק׳ <b data-cdel="'+i+'" role="button" aria-label="מחיקה">×</b></span>'; }).join(' ')+'</div>':'')+'</div>'; }
function wireCardio(el){ if(!el) return; el.querySelectorAll('[data-cmin]').forEach(function(b){ b.onclick=function(){ cardioLog(+b.dataset.cmin); toast('נרשם'); }; });
  el.querySelectorAll('[data-cother]').forEach(function(b){ b.onclick=function(){ var box=b.closest('.cardio'); if(box.querySelector('.cin')) return; b.insertAdjacentHTML('afterend','<form class="cin"><input inputmode="numeric" placeholder="דקות" aria-label="דקות"><button type="submit" class="ghost sm">הוספה</button></form>'); var f=box.querySelector('.cin'); f.querySelector('input').focus(); f.onsubmit=function(ev){ ev.preventDefault(); var v=+f.querySelector('input').value; if(v>0&&v<=300) cardioLog(Math.round(v)); }; }; });
  el.querySelectorAll('[data-cdel]').forEach(function(x){ x.onclick=function(){ cardioLog(0,+x.dataset.cdel); }; }); }
function renderCardio(){ ['home','train'].forEach(function(w){ var host=w==='home'?(document.getElementById('hx')||document.getElementById('wvCard')):document.getElementById('progBox'); /* 3.11.26: בבית — מיד אחרי כרטיסי הזכוכית */ if(!host) return; var old=document.querySelector('.cardio[data-where="'+w+'"]'); var h=cardioHtml(w); if(!h){ if(old) old.remove(); return; }
  var tmp=document.createElement('div'); tmp.innerHTML=h; var n=tmp.firstChild; var fin=w==='train'&&document.getElementById('finish'); if(old) old.replaceWith(n); else if(w==='home') host.parentNode.insertBefore(n,host.nextSibling); else if(fin&&fin.parentNode===host) host.insertBefore(n,fin); else host.appendChild(n); if(fin&&fin.parentNode===host&&n.nextSibling!==fin) host.insertBefore(n,fin); wireCardio(n); }); } /* באימון: לפני "סיימתי" — חלק מהאימון, לא אחריו (שני, 28.10) */
var _rtCardio=renderTodayCard; renderTodayCard=function(){ _rtCardio.apply(this,arguments); try{ var w=cardioWeek(); if(w) renderCardio(); }catch(e){} };
var _trCardio=renderTrain; renderTrain=function(){ var r=_trCardio.apply(this,arguments); try{ renderCardio(); }catch(e){} return r; };
var _tiCardio=todayItems; todayItems=function(){ var it=_tiCardio.apply(this,arguments), w=cardioWeek(); if(w){ var td=w.today.reduce(function(a,x){ return a+(+x.min||0); },0); it.push({k:'cd', t:w.cfg.type+' היום', s:(td?'היום '+td+' דק׳ · ':'')+w.tot+'/'+w.cfg.weekly+' דק׳ השבוע', done:td>0||w.tot>=w.cfg.weekly}); } return it; }; /* תזכורת יומית: מסומן כשנעשה היום */
(function(){ var st=document.createElement('style'); st.textContent='.cardio .wvbtn{display:flex;gap:8px}.cardio .cqk{display:flex;gap:6px;margin-top:8px}.cardio .cqk button{flex:1;min-height:0;padding:7px 0}.cardio .wvbtn button:first-child{flex:1}.cardio .cin{display:flex;gap:6px;margin-top:8px}.cardio .cin input{flex:1;min-width:0}.cchip{display:inline-flex;gap:6px;align-items:center;padding:2px 10px;border-radius:99px;background:var(--panel2,#202026);margin-inline-end:4px}.cchip b{cursor:pointer;color:var(--mute,#9d9aa6)}#progBox .cardio{margin-top:12px}'; document.head.appendChild(st); })();

/* ===== תמונות חובה (28.10.26, אביאל): כשהגיע הזמן (התחלה / כל 30 יום) מסך הבית חסום עד 3 תמונות — חזית, גב, צד. באמצע אימון: דחייה של שעתיים ===== */
function phGate(){ var g=document.getElementById('phGate'), n=+ls('aviel_ph_up_'+TODAY,'0')||0, sn=+ls('aviel_ph_gate','0')||0;
  var need=D&&D.photoDue&&FEAT('photos')&&n<3&&Date.now()>sn&&curTab()==='home';
  if(!need){ if(g) g.remove(); return; }
  var first0=!(PHOTOS_L&&PHOTOS_L.length), must=!!(D&&D.photoMust);
  var h='<div class="phg"><b>'+(first0?'תמונות התחלה':'תמונות החודש')+'</b><p>'+(PHOTOS_L&&PHOTOS_L.length?'עבר חודש. ':'')+'3 תמונות: חזית, גב וצד. באותו מקום ובאותה תאורה, ככה רואים את השינוי האמיתי. זה לוקח דקה, ורק אביאל רואה אותן.</p><div class="phn">'+[0,1,2].map(function(i){ return '<i class="'+(i<n?'on':'')+'">'+(i<n?'✓':['חזית','גב','צד'][i])+'</i>'; }).join('')+'</div><label for="phIn" class="installbtn" style="display:block;text-align:center;cursor:pointer">'+(n?'התמונה הבאה':'לצילום / העלאה')+'</label><button type="button" class="linkbtn" id="phLater">אני באמצע אימון, עוד שעתיים</button>'+(must?'':'<button type="button" class="linkbtn" id="phSkip">לא עכשיו</button>')+'</div>'; /* 29.10.26: דילוג רק למי שאביאל לא סימן "חובה"; חוזר בכניסה הבאה (12 שעות) */
  if(!g){ g=document.createElement('div'); g.id='phGate'; g.className='phgate'; document.body.appendChild(g); } g.innerHTML=h;
  g.querySelector('#phLater').onclick=function(){ lsSet('aviel_ph_gate',String(Date.now()+2*36e5)); phGate(); }; var sk=g.querySelector('#phSkip'); if(sk) sk.onclick=function(){ lsSet('aviel_ph_gate',String(Date.now()+12*36e5)); phGate(); }; }
(function(){ var st=document.createElement('style'); st.textContent='.phgate{position:fixed;inset:0;z-index:80;background:rgba(10,10,12,.86);display:flex;align-items:flex-end;justify-content:center;padding:16px;padding-bottom:calc(86px + env(safe-area-inset-bottom,0px))}.phg{background:var(--panel);border:1px solid var(--gold-d);border-radius:20px;padding:20px;max-width:420px;width:100%;display:flex;flex-direction:column;gap:12px}.phg b{font-size:20px}.phg p{margin:0;color:var(--mute);line-height:1.6}.phn{display:flex;gap:8px}.phn i{flex:1;font-style:normal;text-align:center;border:1px dashed var(--line);border-radius:12px;padding:12px 0;color:var(--mute);font-weight:700}.phn i.on{border:1px solid var(--good);color:var(--good)}.phg .linkbtn{align-self:center;color:var(--mute)}'; document.head.appendChild(st); })();
var _rpGate=renderPhotos; renderPhotos=function(){ var r=_rpGate.apply(this,arguments); try{ if(D&&D.photoDue){ lsSet('aviel_ph_up_'+TODAY,String((+ls('aviel_ph_up_'+TODAY,'0')||0)+(window.__phUp?1:0))); window.__phUp=false; phGate(); } }catch(e){} return r; };
document.addEventListener('change',function(e){ if(e.target&&e.target.id==='phIn'&&e.target.files&&e.target.files.length) window.__phUp=true; },true);
var _renderPhG=render; render=function(){ _renderPhG.apply(this,arguments); try{ phGate(); }catch(e){} };
var _showPhG=show; show=function(){ var r=_showPhG.apply(this,arguments); try{ phGate(); }catch(e){} return r; };

/* ===== צעדים מהבריאות בלחיצה (28.10.26, אביאל: "כמה שפחות להם"): באייפון, קיצור דרך אחד שמקבל את הקוד מהאפליקציה, קורא את הצעדים של היום ושולח.
   חד-פעמי: "חיבור" (מוסיפים את הקיצור). מאז: כפתור אחד. כשחוזרים לאפליקציה, הצעדים מתרעננים לבד ===== */
var SC_LINK='https://www.icloud.com/shortcuts/6316f070639f48c69b1c5e90911f9d39', SC_NAME='צעדים אביאל', SC_RAN=0;
function scHtml(){ if(!SC_LINK||!/iphone|ipad|ipod/i.test(navigator.userAgent)) return ''; var st=ls('aviel_sc_on',false), on=st===true; /* 29.11.26 (P13): true = מחובר (צעדים באמת הגיעו), 'p' = מחכה לאישור, אחרת כבוי */
  return '<div class="card scc"><div class="row"><span class="label">צעדים מהבריאות</span>'+(on?'<span class="scl"><button type="button" class="linkbtn" id="scRe">חיבור מחדש</button><button type="button" class="linkbtn" id="scOff">ניתוק העדכון האוטומטי</button></span>':'')+'</div>'+
    (on?'<button type="button" class="installbtn" id="scRun">עדכון הצעדים של היום</button><div class="sub" style="margin-top:6px">מעכשיו זה קורה לבד: כשפותחים את האפליקציה ועברו 4 שעות, הצעדים מתעדכנים מהבריאות. הכפתור למי שרוצה עכשיו.</div>'
       :'<div class="sub" style="margin:6px 0 10px">פעם אחת בלבד: לוחצים, ובמסך שנפתח לוחצים "הוספת קיצור דרך". זהו.</div><button type="button" class="installbtn" id="scAdd">חיבור הצעדים מהאייפון</button>'+(st==='p'?'<button type="button" class="linkbtn" id="scRun" style="margin-top:10px">כבר הוספתי, לעדכן צעדים עכשיו</button>':''))+'</div>'; }
function renderSc(){ var h=scHtml(), old=document.querySelector('.scc'); if(!h){ if(old) old.remove(); return; } var sf=document.getElementById('sForm'), host=sf&&sf.closest('.card'); if(!host) return;
  var tmp=document.createElement('div'); tmp.innerHTML=h; var n=tmp.firstChild; if(old) old.replaceWith(n); else host.parentNode.insertBefore(n,host.nextSibling);
  var add=n.querySelector('#scAdd'), run=n.querySelector('#scRun'), re=n.querySelector('#scRe');
  if(add) add.onclick=function(){ lsSet('aviel_sc_on','p'); SC_RAN=Date.now(); SC_KIND='add'; window.location.href=SC_LINK; setTimeout(renderSc,800); }; /* 29.11.26 (P13): מחובר רק אחרי שצעדים באמת הגיעו */
  var off=n.querySelector('#scOff'); if(off) off.onclick=function(){ lsSet('aviel_sc_on',false); renderSc(); toast('העדכון האוטומטי נותק. אפשר לחבר שוב מכאן'); };
  if(re) re.onclick=function(){ window.location.href=SC_LINK; };
  if(run) run.onclick=function(){ SC_RAN=Date.now(); SC_KIND='manual'; window.location.href='shortcuts://run-shortcut?name='+encodeURIComponent(SC_NAME)+'&input=text&text='+encodeURIComponent(T); }; }
var SC_KIND='';
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible'&&SC_RAN&&Date.now()-SC_RAN<5*60000){ SC_RAN=0; var kind=SC_KIND; SC_KIND=''; setTimeout(function(){ api('data').then(function(r){ D=r; var t=(D.week||[]).filter(function(x){ return x.d===TODAY; })[0], n=t&&t.steps, st=ls('aviel_sc_on',false);
  /* 29.11.26 (P13): צעדים הגיעו = מחובר. אוטומטי בלי צעדים — בשקט, ואחרי פעמיים ברצף חוזרים ל"מחכה לאישור". הודעת ההסבר רק בלחיצה ידנית */
  if(n){ if(st==='p'||st===true) lsSet('aviel_sc_on',true); lsSet('aviel_sc_fail',0); }
  else if(kind==='auto'){ var f=(+ls('aviel_sc_fail',0)||0)+1; if(f>=2&&st===true){ lsSet('aviel_sc_on','p'); f=0; } lsSet('aviel_sc_fail',f); }
  render(); if(n) toast('הצעדים עודכנו: '+Number(n).toLocaleString('he-IL')); else if(kind==='manual') toast('הקיצור רץ אבל לא הגיעו צעדים. בודקים: הגדרות ← בריאות ← גישה לנתונים ← קיצורים ← צעדים',1); }).catch(function(){}); },2500); } }); /* 29.10.26: לא אומרים "עודכנו" כשלא הגיע כלום */
/* 29.11.26 (P13): מי שסומן "מחובר" בלי שהגיעו צעדים בשבוע האחרון — חוזר ל"מחכה לאישור" (פעם אחת, לפי נתונים טריים מהשרת) */
try{ if(window.BOOTP&&!ls('aviel_sc_mig',0)) window.BOOTP.then(function(b){ var d=b&&b.data; if(!d||!d.week) return; if(ls('aviel_sc_on',false)===true&&!d.week.some(function(x){ return +x.steps>0; })) lsSet('aviel_sc_on','p'); lsSet('aviel_sc_mig',1); }).catch(function(){}); }catch(e){}
(function(){ var st=document.createElement('style'); st.textContent='.scc .scl{display:flex;gap:14px;align-items:center}'; document.head.appendChild(st); })();
var _renderSc=render; render=function(){ _renderSc.apply(this,arguments); try{ renderSc(); }catch(e){} };

/* ===== גרף היקפים במסך ההתקדמות (28.10.26, אביאל): לכל מתאמן, גם בלי הרשאה למדוד לבד. בוחרים היקף ורואים את הקו לאורך הזמן ===== */
var MCH_SEL='';
function mChart(m){ var tb=document.getElementById('mTable'); if(!tb) return; var old=document.getElementById('mChart'); if(old) old.remove();
  if(!m||!m.rows||m.rows.length<1) return; var L=(m.labels||[]).map(function(l,i){ return {l:String(l).trim(),i:i}; }).filter(function(x){ return x.l&&!/ממוצע/.test(x.l)&&m.rows.some(function(r){ return r.vals[x.i]!==''&&r.vals[x.i]!=null; }); });
  if(!L.length) return; if(!L.some(function(x){ return x.l===MCH_SEL; })) MCH_SEL=(L.filter(function(x){ return /בטן|מותן/.test(x.l); })[0]||L[0]).l;
  var cur=L.filter(function(x){ return x.l===MCH_SEL; })[0], pts=m.rows.map(function(r){ return {d:r.date,v:+r.vals[cur.i]}; }).filter(function(p){ return p.v>0; });
  var W=320,H=120,P=14, mn=Math.min.apply(null,pts.map(function(p){ return p.v; })), mx=Math.max.apply(null,pts.map(function(p){ return p.v; })), rg=(mx-mn)||1;
  var X=function(i){ return pts.length<2?W/2:P+i*(W-2*P)/(pts.length-1); }, Y=function(v){ return pts.length<2||mx===mn?H/2:H-P-(v-mn)/rg*(H-2*P-10); };
  var path=pts.map(function(p,i){ return (i?'L':'M')+X(i).toFixed(1)+' '+Y(p.v).toFixed(1); }).join(' '), df=pts.length>1?Math.round((pts[pts.length-1].v-pts[0].v)*10)/10:null;
  var h='<div id="mChart" style="margin-top:12px"><div class="mchips">'+L.map(function(x){ return '<button type="button" class="'+(x.l===MCH_SEL?'on':'')+'" data-mch="'+esc(x.l)+'">'+esc(x.l)+'</button>'; }).join('')+'</div>'+
    '<div class="row" style="margin:8px 0 2px"><b>'+esc(MCH_SEL)+' · '+pts[pts.length-1].v+' ס״מ</b>'+(df!=null&&df!==0?'<span class="num" style="color:var('+(df<0?'--good':'--mute')+')">'+(df>0?'+':'')+df+' ס״מ מההתחלה</span>':'')+'</div>'+
    '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;display:block"><path d="'+path+'" fill="none" stroke="var(--gold)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'+pts.map(function(p,i){ return '<circle cx="'+X(i).toFixed(1)+'" cy="'+Y(p.v).toFixed(1)+'" r="4" fill="var(--gold)"/><text x="'+X(i).toFixed(1)+'" y="'+(Y(p.v)-9).toFixed(1)+'" text-anchor="middle" font-size="11" fill="var(--text)">'+p.v+'</text><text x="'+X(i).toFixed(1)+'" y="'+(H-1)+'" text-anchor="middle" font-size="10" fill="var(--mute)">'+esc(p.d)+'</text>'; }).join('')+'</svg></div>';
  tb.insertAdjacentHTML('afterend',h); document.querySelectorAll('#mChart [data-mch]').forEach(function(b){ b.onclick=function(){ MCH_SEL=b.dataset.mch; mChart(m); }; }); }
(function(){ var st=document.createElement('style'); st.textContent='.mchips{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}.mchips button{flex:none;min-height:0;padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--panel2);color:var(--mute);font-size:13px;font-weight:700}.mchips button.on{background:var(--gold);border-color:var(--gold);color:#16130c}'; document.head.appendChild(st); })();
var _drawMeasCh=drawMeasures; drawMeasures=function(m){ var r=_drawMeasCh.apply(this,arguments); try{ mChart(m); }catch(e){} return r; };
(function(){ var st=document.createElement('style'); st.textContent='.fpic{font-size:34px;letter-spacing:4px;text-align:center;margin:6px 0 10px;line-height:1.3}'; document.head.appendChild(st); })();

/* ===== הקלטת ארוחה (28.10.26, אביאל): אומרים מה אכלתם, מאשרים פריט-פריט, ונכנס ליומן. הערכים מהמאגר באפליקציה ===== */
var VREC=null;
function vFind(q){ q=String(q||'').trim(); if(!q) return null; var ws=q.split(/\s+/);
  var a=(typeof FOODS!=='undefined'?FOODS:[]).filter(function(f){ return f[0].indexOf(q)>=0||String(f[1]||'').split('|').some(function(x){ return x===q; }); })[0]; if(a) return {name:a[0],p:a[2],c:a[3],fat:a[4]};
  var e=(typeof EXTRA!=='undefined'?EXTRA:[]).filter(function(f){ return ws.every(function(w){ return f.name.indexOf(w)>=0; }); })[0]; if(e) return {name:e.name,p:e.p,c:e.c,fat:e.fat,k100:e.k100};
  var a2=(typeof FOODS!=='undefined'?FOODS:[]).filter(function(f){ return ws.every(function(w){ return (f[0]+'|'+(f[1]||'')).indexOf(w)>=0; }); })[0]; if(a2) return {name:a2[0],p:a2[2],c:a2[3],fat:a2[4]};
  var m=(typeof mohLocal==='function'?mohLocal(q):null)||[]; if(m[0]) return {name:m[0].shmmitzrach,p:+m[0].protein||0,c:+m[0].carbohydrates||0,fat:+m[0].total_fat||0,k100:+m[0].food_energy||0};
  return null; }
function vSheet(html){ var s=document.getElementById('vSheet'); if(!s){ s=document.createElement('div'); s.id='vSheet'; s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true'); document.body.appendChild(s); s.addEventListener('click',function(e){ if(e.target===s) vClose(); }); } s.innerHTML='<div class="sheet-in vsh">'+html+'</div>'; return s; }
function vClose(){ var s=document.getElementById('vSheet'); if(s) s.remove(); if(VREC&&VREC.st){ VREC.st.getTracks().forEach(function(t){ t.stop(); }); } VREC=null; }
function vStart(){ if(!navigator.mediaDevices||!window.MediaRecorder){ toast('הטלפון לא תומך בהקלטה כאן',1); return; }
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){ var mt=['audio/mp4','audio/webm','audio/ogg'].filter(function(t){ return MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t); })[0]||'';
    var rec=mt?new MediaRecorder(st,{mimeType:mt,audioBitsPerSecond:32000}):new MediaRecorder(st,{audioBitsPerSecond:32000}) /* 29.10.26: קובץ קטן פי 4 — עולה מהר יותר */, ch=[], t0=Date.now(); VREC={st:st,rec:rec};
    rec.ondataavailable=function(e){ if(e.data&&e.data.size) ch.push(e.data); };
    rec.onstop=function(){ st.getTracks().forEach(function(t){ t.stop(); }); var bl=new Blob(ch,{type:rec.mimeType||mt||'audio/mp4'}); if(bl.size<1500){ vClose(); toast('לא נקלט קול. נסו שוב',1); return; } vSheet('<h2>מתמלל…</h2><div class="sub">2-4 שניות</div><div class="mspin" aria-hidden="true"></div>');
      var fr=new FileReader(); fr.onload=function(){ api('foodvoice',{b64:String(fr.result).split(',')[1],mime:bl.type}).then(vReview).catch(function(er){ vClose(); toast((er&&er.message)||'לא הצלחנו לתמלל',1); }); }; fr.readAsDataURL(bl); };
    rec.start(); vSheet('<h2>מקליט…</h2><div class="sub">אומרים מה אכלתם, עם כמויות. למשל: "שתי ביצים, פרוסת לחם קל וכף טחינה"</div><div class="vtime num" id="vT">0:00</div><button type="button" class="installbtn" id="vStop">סיימתי</button><button type="button" class="linkbtn" id="vCancel">ביטול</button>');
    var tm=setInterval(function(){ var e=document.getElementById('vT'); if(!e||!VREC){ clearInterval(tm); return; } var s2=Math.round((Date.now()-t0)/1000); e.textContent=Math.floor(s2/60)+':'+('0'+s2%60).slice(-2); if(s2>=60&&rec.state==='recording') rec.stop(); },300);
    document.getElementById('vStop').onclick=function(){ if(rec.state==='recording') rec.stop(); };
    document.getElementById('vCancel').onclick=function(){ rec.onstop=null; try{ rec.stop(); }catch(e){} vClose(); };
  }).catch(function(){ toast('צריך לאשר גישה למיקרופון',1); }); }
function vReview(r){ var L=(r&&r.items)||[]; if(!L.length){ vSheet('<h2>לא זיהיתי מאכלים</h2><div class="sub">'+esc((r&&r.text)||'')+'</div><button type="button" class="installbtn" id="vAgain">להקליט שוב</button><button type="button" class="linkbtn" id="vX">סגירה</button>'); document.getElementById('vAgain').onclick=function(){ vClose(); vStart(); }; document.getElementById('vX').onclick=vClose; return; }
  var rows=L.map(function(x){ return {q:x.q,n:x.n,unit:x.unit,g:x.grams,f:vFind(x.q),on:true}; });
  var draw=function(){ var tot=0; var h='<h2>זה מה ששמעתי</h2>'+(r.text?'<div class="sub" style="margin-bottom:8px">"'+esc(r.text)+'"</div>':'')+'<div class="vrows">'+rows.map(function(x,i){ var m=x.f?mac(x.f,x.g):null; if(x.on&&m) tot+=m.k; return '<div class="vrow'+(x.on?'':' off')+'"><button type="button" class="vck" data-vi="'+i+'" aria-pressed="'+x.on+'">'+(x.on?'✓':'')+'</button><div class="vtx"><b>'+esc(x.n+' '+(x.unit||'')+' '+x.q)+'</b><small>'+(x.f?esc(x.f.name):'לא נמצא במאגר')+'</small><input class="vq" data-vq="'+i+'" value="'+esc(x.q)+'" aria-label="שם המאכל" hidden></div><label class="vg"><input inputmode="numeric" data-vg="'+i+'" value="'+x.g+'" aria-label="גרם">ג׳</label><span class="vk num">'+(m?m.k:'–')+'</span><button type="button" class="linkbtn vfix" data-vf="'+i+'">תיקון</button></div>'; }).join('')+'</div><div class="row" style="margin:10px 0"><span class="sub">סה״כ</span><b class="num">'+Math.round(tot)+' קק״ל</b></div><button type="button" class="installbtn" id="vAdd">הוספה ליומן</button><button type="button" class="linkbtn" id="vX">ביטול</button>';
    var s=vSheet(h);
    s.querySelectorAll('[data-vi]').forEach(function(b){ b.onclick=function(){ var x=rows[+b.dataset.vi]; x.on=!x.on; draw(); }; });
    s.querySelectorAll('[data-vg]').forEach(function(inp){ inp.onchange=function(){ var v=Math.round(+inp.value); if(v>0&&v<3000){ rows[+inp.dataset.vg].g=v; draw(); } }; });
    s.querySelectorAll('[data-vf]').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.vf, q=s.querySelector('[data-vq="'+i+'"]'); q.hidden=false; q.focus(); q.select(); q.onchange=function(){ rows[i].q=q.value.trim(); rows[i].f=vFind(rows[i].q); draw(); }; }; });
    document.getElementById('vX').onclick=vClose;
    document.getElementById('vAdd').onclick=function(){ var ok=rows.filter(function(x){ return x.on&&x.f&&x.g>0; }); if(!ok.length){ toast('אין מה להוסיף',1); return; } var ml=fMeal(); FDAY=FDAY||{d:TODAY,items:[]};
      /* 1.11.26 (אביאל: "לא הכניס את כל המוצרים"): הכל בבקשה אחת עם מזהה לכל פריט, ניסיון חוזר, ורק מה שנשמר נכנס ל"אחרונים" */
      var stamp=Date.now().toString(36), items=ok.map(function(x,i){ var m=mac(x.f,x.g); return {f:x.f.name.slice(0,80),g:x.g,k:m.k,p:m.p,c:m.c,fat:m.fat,m:ml,d:TODAY,id:'v'+stamp+i}; });
      FDAY.items=(FDAY.items||[]).concat(items.map(function(x){ return Object.assign({_p:1},x); })); renderFood(); vClose(); toast('שומר '+items.length+' פריטים…');
      var send=function(n){ return api('foodmulti',{items:items}).catch(function(er){ if(n>0) return new Promise(function(ok2){ setTimeout(ok2,2500); }).then(function(){ return send(n-1); }); throw er; }); };
      send(2).then(function(rr){ FDAY=rr; ok.forEach(function(x){ try{ recentAdd(x.f,x.g); }catch(e){} }); renderFood(); toast('נוספו '+items.length+' פריטים'); })
        .catch(function(er){ api('foodday',{}).then(function(rr){ FDAY=rr; renderFood(); }).catch(function(){}); toast('לא נשמר, אין חיבור לשרת כרגע. מנסים שוב בעוד רגע',1); }); }; };
  draw(); }
(function(){ var sc=document.getElementById('fScan'); if(!sc||document.getElementById('fMic')) return; var b=document.createElement('button'); b.type='button'; b.className='ghost'; b.id='fMic'; b.setAttribute('aria-label','הקלטה של מה שאכלתי'); b.title='הקלטה של מה שאכלתי';
  b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'; b.onclick=vStart; sc.parentNode.insertBefore(b,sc);
  var st=document.createElement('style'); st.textContent='.vsh h2{margin:0 0 6px}.vtime{font-size:40px;text-align:center;margin:16px 0;color:var(--gold)}.vrows{display:flex;flex-direction:column;gap:8px;max-height:46vh;overflow-y:auto}.vrow{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:12px;padding:8px}.vrow.off{opacity:.45}.sheet .vsh .vrow button.vck{width:32px!important;height:32px!important;min-height:0!important;margin:0!important;padding:0!important;border-radius:50%!important;border:1.5px solid var(--gold)!important;background:none!important;color:var(--gold)!important;font-weight:800;flex:none;box-shadow:none!important}.sheet .vsh .vrow button.vck[aria-pressed=true]{background:var(--gold)!important;color:#16130c!important}.sheet .vsh .vrow button.vfix{width:auto!important;margin:0!important;padding:4px!important;min-height:0!important;background:none!important;border:0!important;color:var(--gold)!important;font-size:12px!important;flex:none;box-shadow:none!important}.sheet .vsh .vrow input{width:56px;margin:0}.sheet .vsh .vtx input{width:100%}.vtx{flex:1;min-width:0;display:flex;flex-direction:column}.vtx small{color:var(--mute);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vtx input{margin-top:4px}.vg{display:flex;align-items:center;gap:3px;font-size:12px;color:var(--mute)}.vg input{width:56px;padding:6px;text-align:center}.vk{min-width:36px;text-align:center;font-weight:700}.vfix{font-size:12px}'; document.head.appendChild(st); })();

/* מה הבא במנוחה (29.10.26): סט נוסף באותו תרגיל, או התרגיל הבא עם המשקל מהפעם הקודמת — ניגשים מוכנים */
function restNext(f,d,kg){ try{ var r=document.getElementById('rest'); if(!r) return; var n=document.getElementById('restN'); if(!n){ n=document.createElement('small'); n.id='restN'; r.insertBefore(n,document.getElementById('restX')); }
  var more=false, x=f.nextElementSibling; while(x&&x.classList.contains('setrow')){ if(!x.classList.contains('ok')){ more=true; break; } x=x.nextElementSibling; }
  var t='';
  if(more) t='הבא: עוד סט, '+kg+' ק״ג';
  else { var i=+f.dataset.i, ne=null; for(var j=i+1;j<(d.ex||[]).length;j++){ ne=d.ex[j]; break; }
    if(ne){ var L=P.lifts&&P.lifts[ne.ex], h=L&&L.hist&&L.hist.length?L.hist[L.hist.length-1]:null; t='הבא: '+ne.ex+(h&&h.kg?', בפעם הקודמת '+h.kg+' ק״ג × '+h.reps:''); } else t='סט אחרון באימון. עוד רגע מסיימים'; }
  n.textContent=t; }catch(e){} }
(function(){ var st=document.createElement('style'); st.textContent='#rest{flex-wrap:wrap}#restN{flex-basis:100%;order:3;font-size:13px;color:var(--mute,#9d9aa6);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'; document.head.appendChild(st); })();

/* ===== ארוחות קבועות (29.10.26, אביאל): שומרים ארוחה שחוזרת על עצמה, ואחר כך מוסיפים אותה ליומן בלחיצה אחת ===== */
function favMeals(){ var a=ls('aviel_fav_meals',[]); return Array.isArray(a)?a:[]; }
var _renderFoodFav=renderFood; renderFood=function(){ _renderFoodFav.apply(this,arguments); try{ favDraw(); }catch(e){} };
function favDraw(){ var box=document.getElementById('fItems'); if(!box||!FDAY) return; var past=!!FVIEW, it=FDAY.items||[], F=favMeals();
  var old=document.getElementById('favBox'); if(old) old.remove();
  if(!past&&F.length){ var fb=document.createElement('div'); fb.id='favBox'; fb.className='favbox'; fb.innerHTML='<div class="sub">הארוחות הקבועות שלי. לחיצה מוסיפה ליומן</div><div class="favrow">'+F.map(function(f,i){ return '<span class="favc"><button type="button" data-fav="'+i+'">'+esc(f.n)+' <small class="num">'+f.k+'</small></button><button type="button" class="favx" data-favx="'+i+'" aria-label="מחיקת '+esc(f.n)+'">×</button></span>'; }).join('')+'</div>'; box.parentNode.insertBefore(fb,box); }
  if(!past) box.querySelectorAll('.fmeal').forEach(function(m){ var ml=(m.querySelector('.fmh b')||{}).textContent, xs=it.filter(function(x){ return (x.m||mealByTime(x.t))===ml&&!x._p; }); if(xs.length<1||m.querySelector('.favsave')) return;
    var b=document.createElement('button'); b.type='button'; b.className='favsave'; b.textContent='שמירה כארוחה קבועה'; b.onclick=function(){ favSave(ml,xs,b); }; m.appendChild(b); });
  document.querySelectorAll('#favBox [data-fav]').forEach(function(b){ b.onclick=function(){ favAdd(F[+b.dataset.fav],b); }; });
  document.querySelectorAll('#favBox [data-favx]').forEach(function(b){ b.onclick=function(){ if(b.dataset.arm!=='1'){ b.dataset.arm='1'; b.textContent='מחיקה?'; setTimeout(function(){ if(b.isConnected){ b.dataset.arm=''; b.textContent='×'; } },3000); return; } var a=favMeals(); a.splice(+b.dataset.favx,1); lsSet('aviel_fav_meals',a); favDraw(); }; }); }
function favSave(ml,xs,b){ var box=document.createElement('div'); box.className='favnm'; var def={'בוקר':'הבוקר הרגיל שלי','צהריים':'הצהריים הרגיל שלי','ערב':'הערב הרגיל שלי'}[ml]||(ml+' קבוע');
  box.innerHTML='<input type="text" maxlength="30" value="'+esc(def)+'" aria-label="שם לארוחה"><button type="button">שמירה</button>'; b.replaceWith(box); var inp=box.querySelector('input'); inp.focus(); inp.select();
  box.querySelector('button').onclick=function(){ var n=String(inp.value||'').trim().slice(0,30)||def, a=favMeals().filter(function(f){ return f.n!==n; });
    var items=xs.map(function(x){ return {f:x.f,g:+x.g||0,k:+x.k||0,p:+x.p||0,c:+x.c||0,fat:+x.fat||0}; }); a.unshift({n:n,m:ml,k:Math.round(items.reduce(function(s,x){ return s+x.k; },0)),items:items}); lsSet('aviel_fav_meals',a.slice(0,8)); toast('נשמר: '+n); favDraw(); }; }
function favAdd(f,b){ if(!f||!f.items||!f.items.length) return; b.disabled=true; var ml=f.m||fMeal(), now=new Date(), tt=('0'+now.getHours()).slice(-2)+':'+('0'+now.getMinutes()).slice(-2);
  /* 30.10.26: מיידי — כל הפריטים עולים למסך מיד ("נשמר…"), והשרת מקבל אותם ברקע לפי הסדר */
  FDAY.items=(FDAY.items||[]).concat(f.items.map(function(x){ return {f:String(x.f).slice(0,80),g:x.g,k:x.k,p:x.p,c:x.c,fat:x.fat,m:ml,t:tt,d:FDAY.d,_p:1}; })); renderFood(); toast('נוסף ליומן: '+f.n);
  f.items.reduce(function(pr,x){ return pr.then(function(){ return api('food',{f:x.f,g:x.g,k:x.k,p:x.p,c:x.c,fat:x.fat,m:ml,fav:1}).then(function(r){ FDAY=r; renderFood(); }); }); },Promise.resolve())
   .catch(function(e){ toast(e.message||'לא נוסף הכל, מרעננים',1); api('foodday',{d:FDAY.d}).then(function(r){ FDAY=r; renderFood(); }).catch(function(){}); }); }
(function(){ var st=document.createElement('style'); st.textContent='.favbox{display:flex;flex-direction:column;gap:6px;margin:0 0 12px}.favrow{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}.favc{flex:none;display:inline-flex;align-items:center;border:1px solid var(--gold-d,var(--line));border-radius:999px;background:var(--panel)}.favc button{min-height:0;border:0;background:none;color:var(--text);font:inherit;font-weight:700;font-size:14px;padding:8px 6px 8px 12px;width:auto}.favc small{color:var(--gold);margin-inline-start:4px}.favc .favx{color:var(--mute);padding:8px 10px 8px 4px;font-size:16px}.favsave{min-height:0;width:auto;background:none;border:0;color:var(--gold);font:inherit;font-size:13px;font-weight:700;padding:6px 0;text-decoration:underline;text-underline-offset:3px}.favnm{display:flex;gap:6px;margin-top:6px}.favnm input{flex:1;min-width:0;padding:9px 12px;border-radius:12px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:inherit;font-size:16px}.favnm button{width:auto;min-height:0;padding:9px 14px}'; document.head.appendChild(st); })();

/* ===== מדריך שאביאל שלח לכולם (29.10.26): כרטיס במסך הבית עד שפותחים ===== */
function guideSentHtml(){ var g=INBOX&&INBOX.guide; if(!g||!g.u||!g.at) return ''; if(ls('aviel_guide_seen','')===g.at) return '';
  if((Date.now()-Date.parse(g.at))>14*864e5) return '';
  return '<div class="news gsent"><div class="row"><b>אביאל שלח לך מדריך</b><button type="button" class="linkbtn" onclick="lsSet(\'aviel_guide_seen\',\''+esc(g.at)+'\'); renderExtras(document.getElementById(\'todayCard\'));">סגירה</button></div><p>'+esc(g.t)+'</p><a class="btn-link" target="_blank" rel="noopener" href="'+esc(g.u)+'" onclick="lsSet(\'aviel_guide_seen\',\''+esc(g.at)+'\');">לקריאה</a></div>'; }

/* ===== שבוע מושלם (29.10.26): כל היעדים של השבוע סגורים → כרטיס סטורי ממותג לשיתוף ===== */
function perfectStory(o){ var c=document.createElement('canvas'); c.width=1080; c.height=1920; var x=c.getContext('2d'), W=1080, G='#d6b066', IV='#f3ede2', MU='#a59c8d';
  x.fillStyle='#0e0d0b'; x.fillRect(0,0,W,1920); x.strokeStyle='rgba(214,176,102,.55)'; x.lineWidth=3; x.strokeRect(54,54,W-108,1920-108);
  x.direction='rtl'; x.textAlign='center'; var serif="'Frank Ruhl Libre', Georgia, serif", sans="'Assistant', Arial, sans-serif";
  x.fillStyle=G; x.font='800 46px '+sans; x.save(); x.direction='ltr'; x.fillText('A V I E L   A M I R A',W/2,200); x.restore();
  x.fillStyle=IV; x.font='700 58px '+serif; x.fillText('אביאל עמירה',W/2,280); x.fillStyle=MU; x.font='600 32px '+sans; x.fillText('ליווי אישי · מתאמן איתך',W/2,330); x.fillStyle=G; x.fillRect(W/2-60,385,120,3);
  x.fillStyle=IV; x.font='700 110px '+serif; x.fillText('שבוע מושלם',W/2,620); x.fillStyle=MU; x.font='600 48px '+sans; x.fillText('סגרתי את כל היעדים של השבוע',W/2,710);
  var y=850; o.goals.forEach(function(g){ x.fillStyle='rgba(214,176,102,.12)'; x.fillRect(200,y-62,W-400,92); x.fillStyle=IV; x.font='700 50px '+sans; x.textAlign='right'; x.fillText(g.t,W-240,y); x.textAlign='left'; x.fillStyle=G; x.save(); x.direction='ltr'; x.fillText('✓ '+g.n+'/'+g.g,240,y); x.restore(); x.textAlign='center'; y+=124; });
  var d=new Date(); x.fillStyle=MU; x.font='600 40px '+sans; x.save(); x.direction='ltr'; x.fillText(('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear(),W/2,1680); x.restore();
  x.fillStyle=G; x.font='800 48px '+sans; x.save(); x.direction='ltr'; x.fillText('@avielife1',W/2,1760); x.restore(); return c; }

function perfShare(b){ var g=window.PERF_GOALS||[]; shareStory(b,{canvas:function(){ return perfectStory({goals:g}); }}); }

/* ===== מסך מאמן — רק באפליקציה של אביאל (29.10.26): השרת שולח קישור רק לו ===== */
var _renderCoachBtn=render; render=function(){ _renderCoachBtn.apply(this,arguments); try{ var u=D&&D.coach, el=document.getElementById('coachGo'); if(!u){ if(el) el.remove(); return; } if(el) return;
  var home=document.querySelector('section[data-view="home"]')||document.querySelector('section[data-view]'); if(!home) return;
  el=document.createElement('a'); el.id='coachGo'; el.href=u; el.target='_blank'; el.rel='noopener'; el.className='installbtn'; el.style.cssText='display:block;text-align:center;text-decoration:none;margin:0 0 12px'; el.textContent='מסך מאמן לניהול המתאמנים';
  home.insertBefore(el,home.firstChild); }catch(e){} };

/* ===== תור סטים בלי קליטה (29.10.26, אביאל: "שלא יעלם כלום"): נשמר בטלפון, נשלח לבד כשיש קליטה, עם מזהה כדי שלא ייכנס פעמיים ===== */
function liftQ(){ var q=ls('aviel_liftq',[]); return Array.isArray(q)?q:[]; }
function liftQAdd(b){ var q=liftQ(); if(!q.some(function(x){ return x.id===b.id; })) q.push(b); lsSet('aviel_liftq',q); liftQBadge(); }
var LQ_BUSY=false;
function liftQFlush(){ var q=liftQ(); if(!q.length||LQ_BUSY||typeof api!=='function'||!T) return; LQ_BUSY=true; var sent=0;
  q.reduce(function(pr,b){ return pr.then(function(){ return api0('lift',b).then(function(r){ sent++; var cur=liftQ().filter(function(x){ return x.id!==b.id; }); lsSet('aviel_liftq',cur); try{ P.lifts=normLifts(r); }catch(e){} },
    function(er){ var m=er&&er.message||''; if(/אין חיבור|השרת לא זמין/.test(m)) throw er; var c=liftQ(), it=c.filter(function(x){ return x.id===b.id; })[0]; if(!it) return; it.rj=(+it.rj||0)+1; /* 29.11.26 (P19): סט שהשרת דוחה לא חוסם את השאר */
      if(it.rj>=3){ lsSet('aviel_liftq',c.filter(function(x){ return x.id!==b.id; })); oqBad({a:'lift',p:b,d:b.d||''},m); return; } lsSet('aviel_liftq',c); throw er; }); }); },Promise.resolve())
   .then(function(){ LQ_BUSY=false; liftQBadge(); if(sent){ toast(sent===1?'הסט שנשמר בטלפון נשלח':sent+' סטים שנשמרו בטלפון נשלחו'); try{ renderTrain(); drawStrength(); }catch(e){} } })
   .catch(function(){ LQ_BUSY=false; liftQBadge(); }); }
function liftQBadge(){ var n=liftQ().length, el=document.getElementById('liftQB'); if(!n){ if(el) el.remove(); return; } if(!el){ el=document.createElement('button'); el.id='liftQB'; el.type='button'; el.className='lqb'; el.onclick=liftQFlush; document.body.appendChild(el); } el.textContent=n+(n===1?' סט ממתין':' סטים ממתינים')+' לשליחה. לחיצה שולחת עכשיו'; }
window.addEventListener('online',liftQFlush); document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') liftQFlush(); }); setInterval(liftQFlush,30000); setTimeout(function(){ liftQBadge(); liftQFlush(); },4000);
(function(){ var st=document.createElement('style'); st.textContent='.lqb{position:fixed;left:50%;transform:translateX(-50%);top:calc(10px + env(safe-area-inset-top,0px));z-index:130;width:auto;min-height:0;padding:8px 14px;border-radius:999px;border:1px solid var(--gold);background:var(--panel2,#202026);color:var(--gold);font:inherit;font-size:13px;font-weight:700}form.setrow.lq{opacity:.75}'; document.head.appendChild(st); })();

/* ===== הקלטה כללית (29.10.26): צ׳ק-אין בקול. אותו מסך הקלטה כמו ביומן ===== */
function recAsk(o){ if(!navigator.mediaDevices||!window.MediaRecorder){ toast('הטלפון לא תומך בהקלטה כאן',1); return; }
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){ var mt=['audio/mp4','audio/webm','audio/ogg'].filter(function(t){ return MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t); })[0]||'';
    var rec=mt?new MediaRecorder(st,{mimeType:mt,audioBitsPerSecond:32000}):new MediaRecorder(st,{audioBitsPerSecond:32000}) /* 29.10.26: קובץ קטן פי 4 — עולה מהר יותר */, ch=[], t0=Date.now(); VREC={st:st,rec:rec};
    rec.ondataavailable=function(e){ if(e.data&&e.data.size) ch.push(e.data); };
    rec.onstop=function(){ st.getTracks().forEach(function(t){ t.stop(); }); var bl=new Blob(ch,{type:rec.mimeType||mt||'audio/mp4'}); if(bl.size<1500){ vClose(); toast('לא נקלט קול. נסו שוב',1); return; } vSheet('<h2>'+esc(o.busy||'שולח…')+'</h2><div class="sub">כמה שניות</div>');
      var fr=new FileReader(); fr.onload=function(){ api(o.api,{b64:String(fr.result).split(',')[1],mime:bl.type}).then(o.done).catch(function(er){ vClose(); toast((er&&er.message)||'לא נשלח',1); }); }; fr.readAsDataURL(bl); };
    rec.start(); vSheet('<h2>מקליט…</h2><div class="sub">'+esc(o.hint)+'</div><div class="vtime num" id="vT">0:00</div><button type="button" class="installbtn" id="vStop">סיימתי</button><button type="button" class="linkbtn" id="vCancel">ביטול</button>');
    var mx=o.max||120, tm=setInterval(function(){ var e=document.getElementById('vT'); if(!e||!VREC){ clearInterval(tm); return; } var s2=Math.round((Date.now()-t0)/1000); e.textContent=Math.floor(s2/60)+':'+('0'+s2%60).slice(-2); if(s2>=mx&&rec.state==='recording') rec.stop(); },300);
    document.getElementById('vStop').onclick=function(){ if(rec.state==='recording') rec.stop(); };
    document.getElementById('vCancel').onclick=function(){ rec.onstop=null; try{ rec.stop(); }catch(e){} vClose(); };
  }).catch(function(){ toast('צריך לאשר גישה למיקרופון',1); }); }
var _renderCiV=render; render=function(){ _renderCiV.apply(this,arguments); try{ var f=document.getElementById('ciForm'); if(!f||document.getElementById('ciVoice')) return; var b=document.createElement('button'); b.type='button'; b.id='ciVoice'; b.className='ghost civ'; b.innerHTML='במקום לכתוב: מספרים בקול איך עבר השבוע (עד 2 דקות)';
  b.onclick=function(){ recAsk({api:'civoice',max:120,busy:'שולח לאביאל…',hint:'מספרים בחופשיות: איך היה השבוע, אנרגיה, שינה, תפריט, אימונים, ומה קשה. אביאל מקבל סיכום.',done:function(r){ vSheet('<h2>הצ׳ק-אין נשלח לאביאל</h2><div class="sub" style="white-space:pre-wrap;text-align:right">'+esc((r&&r.summary)||'')+'</div><button type="button" class="installbtn" id="vX2">סגירה</button>'); document.getElementById('vX2').onclick=vClose; try{ D.checkinDone=true; D.ciDue=false; render(); }catch(e){} }}); };
  f.parentNode.insertBefore(b,f); }catch(e){} };

/* ===== תפריט מסעדה (29.10.26): מצלמים תפריט, כותבים מה בא לך → ההמלצה של אביאל לפי מה שנשאר היום ===== */
function foodLeft(){ var T0=targets(), it=(FDAY&&FDAY.items)||[], s={k:0,p:0,c:0,f:0}; it.forEach(function(x){ s.k+=+x.k||0; s.p+=+x.p||0; s.c+=+x.c||0; s.f+=+x.fat||0; }); var L=function(t,v){ return t?Math.max(0,Math.round(t-v)):0; };
  return {k:L(T0['קלוריות'],s.k),p:L(T0['חלבון'],s.p),c:L(T0['פחמימות'],s.c),f:L(T0['שומן'],s.f)}; }
function menuPickStart(file){ var left=foodLeft(); vSheet('<h2>מה בא לך?</h2><div class="sub">נשאר לך היום '+(left.k?left.k+' קק״ל, '+left.p+' ג׳ חלבון':'מה שנשאר מהיום')+'. כותבים במילה מה מתחשק, או משאירים ריק.</div><input type="text" id="mpWant" maxlength="120" placeholder="למשל: משהו בשרי, לא כבד" style="width:100%;margin:10px 0;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:inherit;font-size:16px"><button type="button" class="installbtn" id="mpGo">מה להזמין?</button><button type="button" class="linkbtn" id="mpX">ביטול</button>');
  document.getElementById('mpX').onclick=vClose;
  document.getElementById('mpGo').onclick=function(){ var want=document.getElementById('mpWant').value; vSheet('<h2>עובר על התפריט…</h2><div class="sub">כמה שניות</div>');
    shrink(file,1400,.8).then(function(img){ return fetch(API,{method:'POST',body:JSON.stringify({api:'menupick',t:T,p:{photo:img,want:want,left:left}})}).then(function(r){ return r.json().catch(function(){ throw new Error('השרת לא זמין כרגע'); }); }); })
     .then(function(j){ if(!j.ok) throw new Error(j.error||'לא נשלח'); var r=j.r||{}, P2=r.picks||[];
       if(!P2.length){ vSheet('<h2>לא הצלחתי לקרוא את התפריט</h2><div class="sub">'+esc(r.tip||'נסו צילום קרוב וחד יותר')+'</div><button type="button" class="installbtn" id="vX2">סגירה</button>'); document.getElementById('vX2').onclick=vClose; return; }
       vSheet('<h2>ההמלצה שלי</h2><div class="mpl">'+P2.map(function(x,i){ return '<div class="mpi"><b>'+esc(x.n)+'</b>'+(x.tweak?'<div class="mpt">'+esc(x.tweak)+'</div>':'')+(x.why?'<div class="sub">'+esc(x.why)+'</div>':'')+'<div class="mpr"><span class="num">'+(x.k||'?')+' קק״ל · '+(x.p||'?')+' ג׳ חלבון</span><button type="button" class="ghost sm" data-mp="'+i+'">הזמנתי, לרשום</button></div></div>'; }).join('')+'</div>'+(r.tip?'<p class="sub">'+esc(r.tip)+'</p>':'')+'<div class="sub" style="margin-top:6px">אביאל</div><button type="button" class="linkbtn" id="vX2">סגירה</button>');
       document.getElementById('vX2').onclick=vClose;
       document.querySelectorAll('#vSheet [data-mp]').forEach(function(b){ b.onclick=function(){ var x=P2[+b.dataset.mp]; b.disabled=true; api('food',{f:x.n+' (מסעדה)',g:0,k:x.k||0,p:x.p||0,c:0,fat:0,m:fMeal()}).then(function(r2){ FDAY=r2; vClose(); toast('נרשם ביומן: '+(x.k||0)+' קק״ל'); try{ renderFood(); }catch(e){} }).catch(function(e){ b.disabled=false; toast(e.message||'לא נרשם',1); }); }; }); })
     .catch(function(e){ vClose(); toast(e.message||'לא נשלח',1); }); }; }
(function(){ return; /* 30.10.26: הוחלף ב"מותר לי?" (כולל תפריט מסעדה) */ var ms=document.querySelector('.mealshot'); if(!ms||document.getElementById('mpIn')) return; var w=document.createElement('div'); w.className='mealshot'; w.innerHTML='<label class="ghost sm" for="mpIn">במסעדה? צילום התפריט · מה להזמין</label><input type="file" id="mpIn" accept="image/*" capture="environment" hidden><span class="sub">מצלמים את התפריט ומקבלים המלצה לפי מה שנשאר לך היום.</span>'; ms.parentNode.insertBefore(w,ms.nextSibling);
  document.getElementById('mpIn').addEventListener('change',function(){ var f=this.files&&this.files[0]; this.value=''; if(f) menuPickStart(f); }); })();

/* ===== סיכום חודשי לסטורי (29.10.26) ===== */
function monthStory(o){ var c=document.createElement('canvas'); c.width=1080; c.height=1920; var x=c.getContext('2d'), W=1080, G='#d6b066', IV='#f3ede2', MU='#a59c8d';
  x.fillStyle='#0e0d0b'; x.fillRect(0,0,W,1920); x.strokeStyle='rgba(214,176,102,.55)'; x.lineWidth=3; x.strokeRect(54,54,W-108,1920-108); x.direction='rtl'; x.textAlign='center';
  var serif="'Frank Ruhl Libre', Georgia, serif", sans="'Assistant', Arial, sans-serif";
  x.fillStyle=G; x.font='800 46px '+sans; x.save(); x.direction='ltr'; x.fillText('A V I E L   A M I R A',W/2,200); x.restore(); x.fillStyle=IV; x.font='700 58px '+serif; x.fillText('אביאל עמירה',W/2,280); x.fillStyle=MU; x.font='600 32px '+sans; x.fillText('ליווי אישי · מתאמן איתך',W/2,330); x.fillStyle=G; x.fillRect(W/2-60,385,120,3);
  x.fillStyle=IV; x.font='700 104px '+serif; x.fillText('החודש שלי',W/2,600);
  var rows=[[o.trains,'אימונים'],[o.weighs,'שקילות'],[o.food,'ימי יומן']]; if(o.kg) rows.push([o.kg,'ק״ג']); var y=800;
  rows.forEach(function(r){ x.fillStyle=G; x.font='700 150px '+serif; x.save(); x.direction='ltr'; x.fillText(String(r[0]),W/2,y); x.restore(); x.fillStyle=MU; x.font='600 46px '+sans; x.fillText(r[1],W/2,y+64); y+=250; });
  x.fillStyle=G; x.font='800 48px '+sans; x.save(); x.direction='ltr'; x.fillText('@avielife1',W/2,1760); x.restore(); return c; }
var _renderMS=render; render=function(){ _renderMS.apply(this,arguments); try{ var h=document.getElementById('progHero'); if(!h||document.getElementById('msBtn')) return; var b=document.createElement('button'); b.type='button'; b.id='msBtn'; b.className='ghost'; b.style.cssText='width:100%;margin:-4px 0 12px'; b.textContent='סיכום החודש · תמונה לסטורי';
  b.onclick=function(){ b.disabled=true; b.textContent='מכין…'; api('report',{}).then(function(r){ b.disabled=false; b.textContent='סיכום החודש · תמונה לסטורי'; var a=r&&r.adh||{}, w=r&&r.weight||{}, d=(w.first!=null&&w.last!=null)?Math.round((w.last-w.first)*10)/10:null;
    shareStory(b,{canvas:function(){ return monthStory({trains:a.trains||0,weighs:a.weighs||0,food:a.food||0,kg:d?(d>0?'+':'')+d:''}); }}); }).catch(function(e){ b.disabled=false; b.textContent='סיכום החודש · תמונה לסטורי'; toast(e.message||'לא הצלחנו',1); }); };
  h.parentNode.insertBefore(b,h.nextSibling); }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='.civ{width:100%;margin:8px 0 10px;font-size:14px}.mpl{display:flex;flex-direction:column;gap:10px;margin:8px 0;text-align:right}.mpi{border:1px solid var(--line);border-radius:14px;padding:12px;background:var(--panel)}.mpt{color:var(--gold);font-weight:700;font-size:14px;margin:4px 0}.mpr{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px}.mpr .ghost{width:auto}'; document.head.appendChild(st); })();

/* יעד הצעדים בולט (29.10.26, אביאל: "הם רק מזינים, לא רואים את היעד"): בתוך השדה ובשורה מעליו */
var _homeStepsG=homeSteps; homeSteps=function(){ _homeStepsG.apply(this,arguments); try{ var g=+(D&&D.stepsGoal)||8000, i=document.getElementById('sIn'); /* 29.10.26: בלי יעד מאביאל — 8,000, כדי שתמיד יהיה סרגל */ if(!i) return; var t=(D.week||[]).filter(function(x){ return x.d===TODAY; })[0], n=t&&t.steps||0;
  i.placeholder=g?'צעדים היום, היעד שלך '+g.toLocaleString('he-IL'):'צעדים היום';
  var b=document.getElementById('sGoalBig'); if(!g){ if(b) b.remove(); return; } if(!b){ b=document.createElement('div'); b.id='sGoalBig'; b.className='sgb'; var f=document.getElementById('sForm'); f.parentNode.insertBefore(b,f); }
  var pc=Math.min(100,Math.round(n/g*100)); b.innerHTML='<div class="sgn"><b class="num">'+n.toLocaleString('he-IL')+'</b><span>צעדים היום</span></div><div class="sgbar"><i style="width:'+pc+'%"></i></div><div class="sgs">'+(n>=g?'סגרת את היעד ('+g.toLocaleString('he-IL')+')':'היעד '+g.toLocaleString('he-IL')+', עוד '+(g-n).toLocaleString('he-IL'))+'</div>'; }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='.sgb{margin:12px 0 8px}.sgn{display:flex;align-items:baseline;gap:8px}.sgn b{font-size:34px;color:var(--gold);line-height:1}.sgn span{color:var(--mute);font-size:14px}.sgbar{height:8px;border-radius:9px;background:var(--panel2,#202026);overflow:hidden;margin:8px 0 4px}.sgbar i{display:block;height:100%;background:var(--gold);border-radius:9px}.sgs{font-size:13px;color:var(--mute)}'; document.head.appendChild(st); })();

/* ===== צעדים אוטומטיים בפתיחה (29.10.26, אביאל: "כמו StepApp"): מי שחיבר את הקיצור — כל פתיחה של האפליקציה, אם עברו 4+ שעות מהעדכון האחרון, הקיצור רץ לבד ===== */
var SC_AUTO_GAP=4*36e5, SC_AUTO_T=null;
/* 29.11.26 (P13): לא קופצים לקיצורים באמצע פעולה — רק בבית, בלי אימון/מנוחה, בלי הקלדה, בלי חלון פתוח. נבדק גם בתזמון וגם רגע לפני הקפיצה */
function scOk(noGap){ try{ if(!SC_LINK||!/iphone|ipad|ipod/i.test(navigator.userAgent)||ls('aviel_sc_on',false)!==true||!T||document.visibilityState!=='visible') return false;
  if(!noGap&&Date.now()-(+ls('aviel_sc_last',0)||0)<SC_AUTO_GAP) return false; if(new Date().getHours()<7) return false; /* לא באמצע הלילה */
  if(typeof FEAT==='function'&&!FEAT('steps')) return false; if(typeof curTab==='function'&&curTab()!=='home') return false; var hs=document.querySelector('section[data-view="home"]'); if(!hs||hs.hidden) return false;
  if((typeof woGet==='function'&&woGet())||(typeof REST_END!=='undefined'&&REST_END&&REST_END>Date.now())) return false;
  var ae=document.activeElement; if(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName)) return false; var wi=document.getElementById('wIn'); if(wi&&String(wi.value||'').trim()) return false;
  if(document.querySelector('#phGate,#vSheet,#lockScr,.sheet,.msov,[aria-modal="true"]')) return false; return true; }catch(e){ return false; } }
function scAuto(){ try{ if(!scOk()) return;
  clearTimeout(SC_AUTO_T); SC_AUTO_T=setTimeout(function(){ if(!scOk()) return; var prev=ls('aviel_sc_last',0); lsSet('aviel_sc_last',Date.now()); SC_RAN=Date.now(); SC_KIND='auto'; toast('מעדכן צעדים מהבריאות…'); setTimeout(function(){ if(!scOk(true)){ lsSet('aviel_sc_last',prev); SC_RAN=0; SC_KIND=''; return; } window.location.href='shortcuts://run-shortcut?name='+encodeURIComponent(SC_NAME)+'&input=text&text='+encodeURIComponent(T); },900); },2500); }catch(e){} }
var _renderScA=render; render=function(){ _renderScA.apply(this,arguments); scAuto(); };
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible'&&!(SC_RAN&&Date.now()-SC_RAN<5*60000)) scAuto(); });
/* גם לחיצה ידנית מאפסת את השעון */
document.addEventListener('click',function(e){ var b=e.target&&e.target.closest&&e.target.closest('#scRun,#scAdd'); if(b) lsSet('aviel_sc_last',Date.now()); },true);

/* ===== עריכת רישום ביומן (29.10.26, אביאל: "שיהיה אפשר לערוך, כי לפעמים זה משתנה"): לחיצה על רישום — שם, כמות, ערכים וארוחה ===== */
(function(){ var st=document.createElement('style'); st.textContent='#fItems .fitem[data-fe]{cursor:pointer}#fItems .fitem[data-fe]>span:first-child b{text-decoration:underline dotted var(--line);text-underline-offset:4px}.fe-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px}.fe-g label,.fe-r label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--mute,#9d9aa6)}.fe-in{width:100%;box-sizing:border-box;padding:11px 10px;border-radius:12px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:inherit;font-size:16px;margin:0}.fe-r{display:grid;grid-template-columns:1fr;gap:8px;margin-top:10px}.fe-m{display:flex;gap:6px;margin-top:12px}.fe-m .chip{flex:1 1 0!important;width:auto!important;min-width:0;margin:0!important}'; document.head.appendChild(st); })();
var _renderFoodEdit=renderFood; renderFood=function(){ _renderFoodEdit.apply(this,arguments); try{ feWire(); }catch(e){} };
function feWire(){ var it=(FDAY&&FDAY.items)||[]; document.querySelectorAll('#fItems .fitem').forEach(function(el){ var b=el.querySelector('[data-del]'); if(!b) return; var row=+b.dataset.del, x=it.filter(function(z){ return +z.row===row; })[0]; if(!x) return;
  el.setAttribute('data-fe',row); el.onclick=function(e){ if(e.target.closest('[data-del]')) return; feOpen(x); }; }); }
function feOpen(x){ var g0=+x.g||0, base={k:+x.k||0,p:+x.p||0,c:+x.c||0,fat:+x.fat||0}, cur=x.m||mealByTime(x.t);
  var num=function(id,v,lab){ return '<label>'+lab+'<input class="fe-in num" id="'+id+'" inputmode="decimal" value="'+(v||v===0?v:'')+'"></label>'; };
  var s=vSheet('<h2>עריכת רישום</h2><div class="sub">משנים מה שצריך ושומרים. '+(g0?'שינוי בגרמים מעדכן את הערכים לבד.':'אפשר לעדכן את הערכים לפי מה שאכלתם בפועל.')+'</div>'+
    '<div class="fe-r"><label>מה אכלתם<input class="fe-in" id="feF" maxlength="80" value="'+esc(x.f)+'"></label>'+(g0?'<label>כמות (גרם)<input class="fe-in num" id="feG" inputmode="numeric" value="'+g0+'"></label>':'')+'</div>'+
    '<div class="fe-g">'+num('feK',base.k,'קק״ל')+num('feP',base.p,'חלבון')+num('feC',base.c,'פחמימה')+num('feFat',base.fat,'שומן')+'</div>'+
    '<div class="fe-m">'+MEALS.map(function(m){ return '<button type="button" class="chip" aria-pressed="'+(m===cur)+'" data-fm="'+m+'">'+m+'</button>'; }).join('')+'</div>'+
    '<button type="button" class="installbtn" id="feSave">שמירה</button><button type="button" class="linkbtn" id="feX">ביטול</button>');
  var $i=function(id){ return document.getElementById(id); };
  s.querySelectorAll('[data-fm]').forEach(function(b){ b.onclick=function(){ cur=b.dataset.fm; s.querySelectorAll('[data-fm]').forEach(function(z){ z.setAttribute('aria-pressed',z===b); }); }; });
  if(g0) $i('feG').addEventListener('input',function(){ var g=+String(this.value).replace(',','.'); if(!(g>0)) return; var r=g/g0, rd=function(v){ return Math.round(v*r*10)/10; }; $i('feK').value=Math.round(base.k*r); $i('feP').value=rd(base.p); $i('feC').value=rd(base.c); $i('feFat').value=rd(base.fat); });
  $i('feX').onclick=vClose;
  $i('feSave').onclick=function(){ var b=this, f=$i('feF').value.trim(), g=g0?Math.round(+String($i('feG').value).replace(',','.')):0, v=function(id){ var n=+String($i(id).value).replace(',','.'); return isFinite(n)&&n>0?n:0; };
    if(!f){ toast('כותבים מה אכלתם',1); return; } if(g0&&!(g>0&&g<3000)){ toast('כמות לא תקינה',1); return; }
    b.disabled=true; b.textContent='שומר…';
    api('foodedit',{row:x.row,of:x.f,d:FDAY.d,f:f,g:g,k:v('feK'),p:v('feP'),c:v('feC'),fat:v('feFat'),m:cur}).then(function(r){ vClose(); if(r&&r.edited===false){ toast('לא נשמר: היומן השתנה בינתיים. רעננו ונסו שוב',1); } else toast('עודכן'); FDAY=r; renderFood(); try{ renderTodayCard(); }catch(e){} }).catch(function(e){ b.disabled=false; b.textContent='שמירה'; toast(e.message||'לא נשמר',1); }); }; }

/* ===== היומן נטען מיד (29.10.26, יהב: "כל מה שאכלתי היום נעלם" — היה ריק עד שהשרת ענה): עותק בטלפון, מוצג מיד ומתעדכן ברקע ===== */
function fdKey(d){ return 'aviel_fday_'+d; }
function fdSave(){ try{ if(!FDAY||!FDAY.d||FDAY._cached) return; lsSet(fdKey(FDAY.d),{d:FDAY.d,items:(FDAY.items||[]).filter(function(x){ return !x._p; })}); var y=dshift(TODAY,-2); try{ localStorage.removeItem(fdKey(y)); }catch(e){} }catch(e){} }
var _renderFoodC=renderFood; renderFood=function(){ fdSave(); _renderFoodC.apply(this,arguments); try{ var t=document.getElementById('fTot'); if(t&&FDAY&&FDAY._cached&&!t.querySelector('.fdsync')){ var s=document.createElement('div'); s.className='sub fdsync'; s.style.cssText='text-align:center;margin-top:6px'; s.textContent='מתעדכן…'; t.appendChild(s); } }catch(e){} };
var _renderTodayC=renderTodayCard; renderTodayCard=function(){ fdSave(); return _renderTodayC.apply(this,arguments); };
(function(){ try{ if(FDAY&&!FDAY.d&&!(FDAY.items||[]).length){ var c=ls(fdKey(TODAY),null); if(c&&c.items&&c.items.length){ FDAY={d:c.d,items:c.items,_cached:true}; try{ renderFood(); }catch(e){} try{ renderTodayCard(); }catch(e){} } } }catch(e){} })();

/* ===== הערה לתרגיל (29.10.26, אביאל: "ממש קטן, רק למי שרוצה, ויופיע באימון הבא"): קישור קטן מתחת לתרגיל, נשמר בשרת לפי שם התרגיל ===== */
var EXN=ls('aviel_exn',{})||{};
(function(){ var st=document.createElement('style'); st.textContent='.exn{margin-top:-6px;line-height:1.3}.exn button.exn-a{background:none;border:0;padding:0;font:inherit;font-size:12.5px;color:var(--mute);cursor:pointer;text-align:right;width:auto;min-height:0}.exn button.exn-a b{color:var(--text);font-weight:600}.exn textarea{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--text);resize:vertical}.exn .exn-r{display:flex;gap:14px;margin-top:4px}.exn .exn-r button{background:none;border:0;padding:4px 0;font:inherit;font-size:13px;color:var(--gold);cursor:pointer;width:auto;min-height:0}.exn .exn-r button+button{color:var(--mute)}'; document.head.appendChild(st); })();
function exnDecor(){ document.querySelectorAll('#progBox .card.ex').forEach(function(card){ if(card.querySelector('.exn')) return; var nm=card.querySelector('.nm'); if(!nm) return; var k=exKey(nm.textContent), n=EXN[k];
  var d=document.createElement('div'); d.className='exn'; d.dataset.k=k;
  d.innerHTML=n&&n.t?'<button type="button" class="exn-a"><b>הערה:</b> '+esc(n.t)+'</button>':'<button type="button" class="exn-a">+ הערה</button>'; card.appendChild(d); }); }
var _renderTrainExn=renderTrain; renderTrain=function(){ var r=_renderTrainExn.apply(this,arguments); try{ exnDecor(); }catch(e){} return r; };
document.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('.exn button.exn-a'); if(a){ var w=a.parentNode, k=w.dataset.k, n=EXN[k];
    w.innerHTML='<textarea rows="2" maxlength="200" placeholder="למשל: סט 3 להוריד ל-20 ק״ג · מושב בגובה 4">'+esc(n&&n.t||'')+'</textarea><div class="exn-r"><button type="button" data-exs="1">שמירה</button><button type="button" data-exc="1">'+(n&&n.t?'מחיקה':'ביטול')+'</button></div>'; w.querySelector('textarea').focus(); return; }
  var b=e.target.closest&&e.target.closest('.exn [data-exs],.exn [data-exc]'); if(!b) return; var w2=b.closest('.exn'), k2=w2.dataset.k, t=b.hasAttribute('data-exs')?w2.querySelector('textarea').value.trim():'';
  if(b.hasAttribute('data-exc')&&!(EXN[k2]&&EXN[k2].t)){ w2.remove(); exnDecor(); return; }
  var prev=EXN[k2]; if(t) EXN[k2]={t:t,d:TODAY}; else delete EXN[k2]; lsSet('aviel_exn',EXN); w2.remove(); exnDecor();
  api('exnote',{ex:k2,t:t}).then(function(){ toast(t?'ההערה נשמרה. תופיע גם באימון הבא':'ההערה נמחקה'); }).catch(function(er){ if(prev) EXN[k2]=prev; else delete EXN[k2]; lsSet('aviel_exn',EXN); document.querySelectorAll('.exn').forEach(function(x){ x.remove(); }); exnDecor(); toast((er&&er.message)||'לא נשמר, נסו שוב',1); }); });
if(typeof T!=='undefined'&&T) setTimeout(function(){ api('exnotes',{}).then(function(r){ if(r&&typeof r==='object'){ EXN=r; lsSet('aviel_exn',EXN); document.querySelectorAll('.exn').forEach(function(x){ x.remove(); }); exnDecor(); } }).catch(function(){}); },1500);

/* ===== מצב אימון (29.10.26, אביאל: "ברגע שהתחלתי אימון — שידע שאני באימון ולא יציג לי עוד אימונים"):
   מהסט הראשון ועד "סיימתי": רק האימון הזה, בלי בחירת אימונים אחרים; בכל מסך אחר — כפתור "חזרה לאימון"; פתיחת האפליקציה מחזירה לאימון. 3 שעות בלי סט = נסגר לבד */
function woGet(){ var w=ls('aviel_wo',null); if(w&&w.d===TODAY&&Date.now()-(+w.last||0)<90*6e4) return w; if(w){ woAutoClose(w); } return null; }
/* 1.11.26: אימון שנשאר פתוח (שעה וחצי בלי סט) נסגר לבד ונרשם כבוצע, כדי שהמסך לא יישאר "באמצע אימון" */
function woAutoClose(w){ try{ localStorage.removeItem('aviel_wo'); }catch(e){} try{ if(w.d!==TODAY) return; var m=ls('aviel_done',{}); if(m[w.day]===TODAY) return; var tot=0, hit=0; ((P&&P.program&&P.program.blocks)||[]).filter(function(b){ return b.ex&&b.ex.length; }).forEach(function(b,i){ if(i!==w.day) return; var sw=null; try{ sw=applySwaps(b); }catch(er){}
      b.ex.forEach(function(e,k){ if(/חימום/.test(e.mu||'')) return; tot++; var names=[e.ex]; if(sw&&sw.ex&&sw.ex[k]&&sw.ex[k].ex) names.push(sw.ex[k].ex); if(names.some(function(n){ var L=P.lifts&&(P.lifts[n]||P.lifts[exKey(n)]); return L&&L.hist&&L.hist.some(function(x){ return x.d===TODAY; }); })) hit++; }); });
  /* 29.11.26 (אביאל, D8): אימון שנסגר לבד (שעה וחצי בלי סט) נספר כבוצע רק אם ב-60% מהתרגילים לפחות נרשמו סטים. אחרת הוא נשאר פתוח — הסטים של היום שמורים, ובכניסה לאימון ממשיכים מאותה נקודה */
  if(tot&&hit>=Math.ceil(tot*0.6)){ m[w.day]=TODAY; lsSet('aviel_done',m); setTimeout(function(){ toast('האימון של היום נסגר ונרשם כבוצע'); },600); } try{ audioIdle(); wakeOff(); }catch(e){} }catch(e){} }
function woMin(w){ return Math.max(1,Math.round((Date.now()-(+w.start||+w.last))/6e4)); }
(function(){ var st=document.createElement('style'); st.textContent='.wobar{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid var(--gold);border-radius:16px;padding:12px 14px;margin-bottom:10px}.wobar b{font-size:15px}.wobar .sub{margin:2px 0 0}.wobar button{background:none;border:0;padding:4px 0;font:inherit;font-size:12.5px;color:var(--mute);text-decoration:underline;cursor:pointer;width:auto;min-height:0;flex:none}#woPill{position:fixed;left:50%;transform:translateX(-50%);z-index:40;background:var(--gold);color:var(--cta-t,#16130c);border:0;border-radius:999px;padding:11px 20px;font:inherit;font-weight:800;font-size:15px;box-shadow:0 6px 20px rgba(0,0,0,.35);white-space:nowrap;width:auto;min-height:0}'; document.head.appendChild(st); })();
var _apiWo=api; api=function(a,p){ var r=_apiWo.apply(this,arguments); if(a==='lift'){ try{ var w=woGet(); lsSet('aviel_wo',{day:w?w.day:DAY,d:TODAY,start:w?w.start:Date.now(),last:Date.now()}); woPill(); }catch(e){} } return r; };
document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('#finish')){ try{ localStorage.removeItem('aviel_wo'); }catch(er){} try{ audioIdle(); wakeOff(); }catch(er){} SHOWALL=false; setTimeout(woPill,0); } },true); /* סיום: גם הצליל והמסך הדלוק משתחררים */
var _renderTrainWo=renderTrain; renderTrain=function(){ var w=woGet(); if(w){ DAY=w.day; SHOWALL=true; }
  var r=_renderTrainWo.apply(this,arguments);
  try{ var box=$('#progBox'); if(w&&box&&!box.querySelector('.wobar')){ box.querySelectorAll('[aria-label="בחירת אימון"]').forEach(function(x){ x.remove(); }); var s0=box.firstElementChild; if(s0&&s0.classList.contains('sub')&&/השבוע:/.test(s0.textContent)) s0.remove();
      var b=document.createElement('div'); b.className='wobar'; b.innerHTML='<div><b>מצב אימון: אימון '+(w.day+1)+'</b><div class="sub" id="woT">'+woMin(w)+' דק׳ · מסיימים עם "סיימתי" למטה</div></div><button type="button" id="woExit">יציאה</button>'; box.insertBefore(b,box.firstChild);
      $('#woExit').onclick=function(){ try{ localStorage.removeItem('aviel_wo'); }catch(e){} SHOWALL=false; renderTrain(); woPill(); toast('יצאת ממצב אימון'); }; } }catch(e){}
  return r; };
function woPill(){ var w=woGet(), p=document.getElementById('woPill'), onTrain=!document.querySelector('section[data-view="train"]')||!document.querySelector('section[data-view="train"]').hidden;
  if(!w||onTrain){ if(p) p.remove(); return; }
  if(!p){ p=document.createElement('button'); p.type='button'; p.id='woPill'; p.onclick=function(){ show('train'); renderTrain(); }; document.body.appendChild(p); }
  p.style.bottom='auto'; p.style.top='calc(10px + env(safe-area-inset-top, 0px))'; /* 5.11.26 (אביאל): "חזרה לאימון" למעלה */ p.textContent='חזרה לאימון '+(w.day+1)+' ('+woMin(w)+' דק׳)'; }
var _showWo=show; show=function(tab){ var r=_showWo.apply(this,arguments); try{ woPill(); }catch(e){} return r; };
function woResume(){ try{ if(woGet()){ var sec=document.querySelector('section[data-view="train"]'); if(sec&&sec.hidden){ show('train'); renderTrain(); } } woPill(); }catch(e){} }
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') woResume(); });
setInterval(function(){ try{ var w=woGet(), t=document.getElementById('woT'); if(w&&t) t.textContent=woMin(w)+' דק׳ · מסיימים עם "סיימתי" למטה'; if(!w&&document.querySelector('.wobar')) renderTrain(); woPill(); }catch(e){} },30000);
setTimeout(woResume,1200);

/* ===== כרטיס תרגיל צפוף (29.10.26, אביאל: "יותר צמוד, סתם תופס מקום") ===== */
(function(){ var st=document.createElement('style'); st.textContent=
 '#progBox .card.ex{padding:12px 14px;gap:5px;margin-bottom:8px}'+
 '#progBox .card.ex .nmrow{flex-wrap:nowrap;align-items:center;gap:8px}'+
 '#progBox .card.ex .nmrow .nm{flex:1 1 auto;min-width:0;font-size:17px;line-height:1.25}'+
 '#progBox .card.ex .nmrow .exbtns{flex:none;margin:0;gap:6px}'+
 '#progBox .card.ex .swapbtn{width:34px;height:34px;padding:0;justify-content:center;border-radius:50%}'+
 '#progBox .card.ex .swapbtn span{display:none}'+
 '#progBox .card.ex .exthumb{width:46px;height:46px;margin-inline-end:2px;border-radius:10px}'+
 '#progBox .card.ex .spec span{padding:3px 8px;font-size:12.5px}'+
 '#progBox .card.ex .exnote{font-size:12.5px;line-height:1.4}'+
 '#progBox .card.ex .vid{margin:0!important;font-size:12.5px}'+
 '#progBox .card.ex .sets{gap:4px;margin-top:2px}'+
 '#progBox .card.ex .sets .sh{font-size:10.5px}'+
 '#progBox .card.ex .setrow input{padding:5px}'+
 '#progBox .card.ex .setrow select{padding-block:5px}'+
 '#progBox .card.ex .setrow button{min-height:34px;padding:4px 0}';
 document.head.appendChild(st); })();
/* הסבר שחוזר בכל תרגיל ("פעם ראשונה בתרגיל…", "כמה קשה…") — רק בתרגיל הראשון */
function exDedupe(){ var seen={}; document.querySelectorAll('#progBox .card.ex .exnote').forEach(function(n){ var t=n.textContent.trim(), k=/^פעם ראשונה בתרגיל/.test(t)?'first':/^"?כמה קשה"?/.test(t)?'rir':''; if(!k) return; if(seen[k]) n.remove(); else seen[k]=1; }); }
var _renderTrainDd=renderTrain; renderTrain=function(){ var r=_renderTrainDd.apply(this,arguments); try{ exDedupe(); }catch(e){} return r; };

/* ===== לחיצה על ק״ג/חזרות מסמנת את המספר (29.10.26, אביאל: "שאני לוחץ — ישר מקליד מספר והוא דורס את הקודם") ===== */
(function(){ var sel=function(el){ try{ el.setSelectionRange(0,String(el.value).length); }catch(e){ try{ el.select(); }catch(er){} } }, armed=null;
  document.addEventListener('focusin',function(e){ var el=e.target; if(!el||!el.matches||!el.matches('.setrow input')) return; armed=el; sel(el); setTimeout(function(){ sel(el); },0); setTimeout(function(){ if(document.activeElement===el) sel(el); },60); });
  document.addEventListener('mouseup',function(e){ if(armed&&e.target===armed){ e.preventDefault(); sel(armed); armed=null; } },true);
  document.addEventListener('touchend',function(e){ var el=e.target; if(armed&&el===armed){ setTimeout(function(){ sel(el); },0); armed=null; } },true); })();

/* ===== 4 תמונות קבועות (29.10.26, אביאל: "קדימה, צד, צד ואחורה — כל אחד ממלא אותן, לא מעלים סתם תמונות"):
   4 משבצות, כל אחת מצלמת/מעלה את הזווית שלה. השער נפתח רק כשכל ה-4 מולאו. גם "+ תמונה" בהתקדמות פותח את אותן משבצות ===== */
var PH_POSES=['חזית','צד ימין','צד שמאל','גב'];
function phDone(){ var a=ls('aviel_ph_poses_'+TODAY,[]); return Array.isArray(a)?a:[]; }
function phSlotsHtml(){ var dn=phDone(); return '<div class="phs4">'+PH_POSES.map(function(p){ var on=dn.indexOf(p)>=0; return '<label class="phs'+(on?' on':'')+'"><input type="file" accept="image/*" hidden data-pose="'+p+'"'+(on?' disabled':'')+'><b>'+p+'</b><small>'+(on?'✓ נשמרה':'לצילום')+'</small></label>'; }).join('')+'</div>'; }
function phUpload(file,pose,lab){ if(lab){ lab.classList.add('busy'); lab.querySelector('small').textContent='מעלה…'; }
  return Promise.all([shrink(file,1280,.82),shrink(file,320,.7)]).then(function(x){ return fetch(API,{method:'POST',body:JSON.stringify({api:'photo',t:T,p:{full:x[0],thumb:x[1],pose:pose}})}).then(function(r){ return r.json(); }); })
    .then(function(j){ if(!j.ok) throw new Error(j.error); var dn=phDone(); if(dn.indexOf(pose)<0) dn.push(pose); lsSet('aviel_ph_poses_'+TODAY,dn); try{ PHOTOS_L=j.r; }catch(e){} try{ renderPhotos(j.r); }catch(e){} toast(dn.length>=4?'כל 4 התמונות נשמרו. תודה':'נשמרה: '+pose+'. עוד '+(4-dn.length)); phGate(); phSheetRefresh(); })
    .catch(function(e){ if(lab){ lab.classList.remove('busy'); lab.querySelector('small').textContent='לצילום'; } toast((e&&e.message)||'התמונה לא נשמרה, נסו שוב',1); }); }
document.addEventListener('change',function(e){ var i=e.target; if(!i||!i.matches||!i.matches('.phs input[data-pose]')) return; var f=i.files&&i.files[0]; i.value=''; if(f) phUpload(f,i.dataset.pose,i.closest('.phs')); });
function phSheet(){ vSheet('<h2>תמונות התקדמות</h2><div class="sub">4 זוויות, באותו מקום ובאותה תאורה. לוחצים על כל משבצת ומצלמים. רק אביאל רואה אותן.</div><div id="phSheetBox">'+phSlotsHtml()+'</div><button type="button" class="linkbtn" id="phSheetX">סגירה</button>'); document.getElementById('phSheetX').onclick=vClose; }
function phSheetRefresh(){ var b=document.getElementById('phSheetBox'); if(b) b.innerHTML=phSlotsHtml(); }
/* "+ תמונה" בהתקדמות ותזכורות שפותחות את בחירת הקובץ — פותחים את 4 המשבצות במקום */
document.addEventListener('click',function(e){ var t=e.target.closest&&e.target.closest('label[for="phIn"],#phIn'); if(!t) return; e.preventDefault(); e.stopPropagation(); phSheet(); },true);
phGate=function(){ var g=document.getElementById('phGate'), dn=phDone(), sn=+ls('aviel_ph_gate','0')||0;
  var need=D&&D.photoDue&&FEAT('photos')&&dn.length<4&&Date.now()>sn&&curTab()==='home';
  if(!need){ if(g) g.remove(); return; }
  var first0=!(PHOTOS_L&&PHOTOS_L.length), must=true; /* 22.11.26 אביאל: תמיד חובה להצטלם — בלי "לא עכשיו", אחרת אף אחד לא מצטלם. נשאר רק "עוד שעתיים" שחוזר */
  var h='<div class="phg"><b>'+(first0?'תמונות התחלה':'תמונות החודש')+'</b><p>'+(first0?'':'עבר חודש. ')+'4 תמונות: חזית, שני הצדדים וגב. באותו מקום ובאותה תאורה, ככה רואים את השינוי האמיתי. לוחצים על כל משבצת ומצלמים. רק אביאל רואה אותן.</p>'+phSlotsHtml()+'<button type="button" class="linkbtn" id="phLater">אני באמצע אימון, עוד שעתיים</button>'+(must?'':'<button type="button" class="linkbtn" id="phSkip">לא עכשיו</button>')+'</div>';
  if(!g){ g=document.createElement('div'); g.id='phGate'; g.className='phgate'; document.body.appendChild(g); } g.innerHTML=h;
  g.querySelector('#phLater').onclick=function(){ lsSet('aviel_ph_gate',String(Date.now()+2*36e5)); phGate(); }; var sk=g.querySelector('#phSkip'); if(sk) sk.onclick=function(){ lsSet('aviel_ph_gate',String(Date.now()+12*36e5)); phGate(); }; };
(function(){ var st=document.createElement('style'); st.textContent='.phs4{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0}.phs{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:74px;border:1.5px dashed var(--gold-d);border-radius:14px;cursor:pointer;color:var(--text);text-align:center;padding:8px}.phs b{font-size:15px}.phs small{font-size:12px;color:var(--gold);font-weight:700}.phs.on{border:1.5px solid var(--good);cursor:default}.phs.on small{color:var(--good)}.phs.busy{opacity:.6;pointer-events:none}'; document.head.appendChild(st); })();

/* ===== שינה בלחיצה אחת (29.10.26): מתחת לשקילת הבוקר, עד 16:00, פעם ביום. אביאל רואה בגרף בכרטיס ===== */
var SLEEP_OPT=[['פחות מ-5',4.5],['5–6',5.5],['6–7',6.5],['7–8',7.5],['8+',8.5]]; /* 30.10.26: פחות מ-5 = השקילה של הבוקר לא נכנסת לממוצע */
function sleepRow(){ var f=document.getElementById('wForm'); if(!f) return; var old=document.getElementById('slRow'), done=ls('aviel_sleep_'+TODAY,null);
  if(!done&&new Date().getHours()>=16){ if(old) old.remove(); return; }
  /* 30.10.26 אביאל: שואלים רק כשהמשקל קפץ — 0.5 ק״ג ומעלה מעל השקילה הקודמת. אחרת השאלה לא משנה כלום */
  if(!done){ var wk=(D&&D.week)||[], td=wk.filter(function(x){ return x.d===TODAY&&+x.kg>0; })[0], prev=wk.filter(function(x){ return x.d<TODAY&&+x.kg>0; }).sort(function(a,b){ return a.d<b.d?-1:1; }).pop();
    if(!td||!prev||(+td.kg)-(+prev.kg)<0.5){ if(old) old.remove(); return; } }
  var short=done==='פחות מ-5'||((D&&D.shortSleep)||[]).indexOf(TODAY)>=0;
  var h=done?'<span class="sub">שינה הלילה: <b>'+esc(done)+'</b> שעות'+(short?'. אחרי לילה קצר הגוף אוגר נוזלים, אז השקילה של היום לא נספרת בממוצע':'')+'</span>':'<span class="sub">המשקל קפץ מאתמול. איך ישנת הלילה?</span><div class="slc">'+SLEEP_OPT.map(function(o,i){ return '<button type="button" class="chip" data-sl="'+i+'">'+o[0]+'</button>'; }).join('')+'</div>';
  if(!old){ old=document.createElement('div'); old.id='slRow'; f.parentNode.insertBefore(old,f.nextSibling); } old.innerHTML=h;
  old.querySelectorAll('[data-sl]').forEach(function(b){ b.onclick=function(){ var o=SLEEP_OPT[+b.dataset.sl]; lsSet('aviel_sleep_'+TODAY,o[0]); sleepRow(); api('sleep',{h:o[1]}).catch(function(){ try{ localStorage.removeItem('aviel_sleep_'+TODAY); }catch(e){} sleepRow(); toast('לא נשמר, נסו שוב',1); }); }; }); }
(function(){ var st=document.createElement('style'); st.textContent='#slRow{display:flex;flex-direction:column;gap:6px;margin-top:10px}#slRow .slc{display:flex;gap:6px}#slRow .slc .chip{flex:1 1 0;width:auto;min-width:0;margin:0;padding:7px 2px;font-size:12.5px}'; document.head.appendChild(st); })();
var _renderSl=render; render=function(){ _renderSl.apply(this,arguments); try{ sleepRow(); }catch(e){} };

/* ===== ביטול סימון אימון (29.10.26, אביאל: "לא עשיתי את אימון 4 — איך מבטלים אם נלחץ בלי כוונה"):
   באימון מסומן, לחיצה על "האימון הזה כבר סומן" → "לבטל את הסימון?" → מבטל גם סימון ידני וגם זיהוי אוטומטי, לשבוע הזה ===== */
function wkKey(){ return trkYmd(weekStart()); }
var _doneMapU=doneMap; doneMap=function(){ var out=_doneMapU(), u=ls('aviel_undone',{})||{}, wk=wkKey(); Object.keys(u).forEach(function(k){ if(u[k]===wk) delete out[k]; }); return out; };
var _renderTrainU=renderTrain; renderTrain=function(){ var r=_renderTrainU.apply(this,arguments);
  try{ var b=document.getElementById('finish'); if(b&&doneMap()[DAY]){ var day=DAY; b.classList.add('ghost'); b.textContent='אימון '+(day+1)+' סומן השבוע. לביטול הסימון'; b.onclick=function(){ if(b.dataset.arm!=='1'){ b.dataset.arm='1'; b.textContent='לבטל את הסימון של אימון '+(day+1)+'? לחיצה נוספת'; return; }
      var m=ls('aviel_done',{}); delete m[day]; lsSet('aviel_done',m); var u=ls('aviel_undone',{})||{}; u[day]=wkKey(); lsSet('aviel_undone',u); SHOWALL=false; DAY=day; ONEDAY=day; renderTrain(); toast('הסימון בוטל. אימון '+(day+1)+' פתוח שוב'); }; } }catch(e){}
  try{ document.querySelectorAll('#progBox .exthumb img').forEach(function(im){ if(im.dataset.oe) return; im.dataset.oe=1; var kill=function(){ var t=im.closest('.exthumb'); if(t) t.remove(); }; if(im.complete&&!im.naturalWidth) kill(); else im.addEventListener('error',kill); }); }catch(e){}
  return r; };
/* סיום אימון שבוטל קודם — הסימון חוזר כרגיל */
document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('#finish')&&!doneMap()[DAY]){ var u=ls('aviel_undone',{})||{}; if(u[DAY]){ delete u[DAY]; lsSet('aviel_undone',u); } } },true);

/* ===== רק האימון הבא (29.10.26, אביאל: "שרק אחד יופיע, מה שכבר עשיתי ייעלם; ובצד כפתור לצפייה בכל האימונים") ===== */
var ONEDAY=null;
(function(){ var st=document.createElement('style'); st.textContent='.wk1{display:flex;justify-content:space-between;align-items:center;gap:10px}.wk1 button{background:none;border:1px solid var(--line);border-radius:999px;padding:5px 12px;font:inherit;font-size:12.5px;font-weight:700;color:var(--gold);cursor:pointer;width:auto;min-height:0;flex:none}'; document.head.appendChild(st); })();
var _renderTrain1=renderTrain; renderTrain=function(){
  if(!SHOWALL&&!woGet()){ var p=P&&P.program, days=p?(p.blocks||[]).filter(function(b){ return b.ex&&b.ex.length; }):[], dm=doneMap(), left=[]; for(var i=0;i<days.length;i++) if(!dm[i]) left.push(i);
    if(left.length){ DAY=ONEDAY!=null&&left.indexOf(ONEDAY)>=0?ONEDAY:left[0]; } }
  var r=_renderTrain1.apply(this,arguments);
  try{ var box=document.getElementById('progBox'); if(!box||woGet()||box.querySelector('.wkdone')) return r;
    var chips=box.querySelector('[aria-label="בחירת אימון"]'), sub=[].slice.call(box.children).filter(function(x){ return x.classList.contains('sub')&&/השבוע:/.test(x.textContent); })[0];
    if(!SHOWALL&&chips) chips.remove();
    if(sub&&!sub.querySelector('button')){ var t=sub.textContent; sub.classList.add('wk1'); sub.innerHTML='<span>'+(SHOWALL?esc(t):'אימון '+(DAY+1)+', '+esc(t.replace(/^השבוע:\s*/,'השבוע ')))+'</span><button type="button" id="wkAll">'+(SHOWALL?'רק האימון הבא':'כל האימונים')+'</button>';
      document.getElementById('wkAll').onclick=function(){ SHOWALL=!SHOWALL; ONEDAY=null; if(SHOWALL){} renderTrain(); window.scrollTo(0,0); }; } }catch(e){}
  return r; };

/* ===== ברקוד שלא במאגר → קודם רמי לוי (ערכי התווית), ורק אז Open Food Facts / צילום תווית (29.10.26) ===== */
var _onCodeRL=onCode; onCode=function(code){ code=String(code||'').replace(/\D/g,''); if(!code) return; var nz=function(c){ return String(c||'').replace(/^0+/,''); };
  if(EXTRA.some(function(f){ return f.code&&nz(f.code)===nz(code); })) return _onCodeRL(code);
  scanStop(); toast('מחפש את הברקוד…');
  var done=false, t=setTimeout(function(){ if(!done){ done=true; _onCodeRL(code); } },9000);
  api('ramibar',{code:code}).then(function(it){ if(done) return; done=true; clearTimeout(t); if(it&&it.k100){ pickExtra(it); toast('נמצא: '+it.name); try{ loadExtra(); }catch(e){} } else _onCodeRL(code); })
    .catch(function(){ if(done) return; done=true; clearTimeout(t); _onCodeRL(code); }); };


/* ===== האימון של היום במסך הבית (29.10.26, אביאל: "שיחשב באמת"): הזמן מחושב מהתוכנית —
   לכל תרגיל: סטים × (כ-40 שנ׳ עבודה + המנוחה שכתובה), פחות מנוחה אחת אחרי הסט האחרון, +דקה מעבר בין תרגילים, +5 דק׳ חימום ===== */
function woMinutes(day){ var t=5; (day.ex||[]).forEach(function(e){ if(/חימום/.test(e.mu||'')){ t+=3; return; } var s=parseInt(e.s,10)||3, r=restMin(e.rest)||1.5, work=/דק/.test(e.r||'')?(parseFloat(e.r)||1):0.67; t+=s*work+(s-1)*r+1; }); return Math.max(10,Math.round(t/5)*5); }
function homeWorkout(){ var old=document.getElementById('hWo'), tc=document.getElementById('todayCard'); try{
  var p=P&&P.program, days=p?(p.blocks||[]).filter(function(b){ return b.ex&&b.ex.length; }):[]; if(!tc||!days.length||p.file){ if(old) old.remove(); return; }
  var dm=doneMap(), w=woGet(), i=w?w.day:-1; if(i<0){ for(var q=0;q<days.length;q++){ if(!dm[q]){ i=q; break; } } }
  if(i<0){ if(old) old.remove(); return; } var d=applySwaps(days[i]), n=d.ex.filter(function(e){ return !/חימום/.test(e.mu||''); }).length, mins=woMinutes(d);
  var title=String(d.title||'').replace(/^אימון\s*\d+\s*[–-]\s*/,'').replace(/^(יום\s+)?(ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)\s*[·:,–-]\s*/,'').replace(/\s*·\s*/g,', ');
  var h='<div class="hwo-t"><b>'+(w?'באמצע אימון '+(i+1):'האימון הבא: אימון '+(i+1))+'</b><span>'+n+' תרגילים, כ-'+mins+' דק׳</span></div>'+(title?'<div class="sub">'+esc(title)+'</div>':'')+'<button type="button" class="installbtn" id="hWoGo">'+(w?'חזרה לאימון':'להתחלה')+'</button>';
  if(!old){ old=document.createElement('div'); old.id='hWo'; old.className='card hwo'; tc.parentNode.insertBefore(old,tc.nextSibling); } old.innerHTML=h;
  document.getElementById('hWoGo').onclick=function(){ if(!w){ DAY=i; ONEDAY=i; SHOWALL=false; } show('train'); renderTrain(); window.scrollTo(0,0); }; }catch(e){ if(old) old.remove(); } }
(function(){ var st=document.createElement('style'); st.textContent='.hwo{display:flex;flex-direction:column;gap:6px}.hwo-t{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}.hwo-t b{font-size:17px}.hwo-t span{color:var(--mute);font-size:13.5px}.hwo .sub{margin:0}.hwo .installbtn{margin-top:4px}'; document.head.appendChild(st); })();
var _renderTodayHW=renderTodayCard; renderTodayCard=function(){ var r=_renderTodayHW.apply(this,arguments); try{ homeWorkout(); }catch(e){} return r; };

/* ===== מסך בית בסגנון אפל (30.10.26, אביאל: "שייראה כמו אפל"): טבעת התקדמות של היום מובילה את "היום שלך" (מאותם נתונים, x מתוך y) ===== */
function homeRing(){ var tc=document.getElementById('todayCard'); if(!tc) return; var n=tc.querySelector('.tdn'), row=tc.querySelector('.row'); if(!n||!row) return;
  var m=String(n.textContent).match(/(\d+)\s*\/\s*(\d+)/); if(!m) return; var a=+m[1], b=+m[2]||1, f=Math.min(1,a/b), r=40, C=2*Math.PI*r;
  var el=document.getElementById('tRing'); if(!el){ el=document.createElement('div'); el.id='tRing'; tc.insertBefore(el,row); }
  el.innerHTML='<svg viewBox="0 0 100 100" width="96" height="96" aria-hidden="true"><circle cx="50" cy="50" r="'+r+'" fill="none" stroke="var(--panel2)" stroke-width="8"/><circle cx="50" cy="50" r="'+r+'" fill="none" stroke="var(--gold)" stroke-width="8" stroke-linecap="round" stroke-dasharray="'+(C*f).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 50 50)"/></svg>'+
    '<div class="trin"><b class="num">'+a+'</b><small>מתוך '+b+'</small></div><div class="trt"><b>היום שלך</b>'+(function(){ var nx=null; try{ nx=todayItems().filter(function(x){ return !x.done; })[0]; }catch(e){} return a>=b?'<span class="trdone">יום מלא, כל הכבוד</span>':(nx?'<span>הבא: <em>'+esc(nx.t==='אימון בתהליך'?'לסיים את האימון':nx.t)+'</em></span>':''); })()+'</div>'; /* 30.10.26 אביאל: המספר בתוך העיגול, ולצידו מה הבא */
  el.setAttribute('role','img'); el.setAttribute('aria-label','היום שלך: '+a+' מתוך '+b); }
var _renderTodayRing=renderTodayCard; renderTodayCard=function(){ var r=_renderTodayRing.apply(this,arguments); try{ homeRing(); }catch(e){} return r; };

/* ===== באג אייפון (30.10.26, אביאל: "הסרגל של למטה קפץ לאמצע העמוד"): אחרי שהמקלדת נסגרת, אלמנטים קבועים נתקעים עד גלילה. מזיזים פיקסל וחוזרים, והסרגל חוזר למקום ===== */
document.addEventListener('focusout',function(e){ var t=e.target; if(!t||!t.matches||!t.matches('input,textarea,select')) return; setTimeout(function(){ var y=window.scrollY; window.scrollTo(window.scrollX,y+1); window.scrollTo(window.scrollX,y); var n=document.querySelector('nav.tabs'); if(n){ n.style.transform='translateZ(0)'; requestAnimationFrame(function(){ n.style.transform=''; }); } },60); },true);
if(window.visualViewport) window.visualViewport.addEventListener('resize',function(){ if(window.visualViewport.height>=window.innerHeight-1){ var n=document.querySelector('nav.tabs'); if(n){ n.style.bottom='1px'; requestAnimationFrame(function(){ n.style.bottom=''; }); } } });

/* ===== כרטיס צעדים בלי כפילות (30.10.26): המספר הגדול והסרגל למעלה נשארים; מהכרטיס הישן נשארת רק שורת 7 הימים ===== */
(function(){ var st=document.createElement('style'); st.textContent='#sgoal>.row,#sgoal>.tbar{display:none}#sgoal{padding-top:4px}'; document.head.appendChild(st); })();
function sgDedupe(){ var t=document.querySelector('#sgoal>.tnote'); if(t) t.hidden=/^עוד [\d,]+ צעדים להיום\.?$/.test(t.textContent.trim()); }
var _renderSg=render; render=function(){ _renderSg.apply(this,arguments); try{ sgDedupe(); }catch(e){} };

/* ===== מילה טובה על כל רישום (30.10.26): ארוחה חלבונית מקבלת "יופי של ארוחה חלבונית"; לרז מילה טובה על כל רישום, לשאר מדי פעם ===== */
var PRAISE_FEM={'רז':1}, _praiseLast='';
function praisePick(a){ var c=a.filter(function(x){ return x!==_praiseLast; }); _praiseLast=c[Math.floor(Math.random()*c.length)]; return _praiseLast; }
function praiseFor(p){ var k=+p.k||0, pr=+p.p||0, first=(D&&D.first)||'', fem=!!PRAISE_FEM[first], heavy=fem; if(k<=0) return '';
  var prot=pr>=20||(k>0&&pr*4/k>=0.3), light=k<=350&&!prot;
  var P1=['יופי של ארוחה חלבונית','ארוחה חלבונית מעולה, ככה בונים שריר','איזה חלבון, בדיוק מה שהגוף צריך','ארוחה חלבונית, אין עליה'];
  var G=fem?['את מדהימה, ככה ממשיכים','את מצוינת, רישום מדויק','את מעולה, רואים שאת על זה','כל הכבוד לך, ככה מגיעים לתוצאה','את פשוט אלופה, עוד ארוחה ביומן','גאה בך, ממשיכה ככה']
           :['כל הכבוד, ככה מגיעים לתוצאה','רישום מדויק, מעולה','עוד ארוחה ביומן, ככה ממשיכים','יופי, רואים שאתם על זה'];
  var L=fem?['ארוחה קלילה ומדויקת, את מעולה']:['ארוחה קלילה ומדויקת, יופי'];
  var t=prot?praisePick(P1)+(fem?(Math.random()<.5?', את מדהימה':''):''):light?praisePick(L.concat(G)):praisePick(G);
  /* 30.10.26 אביאל: לא כל הזמן — מדי פעם, לרז יותר. ולא יותר מהודעה אחת ב-45 דק׳ */
  var last=+ls('aviel_praise_t',0)||0; if(Date.now()-last<45*60*1000) return '';
  var chance=fem?(prot?.6:.35):(prot?.3:.12); if(Math.random()>chance) return ''; lsSet('aviel_praise_t',Date.now()); return (first&&Math.random()<.35?first+', ':'')+t; }
var _apiPraise=api; api=function(a,p){ var r=_apiPraise.apply(this,arguments); if(a==='food'&&p&&!p.fav&&r&&r.then){ var msg=''; try{ msg=praiseFor(p); }catch(e){}
  if(msg) r.then(function(){ setTimeout(function(){ try{ toast(msg); }catch(e){} },1400); }).catch(function(){}); } return r; };

/* ===== מיקרופון פעם אחת לכל פתיחה (30.10.26): אייפון שואל שוב אחרי שהמיקרופון נעצר — הזרם נשמר מושהה 3 דק׳ וחוזר בלי שאלה ===== */
(function(){ var md=navigator.mediaDevices; if(!md||!md.getUserMedia||!window.MediaStreamTrack) return;
  var MIC={st:null,off:null}, realStop=MediaStreamTrack.prototype.stop, gum=md.getUserMedia.bind(md);
  function kill(){ clearTimeout(MIC.off); var s=MIC.st; MIC.st=null; if(s) s.getTracks().forEach(function(t){ realStop.call(t); }); }
  MediaStreamTrack.prototype.stop=function(){ if(MIC.st&&MIC.st.getTracks().indexOf(this)>=0){ setTimeout(function(){ try{ if(navigator.audioSession&&!(VREC&&VREC.rec&&VREC.rec.state==='recording')) navigator.audioSession.type='ambient'; }catch(e){} },400); this.enabled=false; clearTimeout(MIC.off); MIC.off=setTimeout(kill,180000); return; } return realStop.call(this); };
  md.getUserMedia=function(c){ var audioOnly=c&&c.audio&&!c.video; if(!audioOnly) return gum(c); try{ if(navigator.audioSession) navigator.audioSession.type='play-and-record'; }catch(e){} /* 31.10.26: במצב ambient (בשביל הטיימר) האייפון חוסם את המיקרופון — לפני הקלטה עוברים למצב הקלטה */
    clearTimeout(MIC.off); var s=MIC.st; if(s&&s.getTracks().some(function(t){ return t.readyState==='live'; })){ s.getTracks().forEach(function(t){ t.enabled=true; }); return Promise.resolve(s); }
    return gum(c).then(function(s2){ MIC.st=s2; return s2; }); };
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden') kill(); });
})();

/* ===== סרוק עוד (30.10.26): אחרי שמוצר מסריקה נרשם ביומן — כפתור לסריקה הבאה, ארוחה שלמה ברצף ===== */
var SCANCHAIN=0;
if(typeof onCode==='function'){ var _onCodeChain=onCode; onCode=function(){ SCANCHAIN=Date.now(); return _onCodeChain.apply(this,arguments); }; }
(function(){ var st=document.createElement('style'); st.textContent='#scanMore{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;gap:8px;align-items:center;background:var(--panel2,#2c2c2e);border-radius:999px;padding:6px 6px 6px 14px;box-shadow:0 8px 24px rgba(0,0,0,.4)}#scanMore button{font:inherit;font-weight:700;border:0;border-radius:999px;padding:10px 18px;background:var(--gold,#d9b46e);color:var(--cta-t,#1a1408)}#scanMore .x{background:transparent;color:var(--mute,#aaa);padding:10px}#scanMore button:focus-visible{outline:2px solid var(--text,#fff);outline-offset:2px}'; document.head.appendChild(st); })();
function scanMoreShow(){ var el=document.getElementById('scanMore'); if(el) el.remove(); el=document.createElement('div'); el.id='scanMore';
  el.innerHTML='<button type="button" class="go">סרוק עוד מוצר</button><button type="button" class="x" aria-label="סגירה">סיימתי</button>'; document.body.appendChild(el);
  var t=setTimeout(function(){ el.remove(); },12000); el.querySelector('.go').onclick=function(){ clearTimeout(t); el.remove(); try{ scanStart(); }catch(e){} }; el.querySelector('.x').onclick=function(){ clearTimeout(t); el.remove(); SCANCHAIN=0; }; }
var _apiChain=api; api=function(a,p){ var r=_apiChain.apply(this,arguments); if(a==='food'&&SCANCHAIN&&Date.now()-SCANCHAIN<10*60*1000&&r&&r.then){ SCANCHAIN=0; r.then(function(){ scanMoreShow(); }).catch(function(){}); } return r; };

/* ===== סיכום היום (30.10.26): מ-19:00, שורה אחת מתחת לכרטיס היום — מה נאכל מול היעד. אותו סיכום יוצא גם בהתראת הערב ===== */
function daySumLine(){ try{ var old=document.getElementById('daySum'); if(old) old.remove(); if(new Date().getHours()<19||typeof FDAY==='undefined'||!FDAY||FDAY.d!==TODAY) return;
  var it=(FDAY.items||[]).filter(function(x){ return !x._p; }); if(it.length<2) return; var T=targets(), tk=+T['קלוריות']||0, tp=+T['חלבון']||0; if(!tk) return;
  var k=Math.round(it.reduce(function(a,x){ return a+(+x.k||0); },0)), p=Math.round(it.reduce(function(a,x){ return a+(+x.p||0); },0)), txt;
  if(k>tk*1.1) txt='יצא קצת מעל היעד, לא נורא. מחר חוזרים למסלול.'; else if(tp&&p<tp-15) { var gp=tp-p; /* 5.11.26 (אביאל: "העצה לא נכונה"): העצה לפי גודל הפער — גביע קוטג׳ סוגר ~25 גרם, לא 117 */ txt='חסרים '+gp+' גרם חלבון. '+(gp<=30?'גביע קוטג׳ או יוגורט חלבון יסגרו את זה.':gp<=60?'מנת חזה עוף או קופסת טונה עם גביע קוטג׳ יסגרו את זה.':'200 עד 300 גרם חזה עוף יסגרו את רוב הפער. מחר עדיף לא לשמור את כל החלבון לסוף היום: מנת חלבון בכל ארוחה.'); } else if(k<tk*0.7) txt='עוד חסר אוכל להיום, חשוב לאכול מספיק.'; else txt='יום מדויק, כל הכבוד.';
  var tc=document.getElementById('todayCard'); if(!tc) return; var el=document.createElement('div'); el.id='daySum'; el.className='daysum';
  el.innerHTML='<b>סיכום היום</b><span><span class="num">'+k.toLocaleString('en')+'</span> מתוך <span class="num">'+tk.toLocaleString('en')+'</span> קק״ל'+(tp?', חלבון <span class="num">'+p+'</span> מתוך <span class="num">'+tp+'</span>':'')+'. '+txt+'</span>'; tc.parentNode.insertBefore(el,tc.nextSibling); }catch(e){} }
(function(){ var st=document.createElement('style'); st.textContent='.daysum{display:flex;flex-direction:column;gap:2px;padding:12px 16px;margin:0 0 12px;border-radius:16px;background:var(--panel,#1c1c1e);font-size:14px;line-height:1.45}.daysum b{font-size:13px;color:var(--gold,#d9b46e)}.daysum span{color:var(--text,#fff)}'; document.head.appendChild(st); })();
var _rtcSum=renderTodayCard; renderTodayCard=function(){ _rtcSum.apply(this,arguments); daySumLine(); };
var _rfSum=renderFood; renderFood=function(){ _rfSum.apply(this,arguments); daySumLine(); };

/* ===== אימון בפוקוס (30.10.26, השראה מאפליקציה שאביאל אהב): תרגיל אחד במסך — "תרגיל 3 מתוך 6", התרגיל הבא בתחתית,
   כפתור גדול "סיים סט", ומתחת לכל סט מה עשית בפעם הקודמת. "כל התרגילים" מחזיר לרשימה ===== */
var FX={day:-1,i:-1}, FXOFF=!!ls('aviel_fx_off',0);
function fxDays(){ var p=P&&P.program; return p?(p.blocks||[]).filter(function(b){ return b.ex&&b.ex.length; }):[]; }
function fxCards(){ var box=document.getElementById('progBox'); return box?Array.prototype.slice.call(box.querySelectorAll(':scope > .card.ex')):[]; }
function fxOpen(c){ return !!(c&&c.querySelector('form.setrow:not(.ok)')); }
function fxPrev(){ try{ var days=fxDays(), d=days[DAY]?applySwaps(days[DAY]):null; if(!d) return; var cards=fxCards();
  cards.forEach(function(c){ var f0=c.querySelector('form.setrow'); if(!f0) return; var e=d.ex[+f0.dataset.i]; if(!e) return; var L=P.lifts&&P.lifts[e.ex], hist=L&&L.hist||[], prev=hist.filter(function(x){ return x.d&&x.d<TODAY; }); if(!prev.length) return;
    var lastD=prev[prev.length-1].d, ps=prev.filter(function(x){ return x.d===lastD; });
    c.querySelectorAll('form.setrow').forEach(function(f,k){ if(f.querySelector('.pvv')) return; var pv=ps[k]; if(!pv) return; var el=document.createElement('div'); el.className='pvv';
      el.innerHTML='<span>קודם</span><span dir="ltr">'+pv.kg+'</span><span>'+pv.reps+'</span><span>'+(pv.rir!=null&&pv.rir!==''?'עוד '+pv.rir:'')+'</span><span></span>'; f.appendChild(el); }); }); }catch(e){} }
function fxApply(){ var box=document.getElementById('progBox'); if(!box) return; ['fxHead','fxNext','fxSet'].forEach(function(id){ var o=document.getElementById(id); if(o) o.remove(); });
  var cards=fxCards(); box.classList.remove('fx-on'); cards.forEach(function(c){ c.classList.remove('fxhide'); });
  var fin=document.getElementById('finish'); if(fin) fin.classList.remove('fxhide'); /* 1.11.26: בתצוגת כל התרגילים הכפתור נשאר מוסתר אחרי מצב תרגיל-תרגיל */
  if(cards.length<2){ return; }
  if(FXOFF){ var lk=document.createElement('button'); lk.type='button'; lk.id='fxHead'; lk.className='linkbtn fxmode'; lk.textContent='תרגיל אחד בכל מסך'; lk.onclick=function(){ FXOFF=false; lsSet('aviel_fx_off',0); fxApply(); window.scrollTo(0,0); }; cards[0].parentNode.insertBefore(lk,cards[0]); if(fin&&box.querySelector('form.setrow.ok')){ var fe2=document.createElement('button'); fe2.type='button'; fe2.id='fxNext'; fe2.className='linkbtn fxend'; fe2.textContent='סיום האימון'; fe2.style.display='block'; fe2.style.margin='0 auto 8px'; fe2.onclick=function(){ fin.click(); }; lk.after(fe2); } return; } /* 1.11.26: סיום האימון גם בראש תצוגת כל התרגילים */
  if(FX.day!==DAY||FX.i<0||FX.i>=cards.length){ FX.day=DAY; FX.i=0; for(var q=0;q<cards.length;q++){ if(fxOpen(cards[q])){ FX.i=q; break; } if(q===cards.length-1) FX.i=q; } }
  var i=FX.i, cur=cards[i], nx=cards[i+1]; box.classList.add('fx-on'); cards.forEach(function(c,j){ if(j!==i) c.classList.add('fxhide'); });
  var hd=document.createElement('div'); hd.id='fxHead'; hd.className='fxhead';
  hd.innerHTML='<button type="button" class="fxarr" data-fx="-1" aria-label="לתרגיל הקודם"'+(i?'':' disabled')+'>'+IC_GO+'</button><b>תרגיל <span class="num">'+(i+1)+'</span> מתוך <span class="num">'+cards.length+'</span></b><button type="button" class="fxarr prev" data-fx="1" aria-label="לתרגיל הבא"'+(nx?'':' disabled')+'>'+IC_GO+'</button>'+
    '<div class="fxdots">'+cards.map(function(c,j){ return '<i class="'+(j===i?'on':(fxOpen(c)||!c.querySelector('form.setrow')?'':'ok'))+'"></i>'; }).join('')+'</div><div class="fxlinks"><button type="button" class="linkbtn fxall">כל התרגילים</button>'+(fin&&nx&&box.querySelector('form.setrow.ok')?'<button type="button" class="linkbtn fxend">סיום האימון</button>':'')+'</div>';
  cur.parentNode.insertBefore(hd,cur);
  /* 1.11.26 (אביאל: "סיימתי את האימון וזה עדיין מופיע"): אפשר לסיים מכל תרגיל, לא רק מהאחרון. לחיצה שנייה מאשרת */
  var fe=hd.querySelector('.fxend'); if(fe) fe.onclick=function(){ fin.click(); }; /* הסטים הפתוחים נשאלים בחלון (openSets) */
  hd.querySelectorAll('[data-fx]').forEach(function(b){ b.onclick=function(){ fxGo(FX.i+(+b.dataset.fx)); }; });
  hd.querySelector('.fxall').onclick=function(){ FXOFF=true; lsSet('aviel_fx_off',1); fxApply(); };
  if(nx){ var nm=(nx.querySelector('.nm')||{}).textContent||'', mu=(nx.querySelector('.mu')||{}).textContent||'', sp=nx.querySelector('.spec span'), sets=sp?sp.textContent.replace(/^סטים/,'').trim():'', im=nx.querySelector('.exthumb img');
    var nb=document.createElement('button'); nb.type='button'; nb.id='fxNext'; nb.className='card fxnext';
    nb.innerHTML=(im?'<img alt="" src="'+im.getAttribute('src')+'">':'')+'<span><small>התרגיל הבא</small><b>'+esc(nm)+'</b><small>'+(sets?esc(sets)+' סטים':'')+(mu?(sets?', ':'')+esc(mu):'')+'</small></span>'+IC_GO;
    nb.onclick=function(){ fxGo(FX.i+1); }; cur.parentNode.insertBefore(nb,cur.nextSibling); }
  if(fin) fin.classList.add('fxhide'); /* בפוקוס יש כפתור אחד בלבד: "סיים סט", ובסוף "סיום האימון" (לוחץ על הכפתור המקורי) */
  var open=cur.querySelector('form.setrow:not(.ok)'), sb=document.createElement('button'); sb.type='button'; sb.id='fxSet'; sb.className='installbtn fxset';
  sb.textContent=open?'סיים סט':(nx?'לתרגיל הבא':'סיום האימון'); if(!open&&!nx&&!fin) sb.hidden=true;
  sb.onclick=function(){ var f=cur.querySelector('form.setrow:not(.ok)'); if(f){ if(f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})); return; } if(nx) fxGo(FX.i+1); else if(fin) fin.click(); };
  box.appendChild(sb); }
function fxGo(j){ var cards=fxCards(); if(j<0||j>=cards.length) return; FX.day=DAY; FX.i=j; fxApply(); var h=document.getElementById('fxHead'); if(h) h.scrollIntoView({block:'start',behavior:'smooth'}); }
function fxAfterSet(){ var cards=fxCards(), cur=cards[FX.i]; if(!cur) return; if(fxOpen(cur)){ fxApply(); return; } fxApply(); /* התרגיל נגמר: עוברים לבא אחרי רגע (גם אם המסך התרענן בינתיים) */
  if(cards[FX.i+1]&&!FX.adv){ var at=FX.i, dy=DAY; FX.adv=1; setTimeout(function(){ FX.adv=0; if(FX.i===at&&DAY===dy&&!FXOFF&&!fxOpen(fxCards()[at])) fxGo(at+1); },1600); } }
document.addEventListener('submit',function(ev){ var f=ev.target; if(f&&f.classList&&f.classList.contains('setrow')&&document.getElementById('fxSet')) setTimeout(fxAfterSet,350); },true);

/* ===== כרטיסי אימון (30.10.26): במקום "אימון 1" — כמה תרגילים, סטים ודקות, ו"הושלם" / "בתהליך" ===== */
function wkCards(){ var days=fxDays(); if(!days.length) return; var dm=doneMap(), w=woGet();
  document.querySelectorAll('#progBox .chips[role="group"] .chip[data-day]').forEach(function(c){ var i=+c.dataset.day, d=days[i]?applySwaps(days[i]):null; if(!d) return;
    var exs=d.ex.filter(function(e){ return !/חימום/.test(e.mu||''); }), sets=exs.reduce(function(a,e){ return a+(parseInt(e.s,10)||0); },0), st=dm[i]?'הושלם':(w&&w.day===i?'בתהליך':'');
    c.classList.add('wkc'); c.innerHTML='<span class="wkt"><b>אימון '+(i+1)+'</b>'+(st?'<em class="'+(dm[i]?'ok':'go')+'">'+st+'</em>':'')+'</span><small>'+exs.length+' תרגילים, '+sets+' סטים</small><small>כ-'+woMinutes(d)+' דק׳</small>'; });
  var g=document.querySelector('#progBox .chips[role="group"]'); if(g) g.classList.add('wkcs'); }

var _renderTrainFx=renderTrain; renderTrain=function(){ var r=_renderTrainFx.apply(this,arguments); try{ fxPrev(); }catch(e){} try{ wkCards(); }catch(e){} try{ fxApply(); }catch(e){} return r; };

/* ===== פס השבוע בבית (30.10.26): עיגול לכל אימון — וי על מה שהושלם, טבעת על הבא או מה שבתהליך. לחיצה פותחת ===== */
function wkStrip(){ var old=document.getElementById('wkStrip'), anchor=document.getElementById('hWo')||document.getElementById('todayCard'); try{
  var days=fxDays(); if(!anchor||!days.length||(P.program&&P.program.file)){ if(old) old.remove(); return; }
  var dm=doneMap(), w=woGet(), nxt=w?w.day:-1; if(nxt<0) for(var q=0;q<days.length;q++){ if(!dm[q]){ nxt=q; break; } }
  var h='<div class="row"><b>האימונים של השבוע</b><span class="sub"><span class="num">'+Object.keys(dm).length+'</span> מתוך <span class="num">'+days.length+'</span></span></div><div class="wks">'+days.map(function(d,i){ var cls=dm[i]?'ok':(i===nxt?'go':'');
    return '<button type="button" class="wkb '+cls+'" data-wk="'+i+'" aria-label="אימון '+(i+1)+(dm[i]?', הושלם':(i===nxt?(w?', בתהליך':', הבא'):''))+'"><span class="wki">'+(dm[i]?'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':'')+'</span><small>אימון</small><b class="num">'+(i+1)+'</b></button>'; }).join('')+'</div>';
  var hw=document.getElementById('hWo'), go=document.getElementById('hWoGo'); /* 30.10.26: בתוך כרטיס "האימון הבא", מעל הכפתור — כרטיס אחד במקום שניים */
  if(old&&old.parentNode!==hw){ old.remove(); old=null; } if(!old){ old=document.createElement('div'); old.id='wkStrip'; old.className='wkstrip'+(hw?' wkin':' card'); }
  if(hw&&go){ if(old.nextElementSibling!==go) hw.insertBefore(old,go); } else if(old.previousElementSibling!==anchor) anchor.parentNode.insertBefore(old,anchor.nextSibling); old.innerHTML=h;
  old.querySelectorAll('[data-wk]').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.wk; DAY=i; ONEDAY=i; SHOWALL=!!dm[i]; FX.day=-1; show('train'); renderTrain(); window.scrollTo(0,0); }; }); }catch(e){} }
var _homeWoStrip=homeWorkout; homeWorkout=function(){ var r=_homeWoStrip.apply(this,arguments); wkStrip(); return r; };

(function(){ var st=document.createElement('style'); st.textContent=
 '#progBox .fxhide{display:none!important}'+
 '.fxhead{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:6px;margin:10px 0 8px;text-align:center}.fxhead>b{font-size:17px}.fxarr{width:44px;height:44px;border-radius:50%;border:0;background:var(--panel,#1c1c1e);color:var(--text,#fff);display:flex;align-items:center;justify-content:center}.fxarr svg{width:20px;height:20px;transform:scaleX(-1)}.fxarr.prev svg{transform:none}.fxarr:disabled{opacity:.3}'+
 '.fxdots{grid-column:1/-1;display:flex;gap:5px;justify-content:center;margin-top:2px}.fxdots i{width:7px;height:7px;border-radius:50%;background:var(--panel2,#2c2c2e)}.fxdots i.ok{background:var(--gold-d,#8a7043)}.fxdots i.on{background:var(--gold,#d9b46e);width:20px;border-radius:4px}'+
 '.fxall{grid-column:1/-1;justify-self:center;font-size:13px}.fxmode{display:block;margin:8px auto}'+
 '.fxnext{display:flex;align-items:center;gap:12px;width:100%;text-align:start;font:inherit;color:inherit;border:0;margin-top:10px;padding:10px 14px}.fxnext img{width:64px;height:64px;object-fit:cover;border-radius:12px;background:#fff;flex:none}.fxnext>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.fxnext small{color:var(--mute,#aaa);font-size:12.5px}.fxnext b{font-size:16px}.fxnext>svg{width:18px;height:18px;flex:none;transform:scaleX(-1);opacity:.6}'+
 '.fxset{position:sticky;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:7;margin-top:14px;min-height:54px;font-size:17px}body:has(#rest:not([hidden])) .fxset{bottom:calc(150px + env(safe-area-inset-bottom,0px))}'+
 '.pvv{grid-column:1/-1;display:grid;grid-template-columns:24px 1fr 1fr 86px 44px;gap:6px;margin-top:-2px;font-size:11.5px;color:var(--mute,#9d9aa6);text-align:center}'+
 '.chips.wkcs{gap:8px;padding-bottom:6px}.chip.wkc{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:132px;padding:10px 12px;border-radius:16px;text-align:start;white-space:nowrap}.chip.wkc .wkt{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%}.chip.wkc b{font-size:15px;color:var(--text,#fff)}.chip.wkc small{font-size:12px;color:var(--mute,#aaa)}.chip.wkc em{font-style:normal;font-size:11.5px;font-weight:700}.chip.wkc em.ok{color:var(--good,#30d158)}.chip.wkc em.go{color:var(--gold,#d9b46e)}.chip.wkc[aria-pressed="true"] b,.chip.wkc[aria-pressed="true"] em{color:inherit}.chip.wkc[aria-pressed="true"] small{color:inherit;opacity:.68}'+
 '.wkstrip .row{display:flex;justify-content:space-between;align-items:baseline}.wks{display:flex;gap:8px;margin-top:10px}.wkb{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 2px;border-radius:16px;border:1.5px solid var(--panel2,#2c2c2e);background:transparent;color:var(--text,#fff);font:inherit}.wkb small{font-size:11px;color:var(--mute,#aaa)}.wkb b{font-size:20px;line-height:1}.wki{height:18px;display:flex;align-items:center}.wki svg{width:16px;height:16px;color:var(--gold,#d9b46e)}.wkb.ok{border-color:var(--gold-d,#8a7043)}.wkb.go{border-color:var(--gold,#d9b46e)}.wkb.go .wki::before{content:"";width:12px;height:12px;border-radius:50%;border:2px solid var(--gold,#d9b46e)}'+
 '.fxarr:focus-visible,.fxnext:focus-visible,.wkb:focus-visible,.chip.wkc:focus-visible{outline:2px solid var(--gold,#d9b46e);outline-offset:2px}';
 document.head.appendChild(st); })();

/* ===== סיכום אימון מול הפעם הקודמת (30.10.26): כמה יותר הרמת באותם תרגילים, ואילו שיאים נשברו ===== */
function finCompare(){ var days=fxDays(), d=days[DAY]?applySwaps(days[DAY]):null; if(!d) return null; var now=0, before=0, prs=[];
  d.ex.forEach(function(e){ var L=P.lifts&&P.lifts[e.ex], h=L&&L.hist||[], td=h.filter(function(x){ return x.d===TODAY; }); if(!td.length) return;
    var prev=h.filter(function(x){ return x.d&&x.d<TODAY; }), lastD=prev.length?prev[prev.length-1].d:'', ps=prev.filter(function(x){ return x.d===lastD; });
    var pb=prev.reduce(function(a,x){ return Math.max(a,+x.kg||0); },0), tt=Math.max.apply(null,td.map(function(x){ return +x.kg||0; })); if(pb&&tt>pb) prs.push(e.ex+' '+tt+' ק״ג');
    if(ps.length){ td.forEach(function(x){ now+=x.kg*x.reps; }); ps.forEach(function(x){ before+=x.kg*x.reps; }); } });
  return { pct: before>0?Math.round((now-before)/before*100):null, prs: prs }; }
var _showFinishCmp=showFinish; showFinish=function(){ var c=null; try{ c=finCompare(); }catch(e){} var r=_showFinishCmp.apply(this,arguments);
  try{ var fin=document.querySelector('.sheet .fin'); if(c&&fin){ var el=document.createElement('div'); el.className='fcmp'; var h='';
      if(c.pct!=null) h+='<b class="'+(c.pct>=0?'up':'dn')+'">'+(c.pct>0?'הרמת <span class="num">'+c.pct+'%</span> יותר מהפעם הקודמת':c.pct===0?'אותו נפח כמו בפעם הקודמת':'<span class="num">'+Math.abs(c.pct)+'%</span> פחות מהפעם הקודמת, קורה. בפעם הבאה משלימים')+'</b>';
      if(c.prs.length) h+='<span>שיאים: '+c.prs.slice(0,3).map(esc).join(', ')+'</span>';
      if(h){ el.innerHTML=h; var st=fin.querySelector('.fstats'); fin.insertBefore(el,st||null); } } }catch(e){} return r; };
(function(){ var st=document.createElement('style'); st.textContent='.fcmp{display:flex;flex-direction:column;gap:4px;align-items:center;text-align:center;margin:6px 0 10px}.fcmp b{font-size:16px}.fcmp b.up{color:var(--gold,#d9b46e)}.fcmp b.dn{color:var(--mute,#aaa)}.fcmp span{font-size:13.5px;color:var(--mute,#aaa)}'; document.head.appendChild(st); })();

/* ===== מה לאכול עם מה שנשאר (30.10.26 אביאל: "רק אם ביקש הצעה"): כפתור קטן ביומן, ההצעות מופיעות רק בלחיצה ===== */
function eatHelpDraw(){ var tot=document.getElementById('fTot'); if(!tot||FVIEW) return; var old=document.getElementById('eatHelp'); if(old) old.remove();
  var T=targets(), tk=+T['קלוריות']||0, tp=+T['חלבון']||0; if(!tk) return; var it=(FDAY&&FDAY.items||[]), k=it.reduce(function(a,x){ return a+(+x.k||0); },0), p=it.reduce(function(a,x){ return a+(+x.p||0); },0), lk=Math.round(tk-k), lp=Math.round(tp-p); if(lk<80) return;
  var w=document.createElement('div'); w.id='eatHelp'; w.className='eathelp'; w.innerHTML='<button type="button" class="linkbtn">מה לאכול עם מה שנשאר?</button>'; tot.appendChild(w);
  w.querySelector('button').onclick=function(){ var pool=FOODS.map(function(f){ var g=+f[5]||100; return {name:f[0],p:f[2],c:f[3],fat:f[4],g:g,k:(4*f[2]+4*f[3]+9*f[4])*g/100,pp:f[2]*g/100}; })
      .concat((typeof EXTRA!=='undefined'?EXTRA:[]).filter(function(f){ return +f.k100>0; }).map(function(f){ var g=+f.g||100; return {name:f.name+(f.brand?' '+f.brand:''),p:+f.p||0,c:+f.c||0,fat:+f.fat||0,g:g,k:f.k100*g/100,pp:(+f.p||0)*g/100,ex:f}; }))
      .filter(function(x){ return x.k>=60&&x.k<=lk+30; }), needP=tp&&lp>=15;
    pool.sort(needP?function(a,b){ return (b.pp/b.k)-(a.pp/a.k); }:function(a,b){ var t=Math.min(lk,350); return Math.abs(a.k-t)-Math.abs(b.k-t); });
    var seen={}, top=pool.filter(function(x){ var key=x.name.split(' ')[0]; if(seen[key]) return false; seen[key]=1; return true; }).slice(0,3);
    if(!top.length){ w.innerHTML='<div class="sub">לא מצאתי משהו שמתאים בדיוק. מחפשים למעלה לפי שם.</div>'; return; }
    w.innerHTML='<div class="sub">נשארו <span class="num">'+lk+'</span> קק״ל'+(tp?' ו-<span class="num">'+Math.max(0,lp)+'</span> גרם חלבון':'')+'. מה שסוגר את זה:</div>'+top.map(function(x,i){ return '<button type="button" class="ehrow" data-eh="'+i+'"><span><b>'+esc(x.name)+'</b><small><span class="num">'+x.g+'</span> ג׳, <span class="num">'+Math.round(x.k)+'</span> קק״ל, <span class="num">'+Math.round(x.pp)+'</span> ג׳ חלבון</small></span><em>הוספה</em></button>'; }).join('');
    w.querySelectorAll('[data-eh]').forEach(function(b){ b.onclick=function(){ var x=top[+b.dataset.eh]; if(x.ex) pickExtra(x.ex); else pick({name:x.name,p:x.p,c:x.c,fat:x.fat,units:[['יחידה / מנה',x.g]],g:x.g}); var a=document.getElementById('fAdd'); if(a) a.scrollIntoView({block:'center',behavior:'smooth'}); }; }); }; }
var _rfEat=renderFood; renderFood=function(){ _rfEat.apply(this,arguments); try{ eatHelpDraw(); }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='.eathelp{display:flex;flex-direction:column;gap:6px;margin-top:10px}.eathelp>.linkbtn{align-self:center}.ehrow{display:flex;align-items:center;gap:10px;width:100%;text-align:start;font:inherit;color:inherit;background:var(--panel2,#2c2c2e);border:0;border-radius:14px;padding:10px 14px}.ehrow>span{flex:1;min-width:0;display:flex;flex-direction:column}.ehrow small{color:var(--mute,#aaa);font-size:12.5px}.ehrow em{font-style:normal;font-weight:700;color:var(--gold,#d9b46e);font-size:14px}.ehrow:focus-visible{outline:2px solid var(--gold,#d9b46e);outline-offset:2px}'; document.head.appendChild(st); })();

(function(){ var st=document.createElement('style'); st.textContent='#tRing{position:relative}#tRing .trin{position:absolute;inset-inline-start:0;top:50%;width:96px;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;line-height:1}#tRing .trin b{font-size:30px;font-weight:800;letter-spacing:-.03em}#tRing .trin small{font-size:12px;color:var(--mute);margin-top:2px}#tRing .trt span{font-size:15px}#tRing .trt .trdone{color:var(--gold)}body:has(#rest:not([hidden])) #woPill{bottom:auto!important}'; document.head.appendChild(st); })();

(function(){ var st=document.createElement('style'); st.textContent='.wkstrip.wkin{margin:14px 0 14px;padding-top:12px;border-top:1px solid var(--edge,rgba(255,255,255,.06))}.wkstrip.wkin .row b{font-size:14px;color:var(--mute)}.wkstrip.wkin .wks{margin-top:8px}.wkstrip.wkin .wkb{padding:8px 2px}.hb.on{border-color:var(--gold-d,#8a7043)!important;background:var(--soft,rgba(217,180,110,.12))!important}.hb.on .tdc{background:var(--gold,#d9b46e)!important;border-color:var(--gold,#d9b46e)!important;color:var(--cta-t,#1a1408)!important}'; document.head.appendChild(st); })();

(function(){ var st=document.createElement('style'); st.textContent='#progBox .setrow.ok input,#progBox .setrow.ok select{background:var(--soft,rgba(217,180,110,.12))!important;border-color:transparent!important;color:var(--gold,#d9b46e)!important}#progBox .setrow.ok button{background:var(--gold,#d9b46e)!important;color:var(--cta-t,#1a1408)!important;border-color:var(--gold,#d9b46e)!important}'; document.head.appendChild(st); })(); /* 30.10.26: סט שבוצע בזהב, כמו שאר הסימונים באפליקציה */

/* ===== כיוון משקל תוך כדי אימון (30.10.26 אביאל: "עשיתי 6 במקום 10-12 — שהסט הבא יהיה 15 ולא 20, עם הערה"):
   אחרי סט רחוק מהטווח — המשקל של הסטים הבאים מתעדכן לפי הערכת 1RM, ומתחת לטבלה הסבר קצר ===== */
function autoReg(f){ try{ if(!f||!f.classList.contains('ok')) return; var days=fxDays(), d=days[DAY]?applySwaps(days[DAY]):null, e=d&&d.ex[+f.dataset.i]; if(!e) return; var R=/כשל/.test(e.r||'')?null:rng(e.r); if(!R) return;
  var ins=f.querySelectorAll('input'), kg=parseFloat(String(ins[0].value).replace(',','.')), reps=parseInt(ins[1].value,10); if(!(kg>0)||!(reps>0)) return;
  var rs=f.querySelector('select[data-rk]'), rir=rs&&rs.value!==''?+rs.value:null; /* 9.11.26: הדירוג בעיגולים משפיע — נשארו 4+ חזרות בטווח = הסט קל מדי */
  var dir=reps<R[0]?-1:(reps>=R[1]+3?1:0), easy=!dir&&rir!=null&&rir>=4&&reps>=R[0];
  /* 9.11.26 (אביאל: "חובה"): כשל או 1 כבר בסט הראשון = המשקל כבד מדי. 0 → יורדים קפיצה, 1 → רק הערה */
  var c0=f.closest('.card.ex'), first=c0&&c0.querySelectorAll('form.setrow.ok').length===1, heavy=!dir&&first&&rir!=null&&rir<=1&&reps>=R[0];
  if(heavy&&rir===1){ var nt=c0.querySelector('.autoreg'); if(!nt){ nt=document.createElement('div'); nt.className='autoreg'; var s0=c0.querySelector('.sets'); s0.parentNode.insertBefore(nt,s0.nextSibling); } nt.innerHTML='נשארה לך רק חזרה <b class="num">1</b> כבר בסט הראשון. המשקל על הגבול: אם בסט הבא יוצא פחות מ-<b class="num">'+R[0]+'</b>, מורידים קצת.'; return; }
  if(!dir&&!easy&&!heavy) return;
  if(easy) dir=1;
  var one=kg*(1+reps/30), tgt=dir<0?Math.min(R[1],R[0]+2):R[1], inc=Math.max(incFor(e,kg)||2.5,kg>10?2.5:0), nk=Math.floor(one/(1+tgt/30)/inc)*inc; nk=Math.round(nk*100)/100;
  if(dir<0&&nk>=kg) nk=Math.max(0,Math.round((kg-inc)*100)/100); if(easy) nk=Math.round((kg+inc)*100)/100; if(heavy){ dir=-1; nk=Math.round((kg-inc)*100)/100; } if(dir>0&&nk<=kg) return; if(nk<=0) return;
  var card=f.closest('.card.ex'), rows=card?card.querySelectorAll('form.setrow:not(.ok)'):[]; if(!rows.length) return;
  var nr=(dir<0&&!heavy)?tgt:null; rows.forEach(function(r){ var i0=r.querySelectorAll('input'); if(i0[0]){ i0[0].value=nk; i0[0].classList.add('arg'); } if(nr&&i0[1]) i0[1].value=nr; }); LASTIN[e.ex]={kg:nk,reps:nr||R[0]};
  var note=card.querySelector('.autoreg'); if(!note){ note=document.createElement('div'); note.className='autoreg'; var s=card.querySelector('.sets'); s.parentNode.insertBefore(note,s.nextSibling); }
  note.innerHTML=heavy?'הגעת לכשל כבר בסט הראשון, אז הורדנו ל-<b class="num">'+nk+'</b> ק״ג לסטים הבאים. ככה כל הסטים נשארים בטווח של '+R[0]+'–'+R[1]+'.':dir<0?'עשית <b class="num">'+reps+'</b> חזרות במקום '+R[0]+'–'+R[1]+', אז הורדנו ל-<b class="num">'+nk+'</b> ק״ג לסטים הבאים. ככה נכנסים לטווח ומקבלים את העבודה הנכונה.':(easy?'סימנת שנשארו לך עוד <b class="num">'+(rir>=5?'5 ומעלה':rir)+'</b> חזרות, אז העלינו ל-<b class="num">'+nk+'</b> ק״ג לסטים הבאים. אם זה כבד מדי, משנים את המשקל בשורה.':'<b class="num">'+reps+'</b> חזרות, הרבה מעל הטווח. העלינו ל-<b class="num">'+nk+'</b> ק״ג לסטים הבאים.');
  AREG[e.ex]={d:TODAY,kg:nk,reps:nr,note:note.innerHTML}; var tb0=card.querySelector('.tgt b'); if(tb0) tb0.textContent=nk+'×'+(nr||(tb0.textContent.split('×')[1]||''));
  var rn=document.getElementById('restN'); if(rn&&/עוד סט/.test(rn.textContent)) rn.textContent='הבא: עוד סט, '+nk+' ק״ג'; }catch(er){} }
/* 10.11.26 (אביאל: "6 עם כשל וזה לא מסנכרן את הסט הבא"): אחרי שהשרת מאשר את הסט המסך נבנה מחדש ודרס את ההורדה. שומרים אותה ומחילים שוב אחרי כל בנייה */
var AREG={};
(function(){ var _rt=renderTrain; renderTrain=function(){ var o=_rt.apply(this,arguments); try{ var days=fxDays(), d=days[DAY]?applySwaps(days[DAY]):null; if(!d) return o;
  document.querySelectorAll('#progBox .card.ex').forEach(function(card){ var f0=card.querySelector('form.setrow'); if(!f0) return; var e=d.ex[+f0.dataset.i], a=e&&AREG[e.ex]; if(!a||a.d!==TODAY) return;
    card.querySelectorAll('form.setrow:not(.ok)').forEach(function(r){ var i0=r.querySelectorAll('input'); if(i0[0]){ i0[0].value=a.kg; i0[0].classList.add('arg'); } if(a.reps&&i0[1]) i0[1].value=a.reps; });
    var tb=card.querySelector('.tgt b'); if(tb) tb.textContent=a.kg+'×'+(a.reps||(tb.textContent.split('×')[1]||''));
    if(!card.querySelector('.autoreg')){ var n=document.createElement('div'); n.className='autoreg'; n.innerHTML=a.note; var s=card.querySelector('.sets'); if(s) s.parentNode.insertBefore(n,s.nextSibling); } }); }catch(er){} return o; }; })();
document.addEventListener('submit',function(ev){ var f=ev.target; if(f&&f.classList&&f.classList.contains('setrow')) setTimeout(function(){ autoReg(f); },60); },true);
(function(){ var st=document.createElement('style'); st.textContent='.autoreg{margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--soft,rgba(217,180,110,.12));color:var(--text,#fff);font-size:13.5px;line-height:1.45}.autoreg b{color:var(--gold,#d9b46e)}#progBox .setrow input.arg{color:var(--gold,#d9b46e)}'; document.head.appendChild(st); })();

/* ===== הודעת מים מסונכרנת (30.10.26 אביאל: "זה לא מסונכרן"): הכותרת "מים · 0.5 מתוך 3.5" נכתבה בשעת השליחה.
   מציגים את הכמות של עכשיו, ואם כבר שתו חצי מהיעד — ההודעה יורדת ===== */
var _inboxHtmlW=inboxHtml; inboxHtml=function(){ try{ if(INBOX&&/^מים\s*·/.test(INBOX.title||'')&&INBOX.at){ var w=waterNow(), dd=new Date(Date.parse(INBOX.at)), dk=dd.getFullYear()+'-'+('0'+(dd.getMonth()+1)).slice(-2)+'-'+('0'+dd.getDate()).slice(-2);
    if(dk!==TODAY||w.ml>=w.goal/2) return ''; var keep=INBOX.title; INBOX.title='מים · '+(Math.round(w.ml/100)/10)+' מתוך '+(w.goal/1000)+' ליטר'; var h=_inboxHtmlW.apply(this,arguments); INBOX.title=keep; return h; } }catch(e){} return _inboxHtmlW.apply(this,arguments); };

(function(){ var st=document.createElement('style'); st.textContent='#hgoal.hgnone{pointer-events:none}'; document.head.appendChild(st); })();
(function(){ var st=document.createElement('style'); st.textContent='#hgoal .tbar{display:flex;direction:rtl}#hgoal .tbar i{display:block}'; document.head.appendChild(st); })();

(function(){ var st=document.createElement('style'); st.textContent='#fBtn{background:#0a84ff!important;color:#fff!important;border-color:#0a84ff!important}#fBtn:disabled{background:#0a84ff!important;opacity:.45}#fBtn:focus-visible{outline:2px solid #fff;outline-offset:2px}'; document.head.appendChild(st); })(); /* 30.10.26 אביאל: כפתור ההוספה ביומן כחול — צבע שרוצים ללחוץ עליו, לא אפור */

/* ===== פעילות נוספת (30.10.26 אביאל: "שיחק פאדל — נשווה לכמות צעדים"): דקות → צעדים, נכנס לצעדים של היום ===== */
var ACTS=[['פאדל',120],['טניס',130],['כדורגל',140],['כדורסל',140],['ריצה',160],['אופניים',110],['ספינינג',140],['שחייה',130],['פילאטיס',70],['יוגה',50],['אימון פונקציונלי',130],['ריקוד / זומבה',120],['מדרגות',150],['אגרוף',140],['טיול רגלי',110]], ACT_SEL=null, ACT_MIN=60;
function actDraw(){ var f=document.getElementById('sForm'); if(!f) return; var box=document.getElementById('actBox'); if(!box){ box=document.createElement('div'); box.id='actBox'; box.className='actbox'; f.parentNode.insertBefore(box,f.nextSibling); }
  var log=(ls('aviel_act',{})||{})[TODAY]||[];
  var h=(log.length?'<div class="actlog">'+log.map(function(x){ return '<span>'+esc(x.k)+' '+x.min+' דק׳ = <b class="num">'+Number(x.s).toLocaleString('en')+'</b> צעדים</span>'; }).join('')+'</div>':'')+'<button type="button" class="linkbtn" id="actOpen">+ פעילות נוספת (פאדל, ריצה, פילאטיס…)</button><div id="actPick" hidden></div>';
  box.innerHTML=h; document.getElementById('actOpen').onclick=function(){ var p=document.getElementById('actPick'); p.hidden=!p.hidden; if(!p.hidden) actPick(); }; }
function actPick(){ var p=document.getElementById('actPick'); if(!p) return; var sel=ACTS.filter(function(a){ return a[0]===ACT_SEL; })[0], est=sel?Math.round(ACT_MIN*sel[1]/100)*100:0;
  p.innerHTML='<div class="sub">איזו פעילות?</div><div class="actch">'+ACTS.map(function(a){ return '<button type="button" class="chip" data-act="'+esc(a[0])+'" aria-pressed="'+(a[0]===ACT_SEL)+'">'+esc(a[0])+'</button>'; }).join('')+'</div>'+
    '<div class="sub">כמה זמן?</div><div class="actch">'+[30,45,60,90,120].map(function(m){ return '<button type="button" class="chip" data-min="'+m+'" aria-pressed="'+(m===ACT_MIN)+'">'+m+' דק׳</button>'; }).join('')+'</div>'+
    '<button type="button" id="actGo"'+(sel?'':' disabled')+'>'+(sel?'הוספה: כ-'+est.toLocaleString('en')+' צעדים':'בוחרים פעילות')+'</button>';
  p.querySelectorAll('[data-act]').forEach(function(b){ b.onclick=function(){ ACT_SEL=b.dataset.act; actPick(); }; });
  p.querySelectorAll('[data-min]').forEach(function(b){ b.onclick=function(){ ACT_MIN=+b.dataset.min; actPick(); }; });
  var go=document.getElementById('actGo'); go.onclick=function(){ if(!sel) return; go.disabled=true; go.textContent='שומר…';
    api('activity',{k:sel[0],min:ACT_MIN}).then(function(r){ var add=(r&&r.actAdded)||est; var L=ls('aviel_act',{})||{}; Object.keys(L).forEach(function(d){ if(d!==TODAY) delete L[d]; }); (L[TODAY]=L[TODAY]||[]).push({k:sel[0],min:ACT_MIN,s:add}); lsSet('aviel_act',L);
      if(r&&r.week){ D=r; } toast(sel[0]+' '+ACT_MIN+' דק׳ = '+add.toLocaleString('en')+' צעדים נוספו'); ACT_SEL=null; try{ render(); }catch(e){} actDraw(); })
    .catch(function(e){ go.disabled=false; go.textContent='הוספה'; toast((e&&e.message)||'לא נשמר',1); }); }; }
var _renderAct=render; render=function(){ _renderAct.apply(this,arguments); try{ actDraw(); }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='.actbox{display:flex;flex-direction:column;gap:8px;margin-top:10px}.actbox>.linkbtn{align-self:flex-start}.actlog{display:flex;flex-direction:column;gap:4px;font-size:13.5px;color:var(--mute,#aaa)}.actlog b{color:var(--gold,#d9b46e)}#actPick{display:flex;flex-direction:column;gap:8px}#actPick .actch{display:flex;flex-wrap:wrap;gap:6px}#actPick .chip{width:auto;flex:none;margin:0;padding:8px 12px;font-size:13.5px}#actGo{background:#0a84ff;color:#fff;border:0;border-radius:999px;min-height:48px;font:inherit;font-weight:700}#actGo:disabled{opacity:.45}#actGo:focus-visible{outline:2px solid #fff;outline-offset:2px}'; document.head.appendChild(st); })();

/* ===== מותר לי? (30.10.26 אביאל: "מנגו פחמימה, 200 גרם — כמה פחמימות מהתפריט שלו זה מחליף באותו יום"). במקום כפתור המסעדה, וכולל אותו ===== */
function canEatOpen(){ vSheet('<h2>מותר לי?</h2><div class="sub">בא לך משהו שלא בתפריט? כותבים או מצלמים, ואני אומר כמה זה, ובמקום מה מהתפריט שלך זה נכנס באותו יום. עובד גם על תפריט של מסעדה.</div><div class="ceex">'+['מנגו','גלידה','פיצה','שווארמה','שוקולד'].map(function(x){ return '<button type="button" class="chip" data-cex="'+x+'">'+x+'</button>'; }).join('')+'</div><input type="text" id="ceQ" maxlength="120" placeholder="למשל: מנגו, גלידה, פיצה" aria-label="מה בא לך"><label class="ghost" for="ceIn" id="ceCam">צילום</label><input type="file" id="ceIn" accept="image/*" capture="environment" hidden><button type="button" class="installbtn" id="ceGo">בדיקה</button><button type="button" class="ghost" id="ceX">סגירה</button>');
  document.getElementById('ceX').onclick=vClose; var send=function(photo){ var q=document.getElementById('ceQ').value.trim(); if(!q&&!photo){ toast('כותבים מה בא לך',1); return; } vSheet('<h2>בודק…</h2><div class="sub">כמה שניות</div>');
    var left=foodLeft(); fetch(API,{method:'POST',body:JSON.stringify({api:'caneat',t:T,p:{q:q,photo:photo||'',left:left}})}).then(function(r){ return r.json(); }).then(function(j){ if(!j.ok) throw new Error(j.error||'לא הצליח'); canEatShow(j.r||{}); }).catch(function(e){ vClose(); toast(e.message||'לא הצליח',1); }); };
  document.getElementById('ceGo').onclick=function(){ send(''); }; document.querySelectorAll('[data-cex]').forEach(function(b){ b.onclick=function(){ document.getElementById('ceQ').value=b.dataset.cex; send(''); }; });
  document.getElementById('ceIn').addEventListener('change',function(){ var f=this.files&&this.files[0]; this.value=''; if(!f) return; vSheet('<h2>בודק…</h2><div class="sub">כמה שניות</div>'); shrink(f,1400,.8).then(function(img){ send(img); }).catch(function(){ vClose(); toast('התמונה לא נטענה',1); }); }); }
function canEatShow(r){ if(r.restaurant){ var P2=r.picks||[]; vSheet('<h2>ההמלצה שלי</h2>'+(P2.length?'<div class="mpl">'+P2.map(function(x){ return '<div class="mpi"><b>'+esc(x.n)+'</b>'+(x.tweak?'<div class="mpt">'+esc(x.tweak)+'</div>':'')+'<div class="sub">'+(x.k?x.k+' קק״ל':'')+(x.p?', '+x.p+' ג׳ חלבון':'')+'</div></div>'; }).join('')+'</div>':'<div class="sub">'+esc(r.tip||'לא הצלחתי לקרוא את התפריט')+'</div>')+'<button type="button" class="installbtn" id="ceX2">סגירה</button>'); document.getElementById('ceX2').onclick=vClose; return; }
  var f=r.food||{}, S=r.swaps||[], fx=function(x){ return x===1?'':x===0.5?'חצי מ':x===1.5?'מנה וחצי של ':x===2?'פעמיים ':x+' × '; };
  vSheet('<h2>'+esc(f.name||'')+'</h2><div class="sub">'+(f.unit?esc(f.unit)+', ':'')+(f.g?'<span class="num">'+f.g+'</span> ג׳, ':'')+'<span class="num">'+(f.k||0)+'</span> קק״ל · ח׳ '+(f.p||0)+' · פ׳ '+(f.c||0)+' · ש׳ '+(f.f||0)+'</div>'+
    (S.length?'<div class="cesw"><b>אפשר, במקום אחד מאלה באותו יום:</b>'+S.map(function(s){ return '<div class="ceo"><span>'+fx(s.fac)+esc(s.t)+'</span><small>'+esc(s.meal)+'</small></div>'; }).join('')+'</div>':'')+(r.note?'<p class="cent">'+esc(r.note)+'</p>':'')+'<button type="button" class="installbtn" id="ceX2">הבנתי</button>');
  document.getElementById('ceX2').onclick=vClose; }
(function(){ var ms=document.querySelector('.mealshot'); if(!ms||document.getElementById('ceOpen')) return; var w=document.createElement('div'); w.className='mealshot'; w.innerHTML='<button type="button" class="ghost sm" id="ceOpen">מותר לי? מנגו, גלידה, מסעדה</button><span class="sub">כותבים או מצלמים, ומקבלים מה זה מחליף מהתפריט שלך.</span>'; ms.parentNode.insertBefore(w,ms.nextSibling); document.getElementById('ceOpen').onclick=canEatOpen; })();

/* ===== ערכי ארוחה ביומן (30.10.26 אביאל): לחיצה על כותרת הארוחה מראה חלבון, פחמימה ושומן שלה ===== */
var FM_OPEN={};
function mealMacros(){ var box=document.getElementById('fItems'); if(!box||!FDAY) return; var it=FDAY.items||[];
  box.querySelectorAll('.fmeal').forEach(function(m){ var h=m.querySelector('.fmh'); if(!h) return; var ml=(h.querySelector('b')||{}).textContent; var xs=it.filter(function(x){ return (x.m||mealByTime(x.t))===ml; }); if(!xs.length) return;
    var s={p:0,c:0,f:0}; xs.forEach(function(x){ s.p+=+x.p||0; s.c+=+x.c||0; s.f+=+x.fat||0; }); h.classList.add('fmtap'); h.setAttribute('role','button'); h.setAttribute('tabindex','0'); h.setAttribute('aria-expanded',FM_OPEN[ml]?'true':'false');
    var line=m.querySelector('.fmmac'); if(!line){ line=document.createElement('div'); line.className='fmmac'; h.parentNode.insertBefore(line,h.nextSibling); }
    line.innerHTML='<span>חלבון <b class="num">'+Math.round(s.p)+'</b> ג׳</span><span>פחמימה <b class="num">'+Math.round(s.c)+'</b> ג׳</span><span>שומן <b class="num">'+Math.round(s.f)+'</b> ג׳</span>'; line.hidden=!FM_OPEN[ml];
    var tg=function(){ FM_OPEN[ml]=!FM_OPEN[ml]; line.hidden=!FM_OPEN[ml]; h.setAttribute('aria-expanded',FM_OPEN[ml]?'true':'false'); }; h.onclick=tg; h.onkeydown=function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); tg(); } }; }); }
var _rfMac=renderFood; renderFood=function(){ _rfMac.apply(this,arguments); try{ mealMacros(); }catch(e){} };

/* ===== סרטון טכניקה (30.10.26 אביאל): עד 20 שניות. ארוך מזה — מבקשים לצלם שוב ===== */
var _techInputD=techInput; techInput=function(){ var el=_techInputD.apply(this,arguments); if(el&&!el._dur){ el._dur=1; el.addEventListener('change',function(ev){ if(el._ok){ el._ok=false; return; } var f=el.files&&el.files[0]; if(!f) return; ev.stopImmediatePropagation();
  var go=function(){ try{ var dt=new DataTransfer(); dt.items.add(f); el.files=dt.files; el._ok=true; el.dispatchEvent(new Event('change')); }catch(e){ toast('לא הצלחתי לקרוא את הסרטון',1); } };
  var v=document.createElement('video'); v.preload='metadata'; v.onloadedmetadata=function(){ var d=v.duration; try{ URL.revokeObjectURL(v.src); }catch(e){} if(d&&isFinite(d)&&d>30){ el.value=''; toast('הסרטון ארוך מדי ('+Math.round(d)+' שנ׳). מצלמים עד 30 שניות: 2–3 חזרות מהצד',1); return; } go(); }; v.onerror=go; v.src=URL.createObjectURL(f); },true); } return el; };
document.addEventListener('click',function(e){ var b=e.target&&e.target.closest&&e.target.closest('[data-tech]'); if(b) toast('מצלמים 20 עד 30 שניות: 2–3 חזרות, מהצד, שרואים את כל הגוף'); },true);

(function(){ var st=document.createElement('style'); st.textContent='.mealshot{flex-direction:column;align-items:stretch!important;gap:6px!important}.mealshot>label,.mealshot>button{align-self:flex-start;font:inherit;font-size:14px!important;font-weight:700;padding:9px 16px!important;border:1px solid var(--gold-d,#8a7043)!important;color:var(--gold,#d9b46e)!important;background:transparent;border-radius:999px;cursor:pointer}.mealshot .sub{font-size:13px!important;line-height:1.45}'+
 '#ceQ{width:100%;margin:6px 0}#ceCam{align-self:flex-start}.cesw{display:flex;flex-direction:column;gap:6px;margin-top:10px;text-align:start}.ceo{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:var(--panel2,#2c2c2e)}.ceo small{color:var(--mute,#aaa);flex:none}.cent{margin:10px 0 0;font-size:14px;color:var(--text,#fff);text-align:start}'+
 '.fmh.fmtap{cursor:pointer}.fmh.fmtap>span::after{content:" ⌄";color:var(--mute,#aaa)}.fmh.fmtap[aria-expanded="true"]>span::after{content:" ⌃"}.fmmac{display:flex;gap:14px;font-size:13px;color:var(--mute,#aaa);padding:2px 0 8px}.fmmac b{color:var(--text,#fff)}.fmh.fmtap:focus-visible{outline:2px solid var(--gold,#d9b46e);outline-offset:2px}'; document.head.appendChild(st); })();

/* ===== רשימת מאכלים בכתב (31.10.26 אביאל): "2 ביצים, פרוסת לחם, כף טחינה" → אותו אישור כמו בהקלטה ===== */
function listOpen(){ vSheet('<h2>רשימת מאכלים</h2><div class="sub">כותבים כמה דברים ביחד, עם כמויות. למשל: 2 ביצים, פרוסת לחם מלא, כף טחינה, מלפפון</div><textarea id="flT" rows="4" maxlength="600" aria-label="רשימת מאכלים" style="width:100%;margin:8px 0"></textarea><button type="button" class="installbtn" id="flGo">המשך</button><button type="button" class="ghost" id="flX">ביטול</button>');
  document.getElementById('flX').onclick=vClose; var ta=document.getElementById('flT'); setTimeout(function(){ ta.focus(); },50);
  document.getElementById('flGo').onclick=function(){ var v=ta.value.trim(); if(v.length<2){ toast('כותבים מה אכלתם',1); return; } vSheet('<h2>מפרק לפריטים…</h2><div class="sub">2-4 שניות</div>');
    api('foodvoice',{text:v}).then(vReview).catch(function(er){ vClose(); toast((er&&er.message)||'לא הצלחנו',1); }); }; }
(function(){ var q=document.getElementById('fQ'); if(!q||document.getElementById('flOpen')) return; var row=q.parentNode; while(row&&row.parentNode&&!row.parentNode.classList.contains('card')&&row.parentNode!==document.body&&!row.parentNode.classList.contains('fsearch')) row=row.parentNode; var b=document.createElement('button'); b.type='button'; b.id='flOpen'; b.className='linkbtn'; b.textContent='+ כמה מאכלים ביחד (רשימה)'; b.style.cssText='display:block;margin:8px 0 0'; row.parentNode.insertBefore(b,row.nextSibling); b.onclick=listOpen; })();

/* ===== תמונה בהודעה מאביאל (31.10.26: השוואת לפני/אחרי שאביאל בחר לשלוח). נטענת דרך הקישור האישי בלבד ===== */
var INB_IMG={};
var _inboxHtmlImg=inboxHtml; inboxHtml=function(){ var h=_inboxHtmlImg.apply(this,arguments); try{ if(h&&INBOX&&INBOX.img){ var src=INB_IMG[INBOX.img]; var ih='<div class="inbimg">'+(src?'<img alt="ההשוואה שלך" src="'+src+'">':'<div class="skel" style="height:220px"></div>')+'</div>'; h=h.indexOf('</p>')>=0?h.replace('</p>','</p>'+ih):h.replace('<button',ih+'<button'); /* 29.11.26 (P02): תמונה בלי טקסט — לפני הכפתור הראשון */
    if(!src&&!INB_IMG['_'+INBOX.img]){ INB_IMG['_'+INBOX.img]=1; var id=INBOX.img; api('inboximg',{}).then(function(r){ if(r&&r.img){ INB_IMG[id]=r.img; try{ render(); }catch(e){} } }).catch(function(){}); } } }catch(e){} return h; };
(function(){ var st=document.createElement('style'); st.textContent='.inbimg{margin:8px 0}.inbimg img{width:100%;border-radius:14px;display:block}'; document.head.appendChild(st); })();

/* ===== שני כפתורים גדולים ביומן (31.10.26 אביאל: "צילום הארוחה — משהו שרוצים ללחוץ עליו, ו'מותר לי' להסביר טוב יותר") ===== */
(function(){ var ms=document.querySelector('.mealshot'); if(!ms||document.getElementById('ftiles')) return;
  var cam='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>', qm='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 0 1 5 .8c0 1.7-2.5 2.2-2.5 3.7"/><path d="M12 17.2v.1"/></svg>';
  var w=document.createElement('div'); w.id='ftiles'; w.className='ftiles';
  w.innerHTML='<label class="ftile" for="msIn"><span class="fti">'+cam+'</span><b>צילום ארוחה</b><small>מצלמים את הצלחת, ומקבלים קלוריות וחלבון</small></label><button type="button" class="ftile" id="ceTile"><span class="fti">'+qm+'</span><b>מותר לי?</b><small>מנגו, גלידה, מסעדה: מה זה מחליף בתפריט</small></button>';
  ms.parentNode.insertBefore(w,ms); document.getElementById('ceTile').onclick=canEatOpen;
  document.querySelectorAll('.mealshot').forEach(function(x){ x.classList.add('mshide'); }); })();
(function(){ var st=document.createElement('style'); st.textContent='.mealshot.mshide{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;margin:0!important;padding:0!important;border:0!important}'+
 '.ftiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}.ftile{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:14px;border-radius:18px;background:var(--panel2,#2c2c2e)!important;border:1px solid var(--gold-d,#8a7043)!important;width:auto!important;color:var(--text,#fff);font:inherit;text-align:start;cursor:pointer;min-height:120px}.ftile b{font-size:16px}.ftile small{font-size:12.5px;line-height:1.4;color:var(--mute,#aaa)}.fti{width:38px;height:38px;border-radius:50%;background:var(--gold,#d9b46e);color:var(--cta-t,#1a1408);display:flex;align-items:center;justify-content:center}.fti svg{width:20px;height:20px}.ftile:active{transform:scale(.98)}.ftile:focus-visible{outline:2px solid var(--gold,#d9b46e);outline-offset:2px}'+
 '.ceex{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.ceex .chip{width:auto;flex:none;margin:0;padding:7px 12px;font-size:13.5px}'; document.head.appendChild(st); })();
(function(){ var st=document.createElement('style'); st.textContent='#ftiles button.ftile,#ftiles label.ftile{border:1px solid var(--gold-d,#8a7043)!important;background:var(--panel2,#2c2c2e)!important}#fItems .fitem{gap:10px}#fItems .fitem>span:first-child{flex:1;min-width:0}#fItems .fitem>span:last-child{flex:none;white-space:nowrap;display:flex;align-items:center;gap:6px}'; document.head.appendChild(st); })(); /* 31.10.26: גבול זהה לשני הכפתורים; שורת מאכל עם שם ארוך לא שוברת את הקלוריות והמחיקה */
(function(){ var st=document.createElement('style'); st.textContent='#fItems .fmeal .fmadd,#fItems .fmeal .favsave{display:inline-flex;margin:8px 0 0}#fItems .fmeal .favsave{margin-inline-start:14px;color:var(--mute,#aaa)!important;font-size:13px}'; document.head.appendChild(st); })();

/* ===== מעבר בין ימים ביומן (31.10.26 אביאל: "החצים הפוכים ויש דילאי"): ימים קודמים נשמרים בזיכרון ונטענים מראש — המעבר מיידי, והנתונים הטריים מתעדכנים ברקע ===== */
var FDC={};
function fdcPut(r){ try{ if(r&&r.d) FDC[r.d]={d:r.d,items:(r.items||[]).filter(function(x){ return !x._p; })}; }catch(e){} }
function fdcPrefetch(){ [1,2,3].forEach(function(k,i){ var d=dshift(TODAY,-k); if(FDC[d]) return; setTimeout(function(){ api('foodday',{d:d}).then(function(r){ if(r&&r.d===d) fdcPut(r); }).catch(function(){}); },1500+i*1200); }); }
foodNav=function(n){ var cur=FVIEW||TODAY, d=dshift(cur,n); if(d>TODAY) return; FVIEW=d===TODAY?null:d;
  var c=FDC[d]||(d===TODAY?null:null); if(!c&&d===TODAY&&FDAY&&FDAY.d===TODAY) c=FDAY; if(!c){ try{ var lc=ls(fdKey(d),null); if(lc&&lc.items) c=lc; }catch(e){} }
  if(c){ FDAY={d:d,items:(c.items||[]).slice(),_cached:true}; renderFood(); } else { FDAY={d:d,items:[],_cached:true}; renderFood(); }
  api('foodday',{d:d}).then(function(r){ fdcPut(r); if((FVIEW||TODAY)===d){ FDAY=r; renderFood(); } }).catch(function(e){ if((FVIEW||TODAY)===d) toast(e.message,1); }); };
var _rfFdc=renderFood; renderFood=function(){ try{ if(FDAY&&!FDAY._cached) fdcPut(FDAY); }catch(e){} _rfFdc.apply(this,arguments); try{ if(!fdcPrefetch._on&&FDAY&&FDAY.d){ fdcPrefetch._on=1; fdcPrefetch(); } }catch(e){} };
(function(){ var st=document.createElement('style'); st.textContent='#fTot .swarr svg{transform:scaleX(-1)}#fTot .swarr.prev svg{transform:none}'; document.head.appendChild(st); })(); /* ימין = יום קודם (חץ ימינה), שמאל = יום הבא */

/* ===== כמו אפליקציה (31.10.26 אביאל): בלי זום בלחיצה כפולה או בצביטה, ובלי מצב לרוחב ===== */
(function(){ ['gesturestart','gesturechange','gestureend'].forEach(function(ev){ document.addEventListener(ev,function(e){ e.preventDefault(); },{passive:false}); });
  document.addEventListener('touchmove',function(e){ if(e.touches&&e.touches.length>1) e.preventDefault(); },{passive:false});
  try{ if(screen.orientation&&screen.orientation.lock) screen.orientation.lock('portrait').catch(function(){}); }catch(e){}
  var ov=document.createElement('div'); ov.id='rotOv'; ov.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.5h2"/></svg><b>מחזיקים את הטלפון לגובה</b><span>האפליקציה עובדת במצב עומד</span>'; document.body.appendChild(ov);
  var st=document.createElement('style'); st.textContent='html,body{touch-action:manipulation;-webkit-text-size-adjust:100%}input,textarea,select{font-size:16px!important}#rotOv{display:none}@media (orientation:landscape) and (max-height:520px){#rotOv{display:flex;position:fixed;inset:0;z-index:2147483647;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:var(--ink,#000);color:var(--text,#fff);text-align:center;padding:24px}#rotOv svg{width:56px;height:56px;color:var(--gold,#d9b46e)}#rotOv b{font-size:20px}#rotOv span{color:var(--mute,#aaa);font-size:14px}}'; document.head.appendChild(st); })();

/* ===== 31.10.26 אביאל: "כשסיימתי את האימונים של השבוע — שלא יופיעו לי במשימות" ===== */
var _todayItemsWk=todayItems; todayItems=function(){ var it=_todayItemsWk.apply(this,arguments); try{ var p=P&&P.program, days=p&&p.blocks?p.blocks.filter(function(b){ return b.ex&&b.ex.length; }):[], dm=doneMap(), finToday=Object.keys(dm).some(function(x){ return dm[x]===TODAY; });
  if(days.length&&Object.keys(dm).length>=days.length&&!finToday) it=it.filter(function(x){ return x.k!=='t'; }); }catch(e){} return it; };

/* ===== דיווח תקלות (1.11.26 אביאל: "אם יהיו תקלות שיהיה אפשר לשפר"): שגיאה בטלפון של מתאמן נשלחת לשרת, ואביאל מקבל הודעה פעם ביום לכל תקלה ===== */
(function(){ var sent=0, seen={}; function rep(m,src){ try{ m=String(m||'').slice(0,200); if(!m||sent>=3||seen[m]) return; if(/Script error|Failed to fetch|NetworkError|Load failed|אין חיבור|AbortError|ResizeObserver/i.test(m)) return; seen[m]=1; sent++;
    var v=(document.querySelector('script[data-v]')||{}).dataset; api0('apperr',{m:m,src:String(src||'').slice(0,80),v:(navigator.userAgent.match(/OS (\d+_\d+)/)||[])[1]||''}); }catch(e){} }
  window.addEventListener('error',function(e){ rep(e.message,(e.filename||'').split('/').pop()+':'+(e.lineno||'')); });
  window.addEventListener('unhandledrejection',function(e){ var r=e.reason; rep(r&&(r.message||r)||'unhandled',''); }); })();

/* ===== מתכונים (1.11.26 אביאל, השראה מנוטריקל): בונים מתכון פעם אחת — שם, מנות ורשימת מרכיבים — והוא נשמר כמאכל אחד בחיפוש ===== */
function recipesGet(){ return ls('aviel_recipes',[])||[]; }
function recipeOpen(){ vSheet('<h2>מתכון חדש</h2><div class="sub">כותבים את המרכיבים של כל המתכון, ואני מחשב ערכים למנה. אחר כך הוא מופיע בחיפוש כמו כל מאכל.</div><input type="text" id="rcN" maxlength="40" placeholder="שם, למשל: פנקייק חלבון" aria-label="שם המתכון" style="width:100%;margin:8px 0"><label class="sub" style="display:flex;align-items:center;gap:8px">כמה מנות יוצא?<input id="rcS" inputmode="numeric" value="1" style="width:70px" aria-label="מספר מנות"></label><textarea id="rcT" rows="4" maxlength="600" placeholder="2 ביצים, 40 גרם שיבולת שועל, סקופ אבקת חלבון, 100 גרם בננה" aria-label="מרכיבים" style="width:100%;margin:8px 0"></textarea><button type="button" class="installbtn" id="rcGo">חישוב</button><button type="button" class="ghost" id="rcX">ביטול</button>');
  document.getElementById('rcX').onclick=vClose;
  document.getElementById('rcGo').onclick=function(){ var n=document.getElementById('rcN').value.trim(), sv=Math.max(1,Math.min(20,Math.round(+document.getElementById('rcS').value)||1)), tx=document.getElementById('rcT').value.trim(); if(!n){ toast('נותנים שם למתכון',1); return; } if(tx.length<3){ toast('כותבים את המרכיבים',1); return; }
    vSheet('<h2>מחשב…</h2><div class="sub">2-4 שניות</div>'); api('foodvoice',{text:tx}).then(function(r){ recipeReview(n,sv,r); }).catch(function(er){ vClose(); toast((er&&er.message)||'לא הצלחנו',1); }); }; }
function recipeReview(name,sv,r){ var rows=((r&&r.items)||[]).map(function(x){ return {q:x.q,n:x.n,unit:x.unit,g:x.grams,f:vFind(x.q)}; }); if(!rows.length){ vClose(); toast('לא זיהיתי מרכיבים',1); return; }
  var draw=function(){ var T={k:0,p:0,c:0,fat:0,g:0}; rows.forEach(function(x){ if(!x.f) return; var m=mac(x.f,x.g); T.k+=m.k; T.p+=m.p; T.c+=m.c; T.fat+=m.fat; T.g+=x.g; });
    var h='<h2>'+esc(name)+'</h2><div class="vrows">'+rows.map(function(x,i){ var m=x.f?mac(x.f,x.g):null; return '<div class="vrow"><div class="vtx"><b>'+esc(x.n+' '+(x.unit||'')+' '+x.q)+'</b><small>'+(x.f?esc(x.f.name):'לא נמצא במאגר, לא ייכנס לחישוב')+'</small></div><label class="vg"><input inputmode="numeric" data-rg="'+i+'" value="'+x.g+'" aria-label="גרם">ג׳</label><span class="vk num">'+(m?m.k:'–')+'</span></div>'; }).join('')+'</div>'+
      '<div class="sub" style="margin:10px 0">כל המתכון: <b class="num">'+Math.round(T.k)+'</b> קק״ל. מנה ('+sv+' מנות): <b class="num">'+Math.round(T.k/sv)+'</b> קק״ל, <b class="num">'+Math.round(T.p/sv)+'</b> ג׳ חלבון</div><button type="button" class="installbtn" id="rcSave">שמירת המתכון</button><button type="button" class="linkbtn" id="rcX2">ביטול</button>';
    var s=vSheet(h); s.querySelectorAll('[data-rg]').forEach(function(inp){ inp.onchange=function(){ var v=Math.round(+inp.value); if(v>0&&v<3000){ rows[+inp.dataset.rg].g=v; draw(); } }; });
    document.getElementById('rcX2').onclick=vClose;
    document.getElementById('rcSave').onclick=function(){ if(!(T.g>0)){ toast('אין מרכיבים מהמאגר',1); return; } var per=function(v){ return Math.round(v/T.g*1000)/10; };
      var R=recipesGet().filter(function(x){ return x.name!==name; }); R.unshift({name:name,brand:'מתכון שלי',k100:Math.round(T.k/T.g*100),p:per(T.p),c:per(T.c),fat:per(T.fat),g:Math.round(T.g/sv),ok:true,recipe:1}); lsSet('aviel_recipes',R.slice(0,30)); vClose(); toast('המתכון נשמר. מחפשים "'+name+'" ומוסיפים'); }; };
  draw(); }
var _ematchRc=ematch; ematch=function(q){ var r=_ematchRc.apply(this,arguments)||[]; try{ var qq=String(q||'').trim(); if(qq.length>=2){ var rc=recipesGet().filter(function(x){ return x.name.indexOf(qq)>=0; }); r=rc.concat(r.filter(function(x){ return !rc.some(function(y){ return y.name===x.name; }); })); } }catch(e){} return r; };
(function(){ var fl=document.getElementById('flOpen'); if(!fl||document.getElementById('rcOpen')) return; var b=document.createElement('button'); b.type='button'; b.id='rcOpen'; b.className='linkbtn'; b.textContent='+ מתכון חדש'; b.style.cssText='display:block;margin:6px 0 0'; fl.parentNode.insertBefore(b,fl.nextSibling); b.onclick=recipeOpen; })();
var _pickExtraRc=pickExtra; pickExtra=function(f){ if(f&&f.recipe){ pick({name:f.name, p:f.p, c:f.c, fat:f.fat, k100:f.k100, units:[['מנה',f.g],['חצי מנה',Math.round(f.g/2)]], g:f.g, own:true}); return; } return _pickExtraRc.apply(this,arguments); };

/* חיבור כפתורי המעקב (משקל/צעדים/היקפים, איבר, תקופה) — משותף לגרף ולהשוואת ההיקפים */
function trkWire(el){
  el.querySelectorAll('[data-tm]').forEach(function(b){ b.onclick=function(){ TRK.m=b.dataset.tm; TRK.o=0; if(TRK.m==='ms'&&TRK.p==='w') TRK.p='c'; if(TRK.m!=='ms'&&TRK.p==='c') TRK.p='w'; drawTrk(); }; });
  el.querySelectorAll('[data-tml]').forEach(function(b){ b.onclick=function(){ TRK.ml=+b.dataset.tml; if(TRK.p==='c') TRK.p='a'; drawTrk(); }; });
  el.querySelectorAll('[data-tp]').forEach(function(b){ b.onclick=function(){ TRK.p=b.dataset.tp; TRK.o=0; drawTrk(); }; }); }
function trkCmpHtml(){ var M=(D&&D.measures)||{}, R=(M.rows||[]).filter(function(r){ return r.vals.some(function(v){ return v!==''&&v!=null; }); });
  if(R.length<2) return '<div class="tempty">'+(R.length?'יש מדידה אחת ('+esc(R[0].date)+'). במדידה הבאה תראו כאן מה השתנה בכל איבר.':'עוד אין מדידות.')+'</div>';
  var a=R[R.length-2], b=R[R.length-1], loss=D.goal!=='עלייה', sum=0, n=0;
  var rows=MLABELS.map(function(l){ var i=(M.labels||[]).indexOf(l); if(i<0) return ''; var pv=a.vals[i], cv=b.vals[i]; pv=pv===''||pv==null?null:+pv; cv=cv===''||cv==null?null:+cv; if(pv==null&&cv==null) return '';
    var df=pv!=null&&cv!=null?Math.round((cv-pv)*10)/10:null; if(df!=null){ sum+=df; n++; } var cls=df==null||df===0?'':((loss?df<0:df>0)?'up':'dn');
    return '<div class="tcr"><span>'+esc(l)+'</span><span class="num">'+(pv==null?'–':pv)+'</span><span class="num"><b>'+(cv==null?'–':cv)+'</b></span><span class="num '+cls+'" dir="ltr">'+(df==null?'':df===0?'0':(df>0?'+':'−')+Math.abs(df))+'</span></div>'; }).join('');
  sum=Math.round(sum*10)/10;
  return '<div class="tcmp"><div class="tcr tch"><span>איבר</span><span class="num">'+esc(a.date)+'</span><span class="num">'+esc(b.date)+'</span><span>שינוי</span></div>'+rows+'</div>'+
    (n?'<div class="tnote" style="margin-top:8px">'+(sum===0?'בלי שינוי בסך הכל מהמדידה הקודמת':'בסך הכל '+(sum<0?'ירדו ':'נוספו ')+Math.abs(sum)+' ס״מ מהמדידה הקודמת')+'</div>':''); }
(function(){ var st=document.createElement('style'); st.textContent='.tcmp{margin-top:12px;display:grid;gap:2px}.tcr{display:grid;grid-template-columns:minmax(0,1.4fr) repeat(3,minmax(0,1fr));gap:8px;align-items:center;padding:9px 4px;border-bottom:1px solid var(--line,rgba(127,127,127,.15));font-size:15px}.tcr:last-child{border-bottom:0}.tcr>span:not(:first-child){text-align:center}.tch{font-size:12.5px;color:var(--mute,#888);padding-top:0}.tcr .up{color:var(--good,#2e8b57);font-weight:700}.tcr .dn{color:var(--bad,#c0392b);font-weight:700}'; document.head.appendChild(st); })();

/* ===== רק תפריט (1.11.26, אביאל): מתאמן בלי תוכנית אימון — בלי לשונית אימון, בלי משימת אימון בבית ובלי "אימונים ב-30 יום" ===== */
function npOn(){ return !!(P&&P.noProg); }
var _todayItemsNP=todayItems; todayItems=function(){ var it=_todayItemsNP.apply(this,arguments); return npOn()?it.filter(function(x){ return x.k!=='t'&&x.k!=='cd'; }):it; };
function npApply(){ var on=npOn(), tb=document.querySelector('[data-tab="train"]'); if(tb) tb.hidden=on;
  if(on){ var cur=document.querySelector('section[data-view="train"]'); if(cur&&!cur.hidden) show('home'); document.querySelectorAll('.cardio').forEach(function(x){ x.remove(); });
    var hg=document.querySelector('#progHero .phg'); if(hg&&hg.children[2]){ hg.children[2].hidden=true; hg.style.gridTemplateColumns='repeat(2,minmax(0,1fr))'; } } }
var _renderTrainNP=renderTrain; renderTrain=function(){ var r=_renderTrainNP.apply(this,arguments); try{ npApply(); }catch(e){} return r; };
var _renderNP=render; render=function(){ var r=_renderNP.apply(this,arguments); try{ npApply(); }catch(e){} return r; };
var _progLayoutNP=progLayout; progLayout=function(){ var r=_progLayoutNP.apply(this,arguments); try{ npApply(); }catch(e){} return r; };

document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('.wuck'); if(!b) return; var on=b.getAttribute('aria-pressed')!=='true'; b.setAttribute('aria-pressed',on); b.closest('.wurow').classList.toggle('ok',on); });
(function(){ var st=document.createElement('style'); st.textContent='.wurow{display:grid;grid-template-columns:24px 1fr 1fr 86px 44px;gap:6px;align-items:center;margin:0 0 6px;opacity:.85}.wurow .num{color:var(--mute,#9d9aa6);text-align:center;font-weight:700}.wurow .wv{text-align:center;font-weight:700;padding:10px 0;border-radius:12px;border:1px dashed var(--line,rgba(255,255,255,.14))}.wurow .wl{text-align:center;font-size:12.5px;color:var(--mute,#9d9aa6)}.wuck{height:42px;border-radius:12px;border:1px solid var(--line,rgba(255,255,255,.14));background:none;color:var(--mute,#9d9aa6);font:inherit;font-weight:800}.wurow.ok .wuck{background:var(--gold,#c9a45c);color:#16130c;border-color:transparent}.wurow.ok{opacity:.55}'; document.head.appendChild(st); })();

(function(){ var st=document.createElement('style'); st.textContent='.fxlinks{display:flex;justify-content:center;gap:18px}.fxend{color:var(--mute,#9d9aa6)!important}'; document.head.appendChild(st); })();

/* ===== סטים פתוחים בסיום (1.11.26, אביאל): "לא הספקתי בטן" ≠ "שכחתי להזין סט". בסיום עם סטים פתוחים — להשלים עכשיו / להזכיר באימון הבא / לסיים בלי ===== */
var FINOK=false;
function openSets(){ var out=[]; (typeof fxCards==='function'?fxCards():[]).forEach(function(c,j){ var open=[].filter.call(c.querySelectorAll('form.setrow'),function(f){ return !f.classList.contains('ok'); }).length; if(open) out.push({j:j,ex:((c.querySelector('.nm')||{}).textContent||'').trim(),left:open,part:!!c.querySelector('form.setrow.ok')}); }); return out; }
window.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('#finish'); if(!b||FINOK||doneMap()[DAY]) return; var L=openSets(); if(!L.length||!document.querySelector('#progBox form.setrow.ok')) return;
  e.preventDefault(); e.stopImmediatePropagation(); var n=L.reduce(function(a,x){ return a+x.left; },0);
  var s=vSheet('<h2>נשארו '+n+' סטים פתוחים</h2><div class="sub" style="margin-bottom:10px">'+L.map(function(x){ return '<div>'+esc(x.ex)+': '+(x.part?'חסר'+(x.left>1?'ים '+x.left+' סטים':' סט אחד')+' <span style="color:var(--gold)">(אולי שכחת להזין?)</span>':x.left+' סטים')+'</div>'; }).join('')+'</div>'+
    '<button type="button" class="installbtn" id="osNow">להשלים עכשיו</button><button type="button" class="installbtn ghost" id="osNext" style="margin-top:8px">להזכיר לי באימון הבא</button><button type="button" class="linkbtn" id="osSkip" style="margin-top:6px">לא אספיק, לסיים בלי</button>');
  var fin=function(){ vClose(); FINOK=true; try{ b.click(); }finally{ FINOK=false; } };
  document.getElementById('osNow').onclick=function(){ vClose(); if(typeof fxGo==='function'&&!FXOFF) fxGo(L[0].j); else { var c=fxCards()[L[0].j]; if(c) c.scrollIntoView({behavior:'smooth',block:'start'}); } };
  document.getElementById('osNext').onclick=function(){ lsSet('aviel_carry',{d:TODAY,day:DAY,items:L.filter(function(x){ return !x.part; }).map(function(x){ return {ex:x.ex,left:x.left}; })}); fin(); setTimeout(function(){ toast('אזכיר לך באימון הבא'); },500); };
  document.getElementById('osSkip').onclick=fin; },true);
/* באימון הבא: תזכורת למעלה עם מה שנשאר */
var _renderTrainCarry=renderTrain; renderTrain=function(){ var r=_renderTrainCarry.apply(this,arguments); try{ var cr=ls('aviel_carry',null), box=document.getElementById('progBox'); if(!cr||!cr.items||!cr.items.length||cr.d===TODAY||!box||document.getElementById('carryCard')) return r;
  var el=document.createElement('div'); el.id='carryCard'; el.className='card'; el.style.borderColor='var(--gold)';
  el.innerHTML='<b>נשאר מהאימון הקודם</b><div class="exnote" style="margin:4px 0 8px">'+cr.items.map(function(x){ return esc(x.ex)+' · '+x.left+' סטים'; }).join('<br>')+'</div><div style="display:flex;gap:8px"><button type="button" class="installbtn" id="carryOk" style="flex:1">עשיתי</button><button type="button" class="linkbtn" id="carryNo">לא הפעם</button></div>';
  box.insertBefore(el,box.firstChild); var x=function(){ try{ localStorage.removeItem('aviel_carry'); }catch(e){} el.remove(); };
  document.getElementById('carryOk').onclick=function(){ x(); toast('מעולה, נסגר'); }; document.getElementById('carryNo').onclick=x; }catch(e){} return r; };

/* ===== 2.11.26 (אביאל, השראה מנוטריקל): "התאמנת N פעמים ב-7 הימים האחרונים" — מפת שרירים שעבדו השבוע + 7 ימים, כרטיס באימון ותמונה לסטורי ===== */
function wkTrainData(){ var muOf={}, days={}, mus={}, now=new Date(), keys=[];
  for(var i=6;i>=0;i--){ var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i); keys.push(d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)); }
  try{ ((P&&P.program&&P.program.blocks)||[]).forEach(function(b){ (b.ex||[]).forEach(function(e){ if(e.ex&&e.mu) muOf[e.ex]=e.mu; }); }); }catch(e){}
  var guess=function(n){ return /לחיצת חזה|פרפר(?! הפוך)|מקבילים|שכיבות סמיכה/.test(n)?'חזה':/מתח|פולי|חתירה|טי-בר|פול-אובר/.test(n)?'גב':/פרפר הפוך|כתף אחורית/.test(n)?'כתף אחורית':/כתפיים|הרחקת/.test(n)?'כתפיים':/פשיטת מרפק|יד אחורית/.test(n)?'יד אחורית':/כפיפת מרפק|פטישים|פריצ/.test(n)?'יד קדמית':/בטן|הרמות רגליים|גלגל/.test(n)?'בטן':/סקוואט|לחיצת רגליים|פשיטת ברך|מכרע/.test(n)?'ארבע ראשי':/כפיפת ברך|RDL|דדליפט/.test(n)?'המסטרינג':/ישבן|מרחיק|גשר|היפ/.test(n)?'ישבן':/תאומים/.test(n)?'תאומים':/מקרבים/.test(n)?'מקרבים':/כיסא רומי|גב תחתון/.test(n)?'גב תחתון':''; };
  try{ Object.keys((P&&P.lifts)||{}).forEach(function(ex){ ((P.lifts[ex]&&P.lifts[ex].hist)||[]).forEach(function(x){ var d=String(x.d||'').slice(0,10); if(keys.indexOf(d)<0) return; days[d]=1; var m=muOf[ex]||guess(ex); if(m) mus[m]=1; }); }); }catch(e){}
  return { keys:keys, days:days, n:Object.keys(days).length, mus:mus }; }
/* גוף מסוגנן: [שריר, צורה, x, y, rx, ry] ביחידות של דמות ברוחב ~200; ציר הסימטריה 0, ±x = זוג */
var WK_FRONT=[['','c',0,30,26],['','r',-10,54,20,18,4],['כתפיים','e',48,88,20,16],['חזה','e',22,102,24,19],['יד קדמית','e',62,134,11,26],['','e',70,188,9,26],['','c',74,224,8],['','e',30,160,9,30],['בטן','r',-18,122,36,78,10],['','r',-36,198,72,28,12],['ארבע ראשי','e',23,272,17,48],['מקרבים','e',7,254,6,28],['','c',22,328,10],['תאומים','e',22,374,11,36],['','e',24,420,12,7]];
var WK_BACK=[['','c',0,30,26],['','r',-10,54,20,18,4],['גב','e',0,94,30,18],['כתף אחורית','e',48,88,20,16],['גב','e',26,136,20,34],['יד אחורית','e',62,134,11,26],['','e',70,188,9,26],['','c',74,224,8],['גב תחתון','r',-16,162,32,36,8],['ישבן','e',18,216,20,18],['המסטרינג','e',22,280,16,42],['','c',22,328,10],['תאומים','e',22,370,13,34],['','e',24,420,12,7]];
function wkBody(x,cx,cy,s,shapes,on,base,hot){ shapes.forEach(function(p){ x.fillStyle=p[0]&&on[p[0]]?hot:base; var t=p[1], sides=(t==='r'||p[2]===0)?[1]:[1,-1];
  sides.forEach(function(sd){ x.beginPath();
    if(t==='c') x.arc(cx+p[2]*sd*s,cy+p[3]*s,p[4]*s,0,Math.PI*2);
    else if(t==='e') x.ellipse(cx+p[2]*sd*s,cy+p[3]*s,p[4]*s,p[5]*s,0,0,Math.PI*2);
    else { var rx=cx+p[2]*s, ry=cy+p[3]*s, w=p[4]*s, h=p[5]*s, r=p[6]*s; x.moveTo(rx+r,ry); x.arcTo(rx+w,ry,rx+w,ry+h,r); x.arcTo(rx+w,ry+h,rx,ry+h,r); x.arcTo(rx,ry+h,rx,ry,r); x.arcTo(rx,ry,rx+w,ry,r); x.closePath(); }
    x.fill(); x.strokeStyle='#0e0d0b'; x.lineWidth=2.4*s; x.stroke(); }); }); } /* קו כהה בין שרירים, כמו מפה אנטומית */
var WK_DOW=['א','ב','ג','ד','ה','ו','ש'];
function wkCanvas(){ var o=wkTrainData(), c=document.createElement('canvas'); c.width=1080; c.height=1920; var x=c.getContext('2d'), W=1080, G='#d6b066', IV='#f3ede2', MU='#a59c8d';
  var serif="'Frank Ruhl Libre', Georgia, serif", sans="'Assistant', Arial, sans-serif";
  x.fillStyle='#0e0d0b'; x.fillRect(0,0,W,1920); x.strokeStyle='rgba(214,176,102,.55)'; x.lineWidth=3; x.strokeRect(54,54,W-108,1920-108);
  x.direction='rtl'; x.textAlign='center';
  x.fillStyle=G; x.font='800 46px '+sans; x.save(); x.direction='ltr'; x.fillText('A V I E L   A M I R A',W/2,190); x.restore();
  x.fillStyle=IV; x.font='700 64px '+serif; x.fillText('השבוע שלי באימונים',W/2,290);
  wkBody(x,W/2+230,400,2.05,WK_FRONT,o.mus,'#34302a',G); wkBody(x,W/2-230,400,2.05,WK_BACK,o.mus,'#34302a',G);
  var y=1360, gap=118, x0=W/2+3*gap; x.font='600 38px '+sans;
  o.keys.forEach(function(k,i){ var cx=x0-i*gap, done=!!o.days[k], d=new Date(k+'T12:00:00');
    x.fillStyle=MU; x.fillText(WK_DOW[d.getDay()],cx,y-62);
    x.beginPath(); x.arc(cx,y,40,0,Math.PI*2); x.fillStyle=done?G:'#24211d'; x.fill();
    if(done){ x.strokeStyle='#120f0a'; x.lineWidth=7; x.lineCap='round'; x.beginPath(); x.moveTo(cx-16,y+1); x.lineTo(cx-4,y+13); x.lineTo(cx+17,y-12); x.stroke(); } });
  x.fillStyle=IV; x.font='700 84px '+serif; x.fillText('התאמנתי '+o.n+(o.n===1?' פעם':' פעמים'),W/2,1520);
  x.fillStyle=G; x.font='600 46px '+sans; x.fillText('ב-7 הימים האחרונים',W/2,1590);
  var ml=Object.keys(o.mus); if(ml.length){ x.fillStyle=MU; x.font='600 36px '+sans; x.fillText(ml.slice(0,7).join(', '),W/2,1650); }
  x.fillStyle='rgba(214,176,102,.35)'; x.fillRect(180,1700,W-360,2);
  x.fillStyle=G; x.font='800 48px '+sans; x.save(); x.direction='ltr'; x.fillText('@avielife1',W/2,1785); x.restore();
  return c; }
function wkCard(){ var box=document.getElementById('progBox'); if(!box||(typeof npOn==='function'&&npOn())) return; var old=document.getElementById('wkCard'); if(old) old.remove();
  var o=wkTrainData(), dots=o.keys.map(function(k){ var d=new Date(k+'T12:00:00'); return '<span class="wkd'+(o.days[k]?' on':'')+'"><small>'+WK_DOW[d.getDay()]+'</small><i aria-hidden="true"></i></span>'; }).join('');
  var el=document.createElement('div'); el.id='wkCard'; el.className='card wkcard';
  el.innerHTML='<div class="wkrow"><b>'+(o.n?'התאמנת '+o.n+(o.n===1?' פעם':' פעמים')+' ב-7 הימים האחרונים':'עוד לא התאמנת השבוע')+'</b></div><div class="wkdots" role="img" aria-label="'+o.n+' ימי אימון ב-7 הימים האחרונים">'+dots+'</div>'+(o.n?'<button type="button" class="ghost" id="wkShare">שיתוף לסטורי</button>':'');
  box.parentNode.insertBefore(el,box); var b=el.querySelector('#wkShare'); if(b) b.onclick=function(){ shareStory(b,{canvas:wkCanvas}); }; }
(function(){ var st=document.createElement('style'); st.textContent='.wkcard{display:flex;flex-direction:column;gap:12px;margin-bottom:12px}.wkdots{display:flex;justify-content:space-between;gap:6px}.wkd{display:flex;flex-direction:column;align-items:center;gap:6px;flex:1}.wkd small{color:var(--mute,#a59c8d);font-size:12px}.wkd i{width:28px;height:28px;border-radius:50%;background:var(--panel2,#24211d);display:block}.wkd.on i{background:var(--gold,#d6b066);box-shadow:inset 0 0 0 2px rgba(0,0,0,.15)}.wkcard .ghost{align-self:flex-start}'; document.head.appendChild(st); })();
var _renderTrainWK=renderTrain; renderTrain=function(){ _renderTrainWK.apply(this,arguments); try{ wkCard(); }catch(e){} };


/* ===== 2.11.26: סימון מאכל-מאכל בתפריט. לוחצים על כל מאכל שאכלת (✓), וכשהכל מסומן הארוחה נספרת כ"אכלתי הכל". "אכלתי הכל" מסמן את כולם ===== */
(function(){
  var st=document.createElement('style'); st.textContent='.mcur{position:relative;padding-inline-start:40px!important}.mchk{position:absolute;inset-inline-start:12px;top:50%;width:20px;height:20px;margin-top:-10px;border-radius:50%;border:1.5px solid var(--gold-d,#8a6d35);display:flex;align-items:center;justify-content:center;font-size:12px;line-height:1;color:transparent}.mcur.picked .mchk{background:var(--gold,#d4ac5b);border-color:var(--gold,#d4ac5b);color:#111}.mitem{position:relative;cursor:pointer;padding-inline-start:30px!important;border-radius:10px;-webkit-tap-highlight-color:transparent}.mitem::before{content:"";position:absolute;inset-inline-start:2px;top:.25em;width:18px;height:18px;border-radius:50%;border:1.5px solid var(--gold-d,#8a6d35)}.mitem.on::before{content:"✓";background:var(--gold,#d4ac5b);border-color:var(--gold,#d4ac5b);color:#111;font-size:11px;display:flex;align-items:center;justify-content:center;font-weight:700}.mitem.on{color:var(--mute)}.ate.part{border-color:var(--gold-d)}'; document.head.appendChild(st);
  var AUTOATE={}; /* פעם אחת לארוחה ביום — אם ביטלו "אכלתי" ידנית, לא מסמנים שוב */
  function keyOf(meal,o,seen){ var lab=(o.querySelector('b')||{}).textContent||'', nth=seen[lab]=(seen[lab]||0)+1; return meal+'|'+lab+(nth>1?'#'+nth:''); }
  var _rmItem=renderMenu; renderMenu=function(){ var r=_rmItem.apply(this,arguments); try{ itemMarks(); }catch(e){} return r; };
  function itemMarks(){
    var pick=ls('aviel_pick_'+TODAY,{}), pl=ls('aviel_pickl_'+TODAY,{}), ate=ls('aviel_ate_'+TODAY,[]), hints=document.querySelectorAll('#menuBox .swaphint');
    hints.forEach(function(h,i){ if(i) h.remove(); else h.textContent='לוחצים על כל מאכל שאכלת והוא מסומן ב-✓. מחליפים אפשרות עם החצים.'; });
    document.querySelectorAll('#menuBox .meal:not(.mnote)').forEach(function(card){
      var h3=card.querySelector('h3'), btn=card.querySelector('.ate'); if(!h3||!btn) return; var meal=h3.textContent, seen={}, tot=0, done=0, keys=[];
      card.querySelectorAll('.opt').forEach(function(o){ var key=keyOf(meal,o,seen), cur=o.querySelector('.mcur');
        if(cur){ tot++; keys.push(key); if(!cur.querySelector('.mchk')) cur.insertAdjacentHTML('afterbegin','<span class="mchk" aria-hidden="true">✓</span>'); if(pick[key]!=null) done++; }
        else { tot++; var lk='O|'+key; o.classList.add('mitem'); o.classList.toggle('on',!!pl[lk]); if(pl[lk]) done++; o.onclick=function(){ tog(lk); }; } });
      card.querySelectorAll('p.plain').forEach(function(p,i){ var t=p.textContent.trim(); if(!t||/^ערכ/.test(t)||/^אם /.test(t)) return; tot++; var lk='L|'+meal+'|'+t; p.classList.add('mitem'); p.classList.toggle('on',!!pl[lk]); if(pl[lk]) done++; p.onclick=function(){ tog(lk); }; });
      var on=ate.indexOf(meal)>=0; try{ itemSync(meal,card,on); }catch(e){}
      btn.textContent=on?'✓ אכלתי הכל':(done&&tot?'אכלתי '+done+'/'+tot:'אכלתי הכל'); btn.classList.toggle('part',!on&&done>0);
      if(!btn.dataset.allw){ btn.dataset.allw=1; btn.addEventListener('click',function(){ var a=ls('aviel_ate_'+TODAY,[]); if(a.indexOf(meal)<0){ var p3=ls('aviel_pick_'+TODAY,{}), l3=ls('aviel_pickl_'+TODAY,{}); Object.keys(p3).forEach(function(k){ if(k.indexOf(meal+'|')===0) delete p3[k]; }); Object.keys(l3).forEach(function(k){ if(k.indexOf('|'+meal+'|')>0) delete l3[k]; }); lsSet('aviel_pick_'+TODAY,p3); lsSet('aviel_pickl_'+TODAY,l3); AUTOATE[TODAY+meal]=1; setTimeout(renderMenu,0); return; } /* ביטול "אכלתי הכל" — מנקה גם את הסימונים של המאכלים */ /* רץ אחרי ההחלפה: עכשיו "אכלתי" — מסמנים את כל המאכלים */ var p2=ls('aviel_pick_'+TODAY,{}), l2=ls('aviel_pickl_'+TODAY,{}); var sn={}; card.querySelectorAll('.opt').forEach(function(o){ var k=keyOf(meal,o,sn); if(o.querySelector('.mcur')){ if(p2[k]==null) p2[k]=(typeof MSEL!=='undefined'&&MSEL[k]!=null)?MSEL[k]:0; } else l2['O|'+k]=1; }); card.querySelectorAll('p.plain').forEach(function(p){ var t=p.textContent.trim(); if(t&&!/^ערכ/.test(t)&&!/^אם /.test(t)) l2['L|'+meal+'|'+t]=1; }); lsSet('aviel_pick_'+TODAY,p2); lsSet('aviel_pickl_'+TODAY,l2); setTimeout(renderMenu,0); }); }
      if(tot&&done===tot&&!on&&!AUTOATE[TODAY+meal]){ AUTOATE[TODAY+meal]=1; setTimeout(function(){ var b2=[].filter.call(document.querySelectorAll('#menuBox .ate'),function(x){ return x.dataset.meal===meal; })[0]; if(b2&&ls('aviel_ate_'+TODAY,[]).indexOf(meal)<0){ b2.click(); toast('סימנת הכל ב'+meal+'. נספר כ"אכלתי"'); } },0); }
    });
  }
  /* כל מאכל שמסומן נרשם ביומן בנפרד. כשהארוחה כולה מסומנת ("אכלתי הכל") — הרישומים הבודדים יורדים ונשארת רק הארוחה השלמה */
  var ITEM_BUSY={}, ITEM_FAIL={}; function itemResync(){ clearTimeout(itemResync.t); itemResync.t=setTimeout(function(){ if(Object.keys(ITEM_BUSY).length) return; var v=(document.querySelector('section[data-view]:not([hidden])')||{}).dataset; if(!v||v.view!=='menu') return; var y=window.scrollY; renderMenu(); window.scrollTo(0,y); },300); } /* מה שהשתנה בזמן שהשרת ענה — מתיישב אחרי התשובה */
  function fFind(q){ q=String(q||'').replace(/[‎‏]/g,'').replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim(); if(!q) return null; var F=(typeof FOODS!=='undefined'?FOODS:[]), al=function(f){ return [f[0]].concat(String(f[1]||'').split('|')); };
    var a=F.filter(function(f){ return al(f).indexOf(q)>=0; })[0]||F.filter(function(f){ return al(f).some(function(x){ return x&&q.indexOf(x)===0; }); }).sort(function(x,y){ return y[0].length-x[0].length; })[0];
    if(a) return {p:a[2],c:a[3],fat:a[4],u:+a[5]||100}; var v=typeof vFind==='function'?vFind(q):null; return v?{p:v.p,c:v.c,fat:v.fat,u:100,k100:v.k100}:null; }
  function itemVals(txt){ var parts=String(txt).replace(/\([^)]*\)/g,' ').split(/\s*\+\s*/), t={k:0,p:0,c:0,fat:0};
    for(var i=0;i<parts.length;i++){ var m=parts[i].trim().match(/^(\d+(?:[.,]\d+)?)\s*(גרם|ג׳|ג')?\s*(.*)$/), n=m?parseFloat(m[1].replace(',','.')):1, gr=!!(m&&m[2]), name=(m?m[3]:parts[i]).replace(/^(פרוסות|פרוסה|כפות|כף|יחידות|יח׳|גביע|גביעים|קופסת|קופסה|קופסאות|כוס|כוסות|מנת|מנה)\s+/,'').trim(), f=fFind(name); if(!f) return null;
      var g=gr?n:n*f.u, r=g/100; t.p+=f.p*r; t.c+=f.c*r; t.fat+=f.fat*r; t.k+=(f.k100?f.k100:(4*f.p+4*f.c+9*f.fat))*r; }
    return {k:Math.round(t.k),p:Math.round(t.p),c:Math.round(t.c),fat:Math.round(t.fat)}; }
  function itemSync(meal,card,on){ if(typeof FDAY==='undefined'||!FDAY||FDAY.d!==TODAY) return; var pick=ls('aviel_pick_'+TODAY,{}), pl=ls('aviel_pickl_'+TODAY,{}), want={}, seen={}, slot=/בוקר/.test(meal)?'בוקר':/צהר/.test(meal)?'צהריים':/ערב|לילה/.test(meal)?'ערב':'ביניים';
    if(!on){ card.querySelectorAll('.opt').forEach(function(o){ var key=keyOf(meal,o,seen), lis=o.querySelectorAll('li'); if(o.querySelector('.mcur')){ if(pick[key]!=null&&lis[pick[key]]) want[lis[pick[key]].textContent.replace(/^✓\s*/,'').trim()]=1; } else if(pl['O|'+key]) want[o.textContent.replace((o.querySelector('b')||{}).textContent||'','').replace(/^[:\s]+/,'').trim()]=1; });
      card.querySelectorAll('p.plain.on').forEach(function(p){ want[p.textContent.trim()]=1; }); }
    var tagEnd=' · '+meal, tk=function(t){ return String(t).slice(0,Math.max(10,80-tagEnd.length)).trim(); }, w2={}; Object.keys(want).forEach(function(t){ w2[tk(t)]=1; }); want=w2; var items=(FDAY.items||[]).filter(function(x){ return String(x.f).slice(-tagEnd.length)===tagEnd&&!x._p; }), have={}; items.forEach(function(x){ have[String(x.f).slice(0,-tagEnd.length)]=x; });
    Object.keys(have).forEach(function(t){ if(!want[t]&&!ITEM_BUSY[t+tagEnd]){ ITEM_BUSY[t+tagEnd]=1; var it=have[t]; api('fooddel',{row:it.row,f:it.f,d:FDAY.d}).then(function(r){ FDAY=r; if(typeof renderFood==='function') renderFood(); }).catch(function(){}).then(function(){ delete ITEM_BUSY[t+tagEnd]; itemResync(); }); } });
    Object.keys(want).forEach(function(t){ if(have[t]||ITEM_BUSY[t+tagEnd]||ITEM_FAIL[t+tagEnd]) return; var v=itemVals(t); if(!v){ var b=(P.menu.blocks||[]).filter(function(x){ return x.title===meal; })[0], mv=b&&mealVals(b), n=Math.max(1,card.querySelectorAll('.opt,p.plain.mitem').length); if(!mv) return; v={k:Math.round(mv.k/n),p:Math.round((mv.p||0)/n),c:Math.round((mv.c||0)/n),fat:Math.round((mv.fat||0)/n)}; } /* לא נמצא במאגר — חלק יחסי מערכי הארוחה */
      ITEM_BUSY[t+tagEnd]=1; api('food',{f:t+tagEnd,g:0,k:v.k,p:v.p,c:v.c,fat:v.fat,m:slot}).then(function(r){ FDAY=r; if(typeof renderFood==='function') renderFood(); toast('נרשם ביומן: '+v.k+' קק״ל'); }).catch(function(e){ var un=false; try{ un=untick(meal,card,t,tk); }catch(x){} if(!un) ITEM_FAIL[t+tagEnd]=1; toast('לא נשמר, אפשר לסמן שוב',1); }).then(function(){ delete ITEM_BUSY[t+tagEnd]; itemResync(); }); }); /* 29.11.26 (P19): לא נשאר מסומן כשלא נרשם */
  }
  function untick(meal,card,t,tk){ var pick=ls('aviel_pick_'+TODAY,{}), pl=ls('aviel_pickl_'+TODAY,{}), seen={}, hit=false, pre='L|'+meal+'|';
    card.querySelectorAll('.opt').forEach(function(o){ if(hit) return; var key=keyOf(meal,o,seen), lis=o.querySelectorAll('li');
      if(o.querySelector('.mcur')){ var i=pick[key]; if(i!=null&&lis[i]&&tk(lis[i].textContent.replace(/^✓\s*/,'').trim())===t){ delete pick[key]; hit=true; } }
      else if(pl['O|'+key]&&tk(o.textContent.replace((o.querySelector('b')||{}).textContent||'','').replace(/^[:\s]+/,'').trim())===t){ delete pl['O|'+key]; hit=true; } });
    if(!hit) Object.keys(pl).forEach(function(k){ if(!hit&&k.indexOf(pre)===0&&tk(k.slice(pre.length))===t){ delete pl[k]; hit=true; } });
    if(hit){ lsSet('aviel_pick_'+TODAY,pick); lsSet('aviel_pickl_'+TODAY,pl); } return hit; }
  function tog(lk){ var l2=ls('aviel_pickl_'+TODAY,{}); if(l2[lk]) delete l2[lk]; else l2[lk]=1; lsSet('aviel_pickl_'+TODAY,l2); var y=window.scrollY; renderMenu(); window.scrollTo(0,y); }
})();

/* ===== 2.11.26 (אביאל, לפי AutoFit): מה שאכלת בולט בירוק, ופס "נשאר להיום" בראש התפריט — חלבון/פחמימה/שומן בגרמים לפי מה שנרשם ביומן ===== */
(function(){
  var st=document.createElement('style'); st.textContent=
    '.mcur.picked{background:rgba(52,199,123,.13)!important;box-shadow:inset 0 0 0 1.5px var(--good)!important}.mcur.picked .mchk{background:var(--good)!important;border-color:var(--good)!important;color:#fff!important}.mcur.picked small{color:var(--good)!important;font-weight:700}'+
    '.mitem{padding-block:8px!important;padding-inline-end:10px!important;margin:4px 0!important}.mitem.on{background:rgba(52,199,123,.10);box-shadow:inset 0 0 0 1px rgba(52,199,123,.45);color:var(--text)!important}.mitem.on::before{background:var(--good)!important;border-color:var(--good)!important;color:#fff!important}'+
    '.meal.alldone{box-shadow:inset 0 0 0 1.5px rgba(52,199,123,.55)}.meal.alldone .ate{background:var(--good)!important;color:#fff!important;border-color:var(--good)!important}'+
    '.mleft{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:2px 0 10px}.mleft div{text-align:center;padding:10px 4px 8px;border-radius:14px;background:var(--panel2)}.mleft b{display:block;font-size:26px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums}.mleft b small{font-size:12px;font-weight:600;color:var(--mute);margin-inline-start:2px}.mleft span{display:block;font-size:12px;color:var(--mute);margin-top:4px}.mleft i{display:block;height:3px;border-radius:2px;margin:6px auto 0;width:60%}.mleft .over b{color:#e5675f}.mlefth{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}.mlefth b{font-size:15px}.mlefth span{font-size:12.5px;color:var(--mute)}';
  document.head.appendChild(st);
  function dayTarget(){ var M=P&&P.menu, t={k:0,p:0,c:0,fat:0}, n=0; if(!M||!M.blocks) return null; M.blocks.forEach(function(b){ if(!b.title||/לפני אימון|חופשי/.test(b.title)) return; var v=typeof mealVals==='function'?mealVals(b):null; if(v){ n++; t.k+=v.k||0; t.p+=v.p||0; t.c+=v.c||0; t.fat+=v.fat||0; } }); return n?t:null; }
  function eatenToday(){ var t={k:0,p:0,c:0,fat:0}; ((typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY&&FDAY.items)||[]).forEach(function(x){ if(x.m==='חופשי') return; t.k+=+x.k||0; t.p+=+x.p||0; t.c+=+x.c||0; t.fat+=+(x.fat!=null?x.fat:x.f_)||0; }); return t; }
  function leftCard(){ var box=document.getElementById('menuBox'); if(!box) return; var T=dayTarget(); var old=document.getElementById('mLeft'); if(old) old.remove(); if(!T) return;
    var E=eatenToday(), cell=function(lab,key,col){ var left=Math.round(T[key]-E[key]); return '<div class="'+(left<0?'over':'')+'"><b>'+Math.abs(left)+'<small>ג׳</small></b><span>'+(left<0?lab+' מעל':lab)+'</span><i style="background:'+col+'"></i></div>'; };
    var first=box.querySelector('.card'), cnt=''; if(first&&/ארוחות היום/.test(first.textContent)){ var nb=first.querySelector('b.num'); cnt=nb?nb.textContent:''; first.style.display='none'; } /* כרטיס "ארוחות היום" נכנס לפס */
    var h='<div class="card" id="mLeft"><div class="mlefth"><b>נשאר להיום</b><span>'+(cnt?cnt+' ארוחות · ':'')+(E.k?'אכלת '+Math.round(E.k)+' מתוך כ-'+Math.round(T.k)+' קק״ל':'מסמנים מה אכלת והמספרים יורדים')+'</span></div><div class="mleft">'+cell('חלבון','p','#5b9be0')+cell('פחמימה','c','#d9a347')+cell('שומן','fat','#c46b9e')+'</div></div>';
    if(first) first.insertAdjacentHTML('afterend',h); else box.insertAdjacentHTML('afterbegin',h);
    var ate=ls('aviel_ate_'+TODAY,[]); box.querySelectorAll('.meal').forEach(function(card){ var h3=card.querySelector('h3'); card.classList.toggle('alldone',!!(h3&&ate.indexOf(h3.textContent)>=0)); }); }
  var _rmLeft=renderMenu; renderMenu=function(){ var r=_rmLeft.apply(this,arguments); try{ leftCard(); }catch(e){} return r; };
  if(typeof renderFood==='function'){ var _rfLeft=renderFood; renderFood=function(){ var r=_rfLeft.apply(this,arguments); try{ if(document.getElementById('mLeft')) leftCard(); }catch(e){} return r; }; } /* היומן התעדכן (סימון נרשם) → הפס מתעדכן */
})();

/* ===== 2.11.26 (אביאל: "שהעיצוב יהיה יותר יפה"): כרטיס ארוחה נקי — קלוריות בכותרת, ערכים כשבבים, תוויות קצרות, הערות שקטות ===== */
(function(){
  var st=document.createElement('style'); st.textContent=
    '#menuBox .meal{padding:18px 16px 14px!important}#menuBox .mealhead{margin-bottom:12px}#menuBox .mealhead h3{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}'+
    '.mkc{font-family:var(--f-body,inherit);font-size:13px;font-weight:600;color:var(--mute);font-variant-numeric:tabular-nums}'+
    '#menuBox .opt{margin:12px 0 4px}#menuBox .opt>b{font-size:12.5px!important;letter-spacing:.2px;color:var(--gold)!important;margin-bottom:8px!important;font-weight:700}'+
    '#menuBox .mcar{grid-template-columns:34px 1fr 34px!important;gap:8px!important}#menuBox .mcar .swarr{width:34px!important;height:34px!important;opacity:.85}'+
    '#menuBox .mcur{min-height:64px;justify-content:center;border-radius:16px!important;font-size:16px!important;line-height:1.35}#menuBox .mcur small{font-size:12px!important;font-weight:500;color:var(--mute)}'+
    '#menuBox .mall{font-size:12px!important;text-decoration:none!important;color:var(--mute)!important;opacity:.8;padding-top:8px!important}#menuBox .mall::after{content:" ›"}'+
    '#menuBox .swaphint{font-size:12px;color:var(--mute);margin:10px 0 2px;opacity:.85}'+
    '.mvals{display:flex;gap:6px;flex-wrap:wrap;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}.mvals span{font-size:12.5px;padding:5px 10px;border-radius:999px;background:var(--panel2);color:var(--text);font-variant-numeric:tabular-nums}.mvals span b{font-weight:700}.mvals .k{background:transparent;box-shadow:inset 0 0 0 1px var(--line);color:var(--mute)}'+
    '.mvals i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-inline-end:5px;vertical-align:1px}'+
    '#menuBox p.plain.mquiet{font-size:13px;color:var(--mute);margin:6px 0 0}'+
    '.opt.hasgal .mcar,.opt.hasgal .mall,.opt.hasgal ul,.opt.hasgal .swaphint{display:none!important}'+
    '.mgal{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 8px;margin:0 -16px;padding-inline:16px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.mgal::-webkit-scrollbar{display:none}'+
    '.mgc{flex:0 0 72%;scroll-snap-align:center;position:relative;text-align:start;display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-height:92px;padding:14px 14px 12px;border-radius:18px;border:0;background:var(--panel2);color:var(--text);box-shadow:inset 0 0 0 1px var(--line);font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
    '.mgc .mgt{font-size:16px;font-weight:600;line-height:1.35;padding-inline-end:26px}.mgc small{font-size:12px;color:var(--mute)}'+
    '.mgc .mgk{position:absolute;inset-inline-end:12px;top:12px;width:20px;height:20px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--gold-d,#8a6d35);display:flex;align-items:center;justify-content:center;font-size:12px;color:transparent}'+
    '.mgc.on{background:rgba(52,199,123,.13);box-shadow:inset 0 0 0 1.5px var(--good)}.mgc.on .mgk{background:var(--good);box-shadow:none;color:#fff}.mgc.on small{color:var(--good);font-weight:700}'+
    '.mgalhint{font-size:12px;color:var(--mute);margin-top:4px;opacity:.85}';
  document.head.appendChild(st);
  function gallery(card){ var meal=(card.querySelector('h3')||{}).textContent||'', seen={}, pick=ls('aviel_pick_'+TODAY,{}), hinted=document.querySelector('#menuBox .mgalhint');
    card.querySelectorAll('.opt').forEach(function(o){ var lab=(o.querySelector('b')||{}).textContent||'', nth=seen[lab]=(seen[lab]||0)+1, key=meal+'|'+lab+(nth>1?'#'+nth:''), lis=o.querySelectorAll('li'); if(!o.classList.contains('car')||lis.length<2) return;
      var txt=[].map.call(lis,function(li){ return li.textContent.replace(/^✓\s*/,'').trim(); }), on=pick[key], cur=(typeof MSEL!=='undefined'&&MSEL[key]!=null)?MSEL[key]:0;
      var g=document.createElement('div'); g.className='mgal'; g.innerHTML=txt.map(function(t,i){ return '<button type="button" class="mgc'+(on===i?' on':'')+'" data-i="'+i+'"><span class="mgk" aria-hidden="true">✓</span><span class="mgt">'+esc(t)+'</span><small>'+(on===i?'אכלתי':(i+1)+' מתוך '+txt.length)+'</small></button>'; }).join('');
      o.appendChild(g); o.classList.add('hasgal');
      g.querySelectorAll('.mgc').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.i, p2=ls('aviel_pick_'+TODAY,{}), L=ls('aviel_menu_learn',{}); if(p2[key]===i) delete p2[key]; else { p2[key]=i; L[key]=L[key]||{}; L[key][txt[i]]=(L[key][txt[i]]||0)+1; lsSet('aviel_menu_learn',L); } lsSet('aviel_pick_'+TODAY,p2); if(typeof MSEL!=='undefined') MSEL[key]=i; var y=window.scrollY; renderMenu(); window.scrollTo(0,y); }; });
      var tgt=g.children[on!=null?on:cur]; if(tgt) requestAnimationFrame(function(){ g.scrollLeft=tgt.offsetLeft-(g.clientWidth-tgt.offsetWidth)/2; });
      if(!hinted){ o.insertAdjacentHTML('beforeend','<div class="mgalhint">מחליקים לצדדים כדי לראות אפשרויות, ולוחצים על מה שאכלת</div>'); hinted=1; } }); }
  function polish(){ var M=P&&P.menu; document.querySelectorAll('#menuBox .meal').forEach(function(card){ try{ gallery(card); }catch(e){}
      card.querySelectorAll('.opt>b').forEach(function(b){ var t=b.textContent.replace(/\s*[–-]\s*לבחור\s*1\s*:?\s*$/,'').replace(/^לבחור 1\s*:?$/,'לבחור אחד').replace(/:$/,''); if(t!==b.textContent) b.textContent=t; });
      card.querySelectorAll('p.plain').forEach(function(p){ var t=p.textContent.trim();
        var m=t.match(/^(ערכים ממוצעים|ערכי הארוחה)[^:]*:\s*(.*)$/); if(m){ var g=function(re){ var x=m[2].match(re); return x?Math.round(+x[1].replace(/,/g,'')):null; }, k=g(/([\d.,]+)\s*קלוריות/), pr=g(/([\d.,]+)\s*גרם חלבון/), c=g(/([\d.,]+)\s*גרם פחמימ/), f=g(/([\d.,]+)\s*גרם שומן/);
          var d=document.createElement('div'); d.className='mvals'; d.innerHTML=(k!=null?'<span class="k">כ-<b>'+k+'</b> קק״ל</span>':'')+(pr!=null?'<span><i style="background:#5b9be0"></i>חלבון <b>'+pr+'</b></span>':'')+(c!=null?'<span><i style="background:#d9a347"></i>פחמימה <b>'+c+'</b></span>':'')+(f!=null?'<span><i style="background:#c46b9e"></i>שומן <b>'+f+'</b></span>':''); p.replaceWith(d);
          var h3=card.querySelector('.mealhead h3'); if(h3&&k!=null&&!h3.querySelector('.mkc')) h3.insertAdjacentHTML('beforeend','<span class="mkc">'+k+' קק״ל</span>'); return; }
        if(!p.classList.contains('mitem')&&!p.querySelector('b')) p.classList.add('mquiet'); });
    }); }
  var _rmPol=renderMenu; renderMenu=function(){ var r=_rmPol.apply(this,arguments); try{ polish(); }catch(e){} return r; };
})();

/* ===== 2.11.26 (אביאל: "גם ביומן פחות רעש"): יומן נקי — בלי טקסט הסבר, כפתורים קטנים בשורה אחת, ארוחה ריקה בשורה אחת ===== */
(function(){
  var st=document.createElement('style'); st.textContent=
    'section[data-view="food"]>.sub{display:none}'+
    '#fTot .mac .sub{font-size:12px}#eatHelp{margin-top:6px}#eatHelp .linkbtn{font-size:13px;padding:6px 12px;border-radius:999px;background:var(--panel2);text-decoration:none}'+
    '.fsearch #flOpen,.fsearch #rcOpen{display:inline-flex!important;width:auto!important;margin:8px 0 0!important;margin-inline-end:6px!important;padding:6px 12px!important;border-radius:999px!important;font-size:13px!important;background:transparent!important;box-shadow:inset 0 0 0 1px var(--line);color:var(--mute)!important}'+
    '.ftiles{display:grid!important;grid-template-columns:1fr 1fr;gap:8px!important;margin-top:12px!important}.ftiles .ftile{flex-direction:row!important;align-items:center!important;gap:8px!important;min-height:0!important;padding:10px 12px!important;border-radius:14px!important;text-align:start}.ftiles .ftile small{display:none!important}.ftiles .ftile b{font-size:14px}.ftiles .fti{width:30px!important;height:30px!important;flex:none}.ftiles .fti svg{width:16px;height:16px}'+
    '#fItems .fmeal.fempty{display:flex;align-items:center;justify-content:space-between;padding-block:10px!important}#fItems .fmeal.fempty .fmh{margin:0!important}#fItems .fmeal.fempty .fmh b{font-weight:600;color:var(--mute)}#fItems .fmeal.fempty .fmadd{margin:0!important;padding:4px 10px!important;font-size:13px!important;border-radius:999px}';
  document.head.appendChild(st);
  function tidyFood(){ document.querySelectorAll('#fTot .mac .sub').forEach(function(s){ s.textContent=s.textContent.replace(/\s*·\s*נשאר$/,''); });
    document.querySelectorAll('#fItems .fmeal').forEach(function(f){ var kids=[].filter.call(f.children,function(c){ return !c.classList.contains('fmh')&&!c.classList.contains('fmadd'); }); var empty=!kids.length; f.classList.toggle('fempty',empty); var a=f.querySelector('.fmadd'); if(a&&empty) a.textContent='+ הוספה'; });
    var fo=document.getElementById('flOpen'), ro=document.getElementById('rcOpen'); if(fo&&ro&&!fo.parentElement.classList.contains('frow')){ var w=document.createElement('div'); w.className='frow'; w.style.cssText='display:flex;gap:6px;flex-wrap:wrap'; fo.parentNode.insertBefore(w,fo); w.appendChild(fo); w.appendChild(ro); } /* שני הכפתורים בשורה אחת */
    var mh=document.querySelector('#fTot .mac'); if(mh&&!document.getElementById('macLeftH')) mh.insertAdjacentHTML('beforebegin','<div id="macLeftH" class="sub" style="font-size:12px;margin:10px 0 -4px">נשאר להיום</div>'); }
  if(typeof renderFood==='function'){ var _rfT=renderFood; renderFood=function(){ var r=_rfT.apply(this,arguments); try{ tidyFood(); }catch(e){} return r; }; }
})();

/* ===== 2.11.26 (אביאל): בקשת החלפה — המתאמן מבקש להחליף מאכל, אביאל מאשר בוואטסאפ, התפריט מתעדכן ===== */
(function(){
  var st=document.createElement('style'); st.textContent='.swreq{display:inline-block;margin-top:6px;font-size:12px;color:var(--mute);background:none;border:0;padding:4px 0;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.swpend{margin-top:6px;font-size:12px;color:var(--gold)}'+
    '.swsh h2{font-size:20px;margin:0 0 4px}.swsh .chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 12px}.swsh .chips button{padding:7px 12px;border-radius:999px;font-size:14px;background:var(--panel2);color:var(--text);border:0;box-shadow:inset 0 0 0 1px var(--line)}.swsh .chips button.on{background:var(--gold);color:#111;box-shadow:none}.swsh label{display:block;font-size:13px;color:var(--mute);margin-top:6px}.swsh textarea{width:100%;min-height:60px;margin-top:6px;font-size:16px}';
  document.head.appendChild(st);
  function pend(){ var o=ls('aviel_swq',{}), n=Date.now(), ch=false; Object.keys(o).forEach(function(k){ if(n-o[k].at>4*864e5){ delete o[k]; ch=true; } }); if(ch) lsSet('aviel_swq',o); return o; }
  function sheet(meal,label,opts,cur,key){ var s=document.createElement('div'); s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true'); var sel=Math.max(0,cur), why='';
    var draw=function(){ s.innerHTML='<div class="sheet-in swsh"><h2>בקשת החלפה</h2><div class="sub">'+esc(meal)+'. אביאל יקבל את הבקשה ויאשר תחליף בערכים דומים.</div><label>מה להחליף</label><div class="chips" id="swI">'+opts.map(function(t,i){ return '<button type="button" data-i="'+i+'" class="'+(i===sel?'on':'')+'">'+esc(t)+'</button>'; }).join('')+'</div><label>למה</label><div class="chips" id="swW">'+['לא אוהב/ת','אין לי בבית','לא מתאים לי','סתם רוצה גיוון'].map(function(t){ return '<button type="button" class="'+(t===why?'on':'')+'">'+t+'</button>'; }).join('')+'</div><label>מה היית רוצה במקום? (לא חובה)</label><textarea id="swT" placeholder="למשל: משהו בלי חלב, או טונה"></textarea><button type="button" id="swGo" style="width:100%;margin-top:12px">שליחה לאביאל</button><button type="button" class="ghost" id="swX" style="width:100%;margin-top:8px">ביטול</button></div>';
      s.querySelectorAll('#swI button').forEach(function(b){ b.onclick=function(){ sel=+b.dataset.i; var t=s.querySelector('#swT').value; draw(); s.querySelector('#swT').value=t; }; });
      s.querySelectorAll('#swW button').forEach(function(b){ b.onclick=function(){ why=b.textContent; var t=s.querySelector('#swT').value; draw(); s.querySelector('#swT').value=t; }; });
      s.querySelector('#swX').onclick=function(){ s.remove(); };
      s.querySelector('#swGo').onclick=function(){ var bt=this; bt.disabled=true; bt.textContent='שולח…'; api('swapreq',{meal:meal,label:label,item:opts[sel],reason:why,want:s.querySelector('#swT').value.trim()}).then(function(r){ var o=pend(); o[key]={item:opts[sel],alt:r&&r.alt||'',at:Date.now()}; lsSet('aviel_swq',o); s.remove(); toast('נשלח לאביאל. תקבל/י התראה כשהוא מאשר'); var y=window.scrollY; renderMenu(); window.scrollTo(0,y); }).catch(function(e){ bt.disabled=false; bt.textContent='שליחה לאביאל'; toast(e.message||'לא נשלח, נסו שוב',1); }); }; };
    draw(); document.body.appendChild(s); s.addEventListener('click',function(e){ if(e.target===s) s.remove(); }); }
  function addReq(){ var P0=pend(), M=P&&P.menu; document.querySelectorAll('#menuBox .meal:not(.mnote)').forEach(function(card){ var meal=(card.querySelector('h3')||{}).firstChild; meal=meal?String(meal.textContent||'').trim():''; if(!meal) return; var seen={};
      card.querySelectorAll('.opt.hasgal').forEach(function(o){ var lab=(o.querySelector('b')||{}).textContent||'', nth=seen[lab]=(seen[lab]||0)+1, key='sw|'+meal+'|'+lab+'|'+nth; if(o.querySelector('.swreq,.swpend')) return; var lis=[].map.call(o.querySelectorAll('li'),function(li){ return li.textContent.replace(/^✓\s*/,'').trim(); }); if(!lis.length) return;
        var p=P0[key]; if(p&&lis.indexOf(p.item)>=0){ o.insertAdjacentHTML('beforeend','<div class="swpend">נשלחה בקשה להחליף את "'+esc(p.item)+'". ממתין לאישור של אביאל</div>'); return; }
        if(p){ delete P0[key]; lsSet('aviel_swq',P0); } /* המאכל כבר לא בתפריט → אביאל אישר */
        var g=o.querySelector('.mgal'), cur=0; if(g){ var on=g.querySelector('.mgc.on'); if(on) cur=+on.dataset.i; }
        var b=document.createElement('button'); b.type='button'; b.className='swreq'; b.textContent='לבקש החלפה'; b.onclick=function(){ sheet(meal,lab,lis,cur,key); }; o.appendChild(b); }); }); }
  var _rmSw=renderMenu; renderMenu=function(){ var r=_rmSw.apply(this,arguments); try{ addReq(); }catch(e){} return r; };
})();

/* ===== 2.11.26: "סגרת את היום" — כל הארוחות סומנו → מסך חגיגה פעם ביום + תמונה לסטורי (שחור-זהב, כמו הכרטיס השבועי) ===== */
(function(){
  var st=document.createElement('style'); st.textContent='.dclose{display:flex;align-items:center;justify-content:space-between;gap:10px;background:rgba(52,199,123,.10);box-shadow:inset 0 0 0 1px rgba(52,199,123,.45)}.dclose b{font-size:15px}.dclose .sub{font-size:12.5px}.dclose button{flex:none;padding:8px 14px;border-radius:999px;font-size:13px}'+
    '.dcsh{text-align:center}.dcsh .big{font-family:var(--f-display,inherit);font-size:30px;font-weight:700;margin:6px 0 2px}.dcsh .ring{width:86px;height:86px;border-radius:50%;margin:4px auto 10px;display:flex;align-items:center;justify-content:center;background:var(--good);color:#fff;font-size:42px;font-weight:800}.dcsh .row3{display:flex;justify-content:center;gap:18px;margin:12px 0 14px}.dcsh .row3 b{display:block;font-size:22px}.dcsh .row3 span{font-size:12px;color:var(--mute)}';
  document.head.appendChild(st);
  function ymd(d){ return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function streak(){ return dcCount(); } /* 29.11.26 (P12): סך הימים המלאים, לא רצף */
  function meals(){ return [].filter.call(document.querySelectorAll('#menuBox .meal:not(.mnote)'),function(c){ var h=c.querySelector('h3'), t=h&&h.firstChild?String(h.firstChild.textContent).trim():''; return t&&!/לפני אימון|חופשי/.test(t); }).map(function(c){ return String(c.querySelector('h3').firstChild.textContent).trim(); }); }
  function stats(){ var p=0,k=0; ((typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY&&FDAY.items)||[]).forEach(function(x){ p+=+x.p||0; k+=+x.k||0; }); return {p:Math.round(p),k:Math.round(k),n:meals().length,s:streak()}; }
  function canvas(){ var o=stats(), c=document.createElement('canvas'); c.width=1080; c.height=1920; var x=c.getContext('2d'), W=1080, G='#d6b066', IV='#f3ede2', MU='#a59c8d', serif="'Frank Ruhl Libre', Georgia, serif", sans="'Assistant', Arial, sans-serif";
    x.fillStyle='#0e0d0b'; x.fillRect(0,0,W,1920); x.strokeStyle='rgba(214,176,102,.55)'; x.lineWidth=3; x.strokeRect(54,54,W-108,1920-108); x.direction='rtl'; x.textAlign='center';
    x.fillStyle=G; x.font='800 46px '+sans; x.save(); x.direction='ltr'; x.fillText('A V I E L   A M I R A',W/2,190); x.restore();
    x.beginPath(); x.arc(W/2,560,190,0,Math.PI*2); x.strokeStyle=G; x.lineWidth=14; x.stroke(); x.strokeStyle=G; x.lineWidth=22; x.lineCap='round'; x.lineJoin='round'; x.beginPath(); x.moveTo(W/2-80,565); x.lineTo(W/2-18,628); x.lineTo(W/2+92,492); x.stroke();
    x.fillStyle=IV; x.font='700 104px '+serif; x.fillText('סגרתי את היום',W/2,930);
    x.fillStyle=MU; x.font='600 44px '+sans; x.fillText(o.n+' מתוך '+o.n+' ארוחות לפי התפריט',W/2,1020);
    var cells=[[o.s>1?o.s:'1',o.s>1?'ימים מלאים':'יום ראשון']].concat(o.p?[[o.p+'','גרם חלבון']]:[]), cx=cells.length>1?[W/2+190,W/2-190]:[W/2];
    cells.forEach(function(cl,i){ x.fillStyle=G; x.font='800 120px '+sans; x.fillText(String(cl[0]),cx[i],1270); x.fillStyle=MU; x.font='600 40px '+sans; x.fillText(cl[1],cx[i],1335); });
    x.fillStyle=IV; x.font='600 46px '+sans; x.fillText('בלי קיצורי דרך. יום אחרי יום',W/2,1560);
    x.fillStyle=G; x.font='700 44px '+sans; x.save(); x.direction='ltr'; x.fillText('@avielife1',W/2,1760); x.restore(); return c; }
  function sheet(){ var o=stats(), s=document.createElement('div'); s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true');
    s.innerHTML='<div class="sheet-in dcsh"><div class="ring" aria-hidden="true">✓</div><div class="big">סגרת את היום</div><div class="sub">כל הארוחות לפי התפריט. ככה בונים תוצאה.</div><div class="row3"><div><b>'+o.n+'/'+o.n+'</b><span>ארוחות</span></div>'+(o.p?'<div><b>'+o.p+'</b><span>גרם חלבון</span></div>':'')+'<div><b>'+(o.s||1)+'</b><span>'+((o.s||1)>1?'ימים מלאים':'יום מלא ראשון')+'</span></div></div><button type="button" id="dcShare" style="width:100%">שיתוף לסטורי</button><button type="button" class="ghost" id="dcX" style="width:100%;margin-top:8px">סגירה</button></div>';
    document.body.appendChild(s); s.querySelector('#dcX').onclick=function(){ s.remove(); }; s.addEventListener('click',function(e){ if(e.target===s) s.remove(); }); s.querySelector('#dcShare').onclick=function(){ shareStory(this,{canvas:canvas}); }; }
  function check(){ var box=document.getElementById('menuBox'); if(!box) return; var M=meals(), ate=ls('aviel_ate_'+TODAY,[]), all=M.length>0&&M.every(function(t){ return ate.indexOf(t)>=0; }), was=ls('aviel_dayclosed_'+TODAY,0);
    var old=document.getElementById('dClose'); if(old) old.remove();
    if(!all){ if(was) lsSet('aviel_dayclosed_'+TODAY,0); return; }
    lsSet('aviel_dayclosed_'+TODAY,1); var sk=streak(); var h='<div class="card dclose" id="dClose"><div><b>סגרת את היום</b><div class="sub">'+(sk>1?'יום מלא מספר '+sk:'כל הארוחות לפי התפריט')+'</div></div><button type="button">שיתוף לסטורי</button></div>';
    var left=document.getElementById('mLeft'); if(left) left.insertAdjacentHTML('beforebegin',h); else box.insertAdjacentHTML('afterbegin',h); document.querySelector('#dClose button').onclick=function(){ shareStory(this,{canvas:canvas}); };
    if(!was&&!ls('aviel_dcshown_'+TODAY,0)){ lsSet('aviel_dcshown_'+TODAY,1); setTimeout(sheet,500); } }
  var _rmDc=renderMenu; renderMenu=function(){ var r=_rmDc.apply(this,arguments); try{ check(); }catch(e){} return r; };
  window.__dcCanvas=canvas;
})();

/* ===== 2.11.26: "סגרת את היום" גם למתאמני יומן — ביעד הקלוריות (90%-105%) + יעד הצעדים ===== */
(function(){
  function ymd(d){ return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function streak(){ return dcCount(); } /* 29.11.26 (P12): סך הימים המלאים, לא רצף */
  function stat(){ var T=(typeof targets==='function'?targets():{})['קלוריות']||0, k=0, p=0, it=((typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY&&FDAY.items)||[]); it.forEach(function(x){ k+=+x.k||0; p+=+x.p||0; });
    var wk=(D&&D.week)||[], tw=wk.filter(function(x){ return x.d===TODAY; })[0], st=tw&&+tw.steps||0, sg=+(D&&D.stepsGoal)||8000; return {T:T,k:Math.round(k),p:Math.round(p),n:it.length,st:st,sg:sg}; }
  function canvas(){ var o=stat(), s=streak()||1, c=document.createElement('canvas'); c.width=1080; c.height=1920; var x=c.getContext('2d'), W=1080, G='#d6b066', IV='#f3ede2', MU='#a59c8d', serif="'Frank Ruhl Libre', Georgia, serif", sans="'Assistant', Arial, sans-serif";
    x.fillStyle='#0e0d0b'; x.fillRect(0,0,W,1920); x.strokeStyle='rgba(214,176,102,.55)'; x.lineWidth=3; x.strokeRect(54,54,W-108,1920-108); x.direction='rtl'; x.textAlign='center';
    x.fillStyle=G; x.font='800 46px '+sans; x.save(); x.direction='ltr'; x.fillText('A V I E L   A M I R A',W/2,190); x.restore();
    x.beginPath(); x.arc(W/2,560,190,0,Math.PI*2); x.strokeStyle=G; x.lineWidth=14; x.stroke(); x.lineWidth=22; x.lineCap='round'; x.lineJoin='round'; x.beginPath(); x.moveTo(W/2-80,565); x.lineTo(W/2-18,628); x.lineTo(W/2+92,492); x.stroke();
    x.fillStyle=IV; x.font='700 104px '+serif; x.fillText('סגרתי את היום',W/2,930); x.fillStyle=MU; x.font='600 44px '+sans; x.fillText('ביעד הקלוריות וביעד הצעדים',W/2,1020);
    [[o.st.toLocaleString('he-IL'),'צעדים'],[String(s),s>1?'ימים מלאים':'יום ראשון']].forEach(function(cl,i){ var cx=i?W/2-200:W/2+200; x.fillStyle=G; x.font='800 104px '+sans; x.fillText(cl[0],cx,1270); x.fillStyle=MU; x.font='600 40px '+sans; x.fillText(cl[1],cx,1335); });
    x.fillStyle=IV; x.font='600 46px '+sans; x.fillText('בלי קיצורי דרך. יום אחרי יום',W/2,1560); x.fillStyle=G; x.font='700 44px '+sans; x.save(); x.direction='ltr'; x.fillText('@avielife1',W/2,1760); x.restore(); return c; }
  function sheet(){ var o=stat(), sk=streak()||1, s=document.createElement('div'); s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true');
    s.innerHTML='<div class="sheet-in dcsh"><div class="ring" aria-hidden="true">✓</div><div class="big">סגרת את היום</div><div class="sub">ביעד הקלוריות וביעד הצעדים. ככה בונים תוצאה.</div><div class="row3"><div><b>'+o.k.toLocaleString('he-IL')+'</b><span>קק״ל מתוך '+Math.round(o.T).toLocaleString('he-IL')+'</span></div><div><b>'+o.st.toLocaleString('he-IL')+'</b><span>צעדים</span></div><div><b>'+sk+'</b><span>'+(sk>1?'ימים מלאים':'יום מלא ראשון')+'</span></div></div><button type="button" id="dcShare2" style="width:100%">שיתוף לסטורי</button><button type="button" class="ghost" id="dcX2" style="width:100%;margin-top:8px">סגירה</button></div>';
    document.body.appendChild(s); s.querySelector('#dcX2').onclick=function(){ s.remove(); }; s.addEventListener('click',function(e){ if(e.target===s) s.remove(); }); s.querySelector('#dcShare2').onclick=function(){ shareStory(this,{canvas:canvas}); }; }
  function check(){ var mm=P&&P.mode, hasMenu=!!(P&&P.menu&&P.menu.blocks&&P.menu.blocks.length); if(mm==='תפריט'||(mm!=='ערכים'&&hasMenu)) return; /* מתאמני תפריט — לפי סימון הארוחות */
    var top=document.getElementById('fTot'); if(!top) return; var o=stat(), ok=o.T>0&&o.n>=3&&o.k>=o.T*0.9&&o.k<=o.T*1.05&&o.st>=o.sg, old=document.getElementById('dClose2'); if(old) old.remove();
    if(!ok) return; var was=ls('aviel_dayclosed_'+TODAY,0); lsSet('aviel_dayclosed_'+TODAY,1); var sk=streak();
    top.insertAdjacentHTML('beforebegin','<div class="card dclose" id="dClose2"><div><b>סגרת את היום</b><div class="sub">'+(sk>1?'יום מלא מספר '+sk:'ביעד הקלוריות והצעדים')+'</div></div><button type="button">שיתוף לסטורי</button></div>'); document.querySelector('#dClose2 button').onclick=function(){ shareStory(this,{canvas:canvas}); };
    if(!was&&!ls('aviel_dcshown_'+TODAY,0)){ lsSet('aviel_dcshown_'+TODAY,1); setTimeout(sheet,600); } }
  if(typeof renderFood==='function'){ var _rfDc=renderFood; renderFood=function(){ var r=_rfDc.apply(this,arguments); try{ check(); }catch(e){} return r; }; }
})();

/* ===== 2.11.26 (אביאל): סרטון "החודש שלי" — 10 שניות, שחור-זהב, נוצר בטלפון (canvas + MediaRecorder) ומוכן לסטורי ===== */
(function(){
  var MON=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
  function ymd(d){ return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function data(){ var w=((D&&D.weekly)||[]).filter(function(x){ return +x>0; }).slice(-6), cut=new Date(); cut.setDate(cut.getDate()-30); var ck=ymd(cut), days={};
    Object.keys((P&&P.lifts)||{}).forEach(function(k){ ((P.lifts[k]||{}).hist||[]).forEach(function(h){ if(h.d&&h.d>=ck) days[h.d]=1; }); });
    var closed=0, d=new Date(); for(var i=0;i<30;i++){ if(ls('aviel_dayclosed_'+ymd(d),0)) closed++; d.setDate(d.getDate()-1); }
    var diff=w.length>1?Math.round((w[w.length-1]-w[0])*10)/10:0; return {w:w, diff:diff, train:Object.keys(days).length, closed:closed, first:(D&&D.first)||'', goal:(D&&D.goal)||''}; }
  function ease(t){ return t<0?0:t>1?1:1-Math.pow(1-t,3); }
  function frame(x,o,t){ var W=1080,H=1920,G='#d6b066',IV='#f3ede2',MU='#a59c8d',serif="'Frank Ruhl Libre', Georgia, serif",sans="'Assistant', Arial, sans-serif", now=new Date();
    x.fillStyle='#0e0d0b'; x.fillRect(0,0,W,H); x.strokeStyle='rgba(214,176,102,.55)'; x.lineWidth=3; x.strokeRect(54,54,W-108,H-108); x.direction='rtl'; x.textAlign='center';
    var a1=ease(t/0.8); x.globalAlpha=a1; x.fillStyle=G; x.font='800 46px '+sans; x.save(); x.direction='ltr'; x.fillText('A V I E L   A M I R A',W/2,190); x.restore();
    x.fillStyle=IV; x.font='700 92px '+serif; x.fillText('החודש שלי',W/2,330); x.fillStyle=MU; x.font='600 46px '+sans; x.fillText(MON[now.getMonth()]+' '+now.getFullYear(),W/2,405); x.globalAlpha=1;
    if(o.w.length>1&&t>1.6){ var p=ease((t-1.6)/2.6), gx=150, gw=W-300, gy=560, gh=420, mn=Math.min.apply(null,o.w)-0.3, mx=Math.max.apply(null,o.w)+0.3, n=o.w.length;
      var pt=function(i){ return [gx+(i/(n-1))*gw, gy+gh-((o.w[i]-mn)/(mx-mn))*gh]; }; /* 3.11.26 אביאל: הזמן משמאל לימין, האחרון מימין — כמו כל הגרפים */
      x.strokeStyle='rgba(214,176,102,.18)'; x.lineWidth=2; for(var g=0;g<=3;g++){ x.beginPath(); x.moveTo(gx,gy+g*gh/3); x.lineTo(gx+gw,gy+g*gh/3); x.stroke(); }
      var upto=p*(n-1); x.strokeStyle=G; x.lineWidth=10; x.lineCap='round'; x.lineJoin='round'; x.beginPath(); for(var i=0;i<=Math.floor(upto);i++){ var q=pt(i); if(!i) x.moveTo(q[0],q[1]); else x.lineTo(q[0],q[1]); }
      var fi=Math.floor(upto); if(fi<n-1){ var q0=pt(fi), q1=pt(fi+1), r=upto-fi; x.lineTo(q0[0]+(q1[0]-q0[0])*r,q0[1]+(q1[1]-q0[1])*r); } x.stroke();
      var c0=pt(0); x.fillStyle=G; x.beginPath(); x.arc(c0[0],c0[1],14,0,Math.PI*2); x.fill(); if(p>=1){ var cl=pt(n-1); x.beginPath(); x.arc(cl[0],cl[1],18,0,Math.PI*2); x.fill(); }
      var dv=Math.round(o.diff*p*10)/10; x.fillStyle=IV; x.font='800 150px '+sans; x.save(); x.direction='ltr'; x.fillText((dv>0?'+':'')+dv.toFixed(1),W/2,1180); x.restore(); x.fillStyle=MU; x.font='600 44px '+sans; x.fillText('ק״ג בממוצע השבועי',W/2,1250); }
    if(t>4.6&&(o.train||o.closed)){ var a2=ease((t-4.6)/1.2), c=[[Math.round(o.train*a2),'ימי אימון',o.train],[Math.round(o.closed*a2),'ימים סגורים',o.closed]].filter(function(z){ return z[2]>0; }), cx=c.length>1?[W/2+220,W/2-220]:[W/2];
      x.globalAlpha=a2; c.forEach(function(z,i){ x.fillStyle=G; x.font='800 140px '+sans; x.fillText(String(z[0]),cx[i],1470); x.fillStyle=MU; x.font='600 42px '+sans; x.fillText(z[1],cx[i],1535); }); x.globalAlpha=1; }
    if(t>7){ var a3=ease((t-7)/1); x.globalAlpha=a3; x.fillStyle=IV; x.font='600 48px '+sans; x.fillText('בלי קיצורי דרך. חודש אחרי חודש',W/2,1680); x.fillStyle=G; x.font='700 46px '+sans; x.save(); x.direction='ltr'; x.fillText('@avielife1',W/2,1780); x.restore(); x.globalAlpha=1; } }
  function make(btn){ if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){ toast('הטלפון לא תומך ביצירת סרטון. נסו לעדכן את הדפדפן',1); return; }
    var o=data(); if(o.w.length<2&&!o.train){ toast('עוד אין מספיק נתונים לחודש. אחרי שבועיים של שקילות הסרטון יהיה מוכן',1); return; }
    btn.disabled=true; var old=btn.textContent; btn.textContent='מכין סרטון… 10 שניות';
    var ready=(document.fonts&&document.fonts.load)?Promise.all([document.fonts.load("700 100px 'Frank Ruhl Libre'"),document.fonts.load("800 40px 'Assistant'")]).catch(function(){}):Promise.resolve();
    ready.then(function(){ var c=document.createElement('canvas'); c.width=1080; c.height=1920; var x=c.getContext('2d'), st=c.captureStream(30), mt=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].filter(function(m){ return MediaRecorder.isTypeSupported(m); })[0]||'', rec=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:5e6}:undefined), ch=[];
      rec.ondataavailable=function(e){ if(e.data&&e.data.size) ch.push(e.data); };
      rec.onstop=function(){ btn.disabled=false; btn.textContent=old; var typ=(rec.mimeType||mt||'video/mp4').split(';')[0], b=new Blob(ch,{type:typ}), ext=/mp4/.test(typ)?'mp4':'webm', f; try{ f=new File([b],'aviel-month.'+ext,{type:typ}); }catch(e){}
        var pv=function(){ var u=URL.createObjectURL(b), v=document.createElement('div'); v.className='sheet'; v.setAttribute('role','dialog'); v.setAttribute('aria-modal','true'); v.innerHTML='<div class="sheet-in" style="text-align:center"><video src="'+u+'" controls playsinline autoplay muted loop style="width:62%;border-radius:14px"></video><div class="sub" style="margin-top:10px">לחיצה ארוכה על הסרטון ← שמירה, ואז מעלים לסטורי</div><button type="button">סגירה</button></div>'; v.querySelector('button').onclick=function(){ v.remove(); URL.revokeObjectURL(u); }; document.body.appendChild(v); };
        if(f&&navigator.canShare&&navigator.canShare({files:[f]})){ navigator.share({files:[f]}).catch(function(er){ if(er&&er.name==='AbortError') return; toast('השיתוף לא נפתח, אפשר לשמור מכאן'); pv(); }); return; } /* 29.11.26 (P26) */
        pv(); };
      var t0=performance.now(), D10=10; rec.start(200); (function loop(){ var t=(performance.now()-t0)/1000; frame(x,o,t); if(t<D10) setTimeout(loop,33); else setTimeout(function(){ rec.stop(); },150); })(); }); }
  function card(){ var sec=document.querySelector('section[data-view="prog"]'); if(!sec||document.getElementById('moCard')) return; var h1=sec.querySelector('h1'); var el=document.createElement('div'); el.className='card'; el.id='moCard';
    el.innerHTML='<div class="row" style="align-items:center;gap:10px"><div><h3 style="margin:0;font-size:16px">החודש שלי, בסרטון</h3><div class="sub" style="font-size:12.5px;margin-top:4px">10 שניות: המשקל, האימונים והימים שסגרת. מוכן לסטורי</div></div><button type="button" id="moGo" style="flex:none">יצירה</button></div>';
    if(h1&&h1.nextSibling) sec.insertBefore(el,h1.nextElementSibling&&h1.nextElementSibling.classList.contains('sub')?h1.nextElementSibling.nextSibling:h1.nextSibling); else sec.prepend(el); el.querySelector('#moGo').onclick=function(){ make(this); }; }
  var _shMo=show; show=function(v){ var r=_shMo.apply(this,arguments); if(v==='prog') try{ card(); }catch(e){} return r; };
  window.__moFrame=function(cv,t){ frame(cv.getContext('2d'),data(),t); };
})();

/* ===== 3.11.26 (אביאל): בחירת אימון — גלילה של כרטיסי האימונים (תמונה, שם, תרגילים, זמן), לחיצה נכנסת לאימון. באמצע אימון (יש סטים היום) נכנסים ישר ===== */
var PICK_ON=true, PICK_FORCE=false, WK_IMG={}, WK_HAVE_LIST=['wk-push.jpg','wk-legs.jpg','wk-glutes.jpg','wk-back.jpg','wk-full.jpg']; /* קבצי התמונות שכבר יש (wk-back.jpg וכו׳) */ /* WK_IMG: מילת מפתח בשם האימון → תמונה (אביאל ישלח) */
(function(){
  var st=document.createElement('style'); st.textContent='.wpk h2{font-size:15px;color:var(--mute);font-weight:600;margin:4px 0 10px}.wpl{display:flex;flex-direction:column;gap:12px}.wpc{position:relative;display:block;width:100%;text-align:start;border:0;padding:0;border-radius:20px;overflow:hidden;background:var(--panel2);color:var(--text);font:inherit;cursor:pointer;box-shadow:inset 0 0 0 1px var(--line)}.wpc .wim{height:150px;background:linear-gradient(135deg,#2a2419,#0f0e0b 70%);display:flex;align-items:flex-end;justify-content:flex-start;padding:12px 16px;position:relative}.wpc .wim img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.7) saturate(.85)}.wpc .wim::before{content:"";position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(0,0,0,.55));z-index:1}.wpc .wim .wl{z-index:2}.wpc .wim .wl{position:relative;font-family:var(--f-display,inherit);font-size:54px;font-weight:700;color:var(--gold);line-height:1;opacity:.9}.wpc .wbd{padding:12px 16px 14px}.wpc .wbd b{display:block;font-size:17px;margin-bottom:4px}.wpc .wbd span{font-size:12.5px;color:var(--mute)}.wpc.done .wim::after{content:"✓ בוצע השבוע";position:absolute;top:10px;inset-inline-end:12px;background:rgba(0,0,0,.6);color:#fff;font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px}.wpc.next{box-shadow:none}.wback{display:inline-flex;align-items:center;gap:6px;background:none;border:0;color:var(--mute);font:inherit;font-size:13.5px;padding:2px 0 10px;cursor:pointer}';
  st.textContent+='.wpc .wun{display:inline-block;margin-top:8px;padding:6px 12px;border-radius:999px;border:1px solid var(--line);font-size:12.5px;font-weight:700;color:var(--gold)}.wpc .wun:focus-visible{outline:2px solid var(--gold);outline-offset:2px}';
  document.head.appendChild(st);
  /* 3.11.26 אביאל: התמונה לפי התרגיל הראשון באימון — אימון שמתחיל בגב מקבל את תמונת הגב וכו׳ */
  var WK_BY=[[/גב|רחב|טרפז/,'wk-back.jpg'],[/חזה|כתפ|יד אחורית/,'wk-push.jpg'],[/ישבן|מרחיק/,'wk-glutes.jpg'],[/ארבע ראשי|רגליים|המסטרינג|תאומים|מקרבים/,'wk-legs.jpg']], WK_HAVE=WK_HAVE_LIST;
  function imgFor(t,b){ var e=(b&&b.ex&&b.ex[0])||{}, mu=String(e.mu||'')+' '+String(e.ex||''); for(var i=0;i<WK_BY.length;i++){ if(WK_BY[i][0].test(mu)&&WK_HAVE.indexOf(WK_BY[i][1])>=0) return WK_BY[i][1]; } return WK_HAVE.indexOf('wk-full.jpg')>=0?'wk-full.jpg':''; }
  function picker(){ var p=P&&P.program, box=$('#progBox'); if(!p||!box) return false; var days=(p.blocks||[]).filter(function(b){ return b.ex&&b.ex.length; }); if(days.length<2) return false;
    var done=doneMap(), next=-1; for(var q=0;q<days.length;q++){ if(!done[q]){ next=q; break; } }
    var h='<div class="wpk"><h2>השבוע: '+Object.keys(done).length+' מתוך '+days.length+' אימונים. בוחרים אימון</h2><div class="wpl">'+days.map(function(b,i){ var t=String(b.title||('אימון '+(i+1))), nm=t.replace(/^אימון\s*\d+\s*[–-]\s*/,'').replace(/^(יום\s+)?(ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)\s*[·:,–-]\s*/,''), ex=b.ex||[], mins=Math.round(ex.reduce(function(a,e){ var s=parseInt(e.s,10)||3, r=parseFloat(e.rest)||1.5; return a+s*(r+0.8); },0)/5)*5, mus=[]; ex.forEach(function(e){ var m=String(e.mu||'').trim(); if(m&&mus.indexOf(m)<0) mus.push(m); });
        var letter=String(i+1), im=imgFor(t,b);
        return '<button type="button" class="wpc'+(done[i]?' done':'')+(i===next?' next':'')+'" data-wp="'+i+'"><div class="wim">'+(im?'<img src="'+esc(im)+'" alt="">':'')+'<span class="wl">'+esc(letter)+'</span></div><div class="wbd"><b>'+esc(nm)+'</b><span>'+ex.length+' תרגילים · בערך '+mins+' דק׳'+(mus.length?' · '+esc(mus.slice(0,3).join(', ')):'')+'</span>'+(done[i]?'<span class="wun" role="button" tabindex="0" data-wun="'+i+'">סומן כבוצע. ביטול הסימון</span>':'')+'</div></button>'; }).join('')+'</div></div>';
    /* 5.11.26 (אביאל אהב אצל חבר): כרטיס "הבא בתור" גדול מעל הרשימה — האימון הבא, כמה תרגילים וזמן, וכפתור התחלה. הרשימה נשארת מתחת לבחירה חופשית */
    if(next>=0){ var nb=days[next], nt=String(nb.title||('אימון '+(next+1))).replace(/^אימון\s*\d+\s*[–-]\s*/,'').replace(/^(יום\s+)?(ראשון|שני|שלישי|רביעי|חמישי|שישי|שבת)\s*[·:,–-]\s*/,''), nx=nb.ex||[], nmin=Math.round(nx.reduce(function(a,e){ var s2=parseInt(e.s,10)||3, r2=parseFloat(e.rest)||1.5; return a+s2*(r2+0.8); },0)/5)*5;
      var card='<button type="button" class="wnx" data-wp="'+next+'"><small>הבא בתור, אימון '+(next+1)+'</small><b>'+esc(nt)+'</b><span>'+nx.length+' תרגילים, בערך '+nmin+' דק׳</span><em>'+esc(nx.slice(0,4).map(function(e){ return e.ex; }).join(' · '))+(nx.length>4?' ועוד '+(nx.length-4):'')+'</em><i>להתחיל אימון</i></button>';
      h=h.replace('<div class="wpl">',card+'<h2 class="wall">כל האימונים</h2><div class="wpl">'); }
    box.innerHTML=h; /* 10.11.26 (אביאל: "שיהיה אפשר לבטל לבד"): אימון שסומן בטעות — ביטול ישר מהרשימה, לחיצה שנייה לאישור */
    box.querySelectorAll('[data-wun]').forEach(function(w){ w.onclick=function(ev){ ev.stopPropagation(); var k=+w.dataset.wun; if(w.dataset.arm!=='1'){ w.dataset.arm='1'; w.textContent='לבטל את הסימון של אימון '+(k+1)+'? לחיצה נוספת'; setTimeout(function(){ if(w.isConnected){ w.dataset.arm=''; w.textContent='סומן כבוצע. ביטול הסימון'; } },4000); return; }
      var m=ls('aviel_done',{}); delete m[k]; lsSet('aviel_done',m); var u=ls('aviel_undone',{})||{}; u[k]=wkKey(); lsSet('aviel_undone',u); picker(); toast('הסימון בוטל. אימון '+(k+1)+' פתוח שוב'); }; });
    box.querySelectorAll('[data-wp]').forEach(function(b){ b.onclick=function(){ DAY=+b.dataset.wp; DAYSET=true; SHOWALL=true; PICK_ON=false; PICK_FORCE=false; window.PICK_AT=Date.now(); try{ var w=woGet(); if(w&&w.day!==DAY) localStorage.removeItem('aviel_wo'); }catch(e){} renderTrain(); woPill(); window.scrollTo(0,0); }; }); return true; }
  function today(){ var L=(P&&P.lifts)||{}; return Object.keys(L).some(function(k){ return ((L[k]||{}).hist||[]).some(function(x){ return x.d===TODAY; }); }); }
  /* 5.11.26 (אביאל: "נותן לי את האימון הבא במקום הרשימה, ואם בא לי קודם 6 ואז 5?"): בכניסה לאימונים תמיד רשימת האימונים.
     נשארים בתוך אימון רק כשהוא באמת פעיל (יש סטים ב-90 הדקות האחרונות) או שנבחר בחצי השעה האחרונה */
  var _rtPk=renderTrain; renderTrain=function(){ if(!PICK_ON&&!woGet()&&Date.now()-(window.PICK_AT||0)>30*60000) PICK_ON=true;
    if(PICK_ON&&P&&P.program&&(PICK_FORCE||!woGet())){ /* 5.11.26: במצב אימון (גם אחרי רענון, כשהסטים עוד בתור) — לא בחירת אימון */ if(picker()) return; } var r=_rtPk.apply(this,arguments);
    try{ var box=$('#progBox'), days=((P&&P.program&&P.program.blocks)||[]).filter(function(b){ return b.ex&&b.ex.length; }); if(box&&days.length>1&&!box.querySelector('.wback')){ box.insertAdjacentHTML('afterbegin','<button type="button" class="wback">→ כל האימונים</button>'); box.querySelector('.wback').onclick=function(){ PICK_ON=true; PICK_FORCE=true; renderTrain(); window.scrollTo(0,0); }; /* 4.11.26 (אביאל: "לא נותן לי לצאת"): גם כשיש סטים היום, "כל האימונים" באמת פותח את הבחירה */ } }catch(e){} return r; };
})();

/* ===== 3.11.26 (אביאל, לפי הדוגמה שאהב): מסך בית — תמונה של אביאל למעלה, כרטיסי זכוכית: אימונים השבוע, תזונה, משקל, צעדים ומים ===== */
(function(){
  var st=document.createElement('style'); st.textContent=
    '#hx{position:relative;margin:-8px -16px 4px;padding:0 16px 6px;overflow:hidden}#hx .hxbg{position:absolute;inset:0 0 auto 0;height:300px;transform:scale(1.08);background:url(hero.jpg) center 8%/cover no-repeat;filter:blur(7px) brightness(.42) saturate(.6);-webkit-mask-image:linear-gradient(#000 45%,transparent);mask-image:linear-gradient(#000 45%,transparent)}'+
    '#hx .hxin{position:relative;padding-top:120px}#hx .hxbrand{position:absolute;top:18px;inset-inline-start:16px;font-weight:800;letter-spacing:3px;color:var(--gold);font-size:13px}'+
    '#hx .hxh{font-family:var(--f-display,inherit);font-size:30px;font-weight:700;color:#f3ede2;margin:0 0 2px;text-shadow:0 2px 14px rgba(0,0,0,.6)}#hx .hxs{font-size:13.5px;color:rgba(243,237,226,.75);margin-bottom:14px}'+
    '#hx .gl{background:rgba(28,28,30,.62);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-radius:20px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);padding:14px 16px;margin-bottom:10px;color:#f3ede2}'+
    '#hx .glh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:700;font-size:15px}#hx .glh small{font-weight:500;color:rgba(243,237,226,.6);font-size:12px}'+
    '#hx .wks{display:flex;gap:8px}#hx .wk{flex:1;text-align:center;padding:8px 0 7px;border-radius:14px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);font-size:11px;color:rgba(243,237,226,.6)}#hx .wk b{display:block;font-size:19px;color:#f3ede2;line-height:1.1}#hx .wk i{display:block;width:16px;height:16px;border-radius:50%;margin:0 auto 4px;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.25);font-style:normal;font-size:10px;line-height:16px}#hx .wk.on{box-shadow:inset 0 0 0 1.5px var(--good);background:rgba(52,199,123,.08)}#hx .wk.on i{background:var(--good);box-shadow:none;color:#fff}'+
    '#hx .kc{display:flex;align-items:baseline;justify-content:space-between}#hx .kc b{font-size:24px;font-variant-numeric:tabular-nums}#hx .kc b small{font-size:13px;color:rgba(243,237,226,.55);font-weight:600}#hx .bar{height:6px;border-radius:3px;background:rgba(255,255,255,.1);margin-top:10px;overflow:hidden}#hx .bar i{display:block;height:100%;background:var(--gold);border-radius:3px}'+
    '#hx .wt{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}#hx .wt b{font-size:30px;line-height:1;font-variant-numeric:tabular-nums}#hx .wt b small{font-size:13px;color:rgba(243,237,226,.55)}#hx .wt svg{flex:1;height:54px}#hx .wtd{font-size:12px;color:rgba(243,237,226,.6);margin-top:6px}'+
    '#hx .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}#hx .two .gl{margin:0;display:flex;align-items:center;gap:12px}#hx .rg{width:52px;height:52px;flex:none}#hx .two b{display:block;font-size:20px;font-variant-numeric:tabular-nums}#hx .two span{font-size:11.5px;color:rgba(243,237,226,.6)}'+
    '#hx button.gl{display:block;width:100%;text-align:start;font:inherit;border:0;cursor:pointer}'+
    '#hx .two .gl.tl{display:block}#hx .tl{display:block}#hx .tlh{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:rgba(243,237,226,.7);margin-bottom:6px;min-height:28px}#hx .tl>b{display:block;font-size:26px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums}#hx .tl>small{font-size:12px;color:rgba(243,237,226,.55)}#hx .tl .bar{margin-top:10px}#hx .wbt{display:flex;gap:6px}#hx .wbt button{width:28px;height:28px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#f3ede2;font-size:17px;line-height:28px;padding:0;cursor:pointer}#hx .wbt button#hxW{background:#5b9be0;color:#fff}'+
    '#hx .hxpl{display:flex;flex-direction:column;gap:2px;font-size:14px}#hx .hxpl button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:44px;padding:6px 0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}#hx .hxpl button svg{width:16px;height:16px;flex:none;opacity:.5}'+ /* 29.11.26 (P10+P12): בלי נקודה אדומה ובלי מסגרת אדומה */
    '.cti.hxfl{animation:hxfl 1.6s ease-out 1}@keyframes hxfl{0%{background:color-mix(in srgb,var(--gold) 22%,transparent)}100%{background:transparent}}@media (prefers-reduced-motion:reduce){.cti.hxfl{animation:none}}'+
    ':root[data-theme="light"] #hx .tlh,:root[data-theme="light"] #hx .two span{color:var(--mute)}:root[data-theme="light"] #hx .wbt button:not(#hxW){background:rgba(0,0,0,.06);color:var(--text)}'+ /* 29.11.26: תוויות האריחים קריאות במצב בהיר */
    '#hx .two.one{grid-template-columns:1fr}#hx .hxnm{font-size:20px;font-weight:700;line-height:1.25}#hx .hxnm small{font-size:13px;font-weight:500;opacity:.6}#hx .hxnx{font-size:12.5px;opacity:.65;margin-top:8px}#hx .hxmu{opacity:.6}'+ /* 29.11.26 (P09) */
    '#hx .hxmsg .inbox{border:0;background:none;padding:0;margin:0}#hx .hxmsg .inbox .row b{color:var(--gold)}#hx .hxmsg p{white-space:pre-wrap;margin:8px 0 4px}#hx .hxmsg .vplay{margin:8px 0 0;background:color-mix(in srgb,currentColor 12%,transparent);color:inherit;box-shadow:none}#hx .hxmsg .vplay svg{color:var(--gold)}#hx .hxma{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:12px}#hx .hxma .linkbtn{font-size:14px;font-weight:600;padding:6px 0;text-decoration:none;color:inherit}#hx .hxma #inboxX{opacity:.65}'+ /* 29.11.26 (P02): הודעה בלי מסגרת, זהב רק בכותרת */
    'section[data-view="home"]>h1#hello,section[data-view="home"]>#helloSub{display:none}'+
    /* 3.11.26 אביאל: "אותו מסך פעמיים, חופר" — בבית נשאר רק מה שחיוני: הכרטיסים למעלה, שקילה וצעדים, מים, פגישה, ובאנרים של התראות/התקנה */
    'section[data-view="home"] #todayCard,section[data-view="home"] #hWo,section[data-view="home"] #extras .news.fw,section[data-view="home"] .kpis,section[data-view="home"] #hgoal,section[data-view="home"] #extras2{display:none!important}'+'section[data-view="home"] #wvCard .wvrow,section[data-view="home"] #wvCard.hxnov{display:none!important}'+'section[data-view="home"] #sGoalBig,section[data-view="home"] .sGoalBig,section[data-view="home"] #sgoal,section[data-view="home"] .sgoal,section[data-view="home"] #weekNote{display:none!important}';
  document.head.appendChild(st);
  function ring(pc,col){ var r=22, c=2*Math.PI*r, d=Math.max(0,Math.min(1,pc))*c; return '<svg class="rg" viewBox="0 0 52 52"><circle cx="26" cy="26" r="'+r+'" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="5"/><circle cx="26" cy="26" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+d+' '+c+'" transform="rotate(-90 26 26)"/><text x="26" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#f3ede2">'+Math.round(pc*100)+'%</text></svg>'; }
  function spark(w){ if(w.length<2) return ''; var mn=Math.min.apply(null,w), mx=Math.max.apply(null,w), rg=(mx-mn)||1, W=200, H=54, pts=w.map(function(v,i){ return [(i/(w.length-1))*W, H-6-((v-mn)/rg)*(H-14)]; }); return '<svg viewBox="0 0 200 54" preserveAspectRatio="none"><path d="M'+pts.map(function(p){ return p[0].toFixed(1)+' '+p[1].toFixed(1); }).join(' L')+' L0 54 L200 54 Z" fill="rgba(214,176,102,.14)"/><path d="M'+pts.map(function(p){ return p[0].toFixed(1)+' '+p[1].toFixed(1); }).join(' L')+'" fill="none" stroke="#d6b066" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function wcard(){ try{ var H=(D.hist||[]).filter(function(r){ return r&&+r[1]>0; }).map(function(r){ return {d:String(r[0]),k:+r[1]}; }); if(H.length<3) return '';
      var day=function(n){ var t=new Date(); t.setHours(12,0,0,0); t.setDate(t.getDate()-n); return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2); };
      var win=function(a,b){ var v=H.filter(function(r){ return r.d>day(a)&&r.d<=day(b); }).map(function(r){ return r.k; }); if(!v.length) return null; var m=v.slice().sort(function(x,y){ return x-y; })[Math.floor(v.length/2)], ok=v.filter(function(x){ return Math.abs(x-m)<=1.5; }); return ok.reduce(function(x,y){ return x+y; },0)/ok.length; }; /* שקילה חריגה (99 בין 102-103) לא מושכת את הממוצע */
      var now=win(7,0), prev=win(14,7); if(now==null) return ''; var dl=prev!=null?Math.round((now-prev)*10)/10:null;
      var g=String(D.goal||''), dir=/עלי|מסה/.test(g)?1:(/ירי|חיטוב|הרזי/.test(g)?-1:0), rate=Math.abs(+D.rate||0.3), st, col;
      if(dl==null){ st='מתחילים'; col='var(--gold,#d6b066)'; }
      else if(!dir){ st=Math.abs(dl)<=0.4?'יציב':'זז'; col=Math.abs(dl)<=0.4?'var(--good,#30d158)':'#e0a23a'; }
      else { var v=dl*dir; /* 12.11.26 (אביאל): בקצב = חצי מהיעד עד פי 1.5 ממנו */ if(v>rate*1.5){ st='מהר מדי'; col='#e0a23a'; } else if(v>=rate*0.5){ st='בקצב'; col='var(--good,#30d158)'; } else if(v>-0.2){ st='לאט מדי'; col='#e0a23a'; } else { st='הפוך מהמטרה'; col='#e5534b'; } }
      var fmt=function(n){ return (n>0?'+':n<0?'−':'')+Math.abs(n).toFixed(1); }, nowR=Math.round(now*10)/10;
      var line=dl==null?'<span>עוד שבוע של שקילות ונראה מגמה</span>':'<span style="color:'+col+'"><bdi dir="ltr">'+fmt(dl)+'</bdi> ק״ג השבוע</span>'+(dir?'<span class="wcm"> · היעד <bdi dir="ltr">'+(dir>0?'+':'−')+rate+'</bdi></span>':'');
      var f0=+D.firstKg||H[0].k, gk=+D.goalKg||0, bar='';
      if(gk&&Math.abs(gk-f0)>0.5&&dir){ var pc=Math.max(0,Math.min(1,(nowR-f0)/(gk-f0))); bar='<div class="wcb"><i style="width:'+Math.round(pc*100)+'%;background:'+col+'"></i></div><div class="wcr"><span>התחלה '+f0+'</span><span>'+Math.round(pc*100)+'% מהדרך</span><span>יעד '+gk+'</span></div>'; }
      return '<button type="button" class="gl wc" data-go="prog"><div class="glh"><span>מעקב משקל</span><em class="wcs" style="color:'+col+';background:color-mix(in srgb,'+col+' 16%,transparent)">'+st+'</em></div><div class="wcn"><b>'+nowR+'<small> ק״ג</small></b><small>ממוצע 7 ימים</small></div><div class="wcl">'+line+'</div>'+(WCX[st]?'<div class="wcx">'+WCX[st]+'</div>':'')+bar+'</button>';
    }catch(e){ return ''; } }
  var WCX={'בקצב':'בדיוק בקצב שהוגדר. ממשיכים כך.','לאט מדי':'עוד לא בקצב שהוגדר. אביאל רואה את זה ויעדכן אם צריך.','מהר מדי':'מהר מהמתוכנן. חשוב לאכול את כל התפריט.','הפוך מהמטרה':'לא בכיוון של היעד השבוע. אביאל רואה את זה ויעדכן אם צריך.'}; /* 29.11.26 (P21): אותו טון רגוע כמו "לאט מדי" */
  (function(){ var st=document.createElement('style'); st.textContent='#hx .wc .wcs{font-style:normal;font-size:12.5px;font-weight:600;padding:3px 10px;border-radius:999px}#hx .wc .wcn{display:flex;align-items:baseline;gap:10px;margin-top:6px}#hx .wc .wcn b{font-size:40px;font-weight:700;line-height:1}#hx .wc .wcn b small{font-size:14px;color:var(--mute);font-weight:500}#hx .wc .wcn>small{color:var(--mute);font-size:12.5px}#hx .wc .wcl{margin-top:8px;font-size:14px}#hx .wc .wcm{color:var(--mute)}#hx .wc .wcx{margin-top:4px;font-size:13px;color:var(--mute)}#hx .wc .wcb{height:6px;border-radius:3px;background:var(--line,rgba(255,255,255,.1));margin:12px 0 6px;overflow:hidden}#hx .wc .wcb i{display:block;height:100%;border-radius:3px}#hx .wc .wcr{display:flex;justify-content:space-between;font-size:11.5px;color:var(--mute)}'; document.head.appendChild(st); })();
  /* 29.11.26 (P02 + D6): כפתור "לענות בוואטסאפ" ליד ההודעה, ו"קראתי"/השמעה שעובדים גם כשהבית נבנה מחדש (כל לחיצה על מים בונה אותו שוב) */
  function hxWa(h){ var t=String((INBOX&&INBOX.title)||'הודעה מאביאל').replace(/\s+/g,' ').slice(0,60), u='https://wa.me/972537718200?text='+encodeURIComponent('אביאל, לגבי "'+t+'": ');
    return h.replace('<button type="button" class="linkbtn" id="inboxX">קראתי</button>','<div class="hxma"><a class="linkbtn hxwa" href="'+esc(u)+'" target="_blank" rel="noopener">לענות בוואטסאפ</a><button type="button" class="linkbtn" id="inboxX">קראתי</button></div>'); }
  var VLOAD=false;
  function vLbl(ic,t){ var b=document.querySelector('#hxMsg #vPlay'); if(b) b.innerHTML=ic+'<span>'+t+'</span>'; }
  function hxMsgWire(el){ var x=el.querySelector('#inboxX'); if(x) x.onclick=function(){ try{ lsSet('aviel_inbox_seen',INBOX.at); }catch(e){} if(VOICE){ try{ VOICE.pause(); }catch(e){} VOICE=null; } try{ renderTodayCard(); }catch(e){} build(); };
    var p=el.querySelector('#vPlay'); if(!p) return;
    if(VLOAD){ p.disabled=true; vLbl(IC_PLAY,'טוען…'); } else if(VOICE&&!VOICE.paused) vLbl(IC_PAUSE,'עצירה'); else if(VOICE&&VOICE.ended) vLbl(IC_PLAY,'שוב'); /* בנייה מחדש לא עוצרת את ההקלטה ולא מאפסת את הכפתור */
    p.onclick=function(){ if(VLOAD) return; if(VOICE&&!VOICE.paused){ VOICE.pause(); vLbl(IC_PLAY,'השמעה'); return; }
      if(VOICE){ VOICE.play(); vLbl(IC_PAUSE,'עצירה'); return; }
      VLOAD=true; p.disabled=true; vLbl(IC_PLAY,'טוען…');
      api('voice',{}).then(function(r){ VLOAD=false; var b=document.querySelector('#hxMsg #vPlay'); if(b) b.disabled=false; if(!r||!r.b64){ toast('ההודעה הקולית לא נמצאה',1); vLbl(IC_PLAY,'השמעה'); return; }
        if(VOICE) return; VOICE=new Audio('data:'+(r.mime||'audio/mp4')+';base64,'+r.b64); VOICE.onended=function(){ vLbl(IC_PLAY,'שוב'); }; VOICE.onerror=function(){ toast('הטלפון לא מצליח לנגן את ההקלטה',1); vLbl(IC_PLAY,'השמעה'); };
        VOICE.play().then(function(){ vLbl(IC_PAUSE,'עצירה'); }).catch(function(){ vLbl(IC_PLAY,'השמעה'); }); })
      .catch(function(e){ VLOAD=false; var b=document.querySelector('#hxMsg #vPlay'); if(b) b.disabled=false; toast(e.message||'לא נטען',1); vLbl(IC_PLAY,'השמעה'); }); }; }
  /* 29.11.26 (P10): כל שורה ב"מחכה לך" מובילה לפעולה. בזמן הלחיצה מחפשים שוב את הכרטיס ב-#extras לפי הכותרת שלו */
  function pTitle(n){ return ((n.querySelector('b,strong,h3')||n).textContent||'').trim().split('\n')[0].slice(0,60); }
  function pendGo(t){ var ex=document.getElementById('extras'), sc=function(el,blk){ if(el) el.scrollIntoView({behavior:'smooth',block:blk||'center'}); };
    if(t==='צ׳ק-אין שבועי'){ var cf=document.getElementById('ciForm'); if(cf&&typeof ciOpen==='function'&&ciOpen()){ sc(cf); return; } }
    var n=ex?[].filter.call(ex.querySelectorAll(':scope > *:not(.fw)'),function(c){ return pTitle(c)===t; })[0]:null;
    if(!n){ sc(ex,'start'); return; }
    if(n.classList.contains('ctl')){ var ci=n.querySelector('.cti:not(.ok)')||n; sc(ci); ci.classList.remove('hxfl'); void ci.offsetWidth; ci.classList.add('hxfl'); return; }
    if(n.classList.contains('wtl')){ var w=n.querySelector('[data-wt]'); if(w){ w.click(); return; } }
    if(n.classList.contains('monthly')){ sc(n); var mo=n.querySelector('#moOpen'); if(mo) mo.click(); return; }
    if(n.classList.contains('gsent')){ var a=n.querySelector('a[href]'); if(a){ try{ lsSet('aviel_guide_seen',INBOX.guide.at); }catch(e){} window.open(a.href,'_blank','noopener'); try{ renderExtras(document.getElementById('todayCard')); }catch(e){} return; } }
    if(n.classList.contains('blood')){ var bi=n.querySelector('#bloodIn'); if(bi){ bi.click(); return; } sc(n); return; } /* בחירת קובץ חייבת לקרות בתוך הלחיצה */
    if(/תמונת התחלה|מהתמונה האחרונה/.test(t)&&typeof phSheet==='function'){ phSheet(); return; }
    sc(n); }
  function build(){ var sec=document.querySelector('section[data-view="home"]'); if(!sec||!D) return; var old=document.getElementById('hx'); if(old) old.remove();
    var h=new Date().getHours(), first=D.first||'', hello=(h<12?'בוקר טוב':h<17?'צהריים טובים':'ערב טוב')+(first?', '+first:'');
    var days=((P&&P.program&&P.program.blocks)||[]).filter(function(b){ return b.ex&&b.ex.length; }), done=typeof doneMap==='function'?doneMap():{};
    var wk=(D.week||[]), tw=wk.filter(function(x){ return x.d===TODAY; })[0]||{}, sg=+D.stepsGoal||0, sn=+tw.steps||0; /* 29.11.26 (P09): בלי יעד 8,000 מומצא */
    var T=(typeof targets==='function'?targets():{})['קלוריות']||0, k=0, fdT=(typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY)?FDAY:((typeof FDC!=='undefined'&&FDC[TODAY])||(typeof fdKey==='function'?ls(fdKey(TODAY),null):null)); ((fdT&&fdT.items)||[]).forEach(function(x){ k+=+x.k||0; }); k=Math.round(k); /* 29.11.26 (P09): תמיד היום, גם כשביומן מדפדפים ליום קודם */
    var isMenu=!!(P&&P.mode!=='ערכים'&&P.menu&&P.menu.blocks&&P.menu.blocks.length), nm=isMenu&&typeof window.__nextMeal==='function'?window.__nextMeal():null;
    var ws=((D.weekly)||[]).filter(function(x){ return +x>0; }).slice(-8), last=D.lastKg||(ws.length?ws[ws.length-1]:''), tr=ws.length>1?Math.round((ws[ws.length-1]-ws[ws.length-2])*100)/100:null;
    var wv=typeof waterNow==='function'?waterNow():null;
    var x='<div id="hx"><div class="hxbg"></div><div class="hxbrand">AVIEL</div><div class="hxin"><div class="hxh">'+esc(hello)+'</div><div class="hxs">'+(D.weekNo?'שבוע '+D.weekNo+' בליווי':'השבוע הראשון שלך')+'</div>';
    /* 29.11.26 (אביאל, P02): הודעה מאביאל (טקסט, הקלטה, תמונת השוואה) — הכרטיס הראשון בבית. מאז 3.11 היא נטענה אבל ישבה בתוך #todayCard המוסתר */ var mh=''; try{ mh=typeof inboxHtml==='function'?inboxHtml():''; }catch(e){ mh=''; } if(mh) x+='<div class="gl hxmsg" id="hxMsg">'+hxWa(mh)+'</div>';
    /* 3.11.26: "מחכה לך" — משימות מאביאל, בדיקות דם, תמונות, צ׳ק-אין. כרטיס אחד עם נקודה אדומה, לחיצה מגיעה למקום */
    var pend=[]; try{ [].forEach.call(document.querySelectorAll('#extras > *:not(.fw)'),function(n){ if(!n.offsetHeight&&!n.innerHTML) return; var t=pTitle(n); if(t) pend.push(t); }); if(typeof ciOpen==='function'&&ciOpen()&&!D.checkinDone) pend.unshift('צ׳ק-אין שבועי'); }catch(e){}
    /* 29.11.26 (אביאל, P10+P12): בלי נקודה אדומה ובלי מונה. כל שורה היא כפתור שפותח את הדבר עצמו */
    if(pend.length) x+='<div class="gl hxpend" id="hxPend"><div class="glh"><span>מחכה לך</span></div><div class="hxpl">'+pend.slice(0,3).map(function(t){ return '<button type="button" data-pt="'+esc(t)+'"><span>'+esc(t)+'</span>'+(typeof IC_GO!=='undefined'?IC_GO:'')+'</button>'; }).join('')+'</div></div>';
    if(days.length&&!(typeof npOn==='function'&&npOn())) x+='<button type="button" class="gl" data-go="train"><div class="glh"><span>אימונים</span><small>'+(Object.keys(done).length?Object.keys(done).length+' מתוך '+days.length+' השבוע':'הבא בתור: אימון 1')+'</small></div><div class="wks">'+days.map(function(b,i){ return '<div class="wk'+(done[i]?' on':'')+'"><i>'+(done[i]?'✓':'')+'</i>אימון<b>'+(i+1)+'</b></div>'; }).join('')+'</div></button>';
    /* 29.11.26 (אביאל, P09+P07): בלי "0/1,800". לפני שנאכל משהו: הארוחה הבאה מהתפריט, או "היומן של היום". לחיצה אצל מתאמני תפריט פותחת את התפריט על הארוחה הבאה */
    if(T){ var nAt=isMenu?' id="hxNut" data-meal="'+esc(nm?nm.title:'')+'"':' data-go="food"';
      if(k) x+='<button type="button" class="gl"'+nAt+'><div class="glh"><span>תזונה</span><small>קלוריות היום</small></div><div class="kc"><b>'+k.toLocaleString('he-IL')+'<small>/'+Math.round(T).toLocaleString('he-IL')+'</small></b><small class="hxmu">'+(T-k>=0?'נשארו '+Math.round(T-k):'מעל ב-'+Math.round(k-T))+'</small></div><div class="bar"><i style="width:'+Math.min(100,k/T*100)+'%"></i></div>'+(nm?'<div class="hxnx">הארוחה הבאה: '+esc(nm.title)+'</div>':'')+'</button>';
      else if(isMenu) x+='<button type="button" class="gl"'+nAt+'><div class="glh"><span>'+(nm?'הארוחה הבאה':'התפריט של היום')+'</span><small>לפי התפריט</small></div>'+(nm?'<div class="hxnm">'+esc(nm.title)+(nm.k?'<small> · כ-'+nm.k+' קק״ל</small>':'')+'</div>':'')+'</button>';
      else x+='<button type="button" class="gl" data-go="food"><div class="glh"><span>היומן של היום</span><small>לפתיחת היומן</small></div></button>'; }
    /* 5.11.26 (אביאל, מאור): מי שעוד לא נשקל רואה את משקל ההתחלה, לא "ממוצע שבועי" */ var wgh=ws.length>1||(D.week||[]).filter(function(y){ return +y.kg>0; }).length>1||+D.weekNo>0||(last&&D.firstKg!=null&&+last!==+D.firstKg); /* בהקמה משקל ההתחלה נרשם כשקילה ראשונה */
    /* 9.11.26 (אביאל: "מעקב משקל על הפנים, לא ברור אם ירוק או אדום לפי המטרה"): מילת סטטוס בצבע לפי המטרה + ממוצע 7 ימים בלי שקילה חריגה + פס הדרך ליעד */
    var wc=wcard(), lr=null; try{ var s7=trkYmd(new Date(Date.now()-6*864e5)), rw=trkRows().filter(function(r){ return r.kg!=null&&+r.kg>0; }); lr=rw.length&&rw[rw.length-1].k<s7?rw[rw.length-1]:null; }catch(e){} /* 29.11.26 (P12): בלי שקילה ב-7 ימים — "שקילה אחרונה" עם התאריך, בלי מילת מצב ובלי צבע */
    if(last&&wc) x+=wc; else if(lr&&wgh) x+='<button type="button" class="gl" data-go="prog"><div class="glh"><span>מעקב משקל</span><small>שקילה אחרונה · '+lr.k.slice(8,10)+'/'+lr.k.slice(5,7)+'</small></div><div class="wt"><b>'+lr.kg+'<small> ק״ג</small></b></div></button>'; else if(last) x+='<button type="button" class="gl" data-go="prog"><div class="glh"><span>מעקב משקל</span><small>'+(wgh?'ממוצע שבועי':'משקל התחלה')+'</small></div><div class="wt"><b>'+last+'<small> ק״ג</small></b></div>'+(wgh?'':'<div class="wtd">מכאן מתחילים. מהשקילה הבאה נבנה הממוצע השבועי</div>')+'</button>';
    /* 3.11.26 אביאל: בלי אחוזים — מספר גדול, היעד, ופס שמתמלא. מים עם − ו-+ */
    var tile=function(lab,val,goal,unit,pc,col,btns){ return '<div class="gl tl"><div class="tlh"><span>'+lab+'</span>'+(btns||'')+'</div><b>'+val+'</b><small>מתוך '+goal+(unit?' '+unit:'')+'</small><div class="bar"><i style="width:'+Math.min(100,Math.max(0,pc*100))+'%;background:'+col+'"></i></div></div>'; };
    /* 29.11.26 (אביאל, P09 + D1): אריח צעדים/מים רק למי שאביאל הפעיל לו או שכבר רשם. אריח יחיד ברוחב מלא, בלי אריחים — בלי שורה */
    var tS=hxStepsOn()?(sg?tile('צעדים',sn.toLocaleString('he-IL'),sg.toLocaleString('he-IL'),'',sn/sg,'#d6b066'):'<div class="gl tl"><div class="tlh"><span>צעדים</span></div><b>'+sn.toLocaleString('he-IL')+'</b><small>היום</small></div>'):'',
      tW=(wv&&document.getElementById('wPlus')&&hxWaterOn())?tile('מים',String(Math.round(wv.ml/100)/10),String(Math.round(wv.goal/100)/10),'ליטר',wv.goal?wv.ml/wv.goal:0,'#5b9be0','<span class="wbt"><button type="button" id="hxWm" aria-label="להוריד חצי ליטר">−</button><button type="button" id="hxW" aria-label="להוסיף חצי ליטר">+</button></span>'):'';
    if(tS||tW) x+='<div class="two'+(tS&&tW?'':' one')+'">'+tS+tW+'</div>';
    x+='</div></div>'; sec.insertAdjacentHTML('afterbegin',x); try{ var stk=sec.querySelector('.stack'), wf=document.getElementById('wForm'), wc=wf&&wf.closest('.card'); if(stk&&wc){ if(typeof window.__hxOrder==='function') window.__hxOrder(stk,wc); else if(stk.firstElementChild!==wc) stk.insertBefore(wc,stk.firstElementChild); } }catch(e){} /* השקילה — הפעולה היומית — ראשונה (29.11.26: אחרי צ׳ק-אין פתוח וכרטיס התקנה/התראות, ראו __hxOrder בסוף הקובץ) */
    var hm=document.getElementById('hxMsg'); if(hm) hxMsgWire(hm);
    var hn=document.getElementById('hxNut'); if(hn) hn.onclick=function(){ if(typeof window.__goMeal==='function') window.__goMeal(hn.dataset.meal||''); else show('menu'); };
    var hp=document.getElementById('hxPend'); if(hp) hp.querySelectorAll('[data-pt]').forEach(function(b){ b.onclick=function(){ pendGo(b.dataset.pt); }; }); /* 29.11.26 (P10): נקשר מחדש בכל בנייה */
    var hw=document.getElementById('hxW'); if(hw) hw.onclick=function(e){ e.stopPropagation(); var p=document.getElementById('wPlus'); if(p){ keepSpot('hxW',function(){ p.click(); build(); }); setTimeout(function(){ keepSpot('hxW',build); },400); } }; /* 22.11.26: בלי קפיצה למטה */
    var hwm=document.getElementById('hxWm'); if(hwm) hwm.onclick=function(e){ e.stopPropagation(); var m=document.getElementById('wMinus'); if(m){ keepSpot('hxWm',function(){ m.click(); build(); }); setTimeout(function(){ keepSpot('hxWm',build); },400); } };
    try{ var wc=document.getElementById('wvCard'); if(wc){ var vt=wc.querySelector('.vit'), hasV=vt&&!vt.classList.contains('fhide')&&vt.offsetHeight>0; wc.classList.toggle('hxnov',!hasV); } }catch(e){} /* המים כבר בכרטיס למעלה — כרטיס המים נשאר רק בשביל הויטמינים */
    sec.querySelectorAll('#hx [data-go]').forEach(function(b){ b.onclick=function(){ var t=document.querySelector('[data-tab="'+b.dataset.go+'"]'); if(t&&getComputedStyle(t).display!=='none') t.click(); else show(b.dataset.go); }; }); try{ if(typeof window.__hxAfter==='function') window.__hxAfter(sec); }catch(e){} }
  window.__hxBuild=build;
  var _rHx=render; render=function(){ var r=_rHx.apply(this,arguments); try{ build(); }catch(e){} return r; };
  if(typeof renderFood==='function'){ var _rfHx=renderFood; renderFood=function(){ var r=_rfHx.apply(this,arguments); try{ if(document.getElementById('hx')) build(); }catch(e){} return r; }; }
})();
/* "מחכה לך" מתעדכן גם כש-#extras נטען אחרי מסך הבית */
(function(){ if(typeof renderExtras!=='function') return; var _reHx=renderExtras; renderExtras=function(){ var r=_reHx.apply(this,arguments); try{ if(document.getElementById('hx')&&window.__hxBuild&&!window.__hxB){ window.__hxB=1; setTimeout(function(){ try{ window.__hxBuild(); }finally{ window.__hxB=0; } },0); } }catch(e){} return r; }; })();

/* ===== 3.11.26 (אביאל: "מסך האימון לא נוח ומבולגן"): בתוך אימון — בלי כרטיס השבוע, בלי פס האימונים והכותרות; שורת חזרה אחת; כרטיס תרגיל נקי ===== */
(function(){
  var st=document.createElement('style'); st.textContent=
   'body.wkin #train h1,body.wkin h1:has(+#progName),body.wkin #progName,body.wkin #wkCard,body.wkin #progBox .wk1,body.wkin #progBox .wkcs{display:none!important}'+
   'body.wkin #progBox{padding-bottom:96px}'+
   'body.wkin #progBox .wback{align-self:flex-start;background:none;border:0;padding:4px 0;color:var(--mute);font-size:13px;font-weight:600}'+
   'body.wkin #progBox .wback+.sub,body.wkin #progBox > .sub{font-size:17px;font-weight:800;color:var(--text);line-height:1.35;margin:2px 0 4px}'+
   '#progBox .fxlinks{white-space:nowrap;text-align:center}'+
   '#progBox .card.ex .tgt{display:grid;grid-template-columns:auto 1fr;align-items:baseline;column-gap:10px;row-gap:2px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--gold) 9%,transparent);margin:6px 0 2px}'+
   '#progBox .card.ex .tgt span{font-size:12px;color:var(--mute)}#progBox .card.ex .tgt b{font-size:20px;font-weight:800;color:var(--gold);justify-self:start}'+
   '#progBox .card.ex .tgt small{grid-column:1/-1;font-size:12px;color:var(--mute);line-height:1.4}#progBox .card.ex .tgt.st b{color:var(--warn,#d98a1c)}'+
   '#progBox .card.ex .vid.ghost{display:inline-flex;width:auto;background:none;border:0;padding:0;font-size:12px;color:var(--mute);opacity:.8}'+
   '#progBox .card.ex .pvv{color:var(--mute);opacity:.65;font-size:11px}#progBox .card.ex .pvv span:first-child{font-size:10px}'+
   '#progBox .card.ex .exnote{color:var(--mute)}';
  document.head.appendChild(st);
  var _rtWin=renderTrain; renderTrain=function(){ var r=_rtWin.apply(this,arguments); try{ var box=document.getElementById('progBox'); document.body.classList.toggle('wkin',!!(box&&box.querySelector('.wback'))); }catch(e){} return r; };
})();

/* ===== 3.11.26 (אביאל): טיימר מנוחה כטבעת גדולה באמצע המסך. נגיעה ברקע מקטינה לפס התחתון; ‎-15 / +15 / דלג ===== */
(function(){
  var st=document.createElement('style'); st.textContent=
   '#rring{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:color-mix(in srgb,var(--ink) 82%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);padding:max(16px,env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px))}'+
   '#rring[hidden]{display:none}#rring .rrc{position:relative;width:min(240px,64vw);aspect-ratio:1}#rring svg{width:100%;height:100%;transform:rotate(-90deg)}'+
   '#rring circle{fill:none;stroke-width:5}#rring .rbg{stroke:var(--line)}#rring .rfg{stroke:var(--gold);stroke-linecap:round;transition:stroke-dashoffset .25s linear}'+
   '#rring .rrt{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}#rring .rrt small{font-size:13px;color:var(--mute)}'+
   '#rring .rrt b{font-size:56px;font-weight:700;color:var(--text);font-variant-numeric:tabular-nums;letter-spacing:-1px;line-height:1.05}'+
   '#rring #rrX{display:flex;flex-direction:column;align-items:center;gap:4px}#rring #rrX[hidden]{display:none}#rring #rrX small{font-size:13px;color:var(--mute)}#rring #rrX b{display:flex;gap:22px;font-size:30px;font-weight:800;color:var(--text);font-variant-numeric:tabular-nums}#rring #rrX b span{display:flex;align-items:baseline;gap:5px}#rring #rrX b small{font-size:14px;font-weight:600;color:var(--mute)}'+
   '#rring #rrN{max-width:300px;text-align:center;font-size:14px;color:var(--mute);line-height:1.4;min-height:20px}'+
   '#rring .rrb{display:flex;gap:10px}#rring .rrb button{min-width:76px;min-height:46px;border-radius:999px;border:1px solid var(--line);background:var(--panel);color:var(--text);font:inherit;font-size:15px;font-weight:700}'+
   '#rring .rrb #rrSkip{background:var(--gold);border-color:var(--gold);color:var(--ink)}#rring .rrb button:focus-visible,#rring #rrMin:focus-visible{outline:2px solid var(--gold);outline-offset:2px}'+
   '#rring #rrMin{background:none;border:0;color:var(--mute);font:inherit;font-size:13px;padding:8px}'+
   '@media (prefers-reduced-motion:reduce){#rring .rfg{transition:none}}';
  document.head.appendChild(st);
  var el=document.createElement('div'); el.id='rring'; el.hidden=true; el.setAttribute('role','timer'); el.setAttribute('aria-live','off');
  el.innerHTML='<div class="rrc"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="rbg" cx="60" cy="60" r="54"/><circle class="rfg" cx="60" cy="60" r="54" stroke-dasharray="339.3" stroke-dashoffset="0"/></svg><div class="rrt"><small>מנוחה</small><b id="rrT">0:00</b></div></div><div id="rrX" hidden><small id="rrXl">הסט הבא</small><b id="rrXv"></b></div><div id="rrN"></div><div class="rrb" dir="ltr"><button type="button" id="rrMinus" aria-label="פחות 15 שניות">−15</button><button type="button" id="rrSkip">דלג</button><button type="button" id="rrPlus" aria-label="עוד 15 שניות">+15</button></div><button type="button" id="rrMin">להקטין</button>';
  document.body.appendChild(el);
  var TOT=0, MIN=false, IV=0, fg=el.querySelector('.rfg');
  function left(){ return typeof REST_END!=='undefined'&&REST_END?Math.max(0,(REST_END-Date.now())/1000):0; }
  function draw(){ var r=document.getElementById('rest'), l=left(); if(!r||r.hidden||!l){ el.hidden=true; clearInterval(IV); IV=0; return; }
    el.hidden=MIN; var s=Math.ceil(l); document.getElementById('rrT').textContent=Math.floor(s/60)+':'+('0'+s%60).slice(-2);
    fg.setAttribute('stroke-dashoffset',String(339.3*(1-Math.min(1,l/(TOT||l))))); nextSet(); }
  /* 3.11.26 (אביאל): בטבעת גם המשקל והחזרות של הסט הבא — הסט הפתוח הראשון באימון (באותו תרגיל או בבא) */
  function nextSet(){ var x=document.getElementById('rrX'), nn=document.getElementById('rrN'), f=document.querySelector('#progBox form.setrow:not(.ok)');
    if(!f){ x.hidden=true; nn.textContent='סט אחרון באימון. עוד רגע מסיימים'; return; }
    var ins=f.querySelectorAll('input'), kg=ins[0]?String(ins[0].value).trim():'', rp=ins[1]?String(ins[1].value).trim():'', c=f.closest('.card.ex'), nm=c&&c.querySelector('.nm')?c.querySelector('.nm').textContent.trim():'', same=c&&c.querySelector('form.setrow.ok');
    document.getElementById('rrXl').textContent=same?'הסט הבא · סט '+(f.querySelector('.num')?f.querySelector('.num').textContent:''):'התרגיל הבא';
    document.getElementById('rrXv').innerHTML=(kg?'<span><bdi dir="ltr">'+esc(kg)+'</bdi><small>ק״ג</small></span>':'')+(rp?'<span>'+esc(rp)+'<small>חזרות</small></span>':'');
    x.hidden=!(kg||rp); nn.textContent=same?'':nm;
    try{ var rn=document.getElementById('restN'); if(rn&&(kg||rp)){ var tx=(same?'הסט הבא: ':'הבא: '+nm+', ')+(kg?kg+' ק״ג':'')+(kg&&rp?' × ':'')+(rp?rp:''); if(rn.textContent!==tx) rn.textContent=tx; } }catch(e){} } /* 29.11.26 (P14): בפס המוקטן — הסט הבא בקצרה (משקל × חזרות), באותה שורה שכבר קיימת */
  function run(){ clearInterval(IV); IV=setInterval(draw,250); draw(); }
  function minGet(){ try{ return localStorage.getItem('aviel_rest_min')==='1'; }catch(e){ return false; } } function minSet(v){ try{ localStorage.setItem('aviel_rest_min',v?'1':'0'); }catch(e){} } /* 29.11.26 (P14): מי שהקטין — נשאר מוקטן גם בסט הבא */
  var _rs=restStart; restStart=function(min){ _rs.apply(this,arguments); var sec=Math.round(min*60); if(!(sec>0)) return; TOT=sec; MIN=minGet(); setTimeout(run,0); };
  function adj(d){ var l=left(); if(!l) return; var nl=Math.max(1,Math.round(l+d)), tot=Math.max(TOT+d,nl); _rs(nl/60); TOT=tot; run(); }
  el.querySelector('#rrMinus').onclick=function(){ adj(-15); }; el.querySelector('#rrPlus').onclick=function(){ adj(15); };
  el.querySelector('#rrSkip').onclick=function(){ var x=document.getElementById('restX'); if(x) x.click(); el.hidden=true; };
  el.querySelector('#rrMin').onclick=function(){ MIN=true; minSet(true); el.hidden=true; draw(); };
  el.addEventListener('click',function(ev){ if(ev.target===el){ MIN=true; minSet(true); el.hidden=true; draw(); } });
  var bar=document.getElementById('rest'); if(bar) bar.addEventListener('click',function(ev){ if(ev.target.id==='restX') return; if(left()){ MIN=false; minSet(false); draw(); } });
})();
(function(){ var st=document.createElement('style'); st.textContent='section[data-view="home"] .card.cardio .tdh{font-size:15px;font-weight:700}section[data-view="home"] .card.cardio .tdn{font-size:14px}'; document.head.appendChild(st); })(); /* 3.11.26: כרטיס האירובי בבית בגודל של כרטיסי הזכוכית */

(function(){ var st=document.createElement('style'); st.textContent=
  '#hx .hxbrand{display:none}'+
  'section[data-view]>h1{margin-bottom:14px}section[data-view]>.card+.card{margin-top:12px}'+
  '.card.cardio{border:0;border-radius:20px;box-shadow:inset 0 0 0 1px var(--line);padding:16px}section[data-view="home"] .card.cardio{margin-top:6px}'+
  '.cardio .cdh{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:15px}.cardio .cdh small{font-weight:500;font-size:12px;color:var(--mute)}'+
  '.cardio .cdn{display:flex;align-items:baseline;gap:6px;margin-top:8px}.cardio .cdn b{font-size:26px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}.cardio .cdn small{font-size:13px;font-weight:600;color:var(--mute)}'+
  '.cardio .cdbar{height:6px;border-radius:3px;background:var(--panel2);overflow:hidden;margin:10px 0 8px}.cardio .cdbar i{display:block;height:100%;border-radius:3px;background:var(--gold)}.cardio .cdbar.ok i{background:var(--good)}'+
  '.cardio .cdsub{font-size:12.5px;margin:0 0 12px}'+
  '.cardio .cqk{gap:8px}.cardio .cqk button{border-radius:99px;background:var(--panel2);font-weight:600;padding:8px 0;font-variant-numeric:tabular-nums}'+
  '.week .dot.on{border-color:transparent}'+
  '.gempty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:34px 20px;color:var(--gold)}.gempty b{color:var(--text);font-size:17px}.gempty .sub{max-width:260px}';
  document.head.appendChild(st); })(); /* 3.11.26: מעבר ליטוש — רווחים אחידים, כרטיס אירובי בסגנון כרטיסי הבית, ימי שקילה בלי מסגרות, מצב ריק למדריכים */

/* 29.11.26 (P25): כאן היה קובץ השמע של המנוחה ברקע (כבוי מאז 5.11 — on() החזיר false) עם בדיקה כל 400ms. הוסר; ההתראה מהשרת מצלצלת */

/* 4.11.26 (אביאל: "איך היה" לא מובן, סימון סט לא ברור, מכוער): כל סט בשורה מעוגלת, הסט הנוכחי במסגרת זהב, סט שבוצע ירוק עם וי מלא */
(function(){ var st=document.createElement('style'); st.textContent=
  '#progBox .sets{display:flex;flex-direction:column;gap:8px}'+
  '#progBox .sets .sh{padding:0 10px;font-size:12px;color:var(--mute);font-weight:600}'+
  '#progBox .sets .sh,#progBox .setrow{grid-template-columns:22px minmax(0,1fr) minmax(0,1fr) minmax(0,1.1fr) 46px;gap:8px}'+
  '#progBox .setrow{padding:8px 10px;border-radius:18px;background:var(--panel2);box-shadow:inset 0 0 0 1px var(--line);transition:box-shadow .2s,background-color .2s}'+
  '#progBox .card.ex .setrow input,#progBox .card.ex .setrow select{min-height:44px;padding:6px 4px;border-radius:12px;background:var(--panel)!important;text-align:center;font-size:17px}'+
  '#progBox .card.ex .setrow select{font-size:14px!important;text-align-last:center}'+
  '#progBox .card.ex .setrow button{min-height:44px;width:46px;border-radius:50%;padding:0;display:grid;place-items:center;background:transparent;box-shadow:inset 0 0 0 1.5px var(--line);color:var(--mute)}'+
  '#progBox .setrow.cur{box-shadow:inset 0 0 0 1.5px var(--gold)}'+
  '#progBox .card.ex .setrow.cur button[type=submit]{background:var(--gold);box-shadow:none;color:var(--ink)}'+
  '#progBox .setrow.ok{background:rgba(48,209,88,.10);box-shadow:inset 0 0 0 1px rgba(48,209,88,.35)}'+
  '#progBox .card.ex .setrow.ok input,#progBox .card.ex .setrow.ok select{background:transparent!important;color:var(--good)!important}'+
  '#progBox .card.ex .setrow.ok button{background:var(--good)!important;box-shadow:none;color:#fff!important}'+
  '#progBox .setrow .num{font-size:16px}#progBox .setrow.ok .num{color:var(--good)}'+
  '#progBox .rirhelp{margin-top:8px;padding:10px 12px;border-radius:14px;background:var(--panel2);font-size:13px;line-height:1.5;color:var(--mute)}'+
  '@media (prefers-reduced-motion:reduce){#progBox .setrow{transition:none}}';
  document.head.appendChild(st);
  function mark(){ document.querySelectorAll('#progBox .card.ex').forEach(function(c){ var rows=c.querySelectorAll('form.setrow'), first=null; rows.forEach(function(f){ if(!first&&!f.classList.contains('ok')) first=f; }); rows.forEach(function(f){ var w=f===first; if(f.classList.contains('cur')!==w) f.classList.toggle('cur',w); }); }); }
  var box=document.getElementById('progBox'); if(box) new MutationObserver(function(){ requestAnimationFrame(mark); }).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
})();

/* 5.11.26 (אביאל: "לא שמעתי. רוצה שישמעו את זה בנוסף למוזיקה, גם מחוץ לאפליקציה"): בתחילת מנוחה האפליקציה שולחת לשרת את זמן הסוף,
   והשרת שולח התראה עם צליל בדיוק אז. המוזיקה ממשיכה. כשהאפליקציה פתוחה בסוף המנוחה, מבטלים את ההתראה והפעמון הרגיל מצלצל */
(function(){ var sentEnd=0, dropped=0;
  function can(){ try{ return localStorage.getItem('aviel_push')==='1'&&'Notification' in window&&Notification.permission==='granted'; }catch(e){ return false; } }
  function send(end){ var seq=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    /* 5.11.26 ערב (אביאל: "5 התראות בסוף האימון"): הבקשה נשארת פתוחה עד סוף המנוחה. כ-GET הטלפון שלח אותה שוב לבד כשהחיבור נקטע ברקע,
       וכל שליחה חוזרת הוציאה עוד התראה. POST לא נשלח שוב אוטומטית */
    try{ fetch(API,{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({api:'restpush',t:T,p:{end:end,seq:seq}})}).catch(function(){}); }catch(e){} }
  setInterval(function(){ if(!can()) return; var E=typeof REST_END!=='undefined'?REST_END:0, now=Date.now();
    if(E&&E!==dropped&&E-now>8000&&Math.abs(E-sentEnd)>1500){ sentEnd=E; send(E); return; } /* מנוחה חדשה או ‎±15 */
    if(sentEnd&&(!E||(document.visibilityState==='visible'&&E-now<30000))){ dropped=E; sentEnd=0; send(0); } /* בוטלה, או שהאפליקציה פתוחה 30 שנ' לפני הסוף (לשרת לוקח כמה שניות לקבל את הביטול) */
  },500);
  /* יצאו מהאפליקציה אחרי שההתראה בוטלה: מחזירים אותה */
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState!=='hidden'||!can()) return; var E=typeof REST_END!=='undefined'?REST_END:0; if(E&&E-Date.now()>8000&&!sentEnd){ dropped=0; sentEnd=E; send(E); } });
  /* "סיימתי": המנוחה האחרונה מתבטלת, שלא תגיע התראה אחרי שהאימון נגמר */
  document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('#finish')){ var x=document.getElementById('restX'), r=document.getElementById('rest'); if(x&&r&&!r.hidden) x.click(); } },true);
})();



/* 5.11.26 (אביאל): כשחוזרים לאפליקציה — התראות "המנוחה נגמרה" נמחקות ממרכז העדכונים, שלא יצטברו */
(function(){ function clr(){ try{ if(!('serviceWorker' in navigator)) return; navigator.serviceWorker.ready.then(function(r){ return r.getNotifications?r.getNotifications():[]; }).then(function(ns){ (ns||[]).forEach(function(n){ if(n.tag==='rest') n.close(); }); }).catch(function(){}); }catch(e){} }
  clr(); document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') clr(); }); })();

/* 5.11.26 (אביאל: "עשיתי עדכון וזה הוציא אותי מהאימון"): אחרי רענון/עדכון באמצע אימון — חוזרים ישר לאימון שהיה פתוח */
(function(){ var n=0, t=setInterval(function(){ n++; if(n>40){ clearInterval(t); return; } var tb=document.getElementById('tabs'); if(!tb||tb.hidden||typeof P==='undefined'||!P) return; clearInterval(t); try{ if(woGet()){ PICK_ON=false; woResume(); } }catch(e){} },250); })();

/* 5.11.26 (בדיקת מסכים): מצב בהיר בבית — כרטיסי הזכוכית הכהים הופכים לבהירים וקריאים */
(function(){ var st=document.createElement('style'); st.textContent=
  ':root[data-theme="light"] #hx .gl{background:rgba(255,255,255,.9);color:var(--text);box-shadow:inset 0 0 0 1px var(--line)}'+
  ':root[data-theme="light"] #hx .gl small,:root[data-theme="light"] #hx .wk{color:var(--mute)!important}'+
  ':root[data-theme="light"] #hx .wk b{color:var(--text)}:root[data-theme="light"] #hx .wk:not(.on){box-shadow:inset 0 0 0 1px var(--line)}'+
  ':root[data-theme="light"] #hx .bar{background:rgba(0,0,0,.08)}';
  document.head.appendChild(st); })();

/* "סיימתי": בכניסה הבאה לאימונים — שוב רשימת האימונים */
document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('#finish')){ PICK_ON=true; PICK_FORCE=false; window.PICK_AT=0; } });

/* 5.11.26 (אביאל: "לרז אין טיימר ואין התראה, תעשה לכולם"): תרגיל בלי זמן מנוחה בתוכנית (ריק, "-") לא הפעיל טיימר בכלל.
   עכשיו: ברירת מחדל 1.5 דק׳, וגם מנוחה שנכתבה בשניות ("90", "60-90 שנ׳") מובנת */
restMin=function(r){ var t=String(r||'').replace(',','.'), m=t.match(/(\d+):(\d+)/); if(m) return Math.min(10,+m[1]+(+m[2])/60);
  var ns=(t.match(/\d+(\.\d+)?/g)||[]).map(Number).filter(function(x){ return x>0; }); if(!ns.length) return 1.5;
  var f=Math.max.apply(null,ns), sec=/שנ|sec/i.test(t)||f>=10; return Math.min(10,sec?f/60:f); };

/* 5.11.26 (בדיקת מסכים): ביומן מספרים של אלף ומעלה הוצגו בלי פסיק ("3600", "2088 קק״ל") מול "3,600" בבית. מיישרים: פסיק אלפים בכל מספר ביומן */
(function(){ if(!window.MutationObserver) return; var q=false; /* לשונית היומן נבנית מחדש אחרי הטעינה, אז מאזינים על כל הדף ומחפשים אותה בכל פעם */
  function fix(){ q=false; document.querySelectorAll('section[data-view="food"] .num').forEach(function(el){ if(el.children.length) return; var t=el.textContent, m=t.match(/^(\s*)(\d{4,6})(\s*קק״ל)?(\s*)$/); if(m) el.textContent=m[1]+(+m[2]).toLocaleString('he-IL')+(m[3]||'')+m[4]; }); }
  new MutationObserver(function(){ if(!q){ q=true; setTimeout(fix,80); } }).observe(document.body,{childList:true,subtree:true,characterData:true}); fix(); })();

(function(){ var st=document.createElement('style'); st.textContent=
  '.wnx{display:block;width:100%;text-align:start;border:0;border-radius:22px;padding:18px 18px 16px;margin:0 0 18px;background:var(--panel);color:var(--text);font:inherit;cursor:pointer}'+
  '.wnx small{display:block;font-size:12.5px;font-weight:600;color:var(--gold);margin-bottom:6px}.wnx b{display:block;font-size:22px;font-weight:800;line-height:1.2;overflow-wrap:break-word}'+
  '.wnx span{display:block;font-size:13.5px;font-weight:500;color:var(--mute);margin-top:6px}.wnx em{display:none}'+
  '.wnx i{display:block;font-style:normal;text-align:center;margin-top:16px;padding:14px;border-radius:999px;background:var(--cta);color:var(--cta-t);font-weight:600;font-size:16px}:root:not([data-theme="light"]) .wnx i{background:linear-gradient(180deg,var(--gold-hi),var(--gold) 55%,var(--gold-lo));box-shadow:inset 0 1px 0 var(--gold-edge)}'+
  '.wnx:focus-visible{outline:2px solid var(--text);outline-offset:3px}.wpk h2.wall{margin-top:0}';
  document.head.appendChild(st); })();

/* ===== 6.11.26 (אביאל: "מסך האימון מגושם"): מצב אימון נקי — בלי הסרגל העליון, ניווט תרגילים דק עם פס התקדמות, נתוני התרגיל בשורה אחת, שורות סטים בלי מסגרות (רק הסט הנוכחי מסומן) ===== */
(function(){ var st=document.createElement('style'); st.textContent=
  'body.wkin header{display:none}body.wkin #progBox{position:relative}'+
  'body.wkin #progBox .wback{font-size:13px;padding:8px 0;margin:0}'+
  'body.wkin #progBox > .sub:not(.wk1){font-size:15px;font-weight:700;line-height:1.3;margin:0!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
  'body.wkin #fxHead.fxhead{grid-template-columns:36px 1fr 36px;gap:4px;margin:8px 0 10px}'+
  'body.wkin #fxHead>b{font-size:14px;font-weight:600;color:var(--mute)}body.wkin #fxHead>b .num{color:var(--text);font-weight:800}'+
  'body.wkin .fxarr{width:36px;height:36px;padding:0;background:none;color:var(--mute)}body.wkin .fxarr svg{width:18px;height:18px}'+
  'body.wkin .fxdots{gap:4px;margin-top:4px}body.wkin .fxdots i,body.wkin .fxdots i.on{flex:1;width:auto;height:3px;border-radius:2px}'+
  'body.wkin #progBox .fxhead .fxlinks{position:absolute;top:0;inset-inline-end:0;gap:14px}body.wkin #progBox .fxhead .fxlinks .linkbtn{padding:8px 0;font-size:13px}'+
  'body.wkin #progBox .card.ex{padding:14px 14px 12px;gap:8px}'+
  'body.wkin #progBox .card.ex .spec{gap:0}'+
  'body.wkin #progBox .card.ex .spec>span{background:none;padding:0;border-radius:0;font-size:13px}'+
  'body.wkin #progBox .card.ex .spec>span+span{margin-inline-start:12px;padding-inline-start:12px;border-inline-start:1px solid var(--line)}'+
  'body.wkin #progBox .card.ex .spec span span{padding:0;margin:0;border:0}'+
  'body.wkin #progBox .setrow{padding:5px 8px;border-radius:14px;background:none;box-shadow:none}body.wkin #progBox .sets .sh{padding:0 8px}'+
  'body.wkin #progBox .card.ex .setrow input,body.wkin #progBox .card.ex .setrow select{min-height:40px;background:var(--panel2)!important}'+
  'body.wkin #progBox .card.ex .setrow button{min-height:40px;height:40px;width:40px;justify-self:center}'+
  'body.wkin #progBox .setrow.cur{background:color-mix(in srgb,var(--gold) 8%,transparent);box-shadow:inset 0 0 0 1px var(--gold)}'+
  'body.wkin #progBox .setrow.ok{background:rgba(48,209,88,.10);box-shadow:none}'+
  'body.wkin #progBox .card.ex .setrow.ok input,body.wkin #progBox .card.ex .setrow.ok select{background:transparent!important}';
  document.head.appendChild(st); })();

/* ===== 6.11.26 (אביאל אישר): יעד היום הוא השורה הראשית של כרטיס התרגיל — מספר גדול מיד מתחת לשם; ההסבר בשורה אחת, נגיעה פותחת אותו ===== */
(function(){ var st=document.createElement('style'); st.textContent=
  'body.wkin #progBox .card.ex>*{order:3}body.wkin #progBox .card.ex>.mu,body.wkin #progBox .card.ex>.nmrow,body.wkin #progBox .card.ex>.swapbox{order:0}body.wkin #progBox .card.ex>.tgt{order:1}body.wkin #progBox .card.ex>.spec,body.wkin #progBox .card.ex>.exnote,body.wkin #progBox .card.ex>.vid{order:2}'+
  'body.wkin #progBox .card.ex .tgt{padding:12px 14px;border-radius:14px;margin:4px 0 2px;column-gap:12px;row-gap:0;align-items:center}'+
  'body.wkin #progBox .card.ex .tgt span{font-size:13px;font-weight:600}'+
  'body.wkin #progBox .card.ex .tgt b{font-size:30px;line-height:1.1;letter-spacing:-.01em}'+
  'body.wkin #progBox .card.ex .tgt small{margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}'+
  'body.wkin #progBox .card.ex .tgt.open small{white-space:normal}';
  document.head.appendChild(st);
  document.addEventListener('click',function(e){ var t=e.target.closest&&e.target.closest('#progBox .card.ex .tgt'); if(t) t.classList.toggle('open'); }); })();
(function(){ var st=document.createElement('style'); st.textContent='body.wkin #progBox .card.ex .tgt.first b{font-size:20px;color:var(--text)}'; document.head.appendChild(st); })();

/* ===== 6.11.26 (אביאל: "להוסיף טכניקות אימון כמו סופר סט"): "אופן ביצוע" מהבונה הגיע עד היום למתאמן כהערה רגילה.
   עכשיו: שורת טכניקה בכרטיס (נגיעה פותחת הסבר), וסופרסט אמיתי — בלי מנוחה בין התרגילים, מעבר אוטומטי ביניהם, והמנוחה רק בסוף הסבב ===== */
var TQ=[
  {k:'ss',re:/סופר.?סט/,t:'סופרסט',how:'סט אחד בכל תרגיל ברצף, בלי מנוחה ביניהם. נחים רק בסוף הסבב, והאפליקציה מעבירה בין התרגילים לבד.'},
  {k:'drop',re:/דרופ.?סט/,t:'דרופ סט',s:'בסט האחרון',how:'בסט האחרון מגיעים לכשל, מורידים משקל וממשיכים מיד עד כשל נוסף. רושמים את החזרות במשקל המלא.'},
  {k:'rp',re:/רסט.?פאוז/,t:'רסט פאוז',s:'בסט האחרון',how:'בסט האחרון מגיעים לכשל, נחים כמה נשימות וממשיכים באותו משקל עוד כמה חזרות. רושמים את החזרות שלפני ההפסקה.'},
  {k:'fail',re:/עד כשל/,t:'עד כשל',s:'בסט האחרון',how:'בסט האחרון ממשיכים עד שאין עוד חזרה בטכניקה נקייה. בשאר הסטים משאירים חזרה או שתיים בכוח.'},
  {k:'tempo',re:/קצב איטי/,t:'ירידה איטית',s:'3 שניות',how:'בכל חזרה מורידים את המשקל לאט ועולים בקצב רגיל.'}
], TQ_MODES=['סופרסט עם התרגיל הבא','דרופ סט בסט האחרון','רסט פאוז בסט האחרון','סט אחרון עד כשל','קצב איטי בירידה (3 שניות)'], SS={skip:0,force:0,go:null};
function tqSS(e){ var n=String(e&&e.note||''); return /סופר.?סט/.test(n)&&!/הקודם/.test(n); }
function tqOf(e){ var n=String(e&&e.note||''); for(var q=1;q<TQ.length;q++) if(TQ[q].re.test(n)) return TQ[q]; return null; }
function tqGroups(){ var d=fxDays()[DAY], g={}; if(!d) return g; var ex=d.ex||[];
  for(var i=0;i<ex.length;i++){ if(g[i]||!tqSS(ex[i])) continue; var m=[i], j=i; while(j<ex.length-1&&tqSS(ex[j])){ j++; m.push(j); } if(m.length>1) m.forEach(function(x){ g[x]=m; }); } return g; }
function tqIdx(c,pos){ var f=c&&c.querySelector('form.setrow'); return f?+f.dataset.i:pos; }
function tqPos(i){ var cs=fxCards(); for(var q=0;q<cs.length;q++) if(tqIdx(cs[q],q)===i) return q; return -1; }
function tqOpen(i){ var p=tqPos(i); return p>=0&&fxOpen(fxCards()[p]); }
function tqDecor(){ var d=fxDays()[DAY]; if(!d) return; var G=tqGroups(), sw=applySwaps(d);
  fxCards().forEach(function(c,pos){ if(c.querySelector('.tq')) return; var i=tqIdx(c,pos), e=d.ex[i]; if(!e) return; var grp=G[i], t=grp?TQ[0]:tqOf(e); if(!t) return;
    var sub=t.s||''; if(grp) sub='עם '+grp.filter(function(x){ return x!==i; }).map(function(x){ return sw.ex[x]?sw.ex[x].ex:''; }).join(' ועם ');
    if(t.k==='tempo'){ var sm=String(e.note||'').match(/(\d+)\s*שניות/); if(sm) sub=sm[1]+' שניות'; }
    var el=document.createElement('div'); el.className='tq'; el.setAttribute('role','button'); el.tabIndex=0; el.setAttribute('aria-expanded','false');
    el.innerHTML='<b>'+esc(t.t)+'</b><span>'+esc(sub)+'</span><small>'+esc(t.how)+'</small>';
    var an=c.querySelector('.tgt')||c.querySelector('.swapbox')||c.querySelector('.nmrow'); if(an) an.parentNode.insertBefore(el,an.nextSibling); else c.insertBefore(el,c.firstChild);
    /* ההערה: בלי הטקסט של אופן הביצוע, שכבר מופיע בשורת הטכניקה */
    c.querySelectorAll('.exnote').forEach(function(n){ if(n.textContent!==String(e.note||'')) return; var tx=n.textContent; TQ_MODES.forEach(function(m){ tx=tx.split(m).join(''); }); tx=tx.replace(/^[\s.]+/,'').trim(); if(tx) n.textContent=tx; else n.remove(); }); }); }
var _renderTrainTq=renderTrain; renderTrain=function(){ var r=_renderTrainTq.apply(this,arguments); try{ tqDecor(); }catch(e){} return r; };
(function(){ var st=document.createElement('style'); st.textContent=
  '#progBox .card.ex .tq{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:8px;font-size:13px;line-height:1.4;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
  '#progBox .card.ex .tq b{color:var(--gold);font-weight:700}#progBox .card.ex .tq span{color:var(--mute);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
  '#progBox .card.ex .tq small{display:none;flex-basis:100%;font-size:13px;color:var(--mute);margin-top:2px}#progBox .card.ex .tq.open small{display:block}#progBox .card.ex .tq.open span{white-space:normal}'+
  '#progBox .card.ex .tq:focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:6px}body.wkin #progBox .card.ex>.tq{order:1}';
  document.head.appendChild(st);
  function tog(el){ el.classList.toggle('open'); el.setAttribute('aria-expanded',el.classList.contains('open')?'true':'false'); }
  document.addEventListener('click',function(e){ var t=e.target.closest&&e.target.closest('#progBox .card.ex .tq'); if(t) tog(t); });
  document.addEventListener('keydown',function(e){ if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('tq')){ e.preventDefault(); tog(e.target); } });
  /* סופרסט: אחרי סט בתרגיל שיש אחריו עוד תרגיל פתוח בסבב אין מנוחה; אחרי האחרון בסבב נחים וחוזרים לראשון */
  var _rs=window.restStart; window.restStart=function(min){ if(SS.skip){ SS.skip=0; return; } if(SS.force&&!(min>0)) min=SS.force; return _rs.call(this,min); };
  var _fa=fxAfterSet; fxAfterSet=function(){ if(SS.go!=null){ var j=SS.go; SS.go=null; if(!FXOFF){ fxGo(j); return; } } return _fa.apply(this,arguments); };
  document.addEventListener('submit',function(ev){ var f=ev.target; if(!f||!f.classList||!f.classList.contains('setrow')||f.classList.contains('ok')) return;
    var i=+f.dataset.i, grp=tqGroups()[i]; if(!grp) return; var d=fxDays()[DAY], later=grp.slice(grp.indexOf(i)+1).filter(tqOpen);
    SS.skip=later.length?1:0; SS.force=0; SS.go=null;
    if(!later.length&&!(restMin(d.ex[i].rest)>0)) for(var q=0;q<grp.length;q++){ var m=restMin(d.ex[grp[q]].rest); if(m>0){ SS.force=m; break; } }
    setTimeout(function(){ SS.skip=0; SS.force=0; if(!f.classList.contains('ok')) return; /* הסט לא נרשם (שדה חסר, לחיצה כפולה) */
      var tgt=-1, back=false;
      if(later.length){ tgt=tqPos(later[0]); var rx=document.getElementById('restX'), rb=document.getElementById('rest'); if(rx&&rb&&!rb.hidden) rx.click(); } /* מנוחה שעוד רצה מהסבב הקודם נעצרת */
      else { var open=grp.filter(tqOpen); if(open.length&&open[0]!==i){ tgt=tqPos(open[0]); back=true; } else if(!open.length&&i!==grp[grp.length-1]){ var lp=tqPos(grp[grp.length-1]); if(lp>=0&&lp+1<fxCards().length) tgt=lp+1; } }
      if(tgt<0) return; var cs=fxCards(), nm=cs[tgt]&&cs[tgt].querySelector('.nm')?cs[tgt].querySelector('.nm').textContent.trim():'';
      if(back){ var rn=document.getElementById('restN'); if(rn&&nm) rn.textContent='הבא: חוזרים ל'+nm; }
      if(document.getElementById('fxSet')) SS.go=tgt; else if(cs[tgt]) cs[tgt].scrollIntoView({block:'center',behavior:'smooth'}); },0); },true); })();

/* ===== 6.11.26 (אביאל אישר): משך האימון — נמדד מהסט הראשון עד "סיימתי", מופיע בסיכום, ומהמדידות משערים כמה ייקח האימון הבא.
   נשמר בטלפון (aviel_wodur) לפי שם האימון: ממוצע 3 האחרונים; לאימון שעוד לא נמדד — התוכנית כפול היחס האישי (בפועל / מתוכנן) ===== */
var WDUR_LAST=0, _woMinPlan=woMinutes;
function wdurKey(i){ var d=fxDays()[i]; return d?String(d.title||('אימון '+(i+1))):''; }
function wdurSave(t,end){ try{ if(!t||!t.start||!t.key) return 0; var m=Math.round((end-t.start)/60000); if(!(m>=5&&m<=240)) return 0; var H=ls('aviel_wodur',{})||{}, a=H[t.key]||[]; if(a.some(function(x){ return x.d===t.d; })) return m; a.push({d:t.d,m:m,p:t.plan||0}); H[t.key]=a.slice(-6); lsSet('aviel_wodur',H); return m; }catch(e){ return 0; } }
woMinutes=function(day){ var plan=_woMinPlan.apply(this,arguments); try{ var H=ls('aviel_wodur',{})||{}, a=H[String(day&&day.title||'')]||[], r5=function(x){ return Math.max(10,Math.round(x/5)*5); };
  if(a.length){ var l=a.slice(-3); return r5(l.reduce(function(s,x){ return s+x.m; },0)/l.length); }
  var rs=[]; Object.keys(H).forEach(function(k){ H[k].forEach(function(x){ if(x.p>0) rs.push(x.m/x.p); }); }); if(rs.length){ var r=rs.slice(-6).reduce(function(s,x){ return s+x; },0)/Math.min(6,rs.length); return r5(plan*Math.min(1.6,Math.max(0.6,r))); } }catch(e){} return plan; };
(function(){ var _apiD=api; api=function(a,p){ var r=_apiD.apply(this,arguments); if(a==='lift'){ try{ var t=ls('aviel_wot',null), k=wdurKey(DAY), now=Date.now(); if(!t||t.d!==TODAY||t.key!==k){ var d=fxDays()[DAY]; t={d:TODAY,key:k,start:now,plan:d?_woMinPlan(applySwaps(d)):0}; } t.last=now; lsSet('aviel_wot',t); }catch(e){} } return r; };
  /* אימון שנסגר לבד (בלי "סיימתי"): המשך נמדד עד הסט האחרון */
  try{ var t0=ls('aviel_wot',null); if(t0&&(t0.d!==TODAY||Date.now()-(+t0.last||0)>90*6e4)){ wdurSave(t0,+t0.last||0); localStorage.removeItem('aviel_wot'); } }catch(e){}
  document.addEventListener('click',function(e){ if(!(e.target.closest&&e.target.closest('#finish'))) return; try{ var t=ls('aviel_wot',null); WDUR_LAST=0; if(t&&t.d===TODAY&&t.key===wdurKey(DAY)){ WDUR_LAST=wdurSave(t,Date.now()); localStorage.removeItem('aviel_wot'); } }catch(er){} },true);
  var _sf=showFinish; showFinish=function(){ var r=_sf.apply(this,arguments); try{ var st=document.querySelector('.sheet-in.fin .fstats'); if(st&&WDUR_LAST){ var el=document.createElement('div'); el.className='fdur'; el.innerHTML='משך האימון <b class="num">'+WDUR_LAST+'</b> דק׳'; st.parentNode.insertBefore(el,st.nextSibling); } }catch(e){} return r; };
  var st=document.createElement('style'); st.textContent='.fin .fdur{text-align:center;font-size:14px;color:var(--mute);margin-top:10px}.fin .fdur b{color:var(--text);font-size:16px;font-weight:800}'; document.head.appendChild(st); })();

/* ===== 6.11.26 (אביאל אישר): לוח חודשי בהתקדמות — יום אימון מלא בזהב, נקודה ביום שקילה. הנתונים: הסטים שנרשמו (P.lifts) והשקילות (trkRows) ===== */
var MCAL=0; /* 0 = החודש הנוכחי, -1 = הקודם… */
function mcalDraw(){ try{ var ch=document.getElementById('chart'); if(!ch) return; var card=ch.closest('.card'), el=document.getElementById('mcal'); if(!card) return;
  if(!el){ el=document.createElement('div'); el.id='mcal'; el.className='card mcal'; card.parentNode.insertBefore(el,card.nextSibling); }
  var tr={}, wg={}, L=P&&P.lifts||{}; Object.keys(L).forEach(function(k){ (L[k].hist||[]).forEach(function(x){ if(x.d) tr[x.d]=1; }); });
  try{ trkRows().forEach(function(r){ if(r.kg!=null) wg[r.k]=1; }); }catch(e){}
  var now=new Date(), b=new Date(now.getFullYear(),now.getMonth()+MCAL,1), y=b.getFullYear(), m=b.getMonth(), n=new Date(y,m+1,0).getDate(), off=b.getDay(), nt=0, nw=0, h='';
  var MN=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
  for(var q=0;q<off;q++) h+='<i></i>';
  for(var d=1;d<=n;d++){ var k=y+'-'+('0'+(m+1)).slice(-2)+'-'+('0'+d).slice(-2), t=tr[k], w=wg[k]; if(t) nt++; if(w) nw++;
    h+='<i class="'+(t?'t':'')+(w?' w':'')+(k===TODAY?' now':'')+(k>TODAY?' fut':'')+'" aria-label="'+d+' ב'+MN[m]+(t?', אימון':'')+(w?', שקילה':'')+'"><span class="num">'+d+'</span></i>'; }
  el.innerHTML='<div class="row"><button type="button" class="mcn" data-mc="-1" aria-label="לחודש הקודם">'+IC_GO+'</button><b>'+MN[m]+' '+y+'</b><button type="button" class="mcn nx" data-mc="1" aria-label="לחודש הבא"'+(MCAL>=0?' disabled':'')+'>'+IC_GO+'</button></div>'+
    '<div class="mcw">'+['א','ב','ג','ד','ה','ו','ש'].map(function(x){ return '<span>'+x+'</span>'; }).join('')+'</div><div class="mcg">'+h+'</div>'+
    '<div class="mcs"><span><i class="t"></i><b class="num">'+nt+'</b> אימונים</span><span><i class="w"></i><b class="num">'+nw+'</b> שקילות</span></div>';
  el.querySelectorAll('[data-mc]').forEach(function(bt){ bt.onclick=function(){ MCAL=Math.min(0,MCAL+(+bt.dataset.mc)); mcalDraw(); }; }); }catch(e){} }
(function(){ var _ds=drawStrength; drawStrength=function(){ var r=_ds.apply(this,arguments); mcalDraw(); return r; };
  var _rn=render; render=function(){ var r=_rn.apply(this,arguments); mcalDraw(); return r; };
  var tb=document.querySelector('[data-tab=prog]'); if(tb) tb.addEventListener('click',function(){ setTimeout(mcalDraw,0); });
  var st=document.createElement('style'); st.textContent=
  '.mcal .row b{font-size:16px}.mcal .mcn{width:36px;height:36px;min-height:0;padding:0;background:none;border:0;box-shadow:none;color:var(--mute);display:flex;align-items:center;justify-content:center}.mcal .mcn svg{width:18px;height:18px}.mcal .mcn:not(.nx) svg{transform:scaleX(-1)}.mcal .mcn:disabled{opacity:.3}'+
  '.mcal .mcw,.mcal .mcg{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px 4px;justify-items:center}.mcal .mcw{margin:10px 0 6px;font-size:12px;color:var(--mute)}'+
  '.mcal .mcg i{position:relative;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13.5px;color:var(--text)}'+
  '.mcal .mcg i.fut{color:var(--mute);opacity:.5}.mcal .mcg i.t{background:var(--gold);color:#16130c;font-weight:800}.mcal .mcg i.now:not(.t){box-shadow:inset 0 0 0 1.5px var(--gold)}'+
  '.mcal .mcg i.w::after{content:"";position:absolute;bottom:-5px;width:4px;height:4px;border-radius:50%;background:var(--mute)}'+
  '.mcal .mcs{display:flex;gap:18px;justify-content:center;margin-top:16px;font-size:13.5px;color:var(--mute)}.mcal .mcs span{display:flex;align-items:center;gap:6px}.mcal .mcs b{color:var(--text)}'+
  '.mcal .mcs i{display:inline-block;border-radius:50%}.mcal .mcs i.t{width:10px;height:10px;background:var(--gold)}.mcal .mcs i.w{width:5px;height:5px;background:var(--mute)}';
  document.head.appendChild(st); })();

/* ===== 6.11.26 (אביאל: "עם תיאום איתי", "רק אם אישרתי"): תיאום עם אביאל מהבית — אירוע קרוב, או יום בלי מכון.
   הבקשה נשלחת אליו (api question) ושום דבר באפליקציה לא משתנה עד שהוא עונה. מה שנשלח נשאר בשורה עד שהתאריך עובר ===== */
function coordList(){ var a=ls('aviel_coord',[])||[]; return a.filter(function(x){ return x&&x.d>=TODAY; }); }
function coordFmt(d){ var p=String(d).split('-'); return (+p[2])+'/'+(+p[1]); }
function coordRow(){ try{ var a=document.getElementById('hWo')||document.getElementById('todayCard'); if(!a||!D) return; var el=document.getElementById('coordRow');
  if(!el){ el=document.createElement('div'); el.id='coordRow'; el.className='coord'; } if(el.previousElementSibling!==a) a.parentNode.insertBefore(el,a.nextSibling);
  var L=coordList(), gymSent=L.some(function(x){ return x.k==='gym'&&x.d===TODAY; }), noProg=P&&P.noProg;
  el.innerHTML=L.map(function(x){ return '<div class="cdp">נשלח לאביאל: '+esc(x.t)+(x.k==='ev'?', '+coordFmt(x.d):'')+'. מחכים לתשובה שלו.</div>'; }).join('')+
    '<div class="cdl"><button type="button" class="linkbtn" data-cd="ev">יש לי אירוע קרוב</button>'+(noProg||gymSent?'':'<button type="button" class="linkbtn" data-cd="gym">אני לא במכון היום</button>')+'</div>';
  el.querySelectorAll('[data-cd]').forEach(function(b){ b.onclick=function(){ coordOpen(b.dataset.cd); }; }); }catch(e){} }
function coordOpen(k){ var ev=k==='ev', opts=ev?['חתונה או אירוע','ארוחה במסעדה','ארוחה משפחתית','חופשה']:['בבית','במלון','בחוץ'], eq=['משקל גוף בלבד','משקולות','גומיות'], sel=-1, eqs={}, s=document.createElement('div');
  s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true'); s.setAttribute('aria-labelledby','cdT');
  var tm=new Date(); tm.setDate(tm.getDate()+60); var mx=tm.getFullYear()+'-'+('0'+(tm.getMonth()+1)).slice(-2)+'-'+('0'+tm.getDate()).slice(-2);
  s.innerHTML='<div class="sheet-in cds"><h2 id="cdT">'+(ev?'אירוע קרוב':'יום בלי מכון')+'</h2><p class="sub">'+(ev?'כותבים לי מה ומתי, ואני מחזיר לך בדיוק מה לאכול במקום מה באותו יום. עד שאני עונה ממשיכים רגיל.':'כותבים לי איפה את/ה ומה יש שם, ואני שולח אימון חלופי. האימון משתנה רק אחרי שאישרתי.')+'</p>'+
    '<div class="wfeel" id="cdK"><span>'+(ev?'מה האירוע?':'איפה מתאמנים היום?')+'</span>'+opts.map(function(o,i){ return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="false">'+o+'</button>'; }).join('')+'</div>'+
    (ev?'<label class="cdf"><span>מתי?</span><input type="date" id="cdD" min="'+TODAY+'" max="'+mx+'"></label>':'<div class="wfeel" id="cdE"><span>מה יש שם?</span>'+eq.map(function(o,i){ return '<button type="button" class="chip" data-i="'+i+'" aria-pressed="false">'+o+'</button>'; }).join('')+'</div>')+
    '<textarea id="cdN" rows="2" maxlength="300" placeholder="'+(ev?'יודעים מה מוגש? כותבים כאן או מצלמים את התפריט':'למשל: יש לי 40 דקות')+'" aria-label="הערה לאביאל"></textarea>'+
    (ev?'<label class="ghost" for="cdP" id="cdPL">צילום התפריט</label><input type="file" id="cdP" accept="image/*" hidden><div class="cdm" id="cdM" hidden></div>':'')+
    (ev?'':'<a class="ghost cdw" target="_blank" rel="noopener" href="https://wa.me/972537718200?text='+encodeURIComponent('היי אביאל, לא במכון היום. הנה סרטון של המקום והציוד שיש כאן.')+'">שליחת סרטון של המקום בווטסאפ</a>')+
    '<button type="button" class="installbtn" id="cdGo">שליחה לאביאל</button><button type="button" class="ghost" id="cdX">ביטול</button></div>';
  var close=function(){ s.remove(); };
  s.addEventListener('click',function(e){ if(e.target===s) close(); }); s.querySelector('#cdX').onclick=close;
  s.querySelectorAll('#cdK .chip').forEach(function(b){ b.onclick=function(){ sel=+b.dataset.i; s.querySelectorAll('#cdK .chip').forEach(function(x){ x.setAttribute('aria-pressed',x===b?'true':'false'); }); }; });
  s.querySelectorAll('#cdE .chip').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.i; eqs[i]=!eqs[i]; b.setAttribute('aria-pressed',eqs[i]?'true':'false'); }; });
  /* 6.11.26: צילום התפריט של האירוע — הקורא הקיים (menupick) מוציא את המנות, והן נשלחות לאביאל כטקסט */
  var menuTxt='', pIn=s.querySelector('#cdP');
  if(pIn) pIn.addEventListener('change',function(){ var f=this.files&&this.files[0], lb=s.querySelector('#cdPL'), bx=s.querySelector('#cdM'); this.value=''; if(!f) return;
    var d0=s.querySelector('#cdD').value, T0=targets(), left=(d0&&d0!==TODAY)?{k:T0['קלוריות']||0,p:T0['חלבון']||0,c:T0['פחמימות']||0,f:T0['שומן']||0}:foodLeft();
    lb.textContent='קורא את התפריט…'; shrink(f,1400,.8).then(function(img){ return api('menupick',{photo:img,left:left,want:sel>=0?opts[sel]:''}); }).then(function(r){ var P2=(r&&r.picks)||[];
      if(!P2.length){ menuTxt=''; bx.hidden=true; lb.textContent='צילום התפריט'; toast((r&&r.tip)||'לא הצלחתי לקרוא את התפריט, כותבים במילים',1); return; }
      menuTxt='בתפריט שצולם: '+P2.map(function(x){ return x.n+(x.k?' ('+x.k+' קק״ל'+(x.p?', '+x.p+' ג׳ חלבון':'')+')':''); }).join('; ')+'.';
      bx.innerHTML='<b>קראתי מהתפריט</b>'+P2.map(function(x){ return '<div>'+esc(x.n)+'</div>'; }).join('')+'<small>זה נשלח לאביאל יחד עם הבקשה, והוא מחליט מה במקום מה.</small>'; bx.hidden=false; lb.textContent='צילום אחר'; })
      .catch(function(e){ lb.textContent='צילום התפריט'; toast((e&&e.message)||'התמונה לא נטענה',1); }); });
  s.querySelector('#cdGo').onclick=function(){ var bt=this, note=s.querySelector('#cdN').value.trim(), d=ev?s.querySelector('#cdD').value:TODAY; if(menuTxt) note=(note?note.slice(0,150).replace(/[.\s]+$/,'')+'. ':'')+menuTxt;
    if(sel<0){ toast(ev?'בוחרים מה האירוע':'בוחרים איפה מתאמנים',1); return; } if(ev&&!(d>=TODAY)){ toast('בוחרים תאריך',1); return; }
    var has=eq.filter(function(o,i){ return eqs[i]; }), q=ev?'תיאום אירוע: '+opts[sel]+' בתאריך '+coordFmt(d)+'.'+(note?' '+note:''):'לא במכון היום: '+opts[sel]+(has.length?', יש '+has.join(' ו'):'')+'. צריך אימון חלופי להיום.'+(note?' '+note:'');
    bt.disabled=true; bt.textContent='שולח…';
    api('question',{q:q}).then(function(){ var a=coordList(); a.push({k:k,d:d,t:opts[sel],at:Date.now()}); lsSet('aviel_coord',a); close(); coordRow(); toast(ev?'נשלח לאביאל. התשובה תגיע לכאן ותקפוץ לך בטלפון':'נשלח לאביאל. האימון משתנה רק אחרי שהוא מאשר'); })
      .catch(function(e){ bt.disabled=false; bt.textContent='שליחה לאביאל'; toast((e&&e.message)||'לא נשלח, נסו שוב',1); }); };
  document.body.appendChild(s); }
(function(){ var _rc=render; render=function(){ var r=_rc.apply(this,arguments); coordRow(); return r; };
  var _hw=homeWorkout; homeWorkout=function(){ var r=_hw.apply(this,arguments); coordRow(); return r; };
  var st=document.createElement('style'); st.textContent=
  '.coord{display:flex;flex-direction:column;gap:8px;padding:0 4px}.coord .cdl{display:flex;gap:8px;flex-wrap:wrap}#coordRow .cdl .linkbtn{font-size:13px;font-weight:500;min-height:34px;padding:0 14px;border:1px solid var(--line);border-radius:999px;color:var(--mute);text-decoration:none}.coord .cdp{order:2;font-size:12.5px;color:var(--mute);line-height:1.45;padding:0 2px}'+
  '.cds .sub{margin:0 0 4px;font-size:14.5px;line-height:1.5}.cds .cdf{display:flex;flex-direction:column;gap:6px;margin:12px 0 4px;font-size:14px;color:var(--mute)}.cds .cdf input{width:100%}.cds textarea{width:100%;margin-top:12px}.sheet-in.cds .ghost{margin-top:8px}.sheet-in.cds a.cdw{display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:46px;margin-top:10px;border-radius:999px}.cds .cdm{margin-top:10px;font-size:14px;line-height:1.5;display:flex;flex-direction:column;gap:2px}.cds .cdm small{color:var(--mute);margin-top:4px}.sheet-in.cds .chip[aria-pressed=true]{background:var(--gold);color:#16130c}';
  document.head.appendChild(st); })();
/* 6.11.26 (v305): מסך האימון נקי — הזהב רק בכפתור הסט ובפס ההתקדמות; כרטיס "הבא בתור" קטן יותר */
(function(){ var st=document.createElement('style'); st.textContent=
  '#progBox .card.ex .tgt,body.wkin #progBox .card.ex .tgt{background:none;padding:2px 0 6px;margin:8px 0 4px;border-radius:0}'+
  '#progBox .card.ex .tgt b,body.wkin #progBox .card.ex .tgt b{color:var(--text)}body.wkin #progBox .card.ex .tgt b{font-size:26px}'+
  '#progBox .setrow.cur,body.wkin #progBox .setrow.cur{background:none;box-shadow:none}'+
  'body.wkin #progBox .setrow:not(.cur) .pvv{display:none}'+
  '#progBox .card.ex .mu{color:var(--mute);font-weight:600}#progBox .setrow .num{color:var(--mute)}#progBox .setrow.cur .num{color:var(--text)}#progBox .setrow.ok .num{color:var(--good)}'+
  '#progBox .card.ex .exthumb{border:0}'+
  '.wnx{padding:14px 16px;margin-bottom:16px}.wnx small{font-size:12px;margin-bottom:4px}.wnx b{font-size:18px;font-weight:700;line-height:1.25}.wnx span{font-size:13px;margin-top:4px}.wnx i{margin-top:12px;padding:11px;font-size:15px}';
  document.head.appendChild(st); })();
/* 7.11.26 (v307, אביאל: "מסך האימון יותר מינימליסטי"): בתוך האימון — בלי כרטיס סביב התרגיל, בלי תווית שריר, הסטים שעוד לא בתור מעומעמים */
(function(){ var st=document.createElement('style'); st.textContent=
  'body.wkin #progBox .card.ex{background:none;box-shadow:none;padding:4px 2px 8px}body.wkin #progBox .card.ex>.mu{display:none}'+
  'body.wkin #progBox>.sub{font-size:13px;font-weight:500;color:var(--mute)}'+
  'body.wkin #progBox .card.ex .spec,body.wkin #progBox .card.ex .spec b,body.wkin #progBox .card.ex .spec span{font-size:13px;color:var(--mute);font-weight:500}'+
  'body.wkin #progBox .card.ex .swapbtn{background:none}'+
  'body.wkin #progBox .setrow:not(.cur):not(.ok){opacity:.38}body.wkin #progBox .setrow:focus-within{opacity:1}'+
  'body.wkin #progBox .fxnext{background:none;box-shadow:none;border-radius:0;border-top:1px solid var(--line);padding-inline:2px}';
  document.head.appendChild(st); })();
/* 7.11.26 (v308, אביאל: "יותר מדי מלל, ולמעלה ישר תרגיל 1 מתוך 11"): המסך נפתח במונה התרגילים; כותרת האימון ירדה, הניווט עבר לתחתית, ההסבר על היעד נפתח בלחיצה על המספר */
(function(){ var st=document.createElement('style'); st.textContent=
  'body.wkin #progBox>.sub,body.wkin #progBox .wback+.sub{display:none!important}body.wkin #progBox{padding-bottom:150px}body.wkin #progBox .fxhead{margin-top:0}'+
  'body.wkin #progBox .wback{position:absolute;bottom:98px;inset-inline-start:0;margin:0}'+
  'body.wkin #progBox .fxhead .fxlinks{top:auto;bottom:98px}body.wkin #progBox .fxhead .fxlinks .linkbtn{color:var(--mute);font-weight:600}'+
  'body.wkin #progBox .card.ex .spec{display:none}'+
  'body.wkin #progBox .card.ex .tgt:not(.first):not(.st) span{display:none}body.wkin #progBox .card.ex .tgt:not(.first):not(.st) small{display:none}'+
  'body.wkin #progBox .card.ex .tgt.open:not(.first):not(.st) small{display:block;white-space:normal}body.wkin #progBox .card.ex .tgt{cursor:pointer}';
  document.head.appendChild(st); })();
/* 7.11.26 (v310, אביאל אישר): "בחירה" בעמודת "עוד כמה יכולת?" רק בסט הנוכחי; בסטים שעוד לא בתור קו קטן. בפתיחת הרשימה המילה חוזרת */
(function(){ function dash(){ try{ if(!document.body.classList.contains('wkin')) return; document.querySelectorAll('#progBox form.setrow select').forEach(function(s){ var o=s.options[0]; if(!o||o.value!=='') return; var f=s.closest('form.setrow'), t=(f.classList.contains('cur')||document.activeElement===s)?'בחירה':'–'; if(o.textContent!==t) o.textContent=t; }); }catch(e){} }
  var box=document.getElementById('progBox'); if(box&&window.MutationObserver) new MutationObserver(dash).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  document.addEventListener('focusin',dash); document.addEventListener('focusout',function(){ setTimeout(dash,0); });
  var _rtD=renderTrain; renderTrain=function(){ var r=_rtD.apply(this,arguments); dash(); return r; }; })();
/* 7.11.26 (v311, אביאל: "על הבוקר נשאר הכול, שייפתח רק מ-19, ותחשבו איך לייעל"): "מה לאכול עם מה שנשאר" מופיע רק מ-19:00 (או כשכבר נאכלו 70% מהיום).
   ההצעות: קודם מה שהמתאמן/ת באמת אוכל/ת (אחרונים), הכמות מותאמת לפער (חצאי מנות), ושורה אחת שאומרת מה חסר */
eatHelpDraw=function(){ var tot=document.getElementById('fTot'); if(!tot||FVIEW) return; var old=document.getElementById('eatHelp'); if(old) old.remove();
  var T=targets(), tk=+T['קלוריות']||0, tp=+T['חלבון']||0; if(!tk) return; var it=(FDAY&&FDAY.items||[]), k=it.reduce(function(a,x){ return a+(+x.k||0); },0), p=it.reduce(function(a,x){ return a+(+x.p||0); },0), lk=Math.round(tk-k), lp=Math.max(0,Math.round(tp-p));
  if(lk<80||!it.length) return; if(new Date().getHours()<19&&k<tk*0.7) return;
  var w=document.createElement('div'); w.id='eatHelp'; w.className='eathelp'; w.innerHTML='<button type="button" class="linkbtn">איך לסגור את היום?</button>'; tot.appendChild(w);
  w.querySelector('button').onclick=function(){ var needP=tp&&lp>=15, k100=function(x){ return +x.k100||(4*x.p+4*x.c+9*x.fat); };
    var rec=(ls('aviel_food_recent',[])||[]).map(function(x){ return {name:x.name,p:+x.p||0,c:+x.c||0,fat:+x.fat||0,g:+x.g||100,kk:k100({p:+x.p||0,c:+x.c||0,fat:+x.fat||0,k100:x.k100}),rc:1,units:x.units}; });
    var db=FOODS.map(function(f){ return {name:f[0],p:+f[2]||0,c:+f[3]||0,fat:+f[4]||0,g:+f[5]||100,kk:4*f[2]+4*f[3]+9*f[4]}; })
      .concat((typeof EXTRA!=='undefined'?EXTRA:[]).filter(function(f){ return +f.k100>0; }).map(function(f){ return {name:f.name+(f.brand?' '+f.brand:''),p:+f.p||0,c:+f.c||0,fat:+f.fat||0,g:+f.g||100,kk:+f.k100,ex:f}; }));
    var pool=rec.concat(db).filter(function(x){ return x.kk>0&&x.g>0; }).map(function(x){
      /* כמות: מה שסוגר את החלבון (או עד 350 קק״ל כשהחלבון סגור), בלי לעבור את הקלוריות, בחצאי מנות בין חצי לכפול */
      var want=needP&&x.p>0?Math.min(Math.min(lp,50)/x.p*100,lk/x.kk*100):Math.min(lk,350)/x.kk*100, n=Math.max(0.5,Math.min(2,Math.round(want/x.g*2)/2)), g=Math.round(x.g*n);
      x.n=n; x.gg=g; x.k=x.kk*g/100; x.pp=x.p*g/100; return x; }).filter(function(x){ return x.k>=60&&x.k<=lk+30&&(needP?(x.rc?x.pp>=8:x.pp*4/x.k>=0.4):!!x.rc); });
    pool.forEach(function(x){ x.sc=needP?(Math.min(x.pp,lp)/Math.max(lp,1))*0.6+(x.pp*4/x.k)*0.4:1-Math.abs(x.k-Math.min(lk,350))/Math.max(lk,350); if(x.rc) x.sc*=1.35; });
    pool.sort(function(a,b){ return b.sc-a.sc; });
    var GRP=[/בקר|שייטל|פילה|כתף|אנטריקוט|סינטה|אסאדו|בשר/,/עוף|הודו|פרגי|פסטרמה|שניצל/,/טונה|סלמון|דג|אמנון|לברק|דניס|בורי/,/קוטג|גבינ|יוגורט|לבנה|חלב|סקייר|מעדן/,/ביצ|חביתה/,/אבקת|חטיף|שייק|גיינר/], seen={}, top=pool.filter(function(x){ var key=x.name.split(' ')[0]; for(var gi=0;gi<GRP.length;gi++){ if(GRP[gi].test(x.name)){ key='g'+gi; break; } } if(seen[key]) return false; seen[key]=1; return true; }).slice(0,3);
    if(!top.length){ w.innerHTML='<div class="sub">'+(needP?'לא מצאתי משהו שמתאים בדיוק. מחפשים למעלה לפי שם.':'החלבון סגור. נשארו <span class="num">'+lk+'</span> קק״ל, בוחרים מהתפריט מה שבא.')+'</div>'; return; }
    var tight=needP&&lk<lp*6, head=needP?(tight?'חסרים <span class="num">'+lp+'</span> ג׳ חלבון ונשארו רק <span class="num">'+lk+'</span> קק״ל. הכי קרוב שאפשר:':'חסר בעיקר חלבון: <span class="num">'+lp+'</span> ג׳, בתוך <span class="num">'+lk+'</span> קק״ל.'):'החלבון סגור. נשארו <span class="num">'+lk+'</span> קק״ל:';
    w.innerHTML='<div class="sub">'+head+'</div>'+top.map(function(x,i){ return '<button type="button" class="ehrow" data-eh="'+i+'"><span><b>'+esc(x.name)+'</b><small><span class="num">'+x.gg+'</span> ג׳, <span class="num">'+Math.round(x.k)+'</span> קק״ל, <span class="num">'+Math.round(x.pp)+'</span> ג׳ חלבון</small></span><em>הוספה</em></button>'; }).join('');
    w.querySelectorAll('[data-eh]').forEach(function(b){ b.onclick=function(){ var x=top[+b.dataset.eh]; if(x.ex&&x.n===1) pickExtra(x.ex); else pick({name:x.name,p:x.p,c:x.c,fat:x.fat,k100:x.ex?x.kk:0,units:[['מנה',x.gg]],g:x.gg}); var a=document.getElementById('fAdd'); if(a) a.scrollIntoView({block:'center',behavior:'smooth'}); }; }); }; };

/* 8.11.26 (אביאל, "תעשה כמו שם"): בחירת RIR בסט הנוכחי = שורת 6 עיגולים עם מילה ופס צבע. לחיצה אחת בוחרת, רושמת את הסט ומפעילה טיימר. הרשימה הנפתחת מוסתרת ומקבלת את הערך */
(function(){ var RL=[['5','קל'],['4','בינוני'],['3','בינוני-קשה'],['2','קשה'],['1','קשה מאוד'],['0','כשל']];
  var st=document.createElement('style'); st.textContent='.rirp{margin:6px 0 12px;padding:12px 4px 10px;text-align:center}.rirp .rq{font-size:14px;color:var(--mute);margin-bottom:10px}.rirp .rr{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}.rirp button{background:none;border:0;padding:0;color:var(--text);font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px}.rirp button b{width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:600;transition:background-color .15s,border-color .15s}.rirp button small{font-size:11px;color:var(--mute);white-space:nowrap}.rirp button[aria-pressed="true"] b{background:var(--cta,#c9a45c);border-color:transparent;color:#111}.rirp button:focus-visible b{outline:2px solid var(--cta,#c9a45c);outline-offset:2px}.rirp .rbar{height:4px;border-radius:2px;margin:10px 8px 0;background:linear-gradient(90deg,#d64545,#e0a23a 50%,#3fae6a)}'+
    /* 8.11.26 (אביאל): בלי כפילות — באימון הרשימה הנפתחת מוסתרת, נשארים רק העיגולים */
    'body.wkin #progBox .sets .sh,body.wkin #progBox .setrow{grid-template-columns:22px minmax(0,1fr) minmax(0,1fr) 46px}body.wkin #progBox .setrow select,body.wkin #progBox .sets .sh span:nth-child(4){display:none}';
  document.head.appendChild(st);
  function place(){ try{ var box=document.getElementById('progBox'); if(!box) return; var cur=document.body.classList.contains('wkin')?box.querySelector('form.setrow.cur'):null, sl=cur&&cur.querySelector('select[data-rk]'), old=box.querySelector('.rirp');
      if(!sl){ if(old) old.remove(); return; }
      if(old&&old.previousElementSibling===cur&&old.dataset.for===sl.dataset.rk+'|'+cur.dataset.i){ old.querySelectorAll('button').forEach(function(b){ var on=b.dataset.v===sl.value; if(b.getAttribute('aria-pressed')!==String(on)) b.setAttribute('aria-pressed',String(on)); }); return; }
      if(old) old.remove();
      var w=document.createElement('div'); w.className='rirp'; w.dataset.for=sl.dataset.rk+'|'+cur.dataset.i;
      w.innerHTML='<div class="rq">כמה חזרות נשארו לך עד כשל?</div><div class="rr" role="group" aria-label="כמה חזרות נשארו עד כשל">'+RL.map(function(r){ return '<button type="button" data-v="'+r[0]+'" aria-pressed="'+(sl.value===r[0])+'"><b>'+r[0]+'</b><small>'+r[1]+'</small></button>'; }).join('')+'</div><div class="rbar"></div>';
      cur.insertAdjacentElement('afterend',w);
      w.querySelectorAll('button').forEach(function(b){ b.onclick=function(){ sl.value=b.dataset.v; sl.dispatchEvent(new Event('change',{bubbles:true})); w.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-pressed',String(x===b)); });
          /* 8.11.26 (אביאל): הבחירה היא הסיום — הסט נרשם והטיימר מתחיל, בלי עוד אישור */
          if(!cur.classList.contains('ok')) setTimeout(function(){ if(cur.requestSubmit) cur.requestSubmit(); else cur.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})); },120); }; });
    }catch(e){} }
  var t=0; function soon(){ if(t) return; t=setTimeout(function(){ t=0; place(); },30); }
  var go=function(){ var box=document.getElementById('progBox'); if(!box) return setTimeout(go,700); new MutationObserver(function(ms){ if(ms.every(function(m){ return m.target.closest&&m.target.closest('.rirp'); })) return; soon(); }).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['class']}); place(); };
  go(); })();

/* 9.11.26 (אביאל: 99 → 103.2 → 101.6 בשלושה ימים): שקילה שקופצת ביותר מק״ג מהממוצע של השבוע — הסבר מיד אחרי השמירה, שלא ייבהלו ולא יתחילו להרעיב/לפצות. אביאל מקבל במקביל התראה מהעוזרת עם הודעה מוכנה */
(function(){ var st=document.createElement('style'); st.textContent='.wjn{position:fixed;left:0;right:0;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:140;margin:0 max(12px,env(safe-area-inset-left,0px));padding:16px 16px 12px;border-radius:20px;background:var(--panel2,#202026);box-shadow:inset 0 0 0 1px var(--line,rgba(255,255,255,.12));color:var(--text,#f3ede2);font-size:14.5px;line-height:1.55}.wjn b{display:block;font-size:16px;margin-bottom:4px}.wjn .num{color:var(--gold,#d6b066);font-weight:700}.wjn button{margin-top:10px;width:100%;min-height:44px;border-radius:999px;border:0;background:var(--gold,#d6b066);color:var(--ink,#111);font:inherit;font-weight:700}.wjn button:focus-visible{outline:2px solid var(--text,#fff);outline-offset:2px}';
  document.head.appendChild(st);
  function avg7(){ var day=function(n){ var t=new Date(); t.setHours(12,0,0,0); t.setDate(t.getDate()-n); return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2); };
    var v=((D&&D.hist)||[]).filter(function(r){ return r&&+r[1]>0&&String(r[0])>day(8)&&String(r[0])<TODAY; }).map(function(r){ return +r[1]; }); if(v.length<3) return null;
    var m=v.slice().sort(function(a,b){ return a-b; })[Math.floor(v.length/2)], ok=v.filter(function(x){ return Math.abs(x-m)<=1.5; }); return ok.reduce(function(a,b){ return a+b; },0)/ok.length; }
  function note(kg){ var a=avg7(); if(a==null||!(kg>0)) return; var d=Math.round((kg-a)*10)/10; if(Math.abs(d)<=1) return; var A=Math.round(a*10)/10;
    var old=document.querySelector('.wjn'); if(old) old.remove(); var w=document.createElement('div'); w.className='wjn'; w.setAttribute('role','status');
    w.innerHTML=d>0?'<b>המספר של היום קפץ, וזה בסדר</b>היום <span class="num">'+kg+'</span> מול ממוצע של <span class="num">'+A+'</span> בשבוע האחרון. קפיצה של יום זה מים, מלח ופחמימות, לא שומן. ממשיכים כרגיל לפי התפריט, בלי להוריד אוכל ובלי לפצות. מה שקובע זה הממוצע השבועי.<button type="button">הבנתי</button>'
      :'<b>ירידה חדה של יום</b>היום <span class="num">'+kg+'</span> מול ממוצע של <span class="num">'+A+'</span> בשבוע האחרון. ירידה כזו ביום אחד היא בעיקר מים, אז לא משנים כלום וממשיכים לפי התפריט. מה שקובע זה הממוצע השבועי.<button type="button">הבנתי</button>';
    document.body.appendChild(w); w.querySelector('button').onclick=function(){ w.remove(); }; }
  var _wj=api; api=function(a,p){ var r=_wj.apply(this,arguments); if(a==='weigh'&&p&&r&&r.then) r.then(function(){ try{ note(+p.kg); }catch(e){} },function(){}); return r; };
})();

/* 9.11.26 (אביאל אישר): − / + ליד ק״ג וחזרות בסט הנוכחי באימון — בלי לפתוח מקלדת במכון. חזרות ±1, ק״ג ±2.5 (עד 10 ק״ג: ±1). ההקלדה עדיין עובדת */
(function(){ var st=document.createElement('style'); st.textContent='body.wkin #progBox .setrow .stp{display:grid;grid-template-columns:30px minmax(0,1fr) 30px;align-items:center;gap:2px;min-width:0}body.wkin #progBox .setrow .stp input{min-width:0;width:100%}body.wkin #progBox .setrow .stp>button{all:unset;box-sizing:border-box;height:40px;width:30px;display:grid;place-items:center;border-radius:12px;color:var(--text,#f3ede2);font-size:20px;font-weight:600;cursor:pointer;-webkit-tap-highlight-color:transparent}body.wkin #progBox .setrow .stp>button:active{background:var(--panel2,rgba(255,255,255,.08))}body.wkin #progBox .setrow .stp>button:focus-visible{outline:2px solid var(--gold,#d6b066)}body.wkin #progBox .setrow:not(.cur) .stp>button,body.wkin #progBox .setrow.ok .stp>button{visibility:hidden}';
  document.head.appendChild(st);
  function step(inp,kgCol,dir){ var v=parseFloat(String(inp.value).replace(',','.'))||0, c=inp.closest('.card.ex'), nm=c&&c.querySelector('.nm')?c.querySelector('.nm').textContent.trim():'', pi=(typeof P!=='undefined'&&P&&P.inc&&+P.inc[nm])||0, s=kgCol?(pi||(v>10?2.5:1)):1, /* הקפיצה של התרגיל מהתוכנית (כבל 1, מוט 2.5, רגליים 5) */ n=Math.max(0,Math.round((v+dir*s)*100)/100); if(!kgCol&&n<1) n=1; inp.value=n; inp.dispatchEvent(new Event('input',{bubbles:true})); inp.dispatchEvent(new Event('change',{bubbles:true})); }
  function wrap(){ try{ if(!document.body.classList.contains('wkin')) return; var f=document.querySelector('#progBox form.setrow.cur'); if(!f) return; var ins=f.querySelectorAll('input');
      [].forEach.call(ins,function(inp,j){ if(j>1||inp.parentNode.classList.contains('stp')||inp.disabled) return; var w=document.createElement('span'); w.className='stp';
        var mk=function(t,d,lab){ var b=document.createElement('button'); b.type='button'; b.textContent=t; b.setAttribute('aria-label',lab); b.onclick=function(ev){ ev.preventDefault(); step(inp,j===0,d); }; return b; };
        inp.parentNode.insertBefore(w,inp); w.appendChild(mk('+',1,j?'עוד חזרה':'להוסיף משקל')); w.appendChild(inp); w.appendChild(mk('−',-1,j?'חזרה פחות':'להוריד משקל')); }); }catch(e){} }
  var t=0; function soon(){ if(t) return; t=setTimeout(function(){ t=0; wrap(); },40); }
  var go=function(){ var box=document.getElementById('progBox'); if(!box) return setTimeout(go,700); new MutationObserver(function(ms){ if(ms.every(function(m){ return m.target.closest&&(m.target.closest('.stp')||m.target.closest('.rirp')); })) return; soon(); }).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['class']}); wrap(); };
  go(); })();

/* 9.11.26 (אביאל: "גם וגם"): "השבוע שלך במסך אחד" — משקל לפי ממוצע 7 ימים בלי שקילה חריגה (כמו בכרטיס בבית), עד 3 שיאים של השבוע, ושיתוף כתמונת סטורי ולא רק טקסט */
(function(){ var _wr=weekReport;
  function wavg(a,b){ var day=function(n){ var t=new Date(); t.setHours(12,0,0,0); t.setDate(t.getDate()-n); return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2); };
    var v=((D&&D.hist)||[]).filter(function(r){ return r&&+r[1]>0&&String(r[0])>day(a)&&String(r[0])<=day(b); }).map(function(r){ return +r[1]; }); if(!v.length) return null; var m=v.slice().sort(function(x,y){ return x-y; })[Math.floor(v.length/2)], ok=v.filter(function(x){ return Math.abs(x-m)<=1.5; }); return ok.reduce(function(x,y){ return x+y; },0)/ok.length; }
  weekReport=function(){ var r=_wr(); try{ var n=wavg(7,0), p=wavg(14,7); if(n!=null&&p!=null){ var d=Math.round((n-p)*10)/10; r.rows[0]=['משקל (ממוצע שבועי)',(d>0?'+':'')+d+' ק״ג',1]; r.avg=Math.round(n*10)/10; r.wd=d; }
      var keys=weekKeys(), prs=[]; Object.keys((P&&P.lifts)||{}).forEach(function(ex){ var h=P.lifts[ex].hist||[], before=h.filter(function(x){ return x.d&&x.d<keys[0]; }); if(!before.length) return; var old=Math.max.apply(null,before.map(function(x){ return +x.kg; })), wk=h.filter(function(x){ return x.d>=keys[0]; }); if(!wk.length) return; var top=Math.max.apply(null,wk.map(function(x){ return +x.kg; })); if(top>old) prs.push({ex:ex,kg:top,up:Math.round((top-old)*100)/100}); });
      prs.sort(function(a,b){ return b.up-a.up; }); r.prs=prs.slice(0,3); }catch(e){} return r; };
  function weekCanvas(r){ var c=document.createElement('canvas'); c.width=1080; c.height=1920; var x=c.getContext('2d'), W=1080, G='#d6b066', IV='#f3ede2', MU='#a59c8d', serif="'Frank Ruhl Libre', Georgia, serif", sans="'Assistant', Arial, sans-serif";
    x.fillStyle='#0e0d0b'; x.fillRect(0,0,W,1920); x.strokeStyle='rgba(214,176,102,.55)'; x.lineWidth=3; x.strokeRect(54,54,W-108,1920-108); x.direction='rtl'; x.textAlign='center';
    x.fillStyle=G; x.font='800 46px '+sans; x.save(); x.direction='ltr'; x.fillText('A V I E L   A M I R A',W/2,200); x.restore();
    x.fillStyle=IV; x.font='700 92px '+serif; x.fillText('השבוע שלי',W/2,400); x.fillStyle=G; x.fillRect(W/2-60,450,120,3);
    var y=600; r.rows.forEach(function(row){ x.textAlign='right'; x.fillStyle=MU; x.font='600 46px '+sans; x.fillText(row[2]?'משקל, ממוצע שבועי (ק״ג)':row[0],W-150,y); x.fillStyle=IV; x.font='700 56px '+sans; x.save(); x.direction='ltr'; x.textAlign='left'; x.fillText(String(row[1]).replace(' ק״ג','').replace(' מתוך ','/'),150,y); x.restore(); y+=105; });
    if(r.prs&&r.prs.length){ y+=40; x.textAlign='center'; x.fillStyle=G; x.font='700 64px '+serif; x.fillText(r.prs.length>1?'שיאים חדשים':'שיא חדש',W/2,y); y+=90; r.prs.forEach(function(p){ x.fillStyle=IV; x.font='600 46px '+sans; x.fillText(p.ex.length>26?p.ex.slice(0,25)+'…':p.ex,W/2,y); x.fillStyle=G; x.font='700 52px '+sans; x.fillText(p.kg+' ק״ג, עלייה של '+p.up,W/2,y+64); y+=140; }); }
    x.textAlign='center'; x.fillStyle=G; x.font='800 48px '+sans; x.save(); x.direction='ltr'; x.fillText('@avielife1',W/2,1760); x.restore(); return c; }
  var _show=weekReportShow; weekReportShow=function(){ _show(); try{ var r=weekReport(), box=document.querySelector('.msbox.wrep'); if(!box) return; var note=box.querySelector('.msnote');
      if(r.prs&&r.prs.length){ var h=(r.prs.length>1?'שיאים של השבוע: ':'שיא של השבוע: ')+r.prs.map(function(p){ return '<b>'+esc(p.ex)+'</b> '+p.kg+' ק״ג'; }).join(' · '); if(note) note.innerHTML=h; else { note=document.createElement('p'); note.className='msnote'; note.innerHTML=h; box.querySelector('.wrl').after(note); } } else if(note) note.remove();
      var b=box.querySelector('#wrShare'); if(b){ b.textContent='שיתוף לסטורי'; b.onclick=function(){ shareStory(b,{canvas:function(){ return weekCanvas(r); }}); }; } }catch(e){} };
})();

/* 9.11.26 (אביאל: "אי אפשר למלא ימים אחורה את המשקל אם מישהו שכח"): לוחצים על יום קודם בשורת 7 הימים → השקילה הבאה נרשמת לאותו יום (השרת מקבל עד שבוע אחורה). לחיצה נוספת / על היום → חוזרים להיום */
(function(){ var WD=null; var st=document.createElement('style'); st.textContent='#week .day{cursor:pointer}#week .day.wpick .dot{box-shadow:0 0 0 2px var(--gold,#d6b066)}#wBack{font-size:13px;color:var(--gold,#d6b066);margin-top:8px}'; document.head.appendChild(st);
  function lab(d){ var p=String(d).split('-'); return p[2]+'/'+p[1]; }
  function mark(){ var wk=(D&&D.week)||[], el=document.getElementById('week'); if(!el) return; [].forEach.call(el.children,function(c,i){ c.classList.toggle('wpick',!!WD&&wk[i]&&wk[i].d===WD); });
    var inp=document.getElementById('wIn'), n=document.getElementById('wBack'); if(inp) inp.placeholder=WD?'משקל ל-'+lab(WD):(inp.dataset.ph0||inp.placeholder);
    if(WD){ if(!n){ n=document.createElement('div'); n.id='wBack'; var f=document.getElementById('wForm'); if(f) f.after(n); } n.textContent='משלימים שקילה ל-'+lab(WD)+'. לחיצה על היום מחזירה להיום'; } else if(n) n.remove(); }
  document.addEventListener('click',function(e){ var c=e.target.closest&&e.target.closest('#week .day'); if(!c) return; var el=document.getElementById('week'), i=[].indexOf.call(el.children,c), wk=(D&&D.week)||[], x=wk[i]; if(!x) return;
    var inp=document.getElementById('wIn'); if(inp&&!inp.dataset.ph0) inp.dataset.ph0=inp.placeholder;
    WD=(x.d===TODAY||WD===x.d)?null:x.d; mark(); if(WD&&inp) inp.focus(); });
  document.addEventListener('submit',function(e){ if(!WD||!e.target||e.target.id!=='wForm') return; e.preventDefault(); e.stopImmediatePropagation();
    var inp=document.getElementById('wIn'), v=parseFloat(String(inp.value).replace(',','.')); if(!(v>30&&v<250)){ toast('מקלידים משקל בק״ג, למשל 68.4',1); return; }
    var d=WD, b=document.getElementById('wBtn'); b.disabled=true;
    api('weigh',{kg:v,d:d}).then(function(r){ D=r; WD=null; inp.value=''; render(); mark(); toast('נשמר ל-'+lab(d)+' · '+v+' ק״ג'); }).catch(function(er){ toast(er.message||'לא נשמר, נסו שוב',1); }).then(function(){ b.disabled=false; }); },true);
  var _r=render; render=function(){ var o=_r.apply(this,arguments); try{ mark(); }catch(e){} return o; };
})();

/* ===== 9.11.26 (אביאל): סריקה מהתפריט שנסגרה בלי מוצר — חוזרים לתפריט, לא נשארים ביומן. ומחיקה של חופשיות מתוך התפריט ===== */
(function(){ var FROM_MENU=0;
  var _fg=freeGo; freeGo=function(scan){ FROM_MENU=scan?Date.now():0; return _fg.apply(this,arguments); };
  function back(){ if(!FROM_MENU||!FREE_LOG) return; FROM_MENU=0; FREE_LOG=0; show('menu'); try{ renderMenu(); }catch(e){} }
  var x=document.getElementById('scanX'); if(x) x.addEventListener('click',back);
  document.addEventListener('click',function(e){ if(e.target.closest('#scanMore .x')) back(); });
  var _rfb=renderFreeBox; renderFreeBox=function(){ var o=_rfb.apply(this,arguments);
    document.querySelectorAll('#menuBox .freebox').forEach(function(box){ var xs=freeUsed(); if(!xs.length) return; var line=box.querySelector('.sub[style*="margin-bottom"]'); if(!line) return;
      line.innerHTML=xs.map(function(it,i){ return '<span class="cchip">'+esc(it.f)+' · <span class="num">'+esc(it.k)+'</span> <b data-fxd="'+i+'" role="button" tabindex="0" aria-label="מחיקה">×</b></span>'; }).join(' ');
      line.querySelectorAll('[data-fxd]').forEach(function(b){ b.style.cssText='cursor:pointer;padding:0 6px;color:var(--mute,#aaa)';
        b.onclick=function(){ if(b.dataset.arm!=='1'){ b.dataset.arm='1'; b.textContent='למחוק?'; setTimeout(function(){ if(b.isConnected){ b.dataset.arm=''; b.textContent='×'; } },3000); return; }
          var it=xs[+b.dataset.fxd]; if(!it) return; b.closest('.cchip').remove();
          api('fooddel',{row:it.row,f:it.f,d:FDAY.d}).then(function(r){ FDAY=r; renderMenu(); toast('נמחק'); }).catch(function(er){ toast(er.message||'לא נמחק',1); renderMenu(); }); }; }); });
    return o; };
})();

/* ===== 13.11.26 (אביאל: "בסופר סט אני לא מבין כלום על המשקלים... צד וצד"): סופרסט על מסך אחד.
   שני התרגילים יחד, מסומנים א׳ ו-ב׳, וכפתור "סיים סט" רושם לסירוגין (א׳ סט 1, ב׳ סט 1, א׳ סט 2…). הלוגיקה של המנוחה והרישום נשארת של הסופרסט הקיים ===== */
(function(){ var SSM=0, LAB=['א׳','ב׳','ג׳','ד׳'], _fa0=fxApply, _go0=fxGo;
  function grpPos(pos){ var cs=fxCards(), c=cs[pos]; if(!c) return null; var g=tqGroups()[tqIdx(c,pos)]; if(!g) return null; var ps=g.map(tqPos).filter(function(p){ return p>=0; }).sort(function(a,b){ return a-b; }); return ps.length>1?ps:null; }
  function nextForm(ps){ var cs=fxCards(), L=ps.map(function(p){ return Array.prototype.slice.call(cs[p].querySelectorAll('form.setrow')); }), mx=Math.max.apply(null,L.map(function(a){ return a.length; }));
    for(var k=0;k<mx;k++) for(var m=0;m<L.length;m++){ var f=L[m][k]; if(f&&!f.classList.contains('ok')) return f; } return null; }
  fxApply=function(){ _fa0.apply(this,arguments);
    try{ var box=document.getElementById('progBox'), cards=fxCards(); cards.forEach(function(c){ c.classList.remove('ssg'); var l=c.querySelector(':scope > .ssl'); if(l) l.remove(); }); var old=document.getElementById('ssIntro'); if(old) old.remove();
      if(!box||!box.classList.contains('fx-on')) return; var ps=grpPos(FX.i); if(!ps) return;
      ps.forEach(function(p,n){ var c=cards[p]; c.classList.remove('fxhide'); c.classList.add('ssg'); var l=document.createElement('div'); l.className='ssl'; l.innerHTML='<b>'+(ps.length>2?'סבב':'סופרסט')+' · תרגיל '+(LAB[n]||(n+1))+'</b>'; c.insertBefore(l,c.firstChild); });
      var first=cards[ps[0]], last=cards[ps[ps.length-1]], hd=document.getElementById('fxHead'), nb=document.getElementById('fxNext'), sb=document.getElementById('fxSet'), fin=document.getElementById('finish'), after=cards[ps[ps.length-1]+1];
      if(hd) first.parentNode.insertBefore(hd,first);
      var it=document.createElement('div'); it.id='ssIntro'; it.className='ssintro'; it.textContent=ps.length>2?'סבב: עושים א׳, ב׳ ו־ג׳ ברצף, בלי מנוחה ביניהם. אחרי ג׳ נחים וחוזרים לא׳. כל תרגיל נרשם בנפרד.':'סופרסט: עושים סט בתרגיל א׳ ומיד אחריו סט בתרגיל ב׳, בלי מנוחה ביניהם. אחרי ב׳ נחים וחוזרים לא׳. המשקל והחזרות נרשמים לכל תרגיל בנפרד.'; if(hd) hd.after(it); else first.parentNode.insertBefore(it,first);
      if(nb){ nb.remove(); nb=null; }
      if(after){ var nm=(after.querySelector('.nm')||{}).textContent||'', mu=(after.querySelector('.mu')||{}).textContent||'', sp=after.querySelector('.spec span'), sets=sp?sp.textContent.replace(/^סטים/,'').trim():'', im=after.querySelector('.exthumb img');
        nb=document.createElement('button'); nb.type='button'; nb.id='fxNext'; nb.className='card fxnext'; nb.innerHTML=(im?'<img alt="" src="'+im.getAttribute('src')+'">':'')+'<span><small>התרגיל הבא</small><b>'+esc(nm)+'</b><small>'+(sets?esc(sets)+' סטים':'')+(mu?(sets?', ':'')+esc(mu):'')+'</small></span>'+IC_GO; nb.onclick=function(){ _go0(ps[ps.length-1]+1); }; last.after(nb); }
      if(sb){ var open=nextForm(ps); sb.textContent=open?'סיים סט':(after?'לתרגיל הבא':'סיום האימון'); sb.hidden=!open&&!after&&!fin;
        sb.onclick=function(){ var f=nextForm(ps); if(f){ if(f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})); return; } if(after) _go0(ps[ps.length-1]+1); else if(fin) fin.click(); }; } }catch(e){} };
  /* חצים ו"התרגיל הבא" ביד = יוצאים מהסופרסט. מעבר אוטומטי בין א׳ לב׳ נשאר באותו מסך */
  fxGo=function(j){ try{ var ps=grpPos(FX.i); if(ps&&ps.indexOf(j)>=0&&SSM){ SSM=0; var t=j>FX.i?ps[ps.length-1]+1:ps[0]-1; if(t<0||t>=fxCards().length) return; return _go0.call(this,t); } }catch(e){} return _go0.apply(this,arguments); };
  document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('#fxHead .fxarr, #fxNext')){ SSM=1; setTimeout(function(){ SSM=0; },80); } },true);
  var st=document.createElement('style'); st.textContent='#progBox .ssintro{margin:8px 0;padding:10px 12px;border-radius:12px;background:var(--soft,rgba(217,180,110,.12));color:var(--text,#fff);font-size:13.5px;line-height:1.45}#progBox .card.ex.ssg{border-inline-start:3px solid var(--gold,#d9b46e)}#progBox .card.ex .ssl b{display:inline-block;font-size:12.5px;color:var(--gold,#d9b46e);font-weight:800;margin-bottom:4px}'; document.head.appendChild(st); })();

/* ===== 16.11.26 (אביאל, מור): יומן אוכל — הזנה ישירה למנה (שם + קלוריות + מאקרו), וסמל "?" בכל ארוחת תפריט שמראה מה התפריט מבקש ומה כבר נרשם. ה"?" מופעל לפי מתאמן ===== */
var MEALHELP_NAMES=['מור דומני'];
function mealHelpOn(){ try{ if(D&&D.feat&&D.feat.eff&&D.feat.eff.mealhelp!=null) return !!D.feat.eff.mealhelp; var n=String((D&&(D.name||D.fullName))||''); return MEALHELP_NAMES.some(function(x){ return n.indexOf(x)===0; })||MEALHELP_NAMES.some(function(x){ return String(D&&D.first||'')===x.split(' ')[0]&&n===''; }); }catch(e){ return false; } }
(function(){
  /* הזנה ישירה למנה, בתוך כרטיס ההוספה בשורה של "הוספה מהירה" */
  function mount(){ var q=document.getElementById('fQuick'); if(!q||document.getElementById('fPort')) return;
    var b=document.createElement('button'); b.type='button'; b.className='ghost sm'; b.id='fPort'; b.textContent='הוספה לפי מנה: קלוריות ומאקרו'; q.after(b);
    var f=document.createElement('form'); f.id='fPortF'; f.className='fquick'; f.hidden=true;
    f.innerHTML='<input id="fpN" placeholder="מה אכלת, למשל: סלט טופו" aria-label="שם" style="font-size:16px"><div class="fqg"><label>קלוריות<input id="fpK" inputmode="decimal"></label><label>חלבון<input id="fpP" inputmode="decimal"></label><label>פחמימה<input id="fpC" inputmode="decimal"></label><label>שומן<input id="fpF" inputmode="decimal"></label></div><div class="sub">הערכים לכל המנה שאכלת, לא ל-100 גרם. נרשם לארוחה שנבחרה למעלה.</div><button type="submit" class="installbtn">הוספה ליומן</button>';
    b.after(f); b.onclick=function(){ f.hidden=!f.hidden; if(!f.hidden) document.getElementById('fpN').focus(); };
    f.onsubmit=function(ev){ ev.preventDefault(); var v=function(id){ return Math.max(0,parseFloat(String(document.getElementById(id).value).replace(',','.'))||0); }, n=document.getElementById('fpN').value.trim(), k=v('fpK'), p=v('fpP'), c=v('fpC'), fa=v('fpF');
      if(!n){ toast('כותבים מה אכלת',1); return; } if(!k&&!(p||c||fa)){ toast('ממלאים קלוריות או מאקרו',1); return; } if(!k) k=Math.round(p*4+c*4+fa*9); if(k>3000||p>300||c>500||fa>300){ toast('הערכים נראים גבוהים למנה אחת. בודקים?',1); return; }
      var ml=(typeof fMeal==='function')?fMeal():'', sb=f.querySelector('button[type=submit]'); sb.disabled=true;
      api('food',{f:n.slice(0,80),g:0,k:Math.round(k),p:Math.round(p*10)/10,c:Math.round(c*10)/10,fat:Math.round(fa*10)/10,m:ml}).then(function(r){ FDAY=r; f.reset(); f.hidden=true; sb.disabled=false; toast('נרשם ביומן: '+Math.round(k)+' קק״ל'); if(typeof renderFood==='function') renderFood(); }).catch(function(er){ sb.disabled=false; toast(er.message||'לא נשמר',1); }); }; }
  var _rf=renderFood; renderFood=function(){ var r=_rf.apply(this,arguments); try{ mount(); }catch(e){} return r; };
  /* "?" בכל ארוחה בתפריט */
  var MAP={'בוקר':'בוקר','צהריים':'צהריים','ערב':'ערב','ביניים':'ביניים'};
  function mealKey(t){ t=String(t||''); for(var k in MAP) if(t.indexOf(k)>=0) return MAP[k]; return ''; }
  function eaten(key){ var s={k:0,p:0,c:0,f:0,n:0}; if(!key||!FDAY||FDAY.d!==TODAY) return s; (FDAY.items||[]).forEach(function(x){ if(x.m===key){ s.k+=+x.k||0; s.p+=+x.p||0; s.c+=+x.c||0; s.f+=+x.fat||0; s.n++; } }); return s; }
  function help(){ if(!mealHelpOn()) return; document.querySelectorAll('#menuBox .card.meal').forEach(function(c){ var h=c.querySelector('.mealhead'); if(!h||h.querySelector('.mh')) return; var h3=c.querySelector('h3'), title=h3?(h3.firstChild?h3.firstChild.textContent:h3.textContent).trim():'', key=mealKey(title), vals='';
      try{ ((P.menu&&P.menu.blocks)||[]).forEach(function(bl){ if(bl.title!==title) return; (bl.lines||[]).forEach(function(l){ if(/^ערכים ממוצעים|^ערכי הארוחה/.test(l)) vals=l.replace(/^[^:]*:\s*/,'').replace(/כ-/g,''); }); }); }catch(e){}
      var b=document.createElement('button'); b.type='button'; b.className='mh'; b.setAttribute('aria-label','מה התפריט מבקש בארוחה הזאת'); b.textContent='?'; h.insertBefore(b,h.querySelector('.ate')||null);
      var box=document.createElement('div'); box.className='mhbox'; box.hidden=true; c.insertBefore(box,h.nextSibling);
      b.onclick=function(){ if(!box.hidden){ box.hidden=true; return; } var e=eaten(key), t=title;
        box.innerHTML='<b>'+esc(t)+'</b><div>התפריט מבקש (ממוצע): <bdi dir="ltr">'+esc(vals||'אין ערכים בתפריט')+'</bdi></div>'+(key?'<div>נרשם ביומן עד עכשיו: '+(e.n?'<bdi dir="ltr">'+Math.round(e.k)+' קק״ל · '+Math.round(e.p)+' ג׳ חלבון · '+Math.round(e.c)+' ג׳ פחמימה · '+Math.round(e.f)+' ג׳ שומן</bdi>':'עוד כלום')+'</div>':'')+'<small>בוחרים אפשרות אחת מכל שורה. אם אכלת משהו אחר, מוסיפים ביומן עם הערכים שלו.</small>'; box.hidden=false; }; }); }
  var _rm=renderMenu; renderMenu=function(){ var r=_rm.apply(this,arguments); try{ help(); }catch(e){} return r; };
  var st=document.createElement('style'); st.textContent='#menuBox .mh{width:26px;height:26px;min-height:0;padding:0;border-radius:50%;font-size:14px;font-weight:800;border:1px solid var(--gold-d,#8a7043);color:var(--gold,#d9b46e);background:transparent;margin-inline:8px}#menuBox .mhbox{margin:6px 0 4px;padding:10px 12px;border-radius:12px;background:var(--soft,rgba(217,180,110,.12));font-size:13.5px;line-height:1.5;display:flex;flex-direction:column;gap:4px}#menuBox .mhbox small{color:var(--mute)}'; document.head.appendChild(st);
})();

/* ===== 18.11.26 (אבי אדרי): ארוחה מהתפריט נרשמה ביומן 4 פעמים (לחיצות כפולות + סימון מאכלים + "אכלתי הכל" במקביל).
   שומר סף אחד לכל רישום מהתפריט: לפני רישום בודקים ביומן הטרי של היום. ארוחה שלמה שכבר רשומה — לא נרשמת שוב;
   מאכל בודד מארוחה שכבר רשומה כשלמה — לא נרשם; אותו רישום שכבר בדרך — מחכים לו ולא שולחים שוב. ===== */
(function(){ if(typeof api0!=='function') return; var _a0=api0, FLY={};
  function menuMeal(f){ f=String(f||''); var m=f.match(/^(.*) \(מהתפריט\)$/); if(m) return {whole:m[1]}; m=f.match(/ · ([^·]+)$/); return m?{part:m[1].trim()}:null; }
  function dupIn(fd,f,mm){ return ((fd&&fd.items)||[]).some(function(x){ var xf=String(x.f||''); return xf===f||(mm.part&&xf===mm.part+' (מהתפריט)'); }); }
  api0=function(a,p){ var mm=a==='food'&&p&&(!p.d||p.d===TODAY)&&menuMeal(p.f); /* p.d=TODAY נקבע תמיד בשכבת התור */ if(!mm) return _a0.apply(this,arguments);
    var key=String(p.f); if(FLY[key]) return FLY[key];
    var self=this, args=arguments, pr=_a0.call(self,'foodday',{d:TODAY}).then(function(fd){ if(fd&&fd.d===TODAY&&dupIn(fd,key,mm)){ return fd; } return _a0.apply(self,args); });
    FLY[key]=pr; var clr=function(){ delete FLY[key]; }; pr.then(clr,clr); return pr; };
})();

/* ===== 18.11.26 (אביאל): "מה לאכול עכשיו" — כפתור בכרטיס "נשאר להיום". מציע את הארוחה הבאה מהתפריט שעוד לא נאכלה,
   ואם כל הארוחות נאכלו ונשאר חלבון — מפנה להצעות שכבר קיימות ביומן האוכל. הכל מחושב מהתפריט והיומן, בלי שרת ===== */
(function(){
  var st=document.createElement('style'); st.textContent='.wnbtn{display:block;width:100%;margin-top:10px;padding:11px;border-radius:12px;border:0;background:var(--panel2);color:var(--text);font:inherit;font-weight:700;font-size:14.5px}.wnout{margin-top:10px;padding:12px;border-radius:12px;background:var(--panel2);font-size:14.5px;line-height:1.55}.wnout b{font-weight:800}.wnout .wnl{display:block;color:var(--mute);font-size:13px;margin-top:4px}.wnout button{margin-top:10px;padding:9px 14px;border-radius:10px;border:0;background:var(--gold,#d4ac5b);color:#111;font:inherit;font-weight:700;font-size:14px}.wnrow{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid rgba(128,128,128,.18)}.wnrow:last-of-type{border-bottom:0}';
  document.head.appendChild(st);
  var OPEN=false;
  function blocks(){ var M=typeof P!=='undefined'&&P&&P.menu; return (M&&M.blocks||[]).filter(function(b){ return b.title&&!/לפני אימון|חופשי/.test(b.title)&&typeof mealVals==='function'&&mealVals(b); }); }
  function items(){ return (typeof FDAY!=='undefined'&&FDAY&&FDAY.d===TODAY&&FDAY.items)||[]; }
  function calc(){ var B=blocks(); if(!B.length) return null; var T={k:0,p:0,c:0,fat:0}, E={k:0,p:0,c:0,fat:0}, it=items(), ate=ls('aviel_ate_'+TODAY,[]);
    B.forEach(function(b){ var v=mealVals(b); T.k+=v.k||0; T.p+=v.p||0; T.c+=v.c||0; T.fat+=v.fat||0; });
    it.forEach(function(x){ if(x.m==='חופשי') return; E.k+=+x.k||0; E.p+=+x.p||0; E.c+=+x.c||0; E.fat+=+x.fat||0; });
    var open=B.filter(function(b){ var tag=' · '+b.title; return ate.indexOf(b.title)<0&&!it.some(function(x){ var f=String(x.f||''); return f===b.title+' (מהתפריט)'||f.slice(-tag.length)===tag; }); });
    return {left:{k:Math.round(T.k-E.k),p:Math.round(T.p-E.p)},open:open}; }
  function html(){ var c=calc(); if(!c) return ''; var L=c.left;
    if(L.k<=40) return '<b>הגעת ליעד הקלוריות של היום.</b><span class="wnl">אם יש רעב: ירקות ומים, והיעד נשמר.</span>';
    if(c.open.length){ var hr=new Date().getHours(), want=hr<11?/בוקר/:hr<16?/צהר/:hr<18?/ביניים/:/ערב|לילה/, b=c.open.filter(function(x){ return want.test(x.title); })[0]||c.open[0], v=mealVals(b) /* לפי השעה: בערב מציעים ארוחת ערב ולא בוקר שלא סומן */, after=L.k-v.k, tight=after<-80;
      return '<b>'+esc(b.title)+'</b> · כ-'+v.k+' קק״ל'+(v.p?' ו-'+v.p+' גרם חלבון':'')+
        '<span class="wnl">'+(tight?'נשארו לך '+L.k+' קק״ל, פחות מהארוחה המלאה. עדיף את החלבון והירקות, ומהפחמימה חצי מנה.':(c.open.length>1?'אחריה יישארו כ-'+Math.max(0,after)+' קק״ל לשאר היום.':'זו הארוחה האחרונה שנשארה להיום.'))+'</span>'+
        '<button type="button" id="wnGo" data-meal="'+esc(b.title)+'">לארוחה בתפריט</button>'; }
    if(L.p>=15) return '<b>כל הארוחות נאכלו, ונשארו '+L.p+' גרם חלבון.</b><span class="wnl">ביומן האוכל יש הצעות מדויקות לפי מה שנשאר.</span><button type="button" id="wnDiary">ליומן האוכל</button>'; /* ההצעות עצמן כבר קיימות ביומן ("איך לסגור את היום?") — לא משכפלים */
    return '<b>כל הארוחות נאכלו.</b><span class="wnl">נשארו כ-'+L.k+' קק״ל. אפשר לסגור את היום כאן.</span>'; }
  function mount(){ var card=document.getElementById('mLeft'); if(!card||card.querySelector('.wnbtn')||!calc()) return;
    card.insertAdjacentHTML('beforeend','<button type="button" class="wnbtn" aria-expanded="'+OPEN+'">מה לאכול עכשיו?</button>'+(OPEN?'<div class="wnout" role="status">'+html()+'</div>':''));
    card.querySelector('.wnbtn').onclick=function(){ OPEN=!OPEN; var o=card.querySelector('.wnout'); if(o) o.remove(); this.remove(); mount(); };
    var dg=card.querySelector('#wnDiary'); if(dg) dg.onclick=function(){ var t=document.querySelector('#tabs button[data-tab=food]'); if(t) t.click(); };
    var go=card.querySelector('#wnGo'); if(go) go.onclick=function(){ var m=findMeal(go.dataset.meal); if(m) m.scrollIntoView({behavior:'smooth',block:'start'}); }; } /* 29.11.26 (P07): הכותרת כוללת גם "N קק״ל", אז ההשוואה לפי data-meal של "אכלתי" */
  /* 29.11.26 (P07+P09): הארוחה הבאה לבית — אותו כלל שעה ואותה בדיקה של "נאכלה" */
  function findMeal(t){ var b=[].filter.call(document.querySelectorAll('#menuBox .ate[data-meal]'),function(x){ return x.dataset.meal===t; })[0]; if(b) return b.closest('.meal')||b;
    var h=[].filter.call(document.querySelectorAll('#menuBox .meal h3'),function(x){ return String(x.firstChild&&x.firstChild.textContent||'').trim()===t; })[0]; return h?(h.closest('.meal')||h):null; }
  window.__nextMeal=function(){ try{ var c=calc(); if(!c||!c.open.length) return null; var hr=new Date().getHours(), want=hr<11?/בוקר/:hr<16?/צהר/:hr<18?/ביניים/:/ערב|לילה/, b=c.open.filter(function(x){ return want.test(x.title); })[0]||c.open[0], v=mealVals(b)||{}; return {title:b.title,k:v.k||0}; }catch(e){ return null; } };
  window.__goMeal=function(t){ var tb=document.querySelector('#tabs button[data-tab="menu"]'); if(tb&&getComputedStyle(tb).display!=='none') tb.click(); else show('menu');
    var go=function(sm){ var m=t&&findMeal(t); if(!m) return; var r=m.getBoundingClientRect(); if(sm||r.top>innerHeight*0.6||r.bottom<80) m.scrollIntoView({behavior:sm?'smooth':'auto',block:'center'}); };
    setTimeout(function(){ go(true); },80); setTimeout(function(){ go(false); },700); }; /* בדיקה שנייה: רינדור מאוחר של התפריט לא משאיר בראש העמוד */
  var _rm=renderMenu; renderMenu=function(){ var r=_rm.apply(this,arguments); try{ mount(); }catch(e){} return r; };
  if(typeof renderFood==='function'){ var _rf=renderFood; renderFood=function(){ var r=_rf.apply(this,arguments); try{ mount(); }catch(e){} return r; }; }
})();

/* ===== 18.11.26 (אביאל): "משהו לא עובד?" — דיווח על תקלה מתוך חלונית העזרה. נשלח לאביאל בערוץ דיווחי התקלות הקיים (apperr),
   עם פרטי אבחון קצרים (מסך, מכשיר, מצב היומן), כדי שלא יהיה צורך בצילומי מסך והסברים בווטסאפ ===== */
(function(run){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else setTimeout(run,0); })(function(){ if(typeof openHelp!=='function') return; /* חלונית העזרה נטענת אחרי הקובץ הזה */
  var st=document.createElement('style'); st.textContent='.bugl{display:block;margin:14px auto 0;background:none!important;border:0;color:var(--mute)!important;font:inherit;font-size:13.5px;text-decoration:underline;width:auto!important;padding:6px!important}.bugt{width:100%;min-height:110px;margin:10px 0;padding:12px;border-radius:12px;border:1px solid rgba(128,128,128,.35);background:var(--panel2);color:var(--text);font:inherit;font-size:16px;box-sizing:border-box}.buge{color:#e5675f;font-size:13px;margin:-4px 0 8px}';
  document.head.appendChild(st);
  function diag(){ var ua=navigator.userAgent, dev=/iPhone|iPad/.test(ua)?'iPhone':/Android/.test(ua)?'Android':'מחשב', tab=''; try{ tab=typeof curTab==='function'?curTab():''; }catch(e){}
    var it=(typeof FDAY!=='undefined'&&FDAY&&FDAY.items)||[], k=0; it.forEach(function(x){ k+=+x.k||0; });
    return 'מסך '+(tab||'?')+' · '+dev+(window.matchMedia&&matchMedia('(display-mode: standalone)').matches?' מותקנת':' דפדפן')+' · יומן '+it.length+' רישומים, '+Math.round(k)+' קק״ל'; }
  var _oh=openHelp; openHelp=function(k,done){ var r=_oh.apply(this,arguments); try{ if(k==='intro') return r; var all=document.querySelectorAll('.sheet'), s=all[all.length-1], box=s&&s.querySelector('.sheet-in'); if(!box) return r;
      var b=document.createElement('button'); b.type='button'; b.className='bugl'; b.textContent='משהו לא עובד? לדווח לאביאל'; box.appendChild(b);
      b.onclick=function(){ box.innerHTML='<button type="button" class="shx" aria-label="סגירה">×</button><h2 id="shT">מה לא עובד?</h2><p class="sub">כמה מילים על מה שקרה. פרטי המסך והמכשיר נשלחים לבד.</p><textarea class="bugt" id="bugT" maxlength="400" placeholder="למשל: סימנתי ארוחת צהריים והקלוריות קפצו"></textarea><div class="buge" id="bugE" hidden></div><button type="button" id="bugS">לשלוח לאביאל</button>';
        var ta=box.querySelector('#bugT'), er=box.querySelector('#bugE'), sb=box.querySelector('#bugS'); box.querySelector('.shx').onclick=function(){ s.remove(); }; ta.focus(); ta.oninput=function(){ er.hidden=true; };
        sb.onclick=function(){ var t=ta.value.trim(); if(t.length<5){ er.textContent='כמה מילים על התקלה, ואז לשלוח.'; er.hidden=false; return; } if(sb.dataset.busy) return; sb.dataset.busy=1; sb.disabled=true; sb.textContent='שולח…';
          api0('apperr',{m:'דיווח מהמתאמן/ת: '+t,src:diag().slice(0,80),v:(navigator.userAgent.match(/OS (\d+_\d+)/)||[])[1]||''}) /* אותו ערוץ של דיווחי התקלות האוטומטיים — מגיע לאביאל בווטסאפ */.then(function(){ s.remove(); toast('נשלח לאביאל. תודה'); }).catch(function(e){ delete sb.dataset.busy; sb.disabled=false; sb.textContent='לנסות שוב'; er.textContent=(e&&e.message)||'לא נשלח, נסו שוב'; er.hidden=false; }); }; }; }catch(e){} return r; };
});

/* ===== 19.11.26 (אביאל, לפי סיכום האימון של המתחרים): במסך הסיום, שורה לכל תרגיל מול הפעם הקודמת (חזרות ונפח).
   מחושב ברגע הסיום (DAY מתחלף מיד אחרי), ונשמר ב-FIN_ROWS גם לתמונת הסטורי ===== */
var FIN_ROWS=[];
function finRows(){ var days=fxDays(), d=days[DAY]?applySwaps(days[DAY]):null, out=[]; if(!d) return out;
  var sum=function(a,f){ return a.reduce(function(t,x){ return t+f(x); },0); }, rp=function(x){ return +x.reps||0; }, vl=function(x){ return (+x.kg||0)*(+x.reps||0); };
  d.ex.forEach(function(e){ var L=P.lifts&&P.lifts[e.ex], h=L&&L.hist||[], td=h.filter(function(x){ return x.d===TODAY; }); if(!td.length) return;
    var prev=h.filter(function(x){ return x.d&&x.d<TODAY; }), lastD=prev.length?prev[prev.length-1].d:'', ps=prev.filter(function(x){ return x.d===lastD; }), nm=String(e.ex).replace(/\s*\([^)]*\)\s*$/,'');
    if(!ps.length){ out.push({n:nm,first:1,r:0,v:0}); return; }
    out.push({n:nm,r:sum(td,rp)-sum(ps,rp),v:Math.round(sum(td,vl)-sum(ps,vl))}); });
  return out; }
(function(){ var _sfx=showFinish; showFinish=function(){ FIN_ROWS=[]; try{ FIN_ROWS=finRows(); }catch(e){} var r=_sfx.apply(this,arguments);
  try{ var fin=document.querySelector('.sheet-in.fin'), rows=FIN_ROWS.filter(function(x){ return !x.first; }); if(fin&&rows.length){
      var sg=function(n,u){ return '<span class="'+(n>0?'up':n<0?'dn':'eq')+'"><span class="num" dir="ltr">'+(n>0?'+':n<0?'−':'')+Math.abs(n).toLocaleString('he-IL')+'</span> '+u+'</span>'; };
      var el=document.createElement('div'); el.className='fex'; el.innerHTML='<div class="fexh">תרגיל מול הפעם הקודמת</div>'+FIN_ROWS.slice(0,12).map(function(x){
        return '<div class="fexr"><b>'+esc(x.n)+'</b>'+(x.first?'<span class="eq">פעם ראשונה</span>':(!x.r&&!x.v?'<span class="eq">כמו בפעם הקודמת</span>':sg(x.r,'חזרות')+sg(x.v,'ק״ג')))+'</div>'; }).join('');
      var anchor=fin.querySelector('.fdur')||fin.querySelector('.fstats'); if(anchor) anchor.parentNode.insertBefore(el,anchor.nextSibling); else fin.appendChild(el);
      fin.style.maxHeight='92vh'; fin.style.overflowY='auto'; } }catch(e){} return r; };
  var st=document.createElement('style'); st.textContent='.fin .fex{margin:14px 0 4px;text-align:start}.fin .fexh{font-size:13px;color:var(--mute);margin-bottom:6px}.fin .fexr{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:14px;align-items:baseline;padding:7px 0;font-size:14.5px}.fin .fexr+.fexr{border-top:1px solid var(--line)}.fin .fexr b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fin .fexr span{white-space:nowrap}.fin .fexr .up{color:var(--gold,#d9b46e);font-weight:700}.fin .fexr .dn,.fin .fexr .eq{color:var(--mute)}'; document.head.appendChild(st); })();

/* ===== 20.11.26 (אביאל): מטלות שבועיות עם טיימר — איזומטרי, מתיחות וכד׳. יעד שבועי בפעמים או בדקות (מתאפס ביום ראשון).
   "התחלה" פותחת טיימר: 5 שניות הכנה, ואז החזקות / מנוחות לפי מה שאביאל הגדיר. בסיום נרשם לבד: פעם אחת, או הדקות שהוחזקו ===== */
var WT=null, WT_TRIED=false, WT_RUN=null;
function wtHtml(){ if(!WT_TRIED&&typeof api==='function'){ WT_TRIED=true; api('wtasks',{}).then(function(r){ WT=r||null; renderExtras(document.getElementById('todayCard')); }).catch(function(){}); }
  if(!WT||!WT.list||!WT.list.length) return '';
  return '<div class="news wtl"><div class="row"><b>המטלות השבועיות</b><small>מתאפס ביום ראשון</small></div>'+WT.list.map(function(x){ var done=+((WT.log||{})[x.id])||0, full=done>=x.goal, pct=Math.max(0,Math.min(100,Math.round(done/x.goal*100)));
    var prog=x.unit==='min'?(Math.round(done*10)/10)+' מתוך '+x.goal+' דקות':done+' מתוך '+x.goal+' השבוע';
    return '<div class="wti'+(full?' ok':'')+'"><span class="wtt"><b>'+esc(x.t)+'</b><small>'+(full?'הושלם השבוע · ':'')+prog+'</small><span class="wtbar" aria-hidden="true"><i style="width:'+pct+'%"></i></span></span><button type="button" class="wtgo" data-wt="'+esc(x.id)+'">'+(full?'שוב':'התחלה')+'</button></div>'; }).join('')+'</div>'; }
function wtClock(sec){ sec=Math.max(0,Math.round(sec)); return Math.floor(sec/60)+':'+('0'+(sec%60)).slice(-2); }
function wtPhases(x){ var ph=[{k:'ready',s:5,lab:'מתכוננים'}], sets=+x.sets||1, reps=+x.reps||1, hold=+x.hold||30, rest=+x.rest||0, sn=x.setName||'סט';
  for(var s=0;s<sets;s++){ for(var r=0;r<reps;r++){ ph.push({k:'hold',s:hold,lab:(sets>1?sn+' '+(s+1)+' מתוך '+sets:'')+(sets>1&&reps>1?' · ':'')+(reps>1?(r+1)+' מתוך '+reps:'')}); if(r<reps-1) ph.push({k:'gap',s:3,lab:'מרפים'}); }
    if(s<sets-1) ph.push({k:'rest',s:rest||5,lab:x.setName?'מחליפים '+x.setName:'מנוחה'}); }
  return ph; }
function wtOpen(x){ if(WT_RUN) return; var ph=wtPhases(x), i=-1, end=0, left=0, paused=true, held=0, tm=null, total=ph.filter(function(p){ return p.k==='hold'; }).reduce(function(a,p){ return a+p.s; },0);
  var s=document.createElement('div'); s.className='sheet'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true'); s.setAttribute('aria-labelledby','wtT');
  s.innerHTML='<div class="sheet-in wtr"><div class="label" id="wtT">'+esc(x.t)+'</div><div class="wtph" id="wtPh">'+Math.round(total/60*10)/10+' דקות עבודה</div><div class="wtring" id="wtR"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="54"/><circle class="fg" id="wtC" cx="60" cy="60" r="54" transform="rotate(-90 60 60)" stroke-dasharray="339.3" stroke-dashoffset="0"/></svg><div class="wtnum num" id="wtN" aria-live="off">'+ph[1].s+'</div></div><div class="wtsub" id="wtSub">'+esc(ph[1].lab||'')+'</div><div class="wtdots" id="wtD" aria-hidden="true">'+ph.filter(function(p){ return p.k==='hold'; }).map(function(){ return '<i></i>'; }).join('')+'</div><div class="wtleft" id="wtL">סה״כ '+wtClock(ph.reduce(function(a,p){ return a+p.s; },0))+'</div><button type="button" class="wtmain" id="wtGo">התחלה</button><button type="button" class="ghost" id="wtEnd">סגירה</button></div>';
  var RG=s.querySelector('#wtR'), CI=s.querySelector('#wtC'), DT=s.querySelectorAll('#wtD i'), LF=s.querySelector('#wtL'), ring=function(){ var p=ph[i]; if(!p) return; CI.setAttribute('stroke-dashoffset',(339.3*(1-Math.max(0,Math.min(1,left/p.s)))).toFixed(1)); var rem=Math.max(0,left); for(var j=i+1;j<ph.length;j++) rem+=ph[j].s; LF.textContent='נשארו '+wtClock(rem); };
  var N=s.querySelector('#wtN'), PH=s.querySelector('#wtPh'), SUB=s.querySelector('#wtSub'), GO=s.querySelector('#wtGo'), END=s.querySelector('#wtEnd');
  var snd=function(f,ms){ try{ if(typeof beep==='function') beep(f,ms); }catch(e){} try{ if(navigator.vibrate) navigator.vibrate(f>1000?[60,60,120]:40); }catch(e){} };
  var show=function(){ var p=ph[i]; PH.textContent=p.k==='hold'?'מחזיקים':p.k==='ready'?'מתכוננים':p.k==='gap'?'מרפים':p.lab; PH.className='wtph '+p.k; SUB.textContent=p.k==='hold'?p.lab:(function(){ for(var j=i+1;j<ph.length;j++) if(ph[j].k==='hold') return ph[j].lab?'הבא: '+ph[j].lab:''; return ''; })(); N.textContent=Math.ceil(left); RG.className='wtring '+p.k; var hd=0; for(var q=0;q<i;q++) if(ph[q].k==='hold') hd++; for(var d=0;d<DT.length;d++) DT[d].className=d<hd?'on':(d===hd&&p.k==='hold'?'cur':''); ring(); };
  var next=function(){ if(i>=0&&ph[i].k==='hold') held+=ph[i].s; i++; if(i>=ph.length){ finish(true); return; } left=ph[i].s; end=Date.now()+left*1000; snd(ph[i].k==='hold'?1320:880,ph[i].k==='hold'?350:200); show(); };
  var tick=function(){ if(paused) return; left=(end-Date.now())/1000; if(left<=0){ next(); return; } ring(); var c=Math.ceil(left); if(String(c)!==N.textContent){ N.textContent=c; if(c<=3&&ph[i].k!=='gap') snd(700,90); } };
  var close=function(){ clearInterval(tm); WT_RUN=null; try{ if(typeof wakeOff==='function') wakeOff(); }catch(e){} s.remove(); };
  var finish=function(all){ var part=held+(i>=0&&i<ph.length&&ph[i].k==='hold'&&!all?Math.max(0,ph[i].s-Math.max(0,left)):0), amt=x.unit==='min'?Math.round(part/60*10)/10:(all?1:0); close();
    if(!(amt>0)){ if(part>0) toast('נעצר באמצע, לא נרשם. בפעם הבאה עד הסוף'); return; }
    WT.log=WT.log||{}; WT.log[x.id]=Math.round(((+WT.log[x.id]||0)+amt)*10)/10; renderExtras(document.getElementById('todayCard')); snd(1320,450);
    toast(x.unit==='min'?'נרשמו '+amt+' דקות. '+(WT.log[x.id]>=x.goal?'היעד השבועי הושלם':'נשארו '+Math.round((x.goal-WT.log[x.id])*10)/10+' דקות השבוע'):(WT.log[x.id]>=x.goal?'כל הכבוד. היעד השבועי הושלם':'נרשם. '+WT.log[x.id]+' מתוך '+x.goal+' השבוע'));
    api('wtaskdone',{id:x.id,amt:amt}).then(function(r){ if(r&&r.list){ WT=r; renderExtras(document.getElementById('todayCard')); } }).catch(function(er){ WT.log[x.id]=Math.round(((+WT.log[x.id]||0)-amt)*10)/10; renderExtras(document.getElementById('todayCard')); toast((er&&er.message)||'לא נשמר, אין חיבור',1); }); };
  GO.onclick=function(){ if(i<0){ paused=false; try{ if(typeof wakeOn==='function') wakeOn(); }catch(e){} try{ var AC=window.AudioContext||window.webkitAudioContext; if(typeof ACX!=='undefined'){ if(AC&&!ACX) ACX=new AC(); if(ACX&&ACX.state==='suspended') ACX.resume(); } }catch(e){} next(); GO.textContent='השהיה'; END.textContent='סיום'; tm=setInterval(tick,100); return; }
    if(paused){ paused=false; end=Date.now()+left*1000; GO.textContent='השהיה'; } else { paused=true; left=Math.max(0,(end-Date.now())/1000); GO.textContent='המשך'; } };
  END.onclick=function(){ if(i<0){ close(); return; } finish(false); };
  s.addEventListener('click',function(e){ if(e.target===s&&i<0) close(); });
  WT_RUN=x.id; document.body.appendChild(s); GO.focus(); }
(function(){ var _reW=renderExtras; renderExtras=function(el){ var r=_reW.apply(this,arguments); try{ var x=document.getElementById('extras'); if(x){ var old=x.querySelector('.wtl'); if(old) old.remove(); var h=wtHtml(); if(h){ x.insertAdjacentHTML('afterbegin',h); x.querySelectorAll('[data-wt]').forEach(function(b){ b.onclick=function(){ var it=(WT.list||[]).filter(function(t){ return t.id===b.dataset.wt; })[0]; if(it) wtOpen(it); }; }); } } }catch(e){} return r; };
  var st=document.createElement('style'); st.textContent='.wtl .wti{display:flex;align-items:center;gap:12px;padding:10px 0}.wtl .wti+.wti{border-top:1px solid var(--line)}.wtl .wtt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.wtl .wtt b{font-size:15px;font-weight:600}.wtl .wtt small{font-size:13px;color:var(--mute)}.wtl .wti.ok .wtt small{color:var(--gold)}.wtl .wtbar{height:4px;border-radius:2px;background:var(--line);overflow:hidden;margin-top:3px}.wtl .wtbar i{display:block;height:100%;background:var(--gold);border-radius:2px}.wtl .wtgo{flex:none;min-height:40px;padding:0 18px;border-radius:20px;border:0;background:var(--gold);color:#14110b;font-weight:700;font-size:14.5px}.wtl .wti.ok .wtgo{background:transparent;color:var(--text);box-shadow:inset 0 0 0 1px var(--line)}.wtl .wtgo:focus-visible,.wtr button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}.wtr{text-align:center}.wtr .wtph{font-size:17px;color:var(--mute);margin-top:6px;min-height:24px}.wtr .wtph.hold{color:var(--gold);font-weight:700}.wtr{min-height:74vh;display:flex;flex-direction:column;justify-content:center}.wtr .wtring{position:relative;width:236px;height:236px;margin:14px auto 10px}.wtr .wtring svg{width:100%;height:100%;display:block}.wtr .wtring circle{fill:none;stroke-width:5}.wtr .wtring .bg{stroke:var(--line)}.wtr .wtring .fg{stroke:var(--mute);stroke-linecap:round}.wtr .wtring.hold .fg{stroke:var(--gold)}.wtr .wtnum{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:92px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}.wtr .wtring:not(.hold) .wtnum{color:var(--mute)}.wtr .wtdots{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin:0 24px 10px}.wtr .wtdots i{width:9px;height:9px;border-radius:50%;background:var(--line)}.wtr .wtdots i.on{background:var(--gold)}.wtr .wtdots i.cur{background:transparent;box-shadow:inset 0 0 0 2px var(--gold)}.wtr .wtleft{font-size:13.5px;color:var(--mute);margin-bottom:18px;font-variant-numeric:tabular-nums}.wtr .wtsub{font-size:15px;color:var(--text);min-height:22px;margin-bottom:12px}.wtr .wtmain{display:block;width:100%;min-height:52px;border-radius:26px;border:0;background:var(--gold);color:#14110b;font-size:17px;font-weight:700;margin-bottom:8px}'; document.head.appendChild(st); })();
/* 22.11.26 (אביאל: "למה צריך טיימר בסוף האימון"): אחרי הסט האחרון באימון אין מנוחה — אין סט הבא לנוח לקראתו */
(function(){ var _rs=window.restStart; window.restStart=function(min){ try{ var box=document.getElementById('progBox'); if(box&&box.querySelector('form.setrow')&&!box.querySelector('form.setrow:not(.ok)')) return; }catch(e){} return _rs.apply(this,arguments); }; })();
/* ===== 23.11.26 (אביאל: "לוקח המון זמן לקליטת התמונות ואני מפחד שזה נמחק — תבדוק פעמיים אחרי שסוגרים") =====
   1) כל תמונה נשמרת קודם בטלפון (תור), ורק אז עולה — סגירה של המסך או של האפליקציה לא מאבדת אותה; בפתיחה הבאה ממשיכה לבד.
   2) משבצת שעולה נשארת "שומר…" גם כשמשבצת אחרת מסיימת (קודם חזרה ל"לצילום" ונראתה כאילו נמחקה).
   3) אחרי ההעלאה בודקים שהתמונה באמת בשרת; ואחרי סגירה — עוד שתי בדיקות (20 שנ' ודקה וחצי). חסרה? עולה שוב מהטלפון. */
var PHQ_K='aviel_ph_q', PH_BUSY={};
function phQ(){ try{ var q=JSON.parse(localStorage.getItem(PHQ_K)||'[]'); return Array.isArray(q)?q:[]; }catch(e){ return PHQ_MEM||[]; } }
var PHQ_MEM=null;
function phQSet(q){ PHQ_MEM=q; try{ localStorage.setItem(PHQ_K,JSON.stringify(q)); }catch(e){ /* אין מקום — נשאר בזיכרון עד שהאפליקציה נסגרת */ } }
function phOnServer(list,d,pose){ return (list||[]).some(function(x){ return x&&x.d===d&&x.pose===pose; }); }
function phMarkDone(pose,d){ if(d!==TODAY) return; var dn=phDone(); if(dn.indexOf(pose)<0){ dn.push(pose); lsSet('aviel_ph_poses_'+TODAY,dn); } }
function phRefreshUI(){ try{ phSheetRefresh(); }catch(e){} try{ phGate(); }catch(e){} }
var _phSlotsQ=phSlotsHtml; phSlotsHtml=function(){ var h=_phSlotsQ.apply(this,arguments); try{ var busy=phQ().map(function(x){ return x.pose; }).concat(Object.keys(PH_BUSY)), dn=phDone(); if(!busy.length) return h;
  var tmp=document.createElement('div'); tmp.innerHTML=h; tmp.querySelectorAll('input[data-pose]').forEach(function(i){ var p=i.getAttribute('data-pose'); if(busy.indexOf(p)<0||dn.indexOf(p)>=0) return; var l=i.closest('.phs'); if(!l) return; l.classList.add('busy'); var sm=l.querySelector('small'); if(sm) sm.textContent='שומר… אפשר לסגור'; }); h=tmp.innerHTML; }catch(e){} return h; };
function phSend(it){ PH_BUSY[it.pose]=1; phRefreshUI();
  var ctl=typeof AbortController!=='undefined'?new AbortController():null, to=setTimeout(function(){ try{ ctl&&ctl.abort(); }catch(e){} },120000);
  return fetch(API,{method:'POST',body:JSON.stringify({api:'photo',t:T,p:{full:it.full,thumb:it.thumb,pose:it.pose}}),signal:ctl?ctl.signal:undefined}).then(function(r){ return r.json(); })
    .then(function(j){ clearTimeout(to); if(!j.ok) throw new Error(j.error||'שגיאה'); if(!phOnServer(j.r,it.d,it.pose)&&it.d===TODAY) throw new Error('לא אומת בשרת');
      phQSet(phQ().filter(function(x){ return x.id!==it.id; })); delete PH_BUSY[it.pose]; phMarkDone(it.pose,it.d); try{ PHOTOS_L=j.r; renderPhotos(j.r); }catch(e){}
      var dn=phDone(); toast(dn.length>=4?'כל 4 התמונות נשמרו ונבדקו. תודה':'נשמרה: '+it.pose+'. עוד '+(4-dn.length)); phRefreshUI(); })
    .catch(function(e){ clearTimeout(to); delete PH_BUSY[it.pose]; var q=phQ(), me=q.filter(function(x){ return x.id===it.id; })[0]; if(!me){ phRefreshUI(); return; }
      me.tries=(me.tries||0)+1; phQSet(q); phRefreshUI();
      if(me.tries<5){ PH_BUSY[it.pose]=1; /* ממתין לניסיון הבא — שלא תישלח פעמיים */ setTimeout(function(){ delete PH_BUSY[it.pose]; var cur=phQ().filter(function(x){ return x.id===it.id; })[0]; if(cur) phSend(cur); },[3000,10000,30000,60000][me.tries-1]||60000); }
      else toast('תמונת '+it.pose+' שמורה בטלפון ועוד לא עלתה. היא תעלה לבד כשיהיה חיבור טוב',1); }); }
phUpload=function(file,pose,lab){ if(lab){ lab.classList.add('busy'); var sm=lab.querySelector('small'); if(sm) sm.textContent='שומר…'; }
  return Promise.all([shrink(file,1280,.8),shrink(file,320,.7)]).then(function(x){ var it={id:Date.now()+'-'+Math.random().toString(36).slice(2,6),pose:pose,d:TODAY,full:x[0],thumb:x[1],tries:0};
      phQSet(phQ().filter(function(y){ return !(y.pose===pose&&y.d===TODAY); }).concat([it])); return phSend(it); })
    .catch(function(e){ if(lab){ lab.classList.remove('busy'); var sm=lab.querySelector('small'); if(sm) sm.textContent='לצילום'; } toast('לא הצלחתי לקרוא את התמונה, נסו לצלם שוב',1); }); };
/* בדיקה כפולה אחרי סגירה (ובכל פתיחה): כל מה שמסומן "נשמר" היום — באמת בשרת? */
function phVerify(){ if(!T||typeof api!=='function') return; var dn=phDone(); if(!dn.length&&!phQ().length) return;
  api0('photos',{}).then(function(list){ PHOTOS_L=list; var q=phQ(), lost=[];
    dn.forEach(function(p){ if(!phOnServer(list,TODAY,p)&&!q.some(function(x){ return x.pose===p&&x.d===TODAY; })&&!PH_BUSY[p]) lost.push(p); });
    q.forEach(function(x){ if(phOnServer(list,x.d,x.pose)){ phQSet(phQ().filter(function(y){ return y.id!==x.id; })); phMarkDone(x.pose,x.d); } else if(!PH_BUSY[x.pose]) phSend(x); });
    if(lost.length){ lsSet('aviel_ph_poses_'+TODAY,dn.filter(function(p){ return lost.indexOf(p)<0; })); toast('לא מצאתי בשרת: '+lost.join(', ')+'. צריך לצלם אותן שוב',1); }
    phRefreshUI(); }).catch(function(){}); }
var _vCloseQ=vClose; vClose=function(){ var hadPh=!!document.getElementById('phSheetBox'); var r=_vCloseQ.apply(this,arguments); if(hadPh){ if(phQ().length||Object.keys(PH_BUSY).length) toast('התמונות ממשיכות לעלות ברקע'); setTimeout(phVerify,20000); setTimeout(phVerify,90000); } return r; };
setTimeout(phVerify,8000); /* בכל פתיחה: מה שנשאר בתור עולה, ומה שסומן נבדק מול השרת */

/* ===== 29.11.26 (אביאל, P01): אחרי לילה או שעה ברקע האפליקציה נפתחת על הבית (שם השקילה ושער התמונות). חזרה מהירה נשארת באותו מקום.
   מתאמן שקרא את התפריט ויצא ליותר משעה — לחיצה אחת חזרה לתפריט. אימון פעיל ממשיך להחזיר לאימון ===== */
(function(){ var K='aviel_hid', mem=null, GAP=60*6e4;
  function ymd(){ return trkYmd(new Date()); }
  function stamp(){ mem={at:Date.now(),d:ymd()}; lsSet(K,mem); }
  function stale(h){ return !h||!h.at||Date.now()-h.at>GAP||h.d!==ymd(); }
  /* פתיחה: לפני שהמסך הראשון נבחר (bootUI קורא את aviel_tab) */
  try{ if(stale(ls(K,null))) localStorage.setItem('aviel_tab','home'); }catch(e){}
  function busy(){ try{ if(typeof woGet==='function'&&woGet()) return true; if(typeof REST_END!=='undefined'&&REST_END&&REST_END>Date.now()) return true;
      if(document.querySelector('.sheet,.msov,#phGate,#vSheet,#lockScr,#scan:not([hidden]),#rring:not([hidden])')) return true;
      var ae=document.activeElement; if(ae&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName)) return true;
      if(typeof SC_RAN!=='undefined'&&SC_RAN&&Date.now()-SC_RAN<5*6e4) return true; }catch(e){ return true; } return false; }
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden'){ stamp(); return; }
    var h=mem; mem=null; if(!h||!stale(h)) return; try{ if(!D||busy()||curTab()==='home') return; show('home'); }catch(e){} });
  window.addEventListener('pagehide',stamp);
})();

/* ===== 29.11.26 (אביאל, P09 + D1): צעדים ומים רק למי שאביאל הפעיל לו או שכבר רשם. הדגלים של אביאל תמיד קובעים.
   אותו כלל בבית (build) וב"היום שלך" (todayItems). שינה: אין אריח שינה בבית — השאלה מופיעה רק אחרי קפיצה במשקל, בלי שינוי ===== */
function hxStepsOn(){ try{ if(!D||!FEAT('steps')) return false; if(+D.stepsGoal>0) return true; if((D.week||[]).some(function(x){ return x&&+x.steps>0; })) return true; return ls('aviel_sc_on',false)===true; }catch(e){ return false; } }
function hxWaterOn(){ try{ if(!D||!FEAT('water')) return false; var w=D.water||{}; if(+w.goal>0) return true; var lg=w.log||{}, lim=trkYmd(new Date(Date.now()-14*864e5));
    if(Object.keys(lg).some(function(k){ return k>=lim&&+lg[k]>0; })) return true; return typeof waterNow==='function'&&waterNow().ml>0; }catch(e){ return false; } }
(function(){ var _ti=todayItems; todayItems=function(){ var it=_ti.apply(this,arguments); try{ return it.filter(function(x){ return !(x.k==='st'&&!hxStepsOn())&&!(x.k==='wa'&&!hxWaterOn()); }).map(function(x){ if(x.k!=='st'||+(D&&D.stepsGoal)>0) return x; var o={}; for(var k in x) o[k]=x[k]; o.s=String(x.s).replace(/ מתוך [\d,.]+(, סגרת)?/,''); o.done=false; return o; }); }catch(e){ return it; } }; })();

/* ===== 29.11.26 (אביאל, P12): "יום מלא" נספר כסך הכל (כל הימים שנסגרו), לא כרצף שנשבר ===== */
function dcCount(){ var n=0; try{ for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i); if(k&&k.indexOf('aviel_dayclosed_')===0&&ls(k,0)) n++; } }catch(e){} return n; }

/* ===== 29.11.26 (אביאל, P10): רענון של #extras לא מוחק הקלדה. כל עוד שדה בתוך #extras בפוקוס — הרענון מחכה עד שיוצאים ממנו (כמו בשיחה).
   התשובות עצמן נשמרות כטיוטה (P19), אז גם רענון אחרי יציאה מהשדה לא מאבד כלום. עוטף מבחוץ את כל השכבות הקודמות ===== */
(function(){ var _reG=renderExtras, WAIT=false;
  function typing(){ var a=document.activeElement, x=document.getElementById('extras'); return !!(a&&x&&x.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.type!=='file'&&a.type!=='button'&&a.type!=='submit'); }
  renderExtras=function(el){ if(typing()){ if(!WAIT){ WAIT=true; (function wait(){ setTimeout(function(){ if(typing()) return wait(); WAIT=false; renderExtras(el); },700); })(); } return; } return _reG.apply(this,arguments); };
})();

/* ===== 29.11.26 (אביאל, P19): שום רישום לא נתקע ולא נמחק.
   רישום שהשרת דוחה 3 פעמים עובר ל-aviel_offq_bad ואביאל מקבל דיווח (התור ממשיך); מים ותוספים בלי קליטה נכנסים לתור (ערך אחרון לכל יום, לא מצטבר);
   שאלון החודש והערת הצ׳ק-אין נשמרים כטיוטה בטלפון עד שליחה מוצלחת ===== */
function oqBad(x,m){ try{ var b=ls('aviel_offq_bad',[]); b.push({a:x.a,p:x.p,d:x.d,m:String(m||'').slice(0,120),at:Date.now()}); lsSet('aviel_offq_bad',b.slice(-50));
    api0('apperr',{m:'רישום נדחה 3 פעמים: '+x.a+' '+String((x.p&&(x.p.ex||x.p.kg||x.p.n))||'')+' · '+String(m||'').slice(0,120),src:'offq'}).catch(function(){});
    setTimeout(function(){ toast('רישום אחד לא נקלט, אביאל קיבל הודעה'); },80); }catch(e){} }
function oqPut(a,p,e){ try{ if(!/אין חיבור|השרת לא זמין/.test(e&&e.message||'')) return; var d=(p&&p.d)||trkYmd(new Date()), q=ls(OQ_KEY,[]), old=q.filter(function(x){ return x.a===a&&x.d===d; })[0];
    if(a==='vit'&&old&&old.p&&old.p.list&&!p.list) p.list=old.p.list; /* תוספים: רשימה שהשתנתה לא הולכת לאיבוד כשמגיע סימון חדש */
    q=q.filter(function(x){ return !(x.a===a&&x.d===d); }); q.push({a:a,p:p,d:d}); lsSet(OQ_KEY,q); }catch(er){} }
(function(){
  function mk(){ return 'aviel_monthly_draft_'+TODAY.slice(0,7); }
  function draft(){ var v=ls(mk(),null); return Array.isArray(v)?v:null; }
  var _mh=monthlyHtml; monthlyHtml=function(){ var dr=draft(); if(dr&&dr.some(Boolean)&&typeof MONTHLY_OPEN!=='undefined') MONTHLY_OPEN=true; var h=_mh.apply(this,arguments);
    try{ if(dr) dr.forEach(function(v,i){ if(v) h=h.replace('<textarea name="q'+i+'" rows="2"></textarea>','<textarea name="q'+i+'" rows="2">'+esc(v)+'</textarea>'); }); }catch(e){} return h; };
  var _wm=wireMonthly; wireMonthly=function(x){ var r=_wm.apply(this,arguments); try{ var f=x.querySelector('#moForm'); if(f) f.addEventListener('input',function(){ lsSet(mk(),MONTHLY_Q.map(function(q,i){ return (f.elements['q'+i]||{}).value||''; })); }); }catch(e){} return r; };
  /* הערה בצ׳ק-אין: נשמרת לשבוע הנוכחי */
  function ck(){ return 'aviel_ci_draft'; } var ws=trkYmd(weekStart());
  try{ var cn=document.getElementById('ciNote'), cd=ls(ck(),null); if(cn){ if(cd&&cd.w===ws&&cd.v&&!cn.value) cn.value=cd.v; cn.addEventListener('input',function(){ lsSet(ck(),{w:ws,v:cn.value}); }); } }catch(e){}
  var _apD=api; api=function(a,p){ var r=_apD.apply(this,arguments); try{ if(a==='monthly'&&r&&r.then) r.then(function(){ try{ localStorage.removeItem(mk()); }catch(e){} },function(){}); if(a==='checkin'&&r&&r.then) r.then(function(){ try{ localStorage.removeItem(ck()); }catch(e){} },function(){}); }catch(e){} return r; };
})();

/* ===== 29.11.26 (אביאל, P18): הסיכום השבועי — ביום ראשון מציג את השבוע שעבר (ראשון עד שבת) ולא את השבוע החדש והריק,
   ורק שורות שיש בהן נתונים (בלי "מים 0 מתוך 7" אצל כולם, בלי "—"). פחות משתי שורות — אין כפתור סיכום. הסטורי מקבל אותן שורות ===== */
(function(){ var _wrP=weekReport, _roP=reportOpen, _wsP=weekReportShow, _rtP=renderTodayCard;
  function sun(){ return new Date().getDay()===0; }
  function pkeys(){ if(!sun()) return weekKeys(); var s=weekStart(), out=[]; for(var i=7;i>=1;i--){ var d=new Date(s); d.setDate(d.getDate()-i); out.push(trkYmd(d)); } return out; }
  weekReport=function(){ var base=_wrP.apply(this,arguments); try{ var keys=pkeys(), k0=keys[0], k1=keys[keys.length-1], inK=function(d){ return d&&d>=k0&&d<=k1; }, rows=[];
      var w=base.rows&&base.rows[0]; if(w&&w[2]&&String(w[1]).indexOf('—')<0) rows.push(w); /* משקל: ממוצע 7 ימים מול 7 קודמים (שכבת 9.11) */
      var tr=trkRows().filter(function(r){ return inK(r.k); }), nW=tr.filter(function(r){ return r.kg!=null&&+r.kg>0; }).length; if(nW>0) rows.push(['שקילות',String(nW)]);
      var st=tr.filter(function(r){ return r.st!=null&&+r.st>0; }).map(function(r){ return +r.st; }); if(st.length) rows.push(['צעדים ביום',Math.round(st.reduce(function(a,b){ return a+b; },0)/st.length).toLocaleString('he-IL')]);
      var days={}; Object.keys((P&&P.lifts)||{}).forEach(function(ex){ ((P.lifts[ex]||{}).hist||[]).forEach(function(h){ if(inK(h.d)) days[h.d]=1; }); }); var dn=ls('aviel_done',{}); Object.keys(dn||{}).forEach(function(k){ if(inK(dn[k])) days[dn[k]]=1; });
      var nT=Object.keys(days).length; if(nT>0) rows.push(['אימונים',String(nT)]);
      var wv=wkWater(keys); if(wv>0) rows.push(['ימי יעד מים',String(wv)]); var vt=wkVit(keys); if(vt>0) rows.push(['ימי תוספים מלאים',String(vt)]);
      var prs=[]; Object.keys((P&&P.lifts)||{}).forEach(function(ex){ var h=(P.lifts[ex]||{}).hist||[], before=h.filter(function(x){ return x.d&&x.d<k0; }); if(!before.length) return; var old=Math.max.apply(null,before.map(function(x){ return +x.kg; })), wk=h.filter(function(x){ return inK(x.d); }); if(!wk.length) return; var top=Math.max.apply(null,wk.map(function(x){ return +x.kg; })); if(top>old) prs.push({ex:ex,kg:top,up:Math.round((top-old)*100)/100}); });
      prs.sort(function(a,b){ return b.up-a.up; });
      var r={rows:rows,prs:prs.slice(0,3),best:prs.length?{ex:prs[0].ex,kg:prs[0].kg}:null,avg:base.avg,wd:base.wd}; return r; }catch(e){ return base; } };
  reportOpen=function(){ if(!_roP.apply(this,arguments)) return false; try{ return weekReport().rows.length>=2; }catch(e){ return true; } };
  weekReportShow=function(){ var r=_wsP.apply(this,arguments); try{ if(sun()){ var h=document.querySelector('.msbox.wrep h2'); if(h) h.textContent='השבוע שעבר של '+((D&&D.first)||''); } }catch(e){} return r; };
  renderTodayCard=function(){ var r=_rtP.apply(this,arguments); try{ var b=document.getElementById('wrOpen'); if(b){ var sm=b.querySelector('small'); if(sm) sm.textContent='סיכום קצר של מה שעשית השבוע'; b.onclick=weekReportShow; } }catch(e){} return r; };
})();

/* ===== 29.11.26 (אביאל, C04): "מותר לי?" עם צילום נכשל תמיד — השאלה נקראה מהשדה אחרי שהחלון כבר הוחלף ב"בודק…".
   עכשיו קוראים את השאלה לפני, שגיאת תמונה ושגיאת רשת מופרדות (בעברית בלבד), כשל בצילום נשלח לדיווח התקלות,
   ומי שאביאל כיבה לו צילום ארוחה (meal) לא רואה כפתורי צילום — רק "מותר לי?" בכתב ===== */
(function(){ if(typeof canEatOpen!=='function') return;
  function heb(e){ var m=String(e&&e.message||''); if(e&&e.name==='TypeError'||/fetch|network|load failed|internet|offline|אין חיבור/i.test(m)) return 'אין חיבור כרגע. נסו שוב בעוד רגע'; return /[֐-׿]/.test(m)?m:'הבדיקה לא הצליחה, נסו שוב'; }
  function rep(m){ try{ api0('apperr',{m:'caneat photo: '+String(m||'').slice(0,100),src:'caneat'}).catch(function(){}); }catch(e){} }
  canEatOpen=function(){ var cam=FEAT('meal');
    vSheet('<h2>מותר לי?</h2><div class="sub">בא לך משהו שלא בתפריט? כותבים'+(cam?' או מצלמים':'')+', ואני אומר כמה זה, ובמקום מה מהתפריט שלך זה נכנס באותו יום. עובד גם על תפריט של מסעדה.</div><div class="ceex">'+['מנגו','גלידה','פיצה','שווארמה','שוקולד'].map(function(x){ return '<button type="button" class="chip" data-cex="'+x+'">'+x+'</button>'; }).join('')+'</div><input type="text" id="ceQ" maxlength="120" placeholder="למשל: מנגו, גלידה, פיצה" aria-label="מה בא לך">'+(cam?'<label class="ghost" for="ceIn" id="ceCam">צילום</label><input type="file" id="ceIn" accept="image/*" capture="environment" hidden>':'')+'<button type="button" class="installbtn" id="ceGo">בדיקה</button><button type="button" class="ghost" id="ceX">סגירה</button>');
    document.getElementById('ceX').onclick=vClose;
    var send=function(photo,q0){ var q=q0!=null?q0:String((document.getElementById('ceQ')||{}).value||'').trim(); if(!q&&!photo){ toast('כותבים מה בא לך',1); return; } vSheet('<h2>בודק…</h2><div class="sub">כמה שניות</div>');
      var left=foodLeft(); fetch(API,{method:'POST',body:JSON.stringify({api:'caneat',t:T,p:{q:q,photo:photo||'',left:left}})}).then(function(r){ return r.json(); })
        .then(function(j){ if(!j||!j.ok) throw new Error((j&&j.error)||'הבדיקה לא הצליחה, נסו שוב'); canEatShow(j.r||{}); if(photo){ var h=document.querySelector('#vSheet h2'); if(h) h.insertAdjacentHTML('afterend','<div class="sub ceph">הערכה לפי התמונה</div>'); } })
        .catch(function(e){ vClose(); toast(heb(e),1); if(photo) rep(e&&e.message); }); };
    document.getElementById('ceGo').onclick=function(){ send(''); }; document.querySelectorAll('[data-cex]').forEach(function(b){ b.onclick=function(){ document.getElementById('ceQ').value=b.dataset.cex; send(''); }; });
    var ci=document.getElementById('ceIn'); if(ci) ci.addEventListener('change',function(){ var f=this.files&&this.files[0]; this.value=''; if(!f) return; var q0=String((document.getElementById('ceQ')||{}).value||'').trim(); /* לפני שהחלון מתחלף */
      vSheet('<h2>בודק…</h2><div class="sub">כמה שניות</div>'); shrink(f,1400,.8).then(function(img){ send(img,q0); },function(){ vClose(); toast('התמונה לא נטענה',1); rep('shrink'); }); }); };
  var ct=document.getElementById('ceTile'); if(ct) ct.onclick=canEatOpen; var co=document.getElementById('ceOpen'); if(co) co.onclick=canEatOpen; /* הקישור הישן החזיק את הפונקציה הקודמת */
  var _afC=applyFeat; applyFeat=function(){ var r=_afC.apply(this,arguments); try{ var ft=document.getElementById('ftiles'); if(ft&&D) ft.classList.toggle('nomeal',!FEAT('meal')); }catch(e){} return r; };
  var st=document.createElement('style'); st.textContent='#ftiles.nomeal{grid-template-columns:1fr!important}#ftiles.nomeal label[for="msIn"]{display:none!important}#vSheet .ceph{margin-top:-4px}'; document.head.appendChild(st);
})();

/* ===== 29.11.26 (אביאל, P21): ממוצע שבועי אחד לכל האפליקציה — חלון ימים מתוך D.hist, חציון ובלי שקילה שרחוקה ממנו יותר מ-1.5 ק״ג (כמו כרטיס המשקל בבית) ===== */
function wkAvg(a,b){ try{ var day=function(n){ var t=new Date(); t.setHours(12,0,0,0); t.setDate(t.getDate()-n); return trkYmd(t); }, lo=day(a), hi=day(b);
    var v=((D&&D.hist)||[]).filter(function(r){ return r&&+r[1]>0&&String(r[0])>lo&&String(r[0])<=hi; }).map(function(r){ return +r[1]; }); if(!v.length) return null;
    var m=v.slice().sort(function(x,y){ return x-y; })[Math.floor(v.length/2)], ok=v.filter(function(x){ return Math.abs(x-m)<=1.5; }); return ok.reduce(function(x,y){ return x+y; },0)/ok.length; }catch(e){ return null; } }
function goalDir(){ var g=String((D&&D.goal)||''); return /עלי|מסה/.test(g)?1:(/ירי|חיטוב|הרזי/.test(g)?-1:0); }

/* ===== 29.11.26 (אביאל, P11): כרטיס השקילה מתקפל אחרי השקילה — שורה אחת "שקילת בוקר · 79.4 ק״ג" עם "תיקון".
   שדה הצעדים רק למי שמשתמש בצעדים (נשאר ב-DOM בשביל העוגנים). השלמה ליום קודם, אישור קפיצה גדולה ושמירה שנכשלה — הטופס פתוח ===== */
(function(){ var EDIT=false;
  function todayKg(){ try{ var t=((D&&D.week)||[]).filter(function(x){ return x&&x.d===TODAY; })[0]; if(t&&+t.kg>0) return +t.kg;
      var q=ls('aviel_offq',[]).filter(function(x){ return x.a==='weigh'&&x.d===TODAY&&!(x.p&&x.p.d&&x.p.d!==TODAY); }).pop(); return q&&q.p&&+q.p.kg>0?+q.p.kg:null; }catch(e){ return null; } }
  function apply(){ try{ var f=document.getElementById('wForm'); if(!f||!D) return; var sf=document.getElementById('sForm'); if(sf) sf.classList.toggle('fhide',!hxStepsOn());
      var kg=todayKg(), back=!!document.getElementById('wBack'), inp=document.getElementById('wIn'), chk=!!f.dataset.chk, typed=inp&&String(inp.value||'').trim();
      var fold=kg!=null&&!EDIT&&!back&&!chk&&!typed&&!(document.activeElement===inp), ln=document.getElementById('wDone');
      if(!fold){ f.classList.remove('fhide'); if(ln) ln.remove(); return; }
      if(!ln){ ln=document.createElement('div'); ln.id='wDone'; ln.className='wdone'; f.parentNode.insertBefore(ln,f); }
      var h='<span>שקילת בוקר · <b class="num">'+kg+'</b> ק״ג</span><button type="button" class="linkbtn" id="wFix">תיקון</button>'; if(ln.innerHTML!==h) ln.innerHTML=h;
      ln.querySelector('#wFix').onclick=function(){ EDIT=true; apply(); var i=document.getElementById('wIn'); if(i){ try{ i.focus(); }catch(e){} } };
      f.classList.add('fhide'); }catch(e){} }
  var _rW=render; render=function(){ var r=_rW.apply(this,arguments); apply(); return r; };
  var _afW=applyFeat; applyFeat=function(){ var r=_afW.apply(this,arguments); apply(); return r; }; /* applyFeat מחזיר את טופס הצעדים לפי הדגל — אחריו */
  var _apW=api; api=function(a,p){ var r=_apW.apply(this,arguments); if(a==='weigh'&&r&&r.then) r.then(function(){ if(!(p&&p.d&&p.d!==TODAY)) EDIT=false; setTimeout(apply,0); },function(){ setTimeout(apply,0); }); return r; };
  document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('#week .day')) setTimeout(function(){ apply(); if(document.getElementById('wBack')){ var i=document.getElementById('wIn'); if(i) try{ i.focus(); }catch(er){} } },0); });
  document.addEventListener('focusout',function(e){ if(e.target&&e.target.id==='wIn') setTimeout(function(){ if(document.activeElement&&document.activeElement.id==='wBtn') return; if(!String((document.getElementById('wIn')||{}).value||'').trim()&&!EDIT) apply(); },150); });
  var st=document.createElement('style'); st.textContent='.wdone{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:10px 0 4px;font-size:16px}.wdone b{font-size:20px}.wdone .linkbtn{font-size:14px;padding:8px 0;color:var(--mute);text-decoration:none}'; document.head.appendChild(st);
})();

/* ===== 29.11.26 (אביאל, P26): מסך ההתקדמות מתחיל מהמשפט ומהגרף. כרטיסי השיתוף ("החודש שלי" וסיכום החודש) עוברים לתחתית תחת "לשיתוף",
   לשונית "כוח" מופיעה רק כשיש תרגיל עם 2 רישומים ומעלה, וטבלת הכוח משווה את הסט הטוב בשבוע הראשון לסט הטוב ב-14 הימים האחרונים ===== */
(function(){
  function hasStr(){ var L=(P&&P.lifts)||{}; return Object.keys(L).some(function(k){ return ((L[k]||{}).hist||[]).length>=2; }); }
  function share(){ try{ var sec=document.querySelector('section[data-view="prog"]'), stack=sec&&sec.querySelector('.stack'); if(!stack) return; var box=document.getElementById('progShare');
      if(!box){ box=document.createElement('div'); box.id='progShare'; box.innerHTML='<div class="pshh">לשיתוף</div>'; } if(box.previousElementSibling!==stack) stack.after(box);
      ['moCard','msBtn'].forEach(function(id){ var el=document.getElementById(id); if(el&&el.parentNode!==box) box.appendChild(el); }); box.hidden=box.children.length<2; }catch(e){} }
  function seg(){ try{ var sg=document.getElementById('progSeg'); if(!sg) return; var st=sg.querySelector('[data-pp="st"]'); if(st) st.classList.toggle('fhide',!hasStr());
      if(!hasStr()&&PROG_PANE==='st'){ PROG_PANE='w'; lsSet('aviel_ppane','w'); sg.querySelectorAll('[data-pp]').forEach(function(b){ b.setAttribute('aria-selected',String(b.dataset.pp==='w')); }); var stack=document.querySelector('section[data-view="prog"] .stack'); if(stack) [].forEach.call(stack.children,function(c){ c.classList.toggle('pphide',progPaneOf(c)!=='w'); }); }
      var vis=[].filter.call(sg.querySelectorAll('[data-pp]'),function(b){ return !b.classList.contains('fhide')&&getComputedStyle(b).display!=='none'; }).length; sg.style.gridTemplateColumns='repeat('+Math.max(1,vis)+',1fr)'; sg.hidden=vis<2; }catch(e){} }
  var _plS=progLayout; progLayout=function(){ var r=_plS.apply(this,arguments); seg(); share(); return r; };
  var _shS=show; show=function(v){ var r=_shS.apply(this,arguments); if(v==='prog') setTimeout(function(){ seg(); share(); },30); return r; };
  var _rS=render; render=function(){ var r=_rS.apply(this,arguments); setTimeout(share,0); return r; };
  var _dsS=drawStrength; drawStrength=function(){ var r=_dsS.apply(this,arguments); try{ var el=document.getElementById('strength'), L=(P&&P.lifts)||{}; if(!el) return r; var lim=trkYmd(new Date(Date.now()-13*864e5));
      var best=function(a){ return a.reduce(function(m,x){ return !m||+x.kg>+m.kg||(+x.kg===+m.kg&&+x.reps>+m.reps)?x:m; },null); };
      var rows=Object.keys(L).map(function(k){ var h=((L[k]||{}).hist||[]).filter(function(x){ return x&&x.d; }).slice().sort(function(a,b){ return a.d<b.d?-1:a.d>b.d?1:0; }); if(h.length<2) return null;
          var d0=new Date(h[0].d+'T12:00:00'); d0.setDate(d0.getDate()+6); var w1=trkYmd(d0), f=best(h.filter(function(x){ return x.d<=w1; })), rec=h.filter(function(x){ return x.d>=lim; }), l=rec.length?best(rec):h[h.length-1];
          if(!f||!l||!(+f.kg>0)) return null; return {ex:k,from:+f.kg,to:+l.kg,pct:Math.round((l.kg-f.kg)/f.kg*100)}; }).filter(Boolean).sort(function(a,b){ return b.pct-a.pct; }).slice(0,8);
      if(rows.length) el.innerHTML='<div class="str">'+rows.map(function(r){ return '<span>'+esc(r.ex)+'</span><span class="num" dir="ltr">'+r.from+' → '+r.to+'</span><span class="num pct '+(r.pct>0?'good':'')+'" dir="ltr">'+(r.pct>0?'+':'')+r.pct+'%</span>'; }).join('')+'</div>'; }catch(e){} return r; };
  var st=document.createElement('style'); st.textContent='#progShare{display:flex;flex-direction:column;gap:12px;margin-top:22px}#progShare .pshh{font-size:13px;font-weight:600;color:var(--mute)}#progShare #msBtn{margin:0!important}#progShare[hidden],#progSeg[hidden]{display:none!important}'; document.head.appendChild(st);
})();


/* ===== 29.11.26 (אביאל, P17 + D4): שבוע לפני סוף הליווי — במקום "מחדשים עכשיו": עד 3 שורות של מה שהושג באמת (מהנתונים שבטלפון),
   "היעד הבא נקבע יחד עם אביאל" וכפתור "לדבר עם אביאל על ההמשך" שפותח וואטסאפ עם הסיכום כתוב. בלי מחיר. פחות משתי שורות — הבאנר הרגיל עם משפט רגוע.
   חודש החסד ומסך המנוי שהסתיים — בלי שינוי ===== */
(function(){ var MEMO={d:null,p:null,r:null};
  function dayAgo(n){ var t=new Date(); t.setHours(12,0,0,0); t.setDate(t.getDate()-n); return trkYmd(t); }
  function f1(n){ return String(Math.round(n*10)/10); }
  function avgTo(H,end){ var e=new Date(end+'T12:00:00'); e.setDate(e.getDate()-7); var lo=trkYmd(e), v=H.filter(function(r){ return r.d>lo&&r.d<=end; }).map(function(r){ return r.k; }); if(!v.length) return null;
    var m=v.slice().sort(function(a,b){ return a-b; })[Math.floor(v.length/2)], ok=v.filter(function(x){ return Math.abs(x-m)<=1.5; }); return ok.reduce(function(a,b){ return a+b; },0)/ok.length; }
  function proofRows(){ if(MEMO.d===D&&MEMO.p===P&&MEMO.r) return MEMO.r; var out=[];
    try{ if(+D.weekNo>=2) out.push(D.weekNo+' שבועות בליווי'); }catch(e){}
    try{ var dir=goalDir(), f0=+D.firstKg, H=(D.hist||[]).filter(function(r){ return r&&+r[1]>0&&r[0]; }).map(function(r){ return {d:String(r[0]).slice(0,10),k:+r[1]}; }).sort(function(a,b){ return a.d<b.d?-1:a.d>b.d?1:0; });
      var last=H.length?H[H.length-1].d:''; if(dir&&f0>0&&last&&last>=dayAgo(14)){ var now=avgTo(H,last); if(now!=null&&(now-f0)*dir>=0.5) out.push(f1(Math.abs(now-f0))+' ק״ג '+(dir<0?'פחות':'יותר')+' מההתחלה'); } }catch(e){}
    try{ var L=(P&&P.lifts)||{}, best=null, dates={};
      Object.keys(L).forEach(function(ex){ var h=((L[ex]||{}).hist||[]).filter(function(x){ return x&&x.d&&+x.kg>0; }); h.forEach(function(x){ dates[x.d]=1; }); var ds={}; h.forEach(function(x){ ds[x.d]=1; }); var dl=Object.keys(ds).sort(); if(dl.length<3) return;
        var a=Math.max.apply(null,h.filter(function(x){ return x.d===dl[0]; }).map(function(x){ return +x.kg; })), b=Math.max.apply(null,h.filter(function(x){ return x.d>dl[0]; }).map(function(x){ return +x.kg; }));
        if(b>a&&(!best||(b-a)/a>best.g)) best={ex:ex,a:a,b:b,g:(b-a)/a}; });
      if(best) out.push(best.ex+': מ-'+best.a+' ל-'+best.b+' ק״ג'); else { var n=Object.keys(dates).length; if(n>=3) out.push(n+' אימונים מתועדים'); } }catch(e){}
    try{ if(out.length<3){ var M=(D&&D.measures)||{}, i=(M.labels||[]).findIndex(function(l){ return /מותן/.test(l); });
      if(i>=0){ var v=(M.rows||[]).map(function(r){ var x=r&&r.vals?r.vals[i]:null; return x===''||x==null?null:+x; }).filter(function(x){ return x>0; });
        if(v.length>=2&&v[0]-v[v.length-1]>=0.5) out.push('מותן: '+f1(v[0]-v[v.length-1])+' ס״מ פחות'); } } }catch(e){}
    MEMO={d:D,p:P,r:out.slice(0,3)}; return MEMO.r; }
  window.__proofRows=proofRows;
  function waUrl(base,text){ var b=String(base||'https://wa.me/972537718200').replace(/([?&])text=[^&#]*(&|$)/,function(m,a,c){ return c?a:''; }); return b+(b.indexOf('?')>=0?'&':'?')+'text='+encodeURIComponent(text); }
  var _rrP=renderRenew; renderRenew=function(){ var g=D&&D.grace, e=D&&D.endsIn; if(g||!e) return _rrP.apply(this,arguments);
    var r=_rrP.apply(this,arguments); /* מוחק את הכרטיס הקודם ובונה את הבאנר במקום הקבוע */
    try{ var c=document.querySelector('section[data-view="home"] .renewcard'); if(!c) return r; var rows=proofRows();
      if(rows.length<2){ var sb=c.querySelector('.sub'); if(sb) sb.textContent=(e.end?'התהליך מסתיים ב-'+e.end+'. ':'')+'רוצים להמשיך? מדברים עם אביאל.'; return r; }
      var tt=c.querySelector('b'), u=waUrl(e.wa,'היי אביאל, הסיכום שלי מהאפליקציה:\n'+rows.join('\n')+'\nנדבר על ההמשך?');
      c.classList.add('rnwp'); c.innerHTML='<b>'+(tt?tt.innerHTML:'')+'</b><ul class="rnwl">'+rows.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ul><div class="sub">היעד הבא נקבע יחד עם אביאל.</div><a class="wa rnwgo" href="'+esc(u)+'" target="_blank" rel="noopener">לדבר עם אביאל על ההמשך</a>'+(e.pay?'<a class="wa" style="margin-top:8px" href="'+esc(e.pay)+'" target="_blank" rel="noopener">לתשלום</a>':''); }catch(er){} return r; };
  var st=document.createElement('style'); st.textContent='.renewcard.rnwp .rnwl{list-style:none;margin:12px 0 8px;padding:0;display:flex;flex-direction:column;gap:6px}.renewcard.rnwp .rnwl li{font-size:16px;font-weight:600}.renewcard.rnwp .sub{margin:0 0 14px}.renewcard.rnwp .rnwgo{background:var(--gold);border-color:var(--gold);color:#120f0a}:root[data-theme="light"] .renewcard.rnwp .rnwgo{color:#fff}'; document.head.appendChild(st);
})();

/* ===== 29.11.26 (אביאל, P15 + D7): את 4 תמונות החודש אפשר להשלים בכמה פעמים, עד 7 ימים — השער עדיין חובה.
   נספרות זוויות שכבר בשרת (PHOTOS_L) ב-7 הימים האחרונים, מה שממתין בתור, והסימונים היומיים הישנים. הבדיקה מול השרת (phVerify) בודקת רק את מה שסומן היום.
   בראש השער "N מתוך 4 נשמרו". תור התמונות: מה שבזיכרון קובע, וכשאין מקום בטלפון — הודעה במקום מחיקה שקטה. צילום מחדש רק לזווית שעוד ממתינה בתור ===== */
(function(){ var TODAYONLY=false, QWARN=false;
  function lo(){ var t=new Date(TODAY+'T12:00:00'); t.setDate(t.getDate()-7); return trkYmd(t); }
  function inWin(d){ return !!d&&d>=lo()&&d<=TODAY; }
  function onSrv(){ var s={}; (PHOTOS_L||[]).forEach(function(x){ if(x&&inWin(String(x.d||'').slice(0,10))&&PH_POSES.indexOf(x.pose)>=0) s[x.pose]=1; }); return s; }
  phQ=function(){ if(PHQ_MEM) return PHQ_MEM.slice(); try{ var q=JSON.parse(localStorage.getItem(PHQ_K)||'[]'); PHQ_MEM=Array.isArray(q)?q:[]; return PHQ_MEM.slice(); }catch(e){ return []; } };
  phQSet=function(q){ PHQ_MEM=q; try{ localStorage.setItem(PHQ_K,JSON.stringify(q)); }catch(e){ if(!QWARN&&q&&q.length){ QWARN=true; toast('התמונה תישלח כשהאפליקציה פתוחה'); } } };
  var _pdT=phDone; phDone=function(){ var today=_pdT.apply(this,arguments); if(TODAYONLY) return today; var s=onSrv();
    for(var i=0;i<=7;i++){ var t=new Date(TODAY+'T12:00:00'); t.setDate(t.getDate()-i); var a=ls('aviel_ph_poses_'+trkYmd(t),[]); if(Array.isArray(a)) a.forEach(function(p){ s[p]=1; }); }
    phQ().forEach(function(x){ if(x&&inWin(x.d)) s[x.pose]=1; }); return PH_POSES.filter(function(p){ return s[p]; }); };
  window.__phDoneToday=function(){ TODAYONLY=true; try{ return phDone(); }finally{ TODAYONLY=false; } };
  phMarkDone=function(pose,d){ if(!inWin(d)) return; var k='aviel_ph_poses_'+d, a=ls(k,[]); if(!Array.isArray(a)) a=[]; if(a.indexOf(pose)<0){ a.push(pose); lsSet(k,a); } };
  var _pvT=phVerify; phVerify=function(){ TODAYONLY=true; try{ return _pvT.apply(this,arguments); }finally{ TODAYONLY=false; } }; /* רשימת "מה סומן" נלקחת מיד בתחילת הבדיקה */
  /* משבצת שממתינה בתור (ולא באמצע העלאה): לא "✓ נשמרה" אלא "שמורה בטלפון", ואפשר לצלם אותה מחדש */
  var _psT=phSlotsHtml; phSlotsHtml=function(){ var h=_psT.apply(this,arguments); try{ var q=phQ(), srv=onSrv(), wait={}; q.forEach(function(x){ if(x&&!srv[x.pose]) wait[x.pose]=x; }); if(!Object.keys(wait).length) return h;
      var tmp=document.createElement('div'); tmp.innerHTML=h; tmp.querySelectorAll('input[data-pose]').forEach(function(i){ var p=i.getAttribute('data-pose'), l=i.closest('.phs'); if(!wait[p]||!l) return; var sm=l.querySelector('small');
        l.classList.remove('on'); if(PH_BUSY[p]||(wait[p].tries||0)<5){ /* עוד מנסה לשלוח לבד */ l.classList.add('busy'); i.disabled=true; if(sm) sm.textContent='שומר… אפשר לסגור'; } else { l.classList.remove('busy'); i.disabled=false; if(sm) sm.textContent='שמורה בטלפון · לצילום מחדש'; } }); h=tmp.innerHTML; }catch(e){} return h; };
  var _puT=phUpload; phUpload=function(file,pose,lab){ if(PH_BUSY[pose]){ toast('התמונה הקודמת של '+pose+' עוד עולה'); return Promise.resolve(); }
    try{ var q=phQ(), n=q.filter(function(x){ return !(x&&x.pose===pose); }); if(n.length!==q.length) phQSet(n); }catch(e){} return _puT.apply(this,arguments); }; /* צילום מחדש מחליף את מה שבתור: עולה אחת, לא שתיים */
  var _pgT=phGate; phGate=function(){ var r=_pgT.apply(this,arguments); try{ var g=document.getElementById('phGate'), p=g&&g.querySelector('.phg p'), n=phDone().length; if(p&&n>0&&n<4){ var t=p.textContent.replace(/^עבר חודש\.\s*/,''); p.textContent=n+' מתוך 4 נשמרו. '+t; } }catch(e){} return r; };
  var _tP=toast; toast=function(t,bad){ var s=String(t||'');
    if(/^לא מצאתי בשרת: /.test(s)) return; /* השרת לא מצא תמונה: המשבצת פשוט חוזרת ל"לצילום", בלי הודעת כישלון */
    if(/^כל 4 התמונות נשמרו/.test(s)){ try{ var older=(PHOTOS_L||[]).some(function(x){ return x&&String(x.d||'').slice(0,10)<lo(); }); if(older) s='כל 4 התמונות נשמרו. לפני ואחרי מוכן בהתקדמות'; }catch(e){} }
    return _tP.call(this,s,bad); };
})();

/* ===== 29.11.26 (אביאל, P16 + D3): צ׳ק-אין שרואים. כשהוא פתוח — הכרטיס הראשון בבית (אחרי הבית העליון), שורה עדינה בשבת שלפני,
   ההערה מאחורי "להוסיף מילה", שורה חסרה מסומנת במקום הודעה, השליחה לא נתקעת, ואין שליחה כפולה. אותן 4 שאלות. שני לפני 12:00 — כבוי (CI_MON) עד שהשרת יאושר ===== */
var CI_MON=false;
(function(){
  var _coM=ciOpen; ciOpen=function(){ if(_coM.apply(this,arguments)) return true; try{ var d=new Date(); return CI_MON&&FEAT('checkin')&&!!D&&D.ciDue!==false&&d.getDay()===1&&d.getHours()<12; }catch(e){ return false; } };
  function rawWin(){ var d=new Date(), w=d.getDay(), h=d.getHours(); return (w===6&&h>=17)||(w===0&&h<21)||(CI_MON&&w===1&&h<12); }
  window.__ciFront=function(){ try{ var f=document.getElementById('ciForm'), c=f&&f.closest('.card'); return c&&!c.hidden&&ciOpen()&&D&&!D.checkinDone?c:null; }catch(e){ return null; } };
  var _rCi=render; render=function(){ var r=_rCi.apply(this,arguments); try{ var f=document.getElementById('ciForm'), card=f&&f.closest('.card'); if(card) card.hidden=!ciOpen()&&!(D&&D.checkinDone&&rawWin()); /* כרטיס "נשלח" נשאר עד שהחלון נסגר */
      var cs=document.getElementById('ciState'); if(cs&&D&&!D.checkinDone) cs.textContent='דקה'; var cv=document.getElementById('ciVoice'); if(cv) cv.hidden=!!(D&&D.checkinDone); }catch(e){} return r; };
  var _tiCi=todayItems; todayItems=function(){ return _tiCi.apply(this,arguments).map(function(x){ if(x.k!=='c'||x.done) return x; var o={}; for(var k in x) o[k]=x[k]; o.s='דקה, פעם בשבועיים'; return o; }); };
  var dn=document.getElementById('ciDone'); if(dn) dn.textContent='הצ׳ק-אין נשלח. אביאל עונה בוואטסאפ.';
  /* ההערה: מאחורי קישור. טיוטה שמורה (P19) — פתוחה */
  try{ var nt=document.getElementById('ciNote'), lb=document.querySelector('label[for="ciNote"]'), bt=document.getElementById('ciBtn');
    if(nt&&lb&&bt&&!document.getElementById('ciNoteL')){ var ln=document.createElement('button'); ln.type='button'; ln.id='ciNoteL'; ln.className='linkbtn cinl'; ln.textContent='להוסיף מילה';
      var openN=function(){ lb.classList.remove('fhide'); nt.classList.remove('fhide'); ln.classList.add('fhide'); };
      bt.parentNode.insertBefore(ln,bt); if(!String(nt.value||'').trim()){ lb.classList.add('fhide'); nt.classList.add('fhide'); } else ln.classList.add('fhide');
      ln.onclick=function(){ openN(); try{ nt.focus(); }catch(e){} }; } }catch(e){}
  /* בדיקה לפני השליחה הרגילה: שורה בלי תשובה מסומנת וגוללים אליה. כשהשליחה כבר באוויר — לא שולחים שוב */
  function row(q){ var s=document.querySelector('#ciForm [data-q="'+q+'"]'); return s&&s.closest('.q'); }
  document.addEventListener('submit',function(e){ var f=e.target; if(!f||f.id!=='ciForm') return; var b=document.getElementById('ciBtn');
    if(b&&b.disabled){ e.preventDefault(); e.stopImmediatePropagation(); return; }
    var miss=['energy','hunger','sleep','adh'].filter(function(q){ return !document.querySelector('#ciForm [data-q="'+q+'"] [aria-pressed="true"]'); });
    document.querySelectorAll('#ciForm .q.cimiss').forEach(function(x){ x.classList.remove('cimiss'); });
    if(!miss.length) return; e.preventDefault(); e.stopImmediatePropagation();
    miss.forEach(function(q){ var r=row(q); if(r) r.classList.add('cimiss'); }); var r0=row(miss[0]); if(r0) r0.scrollIntoView({behavior:'smooth',block:'center'}); },true);
  document.addEventListener('click',function(e){ var s=e.target.closest&&e.target.closest('#ciForm [data-q] button'); if(!s) return; var r=s.closest('.q'); if(r) r.classList.remove('cimiss'); });
  /* שליחה שלא חוזרת תוך 30 שנ׳ — הכפתור משתחרר. אם היא מגיעה מאוחר — נרשמת כנשלחה; לחיצה נוספת בזמן שהיא באוויר מחכה לאותה שליחה */
  var FLY=null, _apCi=api; api=function(a,p){ if(a!=='checkin') return _apCi.apply(this,arguments);
    var late=false, real=FLY||_apCi.apply(this,arguments); if(!FLY){ FLY=real; real.then(function(){ FLY=null; if(late&&D&&!D.checkinDone){ D.checkinDone=true; try{ render(); }catch(e){} toast('נשלח לאביאל'); } },function(){ FLY=null; }); }
    return Promise.race([real,new Promise(function(res,rej){ setTimeout(function(){ late=true; rej(new Error('לא נשלח עדיין. אפשר לנסות שוב בעוד רגע')); },30000); })]); };
  var st=document.createElement('style'); st.textContent='#ciForm .q.cimiss>span,#ciForm .q.cimiss>label{color:var(--gold);font-weight:700}#ciForm .q.cimiss .scale,#ciForm .q.cimiss .pct{border-radius:14px;background:var(--soft)}#ciForm .cinl{display:block;margin:2px 0 10px;padding:6px 0;font-size:14px;color:var(--mute);text-decoration:none;width:auto;background:none;border:0}#hx .hxci{margin:-10px 0 14px;font-size:13px}#ciDone{color:var(--text)}'; document.head.appendChild(st);
})();
/* ===== 29.11.26 (אביאל, P19 שלב ב׳ 6 + P16): הקלטה שלא נשלחה לא נזרקת. צ׳ק-אין בקול והקלטת ארוחה ביומן: כשההעלאה נכשלת — "לא נשלח" עם "לנסות שוב" (אותה הקלטה) ו"סגירה" ===== */
(function(){ var _apV=api; api=function(a,p){ if(a!=='civoice'&&a!=='foodvoice') return _apV.apply(this,arguments); var self=this, args=arguments;
    return new Promise(function(res,rej){ var busy=false;
      function go(){ busy=true; _apV.apply(self,args).then(res,function(er){ busy=false; ask(er); }); }
      function ask(er){ if(!document.getElementById('vSheet')&&typeof vSheet!=='function'){ rej(er); return; }
        vSheet('<h2>לא נשלח</h2><div class="sub">'+esc((/[֐-׿]/.test(String(er&&er.message||''))?String(er.message):'אין חיבור כרגע').replace(/[.\s]+$/,''))+'. ההקלטה נשמרה, אפשר לנסות שוב.</div><button type="button" class="installbtn" id="vRetry">לנסות שוב</button><button type="button" class="linkbtn" id="vRetryX">סגירה</button>');
        document.getElementById('vRetry').onclick=function(){ if(busy) return; vSheet('<h2>'+(a==='civoice'?'שולח לאביאל…':'מתמלל…')+'</h2><div class="sub">כמה שניות</div>'); go(); };
        document.getElementById('vRetryX').onclick=function(){ rej(new Error('ההקלטה לא נשלחה')); }; }
      go(); }); };
})();

/* ===== 29.11.26 (אביאל, P04): מסלול אחד להתקנה ולהתראות. המצב נקבע רק אחרי שבודקים מנוי קיים (getSubscription).
   אייפון בספארי: כרטיס ההתקנה עם הסרטון, ראשון בבית; כרטיס ההתראות מוסתר (רק ב-CSS). מותקנת ובלי אישור: "לקבל ממני הודעות?".
   סגירה (X) נזכרת ל-3 ימים. חסום או אייפון בלי תמיכה — בלי כרטיס, שורת הסבר בחלונית העזרה ===== */
var SETUP_ST=null;
(function(){ var D3=3*864e5, can='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
  var sa=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true, ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  function xOk(k){ var t=+ls(k,0)||0; return !t||Date.now()-t>D3; }
  var pc=document.getElementById('pushCard'), ins=document.getElementById('install'); if(pc) pc.hidden=true; /* עד שהמצב ידוע — כלום */
  function paint(){ var s=SETUP_ST; document.body.classList.toggle('setup-ios',s==='iosweb');
    if(ins&&s==='iosweb'){ ins.hidden=!xOk('aviel_setup_x'); var tx=document.getElementById('instTxt'); if(tx&&!tx.dataset.w2){ tx.dataset.w2=1; tx.insertAdjacentHTML('afterbegin','<div class="stpw">ככה האפליקציה נפתחת בלחיצה אחת, ורק ככה מגיעות הודעות ממני.</div>'); } }
    if(pc){ var show=s==='ask'&&xOk('aviel_push_x'); pc.hidden=!show; if(show){ var lb=pc.querySelector('.row .label'), tx2=document.getElementById('pushTxt'), b=document.getElementById('pushBtn'); if(lb) lb.textContent='לקבל ממני הודעות?'; if(tx2) tx2.textContent='הודעה ממני או סוף מנוחה באימון. רק כשיש משהו בשבילך.'; if(b){ b.hidden=false; if(!b.disabled) b.textContent='הפעלה'; } } }
    try{ if(window.__hxBuild&&document.getElementById('hx')) window.__hxBuild(); }catch(e){} }
  function calc(){ if(ios&&!sa){ SETUP_ST='iosweb'; paint(); return; } if(!can){ SETUP_ST=ios?'nosupport':''; paint(); return; }
    if(Notification.permission==='denied'){ SETUP_ST='denied'; paint(); return; }
    var to=new Promise(function(r){ setTimeout(function(){ r(null); },3000); });
    Promise.race([navigator.serviceWorker.ready.then(function(reg){ return reg.pushManager.getSubscription(); }),to]).then(function(sub){
      if(sub&&Notification.permission==='granted'){ SETUP_ST='on'; try{ if(localStorage.getItem('aviel_push')!=='1') localStorage.setItem('aviel_push','1'); }catch(e){} }
      else { var done=false; try{ done=localStorage.getItem('aviel_push')==='1'; }catch(e){} SETUP_ST=(done&&Notification.permission==='granted')?'on':'ask'; /* מנוי שנפל נרשם מחדש בשקט (בלוק ההתראות) */ } paint(); },function(){ SETUP_ST='ask'; paint(); }); }
  window.__setupCalc=calc;
  var ix=document.getElementById('instX'); if(ix) ix.addEventListener('click',function(){ lsSet('aviel_setup_x',Date.now()); });
  var px=document.getElementById('pushX'); if(px) px.addEventListener('click',function(){ lsSet('aviel_push_x',Date.now()); });
  var pb=document.getElementById('pushBtn'); if(pb) pb.addEventListener('click',function(){ setTimeout(calc,1500); setTimeout(calc,6000); });
  window.addEventListener('beforeinstallprompt',function(){ setTimeout(function(){ if(ins&&!xOk('aviel_setup_x')) ins.hidden=true; },0); });
  setTimeout(calc,0); document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') calc(); });
  var st=document.createElement('style'); st.textContent='body.setup-ios #pushCard{display:none!important}#install .stpw{font-size:15px;font-weight:600;margin-bottom:8px}.hlpx{margin:10px 0 0;font-size:13.5px;color:var(--mute);line-height:1.5}'; document.head.appendChild(st);
  /* חלונית העזרה: התראות חסומות / אייפון בלי תמיכה */
  (function(run){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else setTimeout(run,0); })(function(){ if(typeof openHelp!=='function') return;
    var _ohS=openHelp; openHelp=function(k){ var r=_ohS.apply(this,arguments); try{ if(k==='intro') return r; var t=SETUP_ST==='denied'?'התראות חסומות בטלפון. אפשר לפתוח אותן בהגדרות, תחת התראות.':SETUP_ST==='nosupport'?'בגרסת האייפון הזו אין הודעות. אחרי עדכון תוכנה אפשר להפעיל.':'';
        if(!t) return r; var all=document.querySelectorAll('.sheet'), s=all[all.length-1], ol=s&&s.querySelector('.sheet-in ol'); if(ol&&!s.querySelector('.hlpx')) ol.insertAdjacentHTML('afterend','<p class="hlpx">'+esc(t)+'</p>'); }catch(e){} return r; }; });
})();

/* ===== 29.11.26 (אביאל, P16 + P04 + P25): סדר הבית ותוספות אחרי כל בנייה של הבית העליון.
   סדר הכרטיסים: צ׳ק-אין פתוח, כרטיס התקנה (אייפון בספארי), כרטיס התראות, ואז השקילה. כרטיס שבתוכו מקלידים לא זז.
   "מחכה לך": שורה לכל הרגל שאביאל הגדיר ועוד לא סומן היום. שבת לפני 17:00 כשהצ׳ק-אין בתור — שורה אחת מתחת לפתיח ===== */
window.__hxOrder=function(stk,wc){ try{ var ae=document.activeElement, want=[];
    var ci=window.__ciFront&&window.__ciFront(); if(ci) want.push(ci);
    var ins=document.getElementById('install'); if(ins&&!ins.hidden&&SETUP_ST==='iosweb'&&ins.parentNode===stk) want.push(ins);
    var pc=document.getElementById('pushCard'); if(pc&&!pc.hidden&&SETUP_ST==='ask'&&pc.parentNode===stk) want.push(pc);
    want.push(wc);
    for(var i=0;i<want.length;i++){ var cur=stk.children[i]; if(cur===want[i]) continue; if(ae&&want[i].contains(ae)) continue; stk.insertBefore(want[i],cur||null); } }catch(e){ if(stk.firstElementChild!==wc) stk.insertBefore(wc,stk.firstElementChild); } };
window.__hxAfter=function(sec){ var hx=document.getElementById('hx'); if(!hx||!D) return;
  /* שבת לפני 17:00 */
  try{ var d=new Date(), hs=hx.querySelector('.hxs'); if(hs&&d.getDay()===6&&d.getHours()<17&&D.ciDue!==false&&!D.checkinDone&&FEAT('checkin')&&!hx.querySelector('.hxci')) hs.insertAdjacentHTML('afterend','<div class="hxs hxci" id="hxCi">הצ׳ק-אין נפתח במוצאי שבת</div>'); }catch(e){}
  /* הרגלים של אביאל */
  try{ var hb=typeof habitsToday==='function'?habitsToday():null, todo=(HABITS||[]).filter(function(h){ return /^c\d$/.test(h.id)&&!(hb&&hb.map[h.id]); }); if(!todo.length) return;
    var pd=document.getElementById('hxPend');
    if(!pd){ pd=document.createElement('div'); pd.className='gl hxpend'; pd.id='hxPend'; pd.innerHTML='<div class="glh"><span>מחכה לך</span></div><div class="hxpl"></div>'; var after=document.getElementById('hxMsg')||hx.querySelector('.hxci')||hx.querySelector('.hxs'); if(after) after.after(pd); else return; }
    var pl=pd.querySelector('.hxpl'); if(!pl) return; var room=Math.max(0,5-pl.children.length);
    todo.slice(0,room).forEach(function(h){ var b=document.createElement('button'); b.type='button'; b.dataset.hab=h.id; b.innerHTML='<span>הרגל: '+esc(h.t)+'</span>'+(typeof IC_GO!=='undefined'?IC_GO:''); b.onclick=function(){ try{ habitSet(h.id,true); }catch(e){} try{ renderTodayCard(); }catch(e){} try{ window.__hxBuild(); }catch(e){} }; pl.appendChild(b); }); }catch(e){} };

/* ===== 29.11.26 (אביאל, P03): לחיצה על התראה מגיעה למה שהודיעה עליו. ?go= (או #go=) עם weigh / msg / photos / checkin — פעם אחת, אחרי הבנייה הראשונה,
   והכתובת נשארת עם ?t= בלבד. התראה מהשרת (לא מנוחה) שולחת go=msg מה-service worker. אימון פעיל, מסך נעילה, שער התמונות וחלונית פתוחה — קודמים ===== */
(function(){ var OK={weigh:1,msg:1,photos:1,checkin:1}, GO=null, done=false;
  try{ var q=new URLSearchParams(location.search), hm=(location.hash.match(/[#&]go=([a-z]+)/)||[])[1], g=q.get('go')||hm||'';
    if(g){ GO=OK[g]?g:'home'; q.delete('go'); var h=location.hash.replace(/[#&]go=[a-z]+/,''); if(h==='#') h=''; var qs=q.toString(); history.replaceState(history.state,'',location.pathname+(qs?'?'+qs:'')+h);
      if(!(typeof woGet==='function'&&woGet())) try{ localStorage.setItem('aviel_tab','home'); }catch(e){} } }catch(e){}
  function blocked(){ try{ if(typeof LOCKED!=='undefined'&&LOCKED) return true; if(document.getElementById('lockScr')||document.getElementById('phGate')||document.querySelector('.sheet')) return true; if(typeof woGet==='function'&&woGet()) return true; }catch(e){ return true; } return false; }
  function sc(el,blk){ if(el) try{ el.scrollIntoView({behavior:'smooth',block:blk||'center'}); }catch(e){} }
  function route(g){ if(!g||blocked()) return; try{ if(curTab()!=='home') show('home'); }catch(e){}
    setTimeout(function(){ try{
      if(g==='weigh'){ var wd=document.getElementById('wDone'), w=document.getElementById('wIn'); if(wd){ sc(wd); return; } if(w){ sc(w); setTimeout(function(){ try{ w.focus(); }catch(e){} },350); } }
      else if(g==='msg'){ var m=document.getElementById('hxMsg'); if(m) sc(m,'start'); else setTimeout(function(){ sc(document.getElementById('hxMsg'),'start'); },1500); }
      else if(g==='checkin'){ if(typeof ciOpen==='function'&&ciOpen()) sc(document.getElementById('ciForm')||document.getElementById('ciDone'),'start'); }
    }catch(e){} },120); }
  window.__goRoute=route;
  var t0=Date.now(), _rG=render; render=function(){ var r=_rG.apply(this,arguments); try{ if(GO&&!done&&D&&typeof BOOTED!=='undefined'&&BOOTED&&((typeof FRESH!=='undefined'&&FRESH)||Date.now()-t0>2500)){ done=true; var g=GO; GO=null; setTimeout(function(){ route(g); },0); } }catch(e){} return r; };
  try{ if(navigator.serviceWorker) navigator.serviceWorker.addEventListener('message',function(e){ var g=e&&e.data&&e.data.go; if(!g) return; g=OK[g]?g:'home'; if(typeof BOOTED!=='undefined'&&BOOTED&&D) route(g); else { GO=g; done=false; } }); }catch(e){}
})();

/* ===== 29.11.26 (אביאל, P24): טעינה קלה יותר. ספריית הסורק (ZXing) נטענת רק כשסורקים (או ברקע אצל מתאמני יומן), והמאגר הלאומי רק כשמחפשים.
   חיפוש שהוקלד לפני שהמאגר הגיע — רץ שוב כשהוא מגיע. סורק שלא נטען: הודעה ומעבר לחיפוש לפי שם ===== */
(function(){ var ZXP=null, MOHP=null;
  window.loadZX=function(){ if(window.ZXing) return Promise.resolve(); if(ZXP) return ZXP; ZXP=new Promise(function(res,rej){ var s=document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js'; s.async=true;
      s.onload=function(){ window.ZXing?res():rej(new Error('zx')); }; s.onerror=function(){ ZXP=null; s.remove(); rej(new Error('zx')); }; document.head.appendChild(s); }); return ZXP; };
  if(typeof scanStart==='function'){ var _ssZ=scanStart; scanStart=function(){ var self=this, a=arguments; if(window.BarcodeDetector||window.ZXing||!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)) return _ssZ.apply(self,a);
      toast('הסורק עוד נטען, מנסים שוב בעוד רגע'); window.loadZX().then(function(){ _ssZ.apply(self,a); },function(){ toast('הסורק לא נטען. אפשר לחפש לפי שם',1); var q=document.getElementById('fQ'); if(q) try{ q.focus(); }catch(e){} }); };
    var fs=document.getElementById('fScan'); if(fs) fs.onclick=scanStart; } /* הכפתור החזיק את הפונקציה הקודמת */
  if(typeof loadMoh==='function'){ loadMoh=function(){ if(MOHL) return Promise.resolve(MOHL); if(MOHP) return MOHP;
      MOHP=fetch('../data/foods-moh.json').then(function(r){ return r.json(); }).then(function(d){ MOHL=d; try{ var q=document.getElementById('fQ'); if(q&&String(q.value||'').trim().length>=2) q.dispatchEvent(new Event('input')); }catch(e){} return d; }).catch(function(){ MOHP=null; }); return MOHP; }; }
  document.addEventListener('focusin',function(e){ var t=e.target; if(t&&(t.id==='fQ'||t.type==='search')) try{ loadMoh(); }catch(er){} });
  document.addEventListener('input',function(e){ var t=e.target; if(t&&(t.id==='fQ'||t.type==='search')&&!MOHL) try{ loadMoh(); }catch(er){} },true);
  document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('#fMic')) try{ loadMoh(); }catch(er){} },true); /* הקלטת ארוחה מחפשת במאגר */
  if(typeof fdcPrefetch==='function'){ var _fdZ=fdcPrefetch; fdcPrefetch=function(){ if(!(P&&P.mode==='ערכים')) return; return _fdZ.apply(this,arguments); }; }
  setTimeout(function(){ try{ if(!(P&&P.mode==='ערכים')) return; var idle=window.requestIdleCallback||function(f){ return setTimeout(f,200); }; idle(function(){ try{ loadMoh(); }catch(e){} },{timeout:4000}); window.loadZX().catch(function(){}); }catch(e){} },8000); /* מתאמני יומן: מוכן גם בלי קליטה */
})();

/* ===== 29.11.26 (אביאל, C03): מפת התראות. בפתיחה (אחרי BOOTP) ובחזרה לאפליקציה מחשבים את מצב ההתראות במכשיר
   (הרשאה, מסך הבית, PushManager, מנוי קיים עם 3 שנ' לכל היותר, גרסת iOS, דפדפן מתוך וואטסאפ/אינסטגרם) ושולחים לשרת (pushstate)
   רק כשהמצב השתנה או שעברו 24 שעות (aviel_pst). בלי לבקש הרשאה, בלי להירשם, בלי תור ובלי שום שינוי במסך. כל שגיאה נבלעת ===== */
(function(){ var DAY=864e5, busy=false;
  function dev(){ var d=''; try{ d=localStorage.getItem('aviel_dev')||''; if(!/^[a-z0-9]{6,12}$/.test(d)){ d=Math.random().toString(36).slice(2,10); localStorage.setItem('aviel_dev',d); } }catch(e){ d='x'; } return d; }
  function base(){ var u=navigator.userAgent||'', m=u.match(/(?:iPhone|iPad|iPod)[^)]*? OS (\d+)_/), perm='na', on=0;
    try{ if('Notification' in window) perm=String(Notification.permission||'na'); }catch(e){}
    try{ on=localStorage.getItem('aviel_push')==='1'?1:0; }catch(e){}
    return { perm:perm, sa:(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true?1:0, pm:'PushManager' in window?1:0, on:on,
      ios:m?+m[1]:(/iphone|ipad|ipod/i.test(u)?99:0) /* 99 = אייפון בלי גרסה מזוהה */, inapp:/WhatsApp/i.test(u)?'wa':/Instagram|FBAN|FBAV/i.test(u)?'ig':'' }; }
  function state(){ var s=base();
    if(!s.pm||!('serviceWorker' in navigator)){ s.sub=0; return Promise.resolve(s); }
    var to=new Promise(function(r){ setTimeout(function(){ r(-1); },3000); });
    return Promise.race([navigator.serviceWorker.ready.then(function(reg){ return reg.pushManager.getSubscription(); }).then(function(x){ return x?1:0; }),to])
      .then(function(v){ s.sub=v; return s; },function(){ s.sub=-1; return s; }); }
  function run(){ if(busy||typeof T==='undefined'||!T||typeof api0!=='function') return; if(typeof LOCKED!=='undefined'&&LOCKED) return; busy=true;
    state().then(function(s){ var h=JSON.stringify(s), o=ls('aviel_pst',null)||{};
      if(o.h===h&&Date.now()-(+o.at||0)<DAY) return;
      return api0('pushstate',Object.assign({dev:dev()},s)).then(function(){ lsSet('aviel_pst',{h:h,at:Date.now()}); },
        function(e){ if(!/אין חיבור/.test(String(e&&e.message||''))) lsSet('aviel_pst',{h:h,at:Date.now()}); }); /* השרת ענה (גם בשגיאה) — לא שולחים שוב באותו יום */
    }).catch(function(){}).then(function(){ busy=false; }); }
  window.__pushStateRun=run;
  try{ var bp=window.BOOTP; if(bp&&bp.then) bp.then(function(){ setTimeout(run,1200); },function(){}); else setTimeout(run,4000); }catch(e){}
  document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='visible') setTimeout(run,800); });
})();

/* ===== 29.11.26 (אביאל, P20): אביאל רואה בלוח אם ההודעה שלו נקראה. "קראתי" או השמעה ראשונה של ההקלטה, פעם אחת לכל הודעה (INBOX.at),
   שולחים inboxseen לשרת. מאזין אחד על המסמך (בשלב הלכידה, לפני ה-onclick של כל השכבות), אז אין חשש לחיבור כפול כשהבית נבנה מחדש.
   בלי תור, בלי שינוי במסך. שליחה שנכשלה בלי חיבור — ניסיון אחד נוסף בחזרה לאפליקציה ===== */
(function(){
  function send(at){ return api0('inboxseen',{at:at}).then(function(){ lsSet('aviel_inbox_rrp',''); },function(e){ if(/אין חיבור/.test(String(e&&e.message||''))) lsSet('aviel_inbox_rrp',at); else lsSet('aviel_inbox_rrp',''); }); }
  function mark(){ try{ if(typeof INBOX==='undefined'||!INBOX||!INBOX.at||typeof api0!=='function') return; var at=String(INBOX.at); if(ls('aviel_inbox_rr','')===at) return; lsSet('aviel_inbox_rr',at); send(at).catch(function(){}); }catch(e){} }
  document.addEventListener('click',function(e){ try{ var b=e.target&&e.target.closest&&e.target.closest('#inboxX,#vPlay'); if(b) mark(); }catch(er){} },true);
  document.addEventListener('visibilitychange',function(){ try{ if(document.visibilityState!=='visible') return; var p=ls('aviel_inbox_rrp',''); if(p&&p===ls('aviel_inbox_rr','')){ lsSet('aviel_inbox_rrp',''); send(p).catch(function(){}); } }catch(e){} });
})();

/* ===== 29.11.26 (אביאל, P25): בונים נסתרים בבית לא רצים. הטבעת הישנה (homeRing) נכתבה לתוך #todayCard, שמוסתר תמיד בבית (display:none מ-3.11) ונבנה לפני #wForm שבבית.
   כשהבית העליון (#hx) קיים — לא בונים אותה. homeWorkout ו-wkStrip נשארים: #coordRow נתלה אחרי #hWo, ו-wkStrip מופיע ככרטיס גלוי כשכל האימונים בוצעו ===== */
(function(){ if(typeof homeRing!=='function') return; var _hRing=homeRing; homeRing=function(){ if(document.getElementById('hx')) return; return _hRing.apply(this,arguments); }; })();

/* ===== 29.11.26 (אביאל, P06): "כבר התאמנתי" — רישום המשקלים של אימון שלם באישור אחד.
   קישור שקט "לרשום משקלים של אימון שלם" מתחת לכרטיס "הבא בתור" ובתוך אימון פתוח — רק כשיש תוכנית, אין סטים היום באימון הזה, לא בחודש חסד ולא באמצע אימון.
   דף אחד: שורה לכל תרגיל עם המשקל והחזרות של הפעם הקודמת (לא היעד המוגדל), +/-, ו"לא עשיתי". שמירה = סט אמיתי לכל סט, דרך התור (עובד גם בלי קליטה), עם bulk:1.
   המזהים נשמרים ב-aviel_bulk, וההתקדמות לא מעלה משקל בגלל סטים כאלה (אפשר להישאר, לא לעלות). ביטול הסימון של אותו אימון באותו יום — מציע למחוק גם את הסטים ===== */
(function(){ var BK='aviel_bulk', DK='aviel_bulk_draft', BUSY=false, DEL_BUSY=false;
  function bl(){ var a=ls(BK,[]); return Array.isArray(a)?a:[]; }
  function blSave(a){ var lim=trkYmd(new Date(Date.now()-120*864e5)); lsSet(BK,a.filter(function(x){ return x&&x.d>=lim; }).slice(-800)); }
  function nid(){ return 'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,7); }
  function num(v){ var n=parseFloat(String(v==null?'':v).replace(',','.')); return isFinite(n)?n:NaN; }
  function r2(x){ return Math.round(x*100)/100; }
  /* אילו רשומות בהיסטוריה של תרגיל נרשמו כאימון שלם: לפי מזהה (רשומה מקומית) או לפי יום+משקל+חזרות, בספירה (מהשרת אין מזהה) */
  function bulkMask(exName,hist){ var k=exKey(exName), mine=bl().filter(function(x){ return x.ex===k; }), out={b:{},n:0}; if(!mine.length||!hist) return out;
    var ids={}, cnt={}; mine.forEach(function(x){ ids[x.id]=1; var s=x.d+'|'+(+x.kg)+'|'+(+x.reps); cnt[s]=(cnt[s]||0)+1; });
    hist.forEach(function(x,i){ if(x.id&&ids[x.id]){ out.b[i]=1; out.n++; var s=x.d+'|'+(+x.kg)+'|'+(+x.reps); if(cnt[s]) cnt[s]--; } });
    hist.forEach(function(x,i){ if(out.b[i]||x.id) return; var s=x.d+'|'+(+x.kg)+'|'+(+x.reps); if(cnt[s]>0){ cnt[s]--; out.b[i]=1; out.n++; } }); return out; }
  window.__bulkMask=bulkMask;
  /* ההתקדמות: אם הסשן האחרון נרשם כאימון שלם — ההחלטה לעלות מתקבלת רק מסטים שנרשמו בזמן אמת */
  if(typeof sugg==='function'){ var _sgB=sugg; sugg=function(e,L){ var r=_sgB.apply(this,arguments); try{ if(!r||!r.up||!L||!L.hist||!e) return r; var m=bulkMask(e.ex,L.hist); if(!m.n) return r;
      var prev=L.hist.filter(function(x){ return x.d&&x.d<TODAY; }); if(!prev.length) return r; var lastD=prev[prev.length-1].d, ses=[], lastBulk=false;
      L.hist.forEach(function(x,i){ if(x.d===lastD){ ses.push(x); if(m.b[i]) lastBulk=true; } }); if(!lastBulk) return r;
      var top=Math.max.apply(null,ses.map(function(x){ return +x.kg||0; })), L2={first:L.first,best:L.best,hist:L.hist.filter(function(x,i){ return !m.b[i]; })}, s2=L2.hist.length?_sgB.call(this,e,L2):null;
      if(s2&&s2.up&&+s2.kg>top) return s2;
      var atTop=ses.filter(function(x){ return +x.kg===top; }), minR=Math.min.apply(null,atTop.map(function(x){ return +x.reps||0; })), R=/כשל/.test(e.r||'')?null:rng(e.r), PA=repsArr(e.r), reps=PA?PA[0]:(R?Math.max(R[0],Math.min(R[1],minR)):minR);
      if(!(top>=0)||!(reps>0)) return r;
      return {kg:top,reps:reps,why:'אותו משקל כמו בפעם הקודמת. את האימון הקודם רשמת אחריו, אז עולים במשקל אחרי אימון שנרשם סט אחרי סט',bulk:true}; }catch(er){ return r; } }; }
  function dayEx(k){ var days=fxDays(), b=days[k]; if(!b) return []; var d=applySwaps(b); return (d.ex||[]).filter(function(e){ return !/חימום/.test(e.mu||''); }); }
  function todayOf(e){ var L=P&&P.lifts&&P.lifts[e.ex]; return L&&L.hist?L.hist.filter(function(x){ return x.d===TODAY; }):[]; }
  /* שורה לכל תרגיל: המשקל של הפעם הקודמת (מה שהוקלד עכשיו, אחרת הסט העליון בסשן הקודם, אחרת המשקל שסוכם), לא היעד המוגדל */
  function rowsFor(k){ var out=[]; dayEx(k).forEach(function(e){ var L=P.lifts&&P.lifts[e.ex], hist=(L&&L.hist)||[], prev=hist.filter(function(x){ return x.d&&x.d<TODAY; }), li=(typeof LASTIN!=='undefined'&&LASTIN[e.ex])||null, kg=NaN, reps=NaN;
      if(prev.length){ var lastD=prev[prev.length-1].d, ses=prev.filter(function(x){ return x.d===lastD; }), top=Math.max.apply(null,ses.map(function(x){ return +x.kg||0; })), at=ses.filter(function(x){ return +x.kg===top; })[0]; kg=top; reps=at?+at.reps:NaN; }
      if(li&&isFinite(+li.kg)){ kg=+li.kg; if(+li.reps>0) reps=+li.reps; }
      if(!isFinite(kg)){ var xk=P.exKg&&num(P.exKg[e.ex]); if(isFinite(xk)&&xk>=0) kg=xk; }
      if(!isFinite(kg)) return; if(!(reps>0)){ var R=rng(e.r), PA=repsArr(e.r); reps=PA?PA[0]:(R?R[0]:10); }
      var n=(parseInt(e.s,10)||3)-todayOf(e).length; if(n<=0) return;
      out.push({ex:e.ex,mu:e.mu||'',n:n,kg:kg,reps:Math.round(reps),inc:incFor(e,kg)}); }); return out; }
  function hasToday(k){ var dx=dayEx(k); for(var i=0;i<dx.length;i++){ if(todayOf(dx[i]).length) return true; } return false; }
  function sessOf(k){ return bl().filter(function(x){ return x.d===TODAY&&x.day===k; }); }
  function canBulk(k){ try{ if(!P||!P.program||P.noProg||P.program.file) return false; if(typeof D!=='undefined'&&D&&D.grace) return false; if(woGet()) return false;
      if(k==null||k<0||!fxDays()[k]) return false; if(doneMap()[k]||hasToday(k)||sessOf(k).length) return false; return rowsFor(k).length>0; }catch(e){ return false; } }
  window.__bulkCan=canBulk;
  function draftGet(k){ var d=ls(DK,null); return d&&d.d===TODAY&&d.day===k&&d.rows?d.rows:{}; }
  function draftPut(k,rows){ lsSet(DK,{d:TODAY,day:k,rows:rows}); }
  var ST=document.createElement('style'); ST.textContent='.bkl{display:block;margin:10px auto 2px;padding:8px 4px;font-size:13.5px;font-weight:600;color:var(--mute);text-decoration:none;background:none;border:0;width:auto;min-height:0;box-shadow:none}.bkl:focus-visible{outline:2px solid var(--gold);outline-offset:2px;border-radius:8px}'+
    '.bks .sub{margin:0 0 12px}.bkls{display:flex;flex-direction:column;gap:8px;margin:0 0 4px}.bkr{background:var(--panel2);border-radius:16px;padding:10px 12px}.bkr.off{opacity:.5}.bkr .bkh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.bkr .bkh b{font-size:15px;font-weight:600;line-height:1.3;min-width:0}.bkr .bkh small{color:var(--mute);font-weight:500;font-size:12.5px;margin-inline-start:6px;white-space:nowrap}'+
    '.sheet-in .bkr button.bkno{all:unset;box-sizing:border-box;flex:none;font-size:12.5px;font-weight:600;color:var(--mute);padding:6px 10px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;-webkit-tap-highlight-color:transparent}.sheet-in .bkr button.bkno[aria-pressed=true]{color:var(--text);box-shadow:inset 0 0 0 1px var(--text)}.sheet-in .bkr button.bkno:focus-visible{outline:2px solid var(--gold)}'+
    '.bkr .bkc{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bkr.off .bkc{display:none}.bkst{display:grid;grid-template-columns:36px minmax(0,1fr) 36px;align-items:center;background:var(--panel);border-radius:12px;min-width:0}.bkst label{grid-column:1/-1;font-size:11.5px;color:var(--mute);text-align:center;padding-top:5px}'+
    '.bkst input{all:unset;box-sizing:border-box;width:100%;min-width:0;text-align:center;font-size:17px;font-weight:700;font-variant-numeric:tabular-nums;padding:4px 0 7px;color:var(--text)}.bkst input:focus-visible{box-shadow:inset 0 -2px 0 var(--gold)}'+
    '.sheet-in .bkst button{all:unset;box-sizing:border-box;width:36px;height:38px;display:grid;place-items:center;font-size:20px;font-weight:500;color:var(--text);border-radius:12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.sheet-in .bkst button:active{background:var(--panel2)}.sheet-in .bkst button:focus-visible{outline:2px solid var(--gold)}'+
    '.bks .bksum{font-size:13px;color:var(--mute);text-align:center;margin:12px 0 0}.bks .installbtn{margin-top:10px}.bks .linkbtn{display:block;margin:12px auto 0;width:auto;min-height:0;font-size:13.5px}'; document.head.appendChild(ST);
  function stepper(i,f,lab,val){ return '<div class="bkst"><label for="bk'+f+i+'">'+lab+'</label><button type="button" data-st="'+i+'|'+f+'|1" aria-label="'+lab+' יותר">+</button><input id="bk'+f+i+'" data-in="'+i+'|'+f+'" inputmode="'+(f==='kg'?'decimal':'numeric')+'" value="'+esc(val)+'" autocomplete="off"><button type="button" data-st="'+i+'|'+f+'|-1" aria-label="'+lab+' פחות">−</button></div>'; }
  function open(k){ if(BUSY) return; var rows=rowsFor(k); if(!rows.length){ toast('אין עוד משקלים מהפעם הקודמת לאימון הזה',1); return; }
    var dr=draftGet(k); rows.forEach(function(r){ var o=dr[r.ex]; if(!o) return; if(isFinite(num(o.kg))) r.kg=num(o.kg); if(+o.reps>0) r.reps=+o.reps; r.skip=!!o.skip; if(o.kgT!=null) r.kgT=o.kgT; if(o.rT!=null) r.rT=o.rT; });
    var save=function(){ var o={}; rows.forEach(function(r){ o[r.ex]={kg:r.kg,reps:r.reps,skip:!!r.skip,kgT:r.kgT,rT:r.rT}; }); draftPut(k,o); };
    var h='<button type="button" class="shx" aria-label="סגירה">×</button><h2 id="bkT">אימון '+(k+1)+', כמו בפעם הקודמת</h2><div class="sub">אם עשית משהו אחרת, משנים כאן לפני השמירה</div><div class="bkls">'+rows.map(function(r,i){
        return '<div class="bkr'+(r.skip?' off':'')+'" data-r="'+i+'"><div class="bkh"><b>'+esc(r.ex)+'<small>'+r.n+(r.n===1?' סט':' סטים')+'</small></b><button type="button" class="bkno" data-no="'+i+'" aria-pressed="'+(r.skip?'true':'false')+'">לא עשיתי</button></div><div class="bkc">'+stepper(i,'kg','ק״ג',r.kgT!=null?r.kgT:r.kg)+stepper(i,'reps','חזרות',r.rT!=null?r.rT:r.reps)+'</div></div>'; }).join('')+'</div><div class="bksum" id="bkSum"></div><button type="button" class="installbtn" id="bkGo">לשמור את האימון</button>';
    var s=vSheet(h), inn=s.querySelector('.sheet-in'); inn.classList.add('bks'); s.setAttribute('aria-labelledby','bkT');
    var sum=function(){ var on=rows.filter(function(r){ return !r.skip; }), n=on.reduce(function(a,r){ return a+r.n; },0), el=s.querySelector('#bkSum'), go=s.querySelector('#bkGo'); if(el) el.textContent=on.length?n+(n===1?' סט':' סטים')+(on.length===1?' בתרגיל אחד':' ב-'+on.length+' תרגילים'):'לא נבחר אף תרגיל'; if(go&&!BUSY) go.disabled=!on.length; };
    var onk=function(ev){ if(ev.key==='Escape'&&document.getElementById('vSheet')===s){ document.removeEventListener('keydown',onk); vClose(); } }; document.addEventListener('keydown',onk);
    s.querySelector('.shx').onclick=function(){ document.removeEventListener('keydown',onk); vClose(); };
    s.querySelectorAll('[data-no]').forEach(function(b){ b.onclick=function(){ var r=rows[+b.dataset.no]; r.skip=!r.skip; b.setAttribute('aria-pressed',r.skip?'true':'false'); b.closest('.bkr').classList.toggle('off',r.skip); save(); sum(); }; });
    s.querySelectorAll('[data-st]').forEach(function(b){ b.onclick=function(){ var a=b.dataset.st.split('|'), r=rows[+a[0]], f=a[1], dir=+a[2], inp=s.querySelector('[data-in="'+a[0]+'|'+f+'"]');
      if(f==='kg'){ var v=isFinite(num(inp.value))?num(inp.value):r.kg, st=incFor({ex:r.ex},v)||2.5; v=r2(Math.max(0,Math.min(499,v+dir*st))); r.kg=v; r.kgT=null; inp.value=v; }
      else { var n=parseInt(inp.value,10); if(!(n>0)) n=r.reps; n=Math.max(1,Math.min(100,n+dir)); r.reps=n; r.rT=null; inp.value=n; } save(); }; });
    s.querySelectorAll('[data-in]').forEach(function(inp){ inp.addEventListener('focus',function(){ try{ inp.select(); }catch(e){} }); inp.addEventListener('input',function(){ var a=inp.dataset.in.split('|'), r=rows[+a[0]];
      if(a[1]==='kg'){ r.kgT=inp.value; var v=num(inp.value); if(isFinite(v)&&v>=0&&v<500) r.kg=r2(v); } else { r.rT=inp.value; var n=parseInt(inp.value,10); if(n>=1&&n<=100) r.reps=n; } save(); }); });
    s.querySelector('#bkGo').onclick=function(){ commit(k,rows,s,this); }; sum(); }
  function commit(k,rows,s,btn){ if(BUSY) return; var on=rows.filter(function(r){ return !r.skip; }); if(!on.length){ toast('בוחרים לפחות תרגיל אחד',1); return; }
    for(var i=0;i<on.length;i++){ var r=on[i], kv=r.kgT!=null&&r.kgT!==''?num(r.kgT):r.kg, rv=r.rT!=null&&r.rT!==''?parseInt(r.rT,10):r.reps; if(!(kv>=0&&kv<500)||!(rv>=1&&rv<=100)){ toast('בודקים משקל וחזרות ב'+r.ex,1); return; } r.kg=r2(kv); r.reps=rv; }
    if(!canBulk(k)&&(hasToday(k)||sessOf(k).length)){ toast('כבר נרשמו היום סטים לאימון הזה',1); vClose(); try{ renderTrain(); }catch(e){} return; }
    BUSY=true; btn.disabled=true; btn.textContent='שומר…'; var wot0=ls('aviel_wot',null), list=[], items=[];
    on.forEach(function(r){ for(var j=0;j<r.n;j++) items.push({ex:r.ex,mu:r.mu,kg:r.kg,reps:r.reps,rir:null,id:nid(),d:TODAY,bulk:1}); });
    /* המזהים נשמרים לפני השליחה: גם אם הדף נסגר באמצע, ההתקדמות יודעת שהם מאימון שלם */
    var all=bl(); items.forEach(function(b){ all.push({id:b.id,ex:exKey(b.ex),d:TODAY,kg:b.kg,reps:b.reps,day:k}); }); blSave(all);
    var chain=Promise.resolve(); items.forEach(function(b){ chain=chain.then(function(){ return api('lift',b); }).then(function(r){ if(r) P.lifts=normLifts(r); list.push(b.id); }); });
    chain.then(function(){ done(k,items,wot0); },function(er){ /* בתור אין כישלון רגיל; אם בכל זאת — מה שלא נשלח יוצא מהרשימה, והטקסט נשאר בטיוטה */
      var keep=list, a2=bl().filter(function(x){ return !(x.d===TODAY&&x.day===k&&keep.indexOf(x.id)<0&&items.some(function(b){ return b.id===x.id; })); }); blSave(a2);
      BUSY=false; btn.disabled=false; btn.textContent='לשמור את האימון'; toast((er&&er.message)||'לא נשמר, נסו שוב',1); }); }
  function done(k,items,wot0){ BUSY=false; try{ localStorage.removeItem(DK); }catch(e){}
    try{ localStorage.removeItem('aviel_wo'); }catch(e){} try{ if(wot0) lsSet('aviel_wot',wot0); else localStorage.removeItem('aviel_wot'); }catch(e){} /* לא נכנסים למצב אימון ולא מודדים משך */
    var m=ls('aviel_done',{}); m[k]=TODAY; lsSet('aviel_done',m); var u=ls('aviel_undone',{})||{}; if(u[k]!=null){ delete u[k]; lsSet('aviel_undone',u); }
    try{ woPill(); }catch(e){} try{ SHOWALL=false; PICK_ON=true; var y=window.scrollY; renderTrain(); window.scrollTo(0,y); }catch(e){} try{ drawStrength(); }catch(e){} try{ renderTodayCard(); }catch(e){} try{ if(window.__hxBuild) window.__hxBuild(); }catch(e){}
    toast('האימון נרשם');
    var s=vSheet('<button type="button" class="shx" aria-label="סגירה">×</button><h2 id="bkT">האימון נרשם</h2><div class="sub">'+items.length+' סטים נשמרו'+(navigator.onLine?'':'. אין קליטה כרגע, הם יישלחו לבד כשתחזור')+'.</div><div class="wfeel" role="group" aria-label="איך היה האימון"><span>איך היה?</span>'+[[1,'קל מדי'],[2,'בדיוק'],[3,'קשה מדי']].map(function(o){ return '<button type="button" class="chip" data-wf="'+o[0]+'" aria-pressed="false">'+o[1]+'</button>'; }).join('')+'</div><button type="button" class="installbtn" id="bkOk">סגירה</button><button type="button" class="linkbtn" id="bkUndo">ביטול הרישום</button>');
    s.querySelector('.sheet-in').classList.add('bks'); s.setAttribute('aria-labelledby','bkT'); s.querySelector('.shx').onclick=vClose; s.querySelector('#bkOk').onclick=vClose;
    s.querySelectorAll('[data-wf]').forEach(function(b){ b.onclick=function(){ var f=+b.dataset.wf, prev=s.querySelector('[data-wf][aria-pressed="true"]'); s.querySelectorAll('[data-wf]').forEach(function(x){ x.setAttribute('aria-pressed',x===b?'true':'false'); });
      toast(f===2?'מעולה. ככה זה אמור להרגיש':'נשמר. אביאל יראה ויכוון את האימון'); api('wfeel',{day:k+1,f:f}).catch(function(er){ s.querySelectorAll('[data-wf]').forEach(function(x){ x.setAttribute('aria-pressed',x===prev?'true':'false'); }); toast((er&&er.message)||'לא נשמר',1); }); }; });
    var ub=s.querySelector('#bkUndo'); ub.onclick=function(){ if(ub.dataset.arm!=='1'){ ub.dataset.arm='1'; ub.textContent='למחוק את '+items.length+' הסטים? לחיצה נוספת'; return; } vClose(); undo(k,true); };
    try{ s.querySelector('#bkOk').focus(); }catch(e){} }
  /* מחיקה: liftdel לכל סט, לפי המזהה שלו. רק לסשן של היום — השרת מוצא סט לפי מזהה עד 6 שעות, ואחרת רק בין הסטים של היום */
  function undo(k,unmark){ if(DEL_BUSY) return; var ses=sessOf(k); if(!ses.length) return; DEL_BUSY=true;
    var chain=Promise.resolve(), gone=[]; ses.forEach(function(x){ chain=chain.then(function(){ return api('liftdel',{ex:x.ex,kg:x.kg,reps:x.reps,lid:x.id}); }).then(function(r){ if(r) P.lifts=normLifts(r); gone.push(x.id); }); });
    var fin=function(er){ DEL_BUSY=false; blSave(bl().filter(function(x){ return gone.indexOf(x.id)<0; }));
      if(unmark&&!er){ var m=ls('aviel_done',{}); if(m[k]===TODAY){ delete m[k]; lsSet('aviel_done',m); } }
      try{ var y=window.scrollY; renderTrain(); window.scrollTo(0,y); }catch(e){} try{ drawStrength(); }catch(e){} try{ renderTodayCard(); }catch(e){} try{ if(window.__hxBuild) window.__hxBuild(); }catch(e){}
      toast(er?((er&&er.message)||'חלק מהסטים לא נמחקו, נסו שוב'):'הסטים של אימון '+(k+1)+' נמחקו',!!er); };
    chain.then(function(){ fin(null); },fin); }
  window.__bulkUndo=undo;
  /* ביטול סימון של אימון שנרשם היום כאימון שלם (מהרשימה או מכפתור הסיום) — שאלה אחת */
  document.addEventListener('click',function(e){ var t=e.target; if(!(t&&t.closest&&(t.closest('[data-wun]')||t.closest('#finish')))) return;
    setTimeout(function(){ try{ var dm=doneMap(), ask=null; fxDays().forEach(function(b,k){ if(ask==null&&!dm[k]&&sessOf(k).length&&ls('aviel_bulk_ask','')!==TODAY+'|'+k) ask=k; }); if(ask==null||document.getElementById('vSheet')) return;
      lsSet('aviel_bulk_ask',TODAY+'|'+ask); var n=sessOf(ask).length;
      var s=vSheet('<h2 id="bkT">הסימון בוטל</h2><div class="sub">את המשקלים של אימון '+(ask+1)+' רשמת אחרי האימון ('+n+' סטים).</div><button type="button" class="installbtn" id="bkDel">למחוק גם את הסטים שנרשמו</button><button type="button" class="linkbtn" id="bkKeep">להשאיר אותם</button>');
      s.querySelector('.sheet-in').classList.add('bks'); s.setAttribute('aria-labelledby','bkT'); s.querySelector('#bkKeep').onclick=vClose; s.querySelector('#bkDel').onclick=function(){ this.disabled=true; vClose(); undo(ask,false); }; }catch(er){} },0); },true); /* בשלב הלכידה: הביטול ברשימה עוצר את האירוע */
  /* הקישור: מתחת ל"הבא בתור" ברשימת האימונים, ובתוך אימון פתוח מעל כפתור הסיום */
  var _rtBk=renderTrain; renderTrain=function(){ var r=_rtBk.apply(this,arguments); try{ var box=document.getElementById('progBox'); if(!box) return r; var old=box.querySelector('.bkl'); if(old) old.remove();
      var nx=box.querySelector('.wnx[data-wp]'), fin=box.querySelector('#finish'), k=-1, at=null;
      if(nx){ k=+nx.dataset.wp; at=nx; } else if(fin&&box.querySelector('form.setrow')){ k=DAY; at=fin; }
      if(at&&canBulk(k)){ var b=document.createElement('button'); b.type='button'; b.className='linkbtn bkl'; b.textContent='לרשום משקלים של אימון שלם'; b.onclick=function(){ open(k); }; if(at===nx) nx.after(b); else fin.before(b); }
      /* "יעד הושג היום" לא מופיע על סטים שנרשמו אחרי האימון */
      if(!nx&&box.querySelector('.hit')&&sessOf(DAY).length){ var dx=applySwaps(fxDays()[DAY]); box.querySelectorAll('.card.ex').forEach(function(c,i){ var e=dx&&dx.ex[i], hit=c.querySelector('.hit'); if(!e||!hit) return; var L=P.lifts&&P.lifts[e.ex], h=(L&&L.hist)||[], m=bulkMask(e.ex,h), td=0, tb=0; h.forEach(function(x,j){ if(x.d===TODAY){ td++; if(m.b[j]) tb++; } }); if(td&&tb===td) hit.remove(); }); }
    }catch(e){} return r; };
})();

/* ===== 29.11.26 (אביאל): כשכל אימוני השבוע הושלמו, כרטיס הפס הישן (#wkStrip) הופיע מתחת לבית החדש בנוסף לכרטיס "אימונים" — כפילות. בבית החדש (#hx) הוא מוסתר ===== */
(function(){ try{ var st=document.createElement('style'); st.textContent='#hx ~ #wkStrip, body.hxon #wkStrip{display:none!important}'; document.head.appendChild(st);
  var mark=function(){ document.body.classList.toggle('hxon', !!document.getElementById('hx')); };
  mark(); new MutationObserver(function(){ mark(); var s=document.getElementById('wkStrip'); if(s&&document.getElementById('hx')) s.hidden=true; }).observe(document.getElementById('stack')||document.body,{childList:true}); }catch(e){} })();
