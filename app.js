/* Compounding Grace · Daily Interest · grace upon grace
   © 2026 Free Rose & Co. LLC. All rights reserved.
   Ported from the original app by tools/port.py; edit source/ and re-run, or edit here with care. */

(() => {
"use strict";

/* ---------- Her own words: the movements of the daily prayer ---------- */
const SECTIONS = [
  {id:"surrender", title:"Surrender", text:
"Lord, You know my heart; You know my mind; You know my emotions; You know my desires; and You know my needs. I place them ALL at Your feet, Lord. I hand them over to You; I hand You over my life and I thank You for the life You have given me; an abundant life; an overflowing life. A good life. A wonderful life. A life filled with wonder, love, abundance, happiness, joy, good things. A life filled with You because Your Holy Spirit lives in me; moves me, and I take great joy and pleasure in the life You have given me… the overflowing, abundant life."},
  {id:"kingdom", title:"Thanksgiving", text:
"I thank You for the Kingdom of heaven here on earth because You live in me; You guide me; You give me wisdom and understanding; You order my each and every step; You keep me on the straight and narrow path; You deliver me from evil; You restore all things; You make all things new; You work ALL things together for good according to Your good, perfect, and pleasing will; You give back ALL that the enemy stole, and give it back with the greatest possible recompense; You do exceedingly above and beyond ALL that I could think or imagine to ask.\n\nLord, my heart is filled to overflowing with gratitude for Your unfailing grace, mercy, and goodness to me and my loved ones."},
  {id:"remembered", title:"Remembering Your Faithfulness", auto:"Thanks God for answered prayers, healing God has brought, and what you are thankful for. Comes from Faithfulness, For Others, and Younger Me."},
  {id:"lifting", title:"Lifting Up", auto:"Prays for you and each person in your circles, with their requests in your own words. Comes from For Others."},
  {id:"past", title:"My Younger Selves", auto:"Includes each younger self by name, with the prayers you wrote for them. Comes from Younger Me."},
  {id:"heart", title:"A Clean Heart", text:
"As I navigate the challenges of each day, grant me wisdom, understanding, and strength. Order my every step. If there's any unforgiveness in my heart, bring it to the light and help me to forgive. Do for me what I am unable to do for myself. Create in me a clean heart and renew in me a steadfast spirit. Show me the way, lead and guide me in Your way everlasting. Lead me on paths of righteousness for Your name's sake. May the meditations of my heart be pleasing to You and the words that I speak be edifying."},
  {id:"together", title:"Two or More", togetherOnly:true, text:
"Lord, we come before You together, two or more gathered in Your name, and You are here in our midst. We agree together in prayer over every request we bring to You today, and we thank You that whatever we agree on in Your name is heard by our Father in heaven."},
  {id:"compound", title:"ALL of My Prayers", text:
"Lord, may my prayers continuously go up to You as a pleasing aroma as You continuously receive them as a pleasing aroma and answer them to Your great pleasure. May I always be grateful and aware of the good work You are doing in and through me and in and through my loved ones and all those You put on my heart to lift in prayer.\n\nLord, may You continuously hear and answer ALL of my prayers; all of my past, present, and future prayers; all of the prayers Your faithful servants have prayed on behalf of me, my loved ones and their loved ones, and those I pray for; and on behalf of ALL of my prayers; and Jesus' prayer for me. Thank You for answering them ALL according to Your good, perfect, and pleasing will."},
  {id:"future", title:"From My Future", auto:"Prays the future entries you have marked. Comes from Future Me."},
  {id:"blessing", title:"In Your Blessed Name", text:
"In Your blessed name, I give You ALL of the honor, glory and praise; in Your blessed name, I pray. In Your blessed name, I bless You and receive Your every blessing."},
  {id:"lords", title:"Our Father", text:
"Hallelujah, my Father who art in heaven, hallowed be Thy Name. Thy Kingdom come; Thy will be done on earth as it is in heaven. Give me this day my daily bread and forgive me my debts as I forgive my debtors. And lead me not into temptation, but deliver me from evil, for Thine is the Kingdom and the Power and the Glory forever and ever and ever. Amen."},
  {id:"worship", title:"Worship", text:
"I LOVE You, Lord! And I lift my voice, to worship You! Oh, my soul rejoice! You are my King! You are my everything! And I live to worship You! Yes, I live to worship You! In all that I do, I worship You! In Spirit and in Truth, I worship You!"},
  {id:"commit", title:"Commitment", text:
"Draw me ever close to You, Lord, so that with each day, I may walk aligned with Your purpose and Your will. Let my actions and words bear witness to Your love and grace that others may see You in me and want to know You intimately for themselves. May I be all that You created me to be and bring hope and healing to multitudes of people, as many as You ordain and make possible. In Your name above all names, I commit myself anew, and I pray, Amen and Amen!"}
];
/* Tabernacle order for the staple prayer, and the guide that helps each person write their own: Draw near to God */
SECTIONS.splice(SECTIONS.findIndex(s => s.id === "compound"), 0, {id:"promises", title:"Standing on Your Promises", text:""});
const STAPLE_ORDER = ["kingdom","remembered","worship","heart","surrender","lifting","past","together","future","promises","compound","lords","blessing","commit"];
SECTIONS.sort((a,b) => STAPLE_ORDER.indexOf(a.id) - STAPLE_ORDER.indexOf(b.id));
const STAPLE_STAGES = [
  ["At the gates","Enter with thanksgiving and praise.",["kingdom","remembered","worship"]],
  ["At the altar","Come with a clean heart, and lay it ALL down.",["heart","surrender"]],
  ["In the Holy Place","Carry others in prayer, stand on the promises, and let ALL your prayers rise.",["lifting","past","together","future","promises","compound"]],
  ["Behind the curtain","Through Jesus, come ALL the way in, and rest in God's will.",["lords","blessing","commit"]]
];
const STAGE_OF = {}; STAPLE_STAGES.forEach(st => st[2].forEach(id => STAGE_OF[id] = st[0]));
const GUIDE = {
  kingdom:{p:"Thank God for the life you have been given, and for ALL that God has done.", v:[["Psalm 100:4","Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name."]]},
  worship:{p:"Praise God for who God is. Tell God of your love, in your own words.", v:[["Psalm 29:2","Ascribe to the LORD the glory due his name; worship the LORD in the splendor of his holiness."]]},
  heart:{p:"Ask God to search your heart. Forgive anyone you hold anything against, and ask forgiveness.", v:[["Mark 11:25","And when you stand praying, if you hold anything against anyone, forgive them, so that your Father in heaven may forgive you your sins."],["Psalm 51:10","Create in me a pure heart, O God, and renew a steadfast spirit within me."]]},
  surrender:{p:"Place it ALL at God's feet: your heart, your mind, your desires, your needs, your life.", v:[["1 Peter 5:7","Cast all your anxiety on him because he cares for you."]]},
  together:{p:"For the days you pray with others: thank God for being with you as you agree together.", v:[["Matthew 18:20","For where two or three gather in my name, there am I with them."]]},
  promises:{p:"Remind God of the promises you are standing on. What has God said that you are holding on to?", v:[["2 Corinthians 1:20","For no matter how many promises God has made, they are ‘Yes’ in Christ. And so through him the ‘Amen’ is spoken by us to the glory of God."]],
    ex:"Lord, You restore all things; You make all things new; You work ALL things together for good according to Your good, perfect, and pleasing will; You give back ALL that the enemy stole, and give it back with the greatest possible recompense; You do exceedingly above and beyond ALL that I could think or imagine to ask."},
  compound:{p:"Ask that your prayers rise as a pleasing aroma, and that God answers ALL of them: past, present, and future, and every prayer others have prayed for you.", v:[["Psalm 141:2","May my prayer be set before you like incense; may the lifting up of my hands be like the evening sacrifice."],["Hebrews 7:25","Therefore he is able to save completely those who come to God through him, because he always lives to intercede for them."]]},
  lords:{p:"Pray as Jesus taught, asking for God's kingdom to come and God's will to be done.", v:[["Matthew 6:10","…your kingdom come, your will be done, on earth as it is in heaven."]],
    ex:"Our Father which art in heaven, Hallowed be thy name. Thy kingdom come, Thy will be done in earth, as it is in heaven. Give us this day our daily bread. And forgive us our debts, as we forgive our debtors. And lead us not into temptation, but deliver us from evil: For thine is the kingdom, and the power, and the glory, for ever. Amen."},
  blessing:{p:"Give God ALL the honor, glory, and praise, and pray in the name of Jesus.", v:[["John 14:13","And I will do whatever you ask in my name, so that the Father may be glorified in the Son."]]},
  commit:{p:"Commit yourself anew to God's will and purpose for your life, and close your prayer.", v:[["Proverbs 16:3","Commit to the LORD whatever you do, and he will establish your plans."]]}
};
const guideExample = id => (GUIDE[id] && GUIDE[id].ex) || (SECTIONS.find(s => s.id === id) || {}).text || "";
function viewDraw(){
  const fixed = id => SECTIONS.find(s => s.id === id);
  return `<div class="stack">
    <button class="btn small backlink" data-go="today" data-sub="staple">Back to my staple prayer</button>
    <div class="tabintro"><h2>Draw near to God</h2>
      <p class="idea-verse">“Let us draw near to God with a sincere heart and with the full assurance that faith brings.” <span>Hebrews 10:22</span></p>
      <p class="note" style="max-width:62ch">Write your staple prayer one stage at a time, in your own words, following the way God showed for coming near: through the gates, to the altar, into the Holy Place, and behind the curtain. Write as much or as little as you like, and come back as your prayer grows. Everything saves as you type.</p></div>
    ${STAPLE_STAGES.map(st => `<div class="stage panel stack">
      <div><div class="stage-h">${esc(st[0])}</div><p class="stage-p">${esc(st[1])}</p></div>
      ${st[2].map(id => { const s = fixed(id); if(!s) return ``; const g = GUIDE[id] || {};
        if(s.auto) return `<div class="sec-edit"><h4>${esc(s.title)}<span class="auto">fills in by itself</span></h4><p class="note" style="margin:0">${esc(s.auto)}</p></div>`;
        const ex = guideExample(id);
        return `<div class="sec-edit">
          <h4>${esc(s.title)}${s.togetherOnly?'<span class="auto">when praying with others</span>':""}</h4>
          ${g.p ? `<p style="margin:0;max-width:62ch">${esc(g.p)}</p>` : ``}
          ${(g.v||[]).map(v=>`<blockquote class="wv">“${esc(v[1])}”<cite>${esc(v[0])}</cite></blockquote>`).join("")}
          <textarea id="draw-${id}" data-sec-text="${id}" placeholder="Lord, …" aria-label="${esc(s.title)}, in my own words">${esc(secText(id))}</textarea>
          ${ex ? `<details><summary>${id==="lords" ? "The Lord's Prayer" : "An example"}</summary><p class="sugtext" style="margin:8px 0">${esc(ex)}</p><button class="btn small" data-act="draw-use" data-id="${id}">Start from this</button></details>` : ``}
        </div>`; }).join("")}
    </div>`).join("")}
    <div class="row"><button class="btn gold big" data-go="today" data-sub="staple">See my staple prayer</button></div>
  </div>`;
}
const CIRCLES = {
  loved:{label:"My loved ones", hint:"family and close friends"},
  their:{label:"Their loved ones", hint:"the people my loved ones carry"},
  heart:{label:"On my heart", hint:"anyone God puts on my heart"}
};

/* ---------- state ---------- */
const dkey = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today = () => dkey(new Date());
const uid = () => Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
function freshState(){ return {v:1, startedOn:today(), sections:{}, people:[], requests:[], gratitude:[], verses:[], together:false, partners:""}; }
let state = freshState();
let log = {entries:[]};
let others = [], past = [], future = [], journal = [];
let mode = "local", db = null, myId = null, sampleNs = null;

function lsGet(k){ try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } }
function lsSet(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function normalize(s){
  const n = Object.assign(freshState(), s || {});
  ["people","requests","gratitude","verses"].forEach(k => { if(!Array.isArray(n[k])) n[k] = []; });
  if(typeof n.sections !== "object" || !n.sections) n.sections = {};
  if(n.together && n.togetherOn !== today()) n.together = false;   // "Praying with others today" means today only
  return n;
}

/* whole-document saves (state, log) */

/* Port: remember which changes have not reached the account yet, so they survive offline
   use and app restarts, and retry them quietly. */
const QUIET = "Saved on this device";
let unsynced = (() => { const u = lsGet("cp.unsynced"); return u && typeof u === "object" ? Object.assign({state:false, log:false, items:{}}, u) : {state:false, log:false, items:{}}; })();
const keepUnsynced = () => lsSet("cp.unsynced", unsynced);
let retryTimer = null;
function scheduleRetry(){ clearTimeout(retryTimer); retryTimer = setTimeout(syncSweep, 20000); }
function syncSweep(){
  if(mode !== "db") return;
  if(unsynced.state) pending.state = true;
  if(unsynced.log) pending.log = true;
  if(pending.state || pending.log) flush();
  for(const key of Object.keys(unsynced.items)){
    const [k, id] = key.split("/"); const it = listOf(k).find(x => x.id === id);
    if(unsynced.items[key] === "del" || !it) queueItem(k, id, () => itemRef(k, id).delete());
    else { const body = JSON.parse(JSON.stringify(it)); queueItem(k, id, () => itemRef(k, id).set(body)); }
  }
}
window.addEventListener("online", syncSweep);
document.addEventListener("visibilitychange", () => { if(document.visibilityState === "visible") syncSweep(); });
const pending = {state:false, log:false}; let writing = false, saveTimer = null;
function markDirty(which){ pending[which] = true; lsSet("cp.cache."+which, which==="state"?state:log); if(window.CGPlatform && CGPlatform.signedIn && !unsynced[which]){ unsynced[which] = true; keepUnsynced(); } clearTimeout(saveTimer); saveTimer = setTimeout(flush, 700); setStatus(mode==="db" ? "Saving…" : "Saved on this device"); }
async function flush(){
  if(writing){ saveTimer = setTimeout(flush, 400); return; }
  if(mode !== "db"){ pending.state = pending.log = false; return; }
  writing = true;
  try {
    for(const which of ["state","log"]){
      if(!pending[which]) continue;
      pending[which] = false;
      try { await db.doc("data/users/"+myId+"/"+which).set(JSON.parse(JSON.stringify(which==="state"?state:log))); }
      catch(e){ pending[which] = true; throw e; }
      if(!pending[which]){ unsynced[which] = false; keepUnsynced(); }
    }
    setStatus("Saved");
  } catch(e){ setStatus(e && e.code === "quota_exceeded" ? "Storage is full. Remove some old entries." : QUIET); scheduleRetry(); }
  finally { writing = false; }
}
function setStatus(t){ const el = document.getElementById("saveStatus"); el.textContent = t; el.classList.toggle("warn", /full/i.test(t)); }

/* one document per item (others, past, future) */
const listOf = k => k === "others" ? others : k === "past" ? past : k === "journal" ? journal : future;
function setList(k, a){
  if(k === "journal") journal = a.filter(x => x && typeof x.id === "string");
  else if(k === "others") others = a;
  else if(k === "past"){ past = a; past.forEach(x => {
    if(typeof x.when !== "string") x.when = x.title || "";
    ["what","now","prayer","letter","godLetter"].forEach(f => { if(typeof x[f] !== "string") x[f] = ""; });
    if(typeof x.text === "string" && x.text.trim() && !x.prayer.trim() && !x.letter.trim() && !x.godLetter.trim()){
      if(x.form === "letter" || x.form === "younger") x.letter = x.text; else if(x.form === "god") x.godLetter = x.text; else x.prayer = x.text;
    }
    delete x.text; delete x.form;
    if(typeof x.fullDaily !== "boolean") x.fullDaily = false;
    if(x.prayer.trim() && !x.prayedOn) x.prayedOn = x.written || today();
  }); }
  else future = a;
}
const itemChain = {};
const itemRef = (k, id) => db.doc("data/users/"+myId+"/"+k).collection("items").doc(id);
function queueItem(k, id, op){
  const key = k+"/"+id;
  const mark = unsynced.items[key];
  itemChain[key] = (itemChain[key] || Promise.resolve()).then(op).then(() => { if(unsynced.items[key] === mark){ delete unsynced.items[key]; keepUnsynced(); } setStatus("Saved"); },
    e => { setStatus(e && e.code === "quota_exceeded" ? "Storage is full. Remove some old entries." : QUIET); scheduleRetry(); });
}
function saveItem(k, item){
  lsSet("cp.cache."+k, listOf(k));
  if(window.CGPlatform && CGPlatform.signedIn){ unsynced.items[k+"/"+item.id] = "set:"+Date.now(); keepUnsynced(); }
  if(mode !== "db"){ setStatus("Saved on this device"); return; }
  const body = JSON.parse(JSON.stringify(item)); setStatus("Saving…");
  queueItem(k, item.id, () => itemRef(k, item.id).set(body));
}
function deleteItem(k, id){
  setList(k, listOf(k).filter(x => x.id !== id)); lsSet("cp.cache."+k, listOf(k));
  if(window.CGPlatform && CGPlatform.signedIn){ unsynced.items[k+"/"+id] = "del"; keepUnsynced(); }
  if(mode === "db") queueItem(k, id, () => itemRef(k, id).delete());
}

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const parseD = d => { const [y,m,dd] = d.split("-").map(Number); return new Date(y,m-1,dd); };
const fmtDate = d => d ? parseD(d).toLocaleDateString(undefined,{month:"long",day:"numeric",year:"numeric"}) : "";
const fmtShort = d => d ? parseD(d).toLocaleDateString(undefined,{month:"short",day:"numeric"}) : "";
function toast(t){ const el = $("#toast"); el.textContent = t; el.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(()=> el.hidden = true, 2600); }
function listJoin(a){ if(a.length<=1) return a.join(""); if(a.length===2) return a[0]+" and "+a[1]; return a.slice(0,-1).join(", ")+", and "+a[a.length-1]; }
const endPunct = t => /[.!?…"”]$/.test(t.trim()) ? t.trim() : t.trim()+".";
const noStop = t => t.trim().replace(/[.]$/,"");
const lc1 = t => t ? t.charAt(0).toLowerCase()+t.slice(1) : t;
const cap1 = t => t ? t.charAt(0).toUpperCase()+t.slice(1) : t;
const personById = id => state.people.find(p => p.id === id);
const secText = id => { const s = state.sections[id]; const def = SECTIONS.find(x=>x.id===id); return (s && typeof s.text === "string") ? s.text : state.newStaple ? "" : def.text; };
const secOn = id => { const s = state.sections[id]; return !(s && s.on === false); };
const ageNum = w => { const m = String(w||"").match(/\d+/); return m ? Number(m[0]) : 999; };
/* A younger self is called exactly what you typed. Only a bare number is phrased for you ("7" becomes "me at 7").
   Mid-sentence, a common first word is lowercased ("Youngest me" reads "youngest me"); personal names are left alone. */
const LOWER_FIRST = new Set(["me","my","myself","the","a","an","youngest","younger","young","little","teen","teenage","teenaged","baby","child","girl","when","while","who","as","at","in","during","before","after","through","that","this","newly","married","age","ages","high","college","first","last"]);
function youngerName(w){
  const t = (w||"").trim().replace(/[.]+$/, "");
  if(!t) return "my younger self";
  if(/^\d+$/.test(t)) return "me at "+t;
  const first = t.split(/\s+/)[0];
  return LOWER_FIRST.has(first.toLowerCase()) ? lc1(t) : t;
}
const healedPast = () => past.filter(x => x.status === "released");
const openPast = () => past.filter(x => x.status !== "released");

/* ---------- compose today's prayer ---------- */
function compose(){
  const out = [];
  for(const def of SECTIONS){
    if(!secOn(def.id)) continue;
    if(def.togetherOnly && !state.together) continue;
    let paras = [];
    if(def.id === "remembered"){
      state.requests.filter(r => r.status === "answered").sort((a,b)=>(b.answeredOn||"").localeCompare(a.answeredOn||"")).slice(0,6).forEach(r => {
        const who = r.for === "me" ? "for me" : (personById(r.for) ? "for "+personById(r.for).name : "");
        paras.push({live:true, t:"Thank You, Lord, for answering my prayer "+who+(r.testimony ? "; "+noStop(r.testimony)+"." : ". You are faithful.")});
      });
      healedPast().sort((a,b)=>(b.releasedOn||"").localeCompare(a.releasedOn||"")).slice(0,4).forEach(x => {
        paras.push({live:true, t:"Thank You for the healing and restoration You have brought to "+youngerName(x.when)+(x.change && x.change.trim() ? "; "+noStop(x.change)+"." : ". You redeem ALL things.")});
      });
      const thanks = gratToday();
      if(thanks.length) paras.push({live:true, t:"Thank You for "+listJoin(thanks.map(g => noStop(g.text)))+"."});
      if(!paras.length) continue;
    } else if(def.id === "lifting"){
      const open = state.requests.filter(r => r.status !== "answered");
      const mine = open.filter(r => r.for === "me");
      const agree = rs => { const names = Array.from(new Set(rs.flatMap(r => Array.isArray(r.partners) ? r.partners : []))); return names.length ? " Thank You that "+listJoin(names)+(names.length===1?" agrees":" agree")+" with me in prayer for this; where two or three are gathered in Your name, You are there." : ""; };
      if(mine.length) paras.push({live:true, t:"Lord, I bring my own needs before You. "+mine.map(r=>endPunct(r.text)).join(" ")+agree(mine)});
      const withReq = new Set();
      for(const p of state.people){
        const rs = open.filter(r => r.for === p.id);
        if(!rs.length) continue;
        withReq.add(p.id);
        paras.push({live:true, t:"I lift up "+p.name+(p.circle==="loved"?" and "+p.name+"'s loved ones":"")+" to You. "+rs.map(r=>endPunct(r.text)).join(" ")+agree(rs)});
      }
      const rest = c => state.people.filter(p => p.circle===c && !withReq.has(p.id)).map(p=>p.name);
      const loved = rest("loved"), their = rest("their"), heart = rest("heart");
      if(loved.length) paras.push({live:true, t:"I lift up "+listJoin(loved)+", and ALL of their loved ones; cover them, keep them, and draw them ever close to You."});
      if(their.length) paras.push({live:true, t:"I lift up "+listJoin(their)+", whom my loved ones carry in their hearts; bless them and meet every need."});
      if(heart.length) paras.push({live:true, t:"And I lift up "+listJoin(heart)+", and ALL those You have put on my heart to lift in prayer."});
      if(!paras.length) continue;
    } else if(def.id === "past"){
      const open = openPast().sort((a,b)=>ageNum(a.when)-ageNum(b.when));
      if(!open.length) continue;
      const many = open.length > 1, names = listJoin(open.map(x=>youngerName(x.when)));
      paras.push({live:true, t:"Lord, You are Lord over my past, my present, and my future. "+(many ? "I bring my younger selves to You: "+names+". Thank You for being with me in every season. Bless each one, hold them close, and let them know they were never alone. Wherever I still carry anything from those years, heal it, Lord, and make me whole." : "I bring the younger me to You: "+names+". Thank You for being with me in that season. Bless that younger me, hold me close, and let me know I was never alone. Wherever I still carry anything from that time, heal it, Lord, and make me whole.")+" Restore ALL that was lost, and give it back with the greatest possible recompense."});
      const prayed = open.filter(x => x.prayer && x.prayer.trim());
      const gathered = prayed.filter(x => !x.fullDaily);
      if(gathered.length) paras.push({live:true, t:"I gather in the "+(gathered.length===1?"prayer":"prayers")+" I have already prayed for "+listJoin(gathered.map(x => youngerName(x.when)+(x.prayedOn ? " on "+parseD(x.prayedOn).toLocaleDateString(undefined, x.prayedOn.slice(0,4) === today().slice(0,4) ? {month:"long", day:"numeric"} : {month:"long", day:"numeric", year:"numeric"}) : "")))+", and I trust You with "+(gathered.length===1?"it":"them ALL")+"."});
      prayed.filter(x => x.fullDaily).forEach(x =>
        x.prayer.split(/\n\s*\n/).map(t=>t.trim()).filter(Boolean).forEach(t => paras.push({live:true, t})));
    } else if(def.id === "future"){
      const inP = future.filter(f => f.inPrayer && f.text && f.text.trim()).sort((a,b)=>(a.date||"").localeCompare(b.date||""));
      if(!inP.length) continue;
      paras.push({live:true, t:"Lord, I place my future in Your hands, and I thank You in faith for what I have written before You."});
      for(const f of inP) f.text.split(/\n\s*\n/).map(t=>t.trim()).filter(Boolean).forEach(t => paras.push({live:true, t}));
    } else {
      let txt = secText(def.id);
      if(def.id === "together" && state.partners.trim()) txt += "\n\nThank You for "+listJoin(state.partners.split(",").map(s=>s.trim()).filter(Boolean))+", who pray with me.";
      paras = txt.split(/\n\s*\n/).map(t => ({t:t.trim()})).filter(p=>p.t);
      if(!paras.length) continue;
      if(def.id === "compound"){
        const g = gatheredCounts(), bits = [];
        if(g.prayed) bits.push("the "+g.prayed+" "+(g.prayed===1?"time":"times")+" I have prayed here since "+fmtDate(state.startedOn));
        if(g.requests) bits.push("the "+g.requests+" "+(g.requests===1?"request":"requests")+" I have laid at Your feet");
        if(g.younger) bits.push("my "+(g.younger===1?"younger self":g.younger+" younger selves"));
        if(g.future) bits.push("the "+g.future+" future "+(g.future===1?"prayer":"prayers")+" I have written in faith");
        if(journal.length) bits.push("the "+journal.length+" "+(journal.length===1?"prayer":"prayers")+" I have written in my journal");
        if(g.others) bits.push("the "+g.others+" "+(g.others===1?"prayer":"prayers")+" I have written for others");
        if(bits.length) paras.push({live:true, t:"I gather into this prayer every prayer I have ever lifted to You, including "+listJoin(bits)+"; and I trust You with them ALL."});
      }
    }
    out.push({id:def.id, title:def.title, paras});
  }
  return out;
}
/* Gratitude stays fresh: new items are prayed every day for a week, then three older ones are chosen each day, the same three all day long. */
const strHash = s => { let h = 2166136261; for(const c of s){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; };
function gratToday(){
  const weekAgo = dkey(new Date(Date.now() - 7*864e5));
  const fresh = state.gratitude.filter(g => (g.d||"") > weekAgo);
  const older = state.gratitude.filter(g => !((g.d||"") > weekAgo)).sort((a,b) => strHash(a.id+today()) - strHash(b.id+today())).slice(0,3);
  return fresh.concat(older);
}
function gatheredCounts(){
  const logged = new Set(log.entries.map(e => e.d));
  return {prayed:log.entries.length + journal.filter(j => j.text && j.text.trim() && !logged.has(j.id)).length, people:state.people.length, requests:state.requests.filter(r=>r.status!=="answered").length,
    younger:openPast().length, future:future.filter(f=>f.inPrayer).length, others:others.length};
}

/* ---------- routing ---------- */
const TABS = ["today","younger","future","faith","people"];
let tab = lsGet("cp.seenIntro") ? (TABS.includes(lsGet("cp.tab")) ? lsGet("cp.tab") : "today") : "idea";
let sub = null;   // a page inside a tab: editing the prayer, writing for someone, one younger self, one future entry
function go(t, s){
  tab = t; sub = s || null; if(t === "today" && !sub){ jDate = today(); showInsert = false; } confirmDel = null; answering = null; releasing = null; addingReq = null;
  if(TABS.includes(t)) lsSet("cp.tab", t);
  document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab===t));
  render(); window.scrollTo(0,0);
}
document.addEventListener("click", e => {
  const t = e.target.closest("#tabs [data-tab]"); if(t) return go(t.dataset.tab);
  const g = e.target.closest("[data-go]"); if(g) return go(g.dataset.go, g.dataset.sub);
});
function render(){
  const views = {idea:viewIdea, today:viewToday, people:viewPeople, younger:viewYounger, future:viewFuture, faith:viewFaith, settings:() => CGPlatform.settingsHTML()};
  $("#view").innerHTML = (views[tab] || viewToday)();
  const sb = document.getElementById("startBtn"); if(sb) sb.hidden = tab === "idea";
  const gb = document.getElementById("settingsBtn"); if(gb) gb.setAttribute("aria-current", tab === "settings" ? "page" : "false");
  if(tab === "settings") CGPlatform.afterSettingsRender();
  writingAids($("#view"));
  placeSuggestion();
  if(tab === "today" && sub === "staple") startIncense();
}
/* Turn on the device's own spelling check, autocorrect, and sentence capitals in every writing box. */
function writingAids(root){
  root.querySelectorAll("textarea").forEach(t => { t.spellcheck = true; t.setAttribute("autocorrect", "on"); t.setAttribute("autocapitalize", "sentences"); });
}
function renderKeep(){ const y = window.scrollY; render(); window.scrollTo(0, y); }

/* ---------- The idea ---------- */
const WAYS = [
  ["Surrender","Lord, I place it ALL at Your feet: my heart, my mind, my desires, my needs, my life.",
    [["1 Peter 5:7","Cast all your anxiety on him because he cares for you."],
     ["Proverbs 3:5 to 6","Trust in the LORD with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight."]]],
  ["Thanksgiving","Thank You, Lord, for the abundant, overflowing life You have given me.",
    [["Psalm 100:4","Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name."],
     ["Philippians 4:6","Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God."]]],
  ["Stand on God's promises","Lord, You restore ALL things. You make ALL things new. You work ALL things together for good. You give back ALL that the enemy stole, with the greatest possible recompense. You do exceedingly above and beyond ALL that I could think or imagine to ask.",
    [["2 Corinthians 1:20","For no matter how many promises God has made, they are ‘Yes’ in Christ. And so through him the ‘Amen’ is spoken by us to the glory of God."],
     ["Romans 8:28","And we know that in all things God works for the good of those who love him, who have been called according to his purpose."],
     ["Joel 2:25","I will repay you for the years the locusts have eaten."],
     ["Ephesians 3:20","Now to him who is able to do immeasurably more than all we ask or imagine, according to his power that is at work within us."]]],
  ["Honor, glory, and praise","Lord, I give You ALL of the honor, glory, and praise.",
    [["Psalm 29:2","Ascribe to the LORD the glory due his name; worship the LORD in the splendor of his holiness."]]],
  ["In Jesus' name, Amen","In the name of Jesus, the name above ALL names, I pray. Amen and Amen!",
    [["John 14:13 to 14","And I will do whatever you ask in my name, so that the Father may be glorified in the Son. You may ask me for anything in my name, and I will do it."]]],
  ["Right with God and with others","Forgive me, Lord, as I forgive others. Search my heart, and show me anyone I need to release.",
    [["Mark 11:25","And when you stand praying, if you hold anything against anyone, forgive them, so that your Father in heaven may forgive you your sins."],
     ["1 John 1:9","If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness."]]],
  ["Worship in Spirit and in Truth","In Spirit and in Truth, I worship You. In ALL that I do, I worship You.",
    [["John 4:24","God is spirit, and his worshipers must worship in the Spirit and in truth."]]],
  ["A pleasing aroma","Lord, may my prayers continuously go up to You as a pleasing aroma, and may You continuously receive them and answer them to Your great pleasure.",
    [["Psalm 141:2","May my prayer be set before you like incense; may the lifting up of my hands be like the evening sacrifice."],
     ["Revelation 5:8","…golden bowls full of incense, which are the prayers of God's people."]]],
  ["For others","Lord, I lift up my loved ones and ALL those You put on my heart.",
    [["1 Timothy 2:1","I urge, then, first of all, that petitions, prayers, intercession and thanksgiving be made for all people."]]],
  ["Fervent prayer","Lord, I pray to You with my whole heart. Thank You for the fervent prayers of Your faithful servants, for me and with me.",
    [["James 5:16","Therefore confess your sins to each other and pray for each other so that you may be healed. The prayer of a righteous person is powerful and effective."],
     ["Acts 12:5","So Peter was kept in prison, but the church was earnestly praying to God for him."]]],
  ["Ask God to answer ALL of them","Lord, may You continuously hear and answer ALL of my prayers: past, present, and future; ALL the prayers Your faithful servants have prayed for me; and Jesus' prayer for me.",
    [["Acts 10:4","Your prayers and gifts to the poor have come up as a memorial offering before God."],
     ["Matthew 18:19","Again, truly I tell you that if two of you on earth agree about anything they ask for, it will be done for them by my Father in heaven."],
     ["Hebrews 7:25","Therefore he is able to save completely those who come to God through him, because he always lives to intercede for them."]]],
  ["According to God's will","Answer them ALL, Lord, according to Your good, perfect, and pleasing will. Your will is better than ALL I could ask.",
    [["1 John 5:14","This is the confidence we have in approaching God: that if we ask anything according to his will, he hears us."],
     ["Matthew 6:10","…your kingdom come, your will be done, on earth as it is in heaven."],
     ["Romans 12:2","…his good, pleasing and perfect will."]]]
];
const STAGES = [
  ["At the gates","Enter with thanksgiving and praise, remembering what God has done and who God is. Some people begin with worship, bowing before who God is, before giving thanks and praise. Both are found in Scripture.",["Thanksgiving","Honor, glory, and praise"],"gates:first"],
  ["At the altar","Before going further, the priests stopped at the altar and the basin. Come with a clean heart, and lay it ALL down.",["Right with God and with others","Surrender"]],
  ["In the Holy Place","By the light of the Spirit and the Word, draw near in worship, stand on the promises, and carry others in prayer.",["Worship in Spirit and in Truth","Stand on God's promises","For others","Fervent prayer","A pleasing aroma"]],
  ["Behind the curtain","Through Jesus the curtain is torn, and you may come ALL the way into God's presence with confidence.",["Ask God to answer ALL of them","According to God's will","In Jesus' name, Amen"]]
];
const WAY = t => WAYS.find(w => w[0] === t);
const WHY_ORDER = [
  ["Thanksgiving","Thanks is the door. It turns your heart from what is wrong to what God has done, before you ask for anything. “Enter his gates with thanksgiving” (Psalm 100:4)."],
  ["Honor, glory, and praise","“…and his courts with praise.” Thanks is for what God has done; praise is for who God is. Jesus begins the same way: “hallowed be your name.”"],
  ["Right with God and with others","The priests washed before going further (Exodus 30:20). Jesus said to be reconciled first (Matthew 5:23 to 24) and to forgive “when you stand praying” (Mark 11:25). Everything after flows more freely through a clean heart."],
  ["Surrender","The altar is where the offering was laid down. With a clean heart, you can place ALL at God's feet with open hands (Romans 12:1)."],
  ["Worship in Spirit and in Truth","Inside the Holy Place, the lampstand gave light, a picture of the Spirit and the Word. Worship moves from the courts into closeness (John 4:23 to 24)."],
  ["Stand on God's promises","By the light of the Word, you remind God of what God has said. You ask from the promises, not only from the need (2 Corinthians 1:20)."],
  ["For others","Across from the lampstand stood the table with twelve loaves, one for each tribe, always before the Lord (Leviticus 24:5 to 8). This is where you carry others into God's presence."],
  ["Fervent prayer","Intercession becomes wholehearted, like the church praying earnestly for Peter until the prison doors opened (Acts 12:5)."],
  ["A pleasing aroma","The altar of incense stood just before the curtain (Exodus 30:7 to 8). ALL you have prayed rises together (Revelation 8:3 to 4). The golden bowl in the icon belongs here."],
  ["Ask God to answer ALL of them","When Jesus died, the curtain was torn in two (Mark 15:38). Through Jesus, who always lives to intercede for you (Hebrews 7:25), every prayer is gathered into God's presence. This is the heart of compounding."],
  ["According to God's will","Everything comes to rest in God's will, as Jesus prayed: “not my will, but yours be done” (Luke 22:42). It is not giving up the request; it is trusting the One who does more than you could ask."],
  ["In Jesus' name, Amen","You end where every promise is confirmed: “through him the ‘Amen’ is spoken by us to the glory of God” (2 Corinthians 1:20)."]
];
const TWELVE = [
  ["God's people","The 12 sons of Jacob and the 12 tribes of Israel (Genesis 49:28); the 12 apostles (Matthew 10:1 to 4), restored to twelve when Matthias was chosen (Acts 1:26)."],
  ["Held before God","12 stones on the high priest's breastpiece, carried over his heart before the Lord (Exodus 28:21, 29); 12 loaves of the bread of the Presence (Leviticus 24:5 to 8)."],
  ["Remembered and answered","12 stones from the Jordan, a memorial for the generations (Joshua 4); 12 stones in Elijah's altar, just before God answered with fire (1 Kings 18:31 to 38)."],
  ["More than enough","12 springs at Elim (Exodus 15:27); 12 baskets left over after the loaves and fishes (John 6:13)."],
  ["Jesus","At 12 in His Father's house (Luke 2:42 to 49); a woman healed after 12 years, and a girl of 12 raised to life (Mark 5:25 to 42)."],
  ["The city to come","12 gates of 12 pearls and 12 foundations (Revelation 21:12 to 21); the tree of life with 12 crops of fruit (Revelation 22:2)."]
];
function viewIdea(){
  const first = !lsGet("cp.seenIntro");
  return `<div class="idea">
    <div class="stack">
      <div class="label">Start here</div>
      <h1>What if your prayers are more powerful than you know?</h1>
      <p class="lead" style="font-style:italic;color:var(--gold)">God receives, remembers, and answers every prayer you ever pray.</p>
      <div class="intro-block"><div class="intro-h">The way</div>
      <p class="lead">The Bible shows you how to pray with power. That power does not come from your own effort. It comes from praying with ALL that God has given you: thanksgiving and praise, a clean heart, surrender, worship, God's promises, prayer for others, and the name of Jesus.</p></div>
      <div class="intro-block"><div class="intro-h">Grace upon grace</div>
      <p class="lead">Each of these is powerful on its own; together, they strengthen one another. And when you ask God to answer ALL of your prayers, past, present, and future, along with every prayer others have prayed for you, grace builds upon grace. That is compounding prayer.</p></div>
      </div>

    <div class="stack">
      <div class="label">The heart of compounding</div>
      <p class="quote">Lord, may You continuously hear and answer ALL of my prayers; all of my past, present, and future prayers; all of the prayers others have prayed on behalf of me, my loved ones and those I pray for; and Jesus' prayer for me, Amen and Amen!</p>
      <p class="note" style="margin:0;max-width:62ch">Every prayer you pray reaches God. God receives, remembers, and answers every prayer you ever pray, and grace builds upon grace (John 1:16).</p>
    </div>

    <div class="stack"><div class="row"><button class="btn gold big" data-act="begin">${first ? "Begin today's prayer" : "Go to today's prayer"}</button></div>
      <p class="note" style="margin:0">Your prayers are private. Only you can read them.</p>
    </div>
    <div class="row"><button class="btn big learnmore" data-act="learn-more" aria-expanded="${learnOpen}" aria-controls="learnMore">${learnOpen ? "Show less" : "Learn more"}</button></div>

    <div class="idea learn" id="learnMore" ${learnOpen ? "" : "hidden"}>
    <div class="stack">
      <div class="intro-block"><div class="intro-h">The picture</div>
      <blockquote class="wv" style="margin:0 0 6px">“Your kingdom come, your will be done, on earth as it is in heaven.”<cite>Matthew 6:10</cite></blockquote>
      <p class="lead">Imagine a life that reflects the kingdom of heaven. You walk closely with God, and your heart is at peace. Old wounds begin to heal; broken relationships are restored. Joy rises even in hard seasons, and God's goodness flows through you to the people you love.</p></div>
      <div class="intro-block"><div class="intro-h">The promise</div>
      <p class="lead">God has more for you than you could ever think or imagine. There is peace that holds in every storm, and there is healing for the deepest wounds. There is love that restores what was broken. This is life in the kingdom of heaven; it begins in prayer.</p></div>
      <div class="intro-block"><div class="intro-h">The question</div>
      <p class="lead">What would change if heaven touched every part of your life? Your mornings would begin in God's presence. Fear would loosen its grip; old wounds would heal. Your home would be marked by love and forgiveness, and others would see God's goodness in you.</p></div>
      <details class="panel kingdom"><summary class="doorlink">What would that look like for me?</summary>
        <div class="stack" style="margin-top:12px">
          <p style="margin:0;max-width:62ch">God's kingdom is wherever God reigns. Jesus taught us to pray for it to come “on earth as it is in heaven,” so a kingdom life is one where heaven's ways are already showing up here.</p>
          ${[
            ["With God","Closeness and confidence. You live in God's presence, not at a distance, knowing you are loved, forgiven, and welcome.","Romans 14:17","For the kingdom of God is not a matter of eating and drinking, but of righteousness, peace and joy in the Holy Spirit."],
            ["Within you","The fruit of the Spirit, and peace that does not depend on circumstances. Freedom from fear, shame, and old wounds.","Galatians 5:22 to 23","But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control."],
            ["In your relationships","Love, forgiveness, and restoration. Loving God and your neighbor, forgiving as you have been forgiven, and reconciliation where there was division.","Matthew 22:37, 39","Love the Lord your God with all your heart and with all your soul and with all your mind… Love your neighbor as yourself."],
            ["In your body and circumstances","Healing, provision, and restoration. God restores what was lost and provides what you need.","Matthew 6:33","But seek first his kingdom and his righteousness, and all these things will be given to you as well."],
            ["Through you to others","Light, purpose, and fruit. You become a blessing, so others see God in you.","Matthew 5:16","In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven."]
          ].map(v=>`<div class="stack" style="gap:4px"><div class="stage-h" style="font-size:18px">${esc(v[0])}</div><p style="margin:0;max-width:62ch">${esc(v[1])}</p><blockquote class="wv">“${esc(v[3])}”<cite>${esc(v[2])}</cite></blockquote></div>`).join("")}
          <p style="margin:0;max-width:62ch">Altogether, it is life to the full: <em>“I have come that they may have life, and have it to the full”</em> (John 10:10).</p>
          <p style="margin:0;max-width:62ch">A kingdom life is not a life without trouble. <em>“In this world you will have trouble. But take heart! I have overcome the world”</em> (John 16:33). The kingdom is here now, though not yet in full. It means God reigning in the middle of whatever you face: peace in the storm, joy in sorrow, hope in the waiting.</p>
        </div>
      </details>
      </div>

    <div class="stack">
      <div class="label">The One we pray to</div>
      <div>${[["John 4:24","God is spirit, and his worshipers must worship in the Spirit and in truth."],["Genesis 1:27","So God created mankind in his own image, in the image of God he created them; male and female he created them."],["Isaiah 66:13","As a mother comforts her child, so will I comfort you."],["Matthew 23:37","…how often I have longed to gather your children together, as a hen gathers her chicks under her wings…"]].map(v=>`<blockquote class="wv">“${esc(v[1])}”<cite>${esc(v[0])}</cite></blockquote>`).join("")}</div>
    </div>

    <div class="panel stack">
      <div class="label">Why this app exists</div>
      <p style="margin:0;max-width:62ch;font-family:var(--f-prayer);font-size:18px;line-height:1.6">I wanted my prayers to be as powerful and effective as possible. So I searched Scripture for every way God tells us to pray: worship, forgiveness, God's promises, the name of Jesus, praying with others. Then I began bringing them ALL into one prayer. Each part strengthened the rest. My prayers were compounding.</p>
      <p class="note" style="margin:0">From the founder</p>
    </div>

    <div class="stack">
      <div class="label">Why “Daily Interest”</div>
      <blockquote class="wv" style="font-size:18px">“But store up for yourselves treasures in heaven, where moths and vermin do not destroy, and where thieves do not break in and steal.”<cite>Matthew 6:20</cite></blockquote>
      <p style="margin:0;max-width:62ch">The interest is grace, and the treasure is God's kingdom in your life. Every day you pray, grace builds upon grace.</p>
    </div>

    <div class="panel stack">
      <div class="label">What it is not</div>
      <p style="margin:0;max-width:62ch">Compounding prayer is not a formula that obligates God, and not a count to keep up. Missed days are not lost. It is a life of prayer that keeps building on God's faithfulness, trusting God to answer ALL of it according to God's good, perfect, and pleasing will.</p>
    </div>

    <div class="stack">
      <div class="label">How to use this app</div>
      <ol class="steps">
        <li><span><b>Journal</b> is where you write or speak what is on your heart each day. For a gentle starting point, tap <b>Prompts</b>. Everything you write is saved privately; only you can read it.</span></li>
        <li><span><b>For Others</b> is where you add the people you carry and what you are asking for them. You can also write a personal prayer for someone, or invite someone to pray with you.</span></li>
        <li><span><b>Younger Me</b> is where you pray for the child, teenager, or young adult you once were. Old hurts often still live in us today, so healing them heals the present too. God restores the years (Joel 2:25).</span></li>
        <li><span><b>Future Me</b> is where you write prayers from a date ahead, thanking God as if it has already come.</span></li>
        <li><span><b>Faithfulness</b> remembers what God has done: answered prayers, healing, and every day you prayed.</span></li>
      </ol>
      <p class="note" style="margin:0">God receives, remembers, and answers every prayer you ever pray, in every part of this app.</p>
    <div class="stack">
      <div class="label">How the Bible teaches us to pray</div>
      <p style="margin:0;max-width:62ch;font:18px/1.6 var(--f-prayer)">Here are twelve elements of prayer, drawn from the Bible.</p>
      <p style="margin:0;max-width:62ch;font:18px/1.6 var(--f-prayer)">They follow the tabernacle. As God's people traveled through the desert after leaving Egypt, God asked them to build a large tent where they could meet with God. Its path led through the gates, to the altar, into the Holy Place, and behind the curtain, where God's presence dwelled. Each step prepares your heart for the next. This order is a gentle suggestion; let it guide you, not bind you.</p>
      <figure class="tab-fig"><svg class="tab-map" viewBox="0 0 360 560" role="img" aria-label="A drawing of the tabernacle from above. The path begins at the gate, passes the altar and the basin in the courtyard, enters the Holy Place with the lampstand, the table, and the altar of incense, and goes behind the curtain to the ark. The twelve ways of praying are marked where they belong."><path d="M130 540 H14 V14 H346 V540 H230" fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-dasharray="3 3"/><rect x="14" y="14" width="332" height="526" fill="var(--surface)" opacity=".5"/><path d="M180 552 V124" fill="none" stroke="var(--gold)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round"/><path d="M174 132 L180 120 L186 132" fill="none" stroke="var(--gold)" stroke-width="2" stroke-linecap="round"/><rect x="130" y="536" width="100" height="8" rx="2" fill="var(--gold)"/><text x="24" y="512" text-anchor="start" font-size="14" fill="var(--gold)" font-family="var(--f-display)" letter-spacing=".5">At the gates</text><g><circle cx="246" cy="510" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="246" y="513.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">1</text></g><g><circle cx="267" cy="510" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="267" y="513.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">2</text></g><rect x="160" y="432" width="40" height="40" rx="3" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="180" y="456" text-anchor="middle" font-size="10" font-weight="500" fill="var(--ink)" font-family="var(--f-ui)">Altar</text><circle cx="180" cy="392" r="14" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="212" y="396" text-anchor="start" font-size="11" font-weight="500" fill="var(--muted)" font-family="var(--f-ui)">Basin</text><text x="24" y="420" text-anchor="start" font-size="14" fill="var(--gold)" font-family="var(--f-display)" letter-spacing=".5">At the altar</text><g><circle cx="246" cy="452" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="246" y="455.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">3</text></g><g><circle cx="267" cy="452" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="267" y="455.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">4</text></g><rect x="80" y="44" width="200" height="300" rx="3" fill="none" stroke="var(--ink)" stroke-width="1.6"/><rect x="80" y="134" width="200" height="5" fill="var(--gold)"/><text x="286" y="140" text-anchor="start" font-size="11" font-weight="500" fill="var(--muted)" font-family="var(--f-ui)">Curtain</text><text x="180" y="66" text-anchor="middle" font-size="14" fill="var(--gold)" font-family="var(--f-display)" letter-spacing=".5">Behind the curtain</text><rect x="155" y="84" width="50" height="30" rx="3" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.4"/><text x="180" y="103" text-anchor="middle" font-size="11" font-weight="500" fill="var(--ink)" font-family="var(--f-ui)">Ark</text><g><circle cx="222" cy="99" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="222" y="102.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">10</text></g><g><circle cx="245" cy="99" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="245" y="102.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">11</text></g><g><circle cx="268" cy="99" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="268" y="102.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">12</text></g><text x="90" y="314" text-anchor="start" font-size="14" fill="var(--gold)" font-family="var(--f-display)" letter-spacing=".5">In the</text><text x="90" y="332" text-anchor="start" font-size="14" fill="var(--gold)" font-family="var(--f-display)" letter-spacing=".5">Holy Place</text><g stroke="var(--ink)" stroke-width="1.4" fill="none"><path d="M112 250 V208 M100 218 Q100 230 112 230 Q124 230 124 218 M94 214 Q94 238 112 238 Q130 238 130 214"/><path d="M104 252 H120"/></g><text x="112" y="270" text-anchor="middle" font-size="10.5" font-weight="500" fill="var(--muted)" font-family="var(--f-ui)">Lampstand</text><g><circle cx="102" cy="290" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="102" y="293.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">5</text></g><g><circle cx="122" cy="290" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="122" y="293.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">6</text></g><rect x="226" y="222" width="38" height="24" rx="2" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/><text x="245" y="270" text-anchor="middle" font-size="10.5" font-weight="500" fill="var(--muted)" font-family="var(--f-ui)">Table</text><g><circle cx="235" cy="290" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="235" y="293.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">7</text></g><g><circle cx="255" cy="290" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="255" y="293.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">8</text></g><rect x="168" y="162" width="24" height="24" rx="2" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.4"/><text x="162" y="178" text-anchor="end" font-size="10.5" font-weight="500" fill="var(--muted)" font-family="var(--f-ui)">Altar of incense</text><g><circle cx="206" cy="174" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1"/><text x="206" y="177.6" text-anchor="middle" font-size="10" font-weight="600" fill="var(--gold)" font-family="var(--f-ui)">9</text></g></svg><figcaption class="note">The tabernacle from above. The path begins at the gate and leads to God's presence behind the curtain. The numbers show where each of the twelve elements belongs.</figcaption></figure>
      <div class="waysall">${STAGES.map(st=>`<div class="stage"><div class="stage-h">${esc(st[0])}</div><p class="stage-p">${esc(st[1])}</p>${st[3] ? doorBtn(st[3]) : ``}
        <ol class="ways">${st[2].map(WAY).map(a=>`<li><b>${esc(a[0])}</b><span>${esc(a[1])}</span>${a[2].map(v=>`<blockquote class="wv">“${esc(v[1])}”<cite>${esc(v[0])}</cite></blockquote>`).join("")}${doorBtn(a[0])}</li>`).join("")}</ol></div>`).join("")}</div>
      <p class="note" style="margin:0;max-width:62ch">You don't have to pray ALL of these every day. Start where you are. The app helps you gather them.</p>
    </div>

    </div>

    <div class="row"><button class="btn gold big" data-act="begin">${first ? "Begin today's prayer" : "Go to today's prayer"}</button></div>

    <details class="panel"><summary>About the icon</summary>
      <div class="stack" style="margin-top:12px">
        <div class="icon-row"><span class="brand-mark big" aria-hidden="true">${`<svg viewBox="0 0 74 74">${CG.mark("ideaGlow")}</svg>`}</span>
        <p style="margin:0;max-width:56ch">The golden bowl comes from Revelation 5:8, where the prayers of God's people are held in golden bowls of incense. The rising dots are your prayers, going up to God as a pleasing aroma (Psalm 141:2), growing as they rise together. The light is God's presence.</p></div>
        <p style="margin:0;max-width:62ch">When you finish praying aloud, twelve sparkles appear in the light.</p>
        <p class="quote" style="font-size:19px">In Scripture, twelve speaks of God's people, God's perfect order and government, and the fullness of God's purposes.</p>
        <p style="margin:0;max-width:62ch">You see it again and again:</p>
        <div>${TWELVE.map(v=>`<div class="verse"><div class="ref">${esc(v[0])}</div><p>${esc(v[1])}</p></div>`).join("")}</div>
      </div>
    </details>

    </div>

    <p class="note" style="margin:0">Scripture quotations are from the Holy Bible, New International Version®, NIV®. Copyright © 1973, 1978, 1984, 2011 by Biblica, Inc.™ Used by permission. All rights reserved worldwide.</p>
  </div>`;
}

let learnOpen = false;
/* Doors: each of the twelve opens a room that goes deeper and ends in prayer */
const ROOMS = {"Thanksgiving": {"q": "Why begin with thanks?", "stage": "At the gates", "sec": "kingdom", "teach": ["In the tabernacle, people came through the gate with thanksgiving, and prayer can begin the same way. Before you ask for anything, remember what God has already done. Gratitude turns your eyes from what is missing to what God has given, and it opens your heart to receive."], "verses": [["Psalm 100:4", "Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name."], ["Philippians 4:7", "And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus."]], "notv": ["1 Thessalonians 5:18", "Give thanks in all circumstances; for this is God's will for you in Christ Jesus."], "pause": "What are three things you can thank God for today?", "close": ["Lamentations 3:22 to 23", "Because of the LORD's great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness."], "not": "Thankfulness is not pretending everything is fine. You can give thanks in the middle of hard times; you are thanking God for who God is and for what God has done for you, despite the challenges you face."}, "Honor, glory, and praise": {"q": "What is the difference between thanks and praise?", "stage": "At the gates", "sec": "worship", "teach": ["Thanks is for what God has done. Praise is for who God is: faithful, good, holy, and near. Praise lifts your eyes above your circumstances and reminds you how great God truly is."], "verses": [["Psalm 29:2", "Ascribe to the LORD the glory due his name; worship the LORD in the splendor of his holiness."], ["Psalm 145:3", "Great is the LORD and most worthy of praise; his greatness no one can fathom."]], "pause": "Which of God's qualities do you most need to remember today?", "close": ["Psalm 34:1", "I will extol the LORD at all times; his praise will always be on my lips."]}, "Right with God and with others": {"q": "Why forgive first?", "stage": "At the altar", "sec": "heart", "teach": ["Before the priests went further into the tabernacle, they stopped at the altar and washed at the basin. The basin was made from bronze mirrors given by women who served at the entrance. It was a place to see yourself clearly and be made ready to come near to God. Jesus taught the same order: be made right first, then come and offer your gift.", "Unforgiveness can stand between you and the power of your prayers. Releasing it clears the way, and everything you pray after flows from a clean heart."], "verses": [["Matthew 5:23 to 24", "Therefore, if you are offering your gift at the altar and there remember that your brother or sister has something against you, leave your gift there in front of the altar. First go and be reconciled to them; then come and offer your gift."], ["Ephesians 4:32", "Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you."]], "pause": "Is there anyone you need to release? Is there anything to bring into the light?", "close": ["1 John 1:9", "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness."], "not": "Forgiving is not saying what happened was okay. It does not always mean trusting again, or staying in harm's way. It is releasing the debt into God's hands."}, "Surrender": {"q": "What does surrender look like?", "stage": "At the altar", "sec": "surrender", "teach": ["At the altar, the offering was laid down and given to God completely. Surrender is placing your whole life in God's hands: your plans, your worries, your hopes, and the outcomes you cannot control. It is not giving up; it is handing it ALL over to God."], "verses": [["Romans 12:1", "Therefore, I urge you, brothers and sisters, in view of God's mercy, to offer your bodies as a living sacrifice, holy and pleasing to God; this is your true and proper worship."], ["1 Peter 5:7", "Cast all your anxiety on him because he cares for you."]], "pause": "What are you holding tightly that you can place in God's hands today?", "close": ["Matthew 11:28", "Come to me, all you who are weary and burdened, and I will give you rest."], "not": "Surrender is not doing nothing. You still act, plan, and pray boldly; you simply trust God with the results."}, "Worship in Spirit and in Truth": {"q": "What does it mean to worship in Spirit and in truth?", "stage": "In the Holy Place", "sec": "worship", "teach": ["In the Holy Place, a golden lampstand gave light. Scripture links that light with God's Spirit and God's Word.", "To worship in Spirit is to worship from your heart, led by the Holy Spirit. To worship in truth is to worship God as God truly is, revealed in Scripture and in Jesus. Worship is more than singing; it is a life given to God in ALL that you do."], "verses": [["John 4:24", "God is spirit, and his worshipers must worship in the Spirit and in truth."], ["Colossians 3:17", "And whatever you do, whether in word or deed, do it all in the name of the Lord Jesus, giving thanks to God the Father through him."]], "pause": "Where in your everyday life could you worship God today?", "close": ["Psalm 95:6", "Come, let us bow down in worship, let us kneel before the LORD our Maker."]}, "Stand on God's promises": {"q": "Why remind God of the promises?", "stage": "In the Holy Place", "sec": "promises", "teach": ["God does not forget. When you pray the promises, you remind yourself of what God has said, and you ask in agreement with it. Faith grows strong when it rests on God's Word rather than on how things look."], "verses": [["2 Corinthians 1:20", "For no matter how many promises God has made, they are ‘Yes’ in Christ."], ["Isaiah 55:11", "…It will not return to me empty, but will accomplish what I desire and achieve the purpose for which I sent it."]], "pause": "Which promise are you holding on to right now?", "close": ["Hebrews 10:23", "Let us hold unswervingly to the hope we profess, for he who promised is faithful."], "not": "Standing on a promise is not demanding a result on your timetable. It is trusting that God will keep every word, in God's way and in God's time."}, "For others": {"q": "Why pray for others?", "stage": "In the Holy Place", "sec": null, "people": true, "teach": ["In the Holy Place stood a table with twelve loaves, one for each tribe of Israel. The high priest also carried their names over his heart into God's presence.", "When you pray for others, you carry them into God's presence too. And praying for others changes you; it softens your heart and widens your love."], "verses": [["1 Timothy 2:1", "I urge, then, first of all, that petitions, prayers, intercession and thanksgiving be made for all people."], ["Job 42:10", "After Job had prayed for his friends, the LORD restored his fortunes and gave him twice as much as he had before."]], "pause": "Who has God put on your heart today?", "close": ["Ephesians 6:18", "And pray in the Spirit on all occasions with all kinds of prayers and requests."]}, "Fervent prayer": {"q": "What makes prayer fervent?", "stage": "In the Holy Place", "sec": "compound", "teach": ["Fervent prayer comes from the whole heart. It is honest, persistent, and full of faith. It does not need fancy words; it needs a heart that keeps coming back to God."], "verses": [["James 5:17", "Elijah was a human being, even as we are. He prayed earnestly that it would not rain, and it did not rain."], ["Luke 18:1", "Then Jesus told his disciples a parable to show them that they should always pray and not give up."]], "pause": "What are you praying for that you will not give up on?", "close": ["Galatians 6:9", "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up."], "not": "Fervent does not mean loud or long. A whispered prayer from a sincere heart is fervent."}, "A pleasing aroma": {"q": "Where do your prayers go?", "stage": "In the Holy Place", "sec": "compound", "teach": ["The altar of incense stood just before the curtain, and its fragrance rose before God morning and evening. Scripture uses this picture for your prayers: they rise to God and are held before God in golden bowls. This is the golden bowl in the icon."], "verses": [["Psalm 141:2", "May my prayer be set before you like incense."], ["Revelation 5:8", "…golden bowls full of incense, which are the prayers of God's people."]], "pause": "Which prayer do you want to lift to God today?", "close": ["Revelation 8:4", "The smoke of the incense, together with the prayers of God's people, went up before God."]}, "Ask God to answer ALL of them": {"q": "Why ask God to answer ALL of my prayers?", "stage": "Behind the curtain", "sec": "compound", "teach": ["When Jesus died, the curtain in the temple was torn in two, and the way into God's presence was opened for you.", "Here you gather everything: ALL your prayers, past, present, and future; ALL the prayers others have prayed for you; and Jesus' own prayer for you. Each prayer is joined to the rest, and grace builds upon grace. This is the heart of compounding prayer."], "verses": [["Mark 15:38", "The curtain of the temple was torn in two from top to bottom."], ["Hebrews 7:25", "Therefore he is able to save completely those who come to God through him, because he always lives to intercede for them."]], "pause": "Whose prayers for you are you thankful for?", "close": ["Hebrews 4:16", "Let us then approach God's throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need."]}, "According to God's will": {"q": "What if my prayer isn't answered the way I hoped?", "stage": "Behind the curtain", "sec": "commit", "teach": ["Praying for God's will is not giving up on your request. It is trusting that God sees what you cannot, and loves you more than you can imagine.", "Jesus prayed honestly for the cup to pass, and then prayed, “not my will, but yours be done.” Sometimes the answer is yes, sometimes it is wait, and sometimes it is something better than you knew to ask."], "verses": [["Luke 22:42", "Father, if you are willing, take this cup from me; yet not my will, but yours be done."], ["Isaiah 55:9", "As the heavens are higher than the earth, so are my ways higher than your ways and my thoughts than your thoughts."]], "pause": "What do you need to trust God with today?", "close": ["Romans 8:28", "And we know that in all things God works for the good of those who love him, who have been called according to his purpose."], "not": "An unanswered prayer is not a sign that you prayed wrongly, or that God does not care. Your grief and your questions are welcome here."}, "In Jesus' name, Amen": {"q": "What does it mean to pray in Jesus' name?", "stage": "Behind the curtain", "sec": "blessing", "teach": ["Praying in Jesus' name is more than the words that close a prayer. It means coming to God through Jesus, trusting what Jesus has done, and asking for what Jesus would ask. “Amen” means “so be it,” a word of faith that God has heard."], "verses": [["John 14:14", "You may ask me for anything in my name, and I will do it."], ["2 Corinthians 1:20", "And so through him the ‘Amen’ is spoken by us to the glory of God."]], "pause": "What would you ask if you were sure God was listening?", "close": ["John 16:24", "Ask and you will receive, and your joy will be complete."], "not": "Jesus' name is not a password that guarantees a result; it is a relationship of trust."}};
Object.assign(ROOMS, {"tab:journal": {"q": "Why pray every day?", "place": "In the tabernacle · The altar of incense", "back": "Back to Journal", "teach": ["In the Bible, as God's people traveled through the desert after leaving Egypt, God asked them to build a place where they could meet with God. It was a large tent they carried with them, called the tabernacle. Priests served there, helping the people come close to God.", "Inside the tabernacle, in a room called the Holy Place, stood a small golden altar where incense was burned every morning and every evening, so its fragrance rose before God without ceasing. Your daily prayers are like that incense; each one you write here rises to God."], "verses": [["Exodus 30:7", "Aaron must burn fragrant incense on the altar every morning when he tends the lamps."], ["Psalm 5:3", "In the morning, LORD, you hear my voice; in the morning I lay my requests before you and wait expectantly."]], "pause": "What do you want to bring to God today?", "cta": {"label": "Begin writing", "focus": "#jtext"}}, "tab:people": {"q": "Why carry their names?", "place": "In the tabernacle · The breastpiece", "back": "Back to For Others", "teach": ["In the Bible, as God's people traveled through the desert after leaving Egypt, God asked them to build a place where they could meet with God. It was a large tent they carried with them, called the tabernacle. Priests served there, helping the people come close to God.", "The priest who led them, called the high priest, wore a breastpiece over his chest with twelve stones, each engraved with the name of a tribe of Israel. Whenever he went in to meet with God, he carried their names over his heart.", "When you add someone here, you do the same: you carry their name to God every time you pray."], "verses": [["Exodus 28:29", "Whenever Aaron enters the Holy Place, he will bear the names of the sons of Israel over his heart on the breastpiece of decision as a continuing memorial before the LORD."], ["Galatians 6:2", "Carry each other's burdens, and in this way you will fulfill the law of Christ."]], "pause": "Whose name will you carry to God today?", "cta": {"label": "Add someone", "focus": "#personName"}}, "tab:younger": {"q": "Why pray for your younger self?", "place": "In the Bible", "back": "Back to Younger Me", "teach": ["God is not bound by time. Every part of your life, from your earliest days until now, is held in God's hands, including every moment and every memory.", "When you pray for your younger self, whether for a season in your life or a single moment, you invite God to meet you there at that time. You can ask God to bless that younger self, to bring comfort, and/or to restore anything that caused pain or hurt."], "verses": [["Psalm 31:15", "My times are in your hands."], ["Psalm 139:5", "You hem me in behind and before, and you lay your hand upon me."]], "close": ["Joel 2:25", "I will repay you for the years the locusts have eaten."], "pause": "Is there a time or a moment in your life you'd like to bring to God?", "cta": {"label": "Add a younger me", "focus": "#pd-quick"}}, "tab:future": {"q": "Why write from the future?", "place": "In the tabernacle · The cloud and the fire", "back": "Back to Future Me", "teach": ["In the Bible, as God's people traveled through the desert after leaving Egypt, God asked them to build a place where they could meet with God. It was a large tent they carried with them, called the tabernacle. Priests served there, helping the people come close to God.", "On that journey, God's presence went ahead of them: a cloud by day and fire by night. They never went into the future alone.", "When you write from the future, you pray in faith toward what God is leading you into, and you thank God for it before it comes."], "verses": [["Exodus 13:21", "By day the LORD went ahead of them in a pillar of cloud to guide them on their way and by night in a pillar of fire to give them light."], ["Hebrews 11:1", "Now faith is confidence in what we hope for and assurance about what we do not see."]], "close": ["Jeremiah 29:11", "“For I know the plans I have for you,” declares the LORD, “plans to prosper you and not to harm you, plans to give you hope and a future.”"], "pause": "What do you hope to thank God for one day?", "cta": {"label": "Write from the future", "act": "fd-new"}}, "tab:faith": {"q": "Why remember?", "place": "In the tabernacle · The ark of the covenant", "back": "Back to Faithfulness", "teach": ["In the Bible, as God's people traveled through the desert after leaving Egypt, God asked them to build a place where they could meet with God. It was a large tent they carried with them, called the tabernacle. Priests served there, helping the people come close to God.", "In the innermost room, called the Most Holy Place, stood a gold-covered chest called the ark of the covenant. Inside it were reminders of God's faithfulness: a jar of manna, the bread God provided in the desert; Aaron's staff, which budded overnight; and the stone tablets of God's commandments. They were kept so that every generation would remember what God had done.", "This tab is your ark: answered prayers, healing, and gratitude, kept before God."], "verses": [["Hebrews 9:4", "This ark contained the gold jar of manna, Aaron's staff that had budded, and the stone tablets of the covenant."], ["Psalm 77:11", "I will remember the deeds of the LORD; yes, I will remember your miracles of long ago."]], "pause": "What has God done that you never want to forget?", "cta": {"label": "Add something I am thankful for", "focus": "#gratText"}}});
Object.assign(ROOMS, {"gates:first": {"q": "Worship first, or thanks first?", "place": "At the gates", "back": "← Back", "teach": ["Scripture shows both. Sometimes people begin by bowing in worship, overwhelmed by who God is. Other times they begin with thanks and praise, as a way of entering God's presence. Neither is the right way; both are invitations."], "verses": [], "groups": [["Beginning with worship", [["Matthew 6:9", "Our Father in heaven, hallowed be your name."], ["Isaiah 6:3", "Holy, holy, holy is the LORD Almighty; the whole earth is full of his glory."], ["2 Chronicles 20:18 to 19", "Jehoshaphat bowed down with his face to the ground, and all the people… fell down in worship before the LORD. Then some Levites… stood up and praised the LORD, the God of Israel, with a very loud voice."]]], ["Beginning with thanks and praise", [["Psalm 100:4", "Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name."], ["Psalm 95:6, which follows joyful songs of thanks", "Come, let us bow down in worship, let us kneel before the LORD our Maker."]]]], "pause": "How would you like to begin today?", "close": ["Revelation 4:11", "You are worthy, our Lord and God, to receive glory and honor and power."]}});
const doorSeen = () => { const d = lsGet("cp.doors"); return d && typeof d === "object" ? d : {}; };
const doorBtn = t => { const r = ROOMS[t]; if(!r) return ``; const seen = doorSeen()[t];
  return `<button class="door" data-room="${esc(t)}" aria-label="Open the door: ${esc(r.q)}"><span class="arch" aria-hidden="true"><span class="leaf l"></span><span class="leaf r"></span></span><span><span class="q">${esc(r.q)}<span class="mark${seen?" on":""}" aria-hidden="true"></span></span><span class="s">${t.startsWith("tab:") ? "Step through to see why it matters" : "Step through to go deeper, and pray it"}</span></span></button>`; };
let roomOpen = null;
function openRoom(t, btn){
  const r = ROOMS[t]; if(!r) return;
  roomOpen = t;
  if(btn) btn.classList.add("open");
  const d = doorSeen(); d[t] = true; lsSet("cp.doors", d);
  const vq = v => `<blockquote class="wv" style="font-size:17px">“${esc(v[1])}”<cite>${esc(v[0])}</cite></blockquote>`;
  const el = $("#room");
  el.innerHTML = `<div class="inner">
    <button class="btn" data-room-act="back" style="justify-self:start">${esc(r.back || "← Back")}</button>
    <div class="room-light" aria-hidden="true"><svg viewBox="0 0 40 52"><path d="M2 50 V20 A18 18 0 0 1 38 20 V50" fill="none" stroke="#E2B65C" stroke-width="1.6"/><rect x="2" y="48.5" width="36" height="2.5" fill="#E2B65C"/><circle cx="20" cy="22" r="7" fill="#E2B65C" opacity=".85"/></svg></div>
    <div><div class="label">${esc(r.place || (r.stage+" · "+t))}</div><h2 class="room-h">${esc(r.q)}</h2></div>
    ${r.teach.map(p => `<p class="room-p">${esc(p)}</p>`).join("")}
    ${r.groups ? r.groups.map(g => `<div class="stage-h" style="font-size:17px;margin-top:4px">${esc(g[0])}</div>${g[1].map(vq).join("")}`).join("") : r.verses.map(vq).join("")}
    ${r.not ? `<div class="panel stack"><div class="label">What it is not</div><p class="room-p" style="font-size:17px">${esc(r.not)}</p>${r.notv ? vq(r.notv) : ``}</div>` : ``}
    <div class="panel stack">
      <div class="label">Pause here</div>
      <p class="room-p" style="color:var(--gold);font-style:italic">${esc(r.pause)}</p>
      ${r.cta ? `<div class="row"><button class="btn gold" data-room-act="cta">${esc(r.cta.label)}</button></div>` : `<textarea id="roomText" placeholder="Lord, …" aria-label="My prayer"></textarea>
      <div class="row"><button class="btn gold" data-room-act="journal">Add to today's journal</button>${r.people ? `<button class="btn" data-room-act="people">Add someone in For Others</button>` : ``}</div>
      <p class="note" style="margin:0">Only you can read what you write here.</p>`}
    </div>
    ${r.close ? vq(r.close) : ``}
    ${r.cta ? `` : `<button class="btn" data-room-act="back" style="justify-self:start">${esc(r.back || "← Back")}</button>`}
  </div>`;
  el.hidden = false; el.scrollTop = 0;
  writingAids(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("show")));
}
function closeRoom(){
  const el = $("#room"); el.classList.remove("show");
  const t = roomOpen; roomOpen = null;
  setTimeout(() => { el.hidden = true; el.innerHTML = ""; document.querySelectorAll(".door.open").forEach(b => { b.classList.remove("open"); const m = b.querySelector(".mark"); if(m) m.classList.add("on"); }); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 450);
}
document.addEventListener("click", e => {
  const d = e.target.closest("[data-room]"); if(d){ openRoom(d.dataset.room, d); return; }
  const b = e.target.closest("[data-room-act]"); if(!b) return;
  const act = b.dataset.roomAct, r = ROOMS[roomOpen];
  if(act === "back") return closeRoom();
  if(act === "people"){ closeRoom(); return go("people"); }
  if(act === "cta" && r && r.cta){ const c = r.cta; closeRoom(); setTimeout(() => { if(c.act){ const x = document.querySelector('[data-act="'+c.act+'"]'); if(x) x.click(); return; } const f = document.querySelector(c.focus); if(f){ f.scrollIntoView({block:"center"}); f.focus(); } }, 500); return; }
  const ta = $("#roomText"), txt = ta ? ta.value.trim() : "";
  if(!txt){ toast("Write your prayer first."); if(ta) ta.focus(); return; }
  if(act === "journal"){
    jDate = today(); const e0 = entryFor(jDate), cur = e0 && e0.text ? e0.text.trim() : "";
    journalTyped(cur ? cur + "\n\n" + txt : txt);
    ta.value = ""; toast("Added to today's journal.");
  }
  if(act === "staple" && r && r.sec){
    const cur = secText(r.sec).trim();
    state.sections[r.sec] = Object.assign({}, state.sections[r.sec], {text: cur ? cur + "\n\n" + txt : txt});
    markDirty("state"); ta.value = "";
    const s = SECTIONS.find(x => x.id === r.sec); toast("Added to “"+(s ? s.title : "my staple prayer")+"” in your staple prayer.");
  }
});
document.addEventListener("keydown", e => { if(e.key === "Escape" && roomOpen) closeRoom(); });
/* Today's verse: one of the twelve each day, in tabernacle order, with its door */
function todayWay(){ const all = STAGES.flatMap(st => st[2]); const n = Math.floor(parseD(today()).getTime() / 864e5); return all[((n % all.length) + all.length) % all.length]; }
function todayVerse(){
  const t = todayWay(), r = ROOMS[t]; if(!r) return ``;
  const v = r.verses[0], saved = (state.verses||[]).some(x => x.ref === v[0] && x.ver === "NIV");
  return `<div class="panel stack tverse" style="gap:6px;padding:14px 16px">
    <div class="label">Today's verse</div>
    <blockquote class="wv" style="font-size:18px;margin:0">“${esc(v[1])}”<cite>${esc(v[0])} · ${saved ? `<span style="color:var(--muted)">Saved in My verses</span>` : `<button class="btn link" style="padding:0;font:inherit;color:var(--muted)" data-act="tv-save">Save</button>`}</cite></blockquote>
    ${doorBtn(t)}
  </div>`;
}
const PROMPTS = [["Thanksgiving", "What are you thankful for today?"], ["Honor, glory, and praise", "What do you love about who God is?"], ["Right with God and with others", "Is there anyone you need to forgive, or anything you'd like to make right?"], ["Surrender", "What would you like to place in God's hands today?"], ["Worship in Spirit and in Truth", "How would you like to worship God today?"], ["Stand on God's promises", "Which of God's promises are you holding on to?"], ["For others", "Who would you like to pray for today?"], ["Fervent prayer", "What are you praying for that you will not give up on?"], ["A pleasing aroma", "Which prayer would you like to bring to God today?"], ["Ask God to answer ALL of them", "Ask God to hear and answer ALL of your prayers: past, present, and future."], ["According to God's will", "What would you like to trust God with today?"], ["In Jesus' name, Amen", "How would you like to close your prayer today?"]];
/* ---------- Journal (the Today tab) ---------- */
let jDate = today(), showInsert = false, jQuery = "", jCaret = null, dictNs = null, dictState = "idle", dictPartial = "";
const longDate = d => parseD(d).toLocaleDateString(undefined,{weekday:"long", month:"long", day:"numeric", year:"numeric"});
const entryFor = d => journal.find(x => x.id === d);
const wordCount = t => (String(t||"").trim().match(/\S+/g) || []).length;
function viewToday(){
  if(sub === "edit") return viewEdit();
  if(sub === "staple" || sub === "edit" || sub === "draw") return viewJournal();
  if(sub === "draw") return viewDraw();
  return viewJournal();
}
function journalList(){
  const q = jQuery.trim().toLowerCase();
  const list = journal.filter(x => x.id !== jDate && x.text && x.text.trim() && (!q || x.text.toLowerCase().includes(q))).sort((a,b)=>b.id.localeCompare(a.id));
  if(!journal.some(x => x.id !== jDate && x.text && x.text.trim())) return `<div class="empty">Your earlier entries will appear here, newest first.</div>`;
  if(!list.length) return `<div class="empty">No entries contain “${esc(jQuery.trim())}”.</div>`;
  return list.slice(0, 60).map(x => `<button class="jcard" data-act="j-open" data-id="${x.id}"><span class="jd">${esc(longDate(x.id))}</span><span class="ex">${esc(x.text.trim().slice(0,220))}</span><span class="note">${wordCount(x.text)} words${x.answeredOn ? ` · <span style="color:var(--ok)">Answered</span>` : ``}</span></button>`).join("") + (list.length > 60 ? `<p class="note">Showing the 60 most recent. Search to find older entries.</p>` : ``);
}
function viewJournal(){
  const e = entryFor(jDate), isToday = jDate === today(), g = gatheredCounts();
  const parts = compose();
  const prayedToday = log.entries.some(x => x.d === today());
  const tw = todayWay(), tr = ROOMS[tw], tv = tr && tr.verses[0];
  const welcome = isToday && !journal.some(x => x.text && x.text.trim()) && !lsGet("cp.welcomed");
  return `<div class="stack jsimple">
    ${isToday ? `` : `<button class="btn small backlink" data-act="j-today">Back to today</button>`}
    <h1 class="jdate">${esc(isToday ? parseD(jDate).toLocaleDateString(undefined,{weekday:"long", month:"long", day:"numeric"}) : longDate(jDate))}</h1>
    ${welcome ? `<div class="panel stack welcome"><div class="label">Welcome. Here's how to begin</div><ol class="steps" style="margin:0"><li><span>Write or speak what is on your heart below. For a gentle starting point, tap <b>Prompts</b>.</span></li><li><span>Add the people you're praying for in <b>For Others</b>.</span></li><li><span>Tap <b>Amen</b> when you're done.</span></li></ol><div><button class="btn small link" style="padding-left:0" data-act="welcome-ok">Got it</button></div></div>` : ``}
    <div class="label" style="margin-top:4px">${isToday ? "Write or speak what is on your heart today" : "Journal entry"}</div>
    <textarea id="jtext" class="journal" aria-label="Journal for ${esc(longDate(jDate))}" placeholder="What is on your heart today?">${esc(e ? e.text : "")}</textarea>
    ${dictState==="listening" || dictPartial ? `<p class="note" id="dictLive" style="margin:0">${dictPartial ? "Hearing: "+esc(dictPartial) : "Listening. Pray out loud, and your words will be written here."}</p>` : ``}
    <div class="tools-line">
      ${`<button class="btn link" data-act="dictate">${dictState==="listening"||dictState==="starting" ? "Stop" : "🎤 Speak"}</button>`}
      <button class="btn link" data-act="j-insert" aria-expanded="${showInsert}">${showInsert ? "Close prompts" : "Prompts"}</button>
      <button class="btn link" data-act="j-scrip" aria-expanded="${scripOpen}">${scripOpen ? "Close Scripture" : "Scripture"}</button>
    </div>
    <p class="note" style="margin:0">Not sure how or what to pray? <button class="btn link" style="padding:0;font:inherit;color:var(--gold)" data-act="go-twelve">Tap here for some guidance.</button></p>
    ${scripOpen ? scripPanel() : ``}
    ${showInsert ? `<div class="panel stack insert">
      <div class="label">Prompts</div>
      <p class="note" style="margin:0">A gentle question from each of the twelve elements of prayer. Tap Add to place one in your entry as a starting point.</p>
      ${PROMPTS.map((pr,i) => `<div class="ins-item"><div style="min-width:0"><div class="ins-t">${i+1}. ${esc(pr[0])}</div><p class="ex" style="-webkit-line-clamp:unset;color:var(--ink)">${esc(pr[1])}</p><button class="btn link" style="padding:0;font-size:13px;color:var(--gold)" data-room="${esc(pr[0])}">Learn more</button></div><button class="btn small" data-act="j-prompt" data-id="${i}">Add</button></div>`).join("")}
    </div>` : ``}
    ${isToday ? (prayedToday && jAmen ? `<div class="panel stack amen-card"><p class="room-p" style="margin:0">Amen. Your prayer has risen to God today.</p><div class="row"><button class="btn gold" data-act="j-aloud">Pray it aloud</button><button class="btn" data-act="j-keep">Keep writing</button></div></div>`
      : `<div class="row"><button class="btn gold big" data-act="j-amen">Amen</button>${prayedToday ? `<span class="chip ok">Prayed today</span>` : ``}</div>`) : ``}
    ${!isToday && e && e.text && e.text.trim() ? (e.answeredOn ? `<div class="panel stack" style="background:var(--ok-soft)"><div class="label" style="color:var(--ok)">Answered ${esc(fmtDate(e.answeredOn))}</div>${e.answerNote ? `<p class="room-p" style="margin:0">${esc(e.answerNote)}</p>` : ``}<div><button class="btn small link" style="padding-left:0" data-act="j-unanswer">Not answered yet</button></div></div>`
      : jAnswering ? `<div class="panel stack"><label class="label" for="jAnsNote">How did God answer? (optional)</label><textarea id="jAnsNote" style="min-height:70px"></textarea><div class="row"><button class="btn gold" data-act="j-answer-save">Mark answered</button><button class="btn" data-act="j-answer-cancel">Cancel</button></div></div>`
      : `<div><button class="btn" data-act="j-answer">This prayer was answered</button></div>`) : ``}
    <p class="note privacy" style="margin:0"><svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" style="vertical-align:-1px;margin-right:5px"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>Saved privately. Only you can read what you write here.</p>
    <div class="stack">
      <div class="row" style="justify-content:space-between"><div class="label">Earlier entries</div><input type="text" id="jsearch" placeholder="Search my journal" value="${esc(jQuery)}" style="max-width:240px" aria-label="Search my journal"></div>
      <div class="jlist" id="jlist">${journalList()}</div>
    </div>
    ${isToday ? doorBtn("tab:journal") : ``}
  </div>`;
}
let jAmen = false, jAnswering = false;
const doorMini = t => { const r = ROOMS[t]; return r ? `<button class="door mini" data-room="${esc(t)}" aria-label="Open the door: ${esc(r.q)}"><span class="arch" aria-hidden="true"><span class="leaf l"></span><span class="leaf r"></span></span></button>` : ``; };
let jTimer = null;
function journalTyped(value){
  let e = entryFor(jDate);
  if(!e){ e = {id:jDate, date:jDate, text:"", created:Date.now()}; journal.push(e); }
  e.text = value; e.updated = Date.now();
  lsSet("cp.cache.journal", journal);
  const c = $("#jcount"); if(c) c.textContent = wordCount(value)+" words";
  clearTimeout(jTimer);
  jTimer = setTimeout(() => {
    if(!e.text.trim()){ deleteItem("journal", e.id); return; }
    saveItem("journal", e);
    if(jDate === today() && wordCount(e.text) >= 10 && !log.entries.some(x => x.d === today())){
      log.entries.push({d:today(), t:Date.now(), together:!!state.together, lifted:0, journal:true}); markDirty("log");
    }
  }, 900);
}
function insertIntoJournal(text){
  const ta = $("#jtext"); if(!ta) return;
  const v = ta.value, at = Math.min(jCaret ?? v.length, v.length);
  const before = v.slice(0, at), after = v.slice(at);
  const pre = before && !/\n\s*$/.test(before) ? (/\s$/.test(before) ? "\n" : "\n\n") : "";
  const post = after && !/^\s*\n/.test(after) ? "\n\n" : "";
  ta.value = before + pre + text + post + after;
  jCaret = (before + pre + text).length;
  ta.focus(); ta.setSelectionRange(jCaret, jCaret);
  journalTyped(ta.value);
}
function appendSpoken(text){
  const ta = $("#jtext"); if(!ta || !text.trim()) return;
  const v = ta.value, at = Math.min(jCaret ?? v.length, v.length);
  const before = v.slice(0, at), after = v.slice(at);
  const sep = before && !/\s$/.test(before) ? " " : "";
  let said = text.trim();
  if(!before.trim() || /[.!?…]\s*$/.test(before)) said = cap1(said);
  const tail = after && !/^\s/.test(after) ? " " : "";
  ta.value = before + sep + said + tail + after;
  jCaret = (before + sep + said).length;
  journalTyped(ta.value);
}
document.addEventListener("input", e => {
  if(e.target.id === "jtext"){ jCaret = e.target.selectionStart; journalTyped(e.target.value); }
  if(e.target.id === "jsearch"){ jQuery = e.target.value; const l = $("#jlist"); if(l) l.innerHTML = journalList(); }
});
document.addEventListener("selectionchange", () => { const ta = $("#jtext"); if(ta && document.activeElement === ta && !restoringCaret) jCaret = ta.selectionStart; });
let restoringCaret = false;
document.addEventListener("pointerdown", () => { restoringCaret = false; }, true);
document.addEventListener("keydown", () => { restoringCaret = false; }, true);
function viewStaple(){
  const prayer = compose(), g = gatheredCounts();
  const prayedToday = log.entries.some(e => e.d === today());
  const chips = [];
  if(g.prayed) chips.push(`<span class="chip gold">${g.prayed} past ${g.prayed===1?"prayer":"prayers"}</span>`);
  chips.push(`<button class="chip" data-go="people">${g.people} ${g.people===1?"person":"people"}</button>`);
  chips.push(`<button class="chip" data-go="younger">${g.younger} younger ${g.younger===1?"self":"selves"}</button>`);
  chips.push(`<button class="chip" data-go="future">${g.future} future ${g.future===1?"prayer":"prayers"}</button>`);
  return `<button class="btn small backlink" data-go="today" style="margin-bottom:14px">Back to my journal</button>
  <div class="tabintro"><h2>My staple prayer</h2></div>
  <div class="startbar">
    <canvas id="incense" aria-hidden="true"></canvas>
    <div><div class="label">This prayer gathers</div><div class="gathered">${chips.join("")}</div></div>
    <div class="row">
      <button class="btn gold big" data-act="aloud">Pray aloud</button>
      ${prayedToday ? `<span class="chip ok">Prayed today</span>` : ``}
    </div>
    <div class="row">
      <label class="toggle"><input type="checkbox" id="togetherToggle" ${state.together?"checked":""}> Praying with others today</label>
      ${state.together ? `<input type="text" id="partners" placeholder="Who is praying with you? Names, separated by commas" value="${esc(state.partners)}" style="flex:1;min-width:200px">` : ``}
    </div>
  </div>
  ${prayer.every(x => SECTIONS.find(d=>d.id===x.id).auto) ? `<div class="panel stack" style="margin-bottom:16px"><div class="label">Draw near to God</div><p style="margin:0;font-family:var(--f-prayer);font-size:18px;line-height:1.55">Your staple prayer is written in your own words, one stage at a time: at the gates, at the altar, in the Holy Place, and behind the curtain.</p><div class="row"><button class="btn gold" data-go="today" data-sub="draw">Begin writing my prayer</button></div></div>` : ``}
  <article class="prayer">
    ${prayer.map((s,i) => { const src = {remembered:"Faithfulness", lifting:"For Others", past:"Younger Me", future:"Future Me"}[s.id];
      const stg = STAGE_OF[s.id], newStg = stg && (i === 0 || STAGE_OF[prayer[i-1].id] !== stg);
      return `${newStg ? `<div class="stage-h" style="margin:8px 0 14px">${esc(stg)}</div>` : ``}<section><h3>${esc(s.title)}${src ? `<span class="src">from ${src}</span>` : ``}</h3>${s.paras.map(p => `<p>${esc(p.t)}</p>`).join("")}</section>`; }).join("")}
  </article>
  <div class="row"><button class="btn" data-act="log">I prayed this today</button><button class="btn" data-go="today" data-sub="edit">Edit my staple prayer</button><button class="btn" data-go="today" data-sub="draw">Draw near to God</button></div>`;
}
function viewEdit(){
  return `<div class="stack">
    <button class="btn small backlink" data-go="today" data-sub="staple">Back to my staple prayer</button>
    <div class="tabintro"><h2>Edit my staple prayer</h2><p class="note">These are your own words. Turn any part off for a shorter prayer, or edit it as your prayer grows. Parts marked <span class="auto" style="margin:0">fills in by itself</span> are written from the other tabs.</p></div>
    <div class="row"><button class="btn" data-go="today" data-sub="draw">Draw near to God: write it stage by stage</button></div>
    <div class="panel">${SECTIONS.map(s => `<div class="sec-edit">
      <header><h4>${esc(s.title)}${s.auto?'<span class="auto">fills in by itself</span>':""}${s.togetherOnly?'<span class="auto">when praying with others</span>':""}</h4>
      <label class="toggle"><input type="checkbox" data-sec-on="${s.id}" ${secOn(s.id)?"checked":""}> Include</label></header>
      ${s.auto ? `<p class="note" style="margin:0">${esc(s.auto)}</p>`
        : `<textarea id="sec-${s.id}" data-sec-text="${s.id}" aria-label="${esc(s.title)} wording">${esc(secText(s.id))}</textarea>
           ${(!state.newStaple && s.text && state.sections[s.id] && typeof state.sections[s.id].text === "string" && state.sections[s.id].text !== s.text) ? `<div><button class="btn link" data-act="sec-reset" data-id="${s.id}">Restore my original wording</button></div>`:""}`}
    </div>`).join("")}</div>
    <p class="note">${mode==="db" ? "Everything you write here is saved privately to your account. Only you can see it, even if you share this page." : "Everything is being kept on this device only."+(window.CGPlatform && CGPlatform.cloudConfigured ? " Sign in under Settings to keep it privately with your account." : "")+""}</p>
  </div>`;
}

/* ---------- People ---------- */
let answering = null, confirmDel = null, addingReq = null;
let inviting = null;
function inviteMessage(r){
  const who = r.for === "me" ? "" : (personById(r.for) ? " for "+personById(r.for).name : "");
  return "Would you pray with me"+who+"? "+endPunct(r.text)+" Jesus said that where two or three agree in His name, He is with them. Thank you for praying with me.";
}
function reqRow(r){
  const ans = r.status === "answered";
  const partners = Array.isArray(r.partners) ? r.partners : [];
  return `<div class="req ${ans?"answered":""}">
    <div style="min-width:0"><p>${esc(r.text)}</p>
      <div class="meta">${ans ? "Answered "+esc(fmtShort(r.answeredOn))+(r.testimony?" · "+esc(r.testimony):"") : "Praying since "+esc(fmtShort(r.created))}</div>
      ${partners.length ? `<div class="meta partners">Praying with me: ${partners.map((n,i) => `${esc(n)} <button class="btn link" style="padding:0 4px" data-act="inv-del" data-id="${r.id}" data-i="${i}" aria-label="Remove ${esc(n)}">remove</button>`).join(", ")}</div>` : ``}
      ${inviting===r.id ? `<div class="stack" style="margin-top:10px;gap:8px">
        <div class="field"><label class="label" for="invName">Who will you ask to pray with you?</label><input type="text" id="invName" placeholder="Their name"></div>
        <p class="note" style="margin:0">Your message: “${esc(inviteMessage(r))}”</p>
        <div class="row" style="gap:6px"><a class="btn small primary" href="${esc("sms:?&body="+encodeURIComponent(inviteMessage(r)))}" target="_blank" rel="noopener" data-act="inv-send" data-id="${r.id}">Text</a><a class="btn small primary" href="${esc("mailto:?subject="+encodeURIComponent("Would you pray with me?")+"&body="+encodeURIComponent(inviteMessage(r)))}" target="_blank" rel="noopener" data-act="inv-send" data-id="${r.id}">Email</a><button class="btn small" data-act="inv-add" data-id="${r.id}">I asked them in person</button><button class="btn small link" data-act="cancel">Cancel</button></div></div>` : ``}
      ${answering===r.id ? `<div class="stack" style="margin-top:10px">
        <div class="field"><label class="label" for="testi">How did God answer? (optional)</label><textarea id="testi" placeholder="You opened the door and gave her peace."></textarea></div>
        <div class="row"><button class="btn small gold" data-act="answer-save" data-id="${r.id}">Mark answered</button><button class="btn small" data-act="cancel">Cancel</button></div></div>` : ``}
      ${confirmDel===r.id ? `<div class="row" style="margin-top:8px"><span class="note">Remove this request?</span><button class="btn small" data-act="req-del-yes" data-id="${r.id}">Remove</button><button class="btn small" data-act="cancel">Keep</button></div>`:``}
    </div>
    <div class="req-actions">
      ${ans ? `<button class="btn small" data-act="reopen" data-id="${r.id}">Still praying</button>` : `<button class="btn small" data-act="answer" data-id="${r.id}">Answered</button>`}
      ${!ans && r.for !== "me" && personById(r.for) ? `<button class="btn small" data-act="req-scripture" data-id="${r.id}">Pray with Scripture</button>` : ``}
      ${!ans && inviting !== r.id ? `<button class="btn small" data-act="inv-open" data-id="${r.id}">Invite someone to pray</button>` : ``}
      <button class="btn link" data-act="req-del" data-id="${r.id}">Remove</button>
    </div></div>`;
}
function addReqBox(forId){
  if(addingReq === forId) return `<div class="stack"><textarea id="newReq" placeholder="Write it the way you would pray it. Give her wisdom and discernment, and lead her by Your Holy Spirit."></textarea>
       <div class="row"><button class="btn small primary" data-act="req-save" data-id="${forId}">Add request</button><button class="btn small" data-act="cancel">Cancel</button></div></div>`;
  const p = personById(forId);
  return `<div class="row"><button class="btn small" data-act="req-add" data-id="${forId}">Add a request</button>${p ? `<button class="btn small" data-act="write-for" data-id="${forId}">Write a prayer for ${esc(p.name)}</button>` : ``}</div>`;
}
function prayersFor(p){ return others.filter(o => o.personId === p.id || (!o.personId && o.name && o.name.trim().toLowerCase() === p.name.toLowerCase())); }
function viewPeople(){
  if(sub === "write") return viewWrite();
  const mine = state.requests.filter(r => r.for === "me");
  const loose = others.filter(o => !state.people.some(p => prayersFor(p).includes(o)));
  return `<div class="tabintro"><h2>For Others</h2><p class="note">The people you are praying for, and what you are asking on their behalf.</p>${doorBtn("tab:people")}</div>
  <div class="stack">
    ${draftBanner("od")}
    <div class="panel stack">
      <div class="label">Add someone</div>
      <div class="row" style="flex-wrap:nowrap"><input type="text" id="personName" placeholder="Name"><select id="personCircle" style="width:auto" aria-label="Which circle">${Object.keys(CIRCLES).map(c=>`<option value="${c}">${CIRCLES[c].label}</option>`).join("")}</select><button class="btn primary" data-act="person-add">Add</button></div>
    </div>
    <div class="panel stack"><div class="label">For me</div>
      ${mine.map(reqRow).join("")}${addReqBox("me")}</div>
    ${Object.keys(CIRCLES).map(c => {
      const ps = state.people.filter(p => p.circle === c);
      return `<div class="panel stack"><div><div class="label">${CIRCLES[c].label}</div><div class="note">${CIRCLES[c].hint}</div></div>
      ${ps.length ? `<div>${ps.map(p => `<div class="person">
        <div class="row" style="justify-content:space-between"><span class="name">${esc(p.name)}</span>
          ${confirmDel===p.id ? `<span class="row"><span class="note">Remove ${esc(p.name)} and their requests?</span><button class="btn small" data-act="person-del-yes" data-id="${p.id}">Remove</button><button class="btn small" data-act="cancel">Keep</button></span>` : `<button class="btn link" data-act="person-del" data-id="${p.id}">Remove</button>`}</div>
        ${state.requests.filter(r => r.for === p.id).map(reqRow).join("")}
        ${prayersFor(p).map(o => `<div class="req"><div style="min-width:0"><p>${esc(o.text.slice(0,140))}${o.text.length>140?"…":""}</p><div class="meta">Prayer I wrote for ${esc(p.name)} · ${esc(fmtShort(o.updated))}</div></div><div class="req-actions"><button class="btn small" data-act="write-open" data-id="${o.id}">Open</button></div></div>`).join("")}
        ${addReqBox(p.id)}</div>`).join("")}</div>` : `<div class="empty">No one here yet. Add a name above.</div>`}
      </div>`;}).join("")}
    ${loose.length ? `<div class="panel stack"><div class="label">Other prayers I have written</div>${loose.map(o => `<div class="req"><div style="min-width:0"><p>${esc(o.text.slice(0,140))}${o.text.length>140?"…":""}</p><div class="meta">For ${esc(o.name||"someone")} · ${esc(fmtShort(o.updated))}</div></div><div class="req-actions"><button class="btn small" data-act="write-open" data-id="${o.id}">Open</button></div></div>`).join("")}</div>` : ""}
    <div class="panel stack"><div><div class="label">A prayer request came in</div><div class="note">Someone asked you to pray? Answer them with a personal prayer built on the Scriptures that speak to their need.</div></div>
      <div><button class="btn gold" data-act="write-new">Answer a prayer request</button></div></div>
  </div>`;
}

/* writing a personal prayer for someone */
const VOICE_SAMPLE = "Lord, You know my heart; You know my mind; You know my emotions; You know my desires; and You know my needs. I place them ALL at Your feet, Lord. You work ALL things together for good according to Your good, perfect, and pleasing will; You give back ALL that the enemy stole, and give it back with the greatest possible recompense; You do exceedingly above and beyond ALL that I could think or imagine to ask.";
const STYLE_RULES = `STYLE (the author's own rules; follow every one):
- Never use dashes of any kind: no em dash, no en dash, no hyphen used as punctuation. Use commas, semicolons, and periods instead.
- Capitalize every pronoun for God: You, Your, He, His, Him.
- Write with the author's cadence: phrases linked by semicolons, heartfelt and worshipful, Scripture woven in naturally without verse citations in parentheses. The author sometimes emphasizes the word ALL in capitals; use that sparingly.
- Use only the facts given. Never invent events, feelings, fears, character traits, relationships, or closeness that were not stated.
Example of the author's voice, for cadence only (do not copy its content): "${VOICE_SAMPLE}"`;
const FAITH = {
  christian:{label:"Shares my faith in Jesus", rule:"They share faith in Jesus. Christian language is welcome: pray in Jesus' name, and the Holy Spirit may be named."},
  jewish:{label:"Jewish", rule:"They are Jewish. Root the prayer in the Hebrew Scriptures (Torah, Psalms, Prophets). Address God in ways a Jewish reader would recognize, such as Lord, God of Abraham, Isaac, and Jacob. Do not mention Jesus, the Holy Spirit, or the New Testament."},
  exploring:{label:"Does not share my belief in Jesus", rule:"They do not share the author's belief in Jesus. Use warm, accessible language they can genuinely believe and say. Make no doctrinal claims they might reject; do not mention Jesus. Address God simply."},
  unsure:{label:"Not sure", rule:"Their beliefs are unknown. Use gentle language that does not assume what they believe."}
};
const VOICES = {
  mine:{label:"I pray it for them", rule:n=>`The author prays this aloud for ${n}, in the author's first person (I, me, my), speaking to God about ${n}.`},
  theirs:{label:"For them to pray", rule:n=>`Written for ${n} to pray as their own words, in ${n}'s first person (I, me, my).`},
  regular:{label:"A prayer to return to", rule:n=>`A prayer ${n} can return to regularly (for example at bedtime), in ${n}'s first person (I, me, my). Keep it simple and believable, something they can grow into over time rather than claims they cannot yet make.`}
};
const RELS = {
  close:{label:"Close to me", rule:"The author is close to them; natural warmth is fine."},
  know:{label:"I know them", rule:"The author knows them; be warm but not intimate."},
  barely:{label:"Barely know them", rule:"The author barely knows them. Be respectful. Never use intimate words such as beloved, dear, or precious, and never imply closeness."}
};
const LENGTHS = {short:"about 120 words", medium:"about 250 words", long:"about 450 words"};
const cleanDashes = t => t.replace(/\s*[—–]\s*/g, ", ").replace(/\s+-\s+/g, ", ").replace(/,\s*,/g, ",");
function newWrite(p){ return {id:uid(), personId:p?p.id:"", name:p?p.name:"", rel:p && p.circle==="heart" ? "know" : "close", faith:"christian", voice:"mine", length:"medium", context:"", include:"", avoid:"", text:"", notes:"", scripture:true, verses:[], created:today(), updated:today()}; }
const esvLink = ref => "https://www.biblegateway.com/passage/?search="+encodeURIComponent(String(ref).replace(/\s+/g," ").trim())+"&version=NIV";
function scripturePrompt(d){
  const n = d.name.trim() || "this person";
  return `Answer a prayer request with a personalized prayer built on Scripture. Follow every rule.
FIRST choose 2 to 4 Bible verses that speak directly to this request.
- ${d.faith === "jewish" ? "Choose only from the Hebrew Scriptures (Torah, Writings, Prophets)." : d.faith === "exploring" || d.faith === "unsure" ? "Choose gentle, widely loved passages (Psalms, Isaiah, the words of comfort) that do not require shared doctrine." : "Choose from the whole Bible."}
- Use each verse faithfully to its context. Do not use a verse to promise an outcome the passage does not promise (for example, Jeremiah 29:11 was spoken to exiles; Romans 8:28 does not promise every circumstance becomes pleasant).
- Quote each verse in the NIV as exactly as you know it. If you are not sure of the exact NIV wording, give a faithful short paraphrase instead and set "paraphrase" to true.
- For each verse, give one short plain sentence on why it fits this request.
THEN write the prayer, praying these verses back to God naturally inside the prayer, without citations in parentheses.
WHO IS PRAYING: ${VOICES[d.voice].rule(n)}
FAITH CONTEXT: ${FAITH[d.faith].rule}
RELATIONSHIP: ${RELS[d.rel].rule}
THE REQUEST (the only facts you may use): ${d.context.trim() || "(nothing specific given; keep it general and do not invent details)"}
${d.include.trim() ? "BE SURE TO INCLUDE: "+d.include.trim() : ""}
${d.avoid.trim() ? "DO NOT INCLUDE OR ASSUME: "+d.avoid.trim() : ""}
PRAYER LENGTH: ${LENGTHS[d.length]}. End with an amen that fits the faith context.
${STYLE_RULES}
Reply with only one JSON object, no other text:
{"verses":[{"ref":"Book chapter:verse","text":"the verse","paraphrase":false,"why":"one short sentence"}],"prayer":"the full prayer, paragraphs separated by a blank line"}`;
}
function reviseWithVerses(d, ask){
  return `Here is a personalized prayer for ${d.name.trim() || "someone"}, built on these Scriptures:
${d.verses.map(v => "- "+v.ref+": "+v.text).join("\n")}

PRAYER:
${d.text}

Revise the prayer: ${ask}
Keep praying these Scriptures back to God. Keep the facts as they are; add none.
${STYLE_RULES}
Return only the revised prayer text.`;
}
function copyWithVerses(d){
  if(!d.verses || !d.verses.length) return d.text;
  return d.text.trim()+"\n\nScriptures I prayed over you:\n"+d.verses.map(v => v.ref+(v.paraphrase ? "" : " (NIV)")+"\n"+v.text).join("\n\n");
}
let od = newWrite(), odRevise = "";
const radios = (name, map, cur) => `<div class="seg" role="radiogroup">${Object.keys(map).map(k => `<label><input type="radio" name="${name}" value="${k}" data-od="${name}" ${cur===k?"checked":""}> ${esc(map[k].label || map[k])}</label>`).join("")}</div>`;
function othersPrompt(d){
  const n = d.name.trim() || "this person";
  return `Write a personalized prayer. Follow every rule.
WHO IS PRAYING: ${VOICES[d.voice].rule(n)}
FAITH CONTEXT: ${FAITH[d.faith].rule}
RELATIONSHIP: ${RELS[d.rel].rule}
WHAT IS HAPPENING (the only facts you may use): ${d.context.trim() || "(nothing specific given; keep it general and do not invent details)"}
${d.include.trim() ? "BE SURE TO INCLUDE: "+d.include.trim() : ""}
${d.avoid.trim() ? "DO NOT INCLUDE OR ASSUME: "+d.avoid.trim() : ""}
LENGTH: ${LENGTHS[d.length]}.
End with an amen that fits the faith context.
${STYLE_RULES}
Return only the prayer text. No title, no introduction, no notes.`;
}
function viewWrite(){
  const isSaved = others.some(o => o.id === od.id);
  return `<div class="stack">
    <button class="btn small backlink" data-go="people">Back to For Others</button>
    <div class="tabintro"><h2>${od.name.trim() ? "A prayer for "+esc(od.name.trim()) : "Write a prayer for someone"}</h2><p class="note">A prayer in your own words carries your heart for them. ${sampleNs ? "If you'd like help, tell Claude what you know below, and it will offer a draft in your voice. You always have the final word." : ""}</p></div>
    <div class="panel stack">
      ${od.personId ? `` : `<div class="field"><label class="note" for="od-name">Their name</label><input type="text" id="od-name" data-od="name" value="${esc(od.name)}" placeholder="First name"></div>`}
      <div class="field"><span class="note">Who will pray it</span>${radios("voice", VOICES, od.voice)}</div>
      <div class="field"><span class="note">Their faith</span>${radios("faith", FAITH, od.faith)}</div>
      <div class="field"><span class="note">How well I know them</span>${radios("rel", RELS, od.rel)}</div>
      <div class="field"><label class="note" for="od-context">What is happening, and what they asked for</label><textarea id="od-context" data-od="context" placeholder="She asked for wisdom, discernment, the Holy Spirit's leading, and breakthrough. I have no other details.">${esc(od.context)}</textarea></div>
      <details><summary>More options</summary><div class="stack" style="margin-top:12px">
        <div class="field"><span class="note">Length</span>${radios("length", {short:"Short",medium:"Medium",long:"Long"}, od.length)}</div>
        <div class="field"><label class="note" for="od-include">Be sure to include</label><input type="text" id="od-include" data-od="include" value="${esc(od.include)}" placeholder="Psalm 23; gratitude that the veil was torn"></div>
        <div class="field"><label class="note" for="od-avoid">Do not include or assume</label><input type="text" id="od-avoid" data-od="avoid" value="${esc(od.avoid)}" placeholder="that he is afraid"></div>
      </div></details>
      ${sampleNs ? `<label class="toggle"><input type="checkbox" data-od-scripture ${od.scripture?"checked":""}> Build the prayer on Scripture verses that fit their request</label>
      <div class="row">${drafting ? `<button class="btn" data-act="draft-stop">Stop</button><span class="note">${od.scripture ? "Finding Scripture and writing…" : "Writing…"}</span>` : `<button class="btn small" data-act="od-draft">${od.scripture ? "Get help from Claude: Scripture and a draft" : "Get help from Claude"}</button>`}</div>` : ``}
    </div>
    ${od.verses && od.verses.length ? `<div class="panel stack">
      <div class="label">Scriptures for ${esc(od.name.trim() || "this request")}</div>
      <div class="verses">${od.verses.map((v,i) => `<div class="vcard">
        <div class="row" style="justify-content:space-between"><span class="ref">${esc(v.ref)}</span><span class="row" style="gap:6px"><a href="${esc(esvLink(v.ref))}" target="_blank" rel="noopener">Read in NIV</a><button class="btn link" data-act="verse-del" data-id="${i}">Remove</button></span></div>
        <q>${esc(v.text)}</q>${v.paraphrase ? `<span class="why">Paraphrase; read the exact wording in your Bible.</span>` : ``}
        ${v.why ? `<span class="why">${esc(v.why)}</span>` : ``}
      </div>`).join("")}</div>
      <p class="note" style="margin:0">Check each verse's wording in your Bible before you send it.</p>
    </div>` : ``}
    <div class="panel stack">
      <p class="note" style="margin:0">Write it in your own words first; that is where its power is.${sampleNs ? " Claude can help if you'd like." : ""}</p>
      <div class="field"><label class="label" for="od-text">The prayer</label><textarea id="od-text" class="draft" data-od="text" placeholder="The prayer appears here. Edit it freely.">${esc(od.text)}</textarea></div>
      ${sampleNs && od.text.trim() ? `<div class="row" style="flex-wrap:nowrap"><input type="text" id="od-revise" value="${esc(odRevise)}" placeholder="Ask for a change: make it gentler; add a line about travel"><button class="btn" data-act="od-revise" ${drafting?"disabled":""}>Revise</button></div>` : ``}
      <div class="row">
        <button class="btn primary" data-act="od-save" ${drafting?"disabled":""}>${isSaved ? "Save changes" : "Save prayer"}</button>
        <button class="btn" data-act="od-copy">${od.verses && od.verses.length ? "Copy prayer and Scriptures" : "Copy"}</button>
        ${`<a class="btn" id="od-email" href="${esc(mailHref())}" target="_blank" rel="noopener" data-act="od-share">Email</a><a class="btn" id="od-sms" href="${esc(smsHref())}" target="_blank" rel="noopener" data-act="od-share">Text</a>`}
        ${isSaved ? (confirmDel===od.id ? `<span class="note">Delete this prayer?</span><button class="btn small" data-act="od-del-yes">Delete</button><button class="btn small" data-act="cancel">Keep</button>` : `<button class="btn link" data-act="od-del">Delete</button>`) : ``}
      </div>
      ${isSaved ? `<div class="field"><label class="note" for="od-notes">How it was received</label><textarea id="od-notes" data-od="notes" style="min-height:64px" placeholder="She said she reads it again and it helps her so much.">${esc(od.notes)}</textarea></div>` : ``}
    </div>
  </div>`;
}

/* ---------- Younger Me ---------- */
const PAST_PIECES = {
  prayer:{field:"prayer", label:"My prayer for this younger me", short:"Prayer", ph:"Lord, I bring the younger me to You…",
    rule:w=>`A prayer the author prays today, to God, for their younger self (${w}), in the author's first person (I, me, my), speaking of the younger self as "the younger me" or "${w}". Ask God to heal, comfort, and restore her, and the same place in the author today.`},
  letter:{field:"letter", label:"My letter to this younger me", short:"Letter", ph:"Dear younger me…",
    rule:w=>`A letter from the author today to their younger self (${w}), in the author's first person, speaking to the younger self as you. Tender and truthful; it may speak of God's presence then and now.`},
  god:{field:"godLetter", label:"A letter from God to this younger me", short:"Letter from God", ph:"My child, I was with you…",
    rule:w=>`A letter written in the voice of God to the author's younger self (${w}), as the author hears His heart through Scripture. Speak only what Scripture reveals of God's heart: love, presence, comfort, mercy, faithfulness. Make no new promises, predictions, or revelations beyond Scripture. Address the younger self as you.`}
};
const PAST_FORMS = PAST_PIECES;
function newPast(){ return {id:uid(), when:"", what:"", now:"", prayer:"", letter:"", godLetter:"", inPrayer:true, fullDaily:false, status:"open", written:today()}; }
let pd = newPast(), releasing = null, pdFocus = null;
function pastPrompt(x, kind){
  const w = youngerName(x.when);
  const letter = kind !== "letter" && (x.letter||"").trim() ? `\nTHE AUTHOR'S OWN LETTER TO THIS YOUNGER SELF (draw on what it names and on its heart; ${kind === "prayer" ? "pray for what the letter speaks to" : "respond with God's heart to what it names"}; do not copy it, and add no facts beyond it):\n${x.letter.trim()}\n` : "";
  return `Write an entry for a Younger Me prayer journal. In this practice the author brings a younger self to God, who is Lord over past, present, and future. The point is that unhealed parts of the past are often still present today: in reactions, fears, beliefs about oneself, and ways of coping. Praying for the younger self is praying for healing of what the author still carries now.
FORM: ${PAST_PIECES[kind].rule(w)}
WHAT HAPPENED OR WHAT THE YOUNGER SELF CARRIED (facts you may use): ${x.what.trim() || "(not given; keep it general and do not invent details)"}
HOW IT STILL SHOWS UP IN THE AUTHOR TODAY (facts you may use): ${(x.now||"").trim() || "(not given; speak generally of whatever is still carried, without inventing specifics)"}
${letter}Connect then and now: bring healing to the younger self, and to the same place in the author today. Use only the facts above.
CARE: Be gentle. Do not describe painful events in more detail than given. Do not assign blame, motives, or feelings to anyone beyond what is stated. Do not claim past events are changed; pray for healing, comfort, redemption, and restoration of what was lost or stolen. Honor God's good, perfect, and pleasing will.
About 220 words, in two or three paragraphs.
${STYLE_RULES}
Return only the entry text. No title, no notes.`;
}
const hasPiece = (x, k) => typeof x[PAST_PIECES[k].field] === "string" && x[PAST_PIECES[k].field].trim();
function viewYounger(){
  if(sub === "edit") return viewYoungerEdit();
  const open = openPast().sort((a,b)=>ageNum(a.when)-ageNum(b.when));
  const healed = healedPast();
  const card = x => {
    const chips = x.status === "released" ? [`<span class="chip ok">Healed ${esc(fmtShort(x.releasedOn))}</span>`]
      : [hasPiece(x,"prayer") ? `<span class="chip gold">Prayer</span>` : ``,
         hasPiece(x,"letter") ? `<span class="chip">Letter</span>` : ``, hasPiece(x,"god") ? `<span class="chip">Letter from God</span>` : ``];
    const ex = x.prayer || x.letter || x.godLetter || x.what || "";
    return `<div class="card">
    <span class="t">${esc(cap1(youngerName(x.when)))}</span>
    <div class="row" style="gap:6px">${chips.join("")}</div>
    ${ex.trim() ? `<p class="ex">${esc(ex)}</p>` : ``}
    ${x.now && x.now.trim() && x.status!=="released" ? `<div class="note"><b>Still with me today:</b> ${esc(x.now)}</div>` : ``}
    ${releasing===x.id ? `<div class="stack"><div class="field"><label class="label" for="pd-change">What has God healed or restored? (optional)</label><textarea id="pd-change" style="min-height:64px" placeholder="I can think of that year now with peace."></textarea></div>
      <div class="row"><button class="btn small gold" data-act="pd-heal-yes" data-id="${x.id}">Mark healed</button><button class="btn small" data-act="cancel">Cancel</button></div></div>` : ``}
    <div class="row" style="gap:6px">
      ${x.status !== "released" && !hasPiece(x,"prayer") ? `<button class="btn small gold" data-act="pd-pray" data-id="${x.id}">Pray for this younger me</button>` : ``}
      <button class="btn small" data-act="pd-open" data-id="${x.id}">Open</button>
      ${x.status==="released" ? `<button class="btn small" data-act="pd-reopen" data-id="${x.id}">Still praying for this</button>` : releasing===x.id ? `` : `<button class="btn small link" data-act="pd-heal" data-id="${x.id}">God has healed this</button>`}</div>
  </div>`; };
  return `<div class="tabintro"><h2>Younger Me</h2><p class="note" style="max-width:62ch">Every season of your life is held in God's hands. Here you can pray for the child, the teenager, or the young adult you once were: to give thanks, to bless, to ask for healing, or simply to bring that time to God.</p>${doorBtn("tab:younger")}</div>
  <div class="stack">
    ${draftBanner("pd")}
    <div class="panel stack">
      <div class="label">Add a younger me</div>
      <div class="row" style="flex-wrap:nowrap"><input type="text" id="pd-quick" placeholder="An age or a season: 7, at sixteen, my first year of college"><button class="btn primary" data-act="pd-quick">Add</button></div>
      <p class="note" style="margin:0">That is all you need to begin. Later, you can add a prayer, a letter to your younger self, and the letter God might write back.</p>
    </div>
    <div class="panel"><div class="label" style="margin-bottom:10px">My younger selves</div>
      ${open.length ? open.map(card).join("") : `<div class="empty">No younger selves added yet. Start with an age that comes to mind.</div>`}</div>
    ${healed.length ? `<div class="panel"><div class="label" style="margin-bottom:10px">Healed and restored</div>${healed.map(card).join("")}</div>` : ""}
    <p class="note" style="margin:0;max-width:62ch">If a memory feels heavy, you don't have to carry it alone. A trusted friend, pastor, or counselor can be part of how God brings healing.</p>
  </div>`;
}
function piecePanel(k){
  const pc = PAST_PIECES[k], val = pd[pc.field] || "";
  const helpLabel = k !== "letter" && (pd.letter||"").trim() ? (k === "prayer" ? "Get help: a prayer from my letter" : "Get help: God's reply to my letter") : "Get help from Claude";
  return `<div class="panel stack" id="piece-${k}">
    <div class="label">${esc(pc.label)}</div>
    <textarea id="pd-${k}" class="draft" data-pd="${pc.field}" style="min-height:${val.trim()?200:110}px" placeholder="${esc(pc.ph)}">${esc(val)}</textarea>
    ${sampleNs ? `<div class="row">${drafting === k ? `<button class="btn small" data-act="draft-stop">Stop</button><span class="note">Writing…</span>` : `<button class="btn small" data-act="pd-draft" data-id="${k}" ${drafting?"disabled":""}>${helpLabel}</button>`}</div>` : ``}
    ${k === "prayer" ? ``
      : `<p class="note" style="margin:0">Kept here to read and return to.</p>`}
  </div>`;
}
function viewYoungerEdit(){
  const isSaved = past.some(x => x.id === pd.id);
  return `<div class="stack">
    <button class="btn small backlink" data-go="younger">Back to Younger Me</button>
    <div class="tabintro"><h2>${esc(cap1(youngerName(pd.when)))}</h2></div>
    <div class="panel stack">
      <div class="field"><label class="note" for="pd-when">Age or season</label><input type="text" id="pd-when" data-pd="when" value="${esc(pd.when)}" placeholder="7"></div>
      <p class="note" style="margin:0">Write to this younger you and pray in your own words; that is where the healing is.${sampleNs ? " Claude can help with any of these if you'd like." : ""} Share only what you want to; every question is optional.</p>
      <div class="field"><label class="note" for="pd-what">Then: what happened, or what this younger me carried</label><textarea id="pd-what" data-pd="what" style="min-height:70px" placeholder="I felt I had to hold everything together.">${esc(pd.what)}</textarea></div>
      <div class="field"><label class="note" for="pd-now">Now: how it still shows up in me today</label><textarea id="pd-now" data-pd="now" style="min-height:70px" placeholder="I still find it hard to ask for help.">${esc(pd.now||"")}</textarea></div>
    </div>
    ${piecePanel("prayer")}
    ${piecePanel("letter")}
    ${piecePanel("god")}
    <div class="row"><button class="btn primary" data-act="pd-save" ${drafting?"disabled":""}>Save</button>
      ${isSaved ? (confirmDel===pd.id ? `<span class="note">Remove this younger self?</span><button class="btn small" data-act="pd-del-yes">Remove</button><button class="btn small" data-act="cancel">Keep</button>` : `<button class="btn link" data-act="pd-del">Remove</button>`) : ``}</div>
  </div>`;
}

/* ---------- Future ---------- */
function plusYears(n){ const d = new Date(); d.setFullYear(d.getFullYear()+n); return dkey(d); }
function newFuture(){ return {id:uid(), date:plusYears(7), title:"", notes:"", text:"", inPrayer:true, written:today()}; }
let fd = newFuture();
function futurePrompt(f){
  return `Write a Future Prayer Journal entry. In this practice the author writes as if the future date has already arrived, looking back with gratitude and thanking God for what He has done.
DATE OF THE ENTRY: ${fmtDate(f.date)}. Write as if it is that day.
WHAT THE AUTHOR IS TRUSTING GOD FOR (use only these; describe them as fulfilled in faith, without inventing specific names, events, or details beyond them): ${f.notes.trim()}
Write in the author's first person (I, me, my), addressed to God, honoring His good, perfect, and pleasing will. About 220 words, in two or three paragraphs.
${STYLE_RULES}
Return only the entry text. No title, no date line, no notes.`;
}
function viewFuture(){
  if(sub === "edit") return viewFutureEdit();
  const list = future.slice().sort((a,b)=>(a.date||"").localeCompare(b.date||""));
  return `<div class="tabintro"><h2>Future Me</h2><p class="note" style="max-width:62ch">Pick a date ahead and write as if it has already come, thanking God for what God has done.</p>${doorBtn("tab:future")}</div>
  <div class="stack">
    ${draftBanner("fd")}
    <div><button class="btn primary" data-act="fd-new">Write from the future</button></div>
    <div class="panel"><div class="label" style="margin-bottom:10px">My future</div>
      ${list.length ? list.map(f => `<div class="card">
        <div class="fdate">${esc(fmtDate(f.date))}</div>
        <div class="row" style="justify-content:space-between">${f.title ? `<span class="t">${esc(f.title)}</span>` : `<span></span>`}</div>
        <p class="ex">${esc(f.text)}</p>
        <div class="row"><button class="btn small" data-act="fd-open" data-id="${f.id}">Open</button><span class="note">Written ${esc(fmtShort(f.written))}</span></div>
      </div>`).join("") : `<div class="empty">Your future entries appear here, in order of the dates you write from.</div>`}
    </div>
  </div>`;
}
function viewFutureEdit(){
  const isSaved = future.some(f => f.id === fd.id);
  return `<div class="stack">
    <button class="btn small backlink" data-go="future">Back to Future Me</button>
    <div class="panel stack">
      <div class="grid2">
        <div class="field"><label class="note" for="fd-date">Written from</label><input type="date" id="fd-date" data-fd="date" value="${esc(fd.date)}"></div>
        <div class="field"><label class="note" for="fd-title">Title (optional)</label><input type="text" id="fd-title" data-fd="title" value="${esc(fd.title)}" placeholder="The wedding year"></div>
      </div>
      ${sampleNs ? `<div class="field"><label class="note" for="fd-notes">Only if you'd like Claude's help: what are you trusting God for?</label><textarea id="fd-notes" data-fd="notes" style="min-height:70px" placeholder="my work blessing many people with healing and hope; my family close and joyful">${esc(fd.notes)}</textarea></div>
      <div class="row">${drafting ? `<button class="btn" data-act="draft-stop">Stop</button><span class="note">Writing…</span>` : `<button class="btn small" data-act="fd-draft">Get help from Claude</button>`}</div>` : ``}
      <div class="field"><label class="note" for="fd-text">Your entry, in your own words, written from ${esc(fmtDate(fd.date) || "the future")}</label><textarea id="fd-text" class="draft" data-fd="text" placeholder="Lord, here I am, and I am overflowing with gratitude for ALL You have done…">${esc(fd.text)}</textarea></div>

      ${isSaved ? `<label class="toggle"><input type="checkbox" data-fd="answered" ${fd.answeredOn?"checked":""}> This has been answered</label>${fd.answeredOn ? `<div class="field"><label class="note" for="fd-ans">How did God answer? (optional)</label><textarea id="fd-ans" data-fd="answerNote" style="min-height:64px">${esc(fd.answerNote||"")}</textarea></div>` : ``}` : ``}
      <div class="row"><button class="btn primary" data-act="fd-save" ${drafting?"disabled":""}>Save</button>
        ${isSaved ? (confirmDel===fd.id ? `<span class="note">Delete this entry?</span><button class="btn small" data-act="fd-del-yes">Delete</button><button class="btn small" data-act="cancel">Keep</button>` : `<button class="btn link" data-act="fd-del">Delete</button>`) : ``}</div>
    </div>
  </div>`;
}

/* ---------- Faithfulness ---------- */
function viewFaith(){
  const n = log.entries.length;
  const answered = state.requests.filter(r=>r.status==="answered").sort((a,b)=>(b.answeredOn||"").localeCompare(a.answeredOn||""));
  const jAns = journal.filter(x => x.answeredOn && x.text).sort((a,b)=>b.answeredOn.localeCompare(a.answeredOn));
  const fAns = future.filter(f => f.answeredOn).sort((a,b)=>b.answeredOn.localeCompare(a.answeredOn));
  const ansN = answered.length + jAns.length + fAns.length;
  const healed = healedPast().sort((a,b)=>(b.releasedOn||"").localeCompare(a.releasedOn||""));
  const days = new Set(log.entries.map(e=>e.d)), tdays = new Set(log.entries.filter(e=>e.together).map(e=>e.d));
  const cells = [], end = new Date(), start = new Date(end); start.setDate(end.getDate() - (7*17 + end.getDay()));
  for(let d = new Date(start); d <= end; d.setDate(d.getDate()+1)){ const k = dkey(d); cells.push(`<i class="${tdays.has(k)?"tg":days.has(k)?"on":""}" title="${esc(fmtShort(k))}"></i>`); }
  return `<div class="tabintro"><h2>Faithfulness</h2><p class="note">Remembering what God has done: answered prayers, healing, and every reason to give thanks.</p>${doorBtn("tab:faith")}</div>
  <div class="stack">
    ${n || ansN || healed.length ? `<div class="stats">
      ${n ? `<div class="panel stat"><div class="n">${n}</div><div class="note">${n===1?"time":"times"} prayed here</div></div>` : ``}
      ${ansN ? `<div class="panel stat"><div class="n">${ansN}</div><div class="note">${ansN===1?"prayer":"prayers"} answered</div></div>` : ``}
      ${healed.length ? `<div class="panel stat"><div class="n">${healed.length}</div><div class="note">${healed.length===1?"younger self":"younger selves"} healed</div></div>` : ``}
    </div>` : `<div class="panel"><p style="margin:0;font-family:var(--f-prayer);font-size:18px;line-height:1.55">This is where you will remember God's faithfulness: every answered prayer, every healing, every day you came to pray. It begins with your first prayer.</p></div>`}
    <div class="panel stack"><div class="label">Answered prayers</div>
      ${answered.length || healed.length || jAns.length || fAns.length ? jAns.map(x => `<div class="testimony"><div class="note">${esc(fmtDate(x.answeredOn))} · from my journal, ${esc(fmtShort(x.id))}</div><p>${esc(x.text.trim().slice(0,240))}${x.text.trim().length>240?"…":""}</p>${x.answerNote?`<p style="color:var(--ok)">${esc(x.answerNote)}</p>`:""}</div>`).join("") + fAns.map(f => `<div class="testimony"><div class="note">${esc(fmtDate(f.answeredOn))} · from Future Me${f.title?", "+esc(f.title):""}</div><p>${esc((f.text||"").trim().slice(0,240))}</p>${f.answerNote?`<p style="color:var(--ok)">${esc(f.answerNote)}</p>`:""}</div>`).join("") + answered.map(r => { const p = r.for==="me" ? "me" : (personById(r.for)||{}).name || "someone";
        return `<div class="testimony"><div class="note">${esc(fmtDate(r.answeredOn))} · for ${esc(p)} · prayed since ${esc(fmtShort(r.created))}</div><p>${esc(r.text)}</p>${r.testimony?`<p style="color:var(--ok)">${esc(r.testimony)}</p>`:""}</div>`;}).join("")
        + healed.map(x => `<div class="testimony"><div class="note">${esc(fmtDate(x.releasedOn))} · ${esc(youngerName(x.when))}</div>${x.change?`<p style="color:var(--ok)">${esc(x.change)}</p>`:`<p>Healed and restored.</p>`}</div>`).join("")
      : `<div class="empty">When a prayer is answered, mark it in your Journal, For Others, Younger Me, or Future Me, and it is remembered here.</div>`}
    </div>
    <div class="panel stack"><div class="label">I am thankful for</div>
      <p class="note" style="margin:0">Write down what you are thankful for, so you can always remember God's goodness.</p>
      ${(() => { const inToday = new Set(gratToday().map(g=>g.id)); return state.gratitude.slice().reverse().map(g => `<div class="req"><div style="min-width:0"><p>${esc(g.text)}</p></div><div class="req-actions"><button class="btn link" data-act="grat-del" data-id="${g.id}">Remove</button></div></div>`).join(""); })()}
      <div class="row" style="flex-wrap:nowrap"><input type="text" id="gratText" placeholder="the gift of this morning" aria-label="Something I am thankful for"><button class="btn" data-act="grat-add">Add</button></div>
    </div>
    <div class="panel stack">
      <div class="label">Days I prayed</div>
      <div class="weeks" role="img" aria-label="Days prayed in the last eighteen weeks">${cells.join("")}</div>
      <div class="row note"><span class="row" style="gap:6px"><i style="width:12px;height:12px;border-radius:3px;background:var(--gold);display:inline-block"></i>prayed</span><span class="row" style="gap:6px"><i style="width:12px;height:12px;border-radius:3px;background:var(--sky);display:inline-block"></i>prayed together</span></div>
      <p class="note" style="margin:0">There is no streak to keep. Missed days are not lost; every prayer is still gathered.</p>
    </div>
    ${dlNs ? `<div class="panel stack"><div><div class="label">Download my prayers</div><div class="note">A Word document of your prayers, to keep as a record, print, or use in your writing.</div></div>
      <div class="dl-opts">${Object.keys(DL_PARTS).map(k => `<label class="toggle"><input type="checkbox" data-dl="${k}" ${dlPick[k]?"checked":""}> ${DL_PARTS[k]}</label>`).join("")}</div>
      <div><button class="btn primary" data-act="dl-doc">Download Word document</button></div></div>` : ``}
  </div>`;
}

/* ---------- unsaved drafts: kept on this device until saved or discarded ---------- */
function keepCurrentDraft(){ if(tab === "people" && sub === "write") keepDraft("od"); else if(tab === "younger" && sub === "edit") keepDraft("pd"); else if(tab === "future" && sub === "edit") keepDraft("fd"); }
const DRAFT_LIST = {od:() => others, pd:() => past, fd:() => future};
const draftItem = k => k === "od" ? od : k === "pd" ? pd : fd;
function keepDraft(k){ lsSet("cp.draft."+k, draftItem(k)); }
function dropDraft(k){ try { localStorage.removeItem("cp.draft."+k); } catch(e){} }
function hasWords(k, it){
  if(!it) return false;
  const f = k === "od" ? [it.text, it.context] : k === "pd" ? [it.prayer, it.letter, it.godLetter, it.what, it.now] : [it.text, it.notes];
  return f.some(v => typeof v === "string" && v.trim());
}
function unsavedDraft(k){
  const it = lsGet("cp.draft."+k);
  if(!it || !it.id || !hasWords(k, it)) return null;
  const saved = DRAFT_LIST[k]().find(x => x.id === it.id);
  if(saved && JSON.stringify(saved) === JSON.stringify(it)) return null;
  return it;
}
function draftBanner(k){
  const it = unsavedDraft(k); if(!it) return "";
  const what = k === "od" ? "a prayer for "+(it.name || "someone") : k === "pd" ? "writing for "+youngerName(it.when) : "a future entry for "+fmtDate(it.date);
  return `<div class="banner"><span>You have unsaved work: ${esc(what)}.</span><span class="row" style="gap:6px"><button class="btn small primary" data-act="draft-open" data-id="${k}">Continue</button><button class="btn small" data-act="draft-drop" data-id="${k}">Discard</button></span></div>`;
}
document.addEventListener("input", e => { const t = e.target; setTimeout(() => { if(t.dataset.od) keepDraft("od"); if(t.dataset.pd) keepDraft("pd"); if(t.dataset.fd) keepDraft("fd"); }, 0); });
document.addEventListener("change", e => { const t = e.target; setTimeout(() => { if(t.dataset.od || t.hasAttribute("data-od-scripture")) keepDraft("od"); if(t.dataset.pd || t.hasAttribute("data-pd-form")) keepDraft("pd"); if(t.dataset.fd) keepDraft("fd"); }, 0); });

/* ---------- sending a prayer by email or text ---------- */
const shareText = () => copyWithVerses(od).trim();
const mailHref = () => "mailto:?subject="+encodeURIComponent("A prayer for "+(od.name.trim() || "you"))+"&body="+encodeURIComponent(shareText());
const smsHref = () => "sms:?&body="+encodeURIComponent(shareText());
function refreshShareLinks(){ const m = $("#od-email"), s = $("#od-sms"); if(m) m.href = mailHref(); if(s) s.href = smsHref(); }
document.addEventListener("input", e => { if(e.target.id === "od-text") setTimeout(refreshShareLinks, 0); });

/* ---------- download my prayers as a Word document ---------- */
let dlNs = null;
const DL_PARTS = {journal:"My journal", others:"Prayers for others", younger:"Younger Me", future:"Future Me", faith:"Faithfulness"};
let dlPick = {journal:true, prayer:false, others:true, younger:true, future:true, faith:true};
const xmlEsc = s => String(s ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function wPara(text, o = {}){
  const rpr = `<w:rPr><w:rFonts w:ascii="Georgia" w:hAnsi="Georgia" w:cs="Georgia"/>${o.b?"<w:b/>":""}${o.i?"<w:i/>":""}<w:color w:val="${o.color||"1D2240"}"/><w:sz w:val="${o.size||24}"/></w:rPr>`;
  return `<w:p><w:pPr><w:spacing w:before="${o.before||0}" w:after="${o.after ?? 160}" w:line="300" w:lineRule="auto"/>${o.ind?'<w:ind w:left="360"/>':""}</w:pPr><w:r>${rpr}<w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r></w:p>`;
}
const wTitle = t => wPara(t, {size:48, after:80});
const wH1 = t => wPara(t, {size:34, before:240, after:160});
const wH2 = t => wPara(t, {size:26, b:true, before:200, after:80});
const wLabel = t => wPara(t.toUpperCase(), {size:18, b:true, color:"9A6A12", before:120, after:60});
const wNote = t => wPara(t, {size:20, i:true, color:"5A6082", after:120});
const wBody = t => String(t||"").split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).map(s => wPara(s)).join("");
const wBreak = () => `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;
function buildDoc(){
  const out = [wTitle("Daily Interest: Compounding Grace"), wNote("My prayers, gathered on "+fmtDate(today())+".")];
  const sections = [];
  if(dlPick.journal && journal.some(x => x.text && x.text.trim())){
    const s = [wH1("My journal")];
    journal.filter(x => x.text && x.text.trim()).sort((a,b)=>a.id.localeCompare(b.id)).forEach(x => { s.push(wH2(longDate(x.id))); s.push(wBody(x.text)); });
    sections.push(s.join(""));
  }
  if(dlPick.prayer){
    const s = [wH1("My staple prayer")];
    compose().forEach(sec => { s.push(wLabel(sec.title)); sec.paras.forEach(p => s.push(wPara(p.t))); });
    sections.push(s.join(""));
  }
  if(dlPick.others && others.length){
    const s = [wH1("Prayers for others")];
    others.slice().sort((a,b)=>(a.updated||"").localeCompare(b.updated||"")).forEach(o => {
      s.push(wH2("For "+(o.name || "someone")), wNote(fmtDate(o.updated)+(o.context ? ". Request: "+o.context.trim() : "")), wBody(o.text));
      if(o.verses && o.verses.length){ s.push(wLabel("Scriptures")); o.verses.forEach(v => s.push(wPara(v.ref+(v.paraphrase?" (paraphrase)":" (NIV)")+": "+v.text, {ind:true, size:22}))); }
      if(o.notes && o.notes.trim()){ s.push(wLabel("How it was received")); s.push(wBody(o.notes)); }
    });
    sections.push(s.join(""));
  }
  if(dlPick.younger && past.length){
    const s = [wH1("Younger Me")];
    past.slice().sort((a,b)=>ageNum(a.when)-ageNum(b.when)).forEach(x => {
      s.push(wH2(cap1(youngerName(x.when))));
      if(x.what && x.what.trim()) s.push(wNote("Then: "+x.what.trim()));
      if(x.now && x.now.trim()) s.push(wNote("Now: "+x.now.trim()));
      for(const k of ["prayer","letter","god"]){ const f = PAST_PIECES[k].field; if(x[f] && x[f].trim()){ s.push(wLabel(PAST_PIECES[k].label)); s.push(wBody(x[f])); } }
      if(x.status === "released") s.push(wNote("Healed and restored, "+fmtDate(x.releasedOn)+(x.change ? ". "+x.change.trim() : ".")));
    });
    sections.push(s.join(""));
  }
  if(dlPick.future && future.length){
    const s = [wH1("Future Me")];
    future.slice().sort((a,b)=>(a.date||"").localeCompare(b.date||"")).forEach(f => {
      s.push(wH2(fmtDate(f.date)+(f.title ? ". "+f.title : "")), wNote("Written "+fmtDate(f.written)), wBody(f.text));
    });
    sections.push(s.join(""));
  }
  if(dlPick.faith){
    const s = [wH1("Faithfulness"), wNote("Prayed here "+log.entries.length+" "+(log.entries.length===1?"time":"times")+" since "+fmtDate(state.startedOn)+".")];
    const answered = state.requests.filter(r=>r.status==="answered").sort((a,b)=>(a.answeredOn||"").localeCompare(b.answeredOn||""));
    if(answered.length){ s.push(wLabel("Answered prayers")); answered.forEach(r => { const who = r.for==="me" ? "me" : (personById(r.for)||{}).name || "someone";
      s.push(wPara(fmtDate(r.answeredOn)+", for "+who+": "+r.text.trim(), {b:true, size:22, after:40})); s.push(r.testimony ? wPara(r.testimony, {ind:true}) : wPara("", {after:80})); }); }
    const healed = healedPast();
    if(healed.length){ s.push(wLabel("Healed and restored")); healed.forEach(x => s.push(wPara(fmtDate(x.releasedOn)+", "+youngerName(x.when)+(x.change ? ": "+x.change.trim() : ""), {size:22}))); }
    if(state.gratitude.length){ s.push(wLabel("I am thankful for")); state.gratitude.forEach(g => s.push(wPara(g.text, {size:22, after:40}))); }
    sections.push(s.join(""));
  }
  out.push(sections.join(wBreak()));
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${out.join("")}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>`;
}
async function downloadDoc(){
  if(!dlNs || !window.JSZip){ toast("Downloading is not available here."); return; }
  if(!Object.values(dlPick).some(Boolean)){ toast("Choose at least one part to include."); return; }
  try {
    const zip = new JSZip();
    zip.file("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');
    zip.file("_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
    zip.file("word/document.xml", buildDoc());
    const blob = await zip.generateAsync({type:"blob", mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
    const r = await dlNs.save({filename:"Compounding Grace "+today()+".docx", data:blob});
    if(r && r.status === "saved") toast("Your prayers are saved as a Word document.");
  } catch(e){
    if(e && e.code === "declined") return;
    if(e && e.code === "rate_limited") toast("A download is already waiting for you. Try again in a moment.");
    else toast("The download could not be made. Try again.");
  }
}

/* ---------- Scripture finder: references and topics; wording comes only from what you paste (NIV, ESV, AMP are copyrighted) ---------- */
const TOPICS = {
"Peace":[["John 14:27","Jesus leaves us His peace, not as the world gives; do not be troubled or afraid."],["Philippians 4:6-7","Bring everything to God with thanksgiving, and His peace will guard your heart and mind."],["Isaiah 26:3","He keeps in perfect peace the one whose mind is steadfast and trusting."],["Romans 15:13","The God of hope fills you with joy and peace as you trust Him."],["Colossians 3:15","Let the peace of Christ rule in your heart, and be thankful."],["Numbers 6:24-26","The Lord bless you and keep you, make His face shine on you, and give you peace."],["2 Thessalonians 3:16","The Lord of peace gives you peace at all times and in every way."]],
"Fear and worry":[["Isaiah 41:10","Do not fear, for I am with you; I will strengthen you and uphold you."],["Psalms 56:3","When I am afraid, I put my trust in You."],["2 Timothy 1:7","God did not give us a spirit of fear, but of power, love, and a sound mind."],["1 Peter 5:7","Cast all your anxiety on Him, because He cares for you."],["Matthew 6:34","Do not worry about tomorrow; each day has enough trouble of its own."],["Psalms 34:4","I sought the Lord, and He answered me and delivered me from all my fears."],["Joshua 1:9","Be strong and courageous; the Lord your God is with you wherever you go."]],
"Healing":[["Psalms 147:3","He heals the brokenhearted and binds up their wounds."],["Jeremiah 17:14","Heal me, Lord, and I will be healed; save me, and I will be saved."],["Isaiah 53:5","He was pierced for our transgressions, and by His wounds we are healed."],["James 5:14-16","Pray over the sick; the prayer offered in faith will make them well."],["Exodus 15:26","I am the Lord who heals you."],["Psalms 103:2-3","Forget not His benefits: He forgives all your sins and heals all your diseases."],["3 John 1:2","I pray that you may enjoy good health, even as your soul is getting along well."]],
"Strength":[["Isaiah 40:29-31","He gives strength to the weary; those who hope in the Lord will soar on wings like eagles."],["Philippians 4:13","I can do all things through Christ who strengthens me."],["Psalms 46:1","God is our refuge and strength, an ever present help in trouble."],["2 Corinthians 12:9","His grace is sufficient; His power is made perfect in weakness."],["Nehemiah 8:10","The joy of the Lord is your strength."],["Psalms 28:7","The Lord is my strength and my shield; my heart trusts in Him and I am helped."]],
"Guidance and wisdom":[["Proverbs 3:5-6","Trust in the Lord with all your heart, and He will make your paths straight."],["James 1:5","If you lack wisdom, ask God, who gives generously to all."],["Psalms 32:8","I will instruct you and teach you in the way you should go."],["Psalms 119:105","Your word is a lamp to my feet and a light to my path."],["Isaiah 30:21","You will hear a voice behind you saying, This is the way; walk in it."],["Proverbs 16:9","We plan our way, but the Lord establishes our steps."]],
"Provision":[["Philippians 4:19","God will meet all your needs according to His riches in glory in Christ Jesus."],["Matthew 6:31-33","Seek first His kingdom, and all these things will be given to you as well."],["Psalms 23:1","The Lord is my shepherd; I lack nothing."],["2 Corinthians 9:8","God is able to bless you abundantly, so that you have all you need."],["Psalms 37:25","I have never seen the righteous forsaken or their children begging bread."],["Luke 12:24","Consider the ravens; God feeds them, and you are worth much more."]],
"Forgiveness":[["1 John 1:9","If we confess our sins, He is faithful to forgive us and cleanse us."],["Ephesians 4:32","Be kind and compassionate, forgiving each other as God in Christ forgave you."],["Colossians 3:13","Bear with each other and forgive, as the Lord forgave you."],["Psalms 103:12","As far as the east is from the west, so far has He removed our sins."],["Matthew 6:14-15","Forgive others their sins, and your Father will forgive you."],["Micah 7:18-19","He delights in mercy and hurls our sins into the depths of the sea."]],
"Grief and comfort":[["Matthew 5:4","Blessed are those who mourn, for they will be comforted."],["Psalms 34:18","The Lord is close to the brokenhearted and saves the crushed in spirit."],["Revelation 21:4","He will wipe away every tear; there will be no more death or mourning."],["2 Corinthians 1:3-4","The God of all comfort comforts us so we can comfort others."],["John 11:25-26","I am the resurrection and the life; whoever believes in Me will live."],["Psalms 30:5","Weeping may stay for the night, but joy comes in the morning."]],
"Protection":[["Psalms 91:1-2","Whoever dwells in the shelter of the Most High will rest in His shadow."],["Psalms 121:7-8","The Lord will keep you from all harm and watch over your coming and going."],["Proverbs 18:10","The name of the Lord is a strong tower; the righteous run to it and are safe."],["2 Thessalonians 3:3","The Lord is faithful; He will strengthen you and protect you from the evil one."],["Psalms 32:7","You are my hiding place; You surround me with songs of deliverance."],["Isaiah 54:17","No weapon formed against you will prevail."]],
"Faith and trust":[["Hebrews 11:1","Faith is confidence in what we hope for and assurance of what we do not see."],["Proverbs 3:5-6","Trust in the Lord with all your heart and lean not on your own understanding."],["Mark 11:24","Whatever you ask in prayer, believe that you have received it."],["Romans 10:17","Faith comes from hearing the message about Christ."],["Hebrews 11:6","Without faith it is impossible to please God; He rewards those who seek Him."],["Psalms 9:10","Those who know Your name trust in You; You have never forsaken those who seek You."]],
"Thanksgiving":[["1 Thessalonians 5:16-18","Rejoice always, pray continually, give thanks in all circumstances."],["Psalms 100:4-5","Enter His gates with thanksgiving; His love endures forever."],["Psalms 107:1","Give thanks to the Lord, for He is good; His love endures forever."],["Colossians 3:15-17","Let the word of Christ dwell in you richly, with gratitude in your hearts."],["Psalms 9:1","I will give thanks to You with all my heart and tell of all Your wonders."],["James 1:17","Every good and perfect gift is from above, from the Father of lights."]],
"Restoration":[["Joel 2:25-26","I will restore to you the years the locusts have eaten."],["1 Peter 5:10","After you have suffered a little while, God will restore and strengthen you."],["Psalms 23:3","He restores my soul and guides me in paths of righteousness."],["Isaiah 61:7","Instead of shame you will receive a double portion."],["Jeremiah 30:17","I will restore you to health and heal your wounds."],["Psalms 51:12","Restore to me the joy of Your salvation."]],
"God's love":[["Romans 8:38-39","Nothing in all creation can separate us from the love of God in Christ Jesus."],["John 3:16","God so loved the world that He gave His one and only Son."],["1 John 4:18-19","Perfect love drives out fear; we love because He first loved us."],["Zephaniah 3:17","He takes great delight in you and rejoices over you with singing."],["Jeremiah 31:3","I have loved you with an everlasting love."],["1 Corinthians 13:4-7","Love is patient, love is kind; it always protects, trusts, hopes, and perseveres."]],
"Rest":[["Matthew 11:28-30","Come to Me, all who are weary and burdened, and I will give you rest."],["Psalms 23:1-3","He makes me lie down in green pastures and leads me beside quiet waters."],["Psalms 62:1-2","My soul finds rest in God alone; He is my rock and my salvation."],["Exodus 33:14","My Presence will go with you, and I will give you rest."],["Psalms 4:8","I will lie down and sleep in peace, for You alone make me dwell in safety."],["Hebrews 4:9-10","A Sabbath rest remains for the people of God."]],
"Hope":[["Lamentations 3:22-23","His compassions never fail; they are new every morning."],["Romans 15:13","May the God of hope fill you with all joy and peace as you trust in Him."],["Romans 5:3-5","Suffering produces perseverance, character, and hope that does not disappoint."],["Hebrews 6:19","We have this hope as an anchor for the soul, firm and secure."],["Psalms 42:11","Why are you downcast, my soul? Put your hope in God."],["Jeremiah 29:11","Plans to give you hope and a future, spoken to God's people in exile."]],
"Prayer":[["Matthew 18:19-20","If two agree about anything they ask, it will be done; where two or three gather, He is there."],["Philippians 4:6-7","In every situation, by prayer and petition with thanksgiving, present your requests to God."],["1 Thessalonians 5:17","Pray continually."],["James 5:16","The prayer of a righteous person is powerful and effective."],["Luke 18:1","Always pray and do not give up."],["Romans 8:26-27","The Spirit helps us in our weakness and intercedes for us."],["1 John 5:14-15","If we ask anything according to His will, He hears us."],["Matthew 7:7","Ask, seek, knock, and it will be given and opened to you."]],
"Family and children":[["Joshua 24:15","As for me and my household, we will serve the Lord."],["Psalms 127:3","Children are a heritage from the Lord, a reward from Him."],["Proverbs 22:6","Start children off on the way they should go."],["Isaiah 54:13","All your children will be taught by the Lord, and great will be their peace."],["Acts 16:31","Believe in the Lord Jesus, and you will be saved, you and your household."],["Deuteronomy 6:6-7","Keep these words on your heart and impress them on your children."]],
"Marriage":[["Genesis 2:24","A man leaves his father and mother and is united to his wife; they become one flesh."],["Ecclesiastes 4:9-12","Two are better than one; a cord of three strands is not quickly broken."],["Ephesians 5:25","Husbands, love your wives, just as Christ loved the church."],["Colossians 3:14","Put on love, which binds everything together in perfect unity."],["Proverbs 18:22","He who finds a wife finds what is good and receives favor from the Lord."],["1 Corinthians 13:4-7","Love is patient, love is kind; it always perseveres."]],
"Work and purpose":[["Colossians 3:23-24","Whatever you do, work at it with all your heart, as working for the Lord."],["Ephesians 2:10","We are God's handiwork, created in Christ Jesus to do good works."],["Proverbs 16:3","Commit to the Lord whatever you do, and He will establish your plans."],["Psalms 90:17","May the favor of the Lord rest on us; establish the work of our hands."],["Romans 8:28","In all things God works for the good of those who love Him."],["1 Corinthians 15:58","Your labor in the Lord is not in vain."]],
"God's presence":[["Deuteronomy 31:6","He will never leave you nor forsake you."],["Psalms 139:7-10","Where can I flee from Your presence? Even there Your hand will guide me."],["Matthew 28:20","I am with you always, to the very end of the age."],["Isaiah 43:2","When you pass through the waters, I will be with you."],["Psalms 16:11","In Your presence is fullness of joy."],["Hebrews 13:5","Never will I leave you; never will I forsake you."]],
"Renewal":[["Isaiah 43:18-19","Forget the former things; see, I am doing a new thing."],["2 Corinthians 5:17","If anyone is in Christ, the new creation has come."],["Psalms 51:10","Create in me a pure heart, O God, and renew a steadfast spirit within me."],["Romans 12:2","Be transformed by the renewing of your mind."],["Ezekiel 36:26","I will give you a new heart and put a new spirit in you."],["Isaiah 40:31","Those who hope in the Lord will renew their strength."]],
"Waiting on God":[["Psalms 27:14","Wait for the Lord; be strong and take heart."],["Ecclesiastes 3:1","There is a time for everything, and a season for every activity."],["Habakkuk 2:3","Though it lingers, wait for it; it will certainly come."],["Lamentations 3:25-26","The Lord is good to those who wait for Him."],["Psalms 37:7","Be still before the Lord and wait patiently for Him."],["Isaiah 40:31","Those who wait on the Lord will run and not grow weary."]],
"Abundance and blessing":[["John 10:10","I have come that they may have life, and have it to the full."],["Ephesians 3:20-21","He is able to do immeasurably more than all we ask or imagine."],["Malachi 3:10","Test Me in this, and see if I will not pour out so much blessing."],["Numbers 6:24-26","The Lord bless you and keep you and give you peace."],["Psalms 23:5-6","My cup overflows; goodness and love will follow me all my days."],["Deuteronomy 28:2-6","All these blessings will come on you and accompany you."]],
"Deliverance":[["Ephesians 6:10-11","Be strong in the Lord and put on the full armor of God."],["James 4:7","Submit to God; resist the devil, and he will flee from you."],["Psalms 34:17","The righteous cry out, and the Lord hears and delivers them."],["2 Corinthians 10:4","Our weapons have divine power to demolish strongholds."],["Psalms 18:2","The Lord is my rock, my fortress, and my deliverer."],["Colossians 1:13","He has rescued us from darkness and brought us into the kingdom of His Son."]],
"Worship and praise":[["Psalms 103:1-2","Praise the Lord, my soul; all my inmost being, praise His holy name."],["Psalms 150:6","Let everything that has breath praise the Lord."],["John 4:24","God is spirit; His worshipers must worship in the Spirit and in truth."],["Psalms 95:6","Come, let us bow down in worship; let us kneel before the Lord our Maker."],["Hebrews 13:15","Continually offer to God a sacrifice of praise."],["Psalms 34:1","I will extol the Lord at all times; His praise will always be on my lips."]],
"Salvation":[["John 3:16","Whoever believes in Him shall not perish but have eternal life."],["Romans 10:9","Declare that Jesus is Lord and believe God raised Him, and you will be saved."],["Ephesians 2:8-9","By grace you have been saved, through faith; it is the gift of God."],["Romans 6:23","The gift of God is eternal life in Christ Jesus our Lord."],["John 14:6","I am the way and the truth and the life."],["Acts 4:12","Salvation is found in no one else."]],
"Unity, two or more":[["Matthew 18:19-20","Where two or three gather in My name, there am I with them."],["Psalms 133:1","How good and pleasant when God's people live together in unity."],["John 17:21","That all of them may be one, Father, just as You are in Me and I am in You."],["Ecclesiastes 4:12","A cord of three strands is not quickly broken."],["Acts 1:14","They all joined together constantly in prayer."],["Colossians 3:14","Love binds everything together in perfect unity."]]
};
const VC = {"books":["Genesis","Exodus","Leviticus","Numbers","Deuteronomy","Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Esther","Job","Psalms","Proverbs","Ecclesiastes","Song of Solomon","Isaiah","Jeremiah","Lamentations","Ezekiel","Daniel","Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah","Haggai","Zechariah","Malachi","Matthew","Mark","Luke","John","Acts","Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians","1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon","Hebrews","James","1 Peter","2 Peter","1 John","2 John","3 John","Jude","Revelation"],"counts":[[31,25,24,26,32,22,24,22,29,32,32,20,18,24,21,16,27,33,38,18,34,24,20,67,34,35,46,22,35,43,55,32,20,31,29,43,36,30,23,23,57,38,34,34,28,34,31,22,33,26],[22,25,22,31,23,30,25,32,35,29,10,51,22,31,27,36,16,27,25,26,36,31,33,18,40,37,21,43,46,38,18,35,23,35,35,38,29,31,43,38],[17,16,17,35,19,30,38,36,24,20,47,8,59,57,33,34,16,30,37,27,24,33,44,23,55,46,34],[54,34,51,49,31,27,89,26,23,36,35,16,33,45,41,50,13,32,22,29,35,41,30,25,18,65,23,31,40,16,54,42,56,29,34,13],[46,37,29,49,33,25,26,20,29,22,32,32,18,29,23,22,20,22,21,20,23,30,25,22,19,19,26,68,29,20,30,52,29,12],[18,24,17,24,15,27,26,35,27,43,23,24,33,15,63,10,18,28,51,9,45,34,16,33],[36,23,31,24,31,40,25,35,57,18,40,15,25,20,20,31,13,31,30,48,25],[22,23,18,22],[28,36,21,22,12,21,17,22,27,27,15,25,23,52,35,23,58,30,24,42,15,23,29,22,44,25,12,25,11,31,13],[27,32,39,12,25,23,29,18,13,19,27,31,39,33,37,23,29,33,43,26,22,51,39,25],[53,46,28,34,18,38,51,66,28,29,43,33,34,31,34,34,24,46,21,43,29,53],[18,25,27,44,27,33,20,29,37,36,21,21,25,29,38,20,41,37,37,21,26,20,37,20,30],[54,55,24,43,26,81,40,40,44,14,47,40,14,17,29,43,27,17,19,8,30,19,32,31,31,32,34,21,30],[17,18,17,22,14,42,22,18,31,19,23,16,22,15,19,14,19,34,11,37,20,12,21,27,28,23,9,27,36,27,21,33,25,33,27,23],[11,70,13,24,17,22,28,36,15,44],[11,20,32,23,19,19,73,18,38,39,36,47,31],[22,23,15,17,14,14,10,17,32,3],[22,13,26,21,27,30,21,22,35,22,20,25,28,22,35,22,16,21,29,29,34,30,17,25,6,14,23,28,25,31,40,22,33,37,16,33,24,41,30,24,34,17],[6,12,8,8,12,10,17,9,20,18,7,8,6,7,5,11,15,50,14,9,13,31,6,10,22,12,14,9,11,12,24,11,22,22,28,12,40,22,13,17,13,11,5,26,17,11,9,14,20,23,19,9,6,7,23,13,11,11,17,12,8,12,11,10,13,20,7,35,36,5,24,20,28,23,10,12,20,72,13,19,16,8,18,12,13,17,7,18,52,17,16,15,5,23,11,13,12,9,9,5,8,28,22,35,45,48,43,13,31,7,10,10,9,8,18,19,2,29,176,7,8,9,4,8,5,6,5,6,8,8,3,18,3,3,21,26,9,8,24,13,10,7,12,15,21,10,20,14,9,6],[33,22,35,27,23,35,27,36,18,32,31,28,25,35,33,33,28,24,29,30,31,29,35,34,28,28,27,28,27,33,31],[18,26,22,16,20,12,29,17,18,20,10,14],[17,17,11,16,16,13,13,14],[31,22,26,6,30,13,25,22,21,34,16,6,22,32,9,14,14,7,25,6,17,25,18,23,12,21,13,29,24,33,9,20,24,17,10,22,38,22,8,31,29,25,28,28,25,13,15,22,26,11,23,15,12,17,13,12,21,14,21,22,11,12,19,12,25,24],[19,37,25,31,31,30,34,22,26,25,23,17,27,22,21,21,27,23,15,18,14,30,40,10,38,24,22,17,32,24,40,44,26,22,19,32,21,28,18,16,18,22,13,30,5,28,7,47,39,46,64,34],[22,22,66,22,22],[28,10,27,17,17,14,27,18,11,22,25,28,23,23,8,63,24,32,14,49,32,31,49,27,17,21,36,26,21,26,18,32,33,31,15,38,28,23,29,49,26,20,27,31,25,24,23,35],[21,49,30,37,31,28,28,27,27,21,45,13],[11,23,5,19,15,11,16,14,17,15,12,14,16,9],[20,32,21],[15,16,15,13,27,14,17,14,15],[21],[17,10,10,11],[16,13,12,13,15,16,20],[15,13,19],[17,20,19],[18,15,20],[15,23],[21,13,10,14,11,15,14,23,17,12,17,14,9,21],[14,17,18,6],[25,23,17,25,48,34,29,34,38,42,30,50,58,36,39,28,27,35,30,34,46,46,39,51,46,75,66,20],[45,28,35,41,43,56,37,38,50,52,33,44,37,72,47,20],[80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53],[51,25,36,54,47,71,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25],[26,47,26,37,42,15,60,40,43,48,30,25,52,28,41,40,34,28,41,38,40,30,35,27,27,32,44,31],[32,29,31,25,21,23,25,39,33,21,36,21,14,23,33,27],[31,16,23,21,13,20,40,13,27,33,34,31,13,40,58,24],[24,17,18,18,21,18,16,24,15,18,33,21,14],[24,21,29,31,26,18],[23,22,21,32,33,24],[30,30,21,23],[29,23,25,18],[10,20,13,18,28],[12,17,18],[20,15,16,16,25,21],[18,26,17,22],[16,15,15],[25],[14,18,19,16,14,20,28,13,28,39,40,29,25],[27,26,18,17,20],[25,25,22,19,14],[21,22,18],[10,29,24,21,21],[13],[14],[25],[20,29,22,11,14,17,17,13,21,11,19,17,18,20,8,21,18,24,21,15,27,21]]};
const VERS = ["NIV","ESV","AMP"];
const VERS_NAME = {NIV:"New International Version", ESV:"English Standard Version", AMP:"Amplified Bible"};
let scripOpen = false, scripRes = null, scripBusy = false, scripPasting = null, scripPasteText = "", scripQ = "";
let bibleVer = VERS.includes(lsGet("cp.ver")) ? lsGet("cp.ver") : "NIV";
let scripPray = null;   // {ref, ver, text, busy}: praying a verse back to God
const PRAY_EXAMPLE_VERSE = "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap. For with the measure you use, it will be measured to you.";
const PRAY_EXAMPLE = "May I give generously Lord, as You give to me. A good measure, pressed down, shaken together, and running over, may it be POURED into my lap. For by the measure I use, may it be measured to me by You.";
function prayVersePrompt(v){
  return `Turn a Bible verse into a short first-person prayer, prayed back to God. This is the author's practice of praying Scripture.
Stay very close to the verse's own words and their order. Keep its key phrases, and turn them into the author's prayer: "May I…", "may it be…", "You…", "Lord, …". Do not add new ideas or promises the verse does not make. Keep it about as long as the verse, or a little longer.
Capitalize every pronoun for God (You, Your, He, His). Never use dashes; use commas and semicolons. The author sometimes writes one word in capitals for emphasis, as in the example; you may do that once at most.
Here is the author's own example, to follow closely in style:
VERSE (Luke 6:38): "${PRAY_EXAMPLE_VERSE}"
PRAYER: ${PRAY_EXAMPLE}

Now do the same for this verse.
VERSE (${v.ref}, ${v.ver}): "${v.text}"
Return only the prayer text. No quotation marks, no reference, no notes.`;
}
async function draftVersePrayer(){
  if(!scripPray || !sampleNs || scripPray.busy) return;
  const cur = (($("#scripPrayText")||{}).value || "").trim();
  scripPray.text = cur;
  const mine = !!cur;
  if(mine) suggestion = {targetId:"scripPrayText", text:"", busy:true, done:t => { if(scripPray) scripPray.text = t; }};
  scripPray.busy = true; refreshScrip();
  const finish = t => { if(mine){ if(suggestion){ suggestion.text = t; suggestion.busy = false; } } else if(scripPray) scripPray.text = t; };
  try {
    const r = await sampleNs(prayVersePrompt(scripPray), {cache:false, onText:({text}) => {
      if(mine){ if(suggestion){ suggestion.text = cleanDashes(text); updateSugText(); } } else { const t = $("#scripPrayText"); if(t) t.value = cleanDashes(text); } }});
    finish(cleanDashes(r.text || "").trim());
  } catch(e){
    if(e && e.code === "not_granted") sampleNs = null;
    if(e && e.text) finish(cleanDashes(e.text).trim()); else if(mine) suggestion = null;
    toast("The suggestion could not be finished. Your own words are what matter most.");
  } finally { if(scripPray) scripPray.busy = false; refreshScrip(); }
}
function prayBox(ref, ver){
  if(!scripPray || scripPray.ref !== ref || scripPray.ver !== ver) return "";
  return `<div class="stack praybox" style="gap:8px;margin-top:8px">
    <div class="label">Praying Scripture</div>
    <p class="note" style="margin:0">Pray it back to God in your own words. Keep the verse's words and make them yours: “May I…”, “may it be…”.</p>
    <textarea id="scripPrayText" class="draft" style="min-height:120px" placeholder="May I…">${esc(scripPray.text)}</textarea>
    <label class="toggle"><input type="checkbox" id="prayIncl" ${scripPray.incl === false ? "" : "checked"}> Put the verse above my prayer</label>
    <div class="row" style="gap:6px"><button class="btn small primary" data-act="pray-add" ${scripPray.busy?"disabled":""}>Add to my prayer</button>${sampleNs ? `<button class="btn small" data-act="pray-again" ${scripPray.busy?"disabled":""}>${scripPray.busy ? "Claude is writing…" : "Get help from Claude"}</button>` : ``}<button class="btn small link" data-act="pray-cancel">Cancel</button></div>
  </div>`;
}
function openPray(ref, ver, text){
  scripPray = {ref, ver, verse:text, text:"", busy:false, incl:true};
  scripPasting = null; suggestion = null; refreshScrip();
  setTimeout(() => $("#scripPrayText")?.focus(), 0);
}
const bgLink = (ref, v) => "https://www.biblegateway.com/passage/?search="+encodeURIComponent(ref)+"&version="+v;
const dispRef = r => r.replace(/^Psalms (\d)/, "Psalm $1");
const nb = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const ALIAS = {gen:"Genesis",ge:"Genesis",gn:"Genesis",ex:"Exodus",exo:"Exodus",exod:"Exodus",lev:"Leviticus",lv:"Leviticus",num:"Numbers",nm:"Numbers",deut:"Deuteronomy",dt:"Deuteronomy",josh:"Joshua",jos:"Joshua",judg:"Judges",jdg:"Judges",ru:"Ruth",rth:"Ruth","1sam":"1 Samuel","1sa":"1 Samuel","2sam":"2 Samuel","2sa":"2 Samuel","1kgs":"1 Kings","1ki":"1 Kings","2kgs":"2 Kings","2ki":"2 Kings","1chr":"1 Chronicles","1ch":"1 Chronicles","2chr":"2 Chronicles","2ch":"2 Chronicles",ezr:"Ezra",neh:"Nehemiah",est:"Esther",esth:"Esther",jb:"Job",ps:"Psalms",psa:"Psalms",psalm:"Psalms",pss:"Psalms",prov:"Proverbs",pr:"Proverbs",prv:"Proverbs",eccl:"Ecclesiastes",ecc:"Ecclesiastes",eccles:"Ecclesiastes",song:"Song of Solomon",sos:"Song of Solomon",songofsongs:"Song of Solomon",ss:"Song of Solomon",isa:"Isaiah",is:"Isaiah",jer:"Jeremiah",je:"Jeremiah",lam:"Lamentations",ezek:"Ezekiel",eze:"Ezekiel",ezk:"Ezekiel",dan:"Daniel",dn:"Daniel",hos:"Hosea",jl:"Joel",am:"Amos",obad:"Obadiah",ob:"Obadiah",jon:"Jonah",jnh:"Jonah",mic:"Micah",nah:"Nahum",hab:"Habakkuk",zeph:"Zephaniah",zep:"Zephaniah",hag:"Haggai",zech:"Zechariah",zec:"Zechariah",mal:"Malachi",matt:"Matthew",mt:"Matthew",mk:"Mark",mrk:"Mark",mar:"Mark",lk:"Luke",luk:"Luke",jn:"John",jhn:"John",joh:"John",ac:"Acts",rom:"Romans",ro:"Romans",rm:"Romans","1cor":"1 Corinthians","1co":"1 Corinthians","2cor":"2 Corinthians","2co":"2 Corinthians",gal:"Galatians",ga:"Galatians",eph:"Ephesians",phil:"Philippians",php:"Philippians",col:"Colossians","1thess":"1 Thessalonians","1th":"1 Thessalonians","2thess":"2 Thessalonians","2th":"2 Thessalonians","1tim":"1 Timothy","1ti":"1 Timothy","2tim":"2 Timothy","2ti":"2 Timothy",tit:"Titus",phlm:"Philemon",philem:"Philemon",phm:"Philemon",heb:"Hebrews",jas:"James",jm:"James","1pet":"1 Peter","1pe":"1 Peter","1pt":"1 Peter","2pet":"2 Peter","2pe":"2 Peter","2pt":"2 Peter","1jn":"1 John","1jo":"1 John","2jn":"2 John","2jo":"2 John","3jn":"3 John","3jo":"3 John",jud:"Jude",jd:"Jude",rev:"Revelation",re:"Revelation",rv:"Revelation",revelations:"Revelation"};
function findBook(raw){
  const s = raw.trim().toLowerCase().replace(/^(first|1st|i)\s+/, "1").replace(/^(second|2nd|ii)\s+/, "2").replace(/^(third|3rd|iii)\s+/, "3");
  const n = nb(s); if(!n) return -1;
  let i = VC.books.findIndex(b => nb(b) === n); if(i >= 0) return i;
  if(ALIAS[n]) return VC.books.indexOf(ALIAS[n]);
  if(n.length >= 3){ i = VC.books.findIndex(b => nb(b).startsWith(n)); if(i >= 0) return i; }
  return -1;
}
function parseRef(q){
  const m = q.trim().replace(/[–—]/g, "-").match(/^(.*?[a-z].*?)\s*(\d+)(?:(?:\s*[:.]\s*|\s+)(\d+)(?:\s*-\s*(\d+)(?:\s*[:.]\s*(\d+))?)?)?\s*$/i);
  if(!m) return null;
  const bi = findBook(m[1]); if(bi < 0) return null;
  const book = VC.books[bi], counts = VC.counts[bi];
  let c = +m[2], v1 = m[3] ? +m[3] : null, c2 = null, v2 = null;
  if(m[5]){ c2 = +m[4]; v2 = +m[5]; } else if(m[4]) v2 = +m[4];
  if(counts.length === 1 && !v1){ v1 = c; c = 1; }
  if(c < 1 || c > counts.length) return {error: dispRef(book)+" has "+counts.length+" "+(counts.length===1?"chapter":"chapters")+"."};
  if(v1 && (v1 < 1 || v1 > counts[c-1])) return {error: dispRef(book+" "+c)+" has "+counts[c-1]+" verses."};
  if(c2 && (c2 < c || c2 > counts.length || v2 < 1 || v2 > counts[c2-1])) return {error:"That passage runs past the end of the book. Check the numbers."};
  if(!c2 && v2 && (v2 < v1 || v2 > counts[c-1])) return {error: dispRef(book+" "+c)+" has "+counts[c-1]+" verses."};
  const name = book === "Psalms" ? "Psalm" : book;
  return {ref: name+" "+c+(v1 ? ":"+v1 : "")+(c2 ? "-"+c2+":"+v2 : (v2 && v2 !== v1 ? "-"+v2 : ""))};
}
const TOPIC_WORDS = {anxiety:"Fear and worry",anxious:"Fear and worry",worry:"Fear and worry",fear:"Fear and worry",afraid:"Fear and worry",sick:"Healing",illness:"Healing",health:"Healing",heal:"Healing",money:"Provision",finances:"Provision",needs:"Provision",job:"Work and purpose",work:"Work and purpose",calling:"Work and purpose",grief:"Grief and comfort",loss:"Grief and comfort",death:"Grief and comfort",comfort:"Grief and comfort",mourning:"Grief and comfort",safety:"Protection",protect:"Protection",trust:"Faith and trust",faith:"Faith and trust",gratitude:"Thanksgiving",thanks:"Thanksgiving",grateful:"Thanksgiving",restore:"Restoration",love:"God's love",tired:"Rest",weary:"Rest",sleep:"Rest",kids:"Family and children",children:"Family and children",family:"Family and children",wedding:"Marriage",husband:"Marriage",wife:"Marriage",presence:"God's presence",alone:"God's presence",lonely:"God's presence",new:"Renewal",patience:"Waiting on God",waiting:"Waiting on God",timing:"Waiting on God",blessing:"Abundance and blessing",abundance:"Abundance and blessing",enemy:"Deliverance",battle:"Deliverance",praise:"Worship and praise",worship:"Worship and praise",unity:"Unity, two or more",together:"Unity, two or more",agreement:"Unity, two or more",wisdom:"Guidance and wisdom",guidance:"Guidance and wisdom",direction:"Guidance and wisdom",decision:"Guidance and wisdom",strength:"Strength",weak:"Strength",peace:"Peace",hope:"Hope",forgive:"Forgiveness",forgiveness:"Forgiveness",saved:"Salvation",salvation:"Salvation",prayer:"Prayer",pray:"Prayer"};
function matchTopic(q){
  const n = q.trim().toLowerCase(); if(!n) return null;
  const k = Object.keys(TOPICS).find(t => t.toLowerCase() === n || t.toLowerCase().includes(n));
  if(k) return k;
  for(const w of n.split(/[^a-z']+/)){ if(TOPIC_WORDS[w]) return TOPIC_WORDS[w]; if(w.endsWith("s") && TOPIC_WORDS[w.slice(0,-1)]) return TOPIC_WORDS[w.slice(0,-1)]; }
  return null;
}
const savedVerse = ref => { const all = (state.verses||[]).filter(v => v.ref === ref); return all.find(v => v.ver === bibleVer) || all[0] || null; };
function cleanPasted(t){
  return String(t||"").split(/\n/).filter(l => !/(New International Version|English Standard Version|Amplified Bible|Copyright|©|All rights reserved|Holy Bible|Read full chapter|Cross references|Footnotes)/i.test(l))
    .join(" ").replace(/\[[a-z]{1,2}\]/g, "").replace(/\(\s*[A-Z]{1,2}\s*\)/g, "").replace(/(^|\s)\d{1,3}(?=\s*[A-Za-z“"‘'])/g, "$1").replace(/\s+/g, " ").trim();
}
function runScripture(q){
  scripQ = q; scripPasting = null; scripPasteText = ""; scripPray = null;
  const t = q.trim();
  if(!t){ scripRes = null; return; }
  const parts = t.split(/\s*;\s*/).filter(Boolean);
  const refs = parts.map(parseRef);
  if(refs.length && refs.every(Boolean)){
    const err = refs.find(r => r.error);
    scripRes = err ? {kind:"error", msg:err.error} : {kind:"refs", items:refs.map(r => ({ref:r.ref}))};
    return;
  }
  const topic = matchTopic(t);
  if(topic){ scripRes = {kind:"topic", title:topic, items:TOPICS[topic].map(([ref,sum]) => ({ref:dispRef(ref), sum}))}; return; }
  scripRes = {kind:"none", q:t};
}
async function askVerses(q){
  if(!sampleNs || scripBusy) return;
  scripBusy = true; refreshScrip();
  try {
    const r = await sampleNs.json(`List 6 to 8 Bible passages that speak most directly to this topic or need: "${q}".
Use each passage faithfully to its context; do not choose a verse that promises something its context does not.
For each, give a plain-words summary in your own words of about 12 words. Do not quote any Bible translation. Never use dashes.
Reply with only a JSON array: [{"ref":"Book chapter:verse or chapter:verse-verse","sum":"summary"}]`, {cache:false});
    const items = (Array.isArray(r) ? r : []).map(x => { const p = x && x.ref ? parseRef(String(x.ref)) : null; return p && p.ref ? {ref:p.ref, sum:String(x.sum||"").replace(/\s*[–—]\s*/g, ", ")} : null; }).filter(Boolean).slice(0, 8);
    scripRes = items.length ? {kind:"ask", title:q, items} : {kind:"error", msg:"No passages came back. Try different words."};
  } catch(e){
    if(e && e.code === "not_granted") sampleNs = null;
    scripRes = {kind:"error", msg:"Finding verses did not work just now. Try a topic below."};
  } finally { scripBusy = false; refreshScrip(); }
}
function verseCard(it, i){
  const saved = savedVerse(it.ref);
  return `<div class="vcard">
    <div class="row" style="justify-content:space-between"><span class="ref">${esc(it.ref)}</span><span class="row" style="gap:10px">${VERS.map(v => `<a href="${esc(bgLink(it.ref, v))}" target="_blank" rel="noopener">${v}</a>`).join("")}</span></div>
    ${saved ? `<q>${esc(saved.text)}</q><span class="why">${esc(saved.ver)}, from my verses</span>` : it.sum ? `<span class="sumtext">${esc(it.sum)}</span>` : `<span class="why">Tap NIV, ESV, or AMP to read it.</span>`}
    ${scripPasting === i ? `<div class="stack" style="gap:8px;margin-top:6px">
        <div class="row" style="gap:8px"><label class="note" for="scripVer">I copied it from</label><select id="scripVer" style="width:auto">${VERS.map(v => `<option ${v===bibleVer?"selected":""}>${v}</option>`).join("")}</select></div>
        <textarea id="scripPaste" style="min-height:70px" placeholder="Open ${esc(bibleVer)} above, copy the verse, and paste it here.">${esc(scripPasteText)}</textarea>
        <div class="row" style="gap:6px"><button class="btn small primary" data-act="scrip-add-words" data-id="${i}">Add with these words</button><button class="btn small gold" data-act="scrip-pray-words" data-id="${i}">Pray this verse</button><button class="btn small" data-act="scrip-add-ref" data-id="${i}">Add the reference only</button><button class="btn small link" data-act="scrip-cancel">Cancel</button></div>
      </div>`
      : `<div class="row" style="gap:6px;margin-top:4px"><button class="btn small" data-act="scrip-add" data-id="${i}">Add to my prayer</button>${saved ? `<button class="btn small gold" data-act="scrip-pray" data-ref="${esc(it.ref)}" data-ver="${esc(saved.ver)}">Pray this verse</button><button class="btn small link" data-act="scrip-repaste" data-id="${i}">Paste a different translation</button>` : ``}</div>`}
    ${saved ? prayBox(it.ref, saved.ver) : ``}
  </div>`;
}
function scripOutHTML(){
  if(scripBusy) return `<p class="note">Finding passages…</p>`;
  if(!scripRes) return "";
  if(scripRes.kind === "error") return `<p class="note">${esc(scripRes.msg)}</p>`;
  if(scripRes.kind === "none") return `<div class="stack" style="gap:8px"><p class="note" style="margin:0">That is not a reference or one of the topics below.</p>${sampleNs ? `<div><button class="btn small gold" data-act="scrip-ask">Find verses about “${esc(scripRes.q)}”</button></div>` : ``}</div>`;
  if(scripRes.kind === "lib"){
    const lib = (state.verses||[]).slice().reverse();
    return lib.length ? `<div class="verses">${lib.map((v,i) => `<div class="vcard"><div class="row" style="justify-content:space-between"><span class="ref">${esc(v.ref)}</span><span class="why">${esc(v.ver)}</span></div><q>${esc(v.text)}</q>
      ${prayBox(v.ref, v.ver)}
      <div class="row" style="gap:6px"><button class="btn small" data-act="lib-add" data-id="${i}">Add to my prayer</button><button class="btn small gold" data-act="scrip-pray" data-ref="${esc(v.ref)}" data-ver="${esc(v.ver)}">Pray this verse</button>${confirmDel==="v"+i ? `<span class="note">Remove from my verses?</span><button class="btn small" data-act="lib-del-yes" data-id="${i}">Remove</button><button class="btn small" data-act="cancel">Keep</button>` : `<button class="btn small link" data-act="lib-del" data-id="${i}">Remove</button>`}</div></div>`).join("")}</div>`
      : `<p class="note">Verses you paste are saved here, so their wording is ready the next time.</p>`;
  }
  const head = scripRes.kind === "topic" || scripRes.kind === "ask" ? `<div class="label">${esc(scripRes.title)}</div>` : ``;
  return `${head}<div class="verses">${scripRes.items.map(verseCard).join("")}</div>`;
}
function refreshScrip(){ const o = $("#scripOut"); if(o){ o.innerHTML = scripOutHTML(); writingAids(o); placeSuggestion(); } }
function scripPanel(){
  const libN = (state.verses||[]).length;
  return `<div class="panel stack scrip">
    <div class="row" style="justify-content:space-between"><div class="label">Scripture</div><button class="btn small link" data-act="scrip-lib">My verses (${libN})</button></div>
    <div class="row" style="flex-wrap:nowrap"><input type="text" id="scripQ" value="${esc(scripQ)}" placeholder="John 3:16, Psalm 23, or a topic like peace" aria-label="Find a verse or topic"><button class="btn primary" data-act="scrip-go">Find</button></div>
    <details id="scripTopics" ${scripRes ? "" : "open"}><summary>Topics</summary><div class="topics" style="margin-top:8px">${Object.keys(TOPICS).map(t => `<button class="chip" data-act="scrip-topic" data-id="${esc(t)}">${esc(t)}</button>`).join("")}</div></details>
    <div id="scripOut" class="stack">${scripOutHTML()}</div>
    <p class="note" style="margin:0">NIV, ESV, and AMP open on Bible Gateway. These translations are copyrighted, so the app keeps only the verses you paste, privately, in My verses.</p>
  </div>`;
}
function addVerseToJournal(ref, ver, text){
  insertIntoJournal(text ? "“"+text+"” ("+ref+", "+ver+")" : "("+ref+")");
  toast(ref+" added to your prayer");
}
document.addEventListener("input", e => {
  if(e.target.id === "scripPaste") scripPasteText = e.target.value;
  if(e.target.id === "scripQ") scripQ = e.target.value;
  if(e.target.id === "scripPrayText" && scripPray) scripPray.text = e.target.value;
});
document.addEventListener("change", e => { if(e.target.id === "prayIncl" && scripPray) scripPray.incl = e.target.checked; if(e.target.id === "scripVer"){ bibleVer = e.target.value; lsSet("cp.ver", bibleVer); const t = $("#scripPaste"); if(t) t.placeholder = "Open "+bibleVer+" above, copy the verse, and paste it here."; } });
document.addEventListener("keydown", e => { if(e.key === "Enter" && e.target.id === "scripQ"){ e.preventDefault(); runScripture(e.target.value); refreshScrip(); } });
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if(!b) return;
  const act = b.dataset.act, id = b.dataset.id;
  const items = scripRes && scripRes.items;
  switch(act){
    case "j-scrip": scripOpen = !scripOpen; if(scripOpen) showInsert = false; return renderKeep();
    case "scrip-go": runScripture(($("#scripQ")||{}).value || ""); return refreshScrip();
    case "scrip-topic": { const q = $("#scripQ"); if(q) q.value = id; runScripture(id); const d = $("#scripTopics"); if(d) d.open = false; return refreshScrip(); }
    case "scrip-ask": return askVerses(scripRes.q);
    case "scrip-lib": scripRes = {kind:"lib"}; scripPasting = null; return refreshScrip();
    case "scrip-add": { const it = items && items[+id]; if(!it) return; const s = savedVerse(it.ref);
      if(s) return addVerseToJournal(it.ref, s.ver, s.text);
      scripPasting = +id; scripPasteText = ""; refreshScrip(); setTimeout(() => $("#scripPaste")?.focus(), 0); return; }
    case "scrip-repaste": scripPasting = +id; scripPasteText = ""; refreshScrip(); setTimeout(() => $("#scripPaste")?.focus(), 0); return;
    case "scrip-cancel": scripPasting = null; return refreshScrip();
    case "scrip-add-ref": { const it = items && items[+id]; if(!it) return; scripPasting = null; refreshScrip(); return addVerseToJournal(it.ref); }
    case "scrip-add-words": { const it = items && items[+id]; if(!it) return;
      const text = cleanPasted(scripPasteText);
      if(!text){ toast("Paste the verse first, or add the reference only."); return; }
      const ver = ($("#scripVer")||{}).value || bibleVer;
      state.verses = (state.verses||[]).filter(v => !(v.ref === it.ref && v.ver === ver));
      state.verses.push({ref:it.ref, ver, text, added:today()}); markDirty("state");
      scripPasting = null; scripPasteText = ""; refreshScrip();
      const libBtn = document.querySelector('[data-act="scrip-lib"]'); if(libBtn) libBtn.textContent = "My verses ("+state.verses.length+")";
      return addVerseToJournal(it.ref, ver, text); }
    case "scrip-pray": { const v = (state.verses||[]).find(x => x.ref === b.dataset.ref && x.ver === b.dataset.ver); if(v) openPray(v.ref, v.ver, v.text); return; }
    case "scrip-pray-words": { const it = items && items[+id]; if(!it) return;
      const text = cleanPasted(scripPasteText); if(!text){ toast("Paste the verse first."); return; }
      const ver = ($("#scripVer")||{}).value || bibleVer;
      state.verses = (state.verses||[]).filter(v => !(v.ref === it.ref && v.ver === ver));
      state.verses.push({ref:it.ref, ver, text, added:today()}); markDirty("state");
      scripPasteText = ""; return openPray(it.ref, ver, text); }
    case "pray-again": return draftVersePrayer();
    case "pray-cancel": scripPray = null; suggestion = null; return refreshScrip();
    case "pray-add": { if(!scripPray) return; suggestion = null;
      const prayer = (($("#scripPrayText")||{}).value || scripPray.text || "").trim();
      if(!prayer){ toast("Write your prayer first."); return; }
      const incl = ($("#prayIncl")||{}).checked !== false;
      insertIntoJournal((incl ? "\u201C"+scripPray.verse+"\u201D ("+scripPray.ref+", "+scripPray.ver+")\n\n" : "") + prayer + "\n\nBased on " + scripPray.ref);
      toast("Your prayer from "+scripPray.ref+" is in today's entry"); scripPray = null; return refreshScrip(); }
    case "lib-add": { const lib = (state.verses||[]).slice().reverse(); const v = lib[+id]; if(v) addVerseToJournal(v.ref, v.ver, v.text); return; }
    case "lib-del": confirmDel = "v"+id; return refreshScrip();
    case "lib-del-yes": { const lib = (state.verses||[]).slice().reverse(); const v = lib[+id]; if(v){ state.verses = state.verses.filter(x => x !== v); markDirty("state"); } confirmDel = null; return refreshScrip(); }
  }
});


/* ---------- Smart typing: your own typo list, learned over time, fixed as you type ---------- */
const COMMON_TYPOS = {teh:"the",hte:"the",adn:"and",nad:"and",taht:"that",thta:"that",jsut:"just",wiht:"with",yuo:"you",yoru:"your",thier:"their",recieve:"receive",beleive:"believe",freind:"friend",becuase:"because",beacuse:"because",prayre:"prayer",preyer:"prayer",lrod:"Lord",lrd:"Lord",godd:"God",jeuss:"Jesus",jesu:"Jesus",holyspirit:"Holy Spirit",thnak:"thank",thnaks:"thanks",tahnk:"thank",knwo:"know",konw:"know",waht:"what",wnat:"want",ot:"to",fo:"of",form:"form",becasue:"because",alwasy:"always",evry:"every",everythign:"everything",somethign:"something",nothign:"nothing",pleae:"please",untill:"until",occured:"occurred",seperate:"separate",definately:"definitely",tommorow:"tomorrow",tomorow:"tomorrow",accross:"across",wierd:"weird",greatful:"grateful",gratefull:"grateful",faithfull:"faithful",peacefull:"peaceful",blesssing:"blessing",blesing:"blessing",heavn:"heaven",heaev:"heaven",mercey:"mercy",lvoe:"love",loev:"love"};
delete COMMON_TYPOS.form;   // a real word, never "fixed"
let lastFix = null, typoCheck = null, showTypos = false;
function typoFor(word){
  const low = word.toLowerCase();
  if((state.typoIgnore||[]).includes(low)) return null;
  const mine = state.typos || {};
  let right = mine[low] ?? COMMON_TYPOS[low];
  if(right == null){
    if(/^[A-Z]{2}[a-z]{1,}$/.test(word)) return word[0] + word.slice(1).toLowerCase();   // FOr, LOrd
    return null;
  }
  if(word.length > 1 && word === word.toUpperCase()) return right.toUpperCase();
  if(word[0] === word[0].toUpperCase()) return right[0].toUpperCase() + right.slice(1);
  return right;
}
const typoBox = t => t && t.tagName === "TEXTAREA" && t.id !== "scripPaste" && !t.closest("#aloud");
document.addEventListener("input", e => {
  const t = e.target;
  if(!typoBox(t) || !e.isTrusted) return;
  const typedBreak = (e.inputType === "insertText" && /^[\s.,;:!?)”"]$/.test(e.data || "")) || e.inputType === "insertLineBreak" || e.inputType === "insertParagraph";
  lastFix = null;
  if(!typedBreak) return;
  const pos = t.selectionStart, before = t.value.slice(0, pos);
  const m = before.match(/([A-Za-z']+)([\s.,;:!?)”"])$/);
  if(!m) return;
  const word = m[1], fix = typoFor(word);
  if(!fix || fix === word) return;
  const start = pos - m[0].length;
  t.value = t.value.slice(0, start) + fix + m[2] + t.value.slice(pos);
  const np = start + fix.length + 1;
  t.setSelectionRange(np, np);
  lastFix = {el:t, start, word, fix, delim:m[2], pos:np};
}, true);   // capture: runs before saving, so the corrected words are what gets saved
document.addEventListener("keydown", e => {
  const t = e.target;
  if(e.key !== "Backspace" || !lastFix || lastFix.el !== t || t.selectionStart !== lastFix.pos || t.selectionEnd !== lastFix.pos) { if(e.key !== "Shift") lastFix = e.key === "Backspace" ? null : lastFix; return; }
  e.preventDefault();
  const f = lastFix; lastFix = null;
  t.value = t.value.slice(0, f.start) + f.word + f.delim + t.value.slice(f.pos);
  const np = f.start + f.word.length + 1; t.setSelectionRange(np, np);
  state.typoIgnore = Array.from(new Set((state.typoIgnore||[]).concat(f.word.toLowerCase())));
  if(state.typos) delete state.typos[f.word.toLowerCase()];
  markDirty("state");
  t.dispatchEvent(new Event("input", {bubbles:true}));
  toast("Kept “"+f.word+"”. It won't be changed again.");
});
async function checkTyping(){
  const ta = $("#jtext"); if(!ta || !sampleNs) return;
  const text = ta.value.trim(); if(!text){ toast("Write your prayer first."); return; }
  typoCheck = {busy:true, items:[]}; renderKeep();
  try {
    const r = await sampleNs.json(`Find only clear typing mistakes in this prayer journal entry: misspelled words, swapped or doubled or missing letters, accidental capitals like "FOr", words run together.
Do NOT change wording, grammar, style, or punctuation, and do not touch anything inside quotation marks (those are Scripture).
The author capitalizes pronouns for God on purpose (You, Your, He, His, Him), and writes some whole words in capitals for emphasis (ALL, POURED). Never change those.
Reply with only a JSON array, empty if there are none: [{"wrong":"the exact text as typed","right":"the correction"}]

ENTRY:
${text}`, {cache:false});
    const seen = new Set();
    const items = (Array.isArray(r) ? r : []).filter(x => x && typeof x.wrong === "string" && typeof x.right === "string" && x.wrong.trim() && x.wrong !== x.right && text.includes(x.wrong) && (x.wrong.toLowerCase() !== x.right.toLowerCase() || /^[A-Z]{2}[a-z]+$/.test(x.wrong)))
      .filter(x => !seen.has(x.wrong) && seen.add(x.wrong)).slice(0, 30).map(x => ({wrong:x.wrong, right:x.right.replace(/[–—]/g, ","), on:true, remember:/^[A-Za-z']+$/.test(x.wrong) && /^[A-Za-z' ]+$/.test(x.right)}));
    typoCheck = {busy:false, items};
  } catch(e){
    if(e && e.code === "not_granted") sampleNs = null;
    typoCheck = null; toast("Checking did not work just now. Try again later.");
  }
  renderKeep();
}
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function applyTypoFixes(){
  const ta = $("#jtext"); if(!ta || !typoCheck) return;
  let v = ta.value, n = 0;
  for(const it of typoCheck.items){
    if(!it.on) continue;
    const re = new RegExp("(^|[^A-Za-z'])"+reEsc(it.wrong)+"(?![A-Za-z'])", "g");
    v = v.replace(re, (all, pre) => { n++; return pre + it.right; });
    if(it.remember){ state.typos = state.typos || {}; state.typos[it.wrong.toLowerCase()] = it.right.toLowerCase() === it.right ? it.right : it.right; state.typoIgnore = (state.typoIgnore||[]).filter(w => w !== it.wrong.toLowerCase()); }
  }
  ta.value = v; journalTyped(v); markDirty("state");
  typoCheck = null; renderKeep();
  toast(n ? "Fixed "+n+" "+(n===1?"typo":"typos")+"." : "Nothing to change.");
}
function typoPanels(){
  let html = "";
  if(typoCheck){
    html += typoCheck.busy ? `<p class="note" style="margin:0">Checking your typing…</p>`
      : !typoCheck.items.length ? `<div class="banner"><span>No typos found. Your words are just as you meant them.</span><button class="btn small" data-act="typo-close">Close</button></div>`
      : `<div class="panel stack"><div class="label">Typos found</div>
        ${typoCheck.items.map((it,i) => `<div class="typo-row"><label class="toggle"><input type="checkbox" data-typo-on="${i}" ${it.on?"checked":""}> <s>${esc(it.wrong)}</s> <span aria-hidden="true">to</span> <b>${esc(it.right)}</b></label>
          ${/^[A-Za-z']+$/.test(it.wrong) ? `<label class="toggle note"><input type="checkbox" data-typo-rem="${i}" ${it.remember?"checked":""}> Fix this as I type from now on</label>` : ``}</div>`).join("")}
        <div class="row"><button class="btn primary small" data-act="typo-apply">Fix the checked ones</button><button class="btn small" data-act="typo-close">Cancel</button></div></div>`;
  }
  if(showTypos){
    const mine = Object.entries(state.typos || {});
    html += `<div class="panel stack"><div class="row" style="justify-content:space-between"><div class="label">My typo fixes</div><button class="btn small link" data-act="typo-list">Close</button></div>
      <p class="note" style="margin:0">These are fixed the moment you finish the word. Common slips like teh and adn are fixed too.</p>
      ${mine.length ? mine.map(([w,r]) => `<div class="typo-row row" style="justify-content:space-between"><span><s>${esc(w)}</s> to <b>${esc(r)}</b></span><button class="btn small link" data-act="typo-del" data-id="${esc(w)}">Remove</button></div>`).join("") : `<p class="note" style="margin:0">None yet. Add one below, or tap Check my typing.</p>`}
      <div class="row" style="flex-wrap:nowrap;gap:6px"><input type="text" id="typoWrong" placeholder="I type" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="The typo I make"><input type="text" id="typoRight" placeholder="I mean" aria-label="The word I mean"><button class="btn small" data-act="typo-add">Add</button></div></div>`;
  }
  return html;
}
document.addEventListener("change", e => {
  const t = e.target;
  if(t.dataset.typoOn != null && typoCheck) typoCheck.items[+t.dataset.typoOn].on = t.checked;
  if(t.dataset.typoRem != null && typoCheck) typoCheck.items[+t.dataset.typoRem].remember = t.checked;
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if(!b) return;
  switch(b.dataset.act){
    case "typo-check": return checkTyping();
    case "typo-apply": return applyTypoFixes();
    case "typo-close": typoCheck = null; return renderKeep();
    case "typo-list": showTypos = !showTypos; return renderKeep();
    case "typo-del": if(state.typos) delete state.typos[b.dataset.id]; markDirty("state"); return renderKeep();
    case "typo-add": { const w = ($("#typoWrong")||{}).value?.trim().toLowerCase(), r = ($("#typoRight")||{}).value?.trim();
      if(!w || !r || !/^[a-z']+$/.test(w)){ toast("Type the typo as one word, and the word you mean."); return; }
      state.typos = state.typos || {}; state.typos[w] = r; state.typoIgnore = (state.typoIgnore||[]).filter(x => x !== w); markDirty("state"); toast("“"+w+"” will now become “"+r+"” as you type."); return renderKeep(); }
  }
});

/* ---------- asking Claude to draft ---------- */
let drafting = false, draftAbort = null;
/* Claude's help never overwrites your own words: if you have written anything, its draft appears as a suggestion beside yours. */
let suggestion = null;   // {targetId, text, busy, done}
function placeSuggestion(){
  document.querySelectorAll(".suggest").forEach(n => n.remove());
  if(!suggestion) return;
  const ta = document.getElementById(suggestion.targetId); if(!ta) return;
  ta.insertAdjacentHTML("afterend", `<div class="suggest stack"><div class="row" style="justify-content:space-between"><div class="label">Claude's suggestion</div>${suggestion.busy ? `<span class="note">Writing…</span>` : ``}</div>
    <p class="note" style="margin:0">Your words above are untouched. Use any of this, or none of it.</p>
    <div class="sugtext">${esc(suggestion.text)}</div>
    ${suggestion.busy ? `` : `<div class="row" style="gap:6px"><button class="btn small" data-act="sug-append">Add below mine</button><button class="btn small" data-act="sug-replace">Replace mine</button><button class="btn small link" data-act="sug-dismiss">Dismiss</button></div>`}</div>`);
}
const updateSugText = () => { const n = document.querySelector(".suggest .sugtext"); if(n && suggestion) n.textContent = suggestion.text; };
async function askClaude(input, targetId, done, tag){
  if(!sampleNs || drafting) return;
  const el0 = document.getElementById(targetId), mine = !!(el0 && el0.value.trim());
  if(mine) suggestion = {targetId, text:"", busy:true, done};
  drafting = tag || true; draftAbort = new AbortController(); renderKeep();
  const finish = t => { if(mine){ if(suggestion){ suggestion.text = t; suggestion.busy = false; } } else done(t); };
  try {
    const r = await sampleNs(input, {signal:draftAbort.signal, cache:false, onText:({text}) => {
      if(mine){ if(suggestion){ suggestion.text = cleanDashes(text); updateSugText(); } }
      else { const el = document.getElementById(targetId); if(el) el.value = cleanDashes(text); } }});
    finish(cleanDashes(r.text || "").trim());
  } catch(e){
    if(e && e.code === "not_granted"){ sampleNs = null; toast("Help from Claude is turned off. Your own words are what matter most."); }
    else if(e && e.code === "rate_limited") toast("Too many requests at once. Wait a minute and try again.");
    else if(!(e && e.name === "AbortError")) toast("The suggestion could not be finished. Try again.");
    if(e && e.text) finish(cleanDashes(e.text).trim()); else if(mine) suggestion = null;
  } finally { drafting = false; draftAbort = null; keepCurrentDraft(); renderKeep(); }
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if(!b || !suggestion) return;
  const a = b.dataset.act;
  if(a !== "sug-replace" && a !== "sug-append" && a !== "sug-dismiss") return;
  const s = suggestion; suggestion = null;
  if(a === "sug-dismiss"){ placeSuggestion(); return; }
  const ta = document.getElementById(s.targetId), cur = ta ? ta.value.trim() : "";
  s.done(a === "sug-replace" || !cur ? s.text : cur + "\n\n" + s.text);
  keepCurrentDraft(); renderKeep();
});
async function askScripture(){
  if(!sampleNs || drafting) return;
  drafting = true; draftAbort = new AbortController(); renderKeep();
  try {
    const r = await sampleNs.json(scripturePrompt(od), {signal:draftAbort.signal, cache:false});
    const verses = Array.isArray(r && r.verses) ? r.verses.filter(v => v && v.ref && v.text).slice(0,5).map(v => ({ref:String(v.ref), text:cleanDashes(String(v.text)), paraphrase:!!v.paraphrase, why:cleanDashes(String(v.why||""))})) : [];
    const prayer = r && typeof r.prayer === "string" ? cleanDashes(r.prayer).trim() : "";
    if(!prayer){ toast("The draft could not be finished. Try again."); return; }
    od.verses = verses;
    const cur = ($("#od-text")||{}).value || od.text || "";
    if(cur.trim()){ od.text = cur; suggestion = {targetId:"od-text", text:prayer, busy:false, done:t => { od.text = t; }}; } else od.text = prayer;
  } catch(e){
    if(e && e.code === "not_granted"){ sampleNs = null; toast("Drafting help is turned off. You can still write it yourself."); }
    else if(e && e.code === "rate_limited") toast("Too many drafts at once. Wait a minute and try again.");
    else if(!(e && e.name === "AbortError")) toast("The draft could not be finished. Try again.");
  } finally { drafting = false; draftAbort = null; keepCurrentDraft(); renderKeep(); }
}
function copyText(text, taId){
  const fallback = () => { const t = document.getElementById(taId); if(t){ t.focus(); t.select(); } toast("Selected. Copy it from here."); };
  try { navigator.clipboard.writeText(text).then(() => toast("Copied"), fallback); } catch(e){ fallback(); }
}

/* ---------- interactions ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if(!b) return;
  const act = b.dataset.act, id = b.dataset.id;
  switch(act){
    case "begin": lsSet("cp.seenIntro", true); return go("today");
    case "learn-more": learnOpen = !learnOpen; renderKeep(); if(learnOpen) setTimeout(() => $("#learnMore")?.scrollIntoView({block:"start", behavior:"smooth"}), 30); return;
    case "aloud": return openAloud();
    case "forgive-done": lsSet("cp.forgiveDone", today()); render(); return;
    case "forgive-off": state.forgivePrompt = false; markDirty("state"); lsSet("cp.forgiveDone", today()); render(); toast && toast("Hidden. You can turn it back on in Start here."); return;
    case "forgive-on": state.forgivePrompt = true; markDirty("state"); lsSet("cp.forgiveDone", ""); render(); return;
    case "tv-save": { const r = ROOMS[todayWay()], v = r && r.verses[0]; if(!v) return; if(!(state.verses||[]).some(x => x.ref === v[0] && x.ver === "NIV")){ state.verses.push({ref:v[0], ver:"NIV", text:v[1], added:today()}); markDirty("state"); } toast("Saved in My verses."); return renderKeep(); }
    case "go-twelve": learnOpen = true; go("idea"); setTimeout(() => { const l = [...document.querySelectorAll(".idea .label")].find(x => /teaches us to pray/.test(x.textContent)); if(l) l.scrollIntoView({block:"start"}); }, 60); return;
    case "j-answer": jAnswering = true; return renderKeep();
    case "j-answer-cancel": jAnswering = false; return renderKeep();
    case "j-answer-save": { const e = entryFor(jDate); if(!e) return; e.answeredOn = today(); e.answerNote = ($("#jAnsNote")||{}).value ? $("#jAnsNote").value.trim() : ""; e.updated = Date.now(); jAnswering = false; saveItem("journal", e); toast("Remembered in Faithfulness"); return renderKeep(); }
    case "j-unanswer": { const e = entryFor(jDate); if(!e) return; delete e.answeredOn; delete e.answerNote; e.updated = Date.now(); saveItem("journal", e); return renderKeep(); }
    case "j-amen": { const e = entryFor(jDate); if(!e || !e.text.trim()){ toast("Write or speak your prayer first."); return; } if(!log.entries.some(x => x.d === today())){ log.entries.push({d:today(), t:Date.now(), together:!!state.together, lifted:0, journal:true}); markDirty("log"); } jAmen = true; return renderKeep(); }
    case "j-keep": jAmen = false; return renderKeep();
    case "welcome-ok": lsSet("cp.welcomed", true); return renderKeep();
    case "j-today": jDate = today(); showInsert = false; render(); window.scrollTo(0,0); return;
    case "j-open": jDate = id; showInsert = false; render(); window.scrollTo(0,0); return;
    case "j-insert": showInsert = !showInsert; if(showInsert) scripOpen = false; return renderKeep();
    case "j-prompt": { const pr = PROMPTS[Number(id)]; if(pr){ insertIntoJournal(pr[1]); toast("Prompt added"); } return; }
    case "j-ins": { const sec = compose()[Number(id)]; if(sec){ insertIntoJournal(sec.paras.map(p=>p.t).join("\n\n")); toast(sec.title+" added"); } return; }
    case "j-ins-all": insertIntoJournal(compose().map(sec => sec.paras.map(p=>p.t).join("\n\n")).join("\n\n")); showInsert = false; renderKeep(); toast("Your staple prayer is in today's entry. Make it your own."); return;
    case "j-aloud": { const e = entryFor(jDate); const paras = e ? e.text.split(/\n\s*\n|\n/).map(t=>t.trim()).filter(Boolean) : [];
      if(!paras.length){ toast("Write or speak your prayer first."); return; }
      const pages = []; let cur = [], words = 0;
      for(const t of paras){ const w = wordCount(t); if(cur.length && words + w > 140){ pages.push(cur); cur = []; words = 0; } cur.push({t}); words += w; }
      if(cur.length) pages.push(cur);
      return openAloud(pages.map(ps => ({title:longDate(jDate), paras:ps}))); }
    case "dictate":
      if(!dictNs) return;
      if(dictState === "listening" || dictState === "starting"){ dictNs.stop().catch(()=>{}); return; }
      { const ta = $("#jtext"); if(ta && jCaret == null) jCaret = ta.value.length; }
      dictNs.start().catch(err => {
        if(err && err.code === "not_granted"){ dictNs = null; toast("Speaking is turned off for this app. You can still type."); }
        else if(err && err.code === "dismissed") return;
        else toast("Speaking could not start. Try again, or type your prayer.");
        renderKeep();
      });
      return;
    case "log": logPrayer(); return renderKeep();
    case "cancel": confirmDel = answering = releasing = addingReq = inviting = null; return renderKeep();
    case "inv-open": inviting = id; answering = confirmDel = null; renderKeep(); setTimeout(() => $("#invName")?.focus(), 0); return;
    case "inv-send": case "inv-add": { const r = state.requests.find(x => x.id === id); if(!r) return;
      const name = (($("#invName")||{}).value || "").trim();
      if(act === "inv-add" && !name){ toast("Add their name first."); return; }
      try { navigator.clipboard.writeText(inviteMessage(r)).catch(()=>{}); } catch(err){}
      if(name){ r.partners = Array.from(new Set((r.partners||[]).concat(name))); markDirty("state"); }
      inviting = null; setTimeout(renderKeep, 50);
      toast(name ? name+" is praying with you. Your prayer will thank God for them." : "Opening your app. The invitation is copied too.");
      return; }
    case "inv-del": { const r = state.requests.find(x => x.id === id); if(r && r.partners){ r.partners.splice(Number(b.dataset.i), 1); markDirty("state"); } return renderKeep(); }
    case "draft-stop": draftAbort?.abort(); return;

    case "person-add": { const name = $("#personName").value.trim(); if(!name){ toast("Type a name first."); return; }
      state.people.push({id:uid(), name, circle:$("#personCircle").value}); markDirty("state"); toast(name+" added"); return renderKeep(); }
    case "person-del": confirmDel = id; return renderKeep();
    case "person-del-yes": state.people = state.people.filter(p=>p.id!==id); state.requests = state.requests.filter(r=>r.for!==id); confirmDel = null; markDirty("state"); return renderKeep();
    case "req-add": addingReq = id; answering = confirmDel = null; renderKeep(); setTimeout(()=>$("#newReq")?.focus(),0); return;
    case "req-save": { const t = ($("#newReq")||{}).value?.trim(); if(!t){ toast("Write the request first."); return; }
      state.requests.push({id:uid(), for:id, text:t, created:today(), status:"open"}); addingReq = null; markDirty("state"); toast("Request added"); return renderKeep(); }
    case "answer": answering = id; confirmDel = addingReq = null; renderKeep(); setTimeout(()=>$("#testi")?.focus(),0); return;
    case "answer-save": { const r = state.requests.find(x=>x.id===id); if(r){ r.status="answered"; r.answeredOn=today(); r.testimony=($("#testi")||{}).value?.trim()||""; } answering=null; markDirty("state"); toast("Thank You, Lord. Remembered in Faithfulness."); return renderKeep(); }
    case "reopen": { const r = state.requests.find(x=>x.id===id); if(r){ r.status="open"; delete r.answeredOn; } markDirty("state"); return renderKeep(); }
    case "req-del": confirmDel = id; answering = null; return renderKeep();
    case "req-del-yes": state.requests = state.requests.filter(r=>r.id!==id); confirmDel=null; markDirty("state"); return renderKeep();

    case "write-for": od = newWrite(personById(id)); odRevise = ""; return go("people", "write");
    case "write-new": od = newWrite(null); odRevise = ""; return go("people", "write");
    case "write-open": { const o = others.find(x=>x.id===id); if(o){ od = Object.assign(newWrite(), JSON.parse(JSON.stringify(o))); odRevise = ""; go("people","write"); } return; }
    case "od-draft": if(!od.name.trim()){ toast("Add their name first."); return; }
      if(od.scripture) return askScripture();
      od.verses = []; return askClaude(othersPrompt(od), "od-text", t => { if(t) od.text = t; });
    case "verse-del": od.verses.splice(Number(id), 1); return renderKeep();
    case "req-scripture": { const r = state.requests.find(x=>x.id===id), p = r && personById(r.for); if(!p) return;
      od = newWrite(p); od.context = r.text; odRevise = ""; return go("people", "write"); }
    case "od-revise": { const ask = odRevise.trim(); if(!ask){ toast("Type the change you want."); return; }
      if(od.verses && od.verses.length) return askClaude(reviseWithVerses(od, ask), "od-text", t => { if(t){ od.text = t; odRevise = ""; } });
      return askClaude([{role:"user", content:othersPrompt(od)}, {role:"assistant", content:od.text}, {role:"user", content:"Revise the prayer: "+ask+"\nKeep every rule above. Return only the revised prayer."}], "od-text", t => { if(t){ od.text = t; odRevise = ""; } }); }
    case "od-save": { if(!od.text.trim()){ toast("Write or draft the prayer first."); return; }
      od.text = cleanDashes(od.text); od.updated = today();
      const i = others.findIndex(o => o.id === od.id); if(i >= 0) others[i] = od; else others.push(od);
      saveItem("others", od); dropDraft("od"); toast("Prayer for "+(od.name || "them")+" saved"); return renderKeep(); }
    case "od-copy": if(!od.text.trim()){ toast("There is no prayer to copy yet."); return; } return copyText(copyWithVerses(od), "od-text");
    case "od-share": if(!od.text.trim()){ e.preventDefault(); toast("Write or draft the prayer first."); return; } refreshShareLinks(); try { navigator.clipboard.writeText(shareText()).then(() => toast("Opening your app. The prayer is copied too, in case it doesn't open."), () => {}); } catch(e){} return;
    case "draft-open": { const it = unsavedDraft(id); if(!it) return renderKeep();
      if(id === "od"){ od = Object.assign(newWrite(), it); odRevise = ""; return go("people","write"); }
      if(id === "pd"){ pd = Object.assign(newPast(), it); return go("younger","edit"); }
      fd = Object.assign(newFuture(), it); return go("future","edit"); }
    case "draft-drop": dropDraft(id); if(id === "od") od = newWrite(); else if(id === "pd") pd = newPast(); else fd = newFuture(); return renderKeep();
    case "dl-doc": return downloadDoc();
    case "od-del": confirmDel = od.id; return renderKeep();
    case "od-del-yes": dropDraft("od"); deleteItem("others", od.id); od = newWrite(); return go("people");

    case "pd-quick": { const w = $("#pd-quick").value.trim(); if(!w){ toast("Type an age or a season first."); return; }
      const x = newPast(); x.when = w; past.push(x); saveItem("past", x); toast(cap1(youngerName(w))+" added"); return renderKeep(); }
    case "pd-open": { const x = past.find(y=>y.id===id); if(x){ pd = Object.assign(newPast(), JSON.parse(JSON.stringify(x))); go("younger","edit"); } return; }
    case "pd-draft": { const k = PAST_PIECES[id] ? id : "prayer"; const f = PAST_PIECES[k].field;
      return askClaude(pastPrompt(pd, k), "pd-"+k, t => { if(t) pd[f] = t; }, k); }
    case "pd-pray": { const x = past.find(y=>y.id===id); if(x){ pd = Object.assign(newPast(), JSON.parse(JSON.stringify(x))); pdFocus = "prayer"; go("younger","edit");
      setTimeout(() => { const el = document.getElementById("piece-prayer"); if(el){ el.scrollIntoView({block:"start", behavior:"smooth"}); $("#pd-prayer")?.focus({preventScroll:true}); } }, 30); } return; }
    case "pd-save": { if(!pd.when.trim()){ toast("Add an age or a season."); return; }
      ["prayer","letter","godLetter"].forEach(f => pd[f] = cleanDashes(pd[f] || ""));
      if(pd.prayer.trim() && !pd.prayedOn) pd.prayedOn = today();
      const i = past.findIndex(x => x.id === pd.id); if(i >= 0) past[i] = pd; else past.push(pd);
      saveItem("past", pd); dropDraft("pd"); toast("Saved"); return go("younger"); }
    case "pd-del": confirmDel = pd.id; return renderKeep();
    case "pd-del-yes": dropDraft("pd"); deleteItem("past", pd.id); pd = newPast(); return go("younger");
    case "pd-heal": releasing = id; renderKeep(); setTimeout(()=>$("#pd-change")?.focus(),0); return;
    case "pd-heal-yes": { const x = past.find(y=>y.id===id); if(x){ x.status = "released"; x.releasedOn = today(); x.change = ($("#pd-change")||{}).value?.trim() || ""; saveItem("past", x); } releasing = null; toast("Thank You, Lord. Remembered in Faithfulness."); return renderKeep(); }
    case "pd-reopen": { const x = past.find(y=>y.id===id); if(x){ x.status = "open"; delete x.releasedOn; saveItem("past", x); } return renderKeep(); }

    case "fd-new": fd = newFuture(); return go("future","edit");
    case "fd-open": { const f = future.find(x=>x.id===id); if(f){ fd = Object.assign(newFuture(), JSON.parse(JSON.stringify(f))); go("future","edit"); } return; }
    case "fd-draft": if(!fd.notes.trim()){ toast("Write what you are trusting God for first."); return; } return askClaude(futurePrompt(fd), "fd-text", t => { if(t) fd.text = t; });
    case "fd-save": { if(!fd.text.trim()){ toast("Write the entry first."); return; } if(!fd.date){ toast("Choose the date you are writing from."); return; }
      fd.text = cleanDashes(fd.text);
      const i = future.findIndex(f => f.id === fd.id); if(i >= 0) future[i] = fd; else future.push(fd);
      saveItem("future", fd); dropDraft("fd"); toast("Saved"); return go("future"); }
    case "fd-del": confirmDel = fd.id; return renderKeep();
    case "fd-del-yes": dropDraft("fd"); deleteItem("future", fd.id); fd = newFuture(); return go("future");

    case "grat-add": { const t = $("#gratText").value.trim(); if(!t) return; state.gratitude.push({id:uid(), text:t, d:today()}); markDirty("state"); return renderKeep(); }
    case "grat-del": state.gratitude = state.gratitude.filter(g=>g.id!==id); markDirty("state"); return renderKeep();
    case "draw-use": { const ta = document.getElementById("draw-"+id); const ex = guideExample(id); if(ta && ta.value.trim() && !confirm("Replace what you have written here with this example?")) return; state.sections[id] = Object.assign({}, state.sections[id], {text:ex}); markDirty("state"); return renderKeep(); }
    case "sec-reset": if(state.sections[id]) delete state.sections[id].text; markDirty("state"); return renderKeep();
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if(t.id === "partners"){ state.partners = t.value; markDirty("state"); }
  if(t.dataset.secText){ state.sections[t.dataset.secText] = Object.assign({}, state.sections[t.dataset.secText], {text:t.value}); markDirty("state"); }
  if(t.dataset.od && t.type !== "radio"){ od[t.dataset.od] = t.value; if(t.dataset.od === "notes" && others.some(o=>o.id===od.id)){ clearTimeout(t._n); t._n = setTimeout(()=>saveItem("others", od), 800); } }
  if(t.id === "od-revise") odRevise = t.value;
  if(t.dataset.pd && t.type !== "checkbox") pd[t.dataset.pd] = t.value;
  if(t.dataset.fd && t.type !== "checkbox") fd[t.dataset.fd] = t.value;
});
document.addEventListener("change", e => {
  const t = e.target;
  if(t.id === "togetherToggle"){ state.together = t.checked; state.togetherOn = today(); markDirty("state"); renderKeep(); }
  if(t.dataset.secOn){ state.sections[t.dataset.secOn] = Object.assign({}, state.sections[t.dataset.secOn], {on:t.checked}); markDirty("state"); }
  if(t.dataset.od && t.type === "radio") od[t.dataset.od] = t.value;
  if(t.hasAttribute("data-od-scripture")){ od.scripture = t.checked; renderKeep(); }
  if(t.dataset.pd === "inPrayer") pd.inPrayer = t.checked;
  if(t.dataset.pd === "fullDaily") pd.fullDaily = t.checked;
  if(t.dataset.fd === "inPrayer") fd.inPrayer = t.checked;
  if(t.dataset.fd === "answered"){ if(t.checked) fd.answeredOn = fd.answeredOn || today(); else { delete fd.answeredOn; } renderKeep(); }
  if(t.id === "fd-date") renderKeep();
  if(t.dataset.dl) dlPick[t.dataset.dl] = t.checked;
});
document.addEventListener("keydown", e => {
  if(e.key !== "Enter") return;
  const map = {gratText:"grat-add", personName:"person-add", "pd-quick":"pd-quick"};
  if(map[e.target.id]){ e.preventDefault(); document.querySelector(`[data-act="${map[e.target.id]}"]`)?.click(); }
});

function logPrayer(){
  const last = log.entries[log.entries.length-1];
  if(last && Date.now() - (last.t||0) < 30*60*1000){ toast("Already gathered with ALL of your prayers. Amen."); return; }   // one prayer, not two, when Amen and the button are both pressed
  const g = gatheredCounts();
  log.entries.push({d:today(), t:Date.now(), together:!!state.together, lifted:g.requests + g.people + g.younger});
  markDirty("log");
  toast("Gathered with ALL of your prayers. Amen.");
}

/* ---------- The Compounding Grace mark and the Amen moment ----------
   Prayers rise from a shallow golden bowl like incense (Psalm 141:2; Revelation 5:8),
   settle as rising dots, and the light receives them with twelve sparkles: grace upon grace. */
const CG = (() => {
  const G = "#E2B65C";
  const ORIG = [[12,62,4],[28,52,5],[28,66,3],[46,38,6.5],[44,56,4],[60,20,8.5],[64,42,5],[58,60,3]];
  const at = (x,y,r) => [x*0.84+13, y*0.84-8, r*0.84];
  const fade = Y => Math.max(.72, Math.min(1, 0.6+Y/90));
  const clamp = (v,a=0,b=1) => Math.max(a, Math.min(b, v));
  const smooth = p => { p = clamp(p); return p*p*(3-2*p); };
  // solid colors: depth by blending gold toward the night sky, never by transparency
  const mix = k => { k = clamp(k); const a=[0xE2,0xB6,0x5C], n=[0x2A,0x2F,0x5C]; return "rgb("+a.map((v,i)=>Math.round(n[i]+(v-n[i])*k)).join(",")+")"; };
  const bowl = (x,y,w) => `<path d="M${x-w} ${y} L${x+w} ${y} Q${x+w*0.8} ${y+w*0.42} ${x} ${y+w*0.44} Q${x-w*0.8} ${y+w*0.42} ${x-w} ${y} Z" fill="${G}"/><rect x="${x-w*0.22}" y="${y+w*0.5}" width="${w*0.44}" height="${w*0.11}" rx="${w*0.05}" fill="${G}"/>`;
  const dots = ORIG.map(([x,y,r]) => { const [X,Y,R] = at(x,y,r); return {X,Y,R}; }).sort((a,b) => a.Y-b.Y); // farthest rise first
  const top = dots[0];
  const WISPS = [[10,56,1.1],[15.5,52,1.4],[12,47,1.7],[20,55.5,1.1],[24.5,51.5,1.4]];
  function frame(t, id){
    const shine = smooth((t-6.3)/1.1) * (1-smooth((t-9.1)/1.4));
    const glowOp = 0.18 + 0.27*smooth(t/1.2) + 0.3*shine;
    let s = `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${G}" stop-opacity="${glowOp}"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></radialGradient></defs><circle cx="62" cy="12" r="${22+4*shine}" fill="url(#${id})"/>`;
    s += bowl(14,62,12);
    WISPS.forEach(([x,y,r],i) => { const ph = (t*0.22+i*0.2)%1, yy = y+1.5-ph*3, op = Math.sin(Math.PI*ph);
      s += `<circle cx="${x+Math.sin(t*0.9+i)*0.35}" cy="${yy}" r="${r*(0.45+0.55*op)}" fill="${mix(0.2+0.8*op)}" opacity="${smooth(t/0.8)}"/>`; });
    dots.forEach((d,k) => {
      const st = 0.8+k*0.42; if(t < st) return; const q = clamp((t-st)/2.9);
      const py = 1-Math.pow(1-q,1.6), px = 0.5-0.5*Math.cos(Math.PI*Math.pow(q,0.85));
      const sway = Math.sin(q*Math.PI*2+k*0.9)*0.9*Math.sin(Math.PI*q);
      const x0 = 13+(d.X-13)*0.07, x = x0+(d.X-x0)*px+sway, y = 54+(d.Y-54)*py, r = d.R*(0.14+0.86*Math.sin(Math.PI/2*q));
      s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${mix(fade(y))}"/>`;
    });
    if(shine > 0) for(let k=0;k<12;k++){ const a = k/12*Math.PI*2+t*0.25, rr = top.R+3.2+((k%2)?1.4:0)+1.2*(1-shine);
      s += `<circle cx="${top.X+Math.cos(a)*rr}" cy="${top.Y+Math.sin(a)*rr}" r="${0.8*shine}" fill="${G}" opacity="${0.95*shine}"/>`; }
    return {svg:s, words:smooth((t-6.1)/1.4)};
  }
  return { frame, mark: id => frame(11.5, id).svg };
})();
{ const m = document.getElementById("brandMark"); if(m) m.innerHTML = `<svg viewBox="0 0 74 74">${CG.mark("markGlow")}</svg>`; }
let amenRAF = 0;
function startAmen(){
  cancelAnimationFrame(amenRAF);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, t0 = performance.now();
  const step = () => {
    const art = document.getElementById("amenArt"), words = document.getElementById("amenWords");
    if(!art) return;
    const t = still ? 11.5 : (performance.now()-t0)/1000;
    const f = CG.frame(t, "amenGlow");
    art.innerHTML = f.svg; if(words) words.style.opacity = still ? 1 : f.words;
    if(!still) amenRAF = requestAnimationFrame(step);
  };
  step();
}

/* ---------- pray aloud ---------- */
let aloudIdx = 0, aloudParts = [], wake = null;
let ttsNs = null, listening = false, readingKey = "";
const VOICE_NAMES = {buttery:"Warm", airy:"Light", glassy:"Clear", rounded:"Soft"};
let ttsVoice = VOICE_NAMES[lsGet("cp.voice")] ? lsGet("cp.voice") : "buttery";
let ttsRate = [0.85,1,1.15].includes(lsGet("cp.rate")) ? lsGet("cp.rate") : 1;
function splitLong(t){
  if(t.length <= 1900) return [t];
  const out = []; let cur = "";
  for(const s of t.split(/(?<=[.!?;])\s+/)){ if(cur && (cur+" "+s).length > 1900){ out.push(cur); cur = s; } else cur = cur ? cur+" "+s : s; }
  if(cur) out.push(cur);
  return out;
}
function startListening(){
  if(!ttsNs || aloudIdx >= aloudParts.length) return;
  const lines = [];
  for(let i = aloudIdx; i < aloudParts.length; i++) aloudParts[i].paras.forEach((p,j) => splitLong(p.t).forEach(c => lines.push({text:c, id:i+"-"+j, voice:ttsVoice})));
  const batch = lines.slice(0, 100);
  if(!batch.length) return;
  const gen = ++readGen;
  listening = true; readingKey = batch[0].id; drawAloud();
  ttsNs.speak(batch, {rate:ttsRate}).then(() => {
    if(gen !== readGen || !listening) return;
    listening = false; readingKey = "";
    aloudIdx = Number(batch[batch.length-1].id.split("-")[0]) + 1;
    if(aloudIdx >= aloudParts.length) logPrayer();
    drawAloud();
  }).catch(e => {
    if(gen !== readGen) return;
    listening = false; readingKey = "";
    if(e && e.code === "not_granted") ttsNs = null;
    else if(e && e.code === "rate_limited") toast("Reading aloud is resting for now. Try again a little later.");
    else if(e && e.code === "no_gesture") toast("Tap Listen again to begin.");
    else if(e && e.code === "busy") toast("Reading aloud can begin once the microphone is off.");
    if(!$("#aloud").hidden) drawAloud();
  });
}
let readGen = 0;
function stopListening(){ if(!listening) return; readGen++; listening = false; readingKey = ""; ttsNs?.stop().catch(()=>{}); }
function markReading(){
  document.querySelectorAll("#aloud p[data-k]").forEach(p => p.classList.toggle("reading", p.dataset.k === readingKey));
  document.querySelector("#aloud p.reading")?.scrollIntoView({block:"nearest", behavior:"smooth"});
}
function openAloud(parts){
  aloudParts = parts || compose(); aloudIdx = 0;
  $("#aloud").hidden = false; document.body.style.overflow = "hidden";
  try { navigator.wakeLock?.request("screen").then(w => wake = w).catch(()=>{}); } catch(e){}
  drawAloud();
}
function closeAloud(){
  stopListening(); cancelAnimationFrame(amenRAF);
  $("#aloud").hidden = true; document.body.style.overflow = "";
  try { wake?.release(); } catch(e){} wake = null;
  render();
}
function drawAloud(){
  const a = $("#aloud"), done = aloudIdx >= aloudParts.length, s = aloudParts[aloudIdx];
  a.innerHTML = `<div class="bar"><span class="label">Pray aloud${state.together?" · together":""}</span>
      <span class="row"><span class="chip" id="aloudPresence" hidden></span><button class="btn small" data-aloud="close">Close</button></span></div>
    ${ttsNs && !done ? `<div class="listenrow">
      ${listening ? `<button class="btn small gold" data-aloud="stop-listen">Stop listening</button>` : `<button class="btn small" data-aloud="listen">Listen</button>`}
      <label class="note" for="ttsVoice">Voice</label><select id="ttsVoice">${Object.keys(VOICE_NAMES).map(v=>`<option value="${v}" ${v===ttsVoice?"selected":""}>${VOICE_NAMES[v]}</option>`).join("")}</select>
      <label class="note" for="ttsRate">Pace</label><select id="ttsRate">${[[0.85,"Slower"],[1,"Normal"],[1.15,"Faster"]].map(([r,l])=>`<option value="${r}" ${r===ttsRate?"selected":""}>${l}</option>`).join("")}</select>
    </div>` : ``}
    <div class="body${listening?" is-listening":""}"><div class="inner">${done ? `<div class="amen-stage" role="img" aria-label="Your prayers rising like incense to the light: grace upon grace"><svg id="amenArt" viewBox="0 0 74 74"></svg><div class="amen-words" id="amenWords">grace upon grace</div></div>`
      : `${STAGE_OF[s.id] ? `<div class="note" style="font-family:var(--f-prayer);font-style:italic;font-size:17px;margin-bottom:4px">${esc(STAGE_OF[s.id])}</div>` : ``}<h2>${esc(s.title)}</h2>${s.paras.map((p,j)=>`<p data-k="${aloudIdx}-${j}">${esc(p.t)}</p>`).join("")}`}</div></div>
    <div class="foot"><button class="btn" data-aloud="prev" ${aloudIdx===0?"disabled":""}>Back</button>
      <div class="pips">${aloudParts.map((_,i)=>`<i class="${i<=aloudIdx?"on":""}"></i>`).join("")}</div>
      ${done ? `<button class="btn gold" data-aloud="finish">Finish</button>` : `<button class="btn primary" data-aloud="next">${aloudIdx===aloudParts.length-1?"Amen":"Next"}</button>`}</div>`;
  a.querySelector(".body").scrollTop = 0;
  if(done) startAmen(); else cancelAnimationFrame(amenRAF);
  if(listening) markReading();
  updatePresence();
}
$("#aloud").addEventListener("click", e => {
  const b = e.target.closest("[data-aloud]"); if(!b) return;
  const k = b.dataset.aloud;
  if(k === "close" || k === "finish") return closeAloud();
  if(k === "listen") return startListening();
  if(k === "stop-listen"){ stopListening(); return drawAloud(); }
  if(k === "prev"){ stopListening(); aloudIdx = Math.max(0, aloudIdx-1); drawAloud(); }
  if(k === "next"){ stopListening(); aloudIdx++; if(aloudIdx >= aloudParts.length) logPrayer(); drawAloud(); }
});
$("#aloud").addEventListener("change", e => {
  if(e.target.id === "ttsVoice"){ ttsVoice = e.target.value; lsSet("cp.voice", ttsVoice); if(listening){ stopListening(); startListening(); } }
  if(e.target.id === "ttsRate"){ ttsRate = Number(e.target.value); lsSet("cp.rate", ttsRate); ttsNs?.setRate?.(ttsRate); }
});
document.addEventListener("keydown", e => {
  if($("#aloud").hidden) return;
  if(e.key === "ArrowRight"){ e.preventDefault(); $('[data-aloud="next"]')?.click(); }
  if(e.key === "ArrowLeft") $('[data-aloud="prev"]')?.click();
  if(e.key === "Escape") closeAloud();
});

/* ---------- incense: one rising mote per gathered prayer ---------- */
let rafId = 0;
function startIncense(){
  cancelAnimationFrame(rafId);
  const c = document.getElementById("incense"); if(!c) return;
  const ctx = c.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio||1);
  const resize = () => { c.width = c.clientWidth*dpr; c.height = c.clientHeight*dpr; };
  resize();
  const gold = getComputedStyle(document.documentElement).getPropertyValue("--gold").trim() || "#9A6A12";
  const real = log.entries.length, n = Math.min(240, Math.max(14, real));
  const motes = Array.from({length:n}, (_,i) => ({x:0.6+Math.random()*0.4, y:Math.random(), r:(i<real?1.6:0.9)+Math.random()*1.4, s:0.0006+Math.random()*0.0012, w:Math.random()*6.28, real:i<real}));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frame = () => {
    if(!c.isConnected) return;
    if(c.width !== c.clientWidth*dpr) resize();
    ctx.clearRect(0,0,c.width,c.height);
    for(const m of motes){
      if(!still){ m.y -= m.s; m.w += 0.01; if(m.y < -0.05){ m.y = 1.05; m.x = 0.6+Math.random()*0.4; } }
      ctx.globalAlpha = (m.real?0.55:0.22) * Math.min(1, (1-m.y)*2.2);
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc((m.x + Math.sin(m.w)*0.015)*c.width, m.y*c.height, m.r*dpr, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if(!still) rafId = requestAnimationFrame(frame);
  };
  frame();
}

/* Port: shared presence was an artifact-runtime feature; it is not part of this app. */
function updatePresence(){}

/* ---------- boot ---------- */
/* Port: if the account can't be reached at launch, try again when the network returns. */
function scheduleRetryBoot(){ if(scheduleRetryBoot.on) return; scheduleRetryBoot.on = true; window.addEventListener("online", () => location.reload(), {once:true}); }
(function boot(){
  const cs = lsGet("cp.cache.state"), cl = lsGet("cp.cache.log");
  if(cs) state = normalize(cs);
  if(cl && Array.isArray(cl.entries)) log = cl;
  for(const k of ["others","past","future","journal"]){ const c = lsGet("cp.cache."+k); if(Array.isArray(c)) setList(k, c); }
  document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab===tab));
  render();
  CGPlatform.rerender = () => { const ae = document.activeElement; if(!(ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName))) renderKeep(); };
  if(!CGPlatform.signedIn){ if(!cs){ state.newStaple = true; lsSet("cp.cache.state", state); } setStatus("Saved on this device"); }
  else (async () => {
    try {
      const [dbNs, userNs] = await Promise.all([CGPlatform.use("db"), CGPlatform.use("user")]);
      myId = userNs ? await userNs.id() : null;
      if(!dbNs || !myId){ setStatus("Saved on this device"); return; }
      db = dbNs;
      setStatus("Saving…");
      const [s, l] = await Promise.all([db.doc("data/users/"+myId+"/state").get(), db.doc("data/users/"+myId+"/log").get()]);
      const snaps = {};
      for(const k of ["others","past","future","journal"]) snaps[k] = await db.doc("data/users/"+myId+"/"+k).collection("items").get();
      /* First sign-in on this device: offer to bring what is already here into the account. */
      const remoteEmpty = !s.exists && !l.exists && Object.values(snaps).every(x => x.empty);
      const localHas = !!cs || !!(cl && cl.entries && cl.entries.length) || ["others","past","future","journal"].some(k => listOf(k).length);
      if(lsGet("cp.owner") !== myId){
        if(remoteEmpty && localHas && !(await CGPlatform.askUpload())){
          state = freshState(); state.newStaple = true; log = {entries:[]}; others = []; past = []; future = []; journal = [];
          for(const k of ["state","log","others","past","future","journal"]) try { localStorage.removeItem("cp.cache."+k); } catch(e){}
        }
        else if(!remoteEmpty){ unsynced = {state:false, log:false, items:{}}; keepUnsynced(); }
        if(remoteEmpty){ unsynced = {state:true, log:true, items:{}}; for(const k of ["others","past","future","journal"]) listOf(k).forEach(it => unsynced.items[k+"/"+it.id] = "set"); keepUnsynced(); }
        lsSet("cp.owner", myId);
      }
      mode = "db";
      if(unsynced.state){ pending.state = true; }
      else if(s.exists) state = normalize(s.data()); else if(cs) pending.state = true; else { state.newStaple = true; pending.state = true; }
      if(unsynced.log){ pending.log = true; }
      else if(l.exists){ const d = l.data(); log = {entries: Array.isArray(d.entries) ? d.entries.slice() : []}; } else if(cl && cl.entries && cl.entries.length) pending.log = true;
      for(const k of ["others","past","future","journal"]){
        const snap = snaps[k];
        const local = listOf(k);
        const remote = snap.docs.map(d => Object.assign({}, d.data()));
        const byId = new Map(remote.map(x => [x.id, x])), up = [];
        if(k === "journal"){
          for(const l of local){ const r = byId.get(l.id); if(!r || (l.updated||0) > (r.updated||0)){ byId.set(l.id, l); up.push(l); } }
        }
        /* changes made on this device that never reached the account win */
        for(const key of Object.keys(unsynced.items)){
          const [kk, id] = key.split("/"); if(kk !== k) continue;
          if(unsynced.items[key] === "del") byId.delete(id);
          else { const it = local.find(x => x.id === id); if(it) byId.set(id, it); }
        }
        setList(k, Array.from(byId.values()));
        up.forEach(it => saveItem(k, it));
        lsSet("cp.cache."+k, listOf(k));
      }
      lsSet("cp.cache.state", state); lsSet("cp.cache.log", log);
      setStatus("Saved privately");
      syncSweep();
      if(pending.state || pending.log) flush();
      const ae = document.activeElement;
      if(!(ae && /INPUT|TEXTAREA/.test(ae.tagName))) renderKeep();
    } catch(e){ console.warn("Could not reach the account yet", e); setStatus("Saved on this device"); scheduleRetryBoot(); }
  })();
  (async () => {
    try {
      dictNs = await CGPlatform.use("dictation"); if(!dictNs) return;
      dictNs.onPartial(({text}) => { dictPartial = text || ""; const l = $("#dictLive"); if(l) l.textContent = dictPartial ? "Hearing: "+dictPartial : "Listening…"; });
      dictNs.onFinal(({text}) => { dictPartial = ""; appendSpoken(text || ""); const l = $("#dictLive"); if(l) l.textContent = "Listening. Keep praying."; });
      dictNs.onState(({state}) => { const was = dictState; dictState = state; if(state === "idle") dictPartial = ""; if(tab === "today" && !sub && was !== state){ const keep = jCaret; renderKeep(); jCaret = keep; const t2 = $("#jtext"); if(t2 && keep != null && state === "idle"){ const at = Math.min(keep, t2.value.length); t2.focus(); t2.setSelectionRange(at, at); jCaret = at; } } });
      if(tab === "today" && !sub) renderKeep();
    } catch(e){ dictNs = null; }
  })();
  (async () => { try { dlNs = await CGPlatform.use("downloads"); if(dlNs && tab === "faith") renderKeep(); } catch(e){ dlNs = null; } })();
  (async () => {
    try {
      ttsNs = await CGPlatform.use("tts"); if(!ttsNs) return;
      ttsNs.setRate?.(ttsRate);
      ttsNs.onLine(({id}) => {
        if(!listening || !id) return;
        readingKey = id;
        const i = Number(id.split("-")[0]);
        if(i !== aloudIdx){ aloudIdx = i; drawAloud(); } else markReading();
      });
      if(!$("#aloud").hidden) drawAloud();
    } catch(e){ ttsNs = null; }
  })();
  (async () => { try { sampleNs = await CGPlatform.use("sample"); if(sampleNs){ document.querySelectorAll("[data-needs-sample]").forEach(el => el.hidden = false); if(sub) renderKeep(); } } catch(e){ sampleNs = null; } })();
})();
})();
