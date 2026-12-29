// Clé privée de l'acheteur (reste sur son téléphone) et notifications de messages
const chatKey=make=>{let k=localStorage.getItem('ucl_key');if(!k&&make){k=crypto.randomUUID()+crypto.randomUUID();localStorage.setItem('ucl_key',k)}return k};
async function askNotif(){if(!('Notification'in window))return alert('Sur iPhone, ajoutez d’abord l’application à l’écran d’accueil.');await Notification.requestPermission();poll()}
async function poll(){try{const jobs=[];if(chatKey())jobs.push(['b',chatKey()]);const{data}=await sb.auth.getSession();if(data.session)jobs.push(['v',null]);
for(const[side,k]of jobs){const r=await sb.rpc('chat_list',{p_key:k});if(r.error)continue;const n=r.data.reduce((a,c)=>a+c.unread,0),old=Number(localStorage.getItem('ucl_n'+side)||0);localStorage.setItem('ucl_n'+side,n);
document.querySelectorAll('[data-unread="'+side+'"]').forEach(e=>e.textContent=n?' ('+n+')':'');
if(n>old&&window.Notification&&Notification.permission==='granted'){const o={body:n+' message(s) non lu(s)',icon:'ucl-v3-icon-192.png',tag:'ucl-'+side,data:'marche.html?'+(side==='v'?'v=vendeur':'v=discussions')};
const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(reg)reg.showNotification('UCL MARKET PLACE',o);else new Notification('UCL MARKET PLACE',o)}}}catch(e){}}
setTimeout(poll,1500);setInterval(poll,20000);
// Installation de l'application
let inst_=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst_=e});
async function installer(){if(inst_){inst_.prompt();await inst_.userChoice;inst_=null}else alert('Dans Chrome : menu ⋮ puis « Installer l’application » ou « Ajouter à l’écran d’accueil ». Sur iPhone : Safari, Partager, « Sur l’écran d’accueil ».')}
