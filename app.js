const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function show(v){$$('.view').forEach(x=>x.classList.toggle('active',x.id==='view-'+v));$('#side').classList.remove('open')}
$$('[data-view]').forEach(b=>b.onclick=()=>show(b.dataset.view));
$('#menuBtn').onclick=()=>$('#side').classList.toggle('open');
function speak(t){try{speechSynthesis.resume();let u=new SpeechSynthesisUtterance(t);u.lang='en-CA';u.rate=0.96;u.pitch=1;let vs=speechSynthesis.getVoices();let saved=localStorage.getItem('mkVoice');u.voice=vs.find(v=>v.name===saved)||vs.find(v=>/natural|neural|online/i.test(v.name)&&/^en/i.test(v.lang))||vs.find(v=>/en[-_]CA/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}addEventListener('pointerdown',()=>{try{speechSynthesis.resume();speechSynthesis.getVoices()}catch(e){}},{once:true});
function add(t,c){if(c==='ai')speak(t);let d=document.createElement('div');d.className=c;d.textContent=t;$('#msgs').append(d);scrollTo(0,1e9)}
$('#form').onsubmit=e=>{e.preventDefault();let v=$('#input').value.trim();if(!v)return;add(v,'me');$('#input').value='';add(reply(v),'ai')};
function reply(v){let q=v.toLowerCase().trim();if(/^(hi|hello|hey)/.test(q))return'Hi MK. I am MK AI. How can I help you?';if(q.includes('how are you'))return'I am good, MK. How are you?';if(q.includes('your name'))return'My name is MK AI. I am your own AI.';if(q.includes('/agent'))return'Agent ready. Tell me the job.';if(q.includes('open'))return'Okay. PC must be paired first for real PC apps.';if(q.includes('school')){show('school');return'What class? What assignment?'}if(q.includes('thank'))return'You are welcome, MK.';if(q.includes('bye'))return'Bye MK. Talk soon.';return'Okay MK. Tell me a bit more, and I will help.'}
let rec;$('#hold').onpointerdown=()=>{$('#status').textContent='Listening…';let R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){add('Voice not supported in this browser. Type instead.','ai');return}rec=new R();rec.onresult=e=>{let t=e.results[0][0].transcript;add(t,'me');add(reply(t),'ai')};rec.start()};
$('#hold').onpointerup=()=>{$('#status').textContent='Ready';rec&&rec.stop()};
const catalog=[['Gaming chair',200],['Desk',250],['Monitor',350],['Keyboard',80],['Mouse',60],['Headset',100],['Mic + boom',120],['Webcam',80],['Controller',80],['XXL mousepad',30],['LED strips',40],['Hexagon panels',80],['Shelf',50],['PC',2300],['Accessories pack',150],['Gaming PC high end',2300],['Second monitor',300],['Monitor arm',60],['RGB fans',80],['White case',180],['2TB SSD',180],['32GB RAM',140],['L desk',300],['Hexagon LED',90],['Wall shelf',60],['Plant decor',30],['Cable kit',25]];
let total=0;catalog.forEach(([n,p])=>{let d=document.createElement('div');d.className='item';d.innerHTML=`<span>${n} — ${p} dollars</span>`;let b=document.createElement('button');b.textContent='Add';b.onclick=()=>{total+=p;$('#total').textContent=total};d.append(b);$('#items').append(d)});
$('#saveAssign').onclick=()=>{let li=document.createElement('li');li.textContent=$('#cls').value+': '+$('#assign').value;$('#assignList').append(li);localStorage.setItem('assign',$('#assignList').innerHTML)};
$('#assignList').innerHTML=localStorage.getItem('assign')||'';
let deferred;addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
async function install(){if(deferred){deferred.prompt();await deferred.userChoice}else show('install')}

if('serviceWorker'in navigator)navigator.serviceWorker.register('service-worker.js');

let stream;
let callRec,calling=false;function listenCall(){let R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R||!calling)return;callRec=new R();callRec.lang='en-CA';callRec.onresult=e=>{let t=e.results[0][0].transcript;$('#callStatus').textContent='You: '+t;speak(reply(t))};callRec.onend=()=>{if(calling)setTimeout(listenCall,600)};try{callRec.start()}catch(e){}}
async function startCall(video){calling=true;$('#callScreen').classList.add('open');$('#callStatus').textContent=video?'Video call':'Voice call';speak('Hi MK, I am MK AI. I can hear you. Say hello.');setTimeout(listenCall,1800);try{stream=await navigator.mediaDevices.getUserMedia({video:video,audio:true});$('#cam').srcObject=stream;$('#cam').style.display=video?'block':'none'}catch(e){$('#callStatus').textContent='Camera/mic blocked. Allow permission.'}}
$('#callBtn').onclick=()=>startCall(false);$('#videoBtn').onclick=()=>startCall(true);
$('#endBtn').onclick=()=>{calling=false;try{callRec&&callRec.stop()}catch(e){}speechSynthesis.cancel();stream&&stream.getTracks().forEach(t=>t.stop());$('#callScreen').classList.remove('open')};
$('#muteBtn').onclick=()=>{stream&&stream.getAudioTracks().forEach(t=>t.enabled=!t.enabled)};
$('#camBtn').onclick=()=>startCall(true);
$('#photo').onchange=e=>{let f=e.target.files[0];if(!f)return;let img=document.createElement('img');img.src=URL.createObjectURL(f);img.className='sent';$('#msgs').append(img);add('Picture sent. I see it, MK.','ai')};

