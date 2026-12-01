
/*
  PRIMALFIT - FUNCIONES PRINCIPALES
  Archivo: js/main.js
*/

document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 1. CONFIGURACIÓN
  // ==========================================

  const config = window.PRIMALFIT_CONFIG || {};

  // Función para seleccionar elementos HTML
  const $ = (selector) => document.querySelector(selector);

  // ==========================================
  // 2. INFORMACIÓN DEL GIMNASIO
  // ==========================================

  const phoneLink = $("#phoneLink");
  const phoneText = $("#phoneText");
  const whatsappLink = $("#whatsappLink");
  const whatsappFloat = $("#whatsappFloat");
  const addressText = $("#addressText");
  const mapsLink = $("#mapsLink");
  const mapFrame = $("#mapFrame");
  const year = $("#year");

  // Teléfono
  if (config.phone) {
    if (phoneLink) {
      phoneLink.href = `tel:${config.phone}`;
    }

    if (phoneText) {
      phoneText.textContent = config.phone;
    }
  }

  // WhatsApp
  if (config.whatsapp) {
    const message = encodeURIComponent(
      config.whatsappMessage || "Hola, me gustaría recibir información."
    );

    const whatsappURL =
      `https://wa.me/${config.whatsapp}?text=${message}`;

    if (whatsappLink) {
      whatsappLink.href = whatsappURL;
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
    }

    if (whatsappFloat) {
      whatsappFloat.href = whatsappURL;
      whatsappFloat.target = "_blank";
      whatsappFloat.rel = "noopener noreferrer";
    }
  }

  // Dirección
  if (config.address && addressText) {
    addressText.textContent = config.address;
  }

  // Google Maps
  if (config.mapsQuery) {
    const mapsURL =
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.mapsQuery)}`;

    if (mapsLink) {
      mapsLink.href = mapsURL;
      mapsLink.target = "_blank";
      mapsLink.rel = "noopener noreferrer";
    }

    if (mapFrame) {
      mapFrame.src =
        `https://maps.google.com/maps?q=${encodeURIComponent(config.mapsQuery)}&output=embed`;
    }
  }

  // Año automático en el footer
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // ==========================================
  // 3. MENÚ DE NAVEGACIÓN PARA MÓVILES
  // ==========================================

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Cerrar menú al seleccionar una sección
    mainNav.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });

    });

    // Cerrar menú al hacer clic fuera de él
    document.addEventListener("click", (event) => {

      const clickedInsideMenu = mainNav.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }

    });

  }

  // ==========================================
  // 4. GALERÍA DE INSTALACIONES
  // ==========================================

  const facilityGrid = $("#facilityGrid");
  const galleryPrev = $("#galleryPrev");
  const galleryNext = $("#galleryNext");

  if (facilityGrid) {

    // Desplazamiento hacia la izquierda
    if (galleryPrev) {
      galleryPrev.addEventListener("click", () => {

        facilityGrid.scrollBy({
          left: -facilityGrid.clientWidth * 0.8,
          behavior: "smooth"
        });

      });
    }

    // Desplazamiento hacia la derecha
    if (galleryNext) {
      galleryNext.addEventListener("click", () => {

        facilityGrid.scrollBy({
          left: facilityGrid.clientWidth * 0.8,
          behavior: "smooth"
        });

      });
    }

  }

  // ==========================================
  // 5. BOTONES DE MEMBRESÍAS
  // ==========================================

  const planButtons = document.querySelectorAll(
    "a.plan-button[data-plan]"
  );

  const contactForm = $('form[name="contacto"]');

  planButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const selectedPlan = button.dataset.plan;

      // Si el formulario tiene un campo para el plan,
      // se completa automáticamente.
      if (contactForm) {

        const planField = contactForm.querySelector(
          '[name="plan"]'
        );

        if (planField) {
          planField.value = selectedPlan;
        }

      }

    });

  });

  // ==========================================
  // 6. AÑO Y DATOS GENERALES
  // ==========================================

  if (config.name) {
    document.title = `${config.name} | Gimnasio y Fitness`;
  }

  // ==========================================
  // 7. ANIMACIÓN DE ELEMENTOS AL APARECER
  // ==========================================

  const animatedElements = document.querySelectorAll(
    ".reveal, .reveal-up"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observerInstance.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12
      }
    );

    animatedElements.forEach((element) => {
      observer.observe(element);
    });

  } else {

    animatedElements.forEach((element) => {
      element.classList.add("visible");
    });

  }

  console.log("PrimalFit: página inicializada correctamente.");

});