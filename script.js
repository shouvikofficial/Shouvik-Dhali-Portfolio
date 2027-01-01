document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  //const hamburger = document.getElementById('hamburger');
  //const nav = document.getElementById('nav');
  const yearEl = document.getElementById('year');
  const revealEls = document.querySelectorAll('.reveal');

  // 1) Year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2) Theme init (remember) — prefer saved setting, otherwise respect OS preference
  const savedTheme = localStorage.getItem('site-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('site-theme', next);
    updateThemeIcon(next);
  });
  function updateThemeIcon(theme) {
    themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
  }

  // 3) Mobile nav toggle
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle mobile navbar
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.contains('mobile-active');

    hamburger.classList.toggle('active');
    nav.classList.toggle('mobile-active');

    // Force reflow to ensure transition works correctly
    void nav.offsetWidth;

    nav.classList.toggle('show');

    // Prevent background scroll when nav is open
    if (nav.classList.contains('mobile-active')) {
      document.body.classList.add('no-scroll');
      // Push temporary history state so back button can close navbar
      history.pushState({ navbarOpen: true }, '');
    } else {
      document.body.classList.remove('no-scroll');
    }
  });

  // Close navbar and navigate properly
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      if (nav.classList.contains('mobile-active')) {
        e.preventDefault(); // prevent immediate navigation
        const target = link.href;

        // Remove classes to close navbar
        hamburger.classList.remove('active');
        nav.classList.remove('show');
        nav.classList.remove('mobile-active');
        document.body.classList.remove('no-scroll');

        // Wait for CSS transition to finish before navigating
        setTimeout(() => {
          window.location.href = target;
        }, 400); // match CSS transition time (0.4s)
      }
    });
  });

  // --- Close navbar on back button press ---
  window.addEventListener('popstate', event => {
    if (nav.classList.contains('mobile-active')) {
      hamburger.classList.remove('active');
      nav.classList.remove('show');
      nav.classList.remove('mobile-active');
      document.body.classList.remove('no-scroll');

      // Push state again so back button closes navbar only
      history.pushState(null, '');
    }
  });



  // 4) Smooth internal scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 5) Typing effect
  const roles = ["Computer Science Engineer", "Research & Development", "AI / ML Developer", "Full-Stack Developer"];
  let roleIdx = 0, charIdx = 0, deleting = false;
  const typingEl = document.getElementById('typing');

  if (typingEl) {
    (function typeLoop() {
      const current = roles[roleIdx];
      if (!deleting) {
        typingEl.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
          setTimeout(() => deleting = true, 900);
        }
      } else {
        typingEl.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
        }
      }
      setTimeout(typeLoop, deleting ? 50 : 120);
    })();
  }

  // 6) Reveal on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));

  // 7) Skill fill animation
  const skills = document.querySelectorAll('.skill');
  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.skill-fill');
        if (fill) fill.classList.add('filled');
      }
    });
  }, { threshold: 0.25 });
  skills.forEach(s => skillObserver.observe(s));

  // 9) Respect reduced motion
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) {
    document.querySelectorAll('.reveal').forEach(e => e.classList.add('visible'));
    document.querySelectorAll('.skill-fill').forEach(f => f.style.transition = 'none');
  }
});

// Animate project cards on scroll
const projectCards = document.querySelectorAll('.project-card');
const observerProjects = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observerProjects.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
projectCards.forEach(card => observerProjects.observe(card));

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBLFaerxTry-1UVRqDY1U_5jy3YRok7rr8",
  authDomain: "my-portfolio-b663c.firebaseapp.com",
  projectId: "my-portfolio-b663c",
  storageBucket: "my-portfolio-b663c.firebasestorage.app",
  messagingSenderId: "557740350603",
  appId: "1:557740350603:web:6ddbd7d59533f3242dc88e",
  measurementId: "G-FDE9ZR490J"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();



// Track visitor
async function trackVisitor() {
  try {
    await db.collection("visitors").add({
      timestamp: firebase.firestore.FieldValue.serverTimestamp()
    });
    console.log("Visitor tracked!");
  } catch (err) {
    console.error("Error tracking visitor:", err);
  }
}

