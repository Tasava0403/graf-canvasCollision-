const canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

// Obtiene las dimensiones de la pantalla actual
const window_height = window.innerHeight;
const window_width = window.innerWidth;
canvas.height = window_height;
canvas.width = window_width;
canvas.style.background = "#ff8";

class Circle {
    constructor(x, y, radius, color, text, speed) {
        this.posX = x;
        this.posY = y;
        this.radius = radius;
        this.color = color;
        this.originalColor = color; // Guardar el color original
        this.text = text;
        this.speed = speed;
        this.dx = (Math.random() < 0.5 ? -1 : 1) * this.speed;
        this.dy = (Math.random() < 0.5 ? -1 : 1) * this.speed;
        this.isFlashing = false; // Indica si está en “flash” azul
    }

    draw(context) {
        context.beginPath();
        context.strokeStyle = this.color;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = "20px Arial";
        context.fillText(this.text, this.posX, this.posY);
        context.lineWidth = 2;
        context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
        context.stroke();
        context.closePath();
    }

    update(context) {
        this.posX += this.dx;
        this.posY += this.dy;

        // Rebote en los bordes
        if (this.posX + this.radius > window_width || this.posX - this.radius < 0) {
            this.dx = -this.dx;
        }
        if (this.posY + this.radius > window_height || this.posY - this.radius < 0) {
            this.dy = -this.dy;
        }

        this.draw(context);
    }

    checkCollision(otherCircle) {
        const dx = this.posX - otherCircle.posX;
        const dy = this.posY - otherCircle.posY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < this.radius + otherCircle.radius;
    }

    // Método que gestiona el comportamiento de colisión
    handleCollision(otherCircle) {
        // Cambiar dirección de ambos círculos
        this.dx = -this.dx;
        this.dy = -this.dy;
        otherCircle.dx = -otherCircle.dx;
        otherCircle.dy = -otherCircle.dy;

        // Activar “flash” azul en ambos
        this.flashBlue();
        otherCircle.flashBlue();
    }

    // Efecto visual: flashea azul y vuelve al color original
    flashBlue() {
        if (!this.isFlashing) {
            this.isFlashing = true;
            const prevColor = this.color;
            this.color = "#0000FF"; // Azul temporal
            setTimeout(() => {
                this.color = this.originalColor;
                this.isFlashing = false;
            }, 150); // 150 ms de flash
        }
    }
}

// Crear un array para almacenar N círculos
let circles = [];

// Función para generar círculos aleatorios
function generateCircles(n) {
    for (let i = 0; i < n; i++) {
        let radius = Math.random() * 30 + 20;
        let x = Math.random() * (window_width - radius * 2) + radius;
        let y = Math.random() * (window_height - radius * 2) + radius;
        let color = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
        let speed = Math.random() * 2 + 1;
        let text = `C${i + 1}`;
        circles.push(new Circle(x, y, radius, color, text, speed));
    }
}

// Función para manejar las colisiones
function detectCollisions() {
    for (let i = 0; i < circles.length; i++) {
        for (let j = i + 1; j < circles.length; j++) {
            if (circles[i].checkCollision(circles[j])) {
                circles[i].handleCollision(circles[j]);
            }
        }
    }
}

// Función de animación
function animate() {
    ctx.clearRect(0, 0, window_width, window_height);

    detectCollisions(); // Verificar colisiones

    circles.forEach(circle => {
        circle.update(ctx);
    });

    requestAnimationFrame(animate);
}

// Iniciar animación
generateCircles(20);
animate();

