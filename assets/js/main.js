const dialog = document.querySelector('dialog');
function showMessage(title, message) {
  dialog.querySelector('h3').textContent = title;
  dialog.querySelector('p').textContent = message;
  dialog.showModal();
}

document.querySelectorAll('[data-plan]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.checkout) {
      location.href = button.dataset.checkout;
      return;
    }
    showMessage(button.dataset.plan, 'O link de pagamento desta versão ainda não foi cadastrado.');
  });
});

document.querySelector('#contact').addEventListener('click', () => {
  showMessage('Atendimento em demonstração', 'O canal de WhatsApp ainda não está disponível nesta prévia.');
});

// Virada do ano: conta até 2027 (horário de Brasília). Depois disso, as faixas trocam o texto sozinhas.
const newYear = Date.parse('2027-01-01T00:00:00-03:00');
const clocks = document.querySelectorAll('time[role="timer"]');

function updateCountdown() {
  const left = Math.ceil((newYear - Date.now()) / 1000);
  const over = left <= 0;
  document.querySelectorAll('[data-virada-antes]').forEach(text => { text.hidden = over; });
  document.querySelectorAll('[data-virada-depois]').forEach(text => { text.hidden = !over; });
  clocks.forEach(clock => { clock.hidden = over; });
  if (over) return;
  const days = Math.floor(left / 86400);
  const hours = [Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60]
    .map(value => String(value).padStart(2, '0')).join(':');
  clocks.forEach(clock => { clock.textContent = (days ? days + 'd ' : '') + hours; });
  setTimeout(updateCountdown, 1000 - Date.now() % 1000);
}
updateCountdown();

// 3ª dobra: cronômetro ligado ao prazo final de data-prazo, no index.html.
// Como conta até uma data fixa, recarregar a página não reinicia a contagem.
const promo = document.querySelector('.urgencia');
const promoEnd = Date.parse(promo.dataset.prazo);
const promoClock = promo.querySelector('.cronometro');

function updatePromo() {
  const left = Math.ceil((promoEnd - Date.now()) / 1000);
  if (!(left > 0)) {
    promo.hidden = true;
    return;
  }
  const groups = [
    [Math.floor(left / 86400), 'DIAS'],
    [Math.floor(left / 3600) % 24, 'HORAS'],
    [Math.floor(left / 60) % 60, 'MINUTOS'],
    [left % 60, 'SEGUNDOS']
  ];
  // Dias e horas só aparecem enquanto faltar mais de um dia ou de uma hora.
  while (groups.length > 2 && groups[0][0] === 0) groups.shift();
  if (Number(promoClock.dataset.grupos) !== groups.length) {
    promoClock.dataset.grupos = groups.length;
    promoClock.replaceChildren(...groups.map(([, label]) => {
      const group = document.createElement('div');
      const name = document.createElement('span');
      name.textContent = label;
      group.append(document.createElement('b'), name);
      return group;
    }));
  }
  groups.forEach(([value], i) => {
    promoClock.children[i].firstChild.textContent = String(value).padStart(2, '0');
  });
  promo.hidden = false;
  setTimeout(updatePromo, 1000 - Date.now() % 1000);
}
updatePromo();

const material = document.querySelector('.material');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  material.classList.add('anima');
  const reveal = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(entry => {
      entry.target.classList.add('visivel');
      reveal.unobserve(entry.target);
    });
  }, { threshold: .12 });
  material.querySelectorAll('.bloco').forEach(block => reveal.observe(block));
}

// Linhas, marca-texto e riscos entram quando aparecem na tela
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const scenes = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(entry => {
      entry.target.classList.remove('aguarda');
      scenes.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -18% 0px' });
  document.querySelectorAll('[data-cena]').forEach(scene => {
    scene.classList.add('aguarda');
    scenes.observe(scene);
  });
}
