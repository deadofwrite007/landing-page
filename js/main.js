// Random colorful bouncing text in the console

const text = "Hello from random JS!";
let direction = 1;
let position = 0;

function randomColor() {
  return `\x1b[38;2;${Math.floor(Math.random() * 255)};${Math.floor(Math.random() * 255)};${Math.floor(Math.random() * 255)}m`;
}

setInterval(() => {
  console.clear();
  console.log(
    randomColor() +
      " ".repeat(position) +
      text +
      "\x1b[0m"
  );

  position += direction;

  if (position > 40 || position < 0) {
    direction *= -1; // bounce
  }
}, 80);
