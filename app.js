(() => {
  /* 1. Vertical Hero Player + Main Hero Rotating CD Artwork */
  const tracks = {
    miryang: {
      type: "audio",
      src: "media/audio/miryang_arirang.mp3",
      art: "media/photos/trad_04.jpg",
      title: "Miryang Arirang",
      caption: "Miryang Arirang — National Gugak Center Orchestra",
    },
    jindo: {
      type: "audio",
      src: "media/audio/jindo_arirang.mp3",
      art: "media/photos/trad_02.jpg",
      title: "Jindo Arirang",
      caption: "Jindo Arirang — National Theater of Korea Simcheongga",
    },
    gangnam: {
      type: "youtube",
      videoId: "9bZkp7q19f0",
      art: "https://i.ytimg.com/vi/9bZkp7q19f0/hqdefault.jpg",
      title: "PSY — Gangnam Style",
      caption: "PSY — Gangnam Style (2012) · officialpsy",
    },
  };

  const audio = document.getElementById("arirang-audio");
  const audioFill = document.getElementById("audio-fill");
  const audioRail = document.getElementById("audio-rail");
  const audioTime = document.getElementById("audio-time");
  const progressRow = document.getElementById("audio-progress-row");
  const heroYtFrame = document.getElementById("hero-yt-frame");
  const cdDisc = document.getElementById("cd-disc");
  const cdArt = document.getElementById("cd-art");
  const cdStatus = document.getElementById("cd-status");
  const cdCaptionTitle = document.getElementById("cd-caption-title");
  const gramophoneAssembly = document.getElementById("gramophone-assembly");
  const trackRows = document.querySelectorAll(".track-row[data-track]");

  let currentTrackKey = "miryang";
  let isPlayingState = false;

  function fmtTime(sec) {
    if (!Number.isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function syncPlayerUI() {
    trackRows.forEach((row) => {
      const key = row.getAttribute("data-track");
      const active = key === currentTrackKey;
      row.classList.toggle("is-active", active);
      row.classList.toggle("is-playing", active && isPlayingState);
    });
    if (cdDisc) cdDisc.classList.toggle("is-spinning", isPlayingState);
    if (gramophoneAssembly) gramophoneAssembly.classList.toggle("is-playing", isPlayingState);
    if (cdStatus) cdStatus.textContent = isPlayingState ? "Now playing" : "Paused · Click disc to play";
  }

  function playTrack(key) {
    const t = tracks[key];
    if (!t) return;

    if (key === currentTrackKey && isPlayingState) {
      if (t.type === "youtube") {
        heroYtFrame.src = "";
      } else {
        audio.pause();
      }
      isPlayingState = false;
      syncPlayerUI();
      return;
    }

    currentTrackKey = key;
    if (cdArt) {
      cdArt.src = t.art;
      cdArt.alt = `${t.title} artwork`;
    }
    if (cdCaptionTitle) {
      cdCaptionTitle.textContent = t.caption;
    }

    if (t.type === "youtube") {
      audio.pause();
      progressRow.hidden = true;
      heroYtFrame.src = `https://www.youtube.com/embed/${t.videoId}?autoplay=1&rel=0&playsinline=1`;
      isPlayingState = true;
      syncPlayerUI();
    } else {
      heroYtFrame.src = "";
      progressRow.hidden = false;
      if (!audio.src.endsWith(t.src)) {
        audio.src = t.src;
        audioFill.style.width = "0%";
      }
      audio.play().catch(() => {});
      isPlayingState = true;
      syncPlayerUI();
    }
  }

  if (audio && trackRows.length) {
    trackRows.forEach((row) => {
      row.addEventListener("click", () => {
        playTrack(row.getAttribute("data-track"));
      });
    });

    if (cdDisc) {
      cdDisc.addEventListener("click", () => {
        playTrack(currentTrackKey);
      });
    }

    audio.addEventListener("play", () => {
      isPlayingState = true;
      syncPlayerUI();
    });

    audio.addEventListener("pause", () => {
      if (tracks[currentTrackKey].type === "audio") {
        isPlayingState = false;
        syncPlayerUI();
      }
    });

    audio.addEventListener("ended", () => {
      isPlayingState = false;
      audioFill.style.width = "0%";
      syncPlayerUI();
    });

    audio.addEventListener("timeupdate", () => {
      const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
      audioFill.style.width = `${pct}%`;
      audioTime.textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(audio.duration)}`;
    });

    audio.addEventListener("loadedmetadata", () => {
      audioTime.textContent = `0:00 / ${fmtTime(audio.duration)}`;
    });

    audioRail.addEventListener("click", (e) => {
      if (!audio.duration) return;
      const rect = audioRail.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      audio.currentTime = ratio * audio.duration;
    });
  }

  /* 2. Traditional Forms Explorer Tabs */
  const explorerData = {
    minyo: [
      {
        title: "Work songs",
        han: "nodongyo · 노동요",
        desc: "Sung by farmers, fishers, and household workers to keep a steady group rhythm during hard physical labor.",
      },
      {
        title: "Ritual songs",
        han: "uisikyo · 의식요",
        desc: "Performed during family ceremonies, funerals, and seasonal village prayers for safety and good harvests.",
      },
      {
        title: "Play songs",
        han: "yuhuiyo · 유희요",
        desc: "Shared during village gatherings, seasonal festivals, and local games to build community ties.",
      },
    ],
    tori: [
      {
        title: "Menaritori",
        han: "메나리토리",
        desc: "Regional melodic style associated with eastern and southeastern folk traditions across the Korean peninsula.",
      },
      {
        title: "Susimgatori & Gyeongtori",
        han: "수심가토리 · 경토리",
        desc: "Distinct vocal ornaments and melodic shapes reflecting northwestern and central Gyeonggi dialects.",
      },
      {
        title: "Yukjabaegitori",
        han: "육자배기토리",
        desc: "Expressive southwestern folk mode known for strong vibrato and dramatic descending cadence.",
      },
    ],
    pansori: [
      {
        title: "Chunhyangga & Simcheongga",
        han: "춘향가 · 심청가",
        desc: "Two of the five surviving stories from twelve older narratives, highlighting loyalty and filial devotion.",
      },
      {
        title: "Sugungga & Heungboga",
        han: "수궁가 · 흥보가",
        desc: "Blend sharp social satire, humor, and human warmth through solo singing (chang) and spoken lines (aniri).",
      },
      {
        title: "Jeokbyeokga",
        han: "적벽가",
        desc: "Dramatic battle narrative driven by rhythmic cycles (jangdan) from slow jinyangjo to fast hwimori.",
      },
    ],
  };

  const explorerGrid = document.getElementById("explorer-grid");
  const explorerTabs = document.querySelectorAll("[data-explorer]");

  function renderExplorer(key) {
    const items = explorerData[key] || [];
    explorerGrid.innerHTML = items
      .map(
        (item) => `
        <div class="explorer-item">
          <span class="explorer-item-han">${item.han}</span>
          <div class="explorer-item-title">${item.title}</div>
          <p class="explorer-item-desc">${item.desc}</p>
        </div>`
      )
      .join("");
  }

  if (explorerGrid) {
    renderExplorer("minyo");
    explorerTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-explorer");
        explorerTabs.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderExplorer(key);
      });
    });
  }

  /* 3. Interactive Historical Timeline (1907–2024) */
  const timelineData = {
    "1907": {
      era: "1907 · Korean Empire",
      title: "Gugak enters official use",
      body: "The Korean Empire formally adopted the term gugak (national music) in 1907 to distinguish Korean court music from a newly formed Western-style military band. At the same time, traveling professional singers were polishing village songs into tongsok minyo for listening and public entertainment.",
      facts: [
        "Gugak literally means national music (Kim, National Gugak Center)",
        "Tongsok minyo preserved regional tori styles such as Arirang while reaching wider audiences",
        "Early sound recordings and radio broadcasts later carried folk songs nationwide",
      ],
      img: "media/photos/trad_01.jpg",
      imgAlt: "Traditional Korean music performance at Changdeokgung Palace",
      credit: "Photo: Korea.net / KOCIS · CC BY-SA 2.0",
    },
    "1923": {
      era: "1923 – 1956 · Early popular songs & radio",
      title: "Daejunggayo, war songs, and radio dramas",
      body: "Modern Korean popular songs (daejunggayo) emerged around 1923 with Huimangga, which set Korean lyrics to a foreign melody. After liberation in 1945 and the Korean War, songs such as Be Strong, Geum-soon (1953) comforted displaced refugees, while radio dramas from 1956 turned theme songs into national hits.",
      facts: [
        "National Gugak Center opened in 1951 to preserve royal court and folk arts",
        "Radio broadcasts and phonograph records transformed listening from village gatherings to home media",
        "1950s–1970s films and radio dramas made popular theme songs part of everyday life",
      ],
      img: "media/photos/hist_02.jpg",
      imgAlt: "1940-1941 vintage Philco console radio and phonograph",
      credit: "Photo: Joe Haupt · CC BY-SA 2.0 (1940–1941 console radio & record cutter)",
    },
    "1960s": {
      era: "1960s – 1975 · Modernization & censorship",
      title: "Modified instruments, fusion gugak, and state censorship",
      body: "Traditional music did not stay frozen. Mid-twentieth-century gugak orchestras modified traditional instruments for stronger stage volume, added Western and electronic instruments, and built changjak gugak in the 1960s. Meanwhile, popular songs faced heavy government censorship in 1967 (108 songs banned) and 1975 (222 songs banned).",
      facts: [
        "Pansori designated National Intangible Cultural Heritage in 1964",
        "Changjak gugak (1960s) and fusion gugak (1990s) opened traditional music to new composers",
        "State censorship in 1967 and 1975 restricted popular music lyrics and broadcasts",
      ],
      img: "media/photos/hist_03_modern_gugak.jpg",
      imgAlt: "Modern National Gugak Center concert stage",
      credit: "Photo: Lee Jeong Woo / MCST · CC BY-SA 2.0",
    },
    "1990s": {
      era: "1990s · Youth shift & birth of K-pop",
      title: "CDs, music videos, and the agency-idol system",
      body: "In the 1990s, compact discs, television music videos, and youth rap and reggae acts like Seo Taiji and Boys shifted the Korean music market toward teenagers. By the late 1990s, companies such as SM Entertainment and JYP Entertainment built the agency-idol system, launching modern K-pop as its own distinct genre.",
      facts: [
        "Early Hallyu began with Korean TV dramas gaining popularity in China in 1997",
        "Agencies trained young artists in vocals, dance, rap, acting, and foreign languages before debut",
        "Foreign media like Billboard and Channel V popularized the term K-pop across East Asia",
      ],
      img: "media/photos/kpop_01.jpg",
      imgAlt: "K-pop group Crayon Pop performing at the 2015 Summer K-POP Festival",
      credit: "Photo: Jeon Han / Korea.net · CC BY-SA 2.0",
    },
    "2012": {
      era: "2012 – 2024 · Global reach & legal heritage protection",
      title: "Global charts alongside the 2024 Gugak Promotion Act",
      body: "Online video and social media carried K-pop to Europe and the Americas: PSY reached Billboard Hot 100 number two in 2012, and BTS topped the Billboard album chart with a Korean-language album in May 2018. In parallel, South Korea enforced the Gugak Promotion Act in July 2024 to support both classical heritage and modern creative reinterpretations.",
      facts: [
        "UNESCO added pansori to the Representative List in 2008 (Masterpiece in 2003)",
        "K-pop ranked first as the immediate image of Korea for eight straight years since 2017",
        "July 2024 Gugak Promotion Act legally protects traditional arts and contemporary fusion",
      ],
      img: "media/photos/kpop_02.jpg",
      imgAlt: "Red Velvet at Music Bank fan meeting in June 2024",
      credit: "Photo: TV10 · CC BY 3.0 (June 2024)",
    },
  };

  const timelineSteps = document.querySelectorAll("[data-era]");
  const tlEra = document.getElementById("tl-era");
  const tlTitle = document.getElementById("tl-title");
  const tlBody = document.getElementById("tl-body");
  const tlFacts = document.getElementById("tl-facts");
  const tlImg = document.getElementById("tl-img");
  const tlCredit = document.getElementById("tl-credit");

  function renderTimeline(key) {
    const item = timelineData[key];
    if (!item) return;
    tlEra.textContent = item.era;
    tlTitle.textContent = item.title;
    tlBody.textContent = item.body;
    tlFacts.innerHTML = item.facts
      .map((f) => `<li><span class="fact-dot"></span><span>${f}</span></li>`)
      .join("");
    tlImg.src = item.img;
    tlImg.alt = item.imgAlt;
    tlImg.dataset.credit = item.credit;
    tlCredit.textContent = item.credit;
  }

  if (tlTitle) {
    renderTimeline("1907");
    timelineSteps.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-era");
        timelineSteps.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderTimeline(key);
      });
    });
  }

  /* 4. Lightbox for Real Photographs */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll("[data-zoom]").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCap.textContent = img.dataset.credit || img.alt;
      lightbox.classList.add("is-open");
      lightboxClose.focus();
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("is-open");
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  /* 5. Click-to-Play YouTube Video Facades (Always plays inline in place) */
  function bindYtFacade(btn) {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-yt-id");
      const title = btn.getAttribute("data-yt-title") || "YouTube video player";
      const frame = btn.parentElement;
      if (!id || !frame) return;
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = title;
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      iframe.setAttribute(
        "allow",
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      );
      iframe.allowFullscreen = true;
      frame.innerHTML = "";
      frame.appendChild(iframe);
    });
  }

  document.querySelectorAll(".yt-facade[data-yt-id]").forEach(bindYtFacade);

  /* 6. Dark Mode Toggle (Warm Dark palette with localStorage) */
  const themeToggle = document.getElementById("theme-toggle");
  const themeMoon = document.getElementById("theme-moon");
  const themeSun = document.getElementById("theme-sun");

  function applyTheme(mode) {
    const isDark = mode === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    if (themeMoon && themeSun) {
      themeMoon.style.display = isDark ? "none" : "block";
      themeSun.style.display = isDark ? "block" : "none";
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  const savedTheme = localStorage.getItem("kma-theme");
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("kma-theme", next);
      applyTheme(next);
    });
  }

  /* 7. Scroll-Reveal Card Animations */
  const revealTargets = document.querySelectorAll(
    ".section-header, .editorial-row, .explorer-panel, .video-card, .timeline-layout, .kpop-top-grid, .stat-card, .data-layout, .table-wrap, .outlook-grid, .citation-item, .credits-card"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /* 8. Mobile Menu Toggle */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
