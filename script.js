const badge = document.querySelector('.badge');
const boxes = document.querySelectorAll('.box');

if (badge) {
  badge.addEventListener('click', () => {
    badge.textContent = 'Interactive demo active';
    badge.classList.add('pulse');
    setTimeout(() => badge.classList.remove('pulse'), 900);
  });
}

boxes.forEach(box => {
  box.addEventListener('mouseenter', () => box.classList.add('hovered'));
  box.addEventListener('mouseleave', () => box.classList.remove('hovered'));
});
