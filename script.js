/* ==========================================================================
   JC.Net — Script principal
   Renderiza os dados de data.js com segurança, controla navegação, filtros,
   animações de scroll, feed do GitHub (/api/github) e contato (/api/contact).
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE_DATA || {};
  let activeCategory = "Todos";

  // Helper seguro para criar elementos DOM sem innerHTML inseguro
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  // Ícones SVG inline nítidos (sem depender de arquivos PNG externos)
  function createIconSvg(kind) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const paths = {
      whatsapp: [
        "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
      ],
      github: [
        "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        "M9 18c-4.51 2-5-2-7-2"
      ],
      linkedin: [
        "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        "M2 9h4v12H2z"
      ],
      mail: [
        "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
        "m22 6-10 7L2 6"
      ],
      external: [
        "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
        "M15 3h6v6",
        "M10 14 21 3"
      ]
    };

    (paths[kind] || []).forEach(function (d) {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });

    if (kind === "linkedin") {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", "4");
      c.setAttribute("cy", "4");
      c.setAttribute("r", "2");
      svg.appendChild(c);
    }

    return svg;
  }

  // Renderização do Hero e Sobre
  function renderProfile() {
    const setText = function (id, val) {
      const node = document.getElementById(id);
      if (node && val) node.textContent = val;
    };

    setText("hero-name", DATA.firstName);
    setText("hero-nickname", DATA.nickname);
    setText("hero-role", DATA.role);
    setText("hero-tagline", DATA.tagline);

    const avail = document.querySelector("#hero-availability span:last-child");
    if (avail && DATA.availability) avail.textContent = DATA.availability;

    const loc = document.querySelector("#hero-location span");
    if (loc && DATA.location) loc.textContent = DATA.location;

    const avatar = document.getElementById("hero-avatar");
    if (avatar && DATA.avatar) {
      avatar.src = DATA.avatar;
      avatar.alt = DATA.avatarAlt || "Avatar";
    }

    const aboutWrap = document.getElementById("about-paragraphs");
    if (aboutWrap && DATA.about && Array.isArray(DATA.about.paragraphs)) {
      aboutWrap.replaceChildren();
      DATA.about.paragraphs.forEach(function (txt) {
        aboutWrap.appendChild(el("p", "", txt));
      });
    }

    const highlightsWrap = document.getElementById("about-highlights");
    if (highlightsWrap && DATA.about && Array.isArray(DATA.about.highlights)) {
      highlightsWrap.replaceChildren();
      DATA.about.highlights.forEach(function (item) {
        const card = el("div", "highlight-item");
        card.appendChild(el("span", "highlight-label", item.label));
        card.appendChild(el("span", "highlight-value", item.value));
        card.appendChild(el("span", "highlight-detail", item.detail));
        highlightsWrap.appendChild(card);
      });
    }

    const year = new Date().getFullYear();
    setText("footer-copy", "© " + year + " " + (DATA.firstName || "Júlio César") + " — Todos os direitos reservados.");
  }

  // Habilidades
  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid || !Array.isArray(DATA.skills)) return;

    grid.replaceChildren();
    DATA.skills.forEach(function (group) {
      const card = el("article", "card skill-card reveal");
      card.appendChild(el("h3", "", group.title));
      card.appendChild(el("p", "", group.description));

      const tags = el("div", "tag-list");
      (group.items || []).forEach(function (name) {
        tags.appendChild(el("span", "tag", name));
      });
      card.appendChild(tags);
      grid.appendChild(card);
    });
  }

  // Linha do tempo / Currículo
  function renderTimeline() {
    const wrap = document.getElementById("timeline");
    if (!wrap || !Array.isArray(DATA.timeline)) return;

    wrap.replaceChildren();
    DATA.timeline.forEach(function (entry) {
      const item = el("article", "timeline-item");
      item.appendChild(el("span", "timeline-period", entry.period));
      item.appendChild(el("h3", "", entry.title));
      item.appendChild(el("div", "timeline-org", entry.org));
      item.appendChild(el("p", "", entry.description));
      wrap.appendChild(item);
    });
  }

  // Projetos + Filtros
  function getProjectCategories() {
    const set = new Set(["Todos"]);
    (DATA.projects || []).forEach(function (proj) {
      (proj.categories || []).forEach(function (cat) {
        set.add(cat);
      });
    });
    return Array.from(set);
  }

  function renderProjectFilters() {
    const bar = document.getElementById("project-filters");
    if (!bar) return;

    bar.replaceChildren();
    getProjectCategories().forEach(function (cat) {
      const btn = el("button", "filter-btn" + (cat === activeCategory ? " active" : ""), cat);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat === activeCategory));
      btn.addEventListener("click", function () {
        activeCategory = cat;
        renderProjectFilters();
        renderProjects();
      });
      bar.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = document.getElementById("project-grid");
    if (!grid || !Array.isArray(DATA.projects)) return;

    const list = DATA.projects.filter(function (proj) {
      return activeCategory === "Todos" || (proj.categories || []).includes(activeCategory);
    });

    grid.replaceChildren();
    list.forEach(function (proj) {
      const card = el("article", "project-item");

      const top = el("div", "project-top");
      top.appendChild(el("span", "project-status", proj.status || "Projeto"));
      card.appendChild(top);

      card.appendChild(el("h3", "", proj.title));
      card.appendChild(el("p", "", proj.description));

      const tags = el("div", "tag-list");
      (proj.tech || []).forEach(function (t) {
        tags.appendChild(el("span", "tag", t));
      });
      card.appendChild(tags);

      const actions = el("div", "project-actions no-print");
      if (proj.repoUrl) {
        const a = el("a", "project-link");
        a.href = proj.repoUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.appendChild(createIconSvg("github"));
        a.appendChild(el("span", "", "Ver repositório"));
        actions.appendChild(a);
      } else if (proj.fallbackUrl) {
        const a = el("a", "project-link secondary");
        a.href = proj.fallbackUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.appendChild(createIconSvg("github"));
        a.appendChild(el("span", "", "Perfil no GitHub"));
        actions.appendChild(a);
      }

      if (proj.demoUrl) {
        const demo = el("a", "project-link secondary");
        demo.href = proj.demoUrl;
        demo.target = "_blank";
        demo.rel = "noopener noreferrer";
        demo.appendChild(createIconSvg("external"));
        demo.appendChild(el("span", "", "Ver online"));
        actions.appendChild(demo);
      }

      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  // Feed automático de repositórios públicos via /api/github (Vercel)
  async function loadGithubFeed() {
    if (!DATA.showGithubFeed) return;
    if (window.location.protocol === "file:") return;

    const section = document.getElementById("github-feed");
    const strip = document.getElementById("github-repos");
    if (!section || !strip) return;

    try {
      let res = await fetch("/api/github", { headers: { Accept: "application/json" } });
      let repos = [];

      if (res.ok) {
        const payload = await res.json();
        repos = Array.isArray(payload.repos) ? payload.repos : [];
      } else if (DATA.githubUsername) {
        const direct = await fetch(
          "https://api.github.com/users/" + encodeURIComponent(DATA.githubUsername) + "/repos?sort=updated&per_page=8"
        );
        if (direct.ok) {
          const raw = await direct.json();
          repos = (Array.isArray(raw) ? raw : [])
            .filter(function (r) { return !r.fork; })
            .slice(0, 4)
            .map(function (r) {
              return {
                name: r.name,
                description: r.description || "Repositório público no GitHub.",
                url: r.html_url,
                language: r.language || "Código",
                stars: r.stargazers_count || 0
              };
            });
        }
      }

      if (!repos.length) return;

      strip.replaceChildren();
      repos.forEach(function (repo) {
        const a = el("a", "repo-card");
        a.href = repo.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.appendChild(el("h4", "", repo.name));
        a.appendChild(el("p", "", repo.description));

        const meta = el("div", "repo-meta");
        meta.appendChild(el("span", "", repo.language));
        if (repo.stars > 0) {
          meta.appendChild(el("span", "", "★ " + repo.stars));
        }
        a.appendChild(meta);
        strip.appendChild(a);
      });

      section.hidden = false;
    } catch (_) {
      // Silencioso se offline ou indisponível
    }
  }

  // Tecnologias e ferramentas
  function renderTech() {
    const grid = document.getElementById("tech-grid");
    if (!grid || !Array.isArray(DATA.technologies)) return;

    grid.replaceChildren();
    DATA.technologies.forEach(function (tech) {
      const card = el("div", "tech-card reveal");
      const iconWrap = el("div", "tech-icon-wrap");
      const img = document.createElement("img");
      img.src = tech.icon;
      img.alt = tech.name;
      img.loading = "lazy";
      img.width = 30;
      img.height = 30;
      iconWrap.appendChild(img);
      card.appendChild(iconWrap);
      card.appendChild(el("span", "tech-name", tech.name));
      card.appendChild(el("span", "tech-category", tech.category));
      grid.appendChild(card);
    });
  }

  // Contato e Rodapé
  function renderContactAndFooter() {
    const c = DATA.contact || {};
    const linksWrap = document.getElementById("contact-links");
    const socialsWrap = document.getElementById("footer-socials");
    const emailNode = document.getElementById("contact-email-text");

    if (emailNode && c.email) emailNode.textContent = c.email;

    const items = [
      { kind: "whatsapp", label: "WhatsApp", sub: c.whatsappDisplay || "Conversar agora", href: c.whatsappUrl },
      { kind: "github", label: "GitHub", sub: "@" + (DATA.githubUsername || "Juliocesar1704"), href: c.githubUrl },
      { kind: "linkedin", label: "LinkedIn", sub: "Conectar profissionalmente", href: c.linkedinUrl },
      { kind: "mail", label: "E-mail", sub: c.email, href: c.email ? "mailto:" + c.email : "" }
    ].filter(function (item) { return Boolean(item.href); });

    if (linksWrap) {
      linksWrap.replaceChildren();
      items.forEach(function (item) {
        const a = el("a", "contact-link-item");
        a.href = item.href;
        if (!item.href.startsWith("mailto:")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        const iconBox = el("div", "contact-icon");
        iconBox.appendChild(createIconSvg(item.kind));
        a.appendChild(iconBox);

        const textWrap = el("div", "contact-link-text");
        textWrap.appendChild(el("strong", "", item.label));
        textWrap.appendChild(el("span", "", item.sub));
        a.appendChild(textWrap);
        linksWrap.appendChild(a);
      });
    }

    if (socialsWrap) {
      socialsWrap.replaceChildren();
      items.forEach(function (item) {
        const a = el("a", "social-btn");
        a.href = item.href;
        a.setAttribute("aria-label", item.label);
        a.title = item.label;
        if (!item.href.startsWith("mailto:")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.appendChild(createIconSvg(item.kind));
        socialsWrap.appendChild(a);
      });
    }
  }

  // Botão copiar e-mail
  function setupCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const email = (DATA.contact && DATA.contact.email) || "";
    if (!btn || !email) return;

    btn.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = "Copiado!";
      } catch (_) {
        const input = document.createElement("textarea");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        input.remove();
        btn.textContent = "Copiado!";
      }
      setTimeout(function () {
        btn.textContent = "Copiar";
      }, 2200);
    });
  }

  // Botões de currículo (abre PDF se configurado em data.js; senão imprime página formatada)
  function setupResumeButtons() {
    ["resume-btn", "resume-btn-secondary"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () {
        if (DATA.resumePdfUrl) {
          window.open(DATA.resumePdfUrl, "_blank", "noopener,noreferrer");
        } else {
          window.print();
        }
      });
    });
  }

  // Formulário de contato -> Serverless Function /api/contact
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const submitBtn = document.getElementById("submit-btn");
    const submitLabel = document.getElementById("submit-label");
    if (!form || !status || !submitBtn || !submitLabel) return;

    function showStatus(type, message, extras) {
      status.className = "form-status " + type;
      status.replaceChildren(el("p", "", message));
      if (extras && extras.length) {
        const links = el("div", "status-links");
        extras.forEach(function (link) {
          const a = el("a", "", link.label);
          a.href = link.href;
          if (!link.href.startsWith("mailto:")) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          links.appendChild(a);
        });
        status.appendChild(links);
      }
      status.hidden = false;
    }

    function buildDirectLinks(payload) {
      const c = DATA.contact || {};
      const body = "Olá Júlio! Me chamo " + payload.name + " (" + payload.email + ").\n" +
        (payload.subject ? "Assunto: " + payload.subject + "\n\n" : "\n") +
        payload.message;
      const list = [];
      if (c.whatsappUrl) {
        list.push({
          label: "Enviar pelo WhatsApp",
          href: c.whatsappUrl + "?text=" + encodeURIComponent(body)
        });
      }
      if (c.email) {
        list.push({
          label: "Abrir no app de E-mail",
          href: "mailto:" + c.email +
            "?subject=" + encodeURIComponent(payload.subject || "Contato pelo portfólio JC.Net") +
            "&body=" + encodeURIComponent(body)
        });
      }
      return list;
    }

    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const payload = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value.trim(),
        message: form.message.value.trim(),
        website: form.website.value.trim()
      };

      if (payload.name.length < 2 || !payload.email.includes("@") || payload.message.length < 10) {
        showStatus("error", "Preencha nome, um e-mail válido e uma mensagem com pelo menos 10 caracteres.");
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = "Enviando...";
      status.hidden = true;

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(function () { return {}; });

        if (res.ok && data.ok) {
          showStatus("success", "Mensagem enviada com sucesso! Obrigado por entrar em contato.");
          form.reset();
        } else if (res.status === 503 && data.configured === false) {
          showStatus(
            "warning",
            "O envio automático por e-mail ainda não está configurado nas variáveis da Vercel. Use um dos atalhos abaixo com sua mensagem pronta:",
            buildDirectLinks(payload)
          );
        } else {
          showStatus(
            "error",
            data.error || "Não foi possível enviar pelo servidor agora. Você pode enviar diretamente por:",
            buildDirectLinks(payload)
          );
        }
      } catch (_) {
        showStatus(
          "warning",
          "Você parece estar visualizando localmente ou sem conexão com a API. Envie sua mensagem diretamente por:",
          buildDirectLinks(payload)
        );
      } finally {
        submitBtn.disabled = false;
        submitLabel.textContent = "Enviar mensagem";
      }
    });
  }

  // Navegação: menu mobile, esconder ao descer, seção ativa
  function setupNavigation() {
    const header = document.getElementById("topo");
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");
    const links = Array.from(document.querySelectorAll(".nav-link"));

    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        const isOpen = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      links.forEach(function (link) {
        link.addEventListener("click", function () {
          menu.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    let lastScrollY = window.scrollY;
    window.addEventListener("scroll", function () {
      const currentY = window.scrollY;
      if (header) {
        header.classList.toggle("scrolled", currentY > 24);
        const menuOpen = menu && menu.classList.contains("open");
        if (!menuOpen && currentY > lastScrollY && currentY > 260) {
          header.classList.add("nav-hidden");
        } else {
          header.classList.remove("nav-hidden");
        }
      }
      lastScrollY = currentY <= 0 ? 0 : currentY;
    }, { passive: true });

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            links.forEach(function (link) {
              link.classList.toggle("active", link.getAttribute("href") === "#" + id);
            });
          }
        });
      }, { rootMargin: "-40% 0px -50% 0px" });
      sections.forEach(function (sec) { spy.observe(sec); });
    }
  }

  // Animações nativas de entrada no scroll
  function setupRevealAnimations() {
    const items = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (elNode) { elNode.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(function (item) { observer.observe(item); });
  }

  // Inicialização
  renderProfile();
  renderSkills();
  renderTimeline();
  renderProjectFilters();
  renderProjects();
  renderTech();
  renderContactAndFooter();
  setupCopyEmail();
  setupResumeButtons();
  setupContactForm();
  setupNavigation();
  setupRevealAnimations();
  loadGithubFeed();
})();
