const builder = document.getElementById('builder');
const names = {
  natural: 'Natural', short: 'Short extension', medium: 'Medium', long: 'Long',
  gloss: 'gloss or matte', french: 'French', chrome: 'chrome', cateye: 'cat eye',
  none: 'no art', two: 'art on two nails', full: 'art on all ten'
};

function formatTime(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

function update() {
  const picked = [...builder.querySelectorAll('input:checked')];
  const sum = (key) => picked.reduce((total, input) => total + Number(input.dataset[key]), 0);
  const parts = picked.filter((i) => i.type === 'radio').map((i) => names[i.value]);
  if (builder.elements.removal.checked) parts.push('removal first');
  document.getElementById('summary').textContent = parts.join(', ');
  document.getElementById('total').textContent = `$${sum('price')}`;
  document.getElementById('time').textContent = formatTime(sum('mins'));
  document.getElementById('status').textContent = '';
}
builder.addEventListener('change', update);
builder.addEventListener('submit', (event) => event.preventDefault());

document.querySelectorAll('.look').forEach((look) => {
  look.addEventListener('click', () => {
    ['size', 'finish', 'art'].forEach((key) => { builder.elements[key].value = look.dataset[key]; });
    builder.elements.removal.checked = false;
    update();
    document.getElementById('build').scrollIntoView();
  });
});

// Local date, so the earliest choice is right in every time zone
const today = new Date();
document.getElementById('day').min = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

document.getElementById('bookForm').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('status').textContent = 'This is a concept site, so nothing was sent. On a real site, this request would go straight to the studio.';
});
update();
