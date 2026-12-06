(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const EXTERNAL_LINK_SVG =
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>' +
    '<polyline points="15 3 21 3 21 9"/>' +
    '<line x1="10" y1="14" x2="21" y2="3"/>' +
    "</svg>";

  const GITHUB_SVG =
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>' +
    "</svg>";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function setText(id, text) {
    const node = document.getElementById(id);
    if (node && typeof text === "string") node.textContent = text;
  }

  function renderProfile() {
    const { profile } = data;
    document.title = `${profile.name} | ${profile.roleTitle}`;

    setText("brand-monogram", profile.monogram);
    setText("brand-name", profile.name);
    setText("hero-heading", profile.headline);
    setText("hero-summary", profile.summary);
    setText("spec-handle", `@${profile.githubUsername}`);
    setText("footer-name", profile.name);
    setText("footer-year", String(new Date().getFullYear()));

    const specList = document.getElementById("spec-list");
    if (specList && Array.isArray(profile.specs)) {
      specList.textContent = "";
      profile.specs.forEach((spec) => {
        const row = el("div", "spec-row");
        row.append(el("dt", "", spec.label), el("dd", "", spec.value));
        specList.appendChild(row);
      });
    }

    const heroGithub = document.getElementById("hero-github-link");
    if (heroGithub) heroGithub.href = profile.githubUrl;

    const contactGithubBtn = document.getElementById("contact-github-btn");
    if (contactGithubBtn) contactGithubBtn.href = profile.githubUrl;

    const linkedinBtn = document.getElementById("contact-linkedin-btn");
    if (linkedinBtn && profile.linkedinUrl) {
      linkedinBtn.href = profile.linkedinUrl;
    }
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid || !Array.isArray(data.projects)) return;

    grid.textContent = "";
    data.projects.forEach((project) => {
      const card = el("article", "project-card");
      const body = el("div", "project-body");

      const meta = el("div", "project-meta");
      meta.appendChild(el("span", "project-category", project.category));

      body.append(
        meta,
        el("h3", "project-title", project.title),
        el("p", "project-summary", project.summary)
      );

      if (Array.isArray(project.stack) && project.stack.length > 0) {
        const tags = el("ul", "project-tags");
        tags.setAttribute("aria-label", "Technologies used");
        project.stack.forEach((tech) => {
          tags.appendChild(el("li", "tag", tech));
        });
        body.appendChild(tags);
      }

      const links = el("div", "project-links");
      const hasRepo = project.repoUrl && /^https?:\/\//.test(project.repoUrl);
      const hasDemo = project.demoUrl && /^https?:\/\//.test(project.demoUrl);

      if (hasRepo) {
        const repoLink = el("a", "text-link");
        repoLink.href = project.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.innerHTML = GITHUB_SVG;
        repoLink.appendChild(el("span", "", "Repository"));
        links.appendChild(repoLink);
      }

      if (hasDemo) {
        const demoLink = el("a", "text-link");
        demoLink.href = project.demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.innerHTML = EXTERNAL_LINK_SVG;
        demoLink.appendChild(el("span", "", project.demoLabel || "Live App"));
        links.appendChild(demoLink);
      }

      if (!hasRepo && !hasDemo && project.statusLabel) {
        links.appendChild(el("span", "project-status", project.statusLabel));
      }

      body.appendChild(links);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid || !Array.isArray(data.skills)) return;

    grid.textContent = "";
    data.skills.forEach((pillar) => {
      const col = el("div", "skill-column");
      col.appendChild(el("h3", "skill-domain", pillar.domain));

      if (Array.isArray(pillar.items)) {
        const list = el("ul", "skill-tags");
        pillar.items.forEach((item) => {
          list.appendChild(el("li", "tag", item));
        });
        col.appendChild(list);
      }

      grid.appendChild(col);
    });
  }

  function renderBackground() {
    const timeline = document.getElementById("background-timeline");
    if (!timeline || !Array.isArray(data.background)) return;

    timeline.textContent = "";
    data.background.forEach((entry) => {
      const li = el("li", "timeline-item");
      li.appendChild(el("div", "timeline-period", entry.period));

      const content = el("div", "timeline-content");
      content.appendChild(el("h3", "timeline-title", entry.title));

      const orgText = entry.location ? `${entry.organization} · ${entry.location}` : entry.organization;
      content.appendChild(el("p", "timeline-org", orgText));
      content.appendChild(el("p", "timeline-details", entry.details));

      li.appendChild(content);
      timeline.appendChild(li);
    });
  }

  function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      const meta = document.getElementById("meta-theme-color");
      if (meta) meta.setAttribute("content", theme === "dark" ? "#0D1117" : "#F8F9FA");
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      try {
        localStorage.setItem("portfolio-theme", theme);
      } catch (e) {}
    }

    const current = document.documentElement.getAttribute("data-theme") || "light";
    btn.setAttribute("aria-label", current === "dark" ? "Switch to light theme" : "Switch to dark theme");

    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  function setupNavigation() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const nav = document.getElementById("primary-nav");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    function closeMenu() {
      if (!nav || !toggle) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });

      document.addEventListener("click", (event) => {
        if (nav.classList.contains("is-open") && !nav.contains(event.target) && !toggle.contains(event.target)) {
          closeMenu();
        }
      });
    }

    if ("IntersectionObserver" in window) {
      const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-30% 0px -55% 0px" }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  renderProfile();
  renderProjects();
  renderSkills();
  renderBackground();
  setupThemeToggle();
  setupNavigation();
})();
