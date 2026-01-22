/* ===============================
   FEATURE DETECTION
================================ */
const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===============================
   CUSTOM CURSOR (Desktop Only)
================================ */
if (!isTouchDevice) {
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorOutline = document.querySelector(".cursor-outline");

  window.addEventListener("mousemove", e => {
    const { clientX, clientY } = e;

    cursorDot.style.left = `${clientX}px`;
    cursorDot.style.top = `${clientY}px`;

    cursorOutline.animate(
      {
        left: `${clientX}px`,
        top: `${clientY}px`
      },
      { duration: 150, fill: "forwards" }
    );
  });
} else {
  document.querySelector(".cursor-dot")?.remove();
  document.querySelector(".cursor-outline")?.remove();
}

/* ===============================
   REVEAL ON SCROLL
================================ */
const revealElements = document.querySelectorAll(
  ".section, .project-card, .achievement-card, .timeline-item"
);

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) {
      el.classList.add("reveal");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ===============================
   ACTIVE NAV LINK
================================ */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink() {
  let scrollY = window.pageYOffset;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 120;
    const sectionId = current.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove("active"));
      const activeLink = document.querySelector(`nav a[href*=${sectionId}]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);

/* ===============================
   PARALLAX SHAPES (Desktop Only)
================================ */
if (!isTouchDevice && !prefersReducedMotion) {
  const shapes = document.querySelectorAll(".floating-shape");

  window.addEventListener("mousemove", e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;

    shapes.forEach((shape, i) => {
      const factor = (i + 1) * 0.4;
      shape.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
}

/* ===============================
   PROJECT MODAL SYSTEM
================================ */
const modal = document.getElementById("projectModal");
const modalBody = modal?.querySelector(".modal-body");
const closeModal = modal?.querySelector(".close-modal");
const openButtons = document.querySelectorAll(".open-modal");

const projectData = {
  rag: `
    <h2>AI-Powered Document Q&A (RAG)</h2>
    <p>This project allows users to query PDFs using embeddings, vector search, and LLMs.</p>
    <ul>
      <li>FastAPI backend</li>
      <li>Chunking + embeddings</li>
      <li>Semantic search</li>
      <li>LLM-powered answers</li>
    </ul>
  `,
  attendance: `
    <h2>Smart Attendance System</h2>
    <p>Facial recognition based real-time attendance system.</p>
    <ul>
      <li>OpenCV</li>
      <li>CNN embeddings</li>
      <li>Real-time camera feed</li>
    </ul>
  `,
  disease: `
    <h2>Disease Predictor</h2>
    <p>NLP-powered disease detection + medicine recommendation.</p>
    <ul>
      <li>Flask backend</li>
      <li>Text classification</li>
      <li>ML pipelines</li>
    </ul>
  `
};

openButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".project-card");
    const key = card?.getAttribute("data-project");

    if (!modal || !modalBody) return;

    modalBody.innerHTML = projectData[key] || "<p>Project details unavailable.</p>";
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
    closeModal?.focus();
  });
});

function hideModal() {
  if (!modal) return;
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
}

closeModal?.addEventListener("click", hideModal);

window.addEventListener("click", e => {
  if (e.target === modal) {
    hideModal();
  }
});

window.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    hideModal();
  }
});

/* ===============================
   SMOOTH SCROLL
================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }
  });
});
