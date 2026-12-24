const dialog = document.querySelector('dialog');
function showMessage(title, message) {
  dialog.querySelector('h3').textContent = title;
  dialog.querySelector('p').textContent = message;
  dialog.showModal();
}

document.querySelectorAll('[data-plan]').forEach(button => {
  button.addEventListener('click', () => {
    showMessage(button.dataset.plan, 'Compra simulada. Nenhum pagamento ou cadastro será realizado.');
  });
});

document.querySelector('#contact').addEventListener('click', () => {
  showMessage('Atendimento em demonstração', 'O canal de WhatsApp ainda não está disponível nesta prévia.');
});

const stage = document.querySelector('#samples');
const cards = [...stage.children];
const [prev, next] = document.querySelectorAll('.samples .controls button');
const caption = document.querySelector('.samples .controls span');
const viewer = document.createElement('dialog');
viewer.className = 'sample-view';
viewer.innerHTML = '<button aria-label="Fechar">×</button>';
document.body.append(viewer);
viewer.onclick = event => {
  if (event.target === viewer || event.target.tagName === 'BUTTON') viewer.close();
};
viewer.onclose = () => viewer.lastElementChild.remove();
let current = 1;
function select(index) {
  current = (index + cards.length) % cards.length;
  cards.forEach((card,i) => {
    const offset = (i-current+7)%5-2;
    card.dataset.offset = offset;
    card.tabIndex = offset === 0 ? 0 : -1;
    card.inert = Math.abs(offset) > 1;
  });
  caption.textContent = (current || cards.length)+' / 5　'+(cards[current].querySelector('img').alt || 'Videoaula');
}
prev.onclick = () => select(current-1);
next.onclick = () => select(current+1);
stage.parentElement.onkeydown = e => {
  if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  select(current+(e.key === 'ArrowLeft' ? -1 : 1));
  if (stage.contains(e.target)) cards[current].focus({preventScroll:true});
};
let initialX, swiped = false;
stage.onpointerdown = e => { initialX = e.clientX; swiped = false; };
stage.onpointerup = e => {
  const dx = e.clientX-initialX;
  if (Math.abs(dx)>34) { swiped = true; select(current-Math.sign(dx)); }
};
cards.forEach((card,i) => {
  card.querySelector('img').draggable = false;
  card.onclick = e => {
    if (swiped && e.detail) return;
    if (current !== i) return select(i);
    const media = i ? card.querySelector('img').cloneNode() : document.createElement('video');
    if (!i) {
      media.src = 'kit/aula-01.mp4';
      media.controls = media.playsInline = media.muted = true;
    }
    viewer.setAttribute('aria-label',card.getAttribute('aria-label'));
    viewer.append(media);
    viewer.showModal();
    if (!i) media.play().catch(()=>{});
  };
});
select(current);

const clocks = document.querySelectorAll('time[role="timer"]');
const offerDates = document.querySelectorAll('[data-offer-date]');

function updateCountdown() {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const secondsLeft = Math.ceil((midnight - now) / 1000);
  const localDate = [
    now.getDate(),
    now.getMonth() + 1
  ].map(value => String(value).padStart(2, '0')).join('/');

  const countdown = [
    Math.floor(secondsLeft / 3600),
    Math.floor(secondsLeft / 60) % 60,
    secondsLeft % 60
  ].map(value => String(value).padStart(2, '0')).join(':');

  clocks.forEach(clock => { clock.textContent = countdown; });
  offerDates.forEach(date => {
    if (date.textContent !== localDate) {
      date.textContent = localDate;
    }
  });

  setTimeout(updateCountdown, 1000 - now.getMilliseconds());
}

updateCountdown();
