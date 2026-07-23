const colorBtn = document.getElementById('colorBtn');
colorBtn.addEventListener('click', () => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
});

const circleBtn = document.getElementById('circleBtn');
circleBtn.addEventListener('click', () => {
  const circle = document.createElement('div');
  circle.classList.add('circle');

  const size = 50 + Math.random() * 100;
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  circle.style.width = `${size}px`;
  circle.style.height = `${size}px`;
  circle.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  circle.style.left = `${Math.random() * (window.innerWidth - size)}px`;
  circle.style.top = `${Math.random() * (window.innerHeight - size)}px`;

  document.body.appendChild(circle);
});
