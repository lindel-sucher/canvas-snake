const canvas = document.getElementById("myCanvas");
const ctx    = canvas.getContext("2d");
canvas.width  = window.innerWidth;
canvas.height = window.innerHeight;

//track mouse
let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
window.addEventListener("mousemove", function(e) {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

//make snake
let dots = [];
let SNAKE_LENGTH = 60;

//draw
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.unshift({ x: mouse.x, y: mouse.y });
  if (dots.length > SNAKE_LENGTH) {
    dots.pop();
  }

  for (let i = 0; i < dots.length; i++) {
    let size  = (1 - i / dots.length) * 18;
    let alpha = (1 - i / dots.length);

    ctx.beginPath();
    ctx.arc(dots[i].x, dots[i].y, size, 0, Math.PI * 2);
    let hue = (i * 5) % 360;
    ctx.fillStyle = "hsla(" + hue + ", 100%, 60%, " + alpha + ")";
    ctx.fill();
  }


  requestAnimationFrame(draw);
}

draw();