$('#agentForm').onsubmit=e=>{e.preventDefault();let v=$('#agentInput').value.trim();if(!v)return;let d=document.createElement('div');d.className='me';d.textContent=v;$('#agentMsgs').append(d);let a=document.createElement('div');a.className='ai';a.textContent='Agent job saved: '+v;speak(a.textContent);$('#agentMsgs').append(a);$('#agentInput').value=''};

function openSchool(u,t){speak(t);window.open(u,'_blank')}
function pcSay(t){document.querySelector('#pcStatus').textContent=t;speak(t)}

document.querySelectorAll('#view-powers li').forEach(li=>{li.style.cursor='pointer';li.onclick=()=>{let t=li.textContent;speak(t+' is on.');if(/school/i.test(t))show('school');else if(/agent/i.test(t))show('agent');else if(/build/i.test(t))show('build');else if(/pc/i.test(t))show('pc');else show('chat')}});

// v7 persistent memory + backend chat + voice choice + agent tasks
let history=JSON.parse(localStorage.getItem('mkHistory')||'[]');
function saveHist(){localStorage.setItem('mkHistory',JSON.stringify(history.slice(-50)));renderMem()}
function renderMem(){let e=document.querySelector('#memList');if(e)e.innerHTML=history.slice(-8).map(m=>'<div class="item">'+m.role+': '+m.content.slice(0,90)+'</div>').join('')||'No memory yet'}
function clearMemory(){history=[];saveHist();speak('Memory deleted.')}
function saveBackend(){localStorage.setItem('mkBackend',document.querySelector('#backendUrl').value.trim());document.querySelector('#backendStatus').textContent='Saved. Real AI will use this backend.';speak('Backend saved.')}
let bu=document.querySelector('#backendUrl');if(bu)bu.value=localStorage.getItem('mkBackend')||'';
async function aiReply(v){history.push({role:'user',content:v});let url=localStorage.getItem('mkBackend');let out;
 if(url){try{let r=await fetch(url.replace(/\/$/,'')+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history})});let d=await r.json();out=d.reply||d.error||reply(v)}catch(e){out='Backend not reachable. Check backend URL.'}}
 else out=reply(v);
 history.push({role:'assistant',content:out});saveHist();return out}
// override form to async backend
document.querySelector('#form').onsubmit=async e=>{e.preventDefault();let v=document.querySelector('#input').value.trim();if(!v)return;add(v,'me');document.querySelector('#input').value='';add(await aiReply(v),'ai')};
function loadVoices(){let s=document.querySelector('#voiceSel');if(!s)return;let vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));s.innerHTML=vs.map((v,i)=>'<option value="'+i+'">'+v.name+'</option>').join('');s.onchange=()=>{localStorage.setItem('mkVoice',vs[s.value].name);speak('Voice changed. Hi MK, I am MK AI.')}}speechSynthesis.onvoiceschanged=loadVoices;loadVoices();renderMem();

document.querySelector('#soundBtn').onclick=()=>{let q=document.querySelector('#input').value.trim();let last=[...document.querySelectorAll('#msgs .ai')].pop();speak(q||(last?last.textContent:'Hi MK'))};
// video call: force camera preview on
let oldStart=startCall;startCall=async function(video){await oldStart(video);if(video){let c=document.querySelector('#cam');c.style.display='block';c.muted=true;try{await c.play()}catch(e){}document.querySelector('#callStatus').textContent='Video call - camera on'}};
document.querySelector('#videoBtn').onclick=()=>startCall(true);document.querySelector('#callBtn').onclick=()=>startCall(false);

// v9 agent center progress
let jobs=JSON.parse(localStorage.getItem('mkJobs')||'[]');
function renderJobs(){let e=document.querySelector('#agentMsgs');if(!e)return;e.innerHTML='<div class="ai">Agent Center. Tell me a job.</div>'+jobs.map((x,i)=>'<div class="item"><span>'+x.text+'<br><small>'+x.status+'</small></span><button onclick="doneJob('+i+')">Done</button></div>').join('')}
function doneJob(i){jobs[i].status='Done';localStorage.setItem('mkJobs',JSON.stringify(jobs));renderJobs();speak('Job done.')}
document.querySelector('#agentForm').onsubmit=e=>{e.preventDefault();let v=document.querySelector('#agentInput').value.trim();if(!v)return;jobs.unshift({text:v,status:'Working - saved in Agent Center'});localStorage.setItem('mkJobs',JSON.stringify(jobs));document.querySelector('#agentInput').value='';renderJobs();speak('Agent job started. I saved it in Agent Center.')};
renderJobs();
