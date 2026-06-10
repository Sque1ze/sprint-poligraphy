
window.addEventListener("load", () => {
  document.querySelector(".loader")?.classList.add("hide");
});

const bodyPage = document.body.dataset.page;
document.querySelectorAll("[data-page]").forEach(a => {
  if (a.dataset.page === bodyPage) a.classList.add("active");
});

const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
const toTop = document.querySelector(".to-top");

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 40);
  toTop.classList.toggle("show", y > 500);

  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(y / h) * 100}%`;
});

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const burger = document.querySelector(".burger");
const mobileMenu = document.querySelector(".mobile-menu");
burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  mobileMenu.classList.toggle("open");
});

document.querySelectorAll(".mobile-menu a").forEach(a => {
  a.addEventListener("click", () => {
    burger.classList.remove("active");
    mobileMenu.classList.remove("open");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");
let mouseX = 0, mouseY = 0, outlineX = 0, outlineY = 0;

window.addEventListener("mousemove", e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = `${mouseX}px`;
  dot.style.top = `${mouseY}px`;
});

function animateCursor(){
  outlineX += (mouseX - outlineX) * 0.15;
  outlineY += (mouseY - outlineY) * 0.15;
  outline.style.left = `${outlineX}px`;
  outline.style.top = `${outlineY}px`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll("a,button,.tilt,.price-card,.portfolio-item").forEach(el => {
  el.addEventListener("mouseenter", () => outline.style.transform = "translate(-50%,-50%) scale(1.6)");
  el.addEventListener("mouseleave", () => outline.style.transform = "translate(-50%,-50%) scale(1)");
});

document.querySelectorAll(".tilt").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y / r.height) - .5) * -12;
    const ry = ((x / r.width) - .5) * 12;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px)`;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".price-card,.service-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

document.querySelectorAll(".magnetic").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x * .18}px, ${y * .18}px) scale(1.04)`;
  });
  btn.addEventListener("mouseleave", () => btn.style.transform = "");
});

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 80));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current + (target > 100 ? "+" : "");
    }, 18);
    counterObserver.unobserve(el);
  });
}, { threshold: .5 });

counters.forEach(el => counterObserver.observe(el));

window.addEventListener("mousemove", e => {
  document.querySelectorAll(".parallax-card").forEach(card => {
    const x = (e.clientX / window.innerWidth - .5) * 18;
    const y = (e.clientY / window.innerHeight - .5) * 18;
    card.style.transform = `translate(${x}px, ${y}px)`;
  });
});

document.querySelectorAll(".contact-form").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const btn = form.querySelector("button");
    btn.textContent = "Заявку надіслано ✓";
    setTimeout(() => btn.textContent = "Надіслати заявку", 2200);
    form.reset();
  });
});
