
const SITE='https://la2everest.com';
const TELEGRAM='https://t.me/La2Everest';

function openSite(){ window.open(SITE,'_blank'); }
function openCabinet(){ window.open(SITE + '/cabinet','_blank'); }
function openTelegram(){ window.open(TELEGRAM,'_blank'); }
function scrollToServers(){ document.querySelector('.server-grid').scrollIntoView({behavior:'smooth'}); }
function toast(msg){ const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2200); }
function showSoon(name){ toast(name + ': раздел будет подключён через API'); }

document.getElementById('notifyBtn').addEventListener('click', async () => {
  if (!('Notification' in window)) return toast('Уведомления не поддерживаются');
  const p = await Notification.requestPermission();
  toast(p === 'granted' ? 'Уведомления включены' : 'Доступ не разрешён');
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
