const video = document.querySelector('video');
const play = document.querySelector('#play');
play.onclick = () => video.play();
video.onplay = () => play.hidden = true;
video.onended = () => play.hidden = false;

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

const slides = document.querySelector('#slides');
const [previous, next] = document.querySelectorAll('.controls button');

function updateControls() {
  previous.disabled = slides.scrollLeft <= 1;
  next.disabled = slides.scrollLeft + slides.clientWidth >= slides.scrollWidth - 1;
}

function moveCarousel(direction) {
  const distance = slides.children[1].offsetLeft - slides.children[0].offsetLeft;
  slides.scrollBy({ left: direction * distance });
}

previous.addEventListener('click', () => moveCarousel(-1));
next.addEventListener('click', () => moveCarousel(1));
slides.addEventListener('scroll', updateControls, { passive: true });
new ResizeObserver(updateControls).observe(slides);
updateControls();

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
