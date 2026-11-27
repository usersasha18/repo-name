const defaultProjectData = {
  cardHeadings: [
    'Разбирайся в темах',
    'Закрепляй знания',
    'Замечай свой прогресс',
  ],
};

const projectDataStorageKey = 'projectDataV1';
let projectData = defaultProjectData;

try {
  const savedProjectData = localStorage.getItem(projectDataStorageKey);
  if (savedProjectData) {
    const parsedProjectData = JSON.parse(savedProjectData);
    if (
      Array.isArray(parsedProjectData.cardHeadings) &&
      parsedProjectData.cardHeadings.length === defaultProjectData.cardHeadings.length &&
      parsedProjectData.cardHeadings.every((heading) => typeof heading === 'string')
    ) {
      projectData = parsedProjectData;
    }
  }

  localStorage.setItem(projectDataStorageKey, JSON.stringify(projectData));
} catch (error) {
  console.warn('Не удалось загрузить или сохранить projectData в localStorage.', error);
}

document.querySelectorAll('[data-card-heading]').forEach((heading) => {
  const index = Number(heading.dataset.cardHeading);
  const value = projectData.cardHeadings[index];
  if (typeof value === 'string') heading.textContent = value;
});

const mainHeading = document.querySelector('#hero-title');

if (mainHeading) {
  mainHeading.textContent = 'Учиться проще вместе.';
}

const subjectSection = document.querySelector('#subjects');
const startButtons = document.querySelectorAll('a[href="#subjects"]');

startButtons.forEach((button) => {
  button.addEventListener('click', (event) => {
    if (!subjectSection) return;

    event.preventDefault();
    subjectSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', '#subjects');
  });
});
