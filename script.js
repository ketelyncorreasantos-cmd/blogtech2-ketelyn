/* =========================================================
   1. BARRA DE PROGRESSO DE LEITURA (ARCO-ÍRIS NEON)
   ========================================================= */
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById('progress-bar').style.width = scrolled + '%';
});

/* =========================================================
   2. CONTADOR DE LIKES COM PERSISTÊNCIA (LOCALSTORAGE)
   ========================================================= */
const likeBtn = document.getElementById('likeBtn');
const likeCounter = document.getElementById('likeCounter');

// Recupera os likes gravados no LocalStorage
let likes = parseInt(localStorage.getItem('blogTechCosmicLikes')) || 58;
let isLiked = localStorage.getItem('blogTechCosmicUserLiked') === 'true';

function updateLikeUI() {
    likeCounter.innerText = likes === 1 ? `${likes} curtida` : `${likes} curtidas`;
    if (isLiked) {
        likeBtn.classList.add('liked');
        likeBtn.innerHTML = '🪐 Curtido!';
    } else {
        likeBtn.classList.remove('liked');
        likeBtn.innerHTML = '🪐 Curtir';
    }
}

likeBtn.addEventListener('click', () => {
    if (!isLiked) {
        likes++;
        isLiked = true;
    } else {
        likes--;
        isLiked = false;
    }
    // Salva a alteração para persistência após recarregar
    localStorage.setItem('blogTechCosmicLikes', likes);
    localStorage.setItem('blogTechCosmicUserLiked', isLiked);
    updateLikeUI();
});

// Inicializa o estado dos likes
updateLikeUI();

/* =========================================================
   3. BOTÃO FLUTUANTE "VOLTAR AO TOPO" (SMOOTH SCROLL)
   ========================================================= */
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 250) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* =========================================================
   4. EFEITO DE CONSTELAÇÕES, ESTRELAS E PLANETAS (CANVAS HTML5)
   ========================================================= */
const canvas = document.getElementById('canvas-bg');
const ctx = canvas.getContext('2d');

let width, height;
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Interação do mouse com os corpos celestes
const mouse = { x: null, y: null, radius: 140 };
window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});
window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
});

const rainbowColors = ['#ff007f', '#ffaa00', '#00ff66', '#00e5ff', '#b000ff'];

class CosmicParticle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.0;
        this.vy = (Math.random() - 0.5) * 1.0;
        this.color = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
        
        // Define o tipo: Planeta (com anéis), Estrela Cruz (brilhante) ou Ponto de Constelação
        const rand = Math.random();
        if (rand < 0.15) {
            this.type = 'planet';
            this.size = Math.random() * 8 + 10;
        } else if (rand < 0.45) {
            this.type = 'star';
            this.size = Math.random() * 6 + 8;
        } else {
            this.type = 'dot';
            this.size = Math.random() * 2 + 1.5;
        }

        this.angle = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.015;
    }

    // Desenha um Planeta com Anel estilo Saturno Neon
    drawPlanet(x, y, size) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(this.angle);

        // Corpo do Planeta
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fill();

        // Anel do Planeta
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.9, size * 0.25, Math.PI / 6, 0, Math.PI * 2);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ffffff';
        ctx.stroke();

        ctx.restore();
    }

    // Desenha uma Estrela de 4 pontas cintilante
    drawStar(x, y, size) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(this.angle);

        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.quadraticCurveTo(0, 0, size, 0);
        ctx.quadraticCurveTo(0, 0, 0, size);
        ctx.quadraticCurveTo(0, 0, -size, 0);
        ctx.quadraticCurveTo(0, 0, 0, -size);
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
        ctx.fill();

        ctx.restore();
    }

    // Desenha Ponto Brilhante da Constelação
    drawDot(x, y, size) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.angle += this.rotationSpeed;

        // Rebater nas bordas da tela
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Efeito de Repulsão Interativa com o cursor do mouse
        if (mouse.x !== null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius) {
                let angle = Math.atan2(dy, dx);
                let force = (mouse.radius - dist) / mouse.radius;
                this.x -= Math.cos(angle) * force * 5;
                this.y -= Math.sin(angle) * force * 5;
            }
        }
    }

    draw() {
        if (this.type === 'planet') {
            this.drawPlanet(this.x, this.y, this.size);
        } else if (this.type === 'star') {
            this.drawStar(this.x, this.y, this.size);
        } else {
            this.drawDot(this.x, this.y, this.size);
        }
    }
}

// Criar o conjunto de elementos do universo
const particles = Array.from({ length: 65 }, () => new CosmicParticle());

// Loop de Animação Principal
function animate() {
    ctx.clearRect(0, 0, width, height);

    // Conecta estrelas e planetas formando linhas de constelação
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            let dx = particles[i].x - particles[j].x;
            let dy = particles[i].y - particles[j].y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 130) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = particles[i].color;
                ctx.globalAlpha = 0.25 - (dist / 130) * 0.25;
                ctx.lineWidth = 0.6;
                ctx.stroke();
                ctx.globalAlpha = 1.0;
            }
        }
    }

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animate);
}

animate();
