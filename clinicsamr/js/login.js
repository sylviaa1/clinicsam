f.onsubmit=async e=>{e.preventDefault();const u={email:email.value.trim().toLowerCase()};
if(u.email==='azzamabdallah293@gmail.com'){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(f.querySelector('[type=password]').value));
if([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')!=='d45741ef8f9367136fbb75460bf5f1e381eb4ce59fa88b3cd944de9534c53633'){msg.textContent='Password is incorrect';return}}
write('user',u);location.href=isAdmin(u)?'admin.html':'sam-clinic-dashboard.html'};
