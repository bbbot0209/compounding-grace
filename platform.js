/* Compounding Grace: the platform layer.
   Replaces what the original app got from its artifact host:
     db / user   -> this device (default) or a Supabase account (when config.js is filled in)
     dictation   -> the browser's own speech recognition, when it has one
     tts         -> the browser's own speech voices
     downloads   -> an ordinary file download
     sample (AI) -> off; no AI provider is connected
   Also: the Settings page (account + daily reminders), Web Push, and offline support. */
(function(){
"use strict";
const CFG = window.CG_CONFIG || {};
const cloudConfigured = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY);
const P = window.CGPlatform = {cloudConfigured, signedIn:false, email:"", userId:"", rerender(){}};
let sb = null;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = s => document.querySelector(s);
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
function loadScript(src){
  return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("Could not load "+src)); document.head.appendChild(s); });
}
const withTimeout = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);
function toast(t){ const el = $("#toast"); if(!el) return; el.textContent = t; el.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => el.hidden = true, 2600); }

/* ---------------------------------------------------------------- account (Supabase) */
P.ready = (async () => {
  if(!cloudConfigured) return;
  try {
    await loadScript("vendor/supabase.js");
    sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, {
      auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true}
    });
    const r = await withTimeout(sb.auth.getSession(), 5000);
    const session = r && r.data && r.data.session;
    if(session && session.user){ P.signedIn = true; P.userId = session.user.id; P.email = session.user.email || ""; }
    sb.auth.onAuthStateChange((ev, s) => {
      const was = P.signedIn, now = !!(s && s.user);
      if(ev === "SIGNED_IN" && now && !was) location.reload();       // came back from a sign-in link
      if(ev === "SIGNED_OUT" && was){ clearDeviceCopies(); location.reload(); }
    });
  } catch(e){ console.warn("Account service unavailable; using this device only.", e); }
})();

function dbError(error){
  const e = new Error(error.message || "Database error");
  e.code = /user_items_size|user_documents_size|too large|payload/i.test(error.message || "") ? "quota_exceeded" : (error.code || "db_error");
  return e;
}
function dbShim(){
  const uid = P.userId;
  const kindOf = path => path.split("/")[3];
  return {
    doc(path){
      const kind = kindOf(path);
      return {
        async get(){
          const r = await sb.from("user_documents").select("data").eq("user_id", uid).eq("kind", kind).maybeSingle();
          if(r.error) throw dbError(r.error);
          return {exists:!!r.data, data:() => r.data ? r.data.data : undefined};
        },
        async set(data){
          const r = await sb.from("user_documents").upsert({user_id:uid, kind, data, updated_at:new Date().toISOString()});
          if(r.error) throw dbError(r.error);
        },
        collection(){
          return {
            async get(){
              const rows = [];
              for(let from = 0; ; from += 1000){
                const r = await sb.from("user_items").select("data").eq("user_id", uid).eq("kind", kind).order("id").range(from, from+999);
                if(r.error) throw dbError(r.error);
                rows.push(...r.data);
                if(r.data.length < 1000) break;
              }
              return {empty:!rows.length, docs:rows.map(x => ({data:() => x.data}))};
            },
            doc(id){
              return {
                async set(data){
                  const r = await sb.from("user_items").upsert({user_id:uid, kind, id, data, updated_at:new Date().toISOString()});
                  if(r.error) throw dbError(r.error);
                },
                async delete(){
                  const r = await sb.from("user_items").delete().eq("user_id", uid).eq("kind", kind).eq("id", id);
                  if(r.error) throw dbError(r.error);
                }
              };
            }
          };
        }
      };
    }
  };
}
function clearDeviceCopies(){
  try {
    Object.keys(localStorage).filter(k => /^cp\.(cache|draft)\./.test(k) || k === "cp.unsynced" || k === "cp.owner").forEach(k => localStorage.removeItem(k));
  } catch(e){}
}

