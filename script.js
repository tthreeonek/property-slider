const projects = [
  {
    title: 'ROSTOV-ON-DON, ADMIRAL.',
    city: 'Ростов-на-Дону, район Адмирал',
    area: '86 м²',
    duration: '4 месяца',
    budget: 'от 4,8 млн ₽',
    image: 'assets/project-admiral.jpg',
    alt: 'Гостиная с панорамными окнами, креслами и журнальными столиками',
  },
  {
    title: 'SOCHI THIEVES',
    city: 'Сочи, микрорайон Бытха',
    area: '74 м²',
    duration: '3 месяца',
    budget: 'от 4,2 млн ₽',
    image: 'assets/project-thieves.png',
    alt: 'SOCHI THIEVES',
  },
  {
    title: 'ROSTOV-ON-DON PATRIOTIC',
    city: 'Ростов-на-Дону, ЖК «Патриот»',
    area: '92 м²',
    duration: '5 месяцев',
    budget: 'от 5,1 млн ₽',
    image: 'assets/project-patriotic.jpg',
    alt: 'ROSTOV-ON-DON PATRIOTIC',
  },
];

const elements = {
  city: document.querySelector('#project-city'),
  area: document.querySelector('#project-area'),
  duration: document.querySelector('#project-duration'),
  budget: document.querySelector('#project-budget'),
  image: document.querySelector('#project-image'),
  navigation: document.querySelector('.project-slider__navigation'),
  dots: document.querySelector('.project-slider__dots'),
  currentNumber: document.querySelector('#current-number'),
  totalNumber: document.querySelector('#total-number'),
};

let activeIndex = 0;
const padNumber = (number) => String(number).padStart(2, '0');

function createControls() {
  projects.forEach((project, index) => {
    const link = document.createElement('a');
    link.className = 'project-slider__tab';
    link.href = `#project-${index + 1}`;
    link.textContent = project.title;
    link.dataset.slideIndex = index;
    link.setAttribute('aria-controls', 'project-image');
    elements.navigation.append(link);

    const dot = document.createElement('button');
    dot.className = 'project-slider__dot';
    dot.type = 'button';
    dot.dataset.slideIndex = index;
    dot.setAttribute('aria-label', `Show project ${index + 1}: ${project.title}`);
    elements.dots.append(dot);
  });
}

function showSlide(index) {
  activeIndex = (index + projects.length) % projects.length;
  const project = projects[activeIndex];

  elements.city.textContent = project.city;
  elements.area.textContent = project.area;
  elements.duration.textContent = project.duration;
  elements.budget.textContent = project.budget;
  elements.image.src = project.image;
  elements.image.alt = project.alt;
  elements.currentNumber.textContent = padNumber(activeIndex + 1);
  elements.totalNumber.textContent = padNumber(projects.length);

  elements.navigation.querySelectorAll('.project-slider__tab').forEach((link, linkIndex) => {
    const isActive = linkIndex === activeIndex;
    link.classList.toggle('is-active', isActive);
    if (isActive) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });

  elements.dots.querySelectorAll('.project-slider__dot').forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeIndex;
    dot.classList.toggle('is-active', isActive);
    dot.setAttribute('aria-pressed', String(isActive));
  });
}

createControls();
showSlide(activeIndex);

document.querySelector('.project-slider__arrow--previous').addEventListener('click', () => showSlide(activeIndex - 1));
document.querySelector('.project-slider__arrow--next').addEventListener('click', () => showSlide(activeIndex + 1));

elements.navigation.addEventListener('click', (event) => {
  const link = event.target.closest('[data-slide-index]');
  if (!link) return;
  event.preventDefault();
  showSlide(Number(link.dataset.slideIndex));
});

elements.dots.addEventListener('click', (event) => {
  const dot = event.target.closest('[data-slide-index]');
  if (dot) showSlide(Number(dot.dataset.slideIndex));
});

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') showSlide(activeIndex - 1);
  if (event.key === 'ArrowRight') showSlide(activeIndex + 1);
});
