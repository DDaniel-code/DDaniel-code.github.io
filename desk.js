// The desktop inside the laptop: six files, one window, plain links underneath.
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
          ${item.arch ? `<p class="row-link"><a href="#work/${item.slug}">System architecture →</a></p>` : ""}
        </div>
      </li>`).join("")}</ul>`;

  // a project's system architecture: one drawing or two, each opens at full size
  const drawings = (item) => (item.arch ? `
            <div class="archs">${item.arch.map((f) => `
            <figure class="arch">
              <a href="${f.src}" target="_blank" rel="noopener" aria-label="Open the diagram at full size"><img src="${f.src}" width="${f.w}" height="${f.h}" alt="${f.alt}" loading="lazy" /></a>
              ${f.note ? `<figcaption>${f.note}</figcaption>` : ""}
            </figure>`).join("")}
            </div>` : "");

  // ---------- the road trip: every photo in the order it was taken ----------
  const TRIP = DATA.trip;
  const photos = TRIP.legs.flatMap((leg) => leg.photos.map((photo) => ({ ...photo, leg })));

  // the route: five states, the roads between the places in the photos, and the stops in order
  const map = () => {
    const west = -124.7, east = -103.9, north = 42.2, south = 34.55;
    const squeeze = Math.cos((38 * Math.PI) / 180); // a degree of longitude is shorter than one of latitude here
    const W = 640, k = W / ((east - west) * squeeze), H = Math.round((north - south) * k);
    const xy = ([lon, lat]) => [((lon - west) * squeeze * k).toFixed(1), ((north - lat) * k).toFixed(1)];
    const line = (points) => points.map((point) => xy(point).join(",")).join(" ");
    const states = TRIP.states.map((state) => {
      const [x, y] = xy(state.label);
      return `<polygon points="${line(state.edge)}" /><text class="state" x="${x}" y="${y}">${state.name}</text>`;
    }).join("");
    // the last stop sits a little to the side so it does not cover the first
    const stops = TRIP.stops.map((stop, i) => {
      const [x, y] = xy(stop.at).map(Number);
      const [dx, dy] = i === TRIP.stops.length - 1 ? [9, 7] : i === 0 ? [-4, -5] : [0, 0];
      return `<g transform="translate(${x + dx} ${y + dy})"><circle r="8.5" /><text y="3.6">${i + 1}</text></g>`;
    }).join("");
    return `
      <svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of the route through ${TRIP.where}.">
        ${states}
        <polyline class="road" points="${line(TRIP.road)}" />
        ${stops}
      </svg>
      <ol class="stops">${TRIP.stops.map((stop) => `<li><b>${stop.name}</b> <span>${stop.when}</span></li>`).join("")}</ol>`;
  };

  // ---------- what each window shows ----------
  const views = {
    work: (slug) => (slug ? views.project(slug) : {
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

    trip: (id) => {
      const index = photos.findIndex((photo) => photo.id === id);
      if (index < 0) {
        return {
          title: "Road trip 2023",
          warm: true,
          html: `
            <div class="trip">
              <img class="trip-hero" src="trip/${TRIP.hero}.webp" alt="${photos.find((photo) => photo.id === TRIP.hero).place}" />
              <h3 class="trip-line">${TRIP.line}</h3>
              <p class="when">${TRIP.title} · ${TRIP.when} · ${TRIP.where}</p>
              ${map()}
              <p class="map-note">A sketch of the route, drawn from where the photos were taken.</p>
              ${TRIP.legs.map((leg) => `
              <h3 class="label">${leg.name} <span>· ${leg.when}</span></h3>
              <div class="album">${leg.photos.map((photo) => `
                <a href="#trip/${photo.id}" style="--r: ${(photo.w / photo.h).toFixed(3)}"><img src="trip/${photo.id}-s.webp" width="${photo.w}" height="${photo.h}" alt="${photo.place}" title="${photo.place}" loading="lazy" /></a>`).join("")}
              </div>`).join("")}
            </div>`,
        };
      }
      const photo = photos[index];
      const before = photos[(index + photos.length - 1) % photos.length];
      const after = photos[(index + 1) % photos.length];
      new Image().src = `trip/${after.id}.webp`;
      return {
        title: "Road trip 2023",
        back: { href: "#trip", label: "Road trip" },
        fill: true,
        warm: true,
        html: `
          <figure class="shot">
            <a class="shot-img" href="#trip/${after.id}" aria-label="Next photo"><img src="trip/${photo.id}.webp" width="${photo.w}" height="${photo.h}" alt="${photo.place}" /></a>
            <figcaption>
              <a href="#trip/${before.id}" aria-label="Previous photo">‹</a>
              <span><b>${photo.place}</b> ${photo.leg.when} · ${index + 1} of ${photos.length}</span>
              <a href="#trip/${after.id}" aria-label="Next photo">›</a>
            </figcaption>
          </figure>`,
      };
    },

    project: (slug) => {
      const index = DATA.projects.findIndex((p) => p.slug === slug);
      // an entry under "More work" that has a drawing gets a small page of its own
      const more = index < 0 ? DATA.more.find((item) => item.slug === slug && item.arch) : null;
      if (more) {
        return {
          title: more.name,
          back: { href: "#work", label: "Work" },
          html: `
          <div class="proj">
            <p class="when">${more.when}${more.meta ? ` · ${more.meta}` : ""}${chip(more.progress)}</p>
            <h3>${more.name}</h3>
            <p class="text">${more.text}</p>
            ${more.href ? `<p class="links"><a href="${more.href}">Code</a></p>` : ""}
            ${drawings(more)}
          </div>`,
        };
      }
      if (index < 0) return views.work();
      const p = DATA.projects[index];
      const next = DATA.projects[(index + 1) % DATA.projects.length];
      const first = p.links[0];
      const picture = `<img src="${p.img}" width="${p.w}" height="${p.h}" alt="${p.alt}" />`;
      return {
        title: p.title,
        back: { href: "#work", label: "Work" },
        html: `
          <div class="proj">
            ${first ? `<a class="proj-img" href="${first.href}">${picture}</a>` : `<div class="proj-img">${picture}</div>`}
            <p class="when">${p.when}${chip(p.progress)}</p>
            <h3>${p.title}</h3>
            <p class="text">${p.text}</p>
            <ul class="tags">${p.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
            ${p.links.length ? `<p class="links">${p.links.map((link) => `<a href="${link.href}">${link.label}</a>`).join("")}</p>` : ""}
            ${drawings(p)}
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
  const scrolled = {};
  const show = (name, arg) => {
    const view = Object.hasOwn(views, name) && name !== "project" ? views[name](arg) : null;
    if (shown) scrolled[shown] = body.scrollTop;
    files.forEach((file) => file.classList.toggle("is-open", !!view && file.hash === `#${name}`));
    if (!view) {
      win.hidden = true;
      shown = null;
      return;
    }
    title.textContent = view.title;
    back.hidden = !view.back;
    if (view.back) {
      back.href = view.back.href;
      back.textContent = `‹ ${view.back.label}`;
    }
    body.classList.toggle("is-fill", !!view.fill);
    win.classList.toggle("is-warm", !!view.warm);
    body.innerHTML = view.html;
    // coming back from one photo or one project, the list is where it was left
    body.scrollTop = shown && shown.startsWith(`${name}/`) && !arg ? scrolled[name] || 0 : 0;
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
    // a single photo is not counted as a page of its own
    if (!(shown && shown.startsWith("trip/"))) track.page(`/${shown || "desk"}`, shown ? title.textContent : "Desktop");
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
    if (!shown) return;
    if (event.key === "Escape") location.hash = shown.includes("/") ? shown.split("/")[0] : "desk";
    else if (shown.startsWith("trip/") && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
      body.querySelector(event.key === "ArrowRight" ? "figcaption a:last-child" : "figcaption a:first-child")?.click();
    }
  });

  body.addEventListener("click", async (event) => {
    const link = event.target.closest("a[href]");
    if (link && !link.getAttribute("href").startsWith("#")) {
      const what = link.classList.contains("proj-img") ? "picture" : link.closest(".arch") ? "architecture" : link.textContent.trim();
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
