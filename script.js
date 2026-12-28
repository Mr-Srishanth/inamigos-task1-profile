// Arrabola Srishanth — Portfolio scripts
// 1. Footer year updates automatically
// 2. Sections fade in as you scroll to them
// 3. Nav link highlights for the section currently on screen
// 4. Certificate modal (focus moves in, Tab stays inside, focus returns)

// 1. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Reveal sections on scroll
const revealTargets = document.querySelectorAll(".section, .project");
revealTargets.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// 3. Highlight the nav link of the section in view
const navLinks = document.querySelectorAll(".site-nav a");
const sections = document.querySelectorAll("main section[id]");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) =>
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((section) => navObserver.observe(section));

// 4. Certificate viewer: clicking a certification opens a modal
//    with the certificate image and a short description.
//    The details live in data-* attributes on each button in index.html.
const modal = document.getElementById("cert-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDate = document.getElementById("modal-date");
const modalDesc = document.getElementById("modal-desc");
const modalClose = document.getElementById("modal-close");
let lastFocusedButton = null; // so focus can return here when the modal closes

function openCertModal(button) {
  lastFocusedButton = button;
  modalTitle.textContent = button.dataset.title;
  modalDate.textContent = button.dataset.date;
  modalDesc.textContent = button.dataset.desc;

  if (button.dataset.img) {
    modalImg.src = button.dataset.img;
    modalImg.alt = button.dataset.title + " certificate";
    modalImg.style.display = "block";
  } else {
    modalImg.removeAttribute("src");
    modalImg.style.display = "none";
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden"; // stop background scrolling
  modalClose.focus(); // move keyboard focus into the dialog
}

function closeCertModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedButton) lastFocusedButton.focus(); // return focus to the cert clicked
}

document.querySelectorAll(".cert-item").forEach((button) => {
  button.addEventListener("click", () => openCertModal(button));
});

modalClose.addEventListener("click", closeCertModal);

// Close when clicking the dark backdrop (but not the card itself)
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeCertModal();
});

// Escape closes the modal. Tab is trapped inside it, so keyboard
// focus cannot wander into the page behind the dialog (aria-modal).
document.addEventListener("keydown", (event) => {
  if (modal.hidden) return;

  if (event.key === "Escape") {
    closeCertModal();
    return;
  }

  if (event.key !== "Tab") return;

  const focusable = modal.querySelectorAll("button, a[href]");
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
});
