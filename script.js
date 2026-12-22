const chair = document.querySelector('#chair');
const position = { x: -1.4, y: 0, z: -3 };

// Keep a value between a minimum and a maximum
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

document.querySelectorAll('#controls button').forEach((button) => {
  button.addEventListener('click', () => {
    position.x = clamp(position.x + Number(button.dataset.x), -1.9, 1.9);
    position.z = clamp(position.z + Number(button.dataset.z), -3.4, -0.5);
    chair.setAttribute('position', position);
  });
});
