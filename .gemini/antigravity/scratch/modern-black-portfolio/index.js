// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
  
  // Custom Cursor
  initCustomCursor();
  
  // Mobile Navigation Menu Toggle
  initMobileNav();
  
  // Scroll-Reveal Animations (Intersection Observer)
  initScrollReveal();
  
  // Active Navigation Scrollspy (Intersection Observer)
  initScrollspy();
  
  // Project Case Study Modal Interactivity
  initProjectModal();
  
  // Contact Form Processing
  initContactForm();
});

/* ==========================================
   Custom Cursor Glow
   ========================================== */
function initCustomCursor() {
  const cursorGlow = document.getElementById('cursor-glow');
  const cursorDot = document.getElementById('cursor-dot');
  
  if (!cursorGlow || !cursorDot) return;
  
  let targetX = 0;
  let targetY = 0;
  let currentGlowX = 0;
  let currentGlowY = 0;
  let currentDotX = 0;
  let currentDotY = 0;
  
  // Smoothly interpolate positions (Lerp) for premium lagging feel
  const lerp = (start, end, amt) => (1 - amt) * start + amt * end;
  
  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });
  
  function updateCursor() {
    // Glow follows mouse with higher inertia (slower lag)
    currentGlowX = lerp(currentGlowX, targetX, 0.08);
    currentGlowY = lerp(currentGlowY, targetY, 0.08);
    
    // Dot follows mouse with lower inertia (faster lag)
    currentDotX = lerp(currentDotX, targetX, 0.25);
    currentDotY = lerp(currentDotY, targetY, 0.25);
    
    cursorGlow.style.left = `${currentGlowX}px`;
    cursorGlow.style.top = `${currentGlowY}px`;
    
    cursorDot.style.left = `${currentDotX}px`;
    cursorDot.style.top = `${currentDotY}px`;
    
    requestAnimationFrame(updateCursor);
  }
  
  requestAnimationFrame(updateCursor);
  
  // Expand cursor on hoverable elements
  const hoverables = document.querySelectorAll('a, button, .project-card, .form-input');
  
  hoverables.forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursorDot.style.transform = 'translate(-50%, -50%) scale(2.5)';
      cursorDot.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
      cursorGlow.style.width = '550px';
      cursorGlow.style.height = '550px';
    });
    
    item.addEventListener('mouseleave', () => {
      cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorDot.style.backgroundColor = 'var(--text-primary)';
      cursorGlow.style.width = '400px';
      cursorGlow.style.height = '400px';
    });
  });
}

/* ==========================================
   Mobile Drawer Navigation Menu
   ========================================== */
function initMobileNav() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  
  if (!mobileToggle || !mobileMenu) return;
  
  const openMenu = () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };
  
  const closeMenu = () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = ''; // Unlock background scroll
  };
  
  mobileToggle.addEventListener('click', openMenu);
  mobileClose.addEventListener('click', closeMenu);
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ==========================================
   Scroll-Reveal Reveal Trigger
   ========================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };
  
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        observer.unobserve(entry.target); // Trigger animation once
      }
    });
  };
  
  const observer = new IntersectionObserver(revealCallback, observerOptions);
  
  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================
   Scrollspy (Highlight active Nav links)
   ========================================== */
function initScrollspy() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const spyOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger highlight near center
    threshold: 0
  };
  
  const spyCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  
  const observer = new IntersectionObserver(spyCallback, spyOptions);
  sections.forEach(sec => observer.observe(sec));
}

/* ==========================================
   Project Details Modal Injects
   ========================================== */