/* ---------------------------------------------------------------- speaking (dictation) */
function makeDictation(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR) return null;
  const cbs = {partial:[], final:[], state:[]};
  let rec = null, st = "idle";
  const setState = s => { st = s; cbs.state.forEach(f => f({state:s})); };
  return {
    onPartial: f => cbs.partial.push(f), onFinal: f => cbs.final.push(f), onState: f => cbs.state.push(f),
    start(){
      return new Promise((res, rej) => {
        if(rec) return res();
        rec = new SR(); rec.lang = navigator.language || "en-US"; rec.continuous = true; rec.interimResults = true;
        let started = false;
        setState("starting");
        rec.onstart = () => { started = true; setState("listening"); res(); };
        rec.onresult = e => {
          let interim = "";
          for(let i = e.resultIndex; i < e.results.length; i++){
            const r = e.results[i];
            if(r.isFinal){ const t = r[0].transcript.trim(); if(t) cbs.final.forEach(f => f({text:t})); }
            else interim += r[0].transcript;
          }
          cbs.partial.forEach(f => f({text:interim.trim()}));
        };
        rec.onerror = ev => {
          if(started) return;
          const err = new Error(ev.error);
          err.code = (ev.error === "not-allowed" || ev.error === "service-not-allowed") ? "not_granted" : (ev.error === "aborted" || ev.error === "no-speech") ? "dismissed" : "failed";
          rej(err);
        };
        rec.onend = () => { rec = null; setState("idle"); };
        try { rec.start(); } catch(e){ rec = null; setState("idle"); rej(e); }
      });
    },
    stop(){ try { rec && rec.stop(); } catch(e){} return Promise.resolve(); }
  };
}

/* ---------------------------------------------------------------- reading aloud (tts) */
function makeTTS(){
  if(!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) return null;
  const ss = window.speechSynthesis;
  const ORDER = ["buttery","airy","glassy","rounded"];
  let rate = 1, lineCbs = [], current = null;
  const english = () => {
    const vs = ss.getVoices().filter(v => /^en(-|_|$)/i.test(v.lang));
    const score = v => (/premium|enhanced|natural/i.test(v.name) ? 4 : 0) + (v.localService ? 2 : 0) + (/^en-US/i.test(v.lang) ? 1 : 0);
    return vs.sort((a,b) => score(b) - score(a));
  };
  try { ss.getVoices(); } catch(e){}
  return {
    setRate(r){ rate = r; },
    onLine(f){ lineCbs.push(f); },
    speak(lines, opts){
      if(opts && opts.rate) rate = opts.rate;
      ss.cancel();
      const token = {stopped:false}; current = token;
      return new Promise((res, rej) => {
        let i = 0;
        const next = () => {
          if(token.stopped || i >= lines.length) return res();
          const L = lines[i++], u = new SpeechSynthesisUtterance(L.text);
          const vs = english(); if(vs.length) u.voice = vs[Math.max(0, ORDER.indexOf(L.voice)) % vs.length];
          u.rate = rate;
          u.onstart = () => lineCbs.forEach(f => f({id:L.id}));
          u.onend = () => next();
          u.onerror = e => {
            if(token.stopped || e.error === "interrupted" || e.error === "canceled") return res();
            const err = new Error(e.error || "speech"); err.code = e.error === "not-allowed" ? "no_gesture" : "failed"; rej(err);
          };
          ss.speak(u);
        };
        next();
      });
    },
    stop(){ if(current) current.stopped = true; ss.cancel(); return Promise.resolve(); }
  };
}

/* ---------------------------------------------------------------- downloads */
const downloads = {
  async save({filename, data}){
    const url = URL.createObjectURL(data);
    const a = document.createElement("a"); a.href = url; a.download = filename; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return {status:"saved"};
  }
};

/* The app asks for each capability by name, as it did in its original home. */
let dict, tts;
P.use = async name => {
  switch(name){
    case "db": return P.signedIn && sb ? dbShim() : null;
    case "user": return P.signedIn ? {id: async () => P.userId} : null;
    case "dictation": return dict === undefined ? (dict = makeDictation()) : dict;
    case "tts": return tts === undefined ? (tts = makeTTS()) : tts;
    case "downloads": return downloads;
    case "sample": return null;   // AI drafting help: off (no provider connected)
    default: return null;
  }
};

/* ---------------------------------------------------------------- first sign-in: bring this device's prayers along? */
P.askUpload = () => new Promise(resolve => {
  const m = document.createElement("div");
  m.className = "cg-modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-labelledby", "cgUpH");
  m.innerHTML = `<div class="panel stack"><h2 id="cgUpH">Bring your prayers with you?</h2>
    <p style="margin:0">This device already has prayers you wrote before signing in. Add them to your account so they are kept privately and appear wherever you sign in?</p>
    <div class="row"><button class="btn gold" data-up="yes">Yes, add them</button><button class="btn" data-up="no">No, start fresh</button></div>
    <p class="note" style="margin:0">Starting fresh removes them from this device.</p></div>`;
  document.body.appendChild(m);
  m.querySelector('[data-up="yes"]').focus();
  m.addEventListener("click", e => {
    const b = e.target.closest("[data-up]"); if(!b) return;
    if(b.dataset.up === "no" && !confirm("Remove the prayers on this device and start fresh?")) return;
    m.remove(); resolve(b.dataset.up === "yes");
  });
});

