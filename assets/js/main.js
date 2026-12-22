const video = document.querySelector('video');
const play = document.querySelector('#play');
play.onclick = () => video.play();
video.onplay = () => play.hidden = true;
video.onended = () => play.hidden = false;

const buy = document.querySelector('#buy');
buy.onclick = () => document.querySelector('dialog').showModal();
const clock = document.querySelector('#clock');
const offerDates = document.querySelectorAll('[data-offer-date]');

function updateCountdown() {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const secondsLeft = Math.ceil((midnight - now) / 1000);
  const localDate = [
    now.getDate(),
    now.getMonth() + 1
  ].map(value => String(value).padStart(2, '0')).join('/');

  clock.textContent = [
    Math.floor(secondsLeft / 3600),
    Math.floor(secondsLeft / 60) % 60,
    secondsLeft % 60
  ].map(value => String(value).padStart(2, '0')).join(':');

  offerDates.forEach(date => {
    if (date.textContent !== localDate) {
      date.textContent = localDate;
    }
  });

  setTimeout(updateCountdown, 1000 - now.getMilliseconds());
}

updateCountdown();
