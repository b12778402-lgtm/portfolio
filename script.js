// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".navbar a");

if (menuBtn && navbar) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });

  document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target) && !menuBtn.contains(event.target)) {
      navbar.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  });
}

// Header appearance on scroll
const header = document.querySelector(".header");
const updateHeader = () => {
  if (header) header.classList.toggle("scrolled", window.scrollY > 20);
};
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Reveal sections when they enter the viewport
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("show"));
}

// Animate skill bars once
const skillsSection = document.querySelector(".skills");
const progressBars = document.querySelectorAll(".progress");

const animateSkills = () => {
  progressBars.forEach((bar) => {
    const rawWidth = Number.parseFloat(bar.dataset.width || "0");
    const width = Math.max(0, Math.min(100, Number.isFinite(rawWidth) ? rawWidth : 0));
    bar.style.width = `${width}%`;
  });
};

if (skillsSection && "IntersectionObserver" in window) {
  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateSkills();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });
  skillsObserver.observe(skillsSection);
} else {
  animateSkills();
}

// Highlight the navigation link for the current section
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach((section) => sectionObserver.observe(section));
}
