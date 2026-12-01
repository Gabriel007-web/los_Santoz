// Add approved assets with name, filename, width and height once available.
const references = [];

export function loadMascots() {
  const groups = document.querySelectorAll('[data-mascots]');

  for (const { name, filename, width, height } of references) {
    for (const group of groups) {
      const label = [...group.children].find(child => child.textContent === name);
      if (!label) continue;
      const image = document.createElement('img');
      image.alt = name;
      image.width = width;
      image.height = height;
      image.addEventListener('load', () => {
        label.replaceWith(image);
        if ([...groups].every(group => group.querySelectorAll('img').length === group.children.length)) {
          document.querySelector('[data-mascot-note]').hidden = true;
        }
      }, { once: true });
      image.src = new URL(`../../assets/characters/${filename}`, import.meta.url);
    }
  }
}

