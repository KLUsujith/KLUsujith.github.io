/**
 * Gaddamadugu Sujith - Developer Portfolio Scripts
 * Interactive features: Typewriter, Skills filtering, Screenshot lightbox,
 * Arcade launcher, Recruiter Terminal, Toast copy notifications.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTypewriter();
  initNavbarScroll();
  initSkillsFilter();
  initScreenshotLightbox();
  initArcadeModal();
  initResumeModal();
  initRecruiterTerminal();
  initContactForm();
  initSmoothScroll();
});

/* 1. Typewriter / Dynamic Role Rotator */
function initTypewriter() {
  const roles = [
    'Cyber Security & Blockchain Specialist',
    'Full-Stack Engineer (Spring Boot & React)',
    'C++ & Game Engine Developer',
    'Cloud & Database Architect (Azure & MongoDB Certified)',
    'Scalable Backend & REST API Builder'
  ];

  const targetEl = document.getElementById('typing-role');
  if (!targetEl) return;

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typeSpeed = 70;
  const deleteSpeed = 35;
  const pauseEnd = 1800;

  function typeStep() {
    const currentRole = roles[roleIdx];

    if (!isDeleting) {
      targetEl.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;

      if (charIdx === currentRole.length) {
        isDeleting = true;
        setTimeout(typeStep, pauseEnd);
        return;
      }
      setTimeout(typeStep, typeSpeed);
    } else {
      targetEl.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;

      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeStep, 350);
        return;
      }
      setTimeout(typeStep, deleteSpeed);
    }
  }

  typeStep();
}

/* 2. Navbar Scroll Spy & Mobile Menu */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.style.borderBottomColor = 'rgba(6, 182, 212, 0.2)';
      navbar.style.background = 'rgba(6, 9, 16, 0.95)';
    } else {
      navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.08)';
      navbar.style.background = 'rgba(8, 12, 20, 0.85)';
    }

    // Scroll spy
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentId) {
        link.classList.add('active');
      }
    });
  });

  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-open');
      const isOpen = navMenu.classList.contains('mobile-open');
      mobileBtn.innerHTML = isOpen ? '✕' : '☰';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('mobile-open');
        mobileBtn.innerHTML = '☰';
      });
    });
  }
}

/* 3. Skills Filter Navigation */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterCategory = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterCategory === 'all' || cardCategory === filterCategory) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
        }
      });
    });
  });
}

/* 4. Screenshot Lightbox Gallery */
const auctionScreenshots = [
  {
    src: 'assets/images/auction/landingpage.png',
    title: 'Landing Page & Featured Live Bids',
    desc: 'Modern hero showcasing active auctions, category filters, and live bid tickers.'
  },
  {
    src: 'assets/images/auction/auctionpage.png',
    title: 'Live Auction Bidding Room',
    desc: 'Real-time WebSocket bidding room with atomic update concurrency and active participant counts.'
  },
  {
    src: 'assets/images/auction/dashboard.png',
    title: 'User Analytics & Activity Dashboard',
    desc: 'Overview of active bids, created auctions, total earnings, and quick actions.'
  },
  {
    src: 'assets/images/auction/auctionwinner.png',
    title: 'Auction Completion & Winner Celebration',
    desc: 'Automated lifecycle engine declaring winner, finalizing price, and triggering notification.'
  },
  {
    src: 'assets/images/auction/mybids.png',
    title: 'Personal Bidding History',
    desc: 'Detailed record of placed bids, timestamps, outbid notifications, and status.'
  },
  {
    src: 'assets/images/auction/admindashboard.png',
    title: 'Admin Governance & User Management',
    desc: 'Comprehensive moderation dashboard with user search, role management, and audit logs.'
  }
];

let currentImgIdx = 0;

function initScreenshotLightbox() {
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const closeBtn = document.getElementById('lightbox-close');

  if (!lightboxModal) return;

  function updateLightboxView() {
    const item = auctionScreenshots[currentImgIdx];
    lightboxImg.src = item.src;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
  }

  window.openAuctionLightbox = function(index) {
    currentImgIdx = index || 0;
    updateLightboxView();
    lightboxModal.classList.add('active');
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentImgIdx = (currentImgIdx - 1 + auctionScreenshots.length) % auctionScreenshots.length;
      updateLightboxView();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentImgIdx = (currentImgIdx + 1) % auctionScreenshots.length;
      updateLightboxView();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });
  }

  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') {
      currentImgIdx = (currentImgIdx - 1 + auctionScreenshots.length) % auctionScreenshots.length;
      updateLightboxView();
    } else if (e.key === 'ArrowRight') {
      currentImgIdx = (currentImgIdx + 1) % auctionScreenshots.length;
      updateLightboxView();
    } else if (e.key === 'Escape') {
      lightboxModal.classList.remove('active');
    }
  });
}

