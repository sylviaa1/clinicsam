// SAMPLE DATA: replace with your clinic's specialties and doctors (days: 0 = Sunday)
const DATA={'Dermatology':[{n:'Dr. Karim Haddadi',days:[0,2,4],fee:3000}],'Cardiology':[{n:'Dr. Gabgob Soufian',days:[1,3],fee:3500}],'Veterinary':[{n:'Dr. Ismail Abdi',days:[0,1,2,3,4],fee:2500}],'Dentistry':[{n:'Dr. Lina Mansouri',days:[0,1,3],fee:2000}]};
const TIMES=['09:00','09:30','10:00','11:00','14:00','15:00'];
const app=document.getElementById('app');
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const list=appts();
let step=1,b={};
const doc=()=>DATA[b.spec].find(d=>d.n===b.doc);
const taken=t=>list.some(a=>a.doctor===b.doc&&a.date===b.date&&a.time===t&&a.status!=='Rejected');
const chip=(k,v,label,off)=>`<button type="button" data-k="${k}" data-v="${v}" class="${b[k]===v?'sel':''}" ${off?'disabled':''}>${label}</button>`;
const back='<button type="button" data-go="back">Back</button>';
const next=ok=>`<div class="row">${step>1?back:''}<button type="button" class="go" data-go="next" ${ok?'':'disabled'}>Continue</button></div>`;
const field=(k,label,req,area)=>`<label>${label}${area?`<textarea name="${k}">${esc(b[k])}</textarea>`:`<input name="${k}" value="${esc(b[k])}" ${req?'required':''}>`}</label>`;
function days(){const out=[];for(let i=1;out.length<8;i++){const d=new Date();d.setDate(d.getDate()+i);if(doc().days.includes(d.getDay()))out.push(d)}return out}
function views(){
 if(step===1)return `<h2>Choose a specialty</h2><div class="grid">${Object.keys(DATA).map(s=>chip('spec',s,s)).join('')}</div>${next(b.spec)}`;
 if(step===2)return `<h2>Choose your doctor</h2><div class="grid">${DATA[b.spec].map(d=>chip('doc',d.n,`<b>${d.n}</b><br>${d.fee} DZD`)).join('')}</div>${next(b.doc)}`;
 if(step===3)return `<h2>Pick a day and time</h2><div class="grid">${days().map(d=>chip('date',iso(d),d.toLocaleDateString('en',{weekday:'short',day:'numeric',month:'short'}))).join('')}</div>${b.date?`<div class="row">${TIMES.map(t=>chip('time',t,t,taken(t))).join('')}</div>`:''}${next(b.time)}`;
 if(step===4)return `<h2>About your visit</h2><form>${field('name','Your full name',1)}${field('reason','Reason for the visit',1)}${field('allergy','Allergies (for example penicillin)')}${field('notes','Additional notes',0,1)}<div class="row">${back}<button class="go">Book an appointment</button></div></form>`;
 return `<h2>How would you like to pay?</h2><p>${esc(b.doc)}, ${b.date} at ${b.time}<br><b>${doc().fee} DZD</b></p><div class="grid">${chip('pay','Card','💳 By card')}${chip('pay','Cash','💵 Cash at the clinic')}</div>${b.pay==='Card'?'<p>Demo card only. No money is taken.</p><label>Card number<input readonly value="4242 4242 4242 4242"></label><label>Expiry<input readonly value="12/30"></label>':''}<div class="row">${back}<button class="go" data-go="pay" ${b.pay?'':'disabled'}>${b.pay==='Card'?'Pay (demo)':'Confirm appointment'}</button></div>`}
function render(){app.innerHTML=`<h1>Book your appointment</h1><p>Step ${step} of 5 <a href="sam-clinic-dashboard.html">My dashboard</a></p><div class="steps">${[1,2,3,4,5].map(i=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div><br><section class="box">${views()}</section>`}
app.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const {k,v,go,cancel}=t.dataset;
 if(k){b[k]=v;if(k==='spec'){delete b.doc;delete b.date;delete b.time}if(k==='doc'){delete b.date;delete b.time}if(k==='date')delete b.time;return render()}
 if(go==='next'){step++;render()}if(go==='back'){step--;render()}
 if(go==='pay'){if(taken(b.time)){step=3;delete b.time;return render()}write('appointments',[...appts(),{id:Date.now(),email:user().email,patient:b.name,doctor:b.doc,service:b.spec,date:b.date,time:b.time,reason:b.reason,allergy:b.allergy,notes:b.notes,pay:b.pay,status:'Pending'}]);location.href='sam-clinic-dashboard.html'}});
app.addEventListener('input',e=>{if(e.target.name)b[e.target.name]=e.target.value});
app.addEventListener('submit',e=>{e.preventDefault();step=5;render()});
render();