/* ---------------------------------------------------------------- reminders */
const DAYS = [["Sun",0],["Mon",1],["Tue",2],["Wed",3],["Thu",4],["Fri",5],["Sat",6]];
const DAY_FULL = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function reminderPrefs(){
  const r = lsGet("cp.reminders") || {};
  return {
    enabled: !!r.enabled,
    days: Array.isArray(r.days) ? r.days.filter(d => d >= 0 && d <= 6) : [0,1,2,3,4,5,6],
    time: /^\d\d:\d\d$/.test(r.time || "") ? r.time : "07:00",
    timezone: r.timezone || tz()
  };
}
const tz = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch(e){ return "UTC"; } };
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isInstalled = () => window.navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
const pushSupported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
function b64urlToBytes(s){
  const pad = "=".repeat((4 - s.length % 4) % 4), b = atob((s + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(b, c => c.charCodeAt(0));
}
async function callReminders(body){
  const r = await sb.functions.invoke("reminders", {body});
  if(r.error) throw r.error;
  return r.data;
}
async function ensurePushSubscription(){
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if(!sub){
    const {key} = await callReminders({action:"public-key"});
    sub = await reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:b64urlToBytes(key)});
  }
  const j = sub.toJSON();
  const r = await sb.from("push_subscriptions").upsert({user_id:P.userId, endpoint:j.endpoint, p256dh:j.keys.p256dh, auth:j.keys.auth, user_agent:navigator.userAgent.slice(0,300)}, {onConflict:"user_id,endpoint"});
  if(r.error) throw r.error;
}
async function saveReminderSettings(p){
  const r = await sb.from("reminder_settings").upsert({user_id:P.userId, enabled:p.enabled, days:p.days, remind_at:p.time, timezone:p.timezone, updated_at:new Date().toISOString()});
  if(r.error) throw r.error;
}
async function loadReminderSettings(){
  if(!(sb && P.signedIn)) return;
  const r = await sb.from("reminder_settings").select("enabled,days,remind_at,timezone").eq("user_id", P.userId).maybeSingle();
  if(r.error || !r.data) return;
  const cur = reminderPrefs();
  const next = {enabled:r.data.enabled, days:r.data.days || [], time:String(r.data.remind_at || "07:00").slice(0,5), timezone:r.data.timezone || cur.timezone};
  if(JSON.stringify(cur) !== JSON.stringify(next)){ lsSet("cp.reminders", next); return true; }
}
async function removeThisDevicePush(){
  try {
    if(!pushSupported()) return;
    const reg = await navigator.serviceWorker.getRegistration(); if(!reg) return;
    const sub = await reg.pushManager.getSubscription(); if(!sub) return;
    if(sb && P.signedIn) await sb.from("push_subscriptions").delete().eq("user_id", P.userId).eq("endpoint", sub.endpoint);
    await sub.unsubscribe();
  } catch(e){}
}

