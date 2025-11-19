const slides = [
  '1.jpg',
  '2.jpg',
  '3.jpg',
  '4.jpg',
  '5.jpg',
  '6.jpg',
  '7.jpg',
  '8.jpg'
];

const imageElement = document.getElementById('slide-image');
const dots = Array.from(document.querySelectorAll('.dot'));
const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');

let currentIndex = 0;
let timerId = null;

function updateSlide(index) {
  currentIndex = (index + slides.length) % slides.length;
  imageElement.src = slides[currentIndex];
  imageElement.alt = `Jazz inspired video game artwork ${currentIndex + 1}`;
  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentIndex);
    dot.setAttribute('aria-selected', idx === currentIndex);
    dot.setAttribute('tabindex', idx === currentIndex ? '0' : '-1');
  });
}

function showNext() {
  updateSlide(currentIndex + 1);
}

function showPrev() {
  updateSlide(currentIndex - 1);
}

function resetTimer() {
  if (timerId) {
    clearInterval(timerId);
  }
  timerId = setInterval(showNext, 10000);
}

prevButton.addEventListener('click', () => {
  showPrev();
  resetTimer();
});

nextButton.addEventListener('click', () => {
  showNext();
  resetTimer();
});

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const index = Number(dot.dataset.index);
    updateSlide(index);
    resetTimer();
  });

  dot.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const index = Number(dot.dataset.index);
      updateSlide(index);
      resetTimer();
    }
  });
});

resetTimer();
