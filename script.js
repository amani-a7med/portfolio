const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main .section");
const reveals = document.querySelectorAll(".reveal");
const progressBars = document.querySelectorAll(".progress-fill");
const themeToggle = document.getElementById("theme-toggle");
const STORAGE_KEY = "portfolio-theme";

function setTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);
  themeToggle.textContent = isLight ? "🌞" : "🌙";
  localStorage.setItem(STORAGE_KEY, theme);
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") {
    setTheme(saved);
    return;
  }
  setTheme("dark");
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light");
  setTheme(isLight ? "dark" : "light");
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;
    event.preventDefault();
    targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.2 }
);

reveals.forEach((item) => revealObserver.observe(item));

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const fill = entry.target;
      const value = fill.getAttribute("data-progress") || "0";
      fill.style.width = `${value}%`;
      skillObserver.unobserve(fill);
    });
  },
  { threshold: 0.5 }
);

progressBars.forEach((fill) => skillObserver.observe(fill));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentId = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", active);
      });
    });
  },
  { threshold: 0.55 }
);

sections.forEach((section) => sectionObserver.observe(section));

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.target.reset();
  alert("Thanks! Your message has been sent.");
});

initTheme();
