
const enterBtn = document.getElementById('enterBtn');
const introScreen = document.getElementById('intro-screen');
const doorCard = document.getElementById('doorCard');

enterBtn.addEventListener('click', () => {
  introScreen.style.display = 'none';
  doorCard.style.opacity = '1';
});


doorCard.addEventListener('click', () => {
  doorCard.classList.toggle('open');
});

