/**
 * Easy profile configuration — edit everything about your page right here!
 */
const PROFILE_CONFIG = {
  displayName: "Fluffy",
  badge: "DEV",
  avatar: "assets/avatar.jpg",
  backgroundBunny: "assets/bunny-bg.gif",

  // Starting counter value (increments once per browser session via localStorage)
  baseViews: 49,

  // Localized texts for EN / RU toggle
  i18n: {
    en: {
      tagline: "Drawing · Design · Coding ✨",
      bio: "Hi! I'm a young furry femboy who is into drawing and design, and I'm currently learning programming.",
      info: [
        { label: "Age:", value: "23" },
        { label: "Orientation:", value: "Pansexual" },
        { label: "Fursona:", value: "Bunny / Rabbit" },
        { label: "Role:", value: "Bottom / Submissive" },
      ],
      viewsTitle: "Profile views",
      discordCopied: (handle) => `Discord copied: ${handle} — opening Discord`,
      soundOn: "Music playing ♪",
      soundOff: "Music paused",
      boopMsg: "Boop! ✨",
    },
    ru: {
      tagline: "Рисование · Дизайн · Кодинг ✨",
      bio: "Привет! Я молодой фурри-фембой, увлекаюсь рисованием и дизайном, а сейчас изучаю программирование.",
      info: [
        { label: "Возраст:", value: "23" },
        { label: "Ориентация:", value: "Пансексуал" },
        { label: "Фурсона:", value: "Зайка / Кролик" },
        { label: "Роль:", value: "Нижний / Сабмиссив" },
      ],
      viewsTitle: "Просмотры профиля",
      discordCopied: (handle) => `Discord скопирован: ${handle} — открываю Discord`,
      soundOn: "Музыка играет ♪",
      soundOff: "Музыка на паузе",
      boopMsg: "Буп! ✨",
    },
  },

  // Photo slideshow gallery (add or remove images right here!)
  gallery: [
    "assets/gallery/photo-1.jpg",
    "assets/gallery/photo-2.jpg",
    "assets/gallery/photo-3.jpg",
    "assets/gallery/photo-4.jpg",
    "assets/gallery/photo-5.jpg",
    "assets/gallery/photo-6.jpg",
    "assets/gallery/photo-7.jpg",
  ],
  galleryIntervalMs: 4500,

  // Replace these URLs and handles with your real links
  socials: [
    {
      id: "vrchat",
      label: "VRChat",
      url: "https://vrchat.com/home/user/usr_65a40cf3-ebff-4940-8ce0-93078de7100d",
      className: "social-vrchat",
      icon: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="12.5" rx="3.2" fill="currentColor"/><path d="M8.2 17L6.8 20.4L11.4 17H8.2Z" fill="currentColor"/><text x="12" y="13" text-anchor="middle" fill="#171923" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="6.4" font-weight="800" letter-spacing="-0.2">VRC</text></svg>`,
    },
    {
      id: "telegram",
      label: "Telegram (@lyubitel2003)",
      url: "https://t.me/lyubitel2003",
      className: "social-telegram",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.43 4.28a1.1 1.1 0 0 0-1.18-.18L3.48 11.12c-.78.32-.74 1.44.06 1.71l4.46 1.48 1.71 5.18c.22.68 1.09.84 1.54.29l2.49-3.03 4.74 3.45c.58.42 1.4.12 1.56-.58l2.58-14.2a1.1 1.1 0 0 0-.19-1.14zM9.42 14.13l8.63-5.38-6.64 6.99-.26 2.91-1.36-4.12-.37-.4z"/></svg>`,
    },
    {
      id: "discord",
      label: "Discord",
      copyText: "lyubitel_69",
      url: "https://discord.com/users/458582505252061184",
      className: "social-discord",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.27 5.33A17.13 17.13 0 0 0 15.05 4a12.3 12.3 0 0 0-.55 1.13 15.86 15.86 0 0 0-4.99 0A12 12 0 0 0 8.95 4a17.07 17.07 0 0 0-4.23 1.33C2.05 9.35 1.32 13.28 1.68 17.15a17.34 17.34 0 0 0 5.19 2.66c.42-.57.79-1.18 1.11-1.82-.61-.23-1.19-.52-1.74-.85.15-.11.29-.22.43-.34 3.36 1.58 7.01 1.58 10.33 0 .14.12.28.23.43.34-.55.33-1.14.62-1.75.85.32.64.69 1.25 1.11 1.82a17.27 17.27 0 0 0 5.2-2.66c.43-4.49-.72-8.38-3.09-11.82zM8.52 14.77c-1.01 0-1.84-.94-1.84-2.09 0-1.16.81-2.1 1.84-2.1 1.04 0 1.86.95 1.84 2.1 0 1.15-.81 2.09-1.84 2.09zm6.96 0c-1.01 0-1.84-.94-1.84-2.09 0-1.16.81-2.1 1.84-2.1 1.04 0 1.86.95 1.84 2.1 0 1.15-.8 2.09-1.84 2.09z"/></svg>`,
    },
    {
      id: "steam",
      label: "Steam",
      url: "https://steamcommunity.com/id/id568789734/",
      className: "social-steam",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-9.96 9.07l5.37 2.22a2.84 2.84 0 0 1 1.61-.5c.05 0 .11 0 .16.01l2.39-3.46v-.05a3.79 3.79 0 1 1 3.79 3.79h-.09l-3.41 2.43c0 .04.01.08.01.12a2.85 2.85 0 0 1-5.65.56L2.4 14.6A10 10 0 1 0 12 2zm-3.2 14.91a2.14 2.14 0 0 0 2.79-1.15 2.13 2.13 0 0 0-1.15-2.79l-1.26-.52a2.14 2.14 0 0 0-.38 4.46zm6.56-5.09a2.52 2.52 0 1 0-2.52-2.52 2.52 2.52 0 0 0 2.52 2.52zm0-4.14a1.62 1.62 0 1 1-1.62 1.62 1.62 1.62 0 0 1 1.62-1.62z"/></svg>`,
    },
    {
      id: "x",
      label: "X (@Fluffy219177482)",
      url: "https://x.com/Fluffy219177482",
      className: "social-x",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/></svg>`,
    },
  ],
};

(() => {
  let currentLang = localStorage.getItem("fluffy_lang") || "en";
  if (!PROFILE_CONFIG.i18n[currentLang]) currentLang = "en";

  const els = {
    heroTitle: document.getElementById("heroTitle"),
    displayName: document.getElementById("displayName"),
    roleBadge: document.getElementById("roleBadge"),
    avatarImg: document.getElementById("avatarImg"),
    bunnyImg: document.getElementById("bunnyImg"),
    bunnyLayer: document.getElementById("bunnyLayer"),
    tagline: document.getElementById("tagline"),
    bioText: document.getElementById("bioText"),
    infoList: document.getElementById("infoList"),
    viewCounterWrap: document.getElementById("viewCounterWrap"),
    viewCount: document.getElementById("viewCount"),
    galleryCard: document.getElementById("galleryCard"),
    galleryViewport: document.getElementById("galleryViewport"),
    galleryTrack: document.getElementById("galleryTrack"),
    galleryCounter: document.getElementById("galleryCounter"),
    galleryPrev: document.getElementById("galleryPrev"),
    galleryNext: document.getElementById("galleryNext"),
    galleryDots: document.getElementById("galleryDots"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxClose: document.getElementById("lightboxClose"),
    lightboxPrev: document.getElementById("lightboxPrev"),
    lightboxNext: document.getElementById("lightboxNext"),
    lightboxCounter: document.getElementById("lightboxCounter"),
    socialDock: document.getElementById("socialDock"),
    toast: document.getElementById("toast"),
    audioToggle: document.getElementById("audioToggle"),
    bgMusic: document.getElementById("bgMusic"),
    profileCard: document.getElementById("profileCard"),
    avatarBtn: document.getElementById("avatarBtn"),
    langBtns: document.querySelectorAll(".lang-btn"),
    ambientCanvas: document.getElementById("ambientCanvas"),
  };

  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2400);
  }

  function applyProfile() {
    const t = PROFILE_CONFIG.i18n[currentLang];
    document.documentElement.lang = currentLang;
    document.title = `${PROFILE_CONFIG.displayName} — Bio`;

    els.heroTitle.textContent = PROFILE_CONFIG.displayName;
    els.displayName.textContent = PROFILE_CONFIG.displayName;
    els.roleBadge.textContent = PROFILE_CONFIG.badge;
    els.avatarImg.src = PROFILE_CONFIG.avatar;
    els.bunnyImg.src = PROFILE_CONFIG.backgroundBunny;
    els.tagline.textContent = t.tagline;
    els.bioText.textContent = t.bio;
    els.viewCounterWrap.title = t.viewsTitle;

    els.infoList.innerHTML = "";
    for (const row of t.info) {
      const div = document.createElement("div");
      div.className = "info-row";

      const dt = document.createElement("dt");
      dt.className = "info-label";
      dt.textContent = row.label;

      const dd = document.createElement("dd");
      dd.className = "info-value";
      dd.textContent = row.value;

      div.append(dt, dd);
      els.infoList.appendChild(div);
    }

    els.langBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });
  }

  function renderSocials() {
    els.socialDock.innerHTML = "";
    for (const item of PROFILE_CONFIG.socials) {
      const isCopy = Boolean(item.copyText);
      const node = document.createElement(isCopy && !item.url ? "button" : "a");
      node.className = `social-btn ${item.className}`;
      node.setAttribute("data-tooltip", isCopy ? `${item.label}: ${item.copyText}` : item.label);
      node.setAttribute("aria-label", item.label);
      node.innerHTML = item.icon;

      if (isCopy) {
        if (item.url) {
          node.href = item.url;
          node.target = "_blank";
          node.rel = "noopener noreferrer";
        } else {
          node.type = "button";
        }
        node.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(item.copyText);
          } catch {
            // Fallback when clipboard API is restricted on file://
            const temp = document.createElement("textarea");
            temp.value = item.copyText;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            temp.remove();
          }
          showToast(PROFILE_CONFIG.i18n[currentLang].discordCopied(item.copyText));
        });
      } else {
        node.href = item.url;
        node.target = "_blank";
        node.rel = "noopener noreferrer";
      }

      els.socialDock.appendChild(node);
    }
  }

  // Persistent local view counter starting from 49
  function initViews() {
    const storageKey = "fluffy_bio_views";
    const sessionKey = "fluffy_bio_counted";
    let count = parseInt(localStorage.getItem(storageKey) || "", 10);
    if (Number.isNaN(count) || count < PROFILE_CONFIG.baseViews) {
      count = PROFILE_CONFIG.baseViews;
    }
    if (!sessionStorage.getItem(sessionKey)) {
      if (localStorage.getItem(storageKey)) {
        count += 1;
      }
      localStorage.setItem(storageKey, String(count));
      sessionStorage.setItem(sessionKey, "1");
    }
    els.viewCount.textContent = String(count);
  }

  // Language switch handlers
  els.langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang && PROFILE_CONFIG.i18n[lang] && lang !== currentLang) {
        currentLang = lang;
        localStorage.setItem("fluffy_lang", lang);
        applyProfile();
        renderSocials();
      }
    });
  });

  // Cute boop sparkles on avatar click
  const sparks = ["✨", "♡", "🐾", "⭐"];
  els.avatarBtn.addEventListener("click", (event) => {
    const rect = els.avatarBtn.getBoundingClientRect();
    const originX = event.clientX || rect.left + rect.width / 2;
    const originY = event.clientY || rect.top + rect.height / 2;

    for (let i = 0; i < 6; i++) {
      const span = document.createElement("span");
      span.className = "boop-spark";
      span.textContent = sparks[i % sparks.length];
      span.style.left = `${originX}px`;
      span.style.top = `${originY}px`;
      span.style.setProperty("--dx", `${(Math.random() - 0.5) * 110}px`);
      span.style.setProperty("--dy", `${-40 - Math.random() * 65}px`);
      document.body.appendChild(span);
      setTimeout(() => span.remove(), 950);
    }

    showToast(PROFILE_CONFIG.i18n[currentLang].boopMsg);
  });

  // Gentle mouse glare + subtle bunny parallax (desktop only)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      els.bunnyLayer.style.transform = `translate3d(${-nx * 18}px, ${-ny * 12}px, 0)`;

      const rect = els.profileCard.getBoundingClientRect();
      els.profileCard.style.setProperty("--gx", `${e.clientX - rect.left}px`);
      els.profileCard.style.setProperty("--gy", `${e.clientY - rect.top}px`);
    });
  }

  // Audio player (plays assets/music.mp3 with gentle autoplay + click fallback)
  let isPlaying = false;
  let userMuted = false;

  els.bgMusic.volume = 0.38;

  function setPlayingUI(playing) {
    isPlaying = playing;
    els.audioToggle.classList.toggle("is-playing", playing);
    els.audioToggle.setAttribute("aria-pressed", playing ? "true" : "false");
  }

  async function tryStartMusic(showFeedback = false) {
    try {
      await els.bgMusic.play();
      setPlayingUI(true);
      if (showFeedback) {
        showToast(PROFILE_CONFIG.i18n[currentLang].soundOn);
      }
      return true;
    } catch {
      setPlayingUI(false);
      return false;
    }
  }

  els.audioToggle.addEventListener("click", async (event) => {
    event.stopPropagation();
    const t = PROFILE_CONFIG.i18n[currentLang];
    if (!isPlaying) {
      userMuted = false;
      const started = await tryStartMusic(true);
      if (!started) {
        showToast(t.soundOff);
      }
    } else {
      userMuted = true;
      els.bgMusic.pause();
      setPlayingUI(false);
      showToast(t.soundOff);
    }
  });

  // Attempt autoplay immediately; if the browser blocks it, start on first user gesture
  tryStartMusic(false).then((started) => {
    if (!started) {
      const unlockAudio = async () => {
        if (!userMuted && !isPlaying) {
          await tryStartMusic(false);
        }
        window.removeEventListener("pointerdown", unlockAudio);
        window.removeEventListener("keydown", unlockAudio);
      };
      window.addEventListener("pointerdown", unlockAudio, { once: true });
      window.addEventListener("keydown", unlockAudio, { once: true });
    }
  });

  // Subtle floating dust particles on canvas
  function initAmbientCanvas() {
    if (reduceMotion) return;
    const canvas = els.ambientCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const dots = Array.from({ length: 24 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.08 - Math.random() * 0.18,
      a: 0.12 + Math.random() * 0.25,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) {
          d.y = canvas.height + 10;
          d.x = Math.random() * canvas.width;
        }
        if (d.x < -10) d.x = canvas.width + 10;
        if (d.x > canvas.width + 10) d.x = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 248, ${d.a})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Photo slideshow gallery with auto-advance, touch swipe, keyboard & lightbox
  function initGallery() {
    const photos = PROFILE_CONFIG.gallery || [];
    if (!photos.length || !els.galleryCard) return;

    let activeIdx = 0;
    let autoplayTimer = null;
    let isHovered = false;
    let isLightboxOpen = false;
    const slides = [];
    const dots = [];

    els.galleryTrack.innerHTML = "";
    els.galleryDots.innerHTML = "";

    photos.forEach((src, index) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `Photo ${index + 1}`;
      img.className = "gallery-slide" + (index === 0 ? " is-active" : "");
      img.loading = index < 2 ? "eager" : "lazy";
      img.addEventListener("click", () => openLightbox(index));
      els.galleryTrack.appendChild(img);
      slides.push(img);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gallery-dot" + (index === 0 ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Photo ${index + 1}`);
      dot.setAttribute("aria-selected", index === 0 ? "true" : "false");
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        showSlide(index);
        restartAutoplay();
      });
      els.galleryDots.appendChild(dot);
      dots.push(dot);
    });

    function showSlide(nextIndex) {
      activeIdx = (nextIndex + photos.length) % photos.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === activeIdx);
      });
      dots.forEach((dot, i) => {
        const active = i === activeIdx;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });
      const label = `${activeIdx + 1} / ${photos.length}`;
      els.galleryCounter.textContent = label;
      if (isLightboxOpen) {
        els.lightboxImg.src = photos[activeIdx];
        els.lightboxImg.alt = `Photo ${activeIdx + 1}`;
        els.lightboxCounter.textContent = label;
      }
    }

    function stopAutoplay() {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }

    function restartAutoplay() {
      stopAutoplay();
      if (photos.length <= 1 || isHovered || isLightboxOpen) return;
      autoplayTimer = setInterval(() => {
        showSlide(activeIdx + 1);
      }, PROFILE_CONFIG.galleryIntervalMs || 4500);
    }

    function openLightbox(index) {
      isLightboxOpen = true;
      showSlide(index);
      els.lightbox.hidden = false;
      requestAnimationFrame(() => els.lightbox.classList.add("is-open"));
      stopAutoplay();
    }

    function closeLightbox() {
      isLightboxOpen = false;
      els.lightbox.classList.remove("is-open");
      setTimeout(() => {
        if (!isLightboxOpen) els.lightbox.hidden = true;
      }, 220);
      restartAutoplay();
    }

    els.galleryPrev.addEventListener("click", (e) => {
      e.stopPropagation();
      showSlide(activeIdx - 1);
      restartAutoplay();
    });
    els.galleryNext.addEventListener("click", (e) => {
      e.stopPropagation();
      showSlide(activeIdx + 1);
      restartAutoplay();
    });

    els.galleryCard.addEventListener("mouseenter", () => {
      isHovered = true;
      stopAutoplay();
    });
    els.galleryCard.addEventListener("mouseleave", () => {
      isHovered = false;
      restartAutoplay();
    });

    // Lightbox controls
    els.lightboxClose.addEventListener("click", closeLightbox);
    els.lightboxPrev.addEventListener("click", (e) => {
      e.stopPropagation();
      showSlide(activeIdx - 1);
    });
    els.lightboxNext.addEventListener("click", (e) => {
      e.stopPropagation();
      showSlide(activeIdx + 1);
    });
    els.lightbox.addEventListener("click", (e) => {
      if (e.target === els.lightbox) closeLightbox();
    });

    window.addEventListener("keydown", (e) => {
      if (isLightboxOpen) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") showSlide(activeIdx - 1);
        if (e.key === "ArrowRight") showSlide(activeIdx + 1);
      }
    });

    // Touch swipe support on gallery
    let touchStartX = 0;
    els.galleryViewport.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    els.galleryViewport.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) {
          showSlide(activeIdx + (dx < 0 ? 1 : -1));
          restartAutoplay();
        }
      },
      { passive: true }
    );

    showSlide(0);
    restartAutoplay();
  }

  // Boot
  applyProfile();
  renderSocials();
  initViews();
  initGallery();
  initAmbientCanvas();
})();
