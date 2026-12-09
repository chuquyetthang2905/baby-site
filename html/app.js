/* ============================================================
   BABY SITE — INTERACTIVE MAGIC, LULLABY MUSIC BOX & GALLERY
   ============================================================ */

(() => {
  const cfg = window.BABY_CONFIG;
  if (!cfg) return;

  // ------------------------------------------------------------
  // 1. Personalization & Baby Age Counter
  // ------------------------------------------------------------
  document.querySelectorAll("[data-baby-name]").forEach((el) => (el.textContent = cfg.babyName));
  document.querySelectorAll("[data-sister-name]").forEach((el) => (el.textContent = cfg.sisterName));
  document.querySelectorAll("[data-sender-name]").forEach((el) => (el.textContent = cfg.senderName));
  document.title = `Thế Giới Nhỏ Của ${cfg.babyName} 🍼✨`;

  document.getElementById("openingTitle").textContent = cfg.openingCard.title;
  document.getElementById("openingBody").textContent = cfg.openingCard.body;
  document.getElementById("photoCountStat").textContent = cfg.photos.length;

  const babyAgeEl = document.getElementById("babyAgeText");
  if (babyAgeEl && cfg.birthDate) {
    const birth = new Date(cfg.birthDate + "T00:00:00");
    const now = new Date();
    const diffDays = Math.max(1, Math.floor((now - birth) / (1000 * 60 * 60 * 24)) + 1);
    if (diffDays >= 60) {
      const months = Math.floor(diffDays / 30);
      const rem = diffDays % 30;
      babyAgeEl.textContent = rem > 0 ? `${months} tháng ${rem} ngày` : `${months} tháng`;
    } else {
      babyAgeEl.textContent = `${diffDays} ngày tuổi`;
    }
  }

  // ------------------------------------------------------------
  // 2. Super Cute Baby Music Box (3 Lullaby & Nursery Melodies)
  // ------------------------------------------------------------
  let audioCtx = null;
  let musicPlaying = false;
  let musicTimer = null;
  let noteFloatTimer = null;
  let melodyIndex = 0;
  let stepIndex = 0;

  // Frequencies (C5 = 523.25)
  const N = {
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
    A5: 880.0, B5: 987.77, C6: 1046.5, D6: 1174.66, E6: 1318.51, R: 0
  };

  const MELODIES = [
    {
      name: "🌟 Ngôi Sao Nhỏ Lấp Lánh",
      tempoMs: 460,
      notes: [
        N.C5, N.C5, N.G5, N.G5, N.A5, N.A5, N.G5, N.R,
        N.F5, N.F5, N.E5, N.E5, N.D5, N.D5, N.C5, N.R,
        N.G5, N.G5, N.F5, N.F5, N.E5, N.E5, N.D5, N.R,
        N.G5, N.G5, N.F5, N.F5, N.E5, N.E5, N.D5, N.R
      ]
    },
    {
      name: "🌙 Khúc Hát Ru Ngọt Ngào",
      tempoMs: 520,
      notes: [
        N.E5, N.E5, N.G5, N.R, N.E5, N.E5, N.G5, N.R,
        N.E5, N.G5, N.C6, N.B5, N.A5, N.A5, N.G5, N.R,
        N.D5, N.E5, N.F5, N.D5, N.D5, N.E5, N.F5, N.R,
        N.D5, N.F5, N.B5, N.A5, N.G5, N.B5, N.C6, N.R
      ]
    },
    {
      name: "🧸 Giai Điệu Em Bé Vui Tươi",
      tempoMs: 390,
      notes: [
        N.C5, N.E5, N.G5, N.C6, N.A5, N.G5, N.E5, N.R,
        N.F5, N.A5, N.G5, N.E5, N.D5, N.E5, N.C5, N.R,
        N.G5, N.A5, N.G5, N.E5, N.C6, N.B5, N.A5, N.G5,
        N.F5, N.E5, N.D5, N.G5, N.C6, N.R, N.R, N.R
      ]
    }
  ];

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  // Soft celesta / music-box bell tone
  function playMusicBoxNote(freq, duration = 0.72, volume = 0.05) {
    if (!freq) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.03);
    osc2.stop(now + duration + 0.03);
  }

  function playBubblePopSound() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.09);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  const musicDock = document.getElementById("musicDock");
  const dockPlayBtn = document.getElementById("dockPlayBtn");
  const dockSongTitle = document.getElementById("dockSongTitle");
  const dockStatus = document.getElementById("dockStatus");
  const nextMelodyBtn = document.getElementById("nextMelodyBtn");

  function spawnMusicNote() {
    if (!musicPlaying || !musicDock) return;
    const rect = musicDock.getBoundingClientRect();
    const syms = ["♪", "♫", "✦", "✧", "⭐"];
    const el = document.createElement("span");
    el.className = "music-note-float";
    el.textContent = syms[Math.floor(Math.random() * syms.length)];
    el.style.left = `${rect.left + 16 + Math.random() * 55}px`;
    el.style.top = `${rect.top - 4}px`;
    el.style.setProperty("--dx", `${(Math.random() - 0.35) * 44}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function startMelodyLoop() {
    if (musicTimer) clearInterval(musicTimer);
    const m = MELODIES[melodyIndex];
    dockSongTitle.textContent = m.name;
    playMusicBoxNote(m.notes[stepIndex % m.notes.length]);
    stepIndex++;
    musicTimer = setInterval(() => {
      const cur = MELODIES[melodyIndex];
      playMusicBoxNote(cur.notes[stepIndex % cur.notes.length]);
      stepIndex++;
    }, m.tempoMs);
  }

  function setMusic(on) {
    musicPlaying = on;
    musicDock.classList.toggle("playing", on);
    dockPlayBtn.textContent = on ? "❚❚" : "▶";
    dockStatus.textContent = on ? "Hộp nhạc ru bé đang phát ✨" : "Đã tạm dừng — chạm để phát";
    if (on) {
      startMelodyLoop();
      if (!noteFloatTimer) {
        spawnMusicNote();
        noteFloatTimer = setInterval(spawnMusicNote, 1300);
      }
    } else {
      if (musicTimer) clearInterval(musicTimer);
      musicTimer = null;
      if (noteFloatTimer) clearInterval(noteFloatTimer);
      noteFloatTimer = null;
    }
  }

  dockPlayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setMusic(!musicPlaying);
  });

  nextMelodyBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    melodyIndex = (melodyIndex + 1) % MELODIES.length;
    stepIndex = 0;
    dockSongTitle.textContent = MELODIES[melodyIndex].name;
    setMusic(true);
    spawnSparkleBurst(120, H - 55, 12);
  });

  // ------------------------------------------------------------
  // 3. Canvases: Ambient Motes / Stars + Pixie Dust & Star Bursts
  // ------------------------------------------------------------
  const bgCanvas = document.getElementById("bgCanvas");
  const bgCtx = bgCanvas.getContext("2d");
  const fxCanvas = document.getElementById("fxCanvas");
  const fxCtx = fxCanvas.getContext("2d");

  let W = window.innerWidth;
  let H = window.innerHeight;
  function resizeCanvases() {
    W = window.innerWidth;
    H = window.innerHeight;
    bgCanvas.width = W;
    bgCanvas.height = H;
    fxCanvas.width = W;
    fxCanvas.height = H;
  }
  resizeCanvases();
  window.addEventListener("resize", resizeCanvases);

  const motes = Array.from({ length: 34 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 2 + Math.random() * 4,
    vy: -0.15 - Math.random() * 0.35,
    vx: (Math.random() - 0.5) * 0.25,
    phase: Math.random() * Math.PI * 2,
    speed: 0.02 + Math.random() * 0.024,
    hue: Math.random() > 0.5 ? "255, 240, 180" : "180, 228, 255"
  }));

  const stars = Array.from({ length: 75 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 1 + Math.random() * 2.2,
    phase: Math.random() * Math.PI * 2,
    speed: 0.018 + Math.random() * 0.03
  }));

  const fxParticles = [];
  const palette = ["#ffe066", "#ff9ec4", "#89c9ff", "#ffd082", "#c7b8ff", "#ffffff"];

  function drawFourPointStar(ctx, x, y, r, color, alpha, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      const b = a + Math.PI / 4;
      ctx.lineTo(Math.cos(b) * (r * 0.34), Math.sin(b) * (r * 0.34));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnSparkleBurst(x, y, count = 20) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 1.6 + Math.random() * 4.4;
      fxParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        r: 4 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1,
        decay: 0.015 + Math.random() * 0.012,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.1
      });
    }
  }

  function launchSparkleShow(bursts = 4) {
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        spawnSparkleBurst(W * (0.18 + Math.random() * 0.64), H * (0.2 + Math.random() * 0.45), 24);
        playMusicBoxNote(523.25 + i * 115, 0.45, 0.04);
      }, i * 240);
    }
  }

  // Baby Angel Fairy Follower
  const fairyEl = document.getElementById("fairyFollower");
  const fairyToggle = document.getElementById("fairyToggle");
  let fairyEnabled = true;
  let targetX = W * 0.74;
  let targetY = H * 0.32;
  let fairyX = targetX;
  let fairyY = targetY;
  let fairyActivated = false;
  let dustTick = 0;

  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    fairyActivated = true;
  }, { passive: true });

  window.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches[0]) {
      targetX = e.touches[0].clientX;
      targetY = e.touches[0].clientY;
      fairyActivated = true;
    }
  }, { passive: true });

  fairyToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    fairyEnabled = !fairyEnabled;
    fairyToggle.classList.toggle("active", fairyEnabled);
    fairyEl.classList.toggle("fairy-hidden", !fairyEnabled);
    if (fairyEnabled) spawnSparkleBurst(fairyX, fairyY, 14);
  });

  function animateLoop() {
    bgCtx.clearRect(0, 0, W, H);
    const isLullaby = document.body.dataset.theme === "lullaby";

    if (isLullaby) {
      for (const s of stars) {
        s.phase += s.speed;
        const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
        bgCtx.fillStyle = `rgba(255, 248, 220, ${a})`;
        bgCtx.beginPath();
        bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        bgCtx.fill();
      }
    }

    for (const m of motes) {
      m.x += m.vx + Math.sin(m.phase) * 0.18;
      m.y += m.vy;
      m.phase += m.speed;
      if (m.y < -15) {
        m.y = H + 15;
        m.x = Math.random() * W;
      }
      const glowAlpha = (isLullaby ? 0.55 : 0.45) * (0.4 + 0.6 * Math.sin(m.phase));
      const grad = bgCtx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.2);
      grad.addColorStop(0, `rgba(${m.hue}, ${glowAlpha})`);
      grad.addColorStop(1, `rgba(${m.hue}, 0)`);
      bgCtx.fillStyle = grad;
      bgCtx.beginPath();
      bgCtx.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2);
      bgCtx.fill();
    }

    if (fairyEl && fairyEnabled) {
      const desiredX = fairyActivated
        ? targetX + 24
        : W * 0.74 + Math.cos(performance.now() * 0.001) * 35;
      const desiredY = fairyActivated
        ? targetY - 36
        : H * 0.32 + Math.sin(performance.now() * 0.0014) * 22;
      const dx = desiredX - fairyX;
      const dy = desiredY - fairyY;
      fairyX += dx * 0.085;
      fairyY += dy * 0.085;
      if (Math.abs(dx) > 1.5) fairyEl.classList.toggle("face-left", dx < 0);
      const tilt = Math.max(-14, Math.min(14, dx * 0.18));
      fairyEl.style.transform = `translate3d(${fairyX - 34}px, ${fairyY - 34}px, 0) rotate(${tilt}deg)`;

      const speed = Math.hypot(dx, dy);
      dustTick++;
      if ((speed > 3.5 && dustTick % 2 === 0) || dustTick % 9 === 0) {
        const wandX = fairyX + (fairyEl.classList.contains("face-left") ? -22 : 22);
        fxParticles.push({
          x: wandX + (Math.random() - 0.5) * 8,
          y: fairyY - 8 + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.6,
          vy: 0.3 + Math.random() * 0.5,
          r: 3 + Math.random() * 3.5,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 0.92,
          decay: 0.018,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.08
        });
      }
    }

    fxCtx.clearRect(0, 0, W, H);
    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const f = fxParticles[i];
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.04;
      f.rot += f.vrot;
      f.alpha -= f.decay;
      if (f.alpha <= 0) {
        fxParticles.splice(i, 1);
      } else {
        drawFourPointStar(fxCtx, f.x, f.y, f.r, f.color, f.alpha, f.rot);
      }
    }

    requestAnimationFrame(animateLoop);
  }
  animateLoop();

  // Click anywhere for cute sparkle + micro word
  function spawnPopWord(x, y, text) {
    const el = document.createElement("span");
    el.className = "click-pop";
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y - 8}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1250);
  }

  document.addEventListener("click", (e) => {
    if (fairyEl && fairyEnabled) {
      fairyEl.classList.remove("twinkle");
      void fairyEl.offsetWidth;
      fairyEl.classList.add("twinkle");
    }
    if (e.target.closest("button, input, .modal-card, .soap-bubble, .music-dock")) return;
    spawnSparkleBurst(e.clientX, e.clientY, 10);
    const word = cfg.popWords[Math.floor(Math.random() * cfg.popWords.length)];
    spawnPopWord(e.clientX, e.clientY, word);
  });

  // ------------------------------------------------------------
  // 4. Welcome Overlay & Top Controls
  // ------------------------------------------------------------
  const welcomeOverlay = document.getElementById("welcomeOverlay");
  const enterBtn = document.getElementById("enterBabySiteBtn");

  function enterSite() {
    welcomeOverlay.classList.add("fade-out");
    launchSparkleShow(4);
    blowSoapBubbles(8);
    revealVisibleSections();
    if (!musicPlaying) setMusic(true);
  }

  enterBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    enterSite();
  });

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  themeToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isLullaby = document.body.dataset.theme === "lullaby";
    document.body.dataset.theme = isLullaby ? "pastel" : "lullaby";
    themeIcon.textContent = isLullaby ? "🌙" : "☀️";
    themeLabel.textContent = isLullaby ? "Giờ ngủ" : "Ban ngày";
    spawnSparkleBurst(W / 2, H / 2, 18);
  });

  document.getElementById("sparkleShowBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    launchSparkleShow(5);
  });

  // ------------------------------------------------------------
  // 5. Typewriter & Baby Cuteness Meter
  // ------------------------------------------------------------
  const typingEl = document.getElementById("typingText");
  let msgIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function runTypewriter() {
    const current = cfg.typingMessages[msgIdx] || "";
    if (!deleting) {
      typingEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx >= current.length) {
        deleting = true;
        setTimeout(runTypewriter, 2500);
        return;
      }
      setTimeout(runTypewriter, 44);
    } else {
      typingEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx <= 0) {
        deleting = false;
        msgIdx = (msgIdx + 1) % cfg.typingMessages.length;
        setTimeout(runTypewriter, 350);
        return;
      }
      setTimeout(runTypewriter, 22);
    }
  }
  runTypewriter();

  const meterSteps = [
    { label: "100% — Cưng lắm luôn 🍼", width: 42 },
    { label: "300% — Má bánh bao siêu mềm 🧸", width: 68 },
    { label: "700% — Thiên thần nhỏ của cả nhà 👼", width: 88 },
    { label: "∞% — ĐÁNG YÊU VÔ CỰC! 💥💛", width: 100 }
  ];
  let meterStep = 0;
  const meterValue = document.getElementById("meterValue");
  const meterFill = document.getElementById("meterFill");
  const boostBtn = document.getElementById("boostCutenessBtn");

  boostBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    meterStep = (meterStep + 1) % meterSteps.length;
    meterValue.textContent = meterSteps[meterStep].label;
    meterFill.style.width = `${meterSteps[meterStep].width}%`;
    const rect = boostBtn.getBoundingClientRect();
    spawnSparkleBurst(rect.left + rect.width / 2, rect.top, 20);
    playMusicBoxNote(587.33 + meterStep * 110, 0.5, 0.05);
    if (meterStep === meterSteps.length - 1) {
      blowSoapBubbles(10);
      launchSparkleShow(3);
    }
  });

  // ------------------------------------------------------------
  // 6. Scalable Baby Photo Gallery (Supports 10–100+ Photos!)
  // ------------------------------------------------------------
  const tagFilterBar = document.getElementById("tagFilterBar");
  const galleryGrid = document.getElementById("galleryGrid");
  const loadMoreWrap = document.getElementById("loadMoreWrap");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const slideshowWrap = document.getElementById("slideshowWrap");
  const slideMainImg = document.getElementById("slideMainImg");
  const slideTitle = document.getElementById("slideTitle");
  const slideCaption = document.getElementById("slideCaption");
  const slideCounter = document.getElementById("slideCounter");
  const slideThumbs = document.getElementById("slideThumbs");
  const slidePlayToggle = document.getElementById("slidePlayToggle");
  const carouselWrap = document.getElementById("carouselWrap");
  const carouselRing = document.getElementById("carouselRing");
  const shuffleRingBtn = document.getElementById("shuffleRingBtn");
  const modeBtns = document.querySelectorAll(".mode-btn");

  const perPage = cfg.photosPerPage || 12;
  let activeTag = "Tất cả";
  let visibleLimit = perPage;
  let currentMode = "polaroid";
  let filteredPhotos = [...cfg.photos];

  // Slideshow state
  let slideIdx = 0;
  let slidePlaying = true;
  let slideTimer = null;

  // 3D Carousel state
  let ringPhotos = [];
  let carouselAngle = 0;
  let carouselTimer = null;
  let autoSpin = true;

  // Lightbox state
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxSecret = document.getElementById("lightboxSecret");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxTag = document.getElementById("lightboxTag");
  let lightboxIdx = 0;

  function openLightboxAt(idx) {
    if (!filteredPhotos.length) return;
    lightboxIdx = (idx + filteredPhotos.length) % filteredPhotos.length;
    const p = filteredPhotos[lightboxIdx];
    lightboxImg.src = p.src;
    lightboxImg.alt = p.title;
    lightboxTitle.textContent = p.title;
    lightboxCaption.textContent = p.caption;
    lightboxSecret.textContent = p.secretNote;
    lightboxCounter.textContent = `${lightboxIdx + 1} / ${filteredPhotos.length}`;
    lightboxTag.textContent = p.tag || "Kỷ niệm";
    lightboxModal.classList.remove("hidden");
    spawnSparkleBurst(W / 2, H / 2, 14);
  }

  document.getElementById("lbPrevBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    openLightboxAt(lightboxIdx - 1);
  });
  document.getElementById("lbNextBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    openLightboxAt(lightboxIdx + 1);
  });
  document.getElementById("lightboxLoveBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    launchSparkleShow(3);
    blowSoapBubbles(7);
  });

  // Render Tag Filter Bar
  const tags = cfg.photoTags || ["Tất cả"];
  tags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tag-pill" + (tag === activeTag ? " active" : "");
    btn.textContent = tag === "Tất cả" ? `✨ Tất cả (${cfg.photos.length})` : tag;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      activeTag = tag;
      visibleLimit = perPage;
      tagFilterBar.querySelectorAll(".tag-pill").forEach((b) => b.classList.toggle("active", b === btn));
      filteredPhotos = tag === "Tất cả"
        ? [...cfg.photos]
        : cfg.photos.filter((p) => (p.tag || "").toLowerCase() === tag.toLowerCase());
      if (!filteredPhotos.length) filteredPhotos = [...cfg.photos];
      slideIdx = 0;
      renderAllGalleryViews();
    });
    tagFilterBar.appendChild(btn);
  });

  function renderGrid() {
    galleryGrid.innerHTML = "";
    const slice = filteredPhotos.slice(0, visibleLimit);

    slice.forEach((photo, idx) => {
      const card = document.createElement("div");
      card.className = "photo-card";
      card.innerHTML = `
        <div class="photo-inner">
          <div class="photo-face photo-front">
            <div class="photo-tape"></div>
            <div class="photo-img-box">
              <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
            </div>
            <div class="photo-meta">
              <h4>${photo.title}</h4>
              <p>${photo.caption}</p>
              <span class="photo-hint-badge" data-card-hint>${currentMode === "flip" ? "🃏 Chạm để lật lời chúc" : "✨ Chạm để xem phóng to"}</span>
            </div>
          </div>
          <div class="photo-face photo-back">
            <h4>Lời chúc nhỏ 💛</h4>
            <p>${photo.secretNote}</p>
          </div>
        </div>
      `;

      card.addEventListener("click", (e) => {
        e.stopPropagation();
        if (currentMode === "flip") {
          card.classList.toggle("flipped");
          playMusicBoxNote(659.25 + (idx % 6) * 65, 0.4, 0.04);
          spawnSparkleBurst(e.clientX, e.clientY, 12);
        } else {
          openLightboxAt(idx);
        }
      });

      galleryGrid.appendChild(card);
    });

    if (filteredPhotos.length > visibleLimit) {
      loadMoreWrap.classList.remove("hidden");
      loadMoreBtn.textContent = `✨ Xem thêm ảnh (${filteredPhotos.length - visibleLimit} ảnh nữa)`;
    } else {
      loadMoreWrap.classList.add("hidden");
    }
  }

  loadMoreBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    visibleLimit += perPage;
    renderGrid();
  });

  // Slideshow
  function updateSlideUI() {
    if (!filteredPhotos.length) return;
    slideIdx = (slideIdx + filteredPhotos.length) % filteredPhotos.length;
    const p = filteredPhotos[slideIdx];
    slideMainImg.src = p.src;
    slideMainImg.alt = p.title;
    slideTitle.textContent = p.title;
    slideCaption.textContent = p.caption;
    slideCounter.textContent = `${slideIdx + 1} / ${filteredPhotos.length}`;
    slideThumbs.querySelectorAll(".slide-thumb").forEach((t, i) => {
      t.classList.toggle("active", i === slideIdx);
    });
  }

  function renderSlideshowThumbs() {
    slideThumbs.innerHTML = "";
    filteredPhotos.forEach((p, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slide-thumb" + (i === slideIdx ? " active" : "");
      btn.innerHTML = `<img src="${p.src}" alt="${p.title}" loading="lazy" />`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        slideIdx = i;
        updateSlideUI();
      });
      slideThumbs.appendChild(btn);
    });
    updateSlideUI();
  }

  function startSlideshowTimer() {
    stopSlideshowTimer();
    if (!slidePlaying) return;
    slideTimer = setInterval(() => {
      slideIdx++;
      updateSlideUI();
    }, 3600);
  }
  function stopSlideshowTimer() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  document.getElementById("slidePrevBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    slideIdx--;
    updateSlideUI();
  });
  document.getElementById("slideNextBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    slideIdx++;
    updateSlideUI();
  });
  document.getElementById("slideLightboxBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    openLightboxAt(slideIdx);
  });
  slidePlayToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    slidePlaying = !slidePlaying;
    slidePlayToggle.textContent = slidePlaying ? "⏸️ Tạm dừng chiếu" : "▶️ Tiếp tục chiếu";
    if (slidePlaying) startSlideshowTimer();
    else stopSlideshowTimer();
  });

  // 3D Carousel (up to 8 photos per ring so even 50+ photos stay clean!)
  function renderCarousel(shuffle = false) {
    let pool = [...filteredPhotos];
    if (shuffle) {
      pool.sort(() => Math.random() - 0.5);
    }
    ringPhotos = pool.slice(0, 8);
    shuffleRingBtn.classList.toggle("hidden", filteredPhotos.length <= 8);

    carouselRing.innerHTML = "";
    const count = Math.max(1, ringPhotos.length);
    const stepDeg = 360 / count;
    const radius = Math.max(210, count * 38);

    ringPhotos.forEach((p, idx) => {
      const item = document.createElement("div");
      item.className = "carousel-item";
      item.style.transform = `rotateY(${idx * stepDeg}deg) translateZ(${radius}px)`;
      item.innerHTML = `<img src="${p.src}" alt="${p.title}" loading="lazy" /><span>${p.title}</span>`;
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        const realIdx = filteredPhotos.indexOf(p);
        openLightboxAt(realIdx >= 0 ? realIdx : idx);
      });
      carouselRing.appendChild(item);
    });
    carouselAngle = 0;
    carouselRing.style.transform = `rotateY(0deg)`;
  }

  function startCarouselAuto() {
    stopCarouselAuto();
    if (!autoSpin || !ringPhotos.length) return;
    carouselTimer = setInterval(() => {
      carouselAngle -= 360 / ringPhotos.length;
      carouselRing.style.transform = `rotateY(${carouselAngle}deg)`;
    }, 2600);
  }
  function stopCarouselAuto() {
    if (carouselTimer) {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }
  }

  document.getElementById("prevSlideBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    if (!ringPhotos.length) return;
    carouselAngle += 360 / ringPhotos.length;
    carouselRing.style.transform = `rotateY(${carouselAngle}deg)`;
  });
  document.getElementById("nextSlideBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    if (!ringPhotos.length) return;
    carouselAngle -= 360 / ringPhotos.length;
    carouselRing.style.transform = `rotateY(${carouselAngle}deg)`;
  });
  shuffleRingBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    renderCarousel(true);
  });
  const autoSpinBtn = document.getElementById("autoSpinBtn");
  autoSpinBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    autoSpin = !autoSpin;
    autoSpinBtn.textContent = autoSpin ? "⏸️ Dừng xoay" : "▶️ Tự xoay";
    if (autoSpin) startCarouselAuto();
    else stopCarouselAuto();
  });

  function renderAllGalleryViews() {
    renderGrid();
    renderSlideshowThumbs();
    renderCarousel(false);
  }
  renderAllGalleryViews();

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentMode = btn.dataset.mode;
      modeBtns.forEach((b) => b.classList.toggle("active", b === btn));

      stopSlideshowTimer();
      stopCarouselAuto();
      galleryGrid.classList.add("hidden");
      loadMoreWrap.classList.add("hidden");
      slideshowWrap.classList.add("hidden");
      carouselWrap.classList.add("hidden");

      if (currentMode === "slideshow") {
        slideshowWrap.classList.remove("hidden");
        startSlideshowTimer();
      } else if (currentMode === "carousel") {
        carouselWrap.classList.remove("hidden");
        startCarouselAuto();
      } else {
        galleryGrid.classList.remove("hidden");
        galleryGrid.classList.toggle("mode-polaroid", currentMode === "polaroid");
        renderGrid();
      }
    });
  });

  // ------------------------------------------------------------
  // 7. Milestones & Blessing Jar
  // ------------------------------------------------------------
  const milestoneGrid = document.getElementById("milestoneGrid");
  (cfg.milestones || []).forEach((m) => {
    const div = document.createElement("div");
    div.className = "milestone-card";
    div.innerHTML = `<div class="milestone-icon">${m.icon}</div><h4>${m.title}</h4><p>${m.desc}</p>`;
    milestoneGrid.appendChild(div);
  });

  const blessingJar = document.getElementById("blessingJar");
  const drawNoteBtn = document.getElementById("drawNoteBtn");
  const noteCard = document.getElementById("noteCard");
  const noteTag = document.getElementById("noteTag");
  const noteText = document.getElementById("noteText");
  const secretGiftBtn = document.getElementById("secretGiftBtn");
  const secretModal = document.getElementById("secretModal");
  document.getElementById("unlockTarget").textContent = cfg.secretGift.requiredCount;
  document.getElementById("secretModalTitle").textContent = cfg.secretGift.title;
  document.getElementById("secretModalMessage").textContent = cfg.secretGift.message;

  const openedBlessings = new Set();
  let lastBlessing = -1;

  function drawBlessing() {
    blessingJar.classList.remove("shake");
    void blessingJar.offsetWidth;
    blessingJar.classList.add("shake");

    const total = cfg.blessings.length;
    const unopened = [];
    for (let i = 0; i < total; i++) if (!openedBlessings.has(i)) unopened.push(i);
    let idx = unopened.length
      ? unopened[Math.floor(Math.random() * unopened.length)]
      : Math.floor(Math.random() * total);
    if (idx === lastBlessing && total > 1) idx = (idx + 1) % total;
    lastBlessing = idx;
    openedBlessings.add(idx);

    const item = cfg.blessings[idx];
    noteTag.textContent = `✨ ${item.tag}`;
    noteText.textContent = item.text;
    noteCard.classList.remove("pop");
    void noteCard.offsetWidth;
    noteCard.classList.add("pop");
    playMusicBoxNote(783.99, 0.5, 0.045);

    const rect = blessingJar.getBoundingClientRect();
    spawnSparkleBurst(rect.left + rect.width / 2, rect.top + 40, 18);

    if (openedBlessings.size >= cfg.secretGift.requiredCount) {
      secretGiftBtn.classList.remove("hidden");
    }
  }

  blessingJar.addEventListener("click", (e) => { e.stopPropagation(); drawBlessing(); });
  drawNoteBtn.addEventListener("click", (e) => { e.stopPropagation(); drawBlessing(); });
  secretGiftBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    secretModal.classList.remove("hidden");
    launchSparkleShow(5);
    blowSoapBubbles(10);
  });

  // ------------------------------------------------------------
  // 8. Interactive Soap Bubbles & Pastel Wish Balloons
  // ------------------------------------------------------------
  const skyLayer = document.getElementById("skyLayer");
  const bubblePoppedEl = document.getElementById("bubblePoppedStat");
  const bubbleMsg = document.getElementById("bubbleMsg");
  let poppedCount = Number(localStorage.getItem("baby_bubbles_popped") || 0);
  bubblePoppedEl.textContent = poppedCount;

  function blowSoapBubbles(count = 8) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const b = document.createElement("div");
        b.className = "soap-bubble";
        const size = 38 + Math.random() * 38;
        b.style.width = `${size}px`;
        b.style.height = `${size}px`;
        b.style.left = `${6 + Math.random() * 86}%`;
        const dur = 7 + Math.random() * 4.5;
        b.style.setProperty("--dur", `${dur}s`);

        b.addEventListener("click", (e) => {
          e.stopPropagation();
          playBubblePopSound();
          spawnSparkleBurst(e.clientX, e.clientY, 14);
          poppedCount++;
          localStorage.setItem("baby_bubbles_popped", String(poppedCount));
          bubblePoppedEl.textContent = poppedCount;
          const word = cfg.popWords[Math.floor(Math.random() * cfg.popWords.length)];
          spawnPopWord(e.clientX, e.clientY, word);
          bubbleMsg.textContent = `Bốp! Đã bóp vỡ ${poppedCount} quả bong bóng cùng bé 🫧✨`;
          b.remove();
        });

        skyLayer.appendChild(b);
        setTimeout(() => b.remove(), dur * 1000 + 200);
      }, i * 160);
    }
  }

  document.getElementById("blowBubblesBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    blowSoapBubbles(10);
    playMusicBoxNote(880, 0.4, 0.04);
  });
  document.getElementById("bubbleBurstBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    blowSoapBubbles(10);
  });

  // Wish Balloons
  const balloonColors = ["#ffb8d9", "#ffe08a", "#a8dcff", "#ffd1b3", "#d4c2ff"];
  function releaseBalloon(text) {
    const clean = (text || "").trim();
    if (!clean) return;
    const b = document.createElement("div");
    b.className = "wish-balloon";
    b.textContent = clean;
    b.style.left = `${10 + Math.random() * 74}%`;
    b.style.setProperty("--bcolor", balloonColors[Math.floor(Math.random() * balloonColors.length)]);
    const dur = 9 + Math.random() * 4;
    b.style.setProperty("--dur", `${dur}s`);
    skyLayer.appendChild(b);
    playMusicBoxNote(659.25, 0.5, 0.045);
    setTimeout(() => b.remove(), dur * 1000 + 200);
  }

  const balloonForm = document.getElementById("balloonForm");
  const balloonInput = document.getElementById("balloonInput");
  balloonForm.addEventListener("submit", (e) => {
    e.preventDefault();
    releaseBalloon(balloonInput.value);
    balloonInput.value = "";
  });
  document.querySelectorAll("[data-wish]").forEach((chip) => {
    chip.addEventListener("click", (e) => {
      e.stopPropagation();
      releaseBalloon(chip.dataset.wish);
    });
  });

  // ------------------------------------------------------------
  // 9. Modals & Scroll Reveal
  // ------------------------------------------------------------
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      el.closest(".modal").classList.add("hidden");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal").forEach((m) => m.classList.add("hidden"));
    } else if (!lightboxModal.classList.contains("hidden")) {
      if (e.key === "ArrowLeft") openLightboxAt(lightboxIdx - 1);
      if (e.key === "ArrowRight") openLightboxAt(lightboxIdx + 1);
    }
  });

  const revealEls = document.querySelectorAll(".reveal");
  function revealVisibleSections() {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 40) el.classList.add("visible");
    });
  }
  window.addEventListener("scroll", revealVisibleSections, { passive: true });
  revealVisibleSections();
})();
