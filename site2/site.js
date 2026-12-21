// ============================================================
// 모든 페이지 공통: 바탕(흐린 꽃잎), 내비, 연락처, 커서, 호버 미리보기,
// 영상 플레이어, 부드러운 스크롤, 등장 모션, 페이지 이동 효과
// 내용은 기존 사이트의 site/data.js 를 그대로 씁니다.
// ============================================================
(function () {
  const S = window.SITE;
  const page = document.body.dataset.page;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  document.documentElement.classList.add("js");

  // ---------- 바탕: 애플뮤직처럼 천천히 흐르는 색 번짐 + 필름 입자 ----------
  // 아주 작은 캔버스에 색 덩어리를 그리고 크게 늘려 흐리게 보여 줌 (가볍고 부드러움)
  const bokeh = document.createElement("div");
  bokeh.className = "bokeh"; bokeh.setAttribute("aria-hidden", "true");
  const bc = document.createElement("canvas");
  bokeh.append(bc);
  const grain = document.createElement("div");
  grain.className = "grain"; grain.setAttribute("aria-hidden", "true");
  document.body.prepend(bokeh, grain);
  const bx2 = bc.getContext("2d");
  const BW = 192, BH = 120;   // (너무 작으면 늘렸을 때 격자 줄무늬가 보여서 두 배로)
  bc.width = BW; bc.height = BH;
  const soft = window.MUSEO_THEME ? (MUSEO_THEME.soft || .82) : page === "home" ? 1 : .82;
  const BLOBS = [  // 중심 x, y (0~1), 크기, 색, 움직이는 폭, 속도, 깊이(스크롤·커서 반응)
    [.12, .1, .62, "228,142,160", .2, .11, .35], [.78, .08, .6, "243,184,193", .18, .09, .2],
    [.86, .74, .5, "184,50,78", .16, .13, .55], [.08, .86, .5, "140,154,82", .14, .1, .7],
    [.45, .9, .44, "246,211,207", .22, .08, .25], [.36, .3, .4, "255,244,236", .2, .12, .15],
    [.96, .2, .3, "154,166,90", .12, .15, .6], [.55, .55, .36, "201,91,114", .24, .07, .45]
  ].map(([x, y, r, c, a, f, d], k) => ({ x, y, r, c: (window.MUSEO_THEME ? MUSEO_THEME.blobs[k % MUSEO_THEME.blobs.length] : c), a, f, d, ph: k * 1.7 }));
  const BASE = window.MUSEO_THEME ? MUSEO_THEME.bg : "#f2e4df";      // 프로젝트 상세는 그 프로젝트 색으로 흐름
  let tx = .5, ty = .5, mxs = .5, mys = .5, glow = 0, glowT = 0, sySm = 0;
  if (canHover) {
    addEventListener("pointermove", e => { tx = e.clientX / Math.max(innerWidth, 1); ty = e.clientY / Math.max(innerHeight, 1); glowT = 1; }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => { glowT = 0; });
  }
  const t0 = performance.now();
  const paint = t => {
    mxs += (tx - mxs) * .05; mys += (ty - mys) * .05; glow += (glowT - glow) * .04;
    sySm += (Math.min(scrollY, 5000) / Math.max(innerHeight, 300) - sySm) * .08;
    if (!isFinite(sySm + mxs + mys + glow)) { sySm = 0; mxs = mys = .5; glow = 0; }   // 창이 숨겨졌다 돌아와도 안전하게
    bx2.globalCompositeOperation = "source-over";
    bx2.globalAlpha = 1; bx2.fillStyle = BASE; bx2.fillRect(0, 0, BW, BH);
    BLOBS.forEach(b => {
      // 두 개의 느린 원운동을 겹쳐서 예측하기 어려운 흐름을 만듦
      let x = b.x + Math.sin(t * b.f + b.ph) * b.a + Math.sin(t * b.f * .53 + b.ph * 2.1) * b.a * .5;
      let y = b.y + Math.cos(t * b.f * .8 + b.ph) * b.a * .8 + Math.cos(t * b.f * .37 + b.ph) * b.a * .4;
      x -= (mxs - .5) * .14 * b.d; y -= (mys - .5) * .12 * b.d;
      y -= Math.sin(sySm * .6 + b.ph) * .14 * b.d; x += Math.cos(sySm * .4 + b.ph) * .08 * b.d;   // 스크롤하면 색이 천천히 자리를 바꿈
      // 커서 가까운 덩어리는 살짝 밀려남
      const dx = x - mxs, dy = y - mys, dd = Math.hypot(dx, dy) || 1;
      if (glow > .01 && dd < .35) { const push = (.35 - dd) * .25 * glow; x += dx / dd * push; y += dy / dd * push; }
      const r = b.r * (1 + Math.sin(t * b.f * 1.3 + b.ph) * .12);
      const X = x * BW, Y = y * BH, R = r * BW;
      const g = bx2.createRadialGradient(X, Y, 0, X, Y, R);
      g.addColorStop(0, `rgba(${b.c},${.95 * soft})`); g.addColorStop(.55, `rgba(${b.c},${.42 * soft})`); g.addColorStop(1, `rgba(${b.c},0)`);
      bx2.fillStyle = g; bx2.fillRect(X - R, Y - R, R * 2, R * 2);
    });
    if (glow > .01) {                                       // 커서를 따라다니는 은은한 빛
      const X = mxs * BW, Y = mys * BH, R = BW * .28;
      const g = bx2.createRadialGradient(X, Y, 0, X, Y, R);
      const gc = window.MUSEO_THEME ? (MUSEO_THEME.dark ? "255,255,255" : "255,255,255") : "255,236,232", ga = window.MUSEO_THEME && MUSEO_THEME.dark ? .22 : .75;
      g.addColorStop(0, `rgba(${gc},${ga * glow})`); g.addColorStop(1, `rgba(${gc},0)`);
      bx2.fillStyle = g; bx2.fillRect(X - R, Y - R, R * 2, R * 2);
    }
  };
  if (still) paint(4);
  else {
    // 배경은 아주 천천히 흘러서 1초에 30번만 그려도 충분함
    let lastPaint = 0;
    const flow = now => {
      requestAnimationFrame(flow);
      if (document.hidden || now - lastPaint < 32) return;
      lastPaint = now;
      paint((now - t0) / 1000);
    };
    requestAnimationFrame(flow);
  }

  // ---------- 내비게이션 ----------
  const nav = document.createElement("header");
  nav.className = "nav";
  const link = (href, label, key) => `<a href="${href}" class="${page === key ? "active" : ""}">${label}</a>`;
  nav.innerHTML = `<a class="nav-logo" href="index.html">${S.name}</a>
    <nav class="nav-links" aria-label="메뉴">${link("projects.html", "Projects", "projects")}<a href="index.html#about" data-about>About</a><a href="${page === "project" ? "index.html#contact" : "#contact"}" data-contact>Contact</a></nav>`;
  document.body.prepend(nav);
  let lastY = scrollY;
  const onScrollNav = () => {
    const y = scrollY;
    // (상단바는 내려도 숨기지 않고 항상 보임)
    nav.classList.toggle("solid", y > 60);
    lastY = y;
  };
  addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  // ---------- 연락처 (맨 밑. 프로젝트 상세 페이지에는 없음 → Contact 누르면 홈 맨 밑으로) ----------
  const noFoot = page === "project";
  const contact = document.createElement("footer");
  contact.className = "contact"; contact.id = "contact";
  contact.innerHTML = `<div class="contact-in">
      <p class="label">Contact</p>
      <p class="contact-lead">함께 만들 이야기가 있다면 편하게 연락 주세요.</p>
      <a class="email" href="mailto:${S.email}" title="누르면 주소가 복사돼요">${S.email}<span class="copied" aria-live="polite">복사 완료</span></a>
      ${S.phone ? `<p class="contact-links"><a href="tel:${S.phone.replace(/[^0-9+]/g, "")}">${S.phone}</a></p>` : ""}
      <div class="contact-links">${S.links.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`).join("")}</div>
    </div>
    <div class="contact-foot"><span>© ${new Date().getFullYear()} ${S.name}</span></div>`;
  if (!noFoot) document.body.append(contact);

  const mail = contact.querySelector(".email");
  mail.addEventListener("click", async e => {
    e.preventDefault();
    let ok = false;
    try { await navigator.clipboard.writeText(S.email); ok = true; } catch (err) {}
    if (!ok) { const t = document.createElement("textarea"); t.value = S.email; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.append(t); t.select(); try { document.execCommand("copy"); } catch (err) {} t.remove(); }
    mail.classList.add("is-copied"); clearTimeout(mail._t); mail._t = setTimeout(() => mail.classList.remove("is-copied"), 1800);
  });

  // Contact 누르면 연락처로 부드럽게 내려가고 살짝 반짝
  const goContact = () => {
    if (window.lenis) lenis.scrollTo(contact, { duration: 1.4 }); else contact.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    contact.classList.remove("flash"); void contact.offsetWidth; contact.classList.add("flash");
  };
  document.addEventListener("click", e => {
    if (!e.target.closest("[data-contact]") || noFoot) return;
    e.preventDefault(); goContact();
  });
  // About: 다른 페이지로 가지 않고 홈의 경력 부분으로 부드럽게 내려감 (다른 페이지에서는 홈으로 가서 그 부분으로)
  const goAbout = (instant) => {
    const el = document.getElementById("about");
    if (!el) return false;
    // Experience 줄이 화면 위쪽에 오게 하되, 그 위(프로젝트 목록)는 보이지 않도록 섹션의 위 여백 안쪽에서 멈춤
    const sec = el.querySelector(".section") || el, row = sec.querySelector(".ha-grid, .split") || sec;
    const pad = parseFloat(getComputedStyle(sec).paddingTop) || 0;
    const y = row.getBoundingClientRect().top + scrollY - Math.max(84, Math.min(130, pad - 16));
    if (window.lenis && !instant) lenis.scrollTo(y, { duration: 1.4 }); else scrollTo({ top: y, behavior: instant || still ? "auto" : "smooth" });
    return true;
  };
  document.addEventListener("click", e => {
    if (!e.target.closest("[data-about]") || page !== "home") return;
    e.preventDefault(); goAbout();
    try { history.replaceState(null, "", "#about"); } catch (err) {}
  });
  window.MUSEO_goAbout = goAbout;
  window.MUSEO_goContact = (instant) => { const y = document.documentElement.scrollHeight; if (window.lenis && !instant) lenis.scrollTo(y, { duration: 1.4 }); else scrollTo({ top: y, behavior: "auto" }); };

  // ---------- 커서: 마우스 위치에 바로 붙음 (마우스 기기만) ----------
  if (canHover) {
    const cur = document.createElement("div");
    cur.className = "cursor"; cur.innerHTML = "<i></i>"; cur.setAttribute("aria-hidden", "true");
    document.body.append(cur);
    addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      cur.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`; cur.classList.add("on");
      document.documentElement.classList.add("own-cursor");
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => cur.classList.remove("on"));
    addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") document.documentElement.classList.remove("own-cursor"); }, { passive: true });
    document.addEventListener("mouseover", e => cur.classList.toggle("link", !!e.target.closest("a, button, [data-work]")));
    // 영상 전체화면에서는 사이트 커서(점)가 안 보이므로 맥 기본 커서를 다시 보여 줌
    const fsSync = () => document.documentElement.classList.toggle("is-fs", !!(document.fullscreenElement || document.webkitFullscreenElement));
    document.addEventListener("fullscreenchange", fsSync); document.addEventListener("webkitfullscreenchange", fsSync);
  }

  // ---------- 썸네일 + 호버 미리보기 ----------
  const isV = p => p.thumbRatio === "9/16";
  const previewTag = p => p.previewImages
    ? `<div class="preview-vid preview-slides">${p.previewImages.map((src, k) => `<img src="${src}" alt="" loading="lazy" style="opacity:${k ? 0 : 1}">`).join("")}</div>`
    : p.previewClip
    ? `<video class="preview-vid" src="${p.previewClip}" muted loop playsinline preload="${canHover ? "auto" : "none"}"></video>`
    : p.video
    ? `<video class="preview-vid" src="${p.video}" muted playsinline preload="none"></video>` : "";
  const media = p => `<div class="m${isV(p) ? " v" : ""}">${p.image ? `<img src="${p.image}" alt="${p.title}">` : `<div class="sw" style="background:${p.color || "#ead3cf"}"></div>`}${previewTag(p)}</div>`;
  const PREVIEW_LEN = 5;
  const playPreview = (v, p) => {
    if (!v) return;
    if (v.classList.contains("preview-slides")) {
      const imgs = [...v.querySelectorAll("img")]; let k = 0;
      clearInterval(v._t);
      v._t = setInterval(() => { imgs[k].style.opacity = 0; k = (k + 1) % imgs.length; imgs[k].style.opacity = 1; }, 500);
      return;
    }
    v.muted = true; v.defaultMuted = true; v.playsInline = true;           // Safari 무음 자동재생 대응
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v._want = true;
    const host = v.parentElement;
    v.onplaying = () => { if (v._want) host.classList.add("is-previewing"); };
    const go = () => {
      if (!v._want) return;
      if (!p.previewClip) {                                                // 원본 영상이면 previewStart 부터 5초 반복
        const start = p.previewStart || 0, end = start + PREVIEW_LEN;
        try { if (v.currentTime < start || v.currentTime > end) v.currentTime = start; } catch (e) {}
        v.ontimeupdate = () => { if (v.currentTime >= end) v.currentTime = start; };
      }
      const pr = v.play();
      if (pr) pr.catch(() => { if (v._want) v.addEventListener("canplay", () => { if (v._want) v.play().catch(() => {}); }, { once: true }); });
    };
    if (v.readyState >= 1) go();
    else { v.preload = "auto"; v.addEventListener("loadedmetadata", go, { once: true }); v.load(); }
  };
  const stopPreview = v => {
    if (!v) return;
    if (v.classList.contains("preview-slides")) { clearInterval(v._t); v.querySelectorAll("img").forEach((im, k) => im.style.opacity = k ? 0 : 1); return; }
    v._want = false;
    if (v.parentElement) v.parentElement.classList.remove("is-previewing");
    v.pause(); v.ontimeupdate = null;
    try { v.currentTime = 0; } catch (e) {}
  };
  // [data-work="번호"] 요소에 마우스를 올리면 안쪽 미리보기 재생 (마우스 기기만)
  const bindHover = root => {
    if (!canHover) return;
    root.querySelectorAll("[data-work]").forEach(el => {
      const p = S.projects[+el.dataset.work], v = el.querySelector(".preview-vid");
      el.addEventListener("mouseenter", () => playPreview(v, p));
      el.addEventListener("mouseleave", () => stopPreview(v));
    });
  };

  // ---------- 사이트 전용 영상 플레이어 (다운로드 · 재생속도 · PIP 없음) ----------
  const fmt = t => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
  const makePlayer = wrap => {
    const v = wrap.querySelector("video");
    if (!v || wrap.dataset.ready) return;
    wrap.dataset.ready = "1";
    v.addEventListener("contextmenu", e => e.preventDefault());
    wrap.addEventListener("contextmenu", e => e.preventDefault());
    wrap.insertAdjacentHTML("beforeend", `
      <button class="pl-big" type="button" aria-label="재생"><span></span></button>
      <div class="pl-bar">
        <button class="pl-play" type="button" aria-label="재생 / 일시정지"><i></i></button>
        <span class="pl-time"><b class="pl-cur">0:00</b> / <span class="pl-dur">0:00</span></span>
        <div class="pl-track" role="slider" aria-label="재생 위치" tabindex="0"><div class="pl-buf"></div><div class="pl-fill"><span class="pl-knob"></span></div></div>
        <button class="pl-mute" type="button" aria-label="소리"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path class="spk" d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor"/><path class="wave" d="M13 7.2a4 4 0 0 1 0 5.6M15.4 5a7 7 0 0 1 0 10"/><path class="cross" d="M13.5 7.5l5 5M18.5 7.5l-5 5"/></svg></button>
        <button class="pl-fs" type="button" aria-label="전체화면"><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 5V1h4M11 1h4v4M15 11v4h-4M5 15H1v-4"/></svg></button>
      </div>`);
    const $ = s => wrap.querySelector(s);
    const track = $(".pl-track"), fill = $(".pl-fill"), buf = $(".pl-buf");
    const toggle = () => { if (v.paused) { const pr = v.play(); if (pr) pr.catch(() => {}); } else v.pause(); };
    $(".pl-big").onclick = toggle; $(".pl-play").onclick = toggle; v.onclick = toggle;
    $(".pl-mute").onclick = () => { v.muted = !v.muted; };
    $(".pl-fs").onclick = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsEl) return (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      if (wrap.requestFullscreen) wrap.requestFullscreen().catch(() => {});
      else if (wrap.webkitRequestFullscreen) wrap.webkitRequestFullscreen();
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();     // 아이폰
    };
    const sync = () => {
      wrap.classList.toggle("is-playing", !v.paused);
      wrap.classList.toggle("is-muted", v.muted);
      $(".pl-cur").textContent = fmt(v.currentTime);
      if (v.duration && isFinite(v.duration)) {
        $(".pl-dur").textContent = fmt(v.duration);
        fill.style.width = (v.currentTime / v.duration * 100) + "%";
        if (v.buffered.length) buf.style.width = (v.buffered.end(v.buffered.length - 1) / v.duration * 100) + "%";
      }
    };
    ["play", "pause", "timeupdate", "loadedmetadata", "volumechange", "progress", "seeked"].forEach(ev => v.addEventListener(ev, sync));
    v.addEventListener("ended", () => wrap.classList.remove("is-playing"));
    const seekAt = x => { const r = track.getBoundingClientRect(); const k = Math.min(1, Math.max(0, (x - r.left) / r.width)); if (v.duration) { v.currentTime = k * v.duration; fill.style.width = k * 100 + "%"; } };
    track.addEventListener("pointerdown", e => { track.setPointerCapture(e.pointerId); wrap.classList.add("is-seeking"); seekAt(e.clientX); });
    track.addEventListener("pointermove", e => { if (wrap.classList.contains("is-seeking")) seekAt(e.clientX); });
    track.addEventListener("pointerup", () => wrap.classList.remove("is-seeking"));
    track.addEventListener("pointercancel", () => wrap.classList.remove("is-seeking"));
    track.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); v.currentTime += e.key === "ArrowRight" ? 5 : -5; } });
    let idle;
    const wake = () => { wrap.classList.remove("is-idle"); clearTimeout(idle); idle = setTimeout(() => { if (!v.paused) wrap.classList.add("is-idle"); }, 2200); };
    wrap.addEventListener("pointermove", wake); v.addEventListener("play", wake); v.addEventListener("pause", wake);
    sync();
  };

  // ---------- 부드러운 스크롤 (마우스 휠만, 터치는 기본) ----------
  if (!still) {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js";
    s.onload = () => {
      if (!window.Lenis) return;
      window.lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
      if (document.documentElement.classList.contains("is-loading")) lenis.stop();
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    };
    document.head.appendChild(s);
  }

  // ---------- 등장 모션: 흐렸다가 초점이 맞음 ----------
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
  const reveal = (root = document) => root.querySelectorAll(".rv:not(.in)").forEach(el => io.observe(el));
  // 페이지 끝에 닿으면 남은 요소를 모두 보여 줌 (짧은 화면에서 안 나타나는 문제 방지)
  addEventListener("scroll", () => {
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4)
      document.querySelectorAll(".rv:not(.in)").forEach(el => el.classList.add("in"));
  }, { passive: true });

  // ---------- 페이지 이동: 살짝 흐려지며 넘어감 ----------
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || still || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self") return;
    if (a.hasAttribute("download") || a.matches("[data-contact], .email")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.protocol.indexOf("http") !== 0) return;
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    if (/\.(pdf|mp4|jpg|png)$/i.test(url.pathname)) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => { location.href = url.href; }, 320);
  });
  // 뒤로 가기로 돌아왔을 때 흐린 상태로 남지 않게
  addEventListener("pageshow", () => document.body.classList.remove("leaving"));

  // ---------- 직무 번갈아 바뀜 (hover 반응 없이 자동으로만) ----------
  const rotateRoles = (el, ms = 2400) => {
    if (!el || !S.roles || !S.roles.length) return;
    let k = 0;
    el.innerHTML = `<span>${S.roles[0]}</span>`;
    if (S.roles.length < 2) return;
    const span = el.firstChild;
    setInterval(() => {
      k = (k + 1) % S.roles.length;
      span.classList.add("swap");
      setTimeout(() => { span.textContent = S.roles[k]; span.classList.remove("swap"); }, 400);
    }, ms);
  };

  // 경력 · 수상 · 수료 줄
  const rows = list => (list || []).map(e => {
    const links = [...(e.links || []), ...(e.file ? [{ label: "수료증", href: e.file }] : [])];
    return `<li class="rv"><span class="yr"><i></i>${e.year || ""}</span><div><p class="tx">${e.text}${e.detail ? `<span class="dt">${e.detail}</span>` : ""}</p>
      ${links.length ? `<p class="lk">${links.map(l => `<a href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("")}</p>` : ""}
      ${e.sub && e.sub.length ? `<details class="sub"><summary>세부 과정 ${e.sub.length}개 보기</summary><ul>${e.sub.map(x => `<li><span class="sy">${x.year || ""}</span><a href="${x.file}" target="_blank" rel="noopener">${x.text} ↗</a></li>`).join("")}</ul></details>` : ""}</div></li>`;
  }).join("");

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".player").forEach(makePlayer);
    reveal();
  });
  // 안전장치: 화면 안에 있는데 아직 안 나타난 요소는 1초 뒤 바로 보여 줌
  const inView = () => document.querySelectorAll(".rv:not(.in)").forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) el.classList.add("in");
  });
  addEventListener("load", () => setTimeout(inView, 1000));
  addEventListener("pageshow", e => { if (e.persisted) inView(); });

  // ---------- 전체 프로젝트 목록 (Year / Project / Client / Category) + 마우스를 따라다니는 미리보기 ----------
  const projectIndex = root => {
    root.innerHTML = `<div class="index-head label"><span>Year</span><span>Project</span><span class="c-client">Client</span><span class="c-tag">Category</span></div>` +
      [...S.projects.map((p, i) => [p, i]).filter(([p]) => !p.ai), ...S.projects.map((p, i) => [p, i]).filter(([p]) => p.ai)].map(([p, i]) => `
      <a class="index-row rv" href="project.html?i=${i}" data-i="${i}">
        <span class="c-year"><i></i>${p.year}</span>
        <span class="c-title">${p.title}</span>
        <span class="c-client">${p.client}</span>
        <span class="c-tag">${p.tag}</span>
      </a>`).join("");
    reveal(root);
    if (!canHover) return;
    let hover = document.getElementById("hover");
    if (!hover) {
      hover = document.createElement("div"); hover.className = "index-hover"; hover.id = "hover"; hover.setAttribute("aria-hidden", "true");
      hover.innerHTML = `<div class="frame"></div>`; document.body.append(hover);
    }
    const frame = hover.querySelector(".frame");
    frame.innerHTML = S.projects.map((p, i) => `<div data-k="${i}" hidden>${media(p)}</div>`).join("");
    let cur = -1, lx = -1, ly = -1;
    const show = i => {
      if (i === cur) return;
      if (cur > -1) { const old = frame.querySelector(`[data-k="${cur}"]`); stopPreview(old.querySelector(".preview-vid")); old.hidden = true; }
      cur = i;
      if (i < 0) { hover.classList.remove("show"); return; }
      const box = frame.querySelector(`[data-k="${i}"]`);
      box.hidden = false; hover.classList.toggle("is-v", isV(S.projects[i])); hover.classList.toggle("is-p", S.projects[i].thumbRatio === "4/5"); hover.classList.add("show");   // 세로 영상이면 카드도 세로로
      playPreview(box.querySelector(".preview-vid"), S.projects[i]);
    };
    const pick = () => {
      if (lx < 0) return;
      const el = document.elementFromPoint(lx, ly), row = el && el.closest(".index-row");
      show(row && root.contains(row) ? +row.dataset.i : -1);
    };
    addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      lx = e.clientX; ly = e.clientY;
      hover.classList.toggle("flip", lx + 360 > innerWidth);
      hover.style.transform = `translate3d(${lx}px, ${ly}px, 0)`;
      pick();
    }, { passive: true });
    addEventListener("scroll", pick, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => { lx = -1; show(-1); });
    addEventListener("pagehide", () => show(-1));
  };

  window.MUSEO = { projectIndex, S, isV, media, previewTag, playPreview, stopPreview, bindHover, makePlayer, reveal, rotateRoles, rows, canHover, still };
})();