/* ---------------------------------------------------------------- Settings page */
let signin = {stage:"idle", email:"", busy:false, msg:""};
let remMsg = "", remBusy = false;
function accountPanel(){
  if(!cloudConfigured) return `<div class="panel stack"><div class="label">Your account</div>
    <p style="margin:0">Your prayers are saved on this device only. Accounts are not turned on in this version yet.</p></div>`;
  if(P.signedIn) return `<div class="panel stack"><div class="label">Your account</div>
    <p style="margin:0">Signed in as <b>${esc(P.email)}</b>. Your prayers are saved privately to your account. Only you can read them.</p>
    <div class="row"><button class="btn" data-cg="signout">Sign out</button></div></div>`;
  if(signin.stage === "sent") return `<div class="panel stack"><div class="label">Your account</div>
    <p style="margin:0">We sent an email to <b>${esc(signin.email)}</b>. Tap the link in it, or type the code from the email here.</p>
    <div class="field"><label class="note" for="cgCode">Code from the email</label><input type="text" id="cgCode" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456"></div>
    <div class="row"><button class="btn primary" data-cg="verify" ${signin.busy?"disabled":""}>Sign in</button><button class="btn link" data-cg="restart">Use a different email</button></div>
    ${signin.msg ? `<p class="note" style="margin:0">${esc(signin.msg)}</p>` : ``}</div>`;
  return `<div class="panel stack"><div class="label">Your account</div>
    <p style="margin:0">Sign in to keep your prayers privately with your account, so they are safe if you lose your phone and appear wherever you sign in. No password needed: we email you a sign-in link and code.</p>
    <div class="field"><label class="note" for="cgEmail">Email</label><input type="email" id="cgEmail" autocomplete="email" inputmode="email" placeholder="you@example.com" value="${esc(signin.email)}"></div>
    <div class="row"><button class="btn primary" data-cg="send" ${signin.busy?"disabled":""}>${signin.busy ? "Sending…" : "Email me a sign-in link"}</button></div>
    ${signin.msg ? `<p class="note" style="margin:0">${esc(signin.msg)}</p>` : ``}</div>`;
}
function remindersPanel(){
  const p = reminderPrefs();
  const canDeliver = cloudConfigured && P.signedIn;
  let notes = "";
  if(!cloudConfigured) notes += `<p class="callout">Reminders arrive as notifications, which need an account. Accounts are not turned on in this version yet, so your choice is saved on this device for now.</p>`;
  else if(!P.signedIn) notes += `<p class="callout">Reminders arrive as notifications, which need an account. Sign in above, then save your reminders.</p>`;
  if(isIOS() && !isInstalled()) notes += `<p class="callout"><b>On iPhone and iPad, add this app to your Home Screen first.</b> In Safari, tap the Share button, then <b>Add to Home Screen</b>. Open the app from your Home Screen and turn reminders on there.</p>`;
  else if(canDeliver && !pushSupported()) notes += `<p class="callout">This browser can't show notifications. Try Safari on iPhone (from your Home Screen) or Chrome.</p>`;
  return `<div class="panel stack"><div class="label">Daily reminders</div>
    <p style="margin:0">A gentle reminder to pray, on the days and at the time you choose.</p>
    ${notes}
    <label class="toggle"><input type="checkbox" id="remOn" ${p.enabled?"checked":""}> Remind me to pray</label>
    <fieldset id="remWhen" ${p.enabled?"":"disabled"}>
      <legend class="note">Days</legend>
      <div class="days">${DAYS.map(([l,d]) => `<label title="${DAY_FULL[d]}"><input type="checkbox" data-rem-day="${d}" ${p.days.includes(d)?"checked":""} aria-label="${DAY_FULL[d]}">${l}</label>`).join("")}</div>
      <div class="field"><label class="note" for="remTime">Time</label><input type="time" id="remTime" value="${esc(p.time)}" step="300"></div>
    </fieldset>
    <div class="row"><button class="btn primary" data-cg="rem-save" ${remBusy?"disabled":""}>${remBusy ? "Saving…" : "Save reminders"}</button>
      ${canDeliver && p.enabled && pushSupported() ? `<button class="btn" data-cg="rem-test" ${remBusy?"disabled":""}>Send me a test</button>` : ``}</div>
    <p class="note" id="remMsg" style="margin:0" role="status">${esc(remMsg)}</p></div>`;
}
P.settingsHTML = () => `<div class="stack settings">
  <div class="tabintro"><h2>Settings</h2></div>
  ${accountPanel()}
  ${remindersPanel()}
</div>`;
let pulled = false;
P.afterSettingsRender = () => {
  if(!pulled && P.signedIn){ pulled = true; loadReminderSettings().then(changed => { if(changed) P.rerender(); }).catch(() => {}); }
};