/* 5. Arcade Game Modal */
function initArcadeModal() {
  const arcadeModal = document.getElementById('arcade-modal');
  const arcadeIframe = document.getElementById('arcade-iframe');
  const closeBtn = document.getElementById('arcade-close');

  if (!arcadeModal) return;

  window.openOpenClawArcade = function() {
    if (arcadeIframe && !arcadeIframe.src) {
      arcadeIframe.src = 'assets/games/openclaw_demo.html';
    }
    arcadeModal.classList.add('active');
    // Focus on iframe so controls work immediately
    setTimeout(() => {
      if (arcadeIframe && arcadeIframe.contentWindow) {
        arcadeIframe.contentWindow.focus();
      }
    }, 400);
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      arcadeModal.classList.remove('active');
    });
  }

  arcadeModal.addEventListener('click', (e) => {
    if (e.target === arcadeModal) {
      arcadeModal.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (arcadeModal.classList.contains('active') && e.key === 'Escape') {
      arcadeModal.classList.remove('active');
    }
  });
}

/* 6. Resume Viewer Modal */
function initResumeModal() {
  const resumeModal = document.getElementById('resume-modal');
  const closeBtn = document.getElementById('resume-close');

  if (!resumeModal) return;

  window.openResumeModal = function() {
    resumeModal.classList.add('active');
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      resumeModal.classList.remove('active');
    });
  }

  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) {
      resumeModal.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (resumeModal.classList.contains('active') && e.key === 'Escape') {
      resumeModal.classList.remove('active');
    }
  });
}

