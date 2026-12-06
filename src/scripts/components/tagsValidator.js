// Вариант 5: разбор строки хештегов и отрисовка бейджей.
const tagsPattern = /^#([a-zA-Zа-яА-ЯёЁ0-9_]+)(\s*,\s*#[a-zA-Zа-яА-ЯёЁ0-9_]+)*$/;
const storagePrefix = 'mesto-lr4-tags:';

export function parseTags(value) {
  if (!tagsPattern.test(value)) return [];
  return value.split(',').map((tag) => tag.trim());
}

// API исходного проекта принимает только name и link.
// Сохраняем хештеги по ID карточки в браузере.
export function saveTags(cardId, tags) {
  localStorage.setItem(storagePrefix + cardId, JSON.stringify(tags));
}

export function getTags(cardId) {
  try {
    const tags = JSON.parse(localStorage.getItem(storagePrefix + cardId) || '[]');
    return Array.isArray(tags) ? tags.filter((tag) => typeof tag === 'string') : [];
  } catch {
    return [];
  }
}

export function removeTags(cardId) {
  localStorage.removeItem(storagePrefix + cardId);
}

export function renderTags(cardElement, tags) {
  const container = cardElement.querySelector('.card__tags');
  container.replaceChildren();
  tags.forEach((tag) => {
    const badge = document.createElement('span');
    badge.classList.add('card__tag');
    badge.textContent = tag;
    container.append(badge);
  });
}
