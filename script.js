/* ==========================================================================
   Слайдер «Completed projects» — логика на чистом JavaScript, без библиотек.
   Данные всех слайдов хранятся в одном массиве; одна функция showSlide()
   обновляет все части слайдера.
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
    alt: 'Гостиная с панорамным окном, тёмными шторами, двумя креслами и круглыми столиками',
  },
  {
    tab: 'Sochi Thieves',
    city: 'Sochi',
    district: 'Thieves',
    area: '105 m2',
    time: '4 months',
    cost: 'Upon request',
    image: 'assets/project-thieves.png',
    alt: 'Столовая с фактурной стеной, телевизором на комоде и подвесной люстрой',
  },
  {
    tab: 'Rostov-on-Don Patriotic',
    city: 'Rostov-on-Don',
    district: 'Patriotic',
    area: '93 m2',
    time: '3 months',
    cost: 'Upon request',
    image: 'assets/project-patriotic.jpg',
    alt: 'Современная гостиная с полками на стене, белой тумбой под телевизор и журнальным столиком на сером ковре',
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

/* Приводит любой индекс в диапазон по кругу: -1 -> последний, length -> 0. */
function normalizeIndex(index) {
  const count = slides.length;
  return ((index % count) + count) % count;
}

/* Единая функция переключения слайда: обновляет содержимое,
   активную ссылку над слайдером и активную точку. */
function showSlide(index) {
  currentIndex = normalizeIndex(index);
  const slide = slides[currentIndex];

  /* Город выводится в две строки: город — первая, район — вторая. */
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

  /* Перезапускает анимацию появления фото при каждом переключении. */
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

/* --- Управляющие элементы ------------------------------------------------- */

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

/* Клавиатура: стрелки влево/вправо переключают слайды по кругу. */
document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') showSlide(currentIndex - 1);
  if (event.key === 'ArrowRight') showSlide(currentIndex + 1);
});

showSlide(currentIndex);