const projectData = {
  nebula: {
    title: "Nebula Space Dashboard",
    tag: "AI & WebGL Orbit Simulator",
    year: "2026",
    client: "Galaxy Aero Labs",
    role: "Lead Frontend Architect",
    image: "assets/nebula.jpg",
    overview: "Nebula is a premium telemetry mapping control dashboard designed for visualising orbital paths, stellar clusters, and real-time cosmic assets. Powered by Three.js and predictive orbit modeling algorithms, it converts raw astrophysical coordinates into responsive visual canvases.",
    tech: ["HTML5", "CSS3", "JavaScript", "Three.js", "WebGL", "GSAP"],
    features: [
      "Dynamic 3D Keplerian orbital simulators rendering 100k nodes at 60 FPS",
      "Real-time celestial coordinate conversions using Web Workers",
      "Glassmorphic analytics overlay displaying planetary core temperatures",
      "Interactive flight trajectory mapping tool with orbit deviation alerts"
    ]
  },
  aether: {
    title: "Aether DeFi Platform",
    tag: "Crypto Assets & Analytics",
    year: "2025",
    client: "Aether Finance Group",
    role: "Principal Engineer",
    image: "assets/aether.jpg",
    overview: "Aether is a decentralized financial trading center built on the Ethereum blockchain. Incorporating WebSockets streaming and responsive Canvas charts, it presents real-time price trends, wallet allocations, and asset volumes in an aesthetic, minimalist interface.",
    tech: ["TypeScript", "Canvas API", "WebSockets", "CSS Variables", "ChartJS"],
    features: [
      "High-throughput WebSocket integration streaming sub-millisecond price changes",
      "Custom responsive SVG doughnut graphs tracking transaction fees and allocations",
      "Modular dashboard cards with tilt mouse movements for interactive depth",
      "One-click smart wallet connect supporting multi-chain address tracking"
    ]
  },
  vapor: {
    title: "Vapor Audio Synthesizer",
    tag: "WebGL & Audio API",
    year: "2025",
    client: "SoundWave Tech",
    role: "Interactive Developer",
    image: "assets/vapor.jpg",
    overview: "Vapor is a cyberpunk-themed 3D music player and visualizer that bridges the Web Audio API with responsive canvas particles. By analyzing high, mid, and low frequencies, the platform maps audio waves into interactive holographic visualizers.",
    tech: ["Web Audio API", "HTML5 Canvas", "SVG Knobs", "GSAP Animation"],
    features: [
      "Audio analyzer nodes capturing real-time frequency data bins",
      "Reactive particle systems pulsing in sync with low-frequency beats",
      "Bespoke dial controls tweaking attack, decay, sustain, and feedback parameters",
      "Fluid page audio playlist loader supporting drag-and-drop tracks"
    ]
  }
};

function initProjectModal() {
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  
  if (!modal || !modalBody || !modalClose) return;
  
  const openModal = (projectId) => {
    const data = projectData[projectId];
    if (!data) return;
    
    // Inject HTML content into Modal Body
    modalBody.innerHTML = `
      <img src="${data.image}" alt="${data.title}" class="modal-header-img">
      <div class="modal-meta-grid">
        <div class="modal-meta-item">
          <span>Client</span>
          <span>${data.client}</span>
        </div>
        <div class="modal-meta-item">
          <span>Role</span>
          <span>${data.role}</span>
        </div>
        <div class="modal-meta-item">
          <span>Year</span>
          <span>${data.year}</span>
        </div>
      </div>
      <h3 class="modal-title">${data.title}</h3>
      <p class="modal-desc">${data.overview}</p>
      
      <h4 class="modal-section-title">Key Capabilities Included</h4>
      <ul class="modal-features-list">
        ${data.features.map(feat => `
          <li>
            <i data-lucide="check" class="check-icon"></i>
            <span>${feat}</span>
          </li>
        `).join('')}
      </ul>
      
      <h4 class="modal-section-title">Technologies Leveraged</h4>
      <div class="hero-actions" style="margin-top: 1rem; flex-wrap: wrap; gap: 0.75rem;">
        ${data.tech.map(t => `<span class="nav-cta" style="background-color: var(--bg-card-hover); color: var(--text-primary); border: 1px solid var(--border-color);">${t}</span>`).join('')}
      </div>
    `;
    
    // Re-trigger Lucide checkmark icons in the modal
    if (window.lucide) {
      window.lucide.createIcons();
    }
    
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Stop background page scrolling
  };
  
  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Unlock background scrolling
  };
  
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-project');
      openModal(projectId);
    });
  });
  
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  
  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ==========================================
   Contact Form Validation & Submission
   ========================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  
  if (!form || !formStatus) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Fetch input values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const submitBtn = form.querySelector('.btn-submit');
    const submitBtnText = submitBtn.querySelector('span');
    
    if (!name || !email || !subject || !message) {
      showStatus("Please complete all inputs before sending.", "error");
      return;
    }
    
    // Status update: Sending
    submitBtn.disabled = true;
    submitBtnText.textContent = "Sending...";
    
    // Simulate API dispatch delay
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtnText.textContent = "Send Message";
      
      showStatus("Thank you, Vedant! Your inquiry has been received. I will follow up soon.", "success");
      form.reset();
      
      // Auto-clear success message after 5 seconds
      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 5000);
      
    }, 1500);
  });
  
  function showStatus(text, type) {
    formStatus.textContent = text;
    formStatus.className = `form-status ${type}`;
    formStatus.style.display = 'block';
  }
}
