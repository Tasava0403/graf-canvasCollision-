const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const window_height = window.innerHeight;
const window_width = window.innerWidth;

canvas.height = window_height;
canvas.width = window_width;
canvas.style.background = "#1a1a1a";

// Contador de objetos eliminados
let score = 0;

// 🎨 Clase para los objetos que caen
class FallingObject {
    constructor(x, y, size, color, speed, shape) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.color = color;
        this.speed = speed;
        this.shape = shape; // "trebol", "hoja", "flor"
        this.markedForDeletion = false;
    }

    draw(context) {
        context.save();
        context.translate(this.x, this.y);
        context.fillStyle = this.color;

        if (this.shape === "trebol") this.drawTrebol(context);
        else if (this.shape === "hoja") this.drawHoja(context);
        else if (this.shape === "flor") this.drawFlor(context);

        context.restore();
    }

    // 🍀 Trébol
    drawTrebol(context) {
        const r = this.size / 4;
        context.beginPath();
        for (let i = 0; i < 3; i++) {
            const angle = (i * 2 * Math.PI) / 3;
            const cx = Math.cos(angle) * r;
            const cy = Math.sin(angle) * r;
            context.moveTo(0, 0);
            context.arc(cx, cy, r, 0, Math.PI * 2);
        }
        // Tallo
        context.moveTo(0, 0);
        context.lineTo(0, this.size / 2);
        context.closePath();
        context.fill();
    }

    // 🍂 Hoja
    drawHoja(context) {
        const w = this.size;
        const h = this.size * 1.5;
        context.beginPath();
        context.moveTo(0, 0);
        context.bezierCurveTo(w / 2, -h / 2, w / 2, h / 2, 0, h);
        context.bezierCurveTo(-w / 2, h / 2, -w / 2, -h / 2, 0, 0);
        context.fill();
    }

    // 🌸 Flor
    drawFlor(context) {
        const petals = 6;
        const r = this.size / 3;
        context.beginPath();
        for (let i = 0; i < petals; i++) {
            const angle = (i * 2 * Math.PI) / petals;
            const cx = Math.cos(angle) * r * 1.5;
            const cy = Math.sin(angle) * r * 1.5;
            context.moveTo(0, 0);
            context.arc(cx, cy, r, 0, Math.PI * 2);
        }
        context.fill();

        // Centro de la flor
        context.beginPath();
        context.fillStyle = "#FFD700";
        context.arc(0, 0, r / 2, 0, Math.PI * 2);
        context.fill();
    }

    update() {
        this.y += this.speed;

        // Si sale del canvas, reaparece arriba
        if (this.y > window_height + this.size) {
            this.resetPosition();
        }
    }

    // Detecta si se hace clic sobre la figura
    isClicked(mouseX, mouseY) {
        return (
            mouseX > this.x - this.size &&
            mouseX < this.x + this.size &&
            mouseY > this.y - this.size &&
            mouseY < this.y + this.size
        );
    }

    // Regenerar con valores nuevos
    resetPosition() {
        this.x = Math.random() * (window_width - this.size * 2) + this.size;
        this.y = -this.size;
        this.speed = Math.random() * 3 + 1; // 1 a 4
        this.color = getRandomColor();
        this.shape = getRandomShape();
    }
}

// 🌈 Función para colores aleatorios
function getRandomColor() {
    const colors = [
        "#00FF7F", // Verde primavera
        "#ADFF2F", // Verde amarillento
        "#FF69B4", // Rosa
        "#FFD700", // Amarillo
        "#FF4500", // Naranja
        "#00CED1", // Turquesa
        "#8A2BE2"  // Violeta
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// 🍀 Hoja o flor aleatoria
function getRandomShape() {
    const shapes = ["trebol", "hoja", "flor"];
    return shapes[Math.floor(Math.random() * shapes.length)];
}

// 🌟 Array de objetos
let objects = [];

// Generar objetos iniciales
function generateObjects(n) {
    for (let i = 0; i < n; i++) {
        const size = Math.random() * 40 + 30;
        const x = Math.random() * (window_width - size * 2) + size;
        const y = Math.random() * -window_height;
        const color = getRandomColor();
        const speed = Math.random() * 3 + 1;
        const shape = getRandomShape();
        objects.push(new FallingObject(x, y, size, color, speed, shape));
    }
}

// 🎯 Detectar clic del mouse
canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    for (let obj of objects) {
        if (obj.isClicked(mouseX, mouseY)) {
            obj.markedForDeletion = true;
            score++;
            break;
        }
    }
});

// 🧮 Mostrar contador
function drawScore(context) {
    context.fillStyle = "#fff";
    context.font = "22px Arial";
    context.textAlign = "right";
    context.fillText(`Eliminados: ${score}`, window_width - 20, 30);
}

// 🎞️ Animación principal
function animate() {
    ctx.clearRect(0, 0, window_width, window_height);

    // Actualizar y dibujar
    objects.forEach(obj => {
        obj.update();
        obj.draw(ctx);
    });

    // Eliminar y regenerar
    objects = objects.map(obj => {
        if (obj.markedForDeletion) {
            const size = Math.random() * 40 + 30;
            const x = Math.random() * (window_width - size * 2) + size;
            const color = getRandomColor();
            const speed = Math.random() * 3 + 1;
            const shape = getRandomShape();
            return new FallingObject(x, -size, size, color, speed, shape);
        }
        return obj;
    });

    // Dibujar marcador
    drawScore(ctx);

    requestAnimationFrame(animate);
}

// 🌼 Iniciar
generateObjects(15);
animate();
