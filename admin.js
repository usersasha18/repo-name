const STORAGE_KEY = 'projectDataV1';
const DEFAULT_PROJECT_DATA = {
  cardHeadings: [
    'Разбирайся в темах',
    'Закрепляй знания',
    'Замечай свой прогресс',
  ],
};

// Учебный пример: значение находится в клиентском коде и не является защитой.
const DEMO_PASSWORD = 'studybuddy-demo';
const loginForm = document.querySelector('#login-form');
const editorForm = document.querySelector('#editor-form');
const loginMessage = document.querySelector('#login-message');
const saveMessage = document.querySelector('#save-message');
const headingInputs = [
  document.querySelector('#heading-1'),
  document.querySelector('#heading-2'),
  document.querySelector('#heading-3'),
];

function readProjectData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROJECT_DATA;

    const parsed = JSON.parse(raw);
    if (
      Array.isArray(parsed.cardHeadings) &&
      parsed.cardHeadings.length === DEFAULT_PROJECT_DATA.cardHeadings.length &&
      parsed.cardHeadings.every((heading) => typeof heading === 'string')
    ) {
      return parsed;
    }
  } catch (error) {
    console.warn('Не удалось прочитать projectData из localStorage.', error);
  }
  return DEFAULT_PROJECT_DATA;
}

function fillEditor() {
  const data = readProjectData();
  headingInputs.forEach((input, index) => {
    input.value = data.cardHeadings[index];
  });
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const enteredPassword = new FormData(loginForm).get('password');

  if (enteredPassword !== DEMO_PASSWORD) {
    loginMessage.textContent = 'Пароль не совпал. Для демо используйте пароль, заданный в admin.js.';
    return;
  }

  loginMessage.textContent = '';
  fillEditor();
  loginForm.hidden = true;
  editorForm.hidden = false;
});

editorForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const cardHeadings = headingInputs.map((input) => input.value.trim());

  if (cardHeadings.some((heading) => !heading)) {
    saveMessage.textContent = 'Заполни все три заголовка.';
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cardHeadings }));
    saveMessage.textContent = 'Сохранено. Обнови главную страницу, чтобы увидеть изменения.';
  } catch (error) {
    saveMessage.textContent = 'Не удалось сохранить данные в этом браузере.';
    console.warn('Не удалось сохранить projectData в localStorage.', error);
  }
});

document.querySelector('#logout-button').addEventListener('click', () => {
  editorForm.hidden = true;
  loginForm.reset();
  loginMessage.textContent = '';
  loginForm.hidden = false;
});
