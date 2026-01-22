// Confetti Canvas
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// Neon/Cool particles
let particles = [];
function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: -20,
    vx: Math.random() * 4 - 2,
    vy: Math.random() * 5 + 3, // Faster fall
    color: `hsl(${Math.random() * 360}, 100%, 70%)`, // Bright neon colors
    size: Math.random() * 8 + 2,
    rotation: Math.random() * 360,
    rotationSpeed: Math.random() * 10 - 5
  };
}

// Initial full screen particles
for (let i = 0; i < 50; i++) {
  particles.push({
    ...createParticle(),
    y: Math.random() * canvas.height
  });
}

function updateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = 'lighter'; // Cool blending mode for neon effect

  particles.forEach((p, index) => {
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotationSpeed;

    if (p.y > canvas.height) {
      // Recycle particles
      Object.assign(p, createParticle());
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    // Removed shadowBlur for better FPS

    ctx.beginPath();
    // Draw diamond shape for cooler look
    ctx.moveTo(0, -p.size);
    ctx.lineTo(p.size, 0);
    ctx.lineTo(0, p.size);
    ctx.lineTo(-p.size, 0);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  });

  requestAnimationFrame(updateConfetti);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
updateConfetti();

// Typing Effect
const textToType = ["Happy Birthday!", "Wish You All The Best!", "Keep Shining!", "Enjoy Your Day!"];
const typingElement = document.getElementById('typing-text');
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = textToType[textIndex];

  if (isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = 100;
  if (isDeleting) typeSpeed /= 2;

  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 1500; // Pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % textToType.length;
    typeSpeed = 500;
  }

  setTimeout(typeEffect, typeSpeed);
}

document.addEventListener('DOMContentLoaded', typeEffect);

// 3D Tilt Effect for Cards
document.addEventListener('mousemove', (e) => {
  const cards = document.querySelectorAll('.tilt-card');
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Only trigger if mouse is relatively close or over
    if (x >= -50 && x <= rect.width + 50 && y >= -50 && y <= rect.height + 50) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    } else {
      card.style.transform = `perspective(1000px) rotateX(0) rotateY(0)`;
    }
  });
});

// Gift Box Animation
function openGift() {
  const lid = document.getElementById('gift-lid');
  const body = document.getElementById('gift-body');
  const videoContainer = document.getElementById('video-reveal');
  const container = document.getElementById('gift-box-container');

  // Pause background music when video opens (optional, but good UX)
  const bgMusic = document.getElementById('bg-music');
  if (bgMusic) bgMusic.pause();

  // Lift and rotate lid
  lid.style.transform = 'translateY(-60px) rotate(-15deg)';

  // Confetti explosion effect
  for (let i = 0; i < 100; i++) {
    particles.push({
      ...createParticle(),
      y: canvas.height / 2,
      x: canvas.width / 2,
      vy: Math.random() * -10 - 5
    });
  }

  // Hide box, show video
  setTimeout(() => {
    container.style.opacity = '0';
    container.style.pointerEvents = 'none';

    videoContainer.classList.remove('hidden');
    // animate in
    requestAnimationFrame(() => {
      videoContainer.classList.remove('opacity-0');
    });

    // Auto play video
    const vid = document.getElementById('surprise-video');
    if (vid) vid.play();

  }, 800);
}

function closeVideo() {
  const videoContainer = document.getElementById('video-reveal');
  const container = document.getElementById('gift-box-container');
  const lid = document.getElementById('gift-lid');
  const vid = document.getElementById('surprise-video');
  const bgMusic = document.getElementById('bg-music');

  // Pause video
  if (vid) vid.pause();

  // Resume background music
  if (bgMusic) bgMusic.play();


  // Hide overlay
  videoContainer.classList.add('opacity-0');

  setTimeout(() => {
    videoContainer.classList.add('hidden');

    // Bring back gift box (optional, reset state)
    container.style.display = 'inline-block';
    container.style.pointerEvents = 'auto';
    container.style.opacity = '1';
    lid.style.transform = 'none';

  }, 1000);
}

function startParty() {
  const overlay = document.getElementById('welcome-overlay');
  const music = document.getElementById('bg-music');

  // Play Music
  if (music) {
    music.volume = 0.5; // Set volume to 50%
    music.play().catch(e => console.log("Audio play failed:", e));
  }

  // Hide Overlay
  overlay.style.opacity = '0';
  setTimeout(() => {
    overlay.style.display = 'none';
  }, 1000);

  // Trigger extra heavy confetti
  for (let i = 0; i < 100; i++) {
    particles.push({
      ...createParticle(),
      y: -20,
      x: Math.random() * canvas.width
    });
  }
}


