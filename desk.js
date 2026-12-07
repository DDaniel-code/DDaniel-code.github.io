// The desktop inside the laptop: five files, one window, plain links underneath.
(() => {
  const DATA = window.SITE;
  const FILM = window.FILM;
  const $ = (id) => document.getElementById(id);
  const screen = $("screen");
  const win = $("win");
  const bar = $("win-bar");
  const body = $("win-body");
  const title = $("win-title");
  const back = $("win-back");
  const wall = $("wall");
  const files = [...document.querySelectorAll(".file[href]")];
  const small = window.matchMedia("(max-aspect-ratio: 1 / 1), (max-width: 720px)");

  const chip = (on) => (on ? '<span class="chip">In progress</span>' : "");
  const rows = (items) => `<ul class="rows">${items.map((item) => `
      <li class="row">
        <time>${item.when}</time>
        <div>
          <h4>${item.href ? `<a href="${item.href}">${item.name}</a>` : item.name}${item.meta ? ` <span class="meta">· ${item.meta}</span>` : ""}${chip(item.progress)}</h4>
          <p>${item.text}</p>
        </div>
      </li>`).join("")}</ul>`;

  // ---------- what each window shows ----------
  const views = {
    work: () => ({
      title: "Work",
      html: `
        <ul class="tiles">${DATA.projects.map((p) => `
          <li class="tile"><a href="#work/${p.slug}">
            <span class="thumb${p.figure ? " is-figure" : ""}"><img src="${p.img}" alt="" loading="lazy" /></span>
            <span><h3>${p.title}${chip(p.progress)}</h3><p>${p.when}</p></span>
          </a></li>`).join("")}
        </ul>
        <h3 class="label">More work</h3>
        ${rows(DATA.more)}`,
    }),

    project: (slug) => {
      const index = DATA.projects.findIndex((p) => p.slug === slug);
      if (index < 0) return views.work();
      const p = DATA.projects[index];
      const next = DATA.projects[(index + 1) % DATA.projects.length];
      const first = p.links[0];
      const picture = `<img src="${p.img}" width="${p.w}" height="${p.h}" alt="${p.alt}" />`;
      return {
        title: p.title,
        back: true,
        html: `
          <div class="proj">
            ${first ? `<a class="proj-img" href="${first.href}">${picture}</a>` : `<div class="proj-img">${picture}</div>`}
            <p class="when">${p.when}${chip(p.progress)}</p>
            <h3>${p.title}</h3>
            <p class="text">${p.text}</p>
            <ul class="tags">${p.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
            ${p.links.length ? `<p class="links">${p.links.map((link) => `<a href="${link.href}">${link.label}</a>`).join("")}</p>` : ""}
            <p class="next"><a href="#work/${next.slug}">Next: ${next.title} →</a></p>
          </div>`,
      };
    },

    path: () => ({
      title: "Path.txt",
      html: `
        <h3 class="label">Education</h3>
        ${rows(DATA.education)}
        <h3 class="label">Experience</h3>
        ${rows(DATA.roles.map((role) => ({ when: role.when, name: role.title, meta: role.org, text: role.text })))}
        <h3 class="label">Volunteer</h3>
        ${rows(DATA.volunteer)}`,
    }),

    about: () => ({
      title: "About.txt",
      html: `<div class="transcript">${FILM.sentences.map((sentence) => `<p>${sentence}</p>`).join("")}</div>`,
    }),

    contact: () => ({
      title: "Contact",
      html: `
        <div class="reach">
          <p class="status">Seeking Summer 2027 internships in AI/ML and data science.</p>
          <button class="mail" id="mail" type="button" data-email="zhiyuan912912@gmail.com">zhiyuan912912@gmail.com<small id="mail-state">copy</small></button>
          <p class="else"><a href="https://www.linkedin.com/in/daniel-yang912">LinkedIn</a><a href="https://github.com/DDaniel-code">GitHub</a></p>
        </div>`,
    }),
  };

  // ---------- opening and closing ----------
  let shown = null;
  const show = (name, arg) => {
    const view = name === "work" && arg ? views.project(arg) : views[name]?.();
    files.forEach((file) => file.classList.toggle("is-open", !!view && file.hash === `#${name}`));
    if (!view) {
      win.hidden = true;
      shown = null;
      return;
    }
    title.textContent = view.title;
    back.hidden = !view.back;
    body.innerHTML = view.html;
    body.scrollTop = 0;
    if (win.hidden) {
      win.hidden = false;
      win.classList.remove("is-opening");
      void win.offsetWidth;
      win.classList.add("is-opening");
    }
    shown = arg ? `${name}/${arg}` : name;
    title.focus({ preventScroll: true });
  };

  const route = () => {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (!hash) {
      show(null);
      FILM.restart();
      track.page("/", "The film");
      return;
    }
    if (!FILM.state().inside) FILM.enter({ instant: true });
    const [name, arg] = hash.split("/");
    show(name, arg);
    track.page(`/${shown || "desk"}`, shown ? title.textContent : "Desktop");
  };

  window.addEventListener("hashchange", route);

  document.addEventListener("film:inside", () => {
    if (!location.hash) {
      history.replaceState(null, "", "#desk");
      track.page("/desk", "Desktop");
    }
    wall.play().catch(() => {});
  });

  $("again").addEventListener("click", () => {
    history.pushState(null, "", location.pathname + location.search);
    show(null);
    wall.pause();
    FILM.restart();
    track.event("film-replayed", "Opened The film.mov");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !shown) return;
    location.hash = shown.includes("/") ? "work" : "desk";
  });

  body.addEventListener("click", async (event) => {
    const link = event.target.closest("a[href]");
    if (link && !link.getAttribute("href").startsWith("#")) {
      const what = link.classList.contains("proj-img") ? "picture" : link.textContent.trim();
      track.event(`link ${shown} ${what}`, link.href);
    }
    const mail = event.target.closest("#mail");
    if (!mail) return;
    track.event("email-copied", "Copied the email address");
    const state = $("mail-state");
    try {
      await navigator.clipboard.writeText(mail.dataset.email);
      state.textContent = "copied";
    } catch {
      location.href = `mailto:${mail.dataset.email}`;
    }
    setTimeout(() => { state.textContent = "copy"; }, 2200);
  });

  // ---------- the window can be moved around the screen ----------
  let drag = null;
  bar.addEventListener("pointerdown", (event) => {
    if (small.matches || event.button !== 0 || event.target.closest("a")) return;
    const x = parseFloat(win.style.getPropertyValue("--x")) || 0;
    const y = parseFloat(win.style.getPropertyValue("--y")) || 0;
    const area = screen.getBoundingClientRect();
    const box = win.getBoundingClientRect();
    drag = {
      fromX: event.clientX,
      fromY: event.clientY,
      x,
      y,
      minX: x + area.left - box.left - box.width * 0.6,
      maxX: x + area.right - box.right + box.width * 0.6,
      minY: y + area.top + bar.offsetHeight - box.top,
      maxY: y + area.bottom - box.top - bar.offsetHeight,
    };
    win.classList.remove("is-opening");
    win.classList.add("is-dragging");
    bar.setPointerCapture(event.pointerId);
  });
  bar.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const x = Math.min(drag.maxX, Math.max(drag.minX, drag.x + event.clientX - drag.fromX));
    const y = Math.min(drag.maxY, Math.max(drag.minY, drag.y + event.clientY - drag.fromY));
    win.style.setProperty("--x", `${x}px`);
    win.style.setProperty("--y", `${y}px`);
  });
  const drop = () => {
    drag = null;
    win.classList.remove("is-dragging");
  };
  bar.addEventListener("pointerup", drop);
  bar.addEventListener("pointercancel", drop);

  // ---------- the clock keeps Pittsburgh time ----------
  const clock = $("clock");
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });
  const tick = () => { clock.textContent = `Pittsburgh ${time.format(new Date())}`; };
  tick();
  setInterval(tick, 20000);

  route();
})();
