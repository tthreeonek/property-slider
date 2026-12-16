const projects = [
  {
    title: 'Завершённые проекты',
    tab: 'Квартира у моря, Енисейск',
    city: 'Енисейск, Россия',
    area: '82 м²',
    duration: '4 месяца',
    budget: 'от 4,8 млн ₽',
    description: 'Светлая квартира с панорамными окнами и спокойной палитрой. Натуральные материалы и мягкий текстиль создают уютное пространство для отдыха.',
    image: 'assets/apartment-riverside.jpg',
    alt: 'Гостиная квартиры с панорамным окном, креслами и видом на воду',
  },
  {
    title: 'Завершённые проекты',
    tab: 'Квартира в центре',
    city: 'Москва, Россия',
    area: '96 м²',
    duration: '5 месяцев',
    budget: 'от 5,6 млн ₽',
    description: 'Современная классика в тёплых оттенках: выразительная фактура стен, лаконичная мебель и продуманный свет для повседневной жизни.',
    image: 'assets/apartment-classic.jpg',
    alt: 'Гостиная с фактурными светлыми стенами, диваном и обеденной зоной',
  },
  {
    title: 'Завершённые проекты',
    tab: 'Резиденция на побережье',
    city: 'Сочи, Россия',
    area: '118 м²',
    duration: '6 месяцев',
    budget: 'от 7,2 млн ₽',
    description: 'Минималистичный интерьер с чистыми линиями и естественным светом. Открытая планировка объединяет гостиную, столовую и кухню.',
    image: 'assets/apartment-modern.jpg',
    alt: 'Современная гостиная с минималистичной мебелью и большим телевизором',
  },
];

const elements = {
  description: document.querySelector('#project-description'),
  city: document.querySelector('#project-city'),
  area: document.querySelector('#project-area'),
  duration: document.querySelector('#project-duration'),
  budget: document.querySelector('#project-budget'),
  image: document.querySelector('#project-image'),
  caption: document.querySelector('#project-caption'),
  currentNumber: document.querySelector('#current-number'),
  totalNumber: document.querySelector('#total-number'),
  navigation: document.querySelector('.project-slider__navigation'),
  dots: document.querySelector('.project-slider__dots'),
};

let activeIndex = 0;
const padNumber = (number) => String(number).padStart(2, '0');

function createControls() {
  projects.forEach((project, index) => {
    const link = document.createElement('a');
    link.className = 'project-slider__tab';
    link.href = `#project-${index + 1}`;
    link.textContent = project.tab;
    link.dataset.slideIndex = index;
    link.setAttribute('aria-controls', 'project-image');
    elements.navigation.append(link);

    const dot = document.createElement('button');
    dot.className = 'project-slider__dot';
    dot.type = 'button';
    dot.dataset.slideIndex = index;
    dot.setAttribute('aria-label', `Показать проект ${index + 1}: ${project.tab}`);
    elements.dots.append(dot);
  });
}

function showSlide(index) {
  activeIndex = (index + projects.length) % projects.length;
  const project = projects[activeIndex];

  elements.description.textContent = project.description;
  elements.city.textContent = project.city;
  elements.area.textContent = project.area;
  elements.duration.textContent = project.duration;
  elements.budget.textContent = project.budget;
  elements.image.src = project.image;
  elements.image.alt = project.alt;
  elements.caption.textContent = project.tab;
  elements.currentNumber.textContent = padNumber(activeIndex + 1);
  elements.totalNumber.textContent = padNumber(projects.length);

  elements.navigation.querySelectorAll('.project-slider__tab').forEach((link, linkIndex) => {
    const isActive = linkIndex === activeIndex;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  elements.dots.querySelectorAll('.project-slider__dot').forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeIndex;
    dot.classList.toggle('is-active', isActive);
    dot.setAttribute('aria-pressed', String(isActive));
  });
}

createControls();
showSlide(activeIndex);

document.querySelector('.project-slider__arrow--previous').addEventListener('click', () => {
  showSlide(activeIndex - 1);
});

document.querySelector('.project-slider__arrow--next').addEventListener('click', () => {
  showSlide(activeIndex + 1);
});

elements.navigation.addEventListener('click', (event) => {
  const link = event.target.closest('[data-slide-index]');
  if (!link) return;
  event.preventDefault();
  showSlide(Number(link.dataset.slideIndex));
});

elements.dots.addEventListener('click', (event) => {
  const dot = event.target.closest('[data-slide-index]');
  if (!dot) return;
  showSlide(Number(dot.dataset.slideIndex));
});

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft') showSlide(activeIndex - 1);
  if (event.key === 'ArrowRight') showSlide(activeIndex + 1);
});
