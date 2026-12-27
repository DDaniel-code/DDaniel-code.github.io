// A monologue. Seven sentences are said to one empty chair by a window, and between them the
// city outside cuts in for a second, emptier every time: a crowd by day, a crowd
// by night, a platform, one man walking home, a street, a parking deck with
// nobody on it. The eighth sentence is the laptop. The words are
// Daniel's, unchanged; a long sentence is only split at its own punctuation so
// it can be read one breath at a time.
(() => {
  const WORDS = [
    ["Once, I feared falling behind.", "Later, I feared living an unremarkable life."],
    ["I sought to understand the world,", "only to discover how little of it I knew."],
    ["A lot of my growth has come from getting things wrong,", "questioning my own assumptions,", "and slowly turning confusion into a better mental model."],
    ["Perhaps wisdom lies not in conquering the world,", "but in understanding what is worth pursuing."],
    ["I want to build things that are genuinely useful,", "not merely impressive."],
    ["May I spend this life learning something true,", "creating something meaningful,", "and leaving something worth passing on."],
    ["For now, I’m still learning, still building, and still finding my way."],
    ["Thanks for stopping by."],
  ];
  const OUTSIDE = ["rush", "crowd", "platform", "walker", "street", "parking"];
  const CUT_OF = "v=20"; // change it when a clip is replaced under the same name, or browsers keep the old one
  const CUT = 1150; // how long the outside gets
  const PUSH = 0.022; // how far the camera closes in on the room per sentence

  // n is the sentence a shot belongs to; hard means it arrives on a cut, not a dissolve
  const SHOTS = [];
  WORDS.slice(0, -1).forEach((lines, i) => {
    SHOTS.push({ n: i + 1, clip: "room", lines, hard: i > 0, lead: i ? 800 : 1700, tail: 600, from: 1 + PUSH * i, to: 1 + PUSH * (i + 1) });
    if (OUTSIDE[i]) SHOTS.push({ n: i + 1, clip: OUTSIDE[i], lines: [], lead: CUT, tail: 0, hard: true });
  });
  SHOTS.push({ n: WORDS.length, clip: "laptop", lines: WORDS.at(-1), last: true });

  const LEAD = 1700; // picture alone before the first words
  const TAIL = 1100; // picture alone after the last words
  const GAP = 380; // dark between two lines
  const readTime = (text) => 1500 + 330 * text.split(/\s+/).length;

  // one flat list of beats: [shot, line or null, how long]
  const beats = [];
  SHOTS.forEach((shot, s) => {
    const tail = shot.tail ?? (shot.last ? 2600 : TAIL);
    beats.push({ s, text: null, ms: shot.lead ?? LEAD });
    shot.lines.forEach((text) => beats.push({ s, text, ms: readTime(text) }));
    if (tail) beats.push({ s, text: null, ms: tail });
    shot.ms = beats.filter((beat) => beat.s === s).reduce((sum, beat) => sum + beat.ms + (beat.text ? GAP : 0), 0);
  });
  const total = beats.reduce((sum, beat) => sum + beat.ms, 0);

  const frame = document.getElementById("frame");
  const reel = document.getElementById("reel");
  const sub = document.getElementById("sub");
  const line = document.getElementById("line");
  const screen = document.getElementById("screen");
  const keys = document.getElementById("keys");

  // ---------- the clips ----------
  // shots that name the same clip share one video
  const made = {};
  const videos = SHOTS.map((shot, i) => {
    if (made[shot.clip]) return made[shot.clip];
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.loop = !shot.last;
    video.preload = i < 3 ? "auto" : "none";
    video.dataset.clip = shot.clip;
    video.poster = `clips/${shot.clip}.jpg?${CUT_OF}`;
    video.src = `clips/${shot.clip}.mp4?${CUT_OF}`;
    reel.append(video);
    made[shot.clip] = video;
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
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const showShot = (s) => {
    if (s === shotOn) return;
    const from = videos[shotOn];
    const shot = SHOTS[s];
    shotOn = s;
    frame.classList.toggle("is-hard", !!shot.hard);
    // the slow push: it belongs to the video, so a shot keeps moving while it fades out
    videos[s].push?.cancel();
    videos[s].push = calm ? null : videos[s].animate(
      [{ transform: `scale(${shot.from ?? 1})` }, { transform: `scale(${shot.to ?? 1.06})` }],
      { duration: shot.from ? shot.ms : 26000, fill: "both" },
    );
    if (paused) videos[s].push?.pause();
    new Set(videos).forEach((video) => {
      if (video === videos[s]) {
        if (video !== from) {
          video.preload = "auto";
          video.currentTime = 0;
        }
        video.classList.add("is-on");
        if (!paused) video.play().catch(() => {});
      } else {
        video.classList.remove("is-on");
        setTimeout(() => { if (videos[shotOn] !== video) video.pause(); }, 1600);
      }
    });
    // a cut cannot wait for the network, so stay two cuts ahead
    [videos[s + 1], videos[s + 3]].forEach((next) => {
      if (next && next.preload !== "auto") { next.preload = "auto"; next.load(); }
    });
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
      videos[shotOn]?.push?.pause();
    } else {
      videos[shotOn]?.play().catch(() => {});
      videos[shotOn]?.push?.play();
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
    const n = SHOTS[beats[at].s].n;
    track.event(`film-skipped-shot-${n}`, `Skipped the film during sentence ${n} of ${WORDS.length}`);
    enter();
  });

  window.FILM = {
    beats,
    total,
    enter,
    restart,
    sentences: WORDS.map((lines) => lines.join(" ").replace(/— /g, "—")),
    state: () => ({ at, shotOn, paused, inside, text: sub.textContent }),
  };
})();