/* 7. Interactive Recruiter Terminal ("Dev Mode") */
function initRecruiterTerminal() {
  const termBody = document.getElementById('terminal-output');
  const termInput = document.getElementById('terminal-input');
  const termChips = document.querySelectorAll('.term-chip');

  if (!termBody || !termInput) return;

  const terminalCommands = {
    help: () => `
<span class="term-path">Available Commands:</span>
  <span class="term-user">about</span>        - Summary of background, CGPA, & focus
  <span class="term-user">skills</span>       - Key technical skills & proficiencies
  <span class="term-user">projects</span>     - Deep dive into Online Auction & OpenClaw
  <span class="term-user">certs</span>        - MongoDB & Azure AZ-900 certifications
  <span class="term-user">education</span>    - Degree, university, & scores
  <span class="term-user">contact</span>      - Email, phone, GitHub, & LinkedIn
  <span class="term-user">hire</span>         - Why hire Sujith & direct availability
  <span class="term-user">clear</span>        - Clear the terminal screen
  <span class="term-user">cat resume</span>   - Print resume highlights
`,
    about: () => `
<span class="term-prompt">Gaddamadugu Sujith</span> | Vijayawada, India
Computer Science Engineering student at <span class="term-user">K L University</span> (CGPA: 8.78/10).
Specializing in <span class="term-path">Cyber Security & Blockchain</span>.
Experienced in developing full-stack applications with Spring Boot, Django, and ReactJS; 
low-level game/systems programming in C++ and SDL2; and cloud-native scalable solutions.
`,
    skills: () => `
<span class="term-path">Languages:</span> Python, Java, C++, C, SQL
<span class="term-path">Backend:</span> Spring Boot, Django, REST APIs, Maven, Microservices
<span class="term-path">Frontend:</span> ReactJS, Modern JavaScript, HTML5, CSS3, Tailwind
<span class="term-path">Databases:</span> MySQL (Relational schemas, ACID), MongoDB (Certified)
<span class="term-path">Cloud & DevOps:</span> AWS, Microsoft Azure (AZ-900), Docker, Git, CMake
<span class="term-path">Analytics & Tools:</span> Power BI, Excel, Data Structures & OOP
`,
    projects: () => `
<span class="term-user">1. Online Auction System</span> (Java, Spring Boot, React, MySQL, Socket.io)
   - Real-time bidding engine with atomic updates & WebSocket rooms.
   - Secure JWT httpOnly authentication, RBAC, and Cloudinary media upload.
   - Live demo: <a href="https://auction.ihavetech.com" target="_blank" style="color:#38bdf8">auction.ihavetech.com</a>

<span class="term-user">2. OpenClaw 2D Platform Game</span> (C++17, SDL2, CMake)
   - Retro action platformer with custom physics (Coyote time, Jump buffering).
   - Custom AABB collision resolution & fixed 60 FPS timestep loop.
   - Direct playable in-browser demo available on this portfolio!
`,
    certs: () => `
<span class="term-user">1. MongoDB Associate Developer</span>
   - NoSQL schema modeling, Aggregation pipelines, CRUD, indexing optimization.
<span class="term-user">2. Microsoft Azure Fundamentals (AZ-900)</span>
   - Cloud concepts, Azure architecture, compute/storage, security & governance.
`,
    education: () => `
- <span class="term-user">B.Tech in Cyber Security & Blockchain</span> (2023 - 2027)
  K L Deemed to be University, Vijayawada, India
  <span class="term-prompt">CGPA: 8.78 / 10</span>

- <span class="term-user">Intermediate (Class XII)</span> (2021 - 2023)
  Sri Saraswathi Junior College, Ongole, India
  <span class="term-prompt">Percentage: 88%</span>
`,
    contact: () => `
Email:    <a href="mailto:gaddamadugusujith@gmail.com" style="color:#38bdf8">gaddamadugusujith@gmail.com</a>
Phone:    <span class="term-prompt">+91 8639871729</span>
GitHub:   <a href="https://github.com/KLUsujith" target="_blank" style="color:#38bdf8">github.com/KLUsujith</a>
Location: Vijayawada, Andhra Pradesh, India
`,
    hire: () => `
<span class="term-prompt">Why hire Gaddamadugu Sujith?</span>
✓ Proven end-to-end full-stack capabilities (Spring Boot, React, SQL & NoSQL)
✓ Deep computer science fundamentals in C++, Data Structures, and System Architecture
✓ Certified in MongoDB Development & Azure Cloud Architecture (AZ-900)
✓ High academic standard (CGPA 8.78) with strong problem-solving dedication
✓ Ready for Software Engineering / Backend / Cyber Security Internships & Full-Time Roles!
`,
    'cat resume': () => `
[GADDAMADUGU SUJITH - RESUME HIGHLIGHTS]
- Degree: B.Tech Cyber Security & Blockchain (KL University - 8.78 CGPA)
- Tech: Python, Java, C++, C, SQL, Spring Boot, React, AWS, Docker, MongoDB
- Projects: Online Auction System (Production-grade), OpenClaw 2D Engine (C++)
- Certifications: MongoDB Associate Developer, Microsoft Azure AZ-900
- Status: Available immediately for internships & developer opportunities
`,
    sudo: () => '<span style="color:#f87171">Permission denied: Nice try! Sujith already configured root protection. :)</span>',
    clear: () => {
      termBody.innerHTML = '';
      return '';
    }
  };

  function executeCommand(cmdText) {
    const cleanCmd = cmdText.trim().toLowerCase();
    
    // Add prompt line
    const promptLine = document.createElement('div');
    promptLine.className = 'term-line';
    promptLine.innerHTML = `<span class="term-prompt">sujith@portfolio</span>:<span class="term-path">~</span>$ <span class="term-user">${escapeHtml(cmdText)}</span>`;
    termBody.appendChild(promptLine);

    if (cleanCmd === '') {
      // blank enter
    } else if (terminalCommands[cleanCmd]) {
      const output = terminalCommands[cleanCmd]();
      if (output) {
        const outDiv = document.createElement('div');
        outDiv.className = 'term-line term-output';
        outDiv.innerHTML = output;
        termBody.appendChild(outDiv);
      }
    } else {
      const errDiv = document.createElement('div');
      errDiv.className = 'term-line term-output';
      errDiv.innerHTML = `<span style="color:#f87171">command not found: ${escapeHtml(cleanCmd)}. Type <span class="term-user">'help'</span> for valid commands.</span>`;
      termBody.appendChild(errDiv);
    }

    termBody.scrollTop = termBody.scrollHeight;
  }

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      executeCommand(termInput.value);
      termInput.value = '';
    }
  });

  termChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        executeCommand(cmd);
      }
    });
  });
}

/* 8. 1-Click Clipboard Copy with Toast */
window.copyToClipboard = function(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`✓ ${label || 'Content'} copied to clipboard!`);
  }).catch(() => {
    showToast(`Unable to copy automatically. Copy manually: ${text}`);
  });
};

function showToast(message) {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

/* 9. Contact Form Validation */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      showToast('⚠️ Please fill out all required fields.');
      return;
    }

    const mailtoUri = `mailto:gaddamadugusujith@gmail.com?subject=${encodeURIComponent('Portfolio Inquiry from ' + name)}&body=${encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message)}`;
    window.location.href = mailtoUri;

    showToast('✉️ Opening your email client to send message to Sujith!');
    form.reset();
  });
}

/* 10. Smooth Scroll for Anchor Links */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || !href) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
