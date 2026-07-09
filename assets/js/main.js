/* =========================================================
   main.js — Site behaviour (vanilla JS)
   - Renders header / footer / repeated content from data.js
   - Mobile menu, FAQ accordion, scroll-top, form validation
   ========================================================= */

(function () {
  "use strict";

  /* ---------- helpers ---------- */
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  const waLink = (msg = "Hello, I'd like more information.") =>
    `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(msg)}`;

  const currentPage = () => {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path === "" ? "index.html" : path;
  };

  /* ---------- HEADER ---------- */
  function renderHeader() {
    const mount = $("#site-header");
    if (!mount) return;

    const links = SITE.nav.map((n) => {
      const active = n.href === currentPage() ? "active" : "";
      return `<a href="${n.href}" class="${active}">${n.label}</a>`;
    }).join("");

    const mobileLinks = SITE.nav.map((n) => {
      const active = n.href === currentPage() ? "active" : "";
      return `<a href="${n.href}" class="${active}">${n.label}</a>`;
    }).join("");

    mount.innerHTML = `
      <header class="site-header">
        <div class="container">
          <nav class="modern-nav">
            <a href="index.html" class="brand-modern" aria-label="${SITE.company.shortName} Home">
              <img
                src="assets/images/moneza-logo.png"
                alt="${SITE.company.shortName} logo"
                class="brand-logo"
              />
              <div class="brand-text">
                <strong class="brand-title">${SITE.company.shortName}</strong>
                <span class="brand-tagline">${SITE.company.tagline}</span>
              </div>
            </a>

            <div class="nav-links-modern">
              ${links}
            </div>

            <div class="nav-actions nav-actions-modern">
              <a
                href="${waLink()}"
                target="_blank"
                rel="noopener"
                class="btn btn-wa"
                aria-label="Chat on WhatsApp"
              >
                WhatsApp
              </a>
              <a href="contact.html" class="btn btn-primary btn-sm">Request Quote</a>
              <button class="nav-toggle" id="navToggle" aria-label="Open menu">&#9776;</button>
            </div>
          </nav>

          <div class="mobile-menu" id="mobileMenu">
            ${mobileLinks}
            <a href="${waLink()}" target="_blank" rel="noopener" class="btn btn-wa">WhatsApp</a>
            <a href="contact.html" class="btn btn-primary">Request Quote</a>
          </div>
        </div>
      </header>
    `;

    const toggle = $("#navToggle");
    const menu = $("#mobileMenu");

    toggle?.addEventListener("click", () => {
      menu.classList.toggle("open");
    });
  }

  /* ---------- FOOTER ---------- */
  function renderFooter() {
    const mount = $("#site-footer");
    if (!mount) return;

    const links = SITE.footerLinks
      .map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)
      .join("");

    const socials = SITE.socials
      .map(
        (s) =>
          `<a href="${s.url}" aria-label="${s.label}" target="_blank" rel="noopener">${s.icon}</a>`
      )
      .join("");

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-modern" style="margin-bottom:1rem;">
                <img
                  src="assets/images/moneza-logo.png"
                  alt="${SITE.company.shortName} logo"
                  class="brand-logo footer-brand-logo"
                />
                <div class="brand-text light">
                  <strong class="brand-title">${SITE.company.shortName}</strong>
                  <span class="brand-tagline">${SITE.company.tagline}</span>
                </div>
              </a>
              <p>${SITE.company.description}</p>
              <div class="socials">${socials}</div>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul>${links}</ul>
            </div>

            <div>
              <h4>Contact</h4>
              <ul>
                <li>${SITE.contact.phone}</li>
                <li>${SITE.contact.email}</li>
                <li>${SITE.contact.address}</li>
                <li>${SITE.contact.hours}</li>
              </ul>
            </div>

            <div>
              <h4>Get a Quote</h4>
              <p>Reach out for product inquiries, bulk supply orders and quotations.</p>
              <a
                href="${waLink()}"
                target="_blank"
                rel="noopener"
                class="btn btn-primary btn-sm"
                style="margin-top:.75rem;"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <div class="copyright">
            &copy; ${new Date().getFullYear()} ${SITE.company.name}. All rights reserved.
          </div>
        </div>
      </footer>
    `;
  }

  /* ---------- FLOATING ELEMENTS ---------- */
  function renderFloatingElements() {
    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <a href="${waLink()}" target="_blank" rel="noopener" class="fab-wa" aria-label="Chat on WhatsApp">&#9742;</a>
      <button class="scroll-top" id="scrollTop" aria-label="Scroll to top">&#8593;</button>
    `;
    document.body.appendChild(wrap);

    const btn = $("#scrollTop");
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) btn.classList.add("show");
      else btn.classList.remove("show");
    });

    btn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }

  /* ---------- DYNAMIC SECTIONS ---------- */
  function renderProductCategories(targetId, limit) {
    const mount = $(targetId);
    if (!mount) return;

    const items = limit ? SITE.productCategories.slice(0, limit) : SITE.productCategories;

    mount.innerHTML = items
      .map(
        (p) => `
      <article class="card reveal">
        <div class="card-img" style="background-image:url('${p.img}');"></div>
        <div class="card-body">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderServices(targetId) {
    const mount = $(targetId);
    if (!mount) return;

    mount.innerHTML = SITE.services
      .map(
        (s, i) => `
      <div class="feature reveal">
        <div class="feature-icon">${i + 1}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
    `
      )
      .join("");
  }

  function renderWhyUs(targetId) {
    const mount = $(targetId);
    if (!mount) return;

    mount.innerHTML = SITE.whyUs
      .map(
        (w) => `
      <div class="feature reveal">
        <div class="feature-icon">&#10003;</div>
        <h3>${w.title}</h3>
        <p>${w.desc}</p>
      </div>
    `
      )
      .join("");
  }

  function renderTestimonials(targetId) {
    const mount = $(targetId);
    if (!mount) return;

    mount.innerHTML = SITE.testimonials
      .map(
        (t) => `
      <div class="testimonial reveal">
        <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <blockquote>&ldquo;${t.quote}&rdquo;</blockquote>
        <div class="who">
          <div class="av">${t.name.charAt(0)}</div>
          <div><strong>${t.name}</strong><span>${t.role}</span></div>
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderTrust(targetId) {
    const mount = $(targetId);
    if (!mount) return;

    mount.innerHTML = SITE.trust
      .map(
        (t) => `
      <div class="trust-item"><span class="dot"></span>${t}</div>
    `
      )
      .join("");
  }

  function renderGallery(targetId) {
    const mount = $(targetId);
    if (!mount) return;

    mount.innerHTML = SITE.galleryImages
      .map(
        (src) => `
      <div class="tile reveal" style="background-image:url('${src}');"></div>
    `
      )
      .join("");
  }

  function renderProjects(targetId) {
    const mount = $(targetId);
    if (!mount) return;

    mount.innerHTML = SITE.projects
      .map(
        (p, i) => `
      <article class="card reveal">
        <div class="card-img" style="background-image:url('assets/images/proj-${(i % 6) + 1}.jpg');"></div>
        <div class="card-body">
          <span style="color:var(--gold);font-size:.78rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em;">${p.type}</span>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderIndustries(targetId) {
    const mount = $(targetId);
    if (!mount) return;

    mount.innerHTML = SITE.industries
      .map(
        (i) => `
      <div class="feature reveal" style="text-align:center;">
        <h3 style="margin:0;">${i}</h3>
      </div>
    `
      )
      .join("");
  }

  function renderArrivals(targetId) {
    const mount = $(targetId);
    if (!mount) return;

    mount.innerHTML = SITE.latestArrivals
      .map(
        (a) => `
      <article class="card reveal">
        <div class="card-img" style="background-image:url('${a.img}');">
          <span class="tag">${a.tag}</span>
        </div>
        <div class="card-body">
          <h3>${a.name}</h3>
          <p>${a.desc}</p>
          <a href="contact.html" class="btn btn-ghost btn-sm">Request Quote</a>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderFAQs(targetId) {
    const mount = $(targetId);
    if (!mount) return;

    mount.innerHTML = SITE.faqs
      .map(
        (f) => `
      <div class="faq-item">
        <button class="faq-q">${f.q}<span class="ic">+</span></button>
        <div class="faq-a"><p>${f.a}</p></div>
      </div>
    `
      )
      .join("");

    $$(".faq-q", mount).forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.parentElement.classList.toggle("open");
      });
    });
  }

  /* ---------- FORM VALIDATION ---------- */
  function setupForm(formId, successMessage) {
    const form = document.getElementById(formId);
    if (!form) return;

    const msg = form.querySelector(".form-message");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      $$("input[required], textarea[required], select[required]", form).forEach((field) => {
        const err = field.parentElement.querySelector(".error");

        if (!field.value.trim()) {
          valid = false;
          if (err) err.textContent = "This field is required.";
        } else if (field.type === "email" && !/^\S+@\S+\.\S+$/.test(field.value)) {
          valid = false;
          if (err) err.textContent = "Enter a valid email.";
        } else {
          if (err) err.textContent = "";
        }
      });

      if (valid) {
        form.reset();
        if (msg) {
          msg.textContent =
            successMessage || "Thank you! We will get back to you shortly.";
          msg.classList.add("show");
          setTimeout(() => msg.classList.remove("show"), 5000);
        }
      }
    });
  }

  /* ---------- SCROLL REVEAL ---------- */
  function setupReveal() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    setTimeout(() => $$(".reveal").forEach((el) => io.observe(el)), 50);
    window.addEventListener("load", () => $$(".reveal").forEach((el) => io.observe(el)));
  }

  /* ---------- INIT ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    renderFloatingElements();

    // Home page mounts
    renderTrust("#trust-mount");
    renderProductCategories("#categories-mount");
    renderServices("#services-mount");
    renderWhyUs("#why-mount");
    renderTestimonials("#testimonials-mount");

    // Pages
    renderGallery("#gallery-mount");
    renderProjects("#projects-mount");
    renderIndustries("#industries-mount");
    renderArrivals("#arrivals-mount");
    renderFAQs("#faqs-mount");

    setupForm(
      "contactForm",
      "Thank you! Your message has been received. We'll be in touch shortly."
    );

    setupForm(
      "catalogueForm",
      "Thank you! Your catalogue request has been received."
    );

    setupReveal();
  });
})();