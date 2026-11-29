/* Alandi Vivah Sanstha — revamp interactions */
(function () {
  "use strict";

  var doc = document;

  /* ---------- Mobile navigation ---------- */
  var toggle = doc.querySelector(".menu-toggle");
  var mobileNav = doc.querySelector(".mobile-nav");

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        mobileNav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  var header = doc.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = doc.querySelectorAll(".reveal");
  if (revealItems.length) {
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealItems.forEach(function (item) {
        observer.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add("visible");
      });
    }
  }

  /* ---------- Gallery lightbox ---------- */
  var galleryItems = doc.querySelectorAll(".gallery-item");
  if (galleryItems.length) {
    var lightbox = doc.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "फोटो पाहण्यासाठी");
    lightbox.innerHTML =
      '<button class="lightbox-close" type="button" aria-label="बंद करा">✕</button>' +
      '<img alt="">';
    doc.body.appendChild(lightbox);

    var lightboxImg = lightbox.querySelector("img");
    var closeBtn = lightbox.querySelector(".lightbox-close");

    var closeLightbox = function () {
      lightbox.classList.remove("open");
      doc.body.style.overflow = "";
      lightboxImg.src = "";
    };

    galleryItems.forEach(function (item) {
      item.addEventListener("click", function () {
        var img = item.querySelector("img");
        if (!img) return;
        lightboxImg.src = item.getAttribute("data-full") || img.src;
        lightboxImg.alt = img.alt || "";
        lightbox.classList.add("open");
        doc.body.style.overflow = "hidden";
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  /* ---------- Contact form (Formspree) ---------- */
  var form = doc.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector(".form-status");
    var submit = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (submit) {
        submit.disabled = true;
        submit.dataset.label = submit.textContent;
        submit.textContent = "पाठवत आहे…";
      }

      if (status) {
        status.className = "form-status";
        status.textContent = "";
      }

      var data = new FormData(form);

      fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed");
          return response.json().catch(function () {
            return {};
          });
        })
        .then(function () {
          form.reset();
          if (status) {
            status.className = "form-status success";
            status.textContent =
              "धन्यवाद! तुमचा संदेश आम्हाला मिळाला आहे. आम्ही लवकरच संपर्क करू.";
          }
        })
        .catch(function () {
          if (status) {
            status.className = "form-status error";
            status.textContent =
              "क्षमस्व, संदेश पाठवता आला नाही. कृपया थेट फोन करा: +91 8805934808";
          }
        })
        .finally(function () {
          if (submit) {
            submit.disabled = false;
            submit.textContent = submit.dataset.label || "संदेश पाठवा";
          }
        });
    });
  }

  /* ---------- Current year ---------- */
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
