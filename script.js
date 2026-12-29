// 1. Theme switching. The selected theme is remembered on this browser.
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
let savedTheme;
try { savedTheme = localStorage.getItem("arya-theme"); } catch {}
function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  try { localStorage.setItem("arya-theme", theme); } catch {}
}
setTheme(savedTheme === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

// 2. Mobile navigation.
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
function closeMenu() {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  menuToggle.textContent = "☰";
}
menuToggle.addEventListener("click", () => {
  if (nav.classList.contains("open")) return closeMenu();
  nav.classList.add("open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation");
  menuToggle.textContent = "×";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });

// 3. Filter event cards by their data-category attribute.
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".event-card");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => {
    item.classList.toggle("active", item === button);
    item.setAttribute("aria-pressed", String(item === button));
  });
  cards.forEach(card => { card.hidden = button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter; });
}));

// 4. Day-specific schedule.
const dayButtons = document.querySelectorAll(".day");
dayButtons.forEach(button => button.addEventListener("click", () => {
  dayButtons.forEach(item => {
    item.classList.toggle("active", item === button);
    item.setAttribute("aria-pressed", String(item === button));
    document.getElementById("day-" + item.dataset.day).hidden = item !== button;
  });
}));

// 5. Countdown. The festival starts at 9am IST.
const startTime = new Date("2027-02-13T09:00:00+05:30").getTime();
function updateCountdown() {
  const secondsLeft = Math.max(0, Math.floor((startTime - Date.now()) / 1000));
  const values = {days: Math.floor(secondsLeft / 86400), hours: Math.floor(secondsLeft / 3600) % 24, minutes: Math.floor(secondsLeft / 60) % 60, seconds: secondsLeft % 60};
  Object.entries(values).forEach(([id, value]) => document.getElementById(id).textContent = String(value).padStart(2, "0"));
}
updateCountdown();
setInterval(updateCountdown, 1000);

// 6. Registration. Validate entries and show an on-page confirmation without transmitting data.
const form = document.getElementById("registration-form");
const nameField = document.getElementById("name");
const select = document.getElementById("event-select");
const confirmation = document.getElementById("confirmation");
function hideConfirmation() {
  confirmation.hidden = true;
  confirmation.textContent = "";
}
form.addEventListener("input", hideConfirmation);
form.addEventListener("change", hideConfirmation);
document.querySelectorAll(".event-register").forEach(button => button.addEventListener("click", () => {
  hideConfirmation();
  select.value = button.dataset.event;
  document.getElementById("register").scrollIntoView({behavior: "smooth"});
  nameField.focus({preventScroll: true});
}));
nameField.addEventListener("input", () => nameField.setCustomValidity(""));
form.addEventListener("submit", event => {
  event.preventDefault();
  hideConfirmation();
  if (nameField.value.trim().length < 2) {
    nameField.setCustomValidity("Enter at least two non-space characters.");
    nameField.reportValidity();
    return;
  }
  if (!form.checkValidity()) { form.reportValidity(); return; }
  confirmation.textContent = "Thank you, " + nameField.value.trim() + "! Your registration selection for " + select.value + " has been confirmed on this page.";
  confirmation.hidden = false;
  form.reset();
});

// 7. Lightweight movement, with respect for reduced-motion preferences.
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduced && "IntersectionObserver" in window) {
  document.body.classList.add("js");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, {threshold: 0.08});
  document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
}
if (!reduced && window.matchMedia("(pointer: fine)").matches) {
  const hero = document.querySelector(".hero");
  const art = document.querySelector(".hero-art");
  hero.addEventListener("pointermove", event => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    art.style.transform = "scale(1.035) translate(" + x * 12 + "px," + y * 8 + "px)";
  });
  hero.addEventListener("pointerleave", () => art.style.transform = "scale(1.025)");
}
