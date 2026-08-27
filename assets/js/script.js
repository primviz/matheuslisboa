const WHATSAPP_NUMBER = "";
const WHATSAPP_MESSAGE = "Oi! Vim pelo Instagram do Matheus e gostaria de entender melhor como a Primviz pode ajudar minha empresa.";

function track(name, params = {}) {
  if (typeof window.gtag === "function") window.gtag("event", name, params);
}

function whatsappUrl() {
  const text = encodeURIComponent(WHATSAPP_MESSAGE);
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

document.querySelectorAll(".js-whatsapp").forEach((link) => {
  link.href = whatsappUrl();
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.addEventListener("click", () => {
    track("lead_whatsapp", {
      event_category: "contato",
      event_label: "CTA WhatsApp",
      cta_position: link.dataset.cta || "site"
    });
  });
});

document.querySelectorAll('a[href^="https://www.instagram.com/"]').forEach((link) => {
  link.addEventListener("click", () => track("click_instagram", { event_category: "social" }));
});

const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    mobileMenu.classList.toggle("open", !open);
  });
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduced && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

document.querySelector("#year").textContent = new Date().getFullYear();

// Carrossel de projetos: arraste no touch/mouse + navegação por setas.
const projectTrack = document.querySelector('.project-track');
const projectPrev = document.querySelector('.project-prev');
const projectNext = document.querySelector('.project-next');

if (projectTrack) {
  const getStep = () => {
    const card = projectTrack.querySelector('.project-slot');
    if (!card) return projectTrack.clientWidth * 0.75;
    const gap = parseFloat(getComputedStyle(projectTrack).gap || 0);
    return card.getBoundingClientRect().width + gap;
  };

  projectPrev?.addEventListener('click', () => projectTrack.scrollBy({ left: -getStep(), behavior: 'smooth' }));
  projectNext?.addEventListener('click', () => projectTrack.scrollBy({ left: getStep(), behavior: 'smooth' }));

  let dragging = false;
  let startX = 0;
  let startScroll = 0;
  projectTrack.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    dragging = true;
    startX = e.clientX;
    startScroll = projectTrack.scrollLeft;
    projectTrack.classList.add('is-dragging');
    projectTrack.setPointerCapture(e.pointerId);
  });
  projectTrack.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    projectTrack.scrollLeft = startScroll - (e.clientX - startX) * 1.2;
  });
  const stopDrag = () => {
    dragging = false;
    projectTrack.classList.remove('is-dragging');
  };
  projectTrack.addEventListener('pointerup', stopDrag);
  projectTrack.addEventListener('pointercancel', stopDrag);
}
