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
let current = 0;
function select(index) {
  current = (index + cards.length) % cards.length;
  cards.forEach((card,i) => {
    const offset = (i-current+7)%5-2;
    card.dataset.offset = offset;
    card.setAttribute('aria-hidden', String(offset !== 0));
  });
  caption.textContent = (current+1)+' / '+cards.length+'　'+cards[current].querySelector('img').alt;
}
prev.onclick = () => select(current-1);
next.onclick = () => select(current+1);
stage.parentElement.onkeydown = e => {
  if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  select(current+(e.key === 'ArrowLeft' ? -1 : 1));
};
let initialX;
stage.onpointerdown = e => {
  initialX = e.clientX;
  stage.setPointerCapture(e.pointerId);
};
stage.onpointerup = e => {
  const dx = e.clientX-initialX;
  if (Math.abs(dx)>34) select(current-Math.sign(dx));
};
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
