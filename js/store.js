const ADMINS=['azzamabdallah293@gmail.com','itcadmin@gmail.com'];
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const user=()=>read('user',null);
const isAdmin=u=>u&&ADMINS.includes(u.email);
const appts=()=>read('appointments',[]);
function guard(admin){const u=user();if(!u)location.replace('login.html');else if(admin&&!isAdmin(u))location.replace('sam-clinic-dashboard.html')}
function logout(){localStorage.removeItem('user');location.href='index.html'}
