/* ============================================================
   Happy 13th Birthday, Abdullahi Bibi Farouk
   Countdown · confetti · wish wall
   ============================================================ */

(function () {
  "use strict";

  /* ---------------- Countdown ---------------- */
  // December 13, 2026 at 00:00 in the visitor's local time.
  const TARGET = new Date(2026, 11, 13, 0, 0, 0).getTime();

  const el = {
    countdown: document.getElementById("countdown"),
    bigday: document.getElementById("bigday"),
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    mins: document.getElementById("cd-mins"),
    secs: document.getElementById("cd-secs"),
  };

  const pad = (n) => String(n).padStart(2, "0");
  let hasPartied = false;

  function showBigDay() {
    if (!el.countdown || !el.bigday || el.countdown.hidden) return;
    el.countdown.hidden = true;
    el.bigday.hidden = false;
    if (!hasPartied) {
      hasPartied = true;
      const seen = readFlag("abf13-bigday-seen");
      if (!seen) {
        writeFlag("abf13-bigday-seen");
        setTimeout(() => fireConfetti(160), 400);
      }
    }
  }

  function tick() {
    const diff = TARGET - Date.now();

    if (diff <= 0) {
      showBigDay();
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    el.days.textContent = pad(d);
    el.hours.textContent = pad(h);
    el.mins.textContent = pad(m);
    el.secs.textContent = pad(s);
  }

  if (el.days) {
    tick();
    const timer = setInterval(() => {
      tick();
      if (Date.now() >= TARGET) clearInterval(timer);
    }, 1000);
  }

  /* ---------------- Confetti ---------------- */
  const PALETTE = ["#f3c34d", "#ffd873", "#d9a429", "#3461ff", "#7d95ff", "#7ef0c2", "#f7f9ff"];
  let canvas = null;
  let ctx = null;
  let particles = [];
  let raf = null;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement("canvas");
    canvas.className = "confetti-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    ctx = canvas.getContext("2d");
    sizeCanvas();
    window.addEventListener("resize", sizeCanvas);
  }

  function sizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function addParticles(x, y, angle, spread, count, speed) {
    for (let i = 0; i < count; i++) {
      const a = angle + (Math.random() - 0.5) * spread;
      const v = speed * (0.45 + Math.random() * 0.85);
      const round = Math.random() > 0.72;
      particles.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        w: round ? 6 + Math.random() * 5 : 5 + Math.random() * 7,
        h: round ? 6 + Math.random() * 5 : 9 + Math.random() * 10,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.32,
        color: PALETTE[(Math.random() * PALETTE.length) | 0],
        round,
        wobble: Math.random() * Math.PI * 2,
      });
    }
  }

  function loop() {
    if (!ctx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.wobble += 0.09;
      p.vx *= 0.992;
      p.vy = p.vy * 0.992 + 0.3;
      p.x += p.vx + Math.sin(p.wobble) * 0.7;
      p.y += p.vy;
      p.rot += p.vr;

      if (p.y > h + 60 || p.x < -80 || p.x > w + 80) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.95;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot)) + 1);
      }
      ctx.restore();
    }

    if (particles.length) {
      raf = requestAnimationFrame(loop);
    } else {
      ctx.clearRect(0, 0, w, h);
      raf = null;
    }
  }

  function fireConfetti(total) {
    if (reduceMotion) return;
    ensureCanvas();
    sizeCanvas();

    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = total || 150;
    const up = -Math.PI / 2;

    // Centre burst, then two corner cannons.
    addParticles(w / 2, h * 0.58, up, Math.PI * 0.95, Math.round(count * 0.45), 11);
    addParticles(-10, h * 0.94, -Math.PI / 3.1, Math.PI * 0.32, Math.round(count * 0.28), 15);
    addParticles(w + 10, h * 0.94, -Math.PI / 1.48, Math.PI * 0.32, Math.round(count * 0.28), 15);

    if (!raf) raf = requestAnimationFrame(loop);
  }

  /* ---------------- Toast ---------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function toast(message, ms) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), ms || 2600);
  }

  /* ---------------- Celebrate (surprise takeover) ---------------- */
  const partyEl = document.getElementById("party");
  const partyLineEl = document.getElementById("party-line");
  const partyCloseBtn = document.getElementById("party-close");
  const emojiLayer = document.getElementById("party-emoji-layer");
  const partyBig = partyEl ? partyEl.querySelector(".party-big") : null;

  const partyLines = [
    "Officially a teenager! 🕶️",
    "Thirteen looks ridiculously good on you ✨",
    "The whole family is cheering for you 💙",
    "Happy birthday, Abdullahi! 🎂",
    "Hip hip — hooray! 🥳",
    "Welcome to your teenage era 🌟",
    "Big year loading… 🏆",
  ];

  const PARTY_EMOJI = ["🎉", "🎈", "🎂", "🕶️", "🥳", "✨", "🎁", "💙", "🌟", "🍰", "🎊", "🏆"];

  let partyTimer = null;
  let emojiTimer = null;
  let lastTrigger = null;
  let streak = 0;
  let lastClickAt = 0;

  function closeParty(restoreFocus) {
    if (!partyEl || partyEl.hidden) return;
    partyEl.classList.remove("show");
    clearTimeout(partyTimer);
    partyTimer = setTimeout(() => {
      partyEl.hidden = true;
      if (emojiLayer) emojiLayer.innerHTML = "";
    }, 340);
    if (restoreFocus && lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  function showParty() {
    if (!partyEl) return;
    if (partyEl.hidden) {
      partyEl.hidden = false;
      void partyEl.offsetWidth;
    }
    partyEl.classList.add("show");

    setPartyLine();

    if (partyBig) {
      partyBig.style.animation = "none";
      void partyBig.offsetWidth;
      partyBig.style.animation = "";
    }

    clearTimeout(partyTimer);
    partyTimer = setTimeout(() => closeParty(false), 6500);

    if (partyCloseBtn) {
      setTimeout(() => partyCloseBtn.focus({ preventScroll: true }), 80);
    }
  }

  function setPartyLine() {
    if (partyLineEl) {
      partyLineEl.textContent = partyLines[(Math.random() * partyLines.length) | 0];
    }
  }

  function rainEmoji(count) {
    if (!emojiLayer || reduceMotion) return;
    emojiLayer.innerHTML = "";

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "party-emoji";
      span.textContent = PARTY_EMOJI[(Math.random() * PARTY_EMOJI.length) | 0];
      span.style.setProperty("--x", (Math.random() * 96).toFixed(1) + "%");
      span.style.setProperty("--size", (18 + Math.random() * 34).toFixed(0) + "px");
      span.style.setProperty("--dur", (2.6 + Math.random() * 1.7).toFixed(2) + "s");
      span.style.setProperty("--delay", (Math.random() * 1).toFixed(2) + "s");
      span.style.setProperty("--spin", ((Math.random() - 0.5) * 240).toFixed(0) + "deg");
      emojiLayer.appendChild(span);
    }

    clearTimeout(emojiTimer);
    emojiTimer = setTimeout(() => {
      emojiLayer.innerHTML = "";
    }, 5600);
  }

  function partyBurst(power) {
    const waves = power > 1.5 ? [0, 160, 360, 620, 900] : [0, 240, 520];
    waves.forEach((delay) => {
      setTimeout(() => fireConfetti(Math.round(130 * power)), delay);
    });
    rainEmoji(Math.round(14 + power * 6));
    setPartyLine();
    playChime();
  }

  // A soft four-note sparkle, only after a real user tap.
  let audioCtx = null;
  function playChime() {
    try {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      audioCtx = audioCtx || new AudioCtor();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const start = audioCtx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const at = start + i * 0.085;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(0.12, at + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.34);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(at);
        osc.stop(at + 0.4);
      });
    } catch (err) {
      /* audio not available — celebration still works */
    }
  }

  document.querySelectorAll("[data-celebrate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const now = Date.now();
      streak = now - lastClickAt < 1500 ? Math.min(streak + 1, 4) : 0;
      lastClickAt = now;

      lastTrigger = btn;
      showParty();
      partyBurst(1 + streak * 0.35);
    });
  });

  if (partyEl) {
    partyEl.addEventListener("click", (event) => {
      const onCard = event.target.closest(".party-inner");
      const onClose = event.target.closest(".party-close");

      if (onClose || !onCard) {
        closeParty(true);
        return;
      }

      // Tapping the card keeps the party going with a bigger round.
      const now = Date.now();
      streak = now - lastClickAt < 1600 ? Math.min(streak + 1, 4) : 0;
      lastClickAt = now;
      partyBurst(1 + streak * 0.35);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeParty(true);
        return;
      }
      if (event.key === "Tab" && !partyEl.hidden) {
        // The surprise holds a single control, so keep focus on it.
        event.preventDefault();
        if (partyCloseBtn) partyCloseBtn.focus({ preventScroll: true });
      }
    });
  }

  /* ---------------- Share ---------------- */
  const shareBtn = document.querySelector("[data-share]");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: "Happy 13th Birthday, Abdullahi Bibi Farouk 🎉",
        text: "Officially a teenager! December 13, 2026 — come and leave him a birthday wish.",
        url: window.location.href,
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
          return;
        }
        await navigator.clipboard.writeText(window.location.href);
        toast("Link copied — paste it in WhatsApp 💬");
      } catch (err) {
        if (err && err.name === "AbortError") return;
        toast("Copy the link from your browser address bar 💬", 3400);
      }
    });
  }

  /* ---------------- Wish wall (Supabase) ---------------- */
  // supabase.js makes this client. If it is missing, the wall shows a message.
  const db = window.supabaseClient || null;

  const form = document.getElementById("wish-form");
  const nameInput = document.getElementById("wish-name");
  const msgInput = document.getElementById("wish-message");
  const counter = document.getElementById("wish-counter");
  const status = document.getElementById("wish-status");
  const list = document.getElementById("wish-list");
  const countEl = document.getElementById("wish-count");

  const submitBtn = form ? form.querySelector('button[type="submit"]') : null;

  // Wishes from the database, newest first.
  let wishes = [];

  function toWish(row) {
    return {
      name: row.name,
      text: row.message,
      at: new Date(row.created_at).getTime(),
    };
  }

  function timeAgo(ts) {
    const diff = Date.now() - ts;
    if (diff < 60 * 1000) return "Just now";
    if (diff < 60 * 60 * 1000) {
      const m = Math.floor(diff / 60000);
      return m + (m === 1 ? " minute ago" : " minutes ago");
    }
    if (diff < 24 * 60 * 60 * 1000) {
      const h = Math.floor(diff / 3600000);
      return h + (h === 1 ? " hour ago" : " hours ago");
    }
    const d = Math.floor(diff / 86400000);
    if (d < 7) return d + (d === 1 ? " day ago" : " days ago");
    return new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  }

  function initials(name) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  }

  function buildWish(wish) {
    const article = document.createElement("article");
    article.className = "wish";

    const top = document.createElement("div");
    top.className = "wish-top";

    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = initials(wish.name) || "🎂";

    const meta = document.createElement("div");
    meta.className = "wish-meta";

    const nameEl = document.createElement("span");
    nameEl.className = "wish-name";
    nameEl.textContent = wish.name;

    const timeEl = document.createElement("span");
    timeEl.className = "wish-time";
    timeEl.textContent = timeAgo(wish.at);

    meta.append(nameEl, timeEl);
    top.append(avatar, meta);

    const text = document.createElement("p");
    text.className = "wish-text";
    text.textContent = wish.text;

    article.append(top, text);
    return article;
  }

  function showEmpty(text) {
    if (!list) return;
    list.innerHTML = "";
    const empty = document.createElement("p");
    empty.className = "empty-wish";
    empty.textContent = text;
    list.appendChild(empty);
    if (countEl) countEl.textContent = "0 wishes";
  }

  function renderWishes() {
    if (!list) return;

    list.innerHTML = "";

    if (!wishes.length) {
      showEmpty("No wishes yet — be the first to write one. 🎈");
      return;
    }

    const frag = document.createDocumentFragment();
    wishes.forEach((wish) => frag.appendChild(buildWish(wish)));
    list.appendChild(frag);

    if (countEl) {
      countEl.textContent = wishes.length + (wishes.length === 1 ? " wish" : " wishes");
    }
  }

  async function loadWishes() {
    if (!db) {
      showEmpty("The wish wall is offline right now. Reload the page in a moment. 🎈");
      return;
    }

    const result = await db
      .from("wishes")
      .select("name, message, created_at")
      .order("created_at", { ascending: false })
      .limit(500);

    if (result.error) {
      console.error("Could not load wishes:", result.error);
      showEmpty("Could not load the wishes. Check your internet and reload. 🎈");
      return;
    }

    wishes = (result.data || []).map(toWish);
    renderWishes();
  }

  function setStatus(message, isError) {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("error", Boolean(isError));
  }

  if (msgInput && counter) {
    const syncCounter = () => {
      counter.textContent = msgInput.value.length + " / 280";
    };
    msgInput.addEventListener("input", syncCounter);
    syncCounter();
  }

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = nameInput.value.trim();
      const message = msgInput.value.trim();

      if (name.length < 2) {
        setStatus("Please add your name (at least 2 letters).", true);
        nameInput.focus();
        return;
      }
      if (message.length < 3) {
        setStatus("Write a short birthday message for Abdullahi.", true);
        msgInput.focus();
        return;
      }
      if (!db) {
        setStatus("The wish wall is offline right now. Please try again later.", true);
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      setStatus("Posting your wish…", false);

      const result = await db.from("wishes").insert({
        name: name.slice(0, 40),
        message: message.slice(0, 280),
      });

      if (submitBtn) submitBtn.disabled = false;

      if (result.error) {
        console.error("Could not post the wish:", result.error);
        setStatus("Sorry, your wish did not post. Please try again.", true);
        return;
      }

      form.reset();
      if (counter) counter.textContent = "0 / 280";
      setStatus("Your wish is on the wall — thank you! 🎉", false);
      toast("Wish posted! Happy birthday, Abdullahi 🎂");
      fireConfetti(60);

      await loadWishes();

      if (list) list.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  loadWishes();

  // Keep relative timestamps fresh while the page is open.
  setInterval(renderWishes, 60 * 1000);

  /* ---------------- Scroll reveal ---------------- */
  const revealEls = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealEls.forEach((node) => node.classList.add("in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target;
          const siblings = Array.from(node.parentElement.children).filter((n) => n.classList.contains("reveal"));
          const index = siblings.indexOf(node);
          node.style.transitionDelay = Math.min(index, 6) * 55 + "ms";
          node.classList.add("in");
          observer.unobserve(node);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealEls.forEach((node) => observer.observe(node));
  }

  /* ---------------- Small helpers ---------------- */
  function readFlag(key) {
    try {
      return localStorage.getItem(key) === "1";
    } catch (err) {
      return false;
    }
  }

  function writeFlag(key) {
    try {
      localStorage.setItem(key, "1");
    } catch (err) {
      /* ignore */
    }
  }
})();
