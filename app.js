/**
 * Portfolio Application Script
 * Hydrates content from window.PORTFOLIO_DATA and manages accessible interactions.
 */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  /* 1. Hero & About */
  function renderHeroAndAbout() {
    const highlightsEl = document.getElementById("hero-highlights");
    if (highlightsEl && Array.isArray(data.profile.highlights)) {
      highlightsEl.innerHTML = "";
      data.profile.highlights.forEach((item) => {
        const wrapper = createEl("div", "metric-item");
        wrapper.appendChild(createEl("dt", "", item.value));
        wrapper.appendChild(createEl("dd", "", item.label));
        highlightsEl.appendChild(wrapper);
      });
    }

    const aboutEl = document.getElementById("about-paragraphs");
    if (aboutEl && Array.isArray(data.about.paragraphs)) {
      aboutEl.innerHTML = "";
      data.about.paragraphs.forEach((pText) => {
        aboutEl.appendChild(createEl("p", "", pText));
      });
    }
  }

  /* 2. Research Pillars */
  function renderResearch() {
    const grid = document.getElementById("research-grid");
    if (!grid || !Array.isArray(data.researchPillars)) return;

    grid.innerHTML = "";
    data.researchPillars.forEach((pillar) => {
      const card = createEl("article", "research-card");

      const top = createEl("div", "research-card-top");
      top.appendChild(createEl("span", "research-tag", pillar.tag));
      top.appendChild(createEl("span", "research-num", pillar.index));
      card.appendChild(top);

      card.appendChild(createEl("h3", "research-title", pillar.title));

      const dl = createEl("dl", "research-dl");
      const rows = [
        ["Problem", pillar.problem],
        ["Approach", pillar.approach],
        ["Contribution", pillar.contribution]
      ];
      rows.forEach(([label, value]) => {
        const row = createEl("div");
        row.appendChild(createEl("dt", "", label));
        row.appendChild(createEl("dd", "", value));
        dl.appendChild(row);
      });
      card.appendChild(dl);

      card.appendChild(createEl("p", "research-refs", pillar.references));
      grid.appendChild(card);
    });
  }

  /* 3. Publications Filter & Search */
  let activePubFilter = "all";
  let pubSearchQuery = "";

  function renderPublications() {
    const list = document.getElementById("publications-list");
    if (!list || !Array.isArray(data.publications)) return;

    const allCount = data.publications.length;
    const journalCount = data.publications.filter((p) => p.type === "journal").length;
    const confCount = data.publications.filter((p) => p.type === "conference").length;

    const countAllEl = document.getElementById("count-all");
    const countJournalEl = document.getElementById("count-journal");
    const countConfEl = document.getElementById("count-conference");
    if (countAllEl) countAllEl.textContent = String(allCount);
    if (countJournalEl) countJournalEl.textContent = String(journalCount);
    if (countConfEl) countConfEl.textContent = String(confCount);

    const q = pubSearchQuery.trim().toLowerCase();
    const filtered = data.publications.filter((pub) => {
      const matchesType = activePubFilter === "all" || pub.type === activePubFilter;
      if (!matchesType) return false;
      if (!q) return true;
      const haystack = `${pub.title} ${pub.authors} ${pub.venue} ${pub.year}`.toLowerCase();
      return haystack.includes(q);
    });

    list.innerHTML = "";
    if (filtered.length === 0) {
      const empty = createEl(
        "li",
        "pub-empty",
        "No publications match the current filter or search term."
      );
      list.appendChild(empty);
      return;
    }

    filtered.forEach((pub) => {
      const item = createEl("li", "pub-item");

      const metaCol = createEl("div", "pub-meta-col");
      metaCol.appendChild(createEl("span", "pub-year", pub.year));
      metaCol.appendChild(
        createEl(
          "span",
          "pub-type-badge",
          pub.type === "journal" ? "Journal / Chapter" : "Conference"
        )
      );
      item.appendChild(metaCol);

      const contentCol = createEl("div", "pub-content-col");
      contentCol.appendChild(createEl("h3", "pub-title", pub.title));
      contentCol.appendChild(createEl("p", "pub-authors", pub.authors));
      contentCol.appendChild(createEl("p", "pub-venue", pub.venue));
      item.appendChild(contentCol);

      list.appendChild(item);
    });
  }

  function setupPublicationControls() {
    const tabs = document.querySelectorAll(".filter-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        activePubFilter = tab.getAttribute("data-filter") || "all";
        renderPublications();
      });
    });

    const searchInput = document.getElementById("pub-search");
    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        pubSearchQuery = event.target.value || "";
        renderPublications();
      });
    }
  }

  /* 4. Expertise & Peer Review */
  function renderExpertise() {
    const interestsEl = document.getElementById("academic-interests");
    if (interestsEl && Array.isArray(data.expertise.academicInterests)) {
      interestsEl.innerHTML = "";
      data.expertise.academicInterests.forEach((domain) => {
        const li = createEl("li", "domain-item");
        const dot = createEl("span", "domain-bullet");
        dot.setAttribute("aria-hidden", "true");
        li.appendChild(dot);
        li.appendChild(createEl("span", "", domain));
        interestsEl.appendChild(li);
      });
    }

    const serviceEl = document.getElementById("peer-review-list");
    if (serviceEl && Array.isArray(data.expertise.peerReviewAndService)) {
      serviceEl.innerHTML = "";
      data.expertise.peerReviewAndService.forEach((entry) => {
        const li = createEl("li", "service-item");
        li.appendChild(createEl("span", "service-role", entry.role));
        li.appendChild(createEl("span", "service-venue", entry.venue));
        serviceEl.appendChild(li);
      });
    }
  }

  /* 5. Career, Leadership & Education */
  function renderCareer() {
    const empList = document.getElementById("employment-timeline");
    if (empList && Array.isArray(data.employment)) {
      empList.innerHTML = "";
      data.employment.forEach((item) => {
        const li = createEl("li", "timeline-item");
        li.appendChild(createEl("span", "timeline-period", item.period));
        li.appendChild(createEl("h3", "timeline-title", item.role));
        li.appendChild(createEl("p", "timeline-org", item.institution));
        empList.appendChild(li);
      });
    }

    const leadList = document.getElementById("leadership-timeline");
    if (leadList && Array.isArray(data.leadership)) {
      leadList.innerHTML = "";
      data.leadership.forEach((item) => {
        const li = createEl("li", "timeline-item");
        li.appendChild(createEl("span", "timeline-period", item.period));
        li.appendChild(createEl("h3", "timeline-title", item.title));
        li.appendChild(createEl("p", "timeline-org", item.org));
        leadList.appendChild(li);
      });
    }

    const eduList = document.getElementById("education-list");
    if (eduList && Array.isArray(data.education)) {
      eduList.innerHTML = "";
      data.education.forEach((edu) => {
        const li = createEl("li", "edu-card");
        li.appendChild(createEl("span", "edu-year", edu.year));
        li.appendChild(createEl("h3", "edu-degree", edu.degree));
        li.appendChild(createEl("p", "edu-field", edu.field));
        li.appendChild(createEl("p", "edu-inst", edu.institution));
        eduList.appendChild(li);
      });
    }
  }

  function setupCareerTabs() {
    const tabs = Array.from(document.querySelectorAll(".career-tab"));
    const panels = Array.from(document.querySelectorAll(".career-panel"));

    function activateTab(tab) {
      const targetId = tab.getAttribute("aria-controls");
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach((panel) => {
        const isMatch = panel.id === targetId;
        panel.classList.toggle("is-active", isMatch);
        panel.hidden = !isMatch;
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          const next = tabs[(index + 1) % tabs.length];
          next.focus();
          activateTab(next);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          const prev = tabs[(index - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });
  }

  /* 6. Mobile Menu & Copy Email */
  function setupNavigationAndUtilities() {
    const menuToggle = document.querySelector(".menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        mobileMenu.hidden = expanded;
      });

      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileMenu.hidden = true;
        });
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mobileMenu.hidden) {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileMenu.hidden = true;
          menuToggle.focus();
        }
      });
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn && data.profile.email) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(data.profile.email);
          copyBtn.textContent = "Copied";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 2000);
        } catch {
          copyBtn.textContent = "Email above";
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 2000);
        }
      });
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* Initialize */
  renderHeroAndAbout();
  renderResearch();
  renderPublications();
  setupPublicationControls();
  renderExpertise();
  renderCareer();
  setupCareerTabs();
  setupNavigationAndUtilities();
})();
