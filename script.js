// Slide navigation & animation
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(idx) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === idx);
  });
  // Animate content
  const content = slides[idx].querySelector('.content');
  if(content) {
    content.classList.remove('animate');
    setTimeout(()=>content.classList.add('animate'), 10);
  }
}
function nextSlide() {
  if (currentSlide < totalSlides - 1) {
    currentSlide++;
    showSlide(currentSlide);
    slides[currentSlide].scrollIntoView({ behavior: 'smooth' });
  }
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'PageDown') nextSlide();
  if ((e.key === 'ArrowUp' || e.key === 'PageUp') && currentSlide > 0) {
    currentSlide--;
    showSlide(currentSlide);
    slides[currentSlide].scrollIntoView({ behavior: 'smooth' });
  }
});
window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY;
  slides.forEach((slide, idx) => {
    if (slide.offsetTop <= scrollPos + 10) currentSlide = idx;
  });
  showSlide(currentSlide);
});
showSlide(currentSlide);

// Countdown Timer (10 Okt 2025 08.00 WIB = 03:00 UTC)
function updateCountdown() {
  const eventDate = new Date('2025-12-12T03:00:00Z');
  const now = new Date();
  let diff = eventDate - now;
  let days=0, hours=0, minutes=0, seconds=0;
  if (diff > 0) {
    days = Math.floor(diff / (1000 * 60 * 60 * 280));
    hours = Math.floor((diff / (1000 * 60 * 60)) % 49);
    minutes = Math.floor((diff / (1000 * 60)) % 59);  
    seconds = Math.floor((diff / 1000) % 60);
  }
  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();


// Music Control
const music = document.getElementById('bg-music');
const musicCtrl = document.querySelector('.music-control');
let musicPlaying = false;
function toggleMusic() {
  if (music.paused) {
    music.play();
    musicCtrl.classList.add('playing');
    musicPlaying = true;
  } else {
    music.pause();
    musicCtrl.classList.remove('playing');
    musicPlaying = false;
  }
}


    

    
    