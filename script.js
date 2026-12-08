// ==========================================================================
// Barbearia Lucas — Interactions, Gallery Filter, Lightbox & WhatsApp Booking
// ==========================================================================

// Altere para o número oficial do WhatsApp da Barbearia Lucas (com DDI + DDD, somente números)
const WHATSAPP_NUMBER = "5511999999999";

document.addEventListener("DOMContentLoaded", () => {
  // Current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Navbar scroll effect
  const navbar = document.getElementById("navbar");
  const handleScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // Gallery Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryCards = document.querySelectorAll(".gallery-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      galleryCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // Lightbox Modal
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const closeLightbox = () => {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = card.dataset.caption || img.alt;
      lightboxModal.classList.add("open");
      lightboxModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Booking Modal
  const bookingModal = document.getElementById("bookingModal");
  const bookingClose = document.getElementById("bookingClose");
  const bookingForm = document.getElementById("bookingForm");
  const serviceSelect = document.getElementById("serviceSelect");
  const bookingDate = document.getElementById("bookingDate");
  const bookingFeedback = document.getElementById("bookingFeedback");

  // Default booking date to today
  const today = new Date().toISOString().split("T")[0];
  if (bookingDate) {
    bookingDate.min = today;
    bookingDate.value = today;
  }

  const openBooking = (preselectedService) => {
    if (preselectedService && serviceSelect) {
      serviceSelect.value = preselectedService;
    }
    bookingModal.classList.add("open");
    bookingModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeBooking = () => {
    bookingModal.classList.remove("open");
    bookingModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-booking]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openBooking(trigger.dataset.serviceName);
    });
  });

  bookingClose.addEventListener("click", closeBooking);
  bookingModal.addEventListener("click", (e) => {
    if (e.target === bookingModal) closeBooking();
  });

  // Escape key closes active modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxModal.classList.contains("open")) closeLightbox();
      if (bookingModal.classList.contains("open")) closeBooking();
    }
  });

  // Booking Form Submission -> WhatsApp link
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName").value.trim();
    const service = serviceSelect.value;
    const rawDate = bookingDate.value;
    const time = document.getElementById("bookingTime").value;

    const formattedDate = rawDate
      ? rawDate.split("-").reverse().join("/")
      : "a combinar";

    const message =
      `Olá, Barbearia Lucas! Gostaria de agendar um horário:\n\n` +
      `• Nome: ${name}\n` +
      `• Serviço: ${service}\n` +
      `• Data: ${formattedDate}\n` +
      `• Horário: ${time}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    bookingFeedback.textContent = "Abrindo WhatsApp com os dados do seu agendamento...";
    window.open(url, "_blank", "noopener,noreferrer");
  });
});
