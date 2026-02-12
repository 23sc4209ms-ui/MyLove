// Letter Modal Functions
function openLetter() {
    const modal = document.getElementById("letterModal");
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeLetter() {
    const modal = document.getElementById("letterModal");
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById("letterModal");
    if (event.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// Love Counter
let loveCount = 0;

function addLove() {
    loveCount++;
    updateLoveCount();
    triggerConfetti();
}

function reset() {
    loveCount = 0;
    updateLoveCount();
}

function updateLoveCount() {
    document.getElementById("reasons-count").textContent = loveCount;
}

// Confetti Animation
function triggerConfetti() {
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    const particles = [];
    const colors = ["#e91e63", "#ff6e9f", "#ffd700", "#ff8c42", "#ff1493"];
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -10;
            this.size = Math.random() * 5 + 5;
            this.speedX = (Math.random() - 0.5) * 8;
            this.speedY = Math.random() * 5 + 3;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.gravity = 0.1;
            this.opacity = 1;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.speedY += this.gravity;
            this.opacity -= 0.01;
            this.rotation += this.rotationSpeed;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }
    
    // Create particles
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();
            
            if (particles[i].opacity <= 0) {
                particles.splice(i, 1);
            }
        }
        
        if (particles.length > 0) {
            requestAnimationFrame(animate);
        }
    }
    
    animate();
}

// Smooth Scrolling for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Keyboard shortcut to open letter (press 'L')
document.addEventListener('keydown', function(event) {
    if (event.key === 'l' || event.key === 'L') {
        openLetter();
    }
});

// Easter egg: Double tap to add love
let lastTap = 0;
document.addEventListener('touchend', function(event) {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;
    if (tapLength < 300 && tapLength > 0) {
        addLove();
    }
    lastTap = currentTime;
}, false);

// Play subtle animations on page load
window.addEventListener('load', function() {
    // Animate reason cards staggered
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach((card, index) => {
        card.style.animation = `none`;
        setTimeout(() => {
            card.style.animation = `slideUp 0.6s ease-out forwards`;
        }, index * 100);
    });
    
    // Animate message boxes
    const messageBoxes = document.querySelectorAll('.message-box');
    messageBoxes.forEach((box, index) => {
        box.style.animation = `none`;
        setTimeout(() => {
            box.style.animation = `slideUp 0.6s ease-out forwards`;
        }, index * 100);
    });
});

// Add some magic: Random heart pops up when they scroll far
let heartPopInterval;
window.addEventListener('scroll', function() {
    if (window.scrollY > 1000 && !heartPopInterval) {
        heartPopInterval = setInterval(function() {
            if (Math.random() < 0.3) {
                createFloatingHeart();
            }
        }, 2000);
    }
});

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = window.innerHeight + 'px';
    heart.style.fontSize = '30px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '5';
    heart.style.animation = 'float 3s ease-out forwards';
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 3000);
}

// Mobile menu toggle (optional - for future enhancement)
function isMobileDevice() {
    return (typeof window !== 'undefined' &&
            window.innerWidth <= 768);
}

// Add subtle parallax effect to hero section
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    const scrollPosition = window.scrollY;
    if (scrollPosition < window.innerHeight) {
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Pre-initialize confetti canvas
    const canvas = document.getElementById("confetti");
    canvas.width = document.querySelector('.interactive-box').offsetWidth;
    canvas.height = document.querySelector('.interactive-box').offsetHeight;
});

// Fun Random messages on certain actions
const funMessages = [
    "I love you! ❤️",
    "You make me smile! 😊",
    "Forever yours! 💕",
    "You're amazing! ✨",
    "My favorite person! 💫",
    "Can't imagine life without you! 💖"
];

function showRandomMessage() {
    const message = funMessages[Math.floor(Math.random() * funMessages.length)];
    console.log(message);
}

// Show message on button clicks sometimes
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('btn-primary') || event.target.classList.contains('btn-secondary')) {
        if (Math.random() < 0.3) {
            showRandomMessage();
        }
    }
});
