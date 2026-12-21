/**
 * Pramodya & Ashan — "The Living Gold-Leaf Folio"
 * Interactive Wedding Invitation Controller
 */
(() => {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  const I18N = window.WEDDING_I18N || {};
  if (!CFG) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORAGE_KEYS = {
    theme: "pa_wedding_theme",
    lang: "pa_wedding_lang",
    blessings: "pa_wedding_blessings_v1",
  };

  let currentLang = "en";
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key] !== undefined ? I18N[currentLang][key] : key);

  /* -------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove("is-visible"), 2800);
  }

  function getCustomGuestFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("guest") || params.get("to") || "";
    return raw.trim().replace(/\s+/g, " ").slice(0, 80);
  }

  /* -------------------------------------------------------------------
     Personalize Guest Names
     ------------------------------------------------------------------- */
  function initGuestPersonalization() {
    const customGuest = getCustomGuestFromQuery();
    const envName = $("#envelopeGuestName");
    const cardName = $("#cardGuestName");
    const regretInput = $("#regretGuestName");
    const blessingAuthor = $("#blessingAuthor");

    if (envName) envName.textContent = customGuest || t("defaultGuestLabel");
    if (cardName) cardName.textContent = customGuest || t("defaultCardGuest");
    if (customGuest) {
      if (regretInput && !regretInput.value) regretInput.value = customGuest;
      if (blessingAuthor && !blessingAuthor.value) blessingAuthor.value = customGuest;
    }
  }

  /* -------------------------------------------------------------------
     Bilingual Language Switcher (English / සිංහල)
     ------------------------------------------------------------------- */
  function detectInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get("lang") || "").toLowerCase();
    if (qLang === "si" || qLang === "en") return qLang;
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === "si" || saved === "en") return saved;
    return "en";
  }

  function applyLanguage(lang, announce = false) {
    currentLang = I18N[lang] ? lang : "en";
    document.documentElement.setAttribute("lang", currentLang);
    document.title = t("pageTitle");

    const langLabel = $("#langLabel");
    const langBtn = $("#langToggleBtn");
    if (langLabel) langLabel.textContent = t("switchLangBtn");
    if (langBtn) langBtn.setAttribute("aria-label", t("switchLangAria"));

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") el.textContent = val;
    });

    $$("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key);
      if (typeof val === "string") el.innerHTML = val;
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    // Update theme label for active language
    updateThemeLabel();

    // Update dynamic sections
    initGuestPersonalization();
    renderDynamicContent();
    updateCountdown();
    renderBlessings();
    updateStudioUrl();

    if (announce) {
      showToast(t("langSwitchedToast"));
    }
  }

  function initLanguageSwitcher() {
    currentLang = detectInitialLanguage();
    const studioLang = $("#studioLang");
    if (studioLang) studioLang.value = currentLang;

    $("#langToggleBtn")?.addEventListener("click", () => {
      const next = currentLang === "en" ? "si" : "en";
      localStorage.setItem(STORAGE_KEYS.lang, next);
      applyLanguage(next, true);
    });
  }

  /* -------------------------------------------------------------------
     Ambient Gold Dust Canvas (with celebratory burst on seal break)
     ------------------------------------------------------------------- */
  let dustParticles = [];
  let burstParticles = [];
  let dustCtx = null;
  let dustW = 0;
  let dustH = 0;

  function initGoldDust() {
    const canvas = $("#goldDustCanvas");
    if (!canvas || prefersReducedMotion) return;
    dustCtx = canvas.getContext("2d");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dustW = window.innerWidth;
      dustH = window.innerHeight;
      canvas.width = dustW * dpr;
      canvas.height = dustH * dpr;
      dustCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = Math.min(44, Math.floor((dustW * dustH) / 28000));
    dustParticles = Array.from({ length: count }, () => ({
      x: Math.random() * dustW,
      y: Math.random() * dustH,
      r: 0.9 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.12 - Math.random() * 0.25,
      alpha: 0.16 + Math.random() * 0.34,
      twinkle: Math.random() * Math.PI * 2,
    }));

    function frame() {
      dustCtx.clearRect(0, 0, dustW, dustH);
      const isEvening = document.documentElement.getAttribute("data-theme") === "evening";
      const baseRGB = isEvening ? "236, 208, 143" : "182, 141, 64";

      for (const p of dustParticles) {
        p.x += p.vx;
        p.y += p.vy;
        p.twinkle += 0.025;
        if (p.y < -10) p.y = dustH + 10;
        if (p.x < -10) p.x = dustW + 10;
        if (p.x > dustW + 10) p.x = -10;
        const a = p.alpha * (0.65 + 0.35 * Math.sin(p.twinkle));
        dustCtx.beginPath();
        dustCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        dustCtx.fillStyle = `rgba(${baseRGB}, ${a.toFixed(3)})`;
        dustCtx.fill();
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const b = burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.06;
        b.vx *= 0.985;
        b.life -= 0.015;
        if (b.life <= 0) {
          burstParticles.splice(i, 1);
          continue;
        }
        dustCtx.beginPath();
        dustCtx.arc(b.x, b.y, b.r * b.life, 0, Math.PI * 2);
        dustCtx.fillStyle = `rgba(${b.rgb}, ${(b.life * 0.85).toFixed(3)})`;
        dustCtx.fill();
      }

      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }

  function triggerGoldBurst(originX, originY) {
    if (prefersReducedMotion || !dustCtx) return;
    const palette = ["207, 168, 95", "232, 200, 128", "168, 123, 57", "245, 226, 178"];
    for (let i = 0; i < 42; i++) {
      const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.28;
      const speed = 1.6 + Math.random() * 4.4;
      burstParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        r: 2.2 + Math.random() * 2.8,
        life: 1,
        rgb: palette[i % palette.length],
      });
    }
  }

  /* -------------------------------------------------------------------
     Gentle Web Audio Ambient Harp Chime (no external MP3 needed)
     ------------------------------------------------------------------- */
  let audioCtx = null;
  let soundEnabled = false;
  let chimeInterval = null;

  function playChimeNote(freq, duration = 2.8, gainLevel = 0.045) {
    if (!audioCtx || !soundEnabled) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const harmonic = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const hGain = audioCtx.createGain();
    hGain.gain.setValueAtTime(0.18, now);

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  function playOpeningChord() {
    if (!audioCtx || !soundEnabled) return;
    // Warm D-major pentatonic arpeggio
    const notes = [293.66, 369.99, 440.0, 587.33, 739.99];
    notes.forEach((n, i) => {
      window.setTimeout(() => playChimeNote(n, 3.2, 0.04), i * 110);
    });
  }

  function toggleSound() {
    const btn = $("#soundToggleBtn");
    if (!audioCtx) {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) {
        showToast("Audio not supported in this browser");
        return;
      }
      audioCtx = new AudioContextCtor();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    soundEnabled = !soundEnabled;
    btn?.setAttribute("aria-pressed", String(soundEnabled));

    if (soundEnabled) {
      playOpeningChord();
      const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
      chimeInterval = window.setInterval(() => {
        const note = scale[Math.floor(Math.random() * scale.length)];
        playChimeNote(note, 3.6, 0.025);
      }, 2400);
      showToast(t("soundOnToast"));
    } else {
      window.clearInterval(chimeInterval);
      showToast(t("soundOffToast"));
    }
  }

  /* -------------------------------------------------------------------
     Theme Switcher (Ivory Daylight / Candlelight Evening)
     ------------------------------------------------------------------- */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === "evening" || saved === "ivory") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    updateThemeLabel();

    $("#themeToggleBtn")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "evening" ? "ivory" : "evening";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_KEYS.theme, next);
      updateThemeLabel();
      showToast(next === "evening" ? t("themeEveningToast") : t("themeDaylightToast"));
    });
  }

  function updateThemeLabel() {
    const isEvening = document.documentElement.getAttribute("data-theme") === "evening";
    const label = $("#themeLabel");
    if (label) label.textContent = isEvening ? t("themeDaylight") : t("themeEvening");
    const metaTheme = $('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isEvening ? "#15110d" : "#faf8f4");
  }

  /* -------------------------------------------------------------------
     Wax-Seal Envelope Gate
     ------------------------------------------------------------------- */
  function openInvitation(originEvent) {
    const gate = $("#envelopeGate");
    const envCard = $("#envelopeCard");
    const folio = $("#invitationFolio");
    if (!gate || !folio) return;

    const btn = $("#openSealBtn");
    const rect = btn ? btn.getBoundingClientRect() : null;
    const ox = originEvent?.clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const oy = originEvent?.clientY || (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);

    triggerGoldBurst(ox, oy);
    if (soundEnabled) playOpeningChord();

    envCard?.classList.add("is-unsealing");

    window.setTimeout(() => {
      gate.classList.add("is-opening");
      document.body.classList.remove("is-locked");
      folio.setAttribute("aria-hidden", "false");
      folio.classList.add("is-revealed");
      revealVisibleElements();
    }, 360);
  }

  function replayEnvelope() {
    const gate = $("#envelopeGate");
    const envCard = $("#envelopeCard");
    const folio = $("#invitationFolio");
    if (!gate || !folio) return;

    window.scrollTo({ top: 0, behavior: "smooth" });
    envCard?.classList.remove("is-unsealing");
    gate.classList.remove("is-opening");
    folio.setAttribute("aria-hidden", "true");
    document.body.classList.add("is-locked");
  }

  /* -------------------------------------------------------------------
     3D Gold-Foil Card Tilt & Specular Sheen
     ------------------------------------------------------------------- */
  function initFoilCardTilt() {
    const card = $("#foilCard");
    if (!card || prefersReducedMotion) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 7.5;
      const ry = (px - 0.5) * 9.5;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* -------------------------------------------------------------------
     Desktop Cursor Halo
     ------------------------------------------------------------------- */
  function initCursorHalo() {
    const halo = $("#cursorHalo");
    if (!halo || prefersReducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    window.addEventListener(
      "pointermove",
      (e) => {
        halo.style.opacity = "1";
        halo.style.left = `${e.clientX}px`;
        halo.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );
    document.addEventListener("mouseleave", () => {
      halo.style.opacity = "0";
    });
  }

  /* -------------------------------------------------------------------
     Live Countdown (Asia/Colombo UTC+05:30)
     ------------------------------------------------------------------- */
  let countdownTarget = "poruwa";

  function getTargetTimestamp() {
    const timeStr =
      countdownTarget === "poruwa" ? CFG.schedule.poruwaTime24 : CFG.schedule.arrivalTime24;
    return new Date(`${CFG.schedule.dateISO}T${timeStr}:00${CFG.schedule.utcOffset}`).getTime();
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = getTargetTimestamp() - now;

    const elDays = $("#cdDays");
    const elHours = $("#cdHours");
    const elMins = $("#cdMinutes");
    const elSecs = $("#cdSeconds");
    const caption = $("#countdownCaption");

    if (diff <= 0) {
      if (elDays) elDays.textContent = "000";
      if (elHours) elHours.textContent = "00";
      if (elMins) elMins.textContent = "00";
      if (elSecs) elSecs.textContent = "00";
      if (caption) caption.textContent = t("cdStarted");
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (elDays) elDays.textContent = String(days).padStart(3, "0");
    if (elHours) elHours.textContent = String(hours).padStart(2, "0");
    if (elMins) elMins.textContent = String(mins).padStart(2, "0");
    if (elSecs) elSecs.textContent = String(secs).padStart(2, "0");

    if (caption) {
      caption.textContent =
        countdownTarget === "poruwa" ? t("cdCaptionPoruwa") : t("cdCaptionArrival");
    }
  }

  function initCountdown() {
    const poruwaBtn = $("#targetPoruwa");
    const arrivalBtn = $("#targetArrival");

    const setTarget = (mode) => {
      countdownTarget = mode;
      poruwaBtn?.classList.toggle("is-active", mode === "poruwa");
      poruwaBtn?.setAttribute("aria-selected", String(mode === "poruwa"));
      arrivalBtn?.classList.toggle("is-active", mode === "arrival");
      arrivalBtn?.setAttribute("aria-selected", String(mode === "arrival"));
      updateCountdown();
    };

    poruwaBtn?.addEventListener("click", () => setTarget("poruwa"));
    arrivalBtn?.addEventListener("click", () => setTarget("arrival"));

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  /* -------------------------------------------------------------------
     Render Timeline, Poruwa Rituals & Venue Metadata
     ------------------------------------------------------------------- */
  function renderDynamicContent() {
    const events = (I18N[currentLang] && I18N[currentLang].events) || CFG.schedule.events;
    const rituals = (I18N[currentLang] && I18N[currentLang].poruwaRituals) || CFG.poruwaRituals;
    const highlights =
      (I18N[currentLang] && I18N[currentLang].venueHighlights) || CFG.venue.highlights;
    const guideOpen = $("#poruwaGuide") ? !$("#poruwaGuide").hidden : false;

    const tlList = $("#timelineList");
    if (tlList) {
      tlList.innerHTML = "";
      events.forEach((ev) => {
        const item = document.createElement("article");
        item.className = `timeline-item${ev.highlight ? " is-highlight" : ""}`;

        const top = document.createElement("div");
        top.className = "tl-top";
        const timeEl = document.createElement("span");
        timeEl.className = "tl-time";
        timeEl.textContent = ev.time;
        const subEl = document.createElement("span");
        subEl.className = "tl-subtitle";
        subEl.textContent = ev.subtitle;
        top.append(timeEl, subEl);

        const titleEl = document.createElement("h3");
        titleEl.className = "tl-title";
        titleEl.textContent = ev.title;

        const descEl = document.createElement("p");
        descEl.className = "tl-desc";
        descEl.textContent = ev.description;

        item.append(top, titleEl, descEl);

        if (ev.expandable) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "tl-expand-btn";
          btn.textContent = guideOpen ? t("hidePoruwa") : t("explorePoruwa");
          btn.addEventListener("click", () => {
            const guide = $("#poruwaGuide");
            if (!guide) return;
            const willOpen = guide.hidden;
            guide.hidden = !willOpen;
            btn.textContent = willOpen ? t("hidePoruwa") : t("explorePoruwa");
            if (willOpen) {
              guide.classList.add("is-visible");
              guide.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
          });
          item.appendChild(btn);
        }

        tlList.appendChild(item);
      });
    }

    const ritualsGrid = $("#poruwaRitualsGrid");
    if (ritualsGrid) {
      ritualsGrid.innerHTML = "";
      rituals.forEach((r) => {
        const card = document.createElement("div");
        card.className = "ritual-card";
        const h4 = document.createElement("h4");
        h4.textContent = r.title;
        const p = document.createElement("p");
        p.textContent = r.note;
        card.append(h4, p);
        ritualsGrid.appendChild(card);
      });
    }

    const metaList = $("#venueMetaList");
    if (metaList) {
      metaList.innerHTML = "";
      highlights.forEach((item) => {
        const box = document.createElement("div");
        box.className = "venue-meta-item";
        const dt = document.createElement("dt");
        dt.textContent = item.label;
        const dd = document.createElement("dd");
        dd.textContent = item.value;
        box.append(dt, dd);
        metaList.appendChild(box);
      });
    }
  }

  /* -------------------------------------------------------------------
     Calendar Links (.ics download & Google Calendar)
     ------------------------------------------------------------------- */
  function initCalendarActions() {
    const startUtc = "20270513T040000Z"; // 09:30 AM IST (UTC+5:30)
    const endUtc = "20270513T103000Z";   // 04:00 PM IST (UTC+5:30)

    const gCalUrl =
      `https://calendar.google.com/calendar/render?action=TEMPLATE` +
      `&text=${encodeURIComponent(CFG.calendar.title)}` +
      `&dates=${startUtc}/${endUtc}` +
      `&details=${encodeURIComponent(CFG.calendar.description)}` +
      `&location=${encodeURIComponent(CFG.venue.fullAddress)}`;

    const gLink = $("#googleCalLink");
    if (gLink) gLink.href = gCalUrl;

    $("#openCalendarBtn")?.addEventListener("click", () => {
      const icsLines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Pramodya & Ashan Wedding//EN",
        "BEGIN:VEVENT",
        `UID:pramodya-ashan-20270513@wedding-invite`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
        `DTSTART:${startUtc}`,
        `DTEND:${endUtc}`,
        `SUMMARY:${CFG.calendar.title}`,
        `LOCATION:${CFG.venue.fullAddress}`,
        `DESCRIPTION:${CFG.calendar.description.replace(/\n/g, "\\n")}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Pramodya-and-Ashan-Wedding-2027.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(t("icsSavedToast"));
    });
  }

  /* -------------------------------------------------------------------
     Copy Address & Share Link Utilities
     ------------------------------------------------------------------- */
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  function initVenueCopy() {
    $("#copyAddressBtn")?.addEventListener("click", () => {
      copyText(CFG.venue.fullAddress, t("addressCopiedToast"));
    });
  }

  /* -------------------------------------------------------------------
     Digital Keepsake Blessings Wall (localStorage persisted)
     ------------------------------------------------------------------- */
  function loadBlessings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.blessings);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBlessings(list) {
    try {
      localStorage.setItem(STORAGE_KEYS.blessings, JSON.stringify(list));
    } catch {
      /* ignore quota errors */
    }
  }

  function renderBlessings() {
    const container = $("#blessingsList");
    if (!container) return;
    const items = loadBlessings();
    container.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.style.gridColumn = "1 / -1";
      empty.style.textAlign = "center";
      empty.style.color = "var(--ink-muted)";
      empty.style.fontFamily = "var(--font-serif)";
      empty.style.fontStyle = "italic";
      empty.style.fontSize = "1.1rem";
      empty.textContent = t("blessingEmpty");
      container.appendChild(empty);
      return;
    }

    items.forEach((b) => {
      const card = document.createElement("article");
      card.className = "blessing-note";
      const quote = document.createElement("p");
      quote.className = "blessing-quote";
      quote.textContent = `“${b.message}”`;
      const meta = document.createElement("div");
      meta.className = "blessing-meta";
      const author = document.createElement("span");
      author.textContent = b.author;
      const date = document.createElement("span");
      date.className = "blessing-date";
      date.textContent = b.date;
      meta.append(author, date);
      card.append(quote, meta);
      container.appendChild(card);
    });
  }

  function initBlessings() {
    renderBlessings();
    $("#blessingForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const authorInput = $("#blessingAuthor");
      const msgInput = $("#blessingMessage");
      const author = authorInput?.value.trim();
      const message = msgInput?.value.trim();
      if (!author || !message) return;

      const list = loadBlessings();
      list.unshift({
        author,
        message,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      });
      saveBlessings(list);
      renderBlessings();
      if (msgInput) msgInput.value = "";
      triggerGoldBurst(window.innerWidth / 2, window.innerHeight * 0.6);
      showToast(t("blessingPostedToast"));
    });
  }

  /* -------------------------------------------------------------------
     Modals: Regrets Composer & Host Share Studio
     ------------------------------------------------------------------- */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    const firstInput = el.querySelector("input, select, textarea, button");
    firstInput?.focus();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  function initModals() {
    $("#openRegretsModalBtn")?.addEventListener("click", () => openModal("regretsModal"));
    $("#openShareStudioBtn")?.addEventListener("click", () => {
      updateStudioUrl();
      openModal("shareStudioModal");
    });

    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
    });

    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $$(".modal-backdrop").forEach((m) => {
          m.hidden = true;
        });
      }
    });

    // Regrets Form -> WhatsApp
    $("#regretsForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const guest = $("#regretGuestName")?.value.trim() || "A guest";
      const recKey = $("#regretRecipient")?.value || "ashan";
      const note =
        $("#regretNote")?.value.trim() ||
        "Sending our warmest wishes for your wedding on 13 May 2027. Sadly, we won't be able to attend in person.";
      const contact = recKey === "pramodya" ? CFG.rsvp.contacts[1] : CFG.rsvp.contacts[0];
      const text = `Dear ${contact.name},\n\nFrom: ${guest}\n\n${note}`;
      const url = `https://wa.me/${contact.waNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      closeModal("regretsModal");
      showToast(`${t("openingWaPrefix")}${contact.name}`);
    });

    // Host Share Studio
    const studioLangEl = $("#studioLang");
    const prefixEl = $("#studioPrefix");
    const nameEl = $("#studioName");
    studioLangEl?.addEventListener("change", updateStudioUrl);
    prefixEl?.addEventListener("change", updateStudioUrl);
    nameEl?.addEventListener("input", updateStudioUrl);

    $("#copyCustomUrlBtn")?.addEventListener("click", () => {
      const val = $("#studioGeneratedUrl")?.value;
      if (val) copyText(val, t("linkCopiedToast"));
    });

    $("#shareWhatsAppStudioBtn")?.addEventListener("click", () => {
      const preview = $("#studioPreview")?.textContent || t("defaultCardGuest");
      const url = $("#studioGeneratedUrl")?.value || window.location.href;
      const targetLang = $("#studioLang")?.value || currentLang;
      const pack = I18N[targetLang] || I18N.en;
      const msg = pack.waInviteMessage(preview, url);
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
  }

  function updateStudioUrl() {
    const targetLang = $("#studioLang")?.value || currentLang;
    const prefix = $("#studioPrefix")?.value ?? "";
    const defaultSample = targetLang === "si" ? "කසුන් සහ නිමාලි පෙරේරා" : "Kasun & Nimali Perera";
    const name = $("#studioName")?.value.trim() || defaultSample;
    const full = prefix ? `${prefix} ${name}` : name;

    const preview = $("#studioPreview");
    if (preview) preview.textContent = full;

    const urlInput = $("#studioGeneratedUrl");
    if (urlInput) {
      const base = window.location.href.split("?")[0].split("#")[0];
      const langParam = targetLang === "si" ? "&lang=si" : "";
      urlInput.value = `${base}?guest=${encodeURIComponent(full)}${langParam}`;
    }
  }

  /* -------------------------------------------------------------------
     Scroll Progress, Golden Thread & Reveal Choreography
     ------------------------------------------------------------------- */
  let revealObserver = null;

  function initScrollEffects() {
    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      const bar = $("#navProgressBar");
      if (bar) bar.style.width = `${pct}%`;

      // Golden thread fill for Timeline
      const tlWrap = $(".timeline-wrap");
      const threadFill = $("#timelineThreadFill");
      if (tlWrap && threadFill) {
        const rect = tlWrap.getBoundingClientRect();
        const viewMid = window.innerHeight * 0.65;
        const progress = Math.max(0, Math.min(1, (viewMid - rect.top) / rect.height));
        threadFill.style.height = `${(progress * 100).toFixed(1)}%`;
      }

      // Active chapter link highlight
      const sections = ["card", "countdown", "timeline", "venue", "rsvp"];
      let activeId = "card";
      for (const id of sections) {
        const sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= 160) {
          activeId = id;
        }
      }
      $$(".nav-links a").forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${activeId}`);
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  function revealVisibleElements() {
    $$(".reveal").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
      }
    });
  }

  /* -------------------------------------------------------------------
     Initialize Everything
     ------------------------------------------------------------------- */
  function init() {
    initTheme();
    initLanguageSwitcher();
    initCalendarActions();
    initVenueCopy();
    initCountdown();
    initBlessings();
    initModals();
    initGoldDust();
    initFoilCardTilt();
    initCursorHalo();
    initScrollEffects();

    applyLanguage(currentLang, false);

    $("#closePoruwaGuide")?.addEventListener("click", () => {
      const guide = $("#poruwaGuide");
      if (guide) guide.hidden = true;
      const expandBtn = $(".tl-expand-btn");
      if (expandBtn) expandBtn.textContent = t("explorePoruwa");
    });

    $("#soundToggleBtn")?.addEventListener("click", toggleSound);
    $("#openSealBtn")?.addEventListener("click", openInvitation);
    $("#skipEnvelopeBtn")?.addEventListener("click", openInvitation);
    $("#replaySealBtn")?.addEventListener("click", replayEnvelope);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
