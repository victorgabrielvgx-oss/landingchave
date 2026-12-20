const video = document.querySelector('video');
const play = document.querySelector('#play');
play.onclick = () => video.play();
video.onplay = () => play.hidden = true;
video.onended = () => play.hidden = false;

const buy = document.querySelector('#buy');
buy.onclick = () => document.querySelector('dialog').showModal();
const end = Date.parse('2026-12-21T00:00:00-03:00');
function tick() {
  const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
  document.querySelector('#clock').textContent = [Math.floor(left/3600),Math.floor(left/60)%60,left%60]
    .map(n => String(n).padStart(2,'0')).join(':');
  if (left) return setTimeout(tick, 1000);
  document.querySelectorAll('#prazo,.deadline').forEach(el => el.textContent = 'Oferta de lançamento encerrada');
  document.querySelector('header .cta').textContent = 'Conheça o método ↓';
  document.querySelector('header .cta').href = '#video';
  document.querySelectorAll('.price,strong,.band a,#oferta .trust').forEach(el => el.hidden = true);
  buy.disabled = true;
  buy.textContent = 'Oferta encerrada';
}
tick();
