function randomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return { r, g, b };
}

function changeBackgroundColor() {
  const { r, g, b } = randomRGB();
  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

function createCircle() {
  const circle = document.createElement('div');
  circle.classList.add('circle');

  const size = 50 + Math.random() * 100;
  const { r, g, b } = randomRGB();

  circle.style.width = `${size}px`;
  circle.style.height = `${size}px`;
  circle.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  circle.style.borderRadius = '50%';
  circle.style.position = 'absolute';
  circle.style.pointerEvents = 'none';
  circle.style.left = `${Math.random() * (window.innerWidth - size)}px`;
  circle.style.top = `${Math.random() * (window.innerHeight - size)}px`;

  document.body.appendChild(circle);
}

function clearToWhite() {
  document.body.style.backgroundColor = 'white';
  const circles = document.body.querySelectorAll('.circle');
  circles.forEach((circle) => circle.remove());
}

function init() {
  const colorBtn = document.getElementById('colorBtn');
  const circleBtn = document.getElementById('circleBtn');
  const clearBtn = document.getElementById('clearBtn');

  if (colorBtn) {
    colorBtn.addEventListener('click', changeBackgroundColor);
  }

  if (circleBtn) {
    circleBtn.addEventListener('click', createCircle);
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', clearToWhite);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { randomRGB, changeBackgroundColor, createCircle, clearToWhite, init };
}

init();
