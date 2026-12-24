/* ==========================================================================
   Completed projects — slider logic (vanilla JavaScript, no libraries)
   Data of all slides is stored in one array; a single render function
   updates every part of the slider.
   ========================================================================== */

const slides = [
  {
    tab: 'Rostov-on-Don, Admiral.',
    city: 'Rostov-on-Don',
    district: 'LCD admiral',
    area: '81 m2',
    time: '3.5 months',
    cost: 'Upon request',
    image: 'assets/project-admiral.jpg',
    alt: 'Living room with a panoramic window, dark curtains, two armchairs and round coffee tables',
  },
  {
    tab: 'Sochi Thieves',
    city: 'Sochi',
    district: 'Thieves',
    area: '105 m2',
    time: '4 months',
    cost: 'Upon request',
    image: 'assets/project-thieves.png',
    alt: 'Dining room with a textured wall, a TV on a sideboard and a hanging chandelier',
  },
  {
    tab: 'Rostov-on-Don Patriotic',
    city: 'Rostov-on-Don',
    district: 'Patriotic',
    area: '93 m2',
    time: '3 months',
    cost: 'Upon request',
    image: 'assets/project-patriotic.jpg',
    alt: 'Modern living room with wall shelves, a white TV stand and a coffee table on a grey carpet',
  },
];

const slider = document.querySelector('.project-slider');

const elements = {
  tabs: slider.querySelectorAll('.project-slider__tab'),
  dots: slider.querySelectorAll('.project-slider__dot'),
  previous: slider.querySelector('.project-slider__arrow--previous'),
  next: slider.querySelector('.project-slider__arrow--next'),
  city: slider.querySelector('#project-city'),
  area: slider.querySelector('#project-area'),
  time: slider.querySelector('#project-time'),
  cost: slider.querySelector('#project-cost'),
  image: slider.querySelector('#project-image'),
};

let currentIndex = 0;

/* Brings any index into the valid ring range: -1 -> last, length -> 0. */
function normalizeIndex(index) {
  const count = slides.length;
  return ((index % count) + count) % count;
}

/* The single function that switches slides. It updates the slide content,
   the active tab above the slider and the active dot. */
function showSlide(index) {
  currentIndex = normalizeIndex(index);
  const slide = slides[currentIndex];

  /* City is shown in two lines: the city on the first, the district on the second. */
  const cityLine = document.createElement('span');
  cityLine.textContent = slide.city;
  const districtLine = document.createElement('span');
  districtLine.textContent = slide.district;
  elements.city.replaceChildren(cityLine, districtLine);

  elements.area.textContent = slide.area;
  elements.time.textContent = slide.time;
  elements.cost.textContent = slide.cost;

  elements.image.src = slide.image;
  elements.image.alt = slide.alt;

  /* Restart the fade-in animation on every switch. */
  elements.image.style.animation = 'none';
  void elements.image.offsetWidth;
  elements.image.style.animation = '';

  elements.tabs.forEach((tab, i) => {
    const isActive = i === currentIndex;
    tab.classList.toggle('is-active', isActive);
    if (isActive) {
      tab.setAttribute('aria-current', 'true');
    } else {
      tab.removeAttribute('aria-current');
    }
  });

  elements.dots.forEach((dot, i) => {
    const isActive = i === currentIndex;
    dot.classList.toggle('is-active', isActive);
    dot.setAttribute('aria-pressed', String(isActive));
  });
}

/* --- Controls ----------------------------------------------------------- */

elements.previous.addEventListener('click', () => showSlide(currentIndex - 1));
elements.next.addEventListener('click', () => showSlide(currentIndex + 1));

elements.dots.forEach((dot) => {
  dot.addEventListener('click', () => showSlide(Number(dot.dataset.slideIndex)));
});

elements.tabs.forEach((tab) => {
  tab.addEventListener('click', (event) => {
    event.preventDefault();
    showSlide(Number(tab.dataset.slideIndex));
  });
});

/* Keyboard support: left/right arrows switch slides by ring. */
document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') showSlide(currentIndex - 1);
  if (event.key === 'ArrowRight') showSlide(currentIndex + 1);
});

showSlide(currentIndex);
