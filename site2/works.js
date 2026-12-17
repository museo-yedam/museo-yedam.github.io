// ============================================================
// Selected Work: 작업물이 나선 계단처럼 위에서부터 주르륵 내려와 돌며 하나씩 정면으로 오는 장면
// - 처음 보이면 작업물들이 위에서 차례로 떨어져 자리를 잡음
// - 스크롤하면 나선이 돌면서 다음 작업이 아래에서 올라와 정면에 섬
// - 정면의 작업은 5초 미리보기가 자동 재생됨 (휴대폰 포함)
// - 작업물은 꽃잎처럼 살랑이며 내려오고, 멈춰 있을 때도 바람에 흔들리듯 아주 살짝 떠 있음
// - 종이 엽서라서 떨어지거나 빠르게 돌 때 앞뒤로 낭창하게 젖혀졌다가 출렁이며 돌아옴
// - 가볍게: 카드마다 움직이는 건 transform 하나뿐 (사파리·맥북 에어에서도 부드럽게)
// - 뒤에서는 꽃잎이 천천히 흩날리고, 스크롤 속도에 따라 바람을 탐
// 사용법: Works(sectionEl, projects)  ('동작 줄이기' 설정이면 그냥 목록으로 보여 줌)
// ============================================================
window.Works = function (sec, list) {
  const { media, playPreview, stopPreview, still } = window.MUSEO;
  const n = list.length;
  const pad = k => String(k + 1).padStart(2, "0");

  // ---- '동작 줄이기': 움직임 없이 카드 목록 ----
  if (still || n < 2) {
    sec.classList.add("spiral-flat");
    sec.innerHTML = `<div class="wrap"><div class="sec-head"><p class="label">Selected Work</p><a class="more" href="projects.html">All Projects →</a></div>
      <div class="cards">${list.map((p, i) => `<a class="card" href="project.html?i=${window.SITE.projects.indexOf(p)}" data-work="${i}">${media(p)}
      <p class="card-meta"><span>${pad(i)}</span><span>${p.year}</span></p><h3 class="card-title">${p.title}</h3><p class="card-tag">${p.tag}</p></a>`).join("")}</div></div>`;
    window.MUSEO.bindHover(sec);
    return;
  }

  sec.innerHTML = `
    <div class="sp-stage">
      <div class="sp-petals" aria-hidden="true">${Array.from({ length: 10 }, () => "<i></i>").join("")}</div>
      <div class="sp-head wrap"><p class="label">Selected Work</p><a class="more" href="projects.html">All Projects →</a></div>
      <div class="sp-scene"><div class="sp-axis">
        ${list.map((p, i) => `<a class="sp-card${p.thumbRatio === "9/16" ? " is-v" : ""}" href="project.html?i=${window.SITE.projects.indexOf(p)}" data-k="${i}" aria-label="${p.title}">
          ${'<i class="sp-edge"></i>'.repeat(2)}
          <div class="sp-sheet">
            <div class="sp-screen">${media(p)}</div>
            <i class="sp-shine"></i><i class="sp-dim"></i>
            <p class="sp-cap"><em>fig.${pad(i)}</em><span class="t">${p.title}</span><span class="y">${p.year}</span></p>
          </div>
        </a>`).join("")}
      </div></div>
      <div class="sp-info wrap" aria-live="polite">
        <p class="sp-num"><b id="spNum">01</b><span>/ ${pad(n - 1)}</span></p>
        <h3 class="sp-title" id="spTitle"></h3>
        <p class="sp-tag" id="spTag"></p>
        <a class="more sp-go" id="spGo" href="project.html?i=${window.SITE.projects.indexOf(list[0])}">View project →</a>
      </div>
      <div class="sp-rail" aria-hidden="true">${list.map(() => "<i></i>").join("")}<b></b></div>
    </div>`;

  const stage = sec.querySelector(".sp-stage"), axis = sec.querySelector(".sp-axis");
  const cards = [...sec.querySelectorAll(".sp-card")];
  // 흩날리는 꽃잎
  const PC = ["#e8a3b2", "#f4c9cf", "#c95b72", "#fbf6ee", "#b9c47f", "#f0b7a4"];
  const petals = [...sec.querySelectorAll(".sp-petals i")].map((el, i) => {
    const s = 11 + Math.random() * 14;
    el.style.width = s + "px"; el.style.height = s * .62 + "px";
    el.style.background = PC[i % PC.length];
    return { el, x: Math.random(), y: Math.random(), vy: .025 + Math.random() * .04, sw: 20 + Math.random() * 50, f: .4 + Math.random() * .8, ph: Math.random() * 6.28, r: Math.random() * 360, vr: (Math.random() - .5) * 90, z: .4 + Math.random() * .8 };
  });
  cards.forEach(c => { c.addEventListener("mouseenter", () => { c._hov = true; }); c.addEventListener("mouseleave", () => { c._hov = false; }); });
  const dots = [...sec.querySelectorAll(".sp-rail i")], railBar = sec.querySelector(".sp-rail b");
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const easeOut = x => 1 - Math.pow(1 - clamp(x, 0, 1), 4);

  let vw = 0, vh = 0, R = 0, gapY = 0, step = 0, narrow = false;
  const size = () => {
    vw = innerWidth; vh = stage.clientHeight || innerHeight; narrow = vw < 768;
    const H = narrow ? Math.min(vw * .9 * 9 / 16, vh * .36) : Math.min(vw * .6 * 9 / 16, vh * .52);   // 가로 화면 높이 (예전의 1.5배)
    cards.forEach(c => {
      const v = c.classList.contains("is-v"), h = v ? Math.min(H * 1.55, vh * (narrow ? .5 : .66)) : H, w = v ? h * 9 / 16 : H * 16 / 9;
      c.style.width = w + "px"; c.style.setProperty("--h", h + "px");
    });
    R = narrow ? vw * .7 : vw * .46;           // 나선의 반지름
    gapY = narrow ? vh * .42 : vh * .62;        // 작업 사이 높이
    step = narrow ? 30 : 36;                     // 작업 사이 회전 각도
    axis.style.transform = `translateZ(${-R}px)`;
    sec.style.height = (vh + (n - 1) * vh * .8 + vh * .35) + "px";
  };

  // ---- 정면 작업 바꾸기 (글자는 살짝 해독되듯 바뀜) ----
  const GL = "!<>-_/\\[]{}=+*^?#";
  const scramble = (el, text) => {
    clearInterval(el._t);
    let f = 0; const total = 14;
    el._t = setInterval(() => {
      f++;
      const k = f / total;
      el.textContent = [...text].map((ch, i) => (ch === " " || ch === "\n" || i / text.length < k) ? ch : GL[(Math.random() * GL.length) | 0]).join("");
      if (f >= total) { clearInterval(el._t); el.textContent = text; }
    }, 28);
  };
  let active = -1, inView = false, introT = -1, playing = -1, calm = 0;
  // 값이 실제로 바뀔 때만 써서, 매 장면 불필요한 다시 그리기를 줄임 (버벅임 방지)
  const setSt = (el, k, v) => { el._s = el._s || {}; if (el._s[k] !== v) { el._s[k] = v; el.style[k] = v; } };
  const setActive = k => {
    if (k === active) return;
    const old = active; active = k;
    const p = list[k];
    $("spNum").textContent = pad(k);
    scramble($("spTitle"), p.title.replace(" BX 설계", "\nBX 설계").replace("탑승 전, ", "탑승 전,\n"));
    $("spTag").textContent = `${p.tag} / ${p.year}`;
    $("spGo").href = `project.html?i=${window.SITE.projects.indexOf(list[k])}`;
    dots.forEach((d, i) => d.classList.toggle("on", i === k));
    cards.forEach((c, i) => c.classList.toggle("is-front", i === k));
    if (old > -1 && playing === old) { stopPreview(cards[old].querySelector(".preview-vid")); playing = -1; }
  };
  const introDone = () => introT > 0 && performance.now() - introT > 1500 + n * 160;

  // ---- 매 장면 그리기 ----
  let pS = 0, pPrev = 0, tilt = 0, last = performance.now();
  const frame = now => {
    requestAnimationFrame(frame);
    if (!inView || document.hidden) { last = now; return; }
    const dt = Math.min(.05, (now - last) / 1000) || .016; last = now;
    const r = sec.getBoundingClientRect(), range = Math.max(1, sec.offsetHeight - vh);
    const s = clamp(-r.top / (range * .9), 0, 1), p = s * (n - 1);
    pS += (p - pS) * Math.min(1, dt * 7);
    const vel = (pS - pPrev) / dt; pPrev = pS;
    tilt += (clamp(-vel * 9, -10, 10) - tilt) * Math.min(1, dt * 5);
    const t = now / 1000;
    // 꽃잎: 천천히 떨어지며 좌우로 흔들림, 스크롤하면 바람에 밀림
    petals.forEach(q => {
      q.y += (q.vy + vel * -.05 * q.z) * dt; q.r += q.vr * dt;
      if (q.y > 1.08) { q.y = -.08; q.x = Math.random(); } else if (q.y < -.1) { q.y = 1.06; q.x = Math.random(); }
      const x = q.x * vw + Math.sin(t * q.f + q.ph) * q.sw, y = q.y * vh;
      q.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${q.r.toFixed(1)}deg) scale(${q.z.toFixed(2)}, ${(q.z * Math.abs(Math.cos(t * q.f * 1.7 + q.ph))).toFixed(2)})`;
    });
    setSt(railBar, "transform", `scaleY(${s.toFixed(3)})`);

    cards.forEach((c, i) => {
      const d = i - pS, ad = Math.abs(d);
      // 처음 등장: 위에서 차례로 떨어짐
      let drop = 0, dropR = 0, k = 1;
      // 꽃잎이 떨어지듯 좌우로 살랑이며 내려옴
      let sway = 0, swayX = 0;
      if (introT > 0) {
        const raw = clamp((now - introT - i * 160) / 1500, 0, 1);
        k = easeOut(raw); drop = -(1 - k) * vh * 1.15; dropR = (1 - k) * -28;
        sway = Math.sin(raw * 9 + i) * 14 * (1 - k); swayX = Math.sin(raw * 6 + i * 2) * 60 * (1 - k);
      } else k = 0;
      // 멈춰 있을 때도 바람에 흔들리듯 아주 살짝 떠 있음
      const breathe = Math.sin(t * .8 + i * 1.9) * 6, lean = Math.sin(t * .6 + i * 1.3) * .8;
      c._lift = (c._lift || 0) + ((c._hov && ad < .5 ? 1 : 0) - (c._lift || 0)) * Math.min(1, dt * 8);
      const y = d * gapY + drop + breathe - c._lift * 10, a = d * step;
      // (투명도를 카드 전체에 주면 3D 두께가 납작해져서, 종이와 옆면 각각에 줌. 0.05 단위로만 바꿈)
      // 투명도는 카드 속 종이·옆면에 직접 줌 (CSS 변수로 주면 카드 속 모든 요소가 매번 다시 계산돼서 느려짐)
      if (!c._parts) c._parts = { fade: [...c.querySelectorAll(".sp-edge"), c.querySelector(".sp-sheet")], dim: c.querySelector(".sp-dim") };
      const op = (Math.round(clamp(1.25 - ad * (narrow ? .6 : .45), 0, 1) * k * 20) / 20).toFixed(2);
      c._parts.fade.forEach(el => setSt(el, "opacity", op));
      setSt(c._parts.dim, "opacity", (Math.round(Math.min(ad * .4, .55) * 20) / 20).toFixed(2));
      c._shine = c._shine || c.querySelector(".sp-shine");                         // 돌 때 종이 위로 빛이 미끄러짐
      setSt(c._shine, "transform", `translate3d(${(-d * 45 - tilt * 2).toFixed(0)}%, 0, 0)`);
      // 종이 휨: 떨어질 때 펄럭임 + 스크롤 속도만큼 휨 → 용수철처럼 출렁이다 펴짐
      let bendT = clamp(-vel * 34, -36, 36) * (ad < 2 ? 1 : .5);
      if (i === playing || now < (c._hold || 0)) bendT = 0;                         // 영상이 나오는(또는 막 멈춘) 카드는 휘지 않음
      if (introT > 0) { const raw = clamp((now - introT - i * 160) / 1500, 0, 1); bendT += Math.sin(raw * 11 + i) * 55 * (1 - easeOut(raw)); }
      c._bv = (c._bv || 0) + (bendT - (c._b || 0)) * 140 * dt;
      c._bv *= Math.pow(.004, dt);
      c._b = (c._b || 0) + c._bv * dt;
      // 종이 휨 대신: 카드 전체가 앞뒤로 살짝 젖혀졌다 돌아옴 (띠를 여러 장 겹치던 방식보다 훨씬 가벼움)
      const B = c._b;
      c.style.transform = `translate3d(calc(-50% + ${swayX.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) rotateY(${a.toFixed(2)}deg) translateZ(${(R + c._lift * 40).toFixed(1)}px) rotateX(${(tilt + dropR + B * .55).toFixed(2)}deg) rotateZ(${(sway + lean - tilt * .25 - c._lift * 1.2).toFixed(2)}deg) rotateY(${(c._lift * -6).toFixed(2)}deg)`;
      setSt(c, "zIndex", String(100 - Math.round(ad * 10)));
      setSt(c, "pointerEvents", ad < 1.4 && k > .9 ? "auto" : "none");
      setSt(c, "visibility", op === "0.00" ? "hidden" : "visible");          // 안 보이는 카드는 아예 그리지 않음
    });
    setActive(clamp(Math.round(pS), 0, n - 1));
    // 미리보기: 움직이는 동안은 멈추고, 카드가 다 펴지고 잠잠해지면 재생
    const still2 = Math.abs(vel) < .03 && cards.every(c => Math.abs(c._b || 0) < .6);
    calm = still2 ? calm + dt : 0;
    if (Math.abs(vel) > .12 && playing > -1) { stopPreview(cards[playing].querySelector(".preview-vid")); cards[playing]._hold = now + 350; playing = -1; }
    if (playing < 0 && calm > .3 && introDone()) { playing = active; playPreview(cards[active].querySelector(".preview-vid"), list[active]); }
  };

  // ---- 휠·트랙패드: 한 번 스크롤에 작업 한 장씩, 그 자리에 부드럽게 멈춤 ----
  // 트랙패드는 손을 뗀 뒤에도 관성으로 스크롤이 계속 들어와서 여러 장을 건너뛰기 쉬움
  // → 스크롤이 잠깐(0.2초) 멎을 때까지는 다음 장으로 가지 않음. 첫 장 위·마지막 장 아래로는 평소처럼 스크롤
  const cardY = k => {
    const top = sec.getBoundingClientRect().top + scrollY, range = Math.max(1, sec.offsetHeight - vh);
    return top + (k / (n - 1)) * range * .9;
  };
  // 트랙패드 관성으로는 더 넘기지 않지만, 관성이 잦아드는 중에 다시 세게 쓸면(새 동작) 바로 다음 장으로
  let wLock = false, wQuiet = 0, wSum = 0, wLast = 0, wAt = 0;
  const wRelease = () => { clearTimeout(wQuiet); wQuiet = setTimeout(() => { wLock = false; wSum = 0; wLast = 0; }, 140); };
  addEventListener("wheel", e => {
    const L = window.lenis;
    if (!L || L.isStopped || e.ctrlKey || !sec.isConnected) return;   // (로딩 화면 중에는 건드리지 않음)
    const dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
    if (Math.abs(e.deltaX) > Math.abs(dy)) return;
    const y0 = cardY(0), y1 = cardY(n - 1), per = (y1 - y0) / (n - 1);
    const fS = (L.scroll - y0) / per, fT = (L.targetScroll - y0) / per;   // 지금 위치 / 가는 중인 위치 (몇 번째 작업인지, 소수)
    const inside = fS > -.6 && fS < n - 1 + .05;
    const abs = Math.abs(dy), now = performance.now();
    if (wLock) {
      const fresh = now - wAt > 240 && abs > 8 && abs > wLast * 1.8;
      wLast = abs;
      if (!fresh) { if (inside) { e.preventDefault(); e.stopPropagation(); } wRelease(); return; }
      wLock = false; wSum = 0;
    }
    if (!inside) return;
    // 가는 중이면 그 목표 장을 기준으로 다음 장을 고름 (움직이는 도중에 스크롤해도 확실히 한 장 더)
    const f = Math.abs(L.targetScroll - L.scroll) > 2 && fT > -.6 && fT < n - 1 + .05 ? fT : fS;
    let k;
    if (dy > 0) { if (f >= n - 1 - .03) return; k = f < -.03 ? 0 : Math.floor(f + .03) + 1; }
    else { if (f <= .03) return; k = Math.ceil(f - .03) - 1; }
    e.preventDefault(); e.stopPropagation();
    wSum += dy; if (Math.abs(wSum) < 6) return;
    wLock = true; wAt = now; wLast = abs; wRelease();
    L.scrollTo(cardY(clamp(k, 0, n - 1)), { duration: .75, easing: t => 1 - Math.pow(1 - t, 3) });
  }, { passive: false, capture: true });

  size();
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(size, 120); });
  new IntersectionObserver(es => {
    const e = es[0];
    inView = e.isIntersecting;
    if (inView && introT < 0 && e.intersectionRatio > 0) introT = performance.now();
    if (!inView && playing > -1) { stopPreview(cards[playing].querySelector(".preview-vid")); playing = -1; }
  }, { threshold: [0, .15], rootMargin: "0px 0px -20% 0px" }).observe(sec);
  requestAnimationFrame(frame);
};
