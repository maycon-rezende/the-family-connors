(() => {
  const root = document.documentElement;
  const opening = document.getElementById("opening");
  const shell = document.querySelector(".site-shell");
  const titles = [...document.querySelectorAll(".opening__title")];
  const copy = document.getElementById("openingCopy");
  const status = document.getElementById("openingStatus");
  const announcement = document.getElementById("openingAnnouncement");
  const skip = document.getElementById("openingSkip");
  const sound = document.getElementById("openingSound");
  const audio = document.getElementById("openingAudio");
  const canvas = document.getElementById("openingDust");
  if (!root.classList.contains("opening-enabled") || !opening || !shell || titles.length !== 3) return;

  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  let quoteStarted = false;
  let finished = false;
  let stopDust = () => {};

  function buildTitle(title) {
    const prefix = title.querySelector(".opening__prefix");
    const word = title.querySelector(".opening__word");
    const accent = Number(title.dataset.accent ?? -1);
    const ice = Number(title.dataset.ice ?? 0);
    let index = 0;
    function addLetters(parent, text, isWord) {
      [...text].forEach((char, wordIndex) => {
        const letter = document.createElement("span");
        letter.className = "opening__letter" + (isWord ? " opening__letter--word" : "");
        if (isWord && wordIndex < ice && char !== " ") letter.classList.add("opening__letter--ice");
        if (isWord && wordIndex >= accent && accent >= 0 && char !== " ") letter.classList.add("opening__letter--accent");
        letter.textContent = char === " " ? "\u00a0" : char;
        letter.dataset.char = char;
        letter.style.setProperty("--i", index++);
        parent.appendChild(letter);
      });
    }
    title.dataset.prefix.split("|").forEach((line) => {
      const row = document.createElement("span");
      row.className = "opening__prefix-line";
      addLetters(row, line, false);
      prefix.appendChild(row);
    });
    addLetters(word, title.dataset.word, true);
  }

  function dustFrom(word) {
    if (!canvas) return () => {};
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const box = word.getBoundingClientRect();
    const particles = [];
    let frame = 0;
    let start = 0;
    let previous = 0;
    let emitted = 0;
    const count = width < 650 ? 160 : 310;

    function draw(time) {
      if (!start) start = previous = time;
      const elapsed = (time - start) / 1000;
      const dt = Math.min((time - previous) / 1000, .04);
      previous = time;
      const progress = Math.min(elapsed / .95, 1);
      const target = Math.floor(count * progress);
      while (emitted < target) {
        const sweep = emitted / count;
        particles.push({
          x: box.left + box.width * Math.max(0, Math.min(1, sweep + (Math.random() - .5) * .16)),
          y: box.top + Math.random() * box.height,
          vx: 100 + Math.random() * 320,
          vy: (Math.random() - .62) * 78,
          age: 0,
          life: .65 + Math.random() * 1.05,
          size: .7 + Math.random() * 2.1,
          phase: Math.random() * Math.PI * 2,
          light: Math.random() > .5
        });
        emitted++;
      }
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.life) { particles.splice(i, 1); continue; }
        p.x += p.vx * dt;
        p.y += (p.vy + Math.sin(p.age * 8 + p.phase) * 20) * dt;
        const fade = Math.sin(Math.PI * p.age / p.life);
        ctx.globalAlpha = Math.max(0, fade) * .72;
        ctx.fillStyle = p.light ? "#efc481" : "#b47d42";
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size * (1 + p.vx / 190), p.size * .48, -.12, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (progress < 1 || particles.length) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
    };
  }

  function updateSound() {
    if (!sound || !audio) return;
    sound.textContent = audio.paused ? "Ativar som" : "Desligar som";
    sound.setAttribute("aria-pressed", String(!audio.paused));
  }

  function finish(moveFocus) {
    if (finished) return;
    finished = true;
    opening.setAttribute("aria-hidden", "true");
    opening.inert = true;
    shell.inert = false;
    shell.removeAttribute("aria-hidden");
    root.classList.add("opening-done");
    if (moveFocus) document.getElementById("hero-title")?.focus({ preventScroll: true });
  }

  async function beginQuote(moveFocus = false) {
    if (quoteStarted) return;
    quoteStarted = true;
    stopDust();
    if (audio) audio.pause();
    status.textContent = "DOOMSDAY // CONTATO CONFIRMADO";
    announcement.textContent = "Enfim... finalmente conseguimos encontrar eles... os Hellsings";
    copy.setAttribute("aria-hidden", "false");
    root.classList.add("opening-quote");
    await wait(3000);
    root.classList.add("opening-second");
    await wait(3500);
    finish(moveFocus);
  }

  async function run() {
    titles.forEach(buildTitle);
    shell.inert = true;
    shell.setAttribute("aria-hidden", "true");
    titles[0].classList.add("is-current");
    announcement.textContent = "Age of DoomsDay";
    status.textContent = "DOOMSDAY // ABERTURA";
    await wait(1900);
    if (quoteStarted) return;
    titles[0].classList.remove("is-current");
    titles[0].classList.add("is-leaving");
    await wait(230);
    if (quoteStarted) return;
    titles[1].classList.add("is-current");
    announcement.textContent = "A Era do Apocalipse Z";
    await wait(1700);
    if (quoteStarted) return;
    titles[0].classList.remove("is-leaving");
    titles[1].classList.add("is-eroding");
    root.classList.add("opening--sand");
    stopDust = dustFrom(titles[1].querySelector(".opening__word"));
    await wait(900);
    if (quoteStarted) return;
    titles[1].classList.add("is-crumbling");
    await wait(750);
    if (quoteStarted) return;
    titles[2].classList.add("is-current");
    announcement.textContent = "A Era da Extinção";
    await wait(1700);
    if (!quoteStarted) beginQuote(false);
  }

  skip.addEventListener("click", () => beginQuote(true));
  if (sound && audio) {
    audio.addEventListener("play", updateSound);
    audio.addEventListener("pause", updateSound);
    audio.addEventListener("error", () => { sound.textContent = "Som indisponível"; });
    sound.addEventListener("click", () => {
      if (audio.paused) audio.play().catch(updateSound);
      else audio.pause();
    });
    updateSound();
    audio.play().catch(updateSound);
  }
  window.addEventListener("pagehide", () => { stopDust(); if (audio) audio.pause(); });
  run().catch(() => { stopDust(); if (audio) audio.pause(); finish(false); });
})();
