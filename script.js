/* =========================
   VINO.DEV — INTERACTIONS
   ========================= */

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isOpen);
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Typing effect
const typingText = document.getElementById("typingText");
const roles = ["Software Developer", "Web Developer"];
let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];
  characterIndex += isDeleting ? -1 : 1;
  typingText.textContent = currentRole.substring(0, characterIndex);

  let delay = isDeleting ? 48 : 85;
  if (!isDeleting && characterIndex === currentRole.length) {
    isDeleting = true;
    delay = 1400;
  } else if (isDeleting && characterIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }
  window.setTimeout(typeRole, delay);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typeRole();
}

// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Scroll progress and active navigation
const scrollProgress = document.getElementById("scrollProgress");
const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

function updateScrollUI() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  let currentSection = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) currentSection = section.id;
  });
  navigationLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// EmailJS contact form
// These values are retained from your existing project. Confirm that the
// service and template are still active in your EmailJS dashboard.
const EMAILJS_PUBLIC_KEY = "9taTF9vooOxMTS8Xm";
const EMAILJS_SERVICE_ID = "service_vcxx2gh";
const EMAILJS_TEMPLATE_ID = "template_5tps3zv";

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const sendButton = document.getElementById("sendBtn");

if (window.emailjs && EMAILJS_PUBLIC_KEY) {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!window.emailjs || !EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
    formStatus.textContent = "The contact form is not configured yet. Please email me directly.";
    formStatus.className = "form-status error";
    return;
  }

  sendButton.disabled = true;
  sendButton.innerHTML = "Sending...";
  formStatus.textContent = "";
  formStatus.className = "form-status";

  try {
    await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm);
    formStatus.textContent = "Your message was sent successfully. Thank you!";
    formStatus.className = "form-status success";
    contactForm.reset();
  } catch (error) {
    console.error("EmailJS error:", error);
    formStatus.textContent = "Message could not be sent. Please try again or email me directly.";
    formStatus.className = "form-status error";
  } finally {
    sendButton.disabled = false;
    sendButton.innerHTML = 'Send Message <span>↗</span>';
  }
});
