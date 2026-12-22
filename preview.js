// The full-size image links also work without scripting.
const choices = document.querySelectorAll('.feature button');
const previews = document.querySelectorAll('.preview');
const viewer = document.querySelector('dialog');

function selectPreview(choice) {
  for (const button of choices) {
    button.setAttribute('aria-pressed', String(button === choice));
  }
  for (const preview of previews) {
    preview.hidden = preview.id !== choice.getAttribute('aria-controls');
  }
}

for (const button of choices) {
  button.addEventListener('click', () => selectPreview(button));
}
selectPreview(choices[0]);
document.documentElement.classList.add('interactive');

if (typeof viewer.showModal === 'function') {
  for (const preview of previews) {
    preview.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const photo = preview.querySelector('img').cloneNode();
      photo.loading = 'eager';
      viewer.append(photo);
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => viewer.querySelector('img')?.remove());
}
