// Eight shots. The words are Daniel's, unchanged; a long sentence is only
// split at its own punctuation so it can be read one breath at a time.
(() => {
  const SHOTS = [
    { clip: "pittsburgh", lines: ["Once, I feared falling behind.", "Later, I feared living an unremarkable life."] },
    { clip: "library", lines: ["I sought to understand the world,", "only to discover how little of it I knew."] },
    { clip: "rain", lines: ["A lot of my growth has come from getting things wrong,", "questioning my own assumptions,", "and slowly turning confusion into a better mental model."] },
    { clip: "road", lines: ["Perhaps wisdom lies not in conquering the world,", "but in understanding what is worth pursuing."] },
    { clip: "hands", lines: ["I want to build things that are genuinely useful,", "not merely impressive."] },
    { clip: "beach", lines: ["May I spend this life learning something true,", "creating something meaningful,", "and leaving something worth passing on."] },
    { clip: "skyline", lines: ["For now, I’m still learning, still building, and still finding my way."] },
    { clip: "laptop", lines: ["Thanks for stopping by."], last: true },
  ];

  const LEAD = 1700; // picture alone before the first words
  const TAIL = 1100; // picture alone after the last words
  const GAP = 380; // dark between two lines
  const readTime = (text) => 1500 + 330 * text.split(/\s+/).length;

  // one flat list of beats: [shot, line or null, how long]
  const beats = [];
  SHOTS.forEach((shot, s) => {
    beats.push({ s, text: null, ms: LEAD });
    shot.lines.forEach((text) => beats.push({ s, text, ms: readTime(text) }));
    beats.push({ s, text: null, ms: shot.last ? 2600 : TAIL });
  });
  const total = beats.reduce((sum, beat) => sum + beat.ms, 0);

  const frame = document.getElementById("frame");
  const reel = document.getElementById("reel");
  const sub = document.getElementById("sub");
  const line = document.getElementById("line");
  const screen = document.getElementById("screen");
  const keys = document.getElementById("keys");

  // ---------- the clips ----------
  const videos = SHOTS.map((shot, i) => {
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.loop = !shot.last;
    video.preload = i < 2 ? "auto" : "none";
    video.poster = `clips/${shot.clip}.jpg`;
    video.src = `clips/${shot.clip}.mp4`;
    reel.append(video);
    return video;
  });

  // ---------- grain, drawn once ----------
  (() => {
    const size = 180;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const context = canvas.getContext("2d");
    const image = context.createImageData(size, size);
    for (let i = 0; i < image.data.length; i += 4) {
      const v = 90 + Math.random() * 110;
      image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
      image.data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    document.querySelector(".grain").style.backgroundImage = `url(${canvas.toDataURL()})`;
  })();

  // ---------- playing ----------
  let at = -1;
  let shotOn = -1;
  let timer = null;
  let left = 0;
  let startedAt = 0;
  let paused = false;
  let inside = false;
  let swap = null;

  const showShot = (s) => {
    if (s === shotOn) return;
    shotOn = s;
    videos.forEach((video, i) => {
      if (i === s) {
        video.preload = "auto";
        video.currentTime = 0;
        video.classList.add("is-on");
        if (!paused) video.play().catch(() => {});
      } else {
        video.classList.remove("is-on");
        setTimeout(() => { if (shotOn !== i) video.pause(); }, 1600);
      }
    });
    const next = videos[s + 1];
    if (next && next.preload !== "auto") { next.preload = "auto"; next.load(); }
  };

  const say = (text) => {
    clearTimeout(swap);
    sub.classList.remove("is-on");
    if (!text) return;
    swap = setTimeout(() => {
      sub.textContent = text;
      sub.classList.add("is-on");
    }, sub.textContent ? GAP : 60);
  };

  const elapsedBefore = (index) => beats.slice(0, index).reduce((sum, beat) => sum + beat.ms, 0);

  const arm = (ms) => {
    clearTimeout(timer);
    left = ms;
    startedAt = Date.now();
    if (!paused) timer = setTimeout(() => go(at + 1), ms);
  };

  const go = (index) => {
    if (inside) return;
    if (index >= beats.length) {
      track.event("film-finished", "Watched the film to the end");
      return enter();
    }
    at = Math.max(0, index);
    const beat = beats[at];
    showShot(beat.s);
    say(beat.text);
    line.style.width = `${(100 * (elapsedBefore(at) + beat.ms)) / total}%`;
    arm(beat.ms + (beat.text ? GAP : 0));
  };

  // a click or an arrow moves to the next or the previous line, not just the next beat
  const step = (direction) => {
    if (inside) return;
    let index = at + direction;
    while (index > 0 && index < beats.length && !beats[index].text) index += direction;
    go(index);
  };

  const setPaused = (value) => {
    if (inside) return;
    paused = value;
    frame.classList.toggle("is-paused", paused);
    if (paused) {
      clearTimeout(timer);
      left = Math.max(300, left - (Date.now() - startedAt));
      videos[shotOn]?.pause();
    } else {
      videos[shotOn]?.play().catch(() => {});
      arm(left);
    }
  };

  // ---------- the end: push in to the laptop screen ----------
  const enter = (options = {}) => {
    if (inside) return;
    inside = true;
    clearTimeout(timer);
    say(null);
    line.style.width = "100%";
    keys.classList.add("is-quiet");
    screen.hidden = false;
    const arrive = () => {
      frame.classList.add("is-inside");
      document.body.classList.add("is-inside");
      document.dispatchEvent(new CustomEvent("film:inside"));
    };
    if (options.instant) {
      frame.classList.add("is-instant", "is-entering");
      videos.forEach((video) => video.pause());
      arrive();
      setTimeout(() => frame.classList.remove("is-instant"), 120);
      return;
    }
    showShot(SHOTS.length - 1);
    reel.style.transformOrigin = "50.6% 49.5%";
    reel.style.transform = "scale(2.5)";
    frame.classList.add("is-entering");
    setTimeout(arrive, 3000);
  };

  const restart = () => {
    inside = false;
    paused = false;
    frame.classList.remove("is-entering", "is-inside", "is-paused");
    document.body.classList.remove("is-inside");
    reel.style.transform = "";
    screen.hidden = true;
    keys.classList.remove("is-quiet");
    shotOn = -1;
    sub.textContent = "";
    go(0);
    setTimeout(() => keys.classList.add("is-quiet"), 9000);
  };

  // ---------- hands on ----------
  frame.addEventListener("click", (event) => {
    if (inside || event.target.closest("a, button")) return;
    step(1);
  });
  document.addEventListener("keydown", (event) => {
    if (inside) return;
    if (event.key === " " && event.target.closest?.("a, button")) return;
    if (event.key === "ArrowRight") step(1);
    else if (event.key === "ArrowLeft") step(-1);
    else if (event.key === " ") { event.preventDefault(); setPaused(!paused); }
  });
  document.getElementById("skip").addEventListener("click", () => {
    if (inside) return;
    track.event(`film-skipped-shot-${beats[at].s + 1}`, `Skipped the film during shot ${beats[at].s + 1} of ${SHOTS.length}`);
    enter();
  });

  window.FILM = {
    beats,
    total,
    enter,
    restart,
    sentences: SHOTS.map((shot) => shot.lines.join(" ").replace(/— /g, "—")),
    state: () => ({ at, shotOn, paused, inside, text: sub.textContent }),
  };
})();
