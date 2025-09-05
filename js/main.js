const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

/* Ajuste del canvas pequeño y centrado */
function resizeCanvas() {
  const maxW = Math.min(900, window.innerWidth - 48);
  const maxH = Math.min(540, window.innerHeight - 220);
  const w = Math.max(320, Math.floor(maxW));
  const h = Math.max(240, Math.floor(maxH));
  canvas.width = w;
  canvas.height = h;
}
resizeCanvas();

function randomColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue} 80% 55%)`;
}

class Circle {
  constructor(x, y, radius, color, text, speed) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = String(text ?? "");
    this.speed = speed;
    this.dx = (Math.random() < 0.5 ? -1 : 1) * this.speed;
    this.dy = (Math.random() < 0.5 ? -1 : 1) * this.speed;
  }

  draw(context) {
    context.beginPath();
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 16px Arial";
    context.fillStyle = "#fff";
    context.fillText(this.text, this.posX, this.posY);
    context.lineWidth = 3;
    context.strokeStyle = this.color;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.stroke();
    context.closePath();
  }

  update(context) {
    const nextX = this.posX + this.dx;
    const nextY = this.posY + this.dy;

    if (nextX + this.radius > canvas.width || nextX - this.radius < 0) {
      this.dx = -this.dx;
      this.color = randomColor();
    }
    if (nextY + this.radius > canvas.height || nextY - this.radius < 0) {
      this.dy = -this.dy;
      this.color = randomColor();
    }

    this.posX += this.dx;
    this.posY += this.dy;

    this.draw(context);
  }
}

/* Crear 10 círculos */
const arrayCircle = [];
for (let i = 0; i < 10; i++) {
  const radius = Math.floor(Math.random() * 41) + 20;
  const x = Math.random() * (canvas.width - 2 * radius) + radius;
  const y = Math.random() * (canvas.height - 2 * radius) + radius;
  const speed = Math.random() * 4 + 1;
  const color = randomColor();
  arrayCircle.push(new Circle(x, y, radius, color, i + 1, speed));
}

window.addEventListener("resize", () => {
  resizeCanvas();
  for (const c of arrayCircle) {
    c.posX = Math.min(Math.max(c.posX, c.radius), canvas.width - c.radius);
    c.posY = Math.min(Math.max(c.posY, c.radius), canvas.height - c.radius);
  }
});

function loop() {
  requestAnimationFrame(loop);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const c of arrayCircle) c.update(ctx);
}
loop();
