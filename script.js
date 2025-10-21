// ===== CONFETTI FUNCTION =====
function createConfetti() {
  const confettiCount = 100;
  const colors = ['#FADADD', '#E5C07B', '#FFB3D9', '#f8bcd5', '#fff9f5', '#F8A7C4'];
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-20px';
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = (Math.random() * 10 + 5) + 'px';
    confetti.style.height = confetti.style.width;
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    document.body.appendChild(confetti);

    const duration = Math.random() * 3 + 2.5;
    const xMove = (Math.random() - 0.5) * 400;
    const rotation = Math.random() * 720;

    confetti.animate([
      { 
        transform: 'translateY(0) translateX(0) rotate(0deg)',
        opacity: 1
      },
      { 
        transform: `translateY(100vh) translateX(${xMove}px) rotate(${rotation}deg)`,
        opacity: 0
      }
    ], {
      duration: duration * 1000,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }).onfinish = () => confetti.remove();
  }
}

// ===== ENVELOPE =====
const envelope = document.getElementById('envelopeEl');
const birthdayCard = document.getElementById('birthdayCard');
const envelopeHint = document.getElementById('envelopeHint');
let envelopeOpened = false;

envelope.addEventListener('click', () => {
  if (!envelopeOpened) {
    envelopeOpened = true;
    envelope.classList.add('opened');
    
    setTimeout(() => {
      birthdayCard.classList.add('show');
      envelopeHint.style.display = 'none';
    }, 400);
    
    setTimeout(() => {
      createConfetti();
    }, 800);
  }
});

// ===== PHOTO GALLERY =====
const photoFrames = document.querySelectorAll('.photo-frame');

const photoObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 150);
      photoObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

photoFrames.forEach(frame => {
  photoObserver.observe(frame);
});

// ===== WISHES =====
const wishCards = document.querySelectorAll('.wish-card');

const wishObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 300);
      wishObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

wishCards.forEach(card => {
  wishObserver.observe(card);
});

// ===== CAKE =====
let flamesBlown = 0;
const totalFlames = 2;

function blowCandle(flameNumber) {
  const flame = document.querySelector(`.flame-${flameNumber}`);
  
  if (!flame.classList.contains('blown')) {
    flame.classList.add('blown');
    flamesBlown++;
    
    // Create smoke effect
    createSmoke(flame);
    
    // Check if all candles are blown
    if (flamesBlown === totalFlames) {
      setTimeout(() => {
        document.getElementById('cakeText').textContent = 'Wish granted 💫 scroll down when you\'re ready...';
        document.getElementById('cakeButton').style.display = 'block';
        createConfetti();
      }, 500);
    }
  }
}

function createSmoke(flameElement) {
  const smokeContainer = document.getElementById('smokeContainer');
  const rect = flameElement.getBoundingClientRect();
  const containerRect = document.getElementById('cakeContainer').getBoundingClientRect();
  
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      const smoke = document.createElement('div');
      smoke.className = 'smoke';
      smoke.style.left = (rect.left - containerRect.left + rect.width / 2) + 'px';
      smoke.style.top = (rect.top - containerRect.top) + 'px';
      smoke.style.transform = `translateX(${(Math.random() - 0.5) * 30}px)`;
      smokeContainer.appendChild(smoke);
      
      setTimeout(() => smoke.remove(), 3000);
    }, i * 200);
  }
}

// ===== TREAT YOURSELF =====
function selectOption(option, message) {
  const card = document.getElementById('creditCard');
  const msgEl = document.getElementById('cardMessage');
  const msgText = document.getElementById('messageText');

  card.classList.add('shake');
  msgText.textContent = message;
  msgEl.style.display = 'flex';

  setTimeout(() => {
    card.classList.remove('shake');
  }, 500);

  setTimeout(() => {
    msgEl.style.display = 'none';
  }, 3000);
}

// ===== SCROLL HELPER =====
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ===== OUTRO CONFETTI ON SCROLL =====
let outroConfettiTriggered = false;

const outroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !outroConfettiTriggered) {
      outroConfettiTriggered = true;
      setTimeout(() => {
        createConfetti();
      }, 500);
    }
  });
}, { threshold: 0.3 });

window.addEventListener('load', () => {
  const outro = document.getElementById('outro');
  if (outro) {
    outroObserver.observe(outro);
  }
});