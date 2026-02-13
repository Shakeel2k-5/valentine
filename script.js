// ===========================
// Envelope Opening
// ===========================
function initEnvelope() {
    const screen = document.getElementById('envelope-screen');
    const giftWrap = document.getElementById('gift-wrap');
    if (!screen || !giftWrap) return;

    screen.addEventListener('click', () => {
        screen.classList.add('opening');

        setTimeout(() => {
            screen.classList.add('opened');
            giftWrap.classList.remove('hidden');

            // Fade in the site
            giftWrap.style.opacity = '0';
            requestAnimationFrame(() => {
                giftWrap.style.transition = 'opacity 1.2s ease-in';
                giftWrap.style.opacity = '1';
            });
        }, 600);
    });
}

// ===========================
// Scroll Reveal Animation
// ===========================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

// ===========================
// Valentine Heart Confetti
// ===========================
function initConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
        const section = canvas.parentElement;
        canvas.width = section.offsetWidth;
        canvas.height = section.offsetHeight;
    }
    resizeCanvas();

    const pieces = [];
    const count = 60;
    const colors = [
        '#e53935', '#e91e63', '#f06292', '#f8bbd0',
        '#d81b60', '#c62828', '#ff4081', '#d4a574'
    ];

    function drawHeart(ctx, x, y, size, color, rotation, opacity) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.globalAlpha = opacity;
        ctx.fillStyle = color;
        ctx.beginPath();
        const s = size / 2;
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(-s, -s * 0.5, -s * 2, s * 0.3, 0, s * 1.5);
        ctx.bezierCurveTo(s * 2, s * 0.3, s, -s * 0.5, 0, s * 0.3);
        ctx.fill();
        ctx.restore();
    }

    class HeartPiece {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * -canvas.height;
            this.size = Math.random() * 10 + 5;
            this.speedY = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 1 - 0.5;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.04;
            this.opacity = Math.random() * 0.4 + 0.2;
            this.wobble = Math.random() * Math.PI * 2;
            this.wobbleSpeed = Math.random() * 0.03 + 0.01;
        }

        update() {
            this.y += this.speedY;
            this.wobble += this.wobbleSpeed;
            this.x += Math.sin(this.wobble) * 0.5 + this.speedX;
            this.rotation += this.rotationSpeed;
            if (this.y > canvas.height + 20) {
                this.reset();
                this.y = -20;
            }
        }

        draw() {
            drawHeart(ctx, this.x, this.y, this.size, this.color, this.rotation, this.opacity);
        }
    }

    for (let i = 0; i < count; i++) {
        pieces.push(new HeartPiece());
    }

    let animating = false;

    function animate() {
        if (!animating) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }

    const finalSection = document.getElementById('final-commitment');
    if (!finalSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animating) {
                animating = true;
                animate();
                observer.disconnect();
            }
        });
    }, { threshold: 0.2 });

    observer.observe(finalSection);
    window.addEventListener('resize', resizeCanvas);
}

// ===========================
// Smooth Scroll
// ===========================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===========================
// Parallax Effect for Hero
// ===========================
function initParallax() {
    const hero = document.querySelector('.hero-section');
    if (!hero) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                if (scrolled < window.innerHeight) {
                    hero.style.transform = `translateY(${scrolled * 0.4}px)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ===========================
// Valentine Sparkle on Mouse Move
// ===========================
function initSparkles() {
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes valentine-sparkle {
            0% { opacity: 1; transform: scale(1) translateY(0) rotate(0deg); }
            100% { opacity: 0; transform: scale(0) translateY(-40px) rotate(180deg); }
        }
    `;
    document.head.appendChild(sparkleStyle);

    const interactiveSections = document.querySelectorAll('.hero-section, .final-section');

    interactiveSections.forEach(section => {
        let throttle = false;
        section.addEventListener('mousemove', (e) => {
            if (throttle) return;
            throttle = true;
            setTimeout(() => { throttle = false; }, 80);

            if (Math.random() > 0.7) {
                const sparkle = document.createElement('div');
                const size = Math.random() * 6 + 4;
                sparkle.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: #e91e63;
                    left: ${e.clientX - section.getBoundingClientRect().left}px;
                    top: ${e.clientY - section.getBoundingClientRect().top}px;
                    transform: rotate(45deg);
                    border-radius: 50% 50% 0 50%;
                    pointer-events: none;
                    z-index: 100;
                    box-shadow: 0 0 8px rgba(233, 30, 99, 0.6);
                    animation: valentine-sparkle 0.8s ease-out forwards;
                `;
                section.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 800);
            }
        });
    });
}

// ===========================
// Initialize
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    initEnvelope();
    initScrollReveal();
    initConfetti();
    initSmoothScroll();
    initParallax();
    initSparkles();
});