function readRemForm(){
  const days = [...document.querySelectorAll("[data-rem-day]")].filter(x => x.checked).map(x => Number(x.dataset.remDay));
  return {enabled:$("#remOn").checked, days, time:($("#remTime").value || "07:00").slice(0,5), timezone:tz()};
}
document.addEventListener("change", e => {
  if(e.target.id === "remOn"){ const f = $("#remWhen"); if(f) f.disabled = !e.target.checked; }
});
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-cg]"); if(!b) return;
  const act = b.dataset.cg;
  if(act === "send"){
    const email = ($("#cgEmail").value || "").trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ signin.msg = "Please type your email address."; return P.rerender(); }
    signin = {stage:"idle", email, busy:true, msg:""}; P.rerender();
    const r = await sb.auth.signInWithOtp({email, options:{emailRedirectTo:location.origin + location.pathname}});
    signin.busy = false;
    if(r.error){ signin.msg = /rate|seconds/i.test(r.error.message) ? "Please wait a minute, then try again." : "The email could not be sent. Check the address and try again."; }
    else { signin.stage = "sent"; signin.msg = ""; }
    return P.rerender();
  }
  if(act === "restart"){ signin = {stage:"idle", email:signin.email, busy:false, msg:""}; return P.rerender(); }
  if(act === "verify"){
    const token = ($("#cgCode").value || "").replace(/\s/g, "");
    if(!/^\d{6,10}$/.test(token)){ signin.msg = "Type the code from the email."; return P.rerender(); }
    signin.busy = true; P.rerender();
    const r = await sb.auth.verifyOtp({email:signin.email, token, type:"email"});
    signin.busy = false;
    if(r.error){ signin.msg = "That code didn't work. Check it, or ask for a new email."; return P.rerender(); }
    return; // onAuthStateChange reloads into the account
  }
  if(act === "signout"){
    if(!confirm("Sign out? Your prayers stay safe in your account and will be removed from this device until you sign in again.")) return;
    await removeThisDevicePush();
    clearDeviceCopies();
    await sb.auth.signOut();
    location.reload();
    return;
  }
  if(act === "rem-save"){
    const p = readRemForm();
    if(p.enabled && !p.days.length){ remMsg = "Choose at least one day."; return P.rerender(); }
    lsSet("cp.reminders", p);
    if(!(cloudConfigured && P.signedIn)){
      remMsg = p.enabled ? "Saved. Reminders will start once you have an account." : "Saved. Reminders are off.";
      return P.rerender();
    }
    if(p.enabled && isIOS() && !isInstalled()){ remMsg = "Saved. Add the app to your Home Screen and turn reminders on there to receive them."; await saveReminderSettings(p).catch(()=>{}); return P.rerender(); }
    remBusy = true;
    let perm = "default";
    try { if(p.enabled && pushSupported()) perm = await Notification.requestPermission(); } catch(err){}
    P.rerender();
    try {
      if(p.enabled && pushSupported() && perm === "granted") await ensurePushSubscription();
      await saveReminderSettings(p);
      if(!p.enabled) remMsg = "Saved. Reminders are off.";
      else if(!pushSupported()) remMsg = "Saved, but this browser can't show notifications.";
      else if(perm !== "granted") remMsg = "Saved, but notifications are blocked. Allow notifications for this app in your phone's Settings, then save again.";
      else remMsg = "Saved. You'll be reminded on "+summarizeDays(p.days)+" at "+fmtTime(p.time)+".";
    } catch(err){
      console.warn(err);
      remMsg = "Your choice is saved on this device, but it couldn't reach your account yet. Try again in a moment.";
    }
    remBusy = false;
    return P.rerender();
  }
  if(act === "rem-test"){
    remBusy = true; P.rerender();
    try { await ensurePushSubscription(); const r = await callReminders({action:"test"}); remMsg = r && r.sent ? "Sent. It should arrive in a moment." : "No device is ready for reminders yet."; }
    catch(err){ console.warn(err); remMsg = "The test couldn't be sent yet. Try again in a moment."; }
    remBusy = false; return P.rerender();
  }
});
function summarizeDays(days){
  const d = [...days].sort();
  if(d.length === 7) return "every day";
  if(d.join() === "1,2,3,4,5") return "weekdays";
  if(d.join() === "0,6") return "weekends";
  return d.map(x => DAY_FULL[x]).join(", ");
}
function fmtTime(t){ const [h, m] = t.split(":").map(Number); const d = new Date(2000,0,1,h,m); return d.toLocaleTimeString(undefined, {hour:"numeric", minute:"2-digit"}); }

/* ---------------------------------------------------------------- offline + install */
if("serviceWorker" in navigator && location.protocol !== "file:"){
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(e => console.warn("Offline support unavailable", e)));
}

/* Start the app once we know whether someone is signed in. */
P.ready.finally(() => loadScript("app.js").catch(e => { console.error(e); toast("The app could not start. Please reload."); }));
})();
