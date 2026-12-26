(function () {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) return;

  const isPlaceholder = (value) =>
    typeof value !== "string" || value.trim() === "" || value.includes("[INSERT_");

  const sanitizePhoneForTel = (value) => {
    if (isPlaceholder(value)) return "[INSERT_PHONE_NUMBER]";
    return value.replace(/[^+\d]/g, "");
  };

  const sanitizeWhatsAppNumber = (value) => {
    if (isPlaceholder(value)) return "[INSERT_WHATSAPP_NUMBER]";
    return value.replace(/\D/g, "");
  };

  const buildWhatsAppUrl = (message) => {
    const number = sanitizeWhatsAppNumber(config.whatsappNumber);
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  };

  // Safe HTML escaping for dynamic template rendering
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // Non-intrusive toast notification
  let toastTimer = null;
  const showToast = (message) => {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 5200);
  };

  // 1. Bind business details from config.js
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key && config[key]) {
      el.textContent = config[key];
    }
  });

  // 2. Bind telephone links
  const telHref = `tel:${sanitizePhoneForTel(config.phoneNumber)}`;
  document.querySelectorAll("[data-tel-link]").forEach((el) => {
    el.setAttribute("href", telHref);
    if (isPlaceholder(config.phoneNumber)) {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(
          "Update phoneNumber in config.js with your real clinic number to enable one-tap calling."
        );
      });
    }
  });

  // 3. Bind global WhatsApp CTAs
  const bindWhatsAppPlaceholderGuard = (el) => {
    if (isPlaceholder(config.whatsappNumber)) {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(
          "Update whatsappNumber in config.js (e.g. 919876543210) to activate direct WhatsApp booking."
        );
      });
    }
  };

  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const type = el.getAttribute("data-wa-link");
    const msg =
      type === "hero"
        ? config.defaultHeroWhatsAppMessage
        : config.defaultStickyWhatsAppMessage;
    el.setAttribute("href", buildWhatsAppUrl(msg));
    bindWhatsAppPlaceholderGuard(el);
  });

  // 4. Bind Google Review link
  document.querySelectorAll("[data-review-link]").forEach((el) => {
    if (!isPlaceholder(config.googleReviewUrl)) {
      el.setAttribute("href", config.googleReviewUrl);
    } else {
      el.setAttribute("href", "[INSERT_GBP_REVIEW_LINK]");
      el.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(
          "Add your Google Business Profile review link (googleReviewUrl) in config.js."
        );
      });
    }
  });

  // 5. Google Maps iframe (show live map if configured, otherwise polished placeholder)
  const mapIframe = document.getElementById("gbp-map-iframe");
  const mapPlaceholder = document.getElementById("map-placeholder");
  if (mapIframe && mapPlaceholder && !isPlaceholder(config.googleMapsEmbedUrl)) {
    mapIframe.setAttribute("src", config.googleMapsEmbedUrl);
    mapIframe.hidden = false;
    mapPlaceholder.hidden = true;
  }

  // 6. Render 7 Full Body Checkup Packages
  const checkIconSvg = `
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0l-3.5-3.5a1 1 0 1 1 1.4-1.4l2.8 2.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/>
    </svg>`;

  const clockIconSvg = `
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm1-12a1 1 0 1 0-2 0v4a1 1 0 0 0 .29.7l2.5 2.5a1 1 0 0 0 1.42-1.4L11 9.58V6Z" clip-rule="evenodd"/>
    </svg>`;

  const reportIconSvg = `
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fill-rule="evenodd" d="M4 4a2 2 0 0 1 2-2h5.59a2 2 0 0 1 1.41.59l3.41 3.41A2 2 0 0 1 17 7.41V16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4Zm7 0H6v12h9V8h-3a1 1 0 0 1-1-1V4Z" clip-rule="evenodd"/>
    </svg>`;

  const whatsappIconSvg = `
    <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/>
      <path d="M12.04 2C6.53 2 2.06 6.47 2.06 11.98c0 1.76.46 3.48 1.33 4.99L2 22l5.15-1.35a9.95 9.95 0 0 0 4.89 1.25h.01c5.51 0 9.98-4.47 9.98-9.98C22.02 6.47 17.55 2 12.04 2Zm0 18.22h-.01a8.26 8.26 0 0 1-4.21-1.15l-.3-.18-3.06.8.82-2.98-.2-.31a8.24 8.24 0 0 1-1.27-4.42c0-4.56 3.71-8.27 8.28-8.27 2.21 0 4.29.86 5.85 2.43a8.22 8.22 0 0 1 2.42 5.85c0 4.56-3.71 8.23-8.32 8.23Z"/>
    </svg>`;

  const packagesGrid = document.getElementById("packages-grid");
  const packageSelect = document.getElementById("preferred-package");

  if (packagesGrid && Array.isArray(config.packages)) {
    packagesGrid.innerHTML = config.packages
      .map((pkg) => {
        const waMsg = `Hi, I want to book the ${pkg.name} (${pkg.price}) at Bluecross Laboratory Nadiad. Please confirm the test parameters and available morning slots.`;
        const waUrl = buildWhatsAppUrl(waMsg);

        const cardClasses = ["pkg-card"];
        if (pkg.badge?.type === "popular") cardClasses.push("is-popular");
        if (pkg.badge?.type === "senior") cardClasses.push("is-senior");
        if (pkg.wide) cardClasses.push("is-wide");

        const badgeClass =
          pkg.badge?.type === "popular"
            ? "badge-popular"
            : pkg.badge?.type === "senior"
            ? "badge-senior"
            : "badge-platinum";

        const badgeHtml = pkg.badge
          ? `<span class="pkg-badge ${badgeClass}">${escapeHtml(pkg.badge.text)}</span>`
          : "";

        const highlightsHtml = pkg.highlights
          .map((item) => `<li>${checkIconSvg}<span>${escapeHtml(item)}</span></li>`)
          .join("");

        return `
          <article class="${cardClasses.join(" ")}">
            ${badgeHtml}
            <div class="pkg-header">
              <h3 class="pkg-name">${escapeHtml(pkg.name)}</h3>
              <p class="pkg-tagline">${escapeHtml(pkg.tagline)}</p>
              <div class="pkg-price-row">
                <span class="pkg-price">${escapeHtml(pkg.price)}</span>
                <span class="pkg-price-label">All-inclusive</span>
              </div>
            </div>

            <div class="pkg-body">
              <ul class="pkg-highlights">${highlightsHtml}</ul>
            </div>

            <div class="pkg-footer">
              <div class="pkg-meta">
                <div class="pkg-meta-item">
                  ${clockIconSvg}
                  <span><strong>Fasting:</strong> ${escapeHtml(pkg.fasting)}</span>
                </div>
                <div class="pkg-meta-item">
                  ${reportIconSvg}
                  <span><strong>Report:</strong> ${escapeHtml(pkg.reportTime)}</span>
                </div>
              </div>

              <a
                href="${escapeHtml(waUrl)}"
                class="btn btn-whatsapp btn-block pkg-book-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${whatsappIconSvg}
                <span>Book Now on WhatsApp</span>
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    packagesGrid.querySelectorAll(".pkg-book-btn").forEach(bindWhatsAppPlaceholderGuard);
  }

  // Populate Quick Inquiry dropdown
  if (packageSelect && Array.isArray(config.packages)) {
    packageSelect.innerHTML = config.packages
      .map((pkg) => {
        const selected = pkg.priceValue === 3000 ? " selected" : "";
        return `<option value="${escapeHtml(pkg.name)} (${escapeHtml(pkg.price)})"${selected}>${escapeHtml(pkg.name)} — ${escapeHtml(pkg.price)}</option>`;
      })
      .join("");
  }

  // 7. Render Patient Reviews
  const reviewsGrid = document.getElementById("reviews-grid");
  if (reviewsGrid && Array.isArray(config.reviews)) {
    reviewsGrid.innerHTML = config.reviews
      .map((review) => {
        const stars = "★".repeat(Math.max(1, Math.min(5, review.rating || 5)));
        return `
          <article class="review-card">
            <div class="review-top">
              <span class="review-stars" aria-label="${review.rating} out of 5 stars">${stars}</span>
              <span class="review-tag">${escapeHtml(review.tag)}</span>
            </div>
            <p class="review-quote">&ldquo;${escapeHtml(review.quote)}&rdquo;</p>
            <div class="review-author">
              <strong>${escapeHtml(review.name)}</strong>
              <span>${escapeHtml(review.location)}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // 8. Quick Inquiry Form -> Open WhatsApp with filled details
  const inquiryForm = document.getElementById("inquiry-form");
  const formError = document.getElementById("form-error");

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (formError) {
        formError.hidden = true;
        formError.textContent = "";
      }

      const name = (inquiryForm.elements.name.value || "").trim();
      const phone = (inquiryForm.elements.phone.value || "").trim();
      const pkg = (inquiryForm.elements.package.value || "").trim();
      const slot = (inquiryForm.elements.slot.value || "Morning").trim();

      if (name.length < 2) {
        if (formError) {
          formError.textContent = "Please enter your full name.";
          formError.hidden = false;
        }
        inquiryForm.elements.name.focus();
        return;
      }

      const digits = phone.replace(/\D/g, "");
      if (digits.length < 10) {
        if (formError) {
          formError.textContent = "Please enter a valid 10-digit phone or WhatsApp number.";
          formError.hidden = false;
        }
        inquiryForm.elements.phone.focus();
        return;
      }

      const message = [
        "Hi Bluecross Laboratory Nadiad, I would like to book a health checkup:",
        `• Name: ${name}`,
        `• Phone: ${phone}`,
        `• Package: ${pkg}`,
        `• Preferred Slot: ${slot}`
      ].join("\n");

      if (isPlaceholder(config.whatsappNumber)) {
        showToast(
          "Form validated! Add your whatsappNumber in config.js so this submits straight to your WhatsApp."
        );
        return;
      }

      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    });
  }

  // 9. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  const closeMobileMenu = () => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    mobileNav.hidden = true;
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute(
        "aria-label",
        expanded ? "Open navigation menu" : "Close navigation menu"
      );
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMobileMenu();
    });
  }

  // 10. Sticky Header Shadow & Active Nav Highlight
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }
})();
