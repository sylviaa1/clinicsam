guard();
const nice=d=>new Date(d+'T00:00').toLocaleDateString('en',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
function draw(){
  const u=user();if(!u)return;
  const mine=appts().filter(x=>x.email===u.email);
  const up=mine.filter(x=>['Pending','Accepted'].includes(x.status)&&new Date(x.date+'T'+x.time)>new Date()).sort((p,q)=>(p.date+p.time).localeCompare(q.date+q.time));
  const n=up[0];
  who.textContent=u.email.split('@')[0];av.textContent=u.email[0].toUpperCase();mail.textContent=u.email;
  document.getElementById('up').textContent=up.length;all.textContent=mine.length;ok.textContent=mine.filter(x=>x.status==='Accepted').length;
  nextWhen.textContent=n?nice(n.date)+' at '+n.time:'No appointment yet';
  nextWho.textContent=n?n.doctor+', '+n.service:'';
  cancel.hidden=!n;
  cancel.onclick=()=>{if(confirm('Cancel this appointment?')){write('appointments',appts().filter(x=>x.id!==n.id));draw()}};
  rows.innerHTML='<tr><th>Date</th><th>Doctor</th><th>Service</th><th>Status</th></tr>';
  if(!mine.length)rows.insertRow().innerHTML='<td colspan="4">No appointments yet. Use Book appointment to add one.</td>';
  mine.forEach(x=>{const tr=rows.insertRow();[nice(x.date)+', '+x.time,x.doctor,x.service].forEach(v=>tr.insertCell().textContent=v);const g=document.createElement('span');g.className='badge '+x.status;g.textContent=x.status;tr.insertCell().append(g)});
}
draw();addEventListener('storage',draw);
