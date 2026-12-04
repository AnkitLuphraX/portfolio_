/**
 * Portfolio Interactive Runtime v2.1
 * Renders all sections from window.PORTFOLIO_DATA with GitHub sync,
 * interactive CLI terminal, cursor spotlight, scroll-spy, search, and accent presets.
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found. Check data/portfolio.js.");
    return;
  }

  let activeFilter = "All";
  let searchQuery = "";
  let cmdSelectedIndex = 0;
  let filteredCommands = [];
  const terminalHistory = [];
  let terminalHistoryIdx = -1;

  /* ------------------------------------------------------------------------
     DOM Helpers
     ------------------------------------------------------------------------ */
  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (val === undefined || val === null) continue;
      if (key === "className") {
        node.className = val;
      } else if (key === "text") {
        node.textContent = val;
      } else if (key.startsWith("on") && typeof val === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), val);
      } else {
        node.setAttribute(key, val);
      }
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child === null || child === undefined) continue;
      node.appendChild(
        typeof child === "string" ? document.createTextNode(child) : child
      );
    }
    return node;
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  /* ------------------------------------------------------------------------
     Toast Notification & Clipboard
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  async function copyText(value, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      showToast(`Copied ${label}: ${value}`);
    } catch {
      showToast(`Copy failed — ${value}`);
    }
  }

  /* ------------------------------------------------------------------------
     Accent Theme Switcher
     ------------------------------------------------------------------------ */
  const VALID_ACCENTS = ["emerald", "cyan", "amber", "mono"];

  function setAccent(accent, announce = false) {
    const chosen = VALID_ACCENTS.includes(accent) ? accent : "emerald";
    document.documentElement.setAttribute("data-accent", chosen);
    try {
      localStorage.setItem("portfolio_accent", chosen);
    } catch {
      // Ignore storage restrictions
    }
    $$("[data-accent-btn]").forEach((btn) => {
      btn.classList.toggle(
        "is-active",
        btn.getAttribute("data-accent-btn") === chosen
      );
    });
    if (announce) showToast(`Accent theme: ${chosen.toUpperCase()}`);
  }

  function initAccentSwitcher() {
    let saved = "emerald";
    try {
      saved = localStorage.getItem("portfolio_accent") || "emerald";
    } catch {
      saved = "emerald";
    }
    setAccent(saved, false);
    $$("[data-accent-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setAccent(btn.getAttribute("data-accent-btn"), true);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Cursor Spotlight & Scroll-Spy
     ------------------------------------------------------------------------ */
  function initSpotlight() {
    document.addEventListener("mousemove", (e) => {
      const box = e.target.closest(".tech-box--interactive");
      if (!box) return;
      const rect = box.getBoundingClientRect();
      box.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      box.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  }

  function initScrollSpy() {
    const links = $$(".nav__link[data-section]");
    if (!links.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((l) => {
              l.classList.toggle(
                "is-active",
                l.getAttribute("data-section") === id
              );
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    links.forEach((l) => {
      const section = document.getElementById(l.getAttribute("data-section"));
      if (section) observer.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     Render Hero & Specs
     ------------------------------------------------------------------------ */
  function openResume() {
    const url = data.profile.resumeUrl;
    if (url) {
      window.open(url, "_blank", "noopener");
    } else {
      showToast("Opening print-ready PDF resume view...");
      window.print();
    }
  }

  function renderProfile() {
    const { profile, contact } = data;

    $("#brand-handle").textContent = profile.systemTag || profile.handle;
    $("#hero-status").textContent = `● ${profile.availability.label}`;
    $("#hero-title").textContent = profile.headline;
    $("#hero-role").textContent = `// ${profile.handle} — ${profile.role}`;
    $("#hero-bio").textContent = profile.bio;

    const heroGithub = $("#hero-github-link");
    heroGithub.href = contact.github.url;

    $("#hero-copy-email").addEventListener("click", () => {
      copyText(contact.email, "Email");
    });

    $("#hero-resume-btn").addEventListener("click", openResume);

    const specList = $("#spec-list");
    specList.innerHTML = "";
    profile.specs.forEach((spec) => {
      specList.appendChild(
        el("li", { className: "spec-row" }, [
          el("span", { className: "spec-row__key", text: spec.key }),
          el("span", { className: "spec-row__val", text: spec.value }),
        ])
      );
    });

    const quickLinks = $("#quick-links");
    quickLinks.innerHTML = "";
    const channels = [
      { label: "Email", href: `mailto:${contact.email}`, external: false },
      { label: "GitHub ↗", href: contact.github.url, external: true },
      { label: "LinkedIn ↗", href: contact.linkedin.url, external: true },
    ];
    channels.forEach((ch) => {
      quickLinks.appendChild(
        el("a", {
          className: "quick-link",
          href: ch.href,
          text: ch.label,
          ...(ch.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {}),
        })
      );
    });

    $("#footer-copy").textContent = `© ${new Date().getFullYear()} ${
      profile.handle
    } — Classic Dark Box System`;
  }

  /* ------------------------------------------------------------------------
     Interactive Mini Terminal
     ------------------------------------------------------------------------ */
  function appendTermLine(text, variant = "") {
    const out = $("#terminal-output");
    if (!out) return;
    out.appendChild(
      el("p", {
        className: `terminal-line${variant ? ` terminal-line--${variant}` : ""}`,
        text,
      })
    );
    out.scrollTop = out.scrollHeight;
  }

  function runTerminalCommand(rawCmd) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    terminalHistory.unshift(trimmed);
    terminalHistoryIdx = -1;
    appendTermLine(`ankit@sys:~$ ${trimmed}`, "cmd");

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ").toLowerCase();

    if (cmd === "help") {
      appendTermLine(
        "Available commands:\n" +
          "  whoami        — Profile summary\n" +
          "  ls stack      — Core tech categories\n" +
          "  ls projects   — Shipped projects list\n" +
          "  ls upcoming   — Upcoming pipeline\n" +
          "  ls exp        — Experience & milestones\n" +
          "  contact       — Email, GitHub, LinkedIn\n" +
          "  copy email    — Copy email to clipboard\n" +
          "  theme <mode>  — emerald | cyan | amber | mono\n" +
          "  open github   — Launch GitHub profile\n" +
          "  clear         — Clear terminal output",
        "accent"
      );
    } else if (cmd === "whoami") {
      appendTermLine(
        `${data.profile.handle} — ${data.profile.role}\n${data.profile.location} | ${data.profile.availability.label}`
      );
    } else if (cmd === "ls") {
      if (arg === "projects" || arg === "prj") {
        data.projects.forEach((p) =>
          appendTermLine(`[${p.id}] ${p.title} (${p.category}, ${p.year})`)
        );
      } else if (arg === "upcoming" || arg === "upc") {
        data.upcomingProjects.forEach((u) =>
          appendTermLine(
            `[${u.id}] ${u.title} — ${u.status} (${u.progress}%, ETA ${u.eta})`
          )
        );
      } else if (arg === "stack") {
        data.stack.forEach((s) =>
          appendTermLine(`[${s.id}] ${s.category}: ${s.items.join(", ")}`)
        );
      } else if (arg === "exp" || arg === "experience") {
        (data.experience || []).forEach((e) =>
          appendTermLine(`[${e.id}] ${e.period} — ${e.title} (${e.org})`)
        );
      } else {
        appendTermLine(
          "Usage: ls <projects | upcoming | stack | exp>"
        );
      }
    } else if (cmd === "contact") {
      appendTermLine(
        `Email:    ${data.contact.email}\nGitHub:   ${data.contact.github.url}\nLinkedIn: ${data.contact.linkedin.url}`
      );
    } else if (cmd === "copy" && arg === "email") {
      copyText(data.contact.email, "Email");
      appendTermLine(`Copied ${data.contact.email} to clipboard.`, "accent");
    } else if (cmd === "theme") {
      if (VALID_ACCENTS.includes(arg)) {
        setAccent(arg, true);
        appendTermLine(`Accent switched to "${arg}".`, "accent");
      } else {
        appendTermLine(`Choose theme: ${VALID_ACCENTS.join(" | ")}`);
      }
    } else if (cmd === "open" && arg === "github") {
      window.open(data.contact.github.url, "_blank", "noopener");
      appendTermLine("Opening GitHub profile...");
    } else if (cmd === "open" && arg === "linkedin") {
      window.open(data.contact.linkedin.url, "_blank", "noopener");
      appendTermLine("Opening LinkedIn profile...");
    } else if (cmd === "clear") {
      $("#terminal-output").innerHTML = "";
    } else {
      appendTermLine(`Command not found: "${trimmed}". Type "help".`);
    }
  }

  function initTerminal() {
    const input = $("#terminal-input");
    const chips = $("#terminal-chips");
    if (!input || !chips) return;

    appendTermLine(
      `${data.profile.systemTag} initialized. Type "help" to inspect.`,
      "accent"
    );

    const quickCommands = [
      "help",
      "whoami",
      "ls projects",
      "ls upcoming",
      "contact",
      "clear",
    ];
    chips.innerHTML = "";
    quickCommands.forEach((cmd) => {
      chips.appendChild(
        el("button", {
          type: "button",
          className: "terminal-chip",
          text: cmd,
          onClick: () => runTerminalCommand(cmd),
        })
      );
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runTerminalCommand(input.value);
        input.value = "";
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (terminalHistory.length) {
          terminalHistoryIdx = Math.min(
            terminalHistoryIdx + 1,
            terminalHistory.length - 1
          );
          input.value = terminalHistory[terminalHistoryIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (terminalHistoryIdx > 0) {
          terminalHistoryIdx -= 1;
          input.value = terminalHistory[terminalHistoryIdx];
        } else {
          terminalHistoryIdx = -1;
          input.value = "";
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Live GitHub Telemetry & Public Repos Sync
     ------------------------------------------------------------------------ */
  function renderGitHubBox(statusLabel, stats, repos) {
    const statusEl = $("#gh-sync-status");
    const statsRow = $("#gh-stats-row");
    const repoList = $("#gh-repo-list");
    if (!statusEl || !statsRow || !repoList) return;

    statusEl.textContent = statusLabel;
    statsRow.innerHTML = "";
    stats.forEach((st) => {
      statsRow.appendChild(
        el("div", { className: "gh-stat" }, [
          el("span", { className: "gh-stat__val", text: String(st.val) }),
          el("span", { className: "gh-stat__label", text: st.label }),
        ])
      );
    });

    repoList.innerHTML = "";
    if (!repos.length) {
      repoList.appendChild(
        el("a", {
          className: "gh-repo-item",
          href: data.contact.github.url,
          target: "_blank",
          rel: "noopener noreferrer",
        }, [
          el("span", {
            className: "gh-repo-item__name",
            text: `View repositories on ${data.contact.github.label}`,
          }),
          el("span", { className: "gh-repo-item__meta", text: "GitHub ↗" }),
        ])
      );
      return;
    }

    repos.forEach((repo) => {
      repoList.appendChild(
        el(
          "a",
          {
            className: "gh-repo-item",
            href: repo.html_url,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          [
            el("span", { className: "gh-repo-item__name", text: repo.name }),
            el("span", {
              className: "gh-repo-item__meta",
              text: `${repo.language || "Code"} • ★ ${repo.stargazers_count}`,
            }),
          ]
        )
      );
    });
  }

  async function initGitHubSync() {
    const cfg = data.githubSync;
    if (!cfg || !cfg.enabled || !cfg.username) {
      renderGitHubBox(
        "LOCAL CONFIG",
        [
          { val: data.projects.length, label: "Projects" },
          { val: data.upcomingProjects.length, label: "Upcoming" },
          { val: data.stack.length, label: "Stack Groups" },
        ],
        []
      );
      return;
    }

    const cacheKey = `gh_sync_${cfg.username}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < 10 * 60 * 1000) {
          renderGitHubBox("LIVE // CACHED", parsed.stats, parsed.repos);
          return;
        }
      }
    } catch {
      // Ignore storage access issues
    }

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(cfg.username)}`),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(
            cfg.username
          )}/repos?sort=updated&per_page=${cfg.maxRepos || 4}`
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error("GitHub API unavailable");
      }

      const user = await userRes.json();
      const repos = await reposRes.json();
      const totalStars = Array.isArray(repos)
        ? repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0)
        : 0;

      const stats = [
        { val: user.public_repos ?? "—", label: "Public Repos" },
        { val: user.followers ?? "—", label: "Followers" },
        { val: totalStars, label: "Recent Stars" },
      ];
      const topRepos = Array.isArray(repos)
        ? repos.slice(0, cfg.maxRepos || 4)
        : [];

      renderGitHubBox("LIVE // SYNCED", stats, topRepos);

      try {
        sessionStorage.setItem(
          cacheKey,
          JSON.stringify({ ts: Date.now(), stats, repos: topRepos })
        );
      } catch {
        // Ignore storage quota
      }
    } catch {
      renderGitHubBox(
        "OFFLINE FALLBACK",
        [
          { val: data.projects.length, label: "Projects" },
          { val: data.upcomingProjects.length, label: "Upcoming" },
          { val: data.stack.length, label: "Stack" },
        ],
        []
      );
    }
  }

  /* ------------------------------------------------------------------------
     Render Tech Stack
     ------------------------------------------------------------------------ */
  function renderStack() {
    const grid = $("#stack-grid");
    grid.innerHTML = "";

    data.stack.forEach((group) => {
      grid.appendChild(
        el("article", { className: "tech-box tech-box--interactive stack-box" }, [
          el("div", { className: "stack-box__top" }, [
            el("span", { text: group.id }),
            el("span", { text: `${group.items.length} ITEMS` }),
          ]),
          el("h3", { className: "stack-box__title", text: group.category }),
          el(
            "ul",
            { className: "stack-box__list" },
            group.items.map((item) =>
              el("li", { className: "stack-box__item", text: item })
            )
          ),
        ])
      );
    });
  }

  /* ------------------------------------------------------------------------
     Render Projects, Category Filters & Keyword Search
     ------------------------------------------------------------------------ */
  function renderFilters() {
    const container = $("#project-filters");
    container.innerHTML = "";
    const categories = [
      "All",
      ...new Set(data.projects.map((project) => project.category)),
    ];

    categories.forEach((category) => {
      const btn = el("button", {
        type: "button",
        className: `filter-btn${category === activeFilter ? " is-active" : ""}`,
        text: category,
        onClick: () => {
          activeFilter = category;
          renderFilters();
          renderProjects();
        },
      });
      container.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    grid.innerHTML = "";
    const q = searchQuery.trim().toLowerCase();

    const visible = data.projects.filter((p) => {
      const matchesCat = activeFilter === "All" || p.category === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        p.id,
        p.title,
        p.category,
        p.shortDesc,
        ...(p.tech || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (!visible.length) {
      grid.appendChild(
        el("div", { className: "tech-box" }, [
          el("p", {
            className: "mono",
            style: "margin:0;color:var(--text-muted);font-size:13px;",
            text: "No projects match the current filter or search query.",
          }),
        ])
      );
      return;
    }

    visible.forEach((project) => {
      const links = [
        el("a", {
          className: "card-link",
          href: project.githubUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "GitHub ↗",
          onClick: (e) => e.stopPropagation(),
        }),
      ];

      if (project.liveUrl) {
        links.push(
          el("a", {
            className: "card-link",
            href: project.liveUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Live ↗",
            onClick: (e) => e.stopPropagation(),
          })
        );
      }

      const badges = [
        el("span", { className: "badge badge--shipped", text: project.status }),
      ];
      if (project.isPlaceholder) {
        badges.push(
          el("span", { className: "badge badge--sample", text: "SAMPLE" })
        );
      }

      const card = el(
        "article",
        {
          className: "tech-box tech-box--interactive project-card",
          tabindex: "0",
          role: "button",
          "aria-label": `Inspect ${project.title}`,
          onClick: () => openProjectModal(project),
          onKeydown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openProjectModal(project);
            }
          },
        },
        [
          el("div", {}, [
            el("div", { className: "project-card__meta" }, [
              el("span", {
                className: "project-card__id-group",
                text: `${project.id} // ${project.category} // ${project.year}`,
              }),
              el("span", { className: "link-group" }, badges),
            ]),
            el("h3", { className: "project-card__title", text: project.title }),
            el("p", {
              className: "project-card__desc",
              text: project.shortDesc,
            }),
          ]),
          el("div", { className: "project-card__footer" }, [
            el(
              "div",
              { className: "tag-list" },
              project.tech.map((t) => el("span", { className: "tag", text: t }))
            ),
            el("div", { className: "project-card__links" }, [
              el("div", { className: "link-group" }, links),
              el("span", {
                className: "inspect-hint",
                text: "Click to inspect →",
              }),
            ]),
          ]),
        ]
      );

      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     Render Upcoming Projects Pipeline
     ------------------------------------------------------------------------ */
  function renderUpcoming() {
    const grid = $("#upcoming-grid");
    grid.innerHTML = "";

    data.upcomingProjects.forEach((item) => {
      const badgeClass =
        item.status === "IN DEVELOPMENT"
          ? "badge badge--dev"
          : item.status === "PROTOTYPING"
          ? "badge badge--proto"
          : "badge";

      const progressFill = el("div", { className: "progress-fill" });
      progressFill.style.width = `${Math.max(0, Math.min(100, item.progress))}%`;

      grid.appendChild(
        el("article", { className: "tech-box tech-box--interactive upcoming-card" }, [
          el("div", {}, [
            el("div", { className: "project-card__meta" }, [
              el("span", { text: `${item.id} // ETA ${item.eta}` }),
              el("span", { className: badgeClass, text: item.status }),
            ]),
            el("h3", { className: "project-card__title", text: item.title }),
            el("p", {
              className: "project-card__desc",
              text: item.description,
            }),
          ]),
          el("div", { className: "project-card__footer" }, [
            el("div", { className: "progress-wrap" }, [
              el("div", { className: "progress-meta" }, [
                el("span", { text: "BUILD PROGRESS" }),
                el("span", { text: `${item.progress}%` }),
              ]),
              el("div", { className: "progress-track" }, progressFill),
            ]),
            el(
              "div",
              { className: "tag-list" },
              item.plannedStack.map((t) =>
                el("span", { className: "tag", text: t })
              )
            ),
            el("div", { className: "project-card__links" }, [
              el("a", {
                className: "card-link",
                href: item.githubUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                text: "GitHub Watch ↗",
              }),
              item.isPlaceholder
                ? el("span", { className: "badge badge--sample", text: "SAMPLE" })
                : null,
            ]),
          ]),
        ])
      );
    });
  }

  /* ------------------------------------------------------------------------
     Render Experience & Milestones
     ------------------------------------------------------------------------ */
  function renderExperience() {
    const grid = $("#experience-grid");
    if (!grid) return;
    grid.innerHTML = "";

    (data.experience || []).forEach((item) => {
      const badges = [el("span", { className: "badge", text: item.type })];
      if (item.isPlaceholder) {
        badges.push(
          el("span", { className: "badge badge--sample", text: "SAMPLE" })
        );
      }

      grid.appendChild(
        el("article", { className: "tech-box tech-box--interactive exp-card" }, [
          el("div", {}, [
            el("div", { className: "project-card__meta" }, [
              el("span", { text: `${item.id} // ${item.period}` }),
              el("span", { className: "link-group" }, badges),
            ]),
            el("h3", { className: "project-card__title", text: item.title }),
            el("p", { className: "exp-card__org", text: item.org }),
            el("p", { className: "project-card__desc", text: item.summary }),
          ]),
          el(
            "div",
            {
              className: "tag-list",
              style: "padding-top:12px;border-top:1px solid var(--border);",
            },
            (item.tags || []).map((t) =>
              el("span", { className: "tag", text: t })
            )
          ),
        ])
      );
    });
  }

  /* ------------------------------------------------------------------------
     Render Contact Channels & Direct Web / Mailto Dispatch Form
     ------------------------------------------------------------------------ */
  function renderContact() {
    const { contact } = data;
    const container = $("#contact-channels");
    container.innerHTML = "";

    const rows = [
      {
        label: "Email",
        value: contact.email,
        actions: [
          el("button", {
            type: "button",
            className: "card-link",
            text: "Copy",
            onClick: () => copyText(contact.email, "Email"),
          }),
          el("a", {
            className: "card-link",
            href: `mailto:${contact.email}`,
            text: "Mail ↗",
          }),
        ],
      },
      {
        label: "GitHub",
        value: contact.github.label,
        actions: [
          el("a", {
            className: "card-link",
            href: contact.github.url,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Open Profile ↗",
          }),
        ],
      },
      {
        label: contact.linkedin.isPlaceholder
          ? "LinkedIn (Update in data/portfolio.js)"
          : "LinkedIn",
        value: contact.linkedin.label,
        actions: [
          el("a", {
            className: "card-link",
            href: contact.linkedin.url,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Open Profile ↗",
          }),
        ],
      },
    ];

    rows.forEach((row) => {
      container.appendChild(
        el("div", { className: "tech-box tech-box--interactive channel-box" }, [
          el("div", { className: "channel-box__info" }, [
            el("span", { className: "channel-box__label", text: row.label }),
            el("span", { className: "channel-box__val", text: row.value }),
          ]),
          el("div", { className: "channel-box__actions" }, row.actions),
        ])
      );
    });

    const formCfg = contact.form || {};
    const hasWorker = Boolean(formCfg.workerEndpoint);
    const hasWebEndpoint = Boolean(
      hasWorker || formCfg.web3formsAccessKey || formCfg.formspreeEndpoint
    );

    const badgeEl = $("#form-mode-badge");
    const hintEl = $("#form-mode-hint");
    if (hasWorker) {
      badgeEl.textContent = "API // AUTO-REPLY ON";
      badgeEl.style.color = "var(--accent)";
      hintEl.textContent = "Instant Gmail alert + automated confirmation email.";
    } else if (hasWebEndpoint) {
      badgeEl.textContent = "HTTPS // DIRECT API";
      badgeEl.style.color = "var(--accent)";
      hintEl.textContent = "Direct on-page delivery enabled.";
    }

    const form = $("#contact-form");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#sender-name").value.trim();
      const senderEmail = $("#sender-email").value.trim();
      const subject = $("#sender-subject").value.trim();
      const message = $("#sender-message").value.trim();
      const honeypot = ($("#sender-website")?.value || "").trim();

      if (!name || !subject || !message || (hasWorker && !senderEmail)) {
        showToast("Please fill in your name, email, subject, and message.");
        return;
      }

      if (
        senderEmail &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)
      ) {
        showToast("Please enter a valid email address.");
        return;
      }

      if (hasWebEndpoint) {
        const submitBtn = $("#form-submit-btn");
        submitBtn.disabled = true;
        submitBtn.textContent = "Dispatching...";

        try {
          let res;
          if (hasWorker) {
            res = await fetch(formCfg.workerEndpoint, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                name,
                email: senderEmail,
                subject,
                message,
                website: honeypot,
              }),
            });
          } else if (formCfg.web3formsAccessKey) {
            res = await fetch("https://api.web3forms.com/submit", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                access_key: formCfg.web3formsAccessKey,
                name,
                email: senderEmail || "not-provided@portfolio.local",
                subject: `[Portfolio] ${subject}`,
                message,
              }),
            });
          } else {
            res = await fetch(formCfg.formspreeEndpoint, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify({
                name,
                email: senderEmail,
                subject,
                message,
              }),
            });
          }

          if (!res.ok) throw new Error("Submit failed");
          form.reset();
          showToast(
            hasWorker
              ? "Sent! Check your inbox for an auto-reply confirmation."
              : "Message delivered! Thank you for reaching out."
          );
        } catch {
          showToast("Direct send failed — launching email client fallback...");
          const mailtoUrl = `mailto:${encodeURIComponent(
            contact.email
          )}?subject=${encodeURIComponent(
            `[Portfolio] ${subject}`
          )}&body=${encodeURIComponent(
            `Hi ${data.profile.name},\n\nFrom: ${name}${
              senderEmail ? ` (${senderEmail})` : ""
            }\n\n${message}`
          )}`;
          window.location.href = mailtoUrl;
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message ↗";
        }
        return;
      }

      const mailtoUrl = `mailto:${encodeURIComponent(
        contact.email
      )}?subject=${encodeURIComponent(
        `[Portfolio] ${subject}`
      )}&body=${encodeURIComponent(
        `Hi ${data.profile.name},\n\nFrom: ${name}${
          senderEmail ? ` (${senderEmail})` : ""
        }\n\n${message}`
      )}`;

      window.location.href = mailtoUrl;
      showToast("Opening your default email client...");
    });
  }

  /* ------------------------------------------------------------------------
     Project Detail Modal
     ------------------------------------------------------------------------ */
  function openProjectModal(project) {
    const modal = $("#project-modal");
    $("#modal-meta").textContent = `${project.id} // ${project.category} // ${project.year}`;
    $("#modal-title").textContent = project.title;
    $("#modal-desc").textContent = project.fullDesc || project.shortDesc;

    const highlights = $("#modal-highlights");
    highlights.innerHTML = "";
    (project.highlights || []).forEach((item) => {
      highlights.appendChild(el("li", { text: item }));
    });

    const tags = $("#modal-tags");
    tags.innerHTML = "";
    project.tech.forEach((t) => {
      tags.appendChild(el("span", { className: "tag", text: t }));
    });

    const links = $("#modal-links");
    links.innerHTML = "";
    links.appendChild(
      el("a", {
        className: "btn btn--primary",
        href: project.githubUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        text: "View on GitHub ↗",
      })
    );
    if (project.liveUrl) {
      links.appendChild(
        el("a", {
          className: "btn",
          href: project.liveUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          text: "Open Live Demo ↗",
        })
      );
    }

    modal.classList.add("is-open");
    $("#close-modal-btn").focus();
  }

  function closeProjectModal() {
    $("#project-modal").classList.remove("is-open");
  }

  /* ------------------------------------------------------------------------
     Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  function buildCommands() {
    const { contact } = data;
    const base = [
      {
        label: "Jump to Core Stack",
        hint: "#stack",
        run: () => (window.location.hash = "#stack"),
      },
      {
        label: "Jump to Featured Projects",
        hint: "#projects",
        run: () => (window.location.hash = "#projects"),
      },
      {
        label: "Jump to Upcoming Projects",
        hint: "#upcoming",
        run: () => (window.location.hash = "#upcoming"),
      },
      {
        label: "Jump to Experience & Milestones",
        hint: "#experience",
        run: () => (window.location.hash = "#experience"),
      },
      {
        label: "Jump to Contact & Links",
        hint: "#contact",
        run: () => (window.location.hash = "#contact"),
      },
      {
        label: `Copy Email (${contact.email})`,
        hint: "Clipboard",
        run: () => copyText(contact.email, "Email"),
      },
      {
        label: "Open / Export Resume PDF",
        hint: "Print / PDF",
        run: openResume,
      },
      {
        label: "Open GitHub Profile",
        hint: "External",
        run: () => window.open(contact.github.url, "_blank", "noopener"),
      },
      {
        label: "Open LinkedIn Profile",
        hint: "External",
        run: () => window.open(contact.linkedin.url, "_blank", "noopener"),
      },
      ...VALID_ACCENTS.map((mode) => ({
        label: `Theme: Switch Accent to ${mode.toUpperCase()}`,
        hint: "Appearance",
        run: () => setAccent(mode, true),
      })),
    ];

    const projectCommands = data.projects.map((p) => ({
      label: `Inspect: ${p.title}`,
      hint: p.id,
      run: () => openProjectModal(p),
    }));

    return [...base, ...projectCommands];
  }

  function renderCommandList(query = "") {
    const list = $("#cmd-list");
    list.innerHTML = "";
    const all = buildCommands();
    const q = query.trim().toLowerCase();
    filteredCommands = q
      ? all.filter(
          (c) =>
            c.label.toLowerCase().includes(q) ||
            c.hint.toLowerCase().includes(q)
        )
      : all;

    if (cmdSelectedIndex >= filteredCommands.length) {
      cmdSelectedIndex = 0;
    }

    if (filteredCommands.length === 0) {
      list.appendChild(
        el("li", {
          className: "cmd-item",
          text: "No matching commands found.",
        })
      );
      return;
    }

    filteredCommands.forEach((cmd, idx) => {
      list.appendChild(
        el(
          "li",
          {
            className: `cmd-item${idx === cmdSelectedIndex ? " is-selected" : ""}`,
            onClick: () => {
              closeCmdPalette();
              cmd.run();
            },
          },
          [
            el("span", { text: cmd.label }),
            el("span", { className: "cmd-item__hint", text: cmd.hint }),
          ]
        )
      );
    });
  }

  function openCmdPalette() {
    const overlay = $("#cmd-palette");
    const input = $("#cmd-input");
    cmdSelectedIndex = 0;
    input.value = "";
    renderCommandList("");
    overlay.classList.add("is-open");
    input.focus();
  }

  function closeCmdPalette() {
    $("#cmd-palette").classList.remove("is-open");
  }

  /* ------------------------------------------------------------------------
     Live IST Clock & Global Listeners
     ------------------------------------------------------------------------ */
  function startClock() {
    const clockEl = $("#live-clock");
    if (!clockEl) return;

    const update = () => {
      try {
        clockEl.textContent = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
      } catch {
        clockEl.textContent = new Date().toTimeString().slice(0, 8);
      }
    };

    update();
    setInterval(update, 1000);
  }

  function bindEvents() {
    const searchInput = $("#project-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProjects();
      });
    }

    $("#close-modal-btn").addEventListener("click", closeProjectModal);
    $("#project-modal").addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeProjectModal();
    });

    $("#open-cmd-btn").addEventListener("click", openCmdPalette);
    $("#cmd-palette").addEventListener("click", (e) => {
      if (e.target.id === "cmd-palette") closeCmdPalette();
    });

    $("#cmd-input").addEventListener("input", (e) => {
      cmdSelectedIndex = 0;
      renderCommandList(e.target.value);
    });

    $("#cmd-input").addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filteredCommands.length) {
          cmdSelectedIndex = (cmdSelectedIndex + 1) % filteredCommands.length;
          renderCommandList(e.target.value);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filteredCommands.length) {
          cmdSelectedIndex =
            (cmdSelectedIndex - 1 + filteredCommands.length) %
            filteredCommands.length;
          renderCommandList(e.target.value);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const selected = filteredCommands[cmdSelectedIndex];
        if (selected) {
          closeCmdPalette();
          selected.run();
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const isOpen = $("#cmd-palette").classList.contains("is-open");
        isOpen ? closeCmdPalette() : openCmdPalette();
      } else if (e.key === "Escape") {
        closeCmdPalette();
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    initAccentSwitcher();
    initSpotlight();
    renderProfile();
    initTerminal();
    initGitHubSync();
    renderStack();
    renderFilters();
    renderProjects();
    renderUpcoming();
    renderExperience();
    renderContact();
    startClock();
    bindEvents();
    initScrollSpy();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