// Track active user
async function trackActiveUser(userId) {
  try {
    await db.collection("activeUsers").doc(userId).set({
      lastActive: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error("Error tracking active user:", err);
  }
}

// Generate unique visitor ID and track active user
let visitorId = localStorage.getItem("visitorId");
if (!visitorId) {
  visitorId = "visitor_" + Date.now();
  localStorage.setItem("visitorId", visitorId);
}
trackActiveUser(visitorId);
setInterval(() => trackActiveUser(visitorId), 60000);

// Call trackVisitor on page load
window.addEventListener("load", trackVisitor);

// DOM Elements
const form2 = document.getElementById("contact-form");
const formMsg2 = document.getElementById("form-msg");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// --- Utility Functions ---
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(input, message) {
  input.classList.add("invalid");
  input.classList.remove("valid");
  formMsg2.textContent = message;
  formMsg2.style.color = "red";
}

function showValid(input) {
  input.classList.add("valid");
  input.classList.remove("invalid");
  formMsg2.textContent = "";
}

// --- Real-time Validation ---
nameInput.addEventListener("input", () => {
  if (!nameInput.value.trim()) {
    showError(nameInput, "Name is required.");
  } else {
    showValid(nameInput);
  }
});

emailInput.addEventListener("input", () => {
  const email = emailInput.value.trim();
  if (!email) {
    showError(emailInput, "Email is required.");
  } else if (!emailPattern.test(email)) {
    showError(emailInput, "Invalid email address.");
  } else {
    showValid(emailInput);
  }
});

messageInput.addEventListener("input", () => {
  const msg = messageInput.value.trim();
  if (!msg) {
    showError(messageInput, "Message is required.");
  } else if (msg.length < 10) {
    showError(messageInput, "Message must be at least 10 characters.");
  } else {
    showValid(messageInput);
  }
});

// --- Form Submission ---
form2.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // Final validation before submit
  if (!name) return showError(nameInput, "Name is required.");
  if (!email) return showError(emailInput, "Email is required.");
  if (!emailPattern.test(email)) return showError(emailInput, "Invalid email.");
  if (!message) return showError(messageInput, "Message is required.");
  if (message.length < 10) return showError(messageInput, "Message must be at least 10 characters.");

  // Send message
  try {
    await db.collection("messages").add({
      name,
      email,
      message,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    formMsg2.textContent = "Message sent successfully!";
    formMsg2.style.color = "green";
    form2.reset();
    nameInput.classList.remove("valid");
    emailInput.classList.remove("valid");
    messageInput.classList.remove("valid");
  } catch (err) {
    formMsg2.textContent = "Error sending message. Try again.";
    formMsg2.style.color = "red";
    console.error(err);
  }
});

// Scroll Up Button
document.addEventListener('DOMContentLoaded', function () {
  const scrollUpBtn = document.getElementById('scrollUpBtn');

  // Show button when scrolling down (hysteresis so it cannot flicker
  // on/off near the threshold while the phone address bar resizes)
  window.addEventListener('scroll', function () {
    if (window.scrollY > 350) {
      scrollUpBtn.classList.add('show');
    } else if (window.scrollY < 250) {
      scrollUpBtn.classList.remove('show');
    }
  }, { passive: true });

  // Scroll smoothly to top when clicked
  scrollUpBtn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});



const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 180; // offset for header height
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

//tab effect

document.addEventListener("DOMContentLoaded", function () {
  const originalTitle = document.title;

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      document.title = "🙏 Click back!";
    } else {
      document.title = originalTitle;
    }
  });
});

//right click off



//background particles

document.addEventListener("DOMContentLoaded", () => {
  // Determine color based on current theme (respect root attribute or system preference)
  const theme = document.documentElement.getAttribute('data-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const particleColor = theme === 'light' ? '#007BFF' : '#00FFFF';

  particlesJS("particles-js", {
    particles: {
      number: { value: 80, density: { enable: true, value_area: 800 } },
      color: { value: particleColor },
      shape: { type: "circle" },
      opacity: { value: 0.5, random: true },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 150,
        color: particleColor,
        opacity: 0.2,
        width: 1
      },
      move: {
        enable: true,
        speed: 2,
        direction: "none",
        out_mode: "out",
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "grab" },
        onclick: { enable: true, mode: "push" }
      },
      modes: {
        grab: { distance: 140, line_linked: { opacity: 0.5 } },
        push: { particles_nb: 4 }
      }
    },
    retina_detect: true
  });

  // Update particles color when theme changes
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", () => {
    const newTheme = document.documentElement.getAttribute("data-theme");
    const newColor = newTheme === "light" ? "#007BFF" : "#00FFFF";
    window.pJSDom[0].pJS.particles.color.value = newColor;
    window.pJSDom[0].pJS.particles.line_linked.color = newColor;
  });
});


//skill

const cards = document.querySelectorAll('.skill-card');

cards.forEach((card, index) => {
  let direction = 1;
  setInterval(() => {
    const offset = 2 * direction; // move 2px up/down
    card.style.transform = `translateY(${offset}px) scale(1.05)`;
    direction *= -1;
  }, 2000 + index * 100); // stagger by index
});


//contact validation


// Expandable publication cards (homepage): More/Less toggle
document.querySelectorAll('.research-collapsible .research-head').forEach(head => {
  head.addEventListener('click', () => {
    const card = head.closest('.research-collapsible');
    const open = card.classList.toggle('open');
    head.setAttribute('aria-expanded', open);
    const label = head.querySelector('.research-toggle-label');
    if (label) label.innerHTML = (open ? 'Less ' : 'More ') + '<i class="fa-solid fa-chevron-down"></i>';
  });
});

// Sidebar close (×) button inside the mobile menu — always visible, even when scrolled
(function () {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  if (!nav || nav.querySelector('.nav-close')) return;
  const btn = document.createElement('button');
  btn.className = 'nav-close';
  btn.setAttribute('aria-label', 'Close menu');
  btn.innerHTML = '&times;';
  btn.addEventListener('click', () => {
    nav.classList.remove('mobile-active', 'show');
    if (hamburger) hamburger.classList.remove('active');
    document.body.classList.remove('no-scroll');
  });
  nav.prepend(btn);
})();
