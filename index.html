<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>TaskPK</title>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.58.0/dist/umd/supabase.min.js"></script>
<script>window.supabase||document.write('<script src="https://unpkg.com/@supabase/supabase-js@2.58.0/dist/umd/supabase.js"><\/script>')</script>
<script>
function showErr(m){var v=document.getElementById('view');if(v)v.innerHTML='<div class="card"><b>Error</b><p>'+String(m)+'</p></div>'}
window.onerror=function(m){showErr(m)};
window.onunhandledrejection=function(e){showErr(e.reason&&e.reason.message||e.reason)};
</script>
<style>
:root{--ink:#10231c;--bg:#eef5f1;--card:#fff;--g:#0b6e4f;--gold:#f2a900;--line:#cfe0d8;--mut:#5b7268}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
header{background:var(--g);color:#fff;display:flex;justify-content:space-between;align-items:center;padding:12px 16px}
header b{font-size:20px;letter-spacing:.3px}
main{max-width:560px;margin:0 auto;padding:14px 14px 80px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:12px}
.bal{background:var(--g);color:#fff;border:0}
.bal h1{margin:2px 0 0;font-size:40px;color:var(--gold)}
input,select,textarea{width:100%;padding:11px;margin:5px 0;border:1px solid var(--line);border-radius:8px;font:inherit;background:#fff}
button,.btn{background:var(--g);color:#fff;border:0;border-radius:8px;padding:10px 16px;font:inherit;font-weight:600;cursor:pointer;text-decoration:none;display:inline-block}
button.s,.btn.s{padding:6px 12px;font-size:14px}
button.o{background:transparent;color:#fff;border:1px solid #fff}
button.no{background:#b3261e}
button.link{background:none;color:var(--g);padding:4px}
.tag{background:#fff3cf;border-radius:6px;padding:2px 8px;font-size:13px;font-weight:600}
p{margin:6px 0;color:var(--mut)}
h3{margin:18px 0 8px}
nav{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid var(--line);display:flex}
nav button{flex:1;background:none;color:var(--mut);border-radius:0;padding:14px 4px;font-size:14px}
nav button.on{color:var(--g);box-shadow:inset 0 -3px 0 var(--gold)}
#toast{position:fixed;top:64px;left:50%;transform:translateX(-50%);background:var(--ink);color:#fff;padding:10px 16px;border-radius:8px;display:none;z-index:9;max-width:90%}
.row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
</style>
</head>
<body>
<header><b>TaskPK</b><button class="o s" id="out" style="display:none" onclick="logout()">Log out</button></header>
<nav id="nav" style="display:none"></nav>
<main id="view"></main>
<div id="toast"></div>

<script>
const SUPABASE_URL = 'https://rzsfgfrjgdfxkmdynznt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ghY-CX3OE5zBuLzTg3xPBw_3_mEnVi8';
const OFFERWALL_URL = 'offers.html';
const MIN_WITHDRAW = 3;

if(!window.supabase)throw new Error('Could not load the Supabase library. Check your internet connection or ad-blocker.');
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = s => document.querySelector(s);
const V = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let me = null, mode = 'login';

function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',3500)}

async function init(){
  const {data:{session}} = await sb.auth.getSession();
  session ? enter() : authView();
}

function authView(){
  $('#nav').style.display='none';$('#out').style.display='none';
  V.innerHTML=`<div class="card"><h3 style="margin-top:0">${mode==='login'?'Log in':'Create account'}</h3>
  <input id="em" type="email" placeholder="Email" autocomplete="email">
  <input id="pw" type="password" placeholder="Password (at least 6 characters)" autocomplete="current-password">
  <div class="row"><button onclick="doAuth()">${mode==='login'?'Log in':'Create account'}</button>
  <button class="link" onclick="mode=mode==='login'?'signup':'login';authView()">${mode==='login'?'New here? Create an account':'Already have an account? Log in'}</button></div></div>`;
}
async function doAuth(){
  const email=$('#em').value.trim(), password=$('#pw').value;
  if(!email||password.length<6)return toast('Enter your email and a password of at least 6 characters');
  const r = mode==='login' ? await sb.auth.signInWithPassword({email,password}) : await sb.auth.signUp({email,password});
  if(r.error)return toast(r.error.message);
  if(!r.data.session)return toast('Please confirm your email, then log in');
  enter();
}
async function logout(){await sb.auth.signOut();me=null;mode='login';authView()}

async function refresh(){
  const {data:{user}} = await sb.auth.getUser();
  const {data,error} = await sb.from('re_profiles').select('*').eq('id',user.id).single();
  if(error){toast('Could not load profile: '+error.message);return false}
  me=data;return true;
}
async function enter(){
  if(!await refresh())return;
  $('#out').style.display='inline-block';
  const tabs=[['home','Home'],['tasks','Tasks'],['offers','Offers'],['withdraw','Withdraw']];
  if(me.is_admin)tabs.push(['admin','Admin']);
  $('#nav').innerHTML=tabs.map(t=>`<button data-t="${t[0]}" onclick="go('${t[0]}')">${t[1]}</button>`).join('');
  $('#nav').style.display='flex';
  go('home');
}
const views={home,tasks,offers,withdraw,admin};
async function go(t){
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  V.innerHTML='<div class="card">Loading...</div>';
  await views[t]();
}

async function home(){
  await refresh();
  V.innerHTML=`<div class="card bal"><small>Your balance</small><h1>$${Number(me.balance).toFixed(2)}</h1></div>
  <div class="card"><b>${esc(me.email)}</b><p>Complete tasks and offers to earn. Minimum withdrawal is $${MIN_WITHDRAW}.</p></div>`;
}

async function tasks(){
  const [t,c]=await Promise.all([
    sb.from('re_tasks').select('*').eq('active',true).order('id',{ascending:false}),
    sb.from('re_claims').select('task_id,status').eq('user_id',me.id)]);
  const st={};(c.data||[]).forEach(x=>st[x.task_id]=x.status);
  V.innerHTML=(t.data||[]).map(x=>`<div class="card"><b>${esc(x.title)}</b> <span class="tag">$${esc(x.reward)}</span>
  <p>${esc(x.description)}</p><div class="row">
  ${x.url?`<a class="btn s" target="_blank" rel="noopener" href="${esc(x.url)}">Open task</a>`:''}
  ${st[x.id]?`<span class="tag">${esc(st[x.id])}</span>`:`<button class="s" onclick="submitTask(${x.id})">Submit proof</button>`}
  </div></div>`).join('')||'<div class="card">No tasks right now. Please check back soon.</div>';
}
async function submitTask(id){
  const p=prompt('Enter your proof (username, screenshot link or a short note):');
  if(!p)return;
  const {error}=await sb.rpc('submit_task',{t:id,p});
  toast(error?(error.code==='23505'?'You already submitted this task':error.message):'Proof sent. It will be reviewed soon.');
  tasks();
}

async function offers(){
  const link=OFFERWALL_URL+'?uid='+encodeURIComponent(me.id);
  V.innerHTML=`<div class="card"><b>Offers</b><p>Open the offers, complete one, and your reward is added to your balance once the offer is confirmed. This can take a few minutes.</p>
  <a class="btn" target="_blank" rel="noopener" href="${esc(link)}">Open offers</a></div>
  <div class="card"><p>Enter real information. Offers with false or fake details can be cancelled and no reward is paid.</p></div>`;
}

async function withdraw(){
  await refresh();
  const {data}=await sb.from('re_withdrawals').select('*').eq('user_id',me.id).order('id',{ascending:false});
  V.innerHTML=`<div class="card bal"><small>Balance</small><h1>$${Number(me.balance).toFixed(2)}</h1></div>
  <div class="card"><b>Request a withdrawal</b>
  <select id="wm"><option>USDT (TRC20)</option><option>Binance Pay</option><option>JazzCash</option><option>Easypaisa</option></select>
  <input id="wa" placeholder="Wallet address / account number">
  <input id="wn" type="number" step="0.01" placeholder="Amount in $ (minimum ${MIN_WITHDRAW})">
  <button onclick="reqW()">Request withdrawal</button></div>
  <h3>My requests</h3>`+((data||[]).map(w=>`<div class="card">$${esc(w.amount)} · ${esc(w.method)} <span class="tag">${esc(w.status)}</span></div>`).join('')||'<div class="card">No requests yet.</div>');
}
async function reqW(){
  const a=$('#wa').value.trim(), amt=Number($('#wn').value);
  if(!a||!amt)return toast('Enter your account and the amount');
  const {error}=await sb.rpc('request_withdraw',{m:$('#wm').value,a,amt});
  toast(error?error.message:'Request sent');
  withdraw();
}

async function admin(){
  if(!me.is_admin){home();return}
  const [c,w]=await Promise.all([
    sb.from('re_claims').select('*,re_tasks(title,reward)').eq('status','pending').order('id'),
    sb.from('re_withdrawals').select('*').eq('status','pending').order('id')]);
  V.innerHTML=`<div class="card"><b>New task</b>
  <input id="tt" placeholder="Title"><textarea id="td" placeholder="What should users do?"></textarea>
  <input id="tu" placeholder="Link (https://...)"><input id="tr" type="number" placeholder="Reward ($)">
  <button onclick="addTask()">Add task</button></div>
  <h3>Proofs (${(c.data||[]).length})</h3>`+
  ((c.data||[]).map(x=>`<div class="card"><b>${esc(x.re_tasks?.title)}</b> <span class="tag">$${esc(x.re_tasks?.reward)}</span>
  <p>${esc(x.email)}<br>${esc(x.proof)}</p><div class="row">
  <button class="s" onclick="rv('admin_review_claim',{c:${x.id},ok:true})">Approve</button>
  <button class="s no" onclick="rv('admin_review_claim',{c:${x.id},ok:false})">Reject</button></div></div>`).join('')||'<div class="card">No pending proofs.</div>')+
  `<h3>Withdrawals (${(w.data||[]).length})</h3>`+
  ((w.data||[]).map(x=>`<div class="card"><b>$${esc(x.amount)}</b> · ${esc(x.method)}
  <p>${esc(x.email)}<br>${esc(x.account)}</p><div class="row">
  <button class="s" onclick="rv('admin_review_withdraw',{w:${x.id},ok:true})">Mark paid</button>
  <button class="s no" onclick="rv('admin_review_withdraw',{w:${x.id},ok:false})">Reject</button></div></div>`).join('')||'<div class="card">No pending withdrawals.</div>');
}
async function addTask(){
  const title=$('#tt').value.trim(), reward=Number($('#tr').value), url=$('#tu').value.trim();
  if(!title||!reward)return toast('Title and reward are required');
  if(url&&!/^https?:\/\//i.test(url))return toast('Link must start with https://');
  const {error}=await sb.from('re_tasks').insert({title,description:$('#td').value.trim(),url:url||null,reward});
  toast(error?error.message:'Task added');
  if(!error)admin();
}
async function rv(fn,args){
  const {error}=await sb.rpc(fn,args);
  toast(error?error.message:'Done');
  admin();
}
init();
</script>
</body>
</html>
