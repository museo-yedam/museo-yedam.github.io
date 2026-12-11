// ============================================================
// 3D 아스키 꽃밭 (백합 여러 송이): 꽃을 입체 점들로 만든 뒤, 매 장면마다 글자 격자에 비춤
// - 무드보드: 햇살에 비친 분홍 · 흰 · 진분홍 백합과 꽃봉오리. 크림빛 목, 주근깨 점, 길게 뻗은 수술
// - 송이마다 거리(앞/뒤)가 달라서 뒤쪽 꽃은 작고 흐릿하게 → 꽃밭의 깊이
// - 바람에 살랑살랑 흔들림. 마우스로 스치면 꽃이 흔들리고, 가까이 가면 꽃이 커서 쪽으로 고개를 돌림
// - 꽃을 잡고 끌면(휴대폰은 옆으로 쓸면) 꽃잎이 떨어져 팔랑팔랑 날아감 → 잠시 뒤 다시 자라남
// - 그냥 누르면 물결 + 꽃가루
// 사용법: const b = Bloom(canvas, { compact: false, onPlay }); b.start();
// ============================================================
window.Bloom = function (cv, opts = {}) {
  const ctx = cv.getContext("2d");
  if (!ctx) return { start() {} };
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const compact = !!opts.compact;
  const FONT = '"Geist Mono", ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace';
  const RAMP = ".:-~=+*%#@";                  // 밝음 → 어두움
  const FIL = "..:|||!!|";                    // 가는 수술대는 세로 글자
  const GL = "·∙•°˚*+~:;";                     // 일렁일 때 쓰는 부드러운 글자
  const PI = Math.PI;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

  // 꽃 색 3가지 × 재료 8가지 (어두운 색 → 밝은 색, 13단계)
  // 재료: 0 꽃잎 · 1 꽃잎 목 · 2 주근깨 · 3 꽃밥 · 4 초록(줄기 · 잎) · 5 수술대 · 6 꽃잎 가장자리 · 7 꿀샘 줄
  const GREEN = ["#3d5a1c", "#c9dc8c"], FILC = ["#8f9c5c", "#f6f1cc"], NECT = ["#7f8b3a", "#eef0a2"], ANTH = ["#4e1d10", "#c4682f"];
  const PAL = [
    // 0 블러시 핑크 백합
    [["#8a3049", "#f6b8c6"], ["#946a34", "#fae6b8"], ["#7a1f33", "#d0506b"], ANTH, GREEN, FILC, ["#74203c", "#e58aa2"], NECT],
    // 1 흰 백합 (목은 연둣빛)
    [["#7c6b62", "#fffaf2"], ["#7f7d3e", "#f4f3c6"], ["#9b8a7a", "#eadccb"], ["#5a2a12", "#d08a3a"], GREEN, FILC, ["#857065", "#f3e8da"], NECT],
    // 2 진분홍 백합 (가장자리는 흰빛)
    [["#741a37", "#f07f9c"], ["#8c5a5f", "#fff0f0"], ["#4f0b20", "#a3203f"], ANTH, GREEN, FILC, ["#8f6470", "#ffeef2"], NECT]
  ];
  const TH_ = opts.theme || window.BLOOM_THEME || {};
  if (TH_.pal) PAL.splice(0, PAL.length, ...TH_.pal(ANTH, GREEN, FILC, NECT));
  const MATS = PAL.flat().map(([d, l]) => { const a = hex(d), b = hex(l); return Array.from({ length: 13 }, (_, k) => { const t = k / 12; const iv = [255, 248, 236], tn = TH_.tint || 0; return `rgb(${a.map((v, i) => { const c = v + (b[i] - v) * t; return Math.round(c + (iv[i] - c) * tn); }).join(",")})`; }); });
  const NM = MATS.length, TIER_A = TH_.solid ? [1, 1, 1] : [1, .78, .55];          // 뒤쪽 꽃일수록 흐릿하게
  const POLLEN = ["#e8b45a", "#f3a7b8", "#fff0c8", "#d97a8e"];

  // ---------- 꽃밭 배치 [가로 위치, 꽃 높이, 크기, 거리(0 앞 ~ 1 뒤), 색, 봉오리?, 고개 방향, 앞으로 숙인 정도] ----------
  const LAYOUTS0 = {
    wide: [
      [.5, .34, 1, 0, 0, 0, -.3, 1.05],
      [.79, .47, .86, .15, 1, 0, .45, 1],
      [.21, .27, .8, .22, 2, 0, -.5, 1],
      [.63, .78, .66, .32, 2, 0, .3, 1],
      [.975, .2, .62, .5, 2, 0, .7, .95],
      [.05, .16, .55, .62, 0, 0, -.6, .95],
      [.66, .15, .5, .7, 1, 0, -.25, .9],
      [.36, .13, .42, .82, 0, 1, 0, .15],
      [.93, .84, .54, .42, 0, 1, 0, .2],
      [.86, .1, .4, .88, 0, 0, .4, .9]
    ],
    narrow: [
      [.5, .33, 1, 0, 0, 0, -.3, 1.05],
      [.12, .5, .74, .3, 1, 0, .5, .95],
      [.88, .46, .76, .25, 2, 0, -.5, 1],
      [.3, .12, .46, .7, 0, 1, 0, .15],
      [.74, .11, .5, .75, 1, 0, .3, .9],
      [.95, .72, .52, .5, 0, 0, .5, .95],
      [.06, .78, .5, .55, 2, 1, 0, .2]
    ],
    compact: [
      [.5, .38, 1, 0, 0, 0, -.3, .95],
      [.18, .62, .62, .35, 1, 0, .5, .85],
      [.83, .58, .64, .3, 2, 0, -.5, .9]
    ]
  };
  const LAYOUTS = Object.assign({}, LAYOUTS0, TH_.layouts || {});

  let W = 0, H = 0, dpr = 1, fs = 9, cw = 5.4, chH = 9.5, cols = 0, rows = 0, mode = "wide";
  let ZB, LU, MA, HS, IN, TI, FL = [], falls = [];
  let started = false, tStart = 0, last = 0, visible = true, played = false, parts = [], waves = [];
  let drag = null, shown = 0, fieldX0 = 0;
  let mx = -1e4, my = -1e4, mOn = false, mvx = 0, mvy = 0, mT = 0, lx = -.55, ly = .6, lxT = -.55, lyT = .6;
  const play = () => { if (!played) { played = true; opts.onPlay && opts.onPlay(); } };

  // ---------- 3D 모형 도구 ----------
  const surface = (add, Pf, nu, nv, shade) => {                 // 매개변수 곡면을 점으로 채움 (법선은 미분으로)
    const e = .01;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const u = (i + .5) / nu, v = (j + .5) / nv * 2 - 1, p = Pf(u, v);
      const a1 = Pf(u + e, v), a0 = Pf(u - e, v), b1 = Pf(u, v + e), b0 = Pf(u, v - e);
      const ux = a1[0] - a0[0], uy = a1[1] - a0[1], uz = a1[2] - a0[2], vx = b1[0] - b0[0], vy = b1[1] - b0[1], vz = b1[2] - b0[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const s = shade(u, v);
      add(p[0], p[1], p[2], nx, ny, nz, s[0], s[1]);
    }
  };
  const tube = (add, dens, path, rad, m, k, n) => {             // 곡선을 따라 원을 이어 붙인 가는 관
    const nc = Math.max(4, Math.ceil(2 * PI * rad * dens * 1.6));
    for (let i = 0; i <= n; i++) {
      const s = i / n, p = path(s), q = path(Math.min(1, s + .01)), o = path(Math.max(0, s - .01));
      let tx = q[0] - o[0], ty = q[1] - o[1], tz = q[2] - o[2]; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      const ax = Math.abs(ty) < .9 ? 0 : 1, ay = Math.abs(ty) < .9 ? 1 : 0, az = 0;
      let bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax; const bl = Math.hypot(bx, by, bz) || 1; bx /= bl; by /= bl; bz /= bl;
      const cx = ty * bz - tz * by, cy = tz * bx - tx * bz, cz = tx * by - ty * bx;
      for (let j = 0; j < nc; j++) {
        const a = j / nc * 2 * PI, c = Math.cos(a), sn = Math.sin(a);
        const nx = bx * c + cx * sn, ny = by * c + cy * sn, nz = bz * c + cz * sn;
        add(p[0] + nx * rad, p[1] + ny * rad, p[2] + nz * rad, nx, ny, nz, m, k);
      }
    }
  };
  const blob = (add, dens, cx, cy, cz, rx, ry, rz, m, k, ax) => {  // 꽃밥 · 암술머리 · 봉오리용 타원체
    const n = Math.max(30, Math.ceil(4 * PI * Math.max(rx, ry, rz) ** 2 * dens * dens * 1.4));
    const ca = Math.cos(ax || 0), sa = Math.sin(ax || 0);
    for (let i = 0; i < n; i++) {
      const y = 1 - 2 * (i + .5) / n, rr = Math.sqrt(1 - y * y), a = i * 2.39996;
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      const px = x * rx, py = y * ry, pz = z * rz, nx = x / rx, ny = y / ry, nz = z / rz;
      add(cx + px * ca - py * sa, cy + px * sa + py * ca, cz + pz, nx * ca - ny * sa, nx * sa + ny * ca, nz, typeof m === "function" ? m(y) : m, k);
    }
  };

  // ---------- 꽃송이 (꽃 머리 기준 좌표, 꽃잎 길이 ≈ 1, 위(+y)로 핌) ----------
  // part: 0~5 꽃잎 6장 (하나씩 떨어질 수 있음) / 6 수술 · 암술 · 봉오리
  const buildHead = (dens, v, bud) => {
    const pts = [], prt = []; let cur = 6;
    const add = (x, y, z, nx, ny, nz, m, k) => { const l = Math.hypot(nx, ny, nz) || 1; pts.push(x, y, z, nx / l, ny / l, nz / l, v * 8 + m, k); prt.push(cur); };
    if (bud) {
      // 꽃봉오리: 세 갈래 골이 진 길쭉한 봉오리 (밑은 초록 → 끝은 꽃 색)
      const Pf = (u, a) => {
        const th = a * PI, r = .12 * Math.pow(Math.sin(PI * Math.pow(u, .62)), .85) * (1 + .1 * Math.cos(3 * th));
        return [Math.cos(th) * r, u * .62, Math.sin(th) * r];
      };
      surface(add, Pf, Math.ceil(.7 * dens) + 4, Math.ceil(.8 * dens) + 6, (u, a) => [u < .3 ? 4 : u < .5 ? 7 : 0, .8 + .2 * u]);
    } else {
      // 백합 꽃잎: 밑동은 가늘고 40% 지점이 가장 넓고 끝은 뾰족. 나팔처럼 올라가다 끝이 뒤로 말림
      const tepal = (ang, len, wid, tilt, recurve, cup, twist, inner) => {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const Pf = (u, w0) => {
          u = clamp(u, 0, 1);
          const w = wid * Math.pow(Math.sin(PI * Math.pow(u, .72)), .9) * (1 - .12 * u);
          const along = .04 + len * (u * Math.cos(tilt) + recurve * .45 * u * u * u);
          let h = .02 + len * (u * Math.sin(tilt) - recurve * Math.pow(u, 2.4));
          const t0 = w0 * w;
          h += cup * w0 * w0 * w - .18 * (1 - Math.abs(w0)) * w * (inner ? 1 : .5);
          h += .035 * Math.sin(u * 17 + ang * 3) * Math.pow(Math.abs(w0), 3) * u;
          const tw = twist * u * u, t = t0 * Math.cos(tw); h += t0 * Math.sin(tw);
          return [ca * along - sa * t, h, sa * along + ca * t];
        };
        surface(add, Pf, Math.ceil(len * 1.2 * dens) + 3, Math.ceil(2 * wid * dens) + 3, (u, w0) => {
          const av = Math.abs(w0), r = hash(u * 97 + ang, w0 * 53);
          let m = 0, k = .55 + .45 * smooth(0, .35, u);
          if (u < .2 + .14 * r) m = 1;
          if (av < .07 && u < .55) { m = 7; k *= .9; }
          else if (av > .8 && u > .3 && r > .25) m = 6;
          if (inner && u > .16 && u < .58 && av < .7 && av > .1 && r < .09) m = 2;
          if (m === 0 && (w0 * 7 - Math.floor(w0 * 7)) < .14) k *= .86;
          return [m, k];
        });
      };
      for (let i = 0; i < 6; i++) {
        cur = i;
        if (i % 2 === 0) tepal(i / 6 * 2 * PI + .12, 1.06, .34, .5, .5, .26, .3, false);
        else tepal(i / 6 * 2 * PI + .12, 1, .42, .58, .42, .36, -.25, true);
      }
      cur = 6;
      for (let i = 0; i < 6; i++) {                               // 수술 6개 + 끝에 꽃밥
        const a = i / 6 * 2 * PI + .55, ca = Math.cos(a), sa = Math.sin(a), reach = .36 + .05 * (i % 2);
        const path = s => [ca * (.03 + reach * s), .06 + .5 * s - .16 * s * s, sa * (.03 + reach * s)];
        tube(add, dens, path, .011, 5, 1, Math.ceil(.9 * dens) + 2);
        const e = path(1);
        blob(add, dens, e[0], e[1] + .015, e[2], .065, .025, .025, 3, .9, a * .5);
      }
      const pis = s => [.04 * s * s, .05 + .6 * s, -.03 * s * s];   // 암술
      tube(add, dens, pis, .018, 4, 1.05, Math.ceil(.95 * dens) + 2);
      const pe = pis(1); blob(add, dens, pe[0], pe[1] + .015, pe[2], .045, .032, .045, 4, 1.1);
    }
    const n = prt.length, cent = [];
    for (let j = 0; j < 6; j++) {                                  // 꽃잎마다 가운데 점 (떨어질 때 이 점을 중심으로 돎)
      let sx = 0, sy = 0, sz = 0, c = 0;
      for (let i = 0; i < n; i++) if (prt[i] === j) { sx += pts[i * 8]; sy += pts[i * 8 + 1]; sz += pts[i * 8 + 2]; c++; }
      cent.push(c ? [sx / c, sy / c, sz / c] : [0, 0, 0]);
    }
    return { P: new Float32Array(pts), pr: Uint8Array.from(prt), n, cent };
  };

  // ---------- 줄기와 잎 (땅 = 0, 위로 L 만큼) ----------
  const buildStem = (dens, L, v, seed) => {
    const pts = [];
    const add = (x, y, z, nx, ny, nz, m, k) => { const l = Math.hypot(nx, ny, nz) || 1; pts.push(x, y, z, nx / l, ny / l, nz / l, v * 8 + m, k); };
    const amp = .05 + .04 * hash(seed, 1), bend = y => amp * Math.sin(y / L * PI * .9 + seed);
    const bendT = y => bend(y) - bend(L);                           // 줄기 끝 = 꽃 머리 자리 (0, L)
    tube(add, dens, s => [bendT(s * L), s * L, 0], .03, 4, .9, Math.ceil(L * dens * .9) + 2);
    const leaf = (yb, ang, len, wid, rise) => {                     // 가늘고 긴 창 모양 잎, 아래로 휘어짐
      const ca = Math.cos(ang), sa = Math.sin(ang), bx = bendT(yb);
      const Pf = (u, w0) => {
        const w = wid * Math.sin(PI * Math.pow(clamp(u, 0, 1), .8)), t = w0 * w;
        const h = yb + u * len * rise - .55 * u * u * len + .3 * Math.abs(w0) * w;
        return [bx + ca * u * len - sa * t * .4, h + t * .6, (sa * u * len + ca * t) * .5];
      };
      surface(add, Pf, Math.ceil(len * dens) + 2, Math.ceil(2 * wid * dens) + 2, (u, w0) => [4, Math.abs(w0) < .1 ? .7 : 1]);
    };
    const r = hash(seed, 7) * PI;
    leaf(L * .5, r, .6, .1, 1.5);
    leaf(L * .36, r + PI * .9, .62, .1, 1.4);
    leaf(L * .2, r + 1.6, .58, .1, 1.3);
    return { P: new Float32Array(pts), n: pts.length / 8 };
  };

  // 회전 행렬 (앞으로 숙임 tx → 고개 돌림 ty → 옆으로 기울임 rz)
  const rotM = (tx, ty, rz) => {
    const cx = Math.cos(tx), sx = Math.sin(tx), cy = Math.cos(ty), sy = Math.sin(ty), cr = Math.cos(rz), sr = Math.sin(rz);
    // Ry * Rx
    const a = [cy, sy * sx, sy * cx, 0, cx, -sx, -sy, cy * sx, cy * cx];
    // Rz(-rz) * (Ry * Rx)
    return [cr * a[0] + sr * a[3], cr * a[1] + sr * a[4], cr * a[2] + sr * a[5],
      -sr * a[0] + cr * a[3], -sr * a[1] + cr * a[4], -sr * a[2] + cr * a[5],
      a[6], a[7], a[8]];
  };
  const mul3 = (A, B) => [
    A[0] * B[0] + A[1] * B[3] + A[2] * B[6], A[0] * B[1] + A[1] * B[4] + A[2] * B[7], A[0] * B[2] + A[1] * B[5] + A[2] * B[8],
    A[3] * B[0] + A[4] * B[3] + A[5] * B[6], A[3] * B[1] + A[4] * B[4] + A[5] * B[7], A[3] * B[2] + A[4] * B[5] + A[5] * B[8],
    A[6] * B[0] + A[7] * B[3] + A[8] * B[6], A[6] * B[1] + A[7] * B[4] + A[8] * B[7], A[6] * B[2] + A[7] * B[5] + A[8] * B[8]];

  // ---------- 크기 ----------
  const size = () => {
    const w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return false;
    if (FL.length && w === W && Math.abs(h - H) < 120) return true;   // 휴대폰 주소창 때문에 높이만 살짝 바뀐 경우는 그대로
    W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    mode = compact ? "compact" : W < 760 ? "narrow" : "wide";
    fs = compact ? clamp(Math.min(W, H) / 46, 6.5, 8.5) : mode === "narrow" ? clamp(W / 50, 7, 8.5) : clamp(W / 160, 8, 9.5);
    cw = fs * .6; chH = fs * 1.08;
    cols = Math.ceil(W / cw); rows = Math.ceil(H / chH);
    const n = cols * rows;
    ZB = new Float32Array(n); LU = new Float32Array(n); MA = new Uint8Array(n); IN = new Uint8Array(n); TI = new Uint8Array(n);
    HS = new Float32Array(n); for (let i = 0; i < n; i++) HS[i] = Math.random();
    const base = mode === "wide" ? Math.min(W * .19, H * .34) : mode === "narrow" ? Math.min(W * .4, H * .2) : Math.min(W * .26, H * .2);
    const old = FL;
    FL = LAYOUTS[mode].map(([x, hy, s, d, v, bud, yaw0, tilt], i) => {
      const sc = base * s, bx = x * W, by = H + sc * .25;
      const L = Math.max(.5, (by - hy * H) / sc), dens = sc / (cw * (.74 + d * .4));          // 뒤쪽 꽃은 조금 성기게 (가볍게)
      const o = old[i];
      return {
        idx: i, sc, bx, by, d, v, bud: !!bud, yaw0, tilt, L, zo: -d * 1e5,
        tier: d < .3 ? 0 : d < .62 ? 1 : 2, del: .1 + i * .16,
        head: buildHead(dens, v, bud), stem: buildStem(dens, L, v, i * 1.7 + .4),
        lean: o ? o.lean : 0, leanV: o ? o.leanV : 0, yo: 0, yoV: 0, hov: 0, ph: hash(i, 3) * 6.28,
        st: [0, 0, 0, 0, 0, 0], gr: [1, 1, 1, 1, 1, 1], cool: 0, pull: 0, M: null, T: [0, 0, 0], hx: bx, hy: hy * H
      };
    });
    falls = [];
    fieldX0 = 0;
    parts = []; const np = compact ? 14 : mode === "narrow" ? 24 : 46; for (let i = 0; i < np; i++) parts.push(spawn(true));
    return true;
  };

  // ---------- 꽃가루 ----------
  const spawn = (first, x, y, burst) => {
    const life = 4 + Math.random() * 6;
    const p = {
      x: x != null ? x : fieldX0 + Math.random() * (W - fieldX0), y: y != null ? y : H * (.1 + Math.random() * .85),
      vx: (Math.random() - .5) * 6, vy: -(5 + Math.random() * 14),
      ch: "··.+*"[Math.floor(Math.random() * 5)], c: POLLEN[Math.floor(Math.random() * 4)],
      age: first ? Math.random() * life : 0, life, ph: Math.random() * 6.28, f: 1.5 + Math.random() * 3
    };
    if (burst) { const a = Math.random() * 6.28, s = 60 + Math.random() * 150; p.vx = Math.cos(a) * s; p.vy = Math.sin(a) * s; p.life = 1.3 + Math.random(); p.age = 0; p.burst = true; }
    return p;
  };

  const rimChar = (nx, ny) => {
    if (!nx && !ny) return "+";
    const d = ((Math.atan2(ny, nx) + PI) / (PI / 4) + .5 | 0) % 8;
    return ["(", "/", "_", "\\", ")", "/", "-", "\\"][d];
  };

  // ---------- 꽃잎 떨어뜨리기 ----------
  const detach = (I, vx, vy) => {
    if (I.bud) return false;
    const att = []; for (let j = 0; j < 6; j++) if (I.st[j] === 0) att.push(j);
    if (att.length <= 2) return false;
    const j = att[(Math.random() * att.length) | 0], M = I.M, T = I.T, c = I.head.cent[j];
    const C = [M[0] * c[0] + M[1] * c[1] + M[2] * c[2] + T[0], M[3] * c[0] + M[4] * c[1] + M[5] * c[2] + T[1], M[6] * c[0] + M[7] * c[1] + M[8] * c[2] + T[2]];
    I.st[j] = 1; I.gr[j] = 0;
    falls.push({
      I, j, M: M.slice(), T: T.slice(), C, pos: C.slice(), vel: [vx, vy, (Math.random() - .5) * .4],
      a: 0, av: (Math.random() < .5 ? -1 : 1) * (2 + Math.random() * 2.5), ax: Math.random() * PI, age: 0, life: 5.5 + Math.random() * 2, ph: Math.random() * 6.28
    });
    return true;
  };

  // ---------- 그리기 ----------
  let Lx = 0, Ly = 0, Lz = 1;
  const plot = (x, y, z, nx, ny, nz, m, k, I, tier) => {
    const X = I.bx + x * I.sc, Y = I.by - y * I.sc;
    if (X < 0 || Y < 0) return;
    const c = X / cw | 0, r = Y / chH | 0;
    if (c >= cols || r >= rows) return;
    const id = r * cols + c, zz = z * I.sc + I.zo;
    if (zz <= ZB[id]) return;
    ZB[id] = zz;
    let back = 1;
    const dOrig = nx * Lx + ny * Ly + nz * Lz;
    if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; back = .8; }          // 얇은 꽃잎은 뒷면도 보임
    const dif = Math.max(0, nx * Lx + ny * Ly + nz * Lz), mb = m & 7;
    const trans = (mb < 2 || mb === 6) ? Math.max(0, -dOrig) * .28 : 0;   // 햇빛이 비쳐 보이는 얇은 꽃잎
    const rz = 2 * dif * nz - Lz, spec = rz > 0 ? Math.pow(rz, 14) * .4 : 0;
    const fog = .8 + .2 * clamp((z + 1) / 2, 0, 1);
    LU[id] = clamp(((.18 + .78 * dif) * k * back + spec + trans) * fog, 0, 1);
    MA[id] = m; IN[id] = I.idx; TI[id] = tier;
  };

  const draw = now => {
    const t = (now - tStart) / 1000, dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    lx += (lxT - lx) * Math.min(1, dt * 3); ly += (lyT - ly) * Math.min(1, dt * 3);
    { const ln = Math.hypot(lx, ly, .85); Lx = lx / ln; Ly = ly / ln; Lz = .85 / ln; }
    const nowMs = performance.now();
    if (nowMs - mT > 90) { mvx *= .8; mvy *= .8; }

    ZB.fill(-1e9);

    // 1) 송이마다: 바람에 흔들림 → 줄기 · 꽃 머리 · 꽃잎을 격자에 비춤
    for (const I of FL) {
      const gust = still ? 0 : Math.sin(t * .27) * Math.sin(t * .41 + I.bx * .004) * .06 + Math.sin(t * .8 + I.ph) * .03;
      const stiff = 13 + 6 * (1 - I.sc / 200);
      I.leanV += ((gust - I.lean) * stiff - I.leanV * 2.3) * dt;
      I.lean = clamp(I.lean + I.leanV * dt, -.42, .42);
      if (Math.abs(I.lean) >= .42) I.leanV *= .5;
      // 커서 가까이 가면 꽃이 커서 쪽으로 고개를 살짝 돌림
      const dx = mx - I.hx, dy = my - I.hy, near = mOn ? Math.max(0, 1 - Math.hypot(dx, dy) / (I.sc * 2.2)) : 0;
      I.hov += (near - I.hov) * Math.min(1, dt * 4);
      const tY = (still ? 0 : Math.sin(t * .25 + I.ph) * .2) + I.hov * clamp(dx / (I.sc * 1.5), -1, 1) * .22;
      I.yoV += ((tY - I.yo) * 6 - I.yoV * 2) * dt;
      I.yo += I.yoV * dt;
      // 꽃잎 다시 자라기
      for (let j = 0; j < 6; j++) if (I.st[j] === 2) { I.gr[j] += dt / 1.6; if (I.gr[j] >= 1) { I.gr[j] = 1; I.st[j] = 0; } }

      const tier = I.tier, L = I.L, lean = I.lean;
      // 줄기: 위로 갈수록 더 많이 휨
      const S_ = I.stem, SP = S_.P;
      for (let i = 0, o = 0; i < S_.n; i++, o += 8) {
        const y = SP[o + 1], q = clamp(y / L, 0, 1.2), a = lean * q * Math.sqrt(q), ca = Math.cos(a), sa = Math.sin(a);
        const x = SP[o], nx = SP[o + 3], ny = SP[o + 4];
        plot(x * ca + y * sa, -x * sa + y * ca, SP[o + 2], nx * ca + ny * sa, -nx * sa + ny * ca, SP[o + 5], SP[o + 6], SP[o + 7], I, tier);
      }
      // 꽃 머리
      const ca = Math.cos(lean), sa = Math.sin(lean);
      const T = I.T; T[0] = L * sa; T[1] = L * ca; T[2] = 0;
      const M = I.M = rotM(I.tilt + I.hov * .08 + (still ? 0 : Math.sin(t * .6 + I.ph) * .03), I.yaw0 + I.yo, lean * 1.15);
      I.hx = I.bx + T[0] * I.sc; I.hy = I.by - T[1] * I.sc;
      const HP = I.head.P, pr = I.head.pr, st = I.st, gr = I.gr;
      for (let i = 0, o = 0; i < I.head.n; i++, o += 8) {
        const p = pr[i];
        let g = 1;
        if (p < 6) { if (st[p] === 1) continue; g = gr[p]; if (g <= 0) continue; if (g < 1) g = g * g * (3 - 2 * g); }
        const x = HP[o] * g, y = HP[o + 1] * g, z = HP[o + 2] * g, nx = HP[o + 3], ny = HP[o + 4], nz = HP[o + 5];
        plot(M[0] * x + M[1] * y + M[2] * z + T[0], M[3] * x + M[4] * y + M[5] * z + T[1], M[6] * x + M[7] * y + M[8] * z,
          M[0] * nx + M[1] * ny + M[2] * nz, M[3] * nx + M[4] * ny + M[5] * nz, M[6] * nx + M[7] * ny + M[8] * nz, HP[o + 6], HP[o + 7], I, tier);
      }
    }

    // 2) 떨어지는 꽃잎: 팔랑팔랑 돌며 내려감
    for (let f = 0; f < falls.length; f++) {
      const F = falls[f], I = F.I;
      F.age += dt;
      const sy = I.by - F.pos[1] * I.sc;
      if (F.age > F.life || sy > H + 60) { I.st[F.j] = 2; I.gr[F.j] = -.8; falls.splice(f--, 1); continue; }   // 잠깐 쉬었다가 다시 자람
      const v = F.vel, k = Math.min(1, dt * 1.6);
      v[1] -= 1.1 * dt;
      v[0] += Math.sin(F.age * 2.6 + F.ph) * 1.3 * dt;
      v[0] -= v[0] * k; v[1] -= v[1] * k; v[2] -= v[2] * k;
      F.pos[0] += v[0] * dt; F.pos[1] += v[1] * dt; F.pos[2] += v[2] * dt;
      F.a += F.av * dt;
      const R = rotM(F.a, F.ax + F.a * .5, F.a * .3), Mf = mul3(R, F.M);
      const rx = F.T[0] - F.C[0], ry = F.T[1] - F.C[1], rz = F.T[2] - F.C[2];
      const ox = R[0] * rx + R[1] * ry + R[2] * rz + F.pos[0], oy = R[3] * rx + R[4] * ry + R[5] * rz + F.pos[1], oz = R[6] * rx + R[7] * ry + R[8] * rz + F.pos[2];
      const tier = Math.min(2, I.tier + (F.age > F.life - 1.4 ? 1 : 0) + (F.age > F.life - .6 ? 1 : 0));
      const HP = I.head.P, pr = I.head.pr;
      for (let i = 0, o = 0; i < I.head.n; i++, o += 8) {
        if (pr[i] !== F.j) continue;
        const x = HP[o], y = HP[o + 1], z = HP[o + 2], nx = HP[o + 3], ny = HP[o + 4], nz = HP[o + 5];
        plot(Mf[0] * x + Mf[1] * y + Mf[2] * z + ox, Mf[3] * x + Mf[4] * y + Mf[5] * z + oy, Mf[6] * x + Mf[7] * y + Mf[8] * z + oz + 2,
          Mf[0] * nx + Mf[1] * ny + Mf[2] * nz, Mf[3] * nx + Mf[4] * ny + Mf[5] * nz, Mf[6] * nx + Mf[7] * ny + Mf[8] * nz, HP[o + 6], HP[o + 7], I, tier);
      }
    }

    // 3) 경계 찾기 + 글자 고르기 + 같은 색끼리 모으기
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (FL.length && !TH_.noGlow) {                                                  // 꽃밭 뒤로 번지는 햇살 + 큰 꽃 둘레의 분홍빛
      const A = FL[0], R0 = A.sc;
      const sx = A.hx - R0 * (1 + lx * .3), sy = A.hy - R0 * (1.1 + ly * .2);
      let g = ctx.createRadialGradient(sx, sy, 0, sx, sy, R0 * 4);
      g.addColorStop(0, (TH_.glow||["rgba(255,244,214,.66)"])[0]); g.addColorStop(.35, "rgba(255,232,200,.28)"); g.addColorStop(1, "rgba(255,232,200,0)");
      ctx.fillStyle = g; ctx.fillRect(sx - R0 * 4, sy - R0 * 4, R0 * 8, R0 * 8);
      if (!TH_.noGlow2) {
      g = ctx.createRadialGradient(A.hx, A.hy, 0, A.hx, A.hy, R0 * 2);
      g.addColorStop(0, "rgba(255,214,224,.42)"); g.addColorStop(1, "rgba(255,214,224,0)");
      ctx.fillStyle = g; ctx.fillRect(A.hx - R0 * 2, A.hy - R0 * 2, R0 * 4, R0 * 4); }
    }
    ctx.font = `600 ${fs}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const rv = FL.map(I => still ? 2 : smooth(I.del, I.del + 1.6, t) * 1.15);   // 송이마다 차례로 글자가 해독되듯 나타남
    const buckets = new Map(), TH = 9, rad = compact ? 55 : 80;
    shown = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const id = r * cols + c, z = ZB[id];
      if (z === -1e9) continue;
      const h = HS[id], rvi = rv[IN[id]];
      if (h > rvi) continue;
      let ex = 0, ey = 0;
      if (c === 0 || ZB[id - 1] < z - TH) ex -= 1;
      if (c === cols - 1 || ZB[id + 1] < z - TH) ex += 1;
      if (r === 0 || ZB[id - cols] < z - TH) ey -= 1;
      if (r === rows - 1 || ZB[id + cols] < z - TH) ey += 1;
      const m = MA[id], mb = m & 7, lum = LU[id];
      let ch, step;
      if (ex || ey) {                                                // 윤곽: 줄기는 세로줄, 꽃잎 · 잎은 진한 점선
        ch = mb === 5 ? rimChar(ex, ey) : (mb === 4 && ex && !ey) ? "|" : (lum > .5 ? "·" : "•");
        step = Math.round(lum * 4);
      }
      else if (mb === 2) { ch = lum > .45 ? "•" : "·"; step = Math.round(3 + lum * 8); }
      else if (mb === 3) { ch = lum > .5 ? "o" : "@"; step = Math.round(2 + lum * 9); }
      else if (mb === 5) { ch = FIL[clamp(Math.round(2 + (1 - lum) * 6), 2, FIL.length - 1)]; step = Math.round(2 + lum * 8); }
      else { ch = RAMP[clamp(Math.round(3 + (1 - lum) * 6), 3, mb === 4 ? 7 : RAMP.length - 1)]; step = Math.round(.5 + lum * 9.5); }
      const px = c * cw + cw / 2, py = r * chH + chH / 2;
      if (h > rvi - .15) ch = GL[(Math.random() * GL.length) | 0];
      if (mOn) {                                                     // 커서 근처 글자가 일렁임
        const dx = px - mx, dy = py - my, d2 = dx * dx + dy * dy;
        if (d2 < rad * rad && Math.random() < (1 - Math.sqrt(d2) / rad) * .35) ch = GL[(Math.random() * GL.length) | 0];
      }
      for (let w = 0; w < waves.length; w++) {
        const wv = waves[w], rr = (t - wv.t0) * 520, d = Math.hypot(px - wv.x, py - wv.y);
        if (Math.abs(d - rr) < 16) { ch = GL[(Math.random() * GL.length) | 0]; step = Math.min(12, step + 4); }
      }
      const key = (TI[id] * NM + m) * 13 + step;
      let b = buckets.get(key); if (!b) buckets.set(key, b = []);
      b.push(ch, px, py);
      shown++;
    }
    buckets.forEach((b, key) => {
      const tier = (key / (NM * 13)) | 0, rest = key - tier * NM * 13;
      ctx.globalAlpha = TIER_A[tier];
      ctx.fillStyle = MATS[(rest / 13) | 0][rest % 13];
      ctx.globalAlpha = TH_.solid ? 1 : TIER_A[tier] * .5;
      for (let i = 0; i < b.length; i += 3) ctx.fillRect(b[i + 1] - cw / 2, b[i + 2] - chH / 2, cw + .5, chH + .5);
      ctx.globalAlpha = TIER_A[tier];
      for (let i = 0; i < b.length; i += 3) ctx.fillText(b[i], b[i + 1], b[i + 2]);
    });
    ctx.globalAlpha = 1;
    waves = waves.filter(w => t - w.t0 < 1.4);

    // 4) 꽃가루
    if (!still && t > 1.6) {
      for (let i = 0; i < parts.length; i++) {
        let p = parts[i];
        p.age += dt;
        if (p.age > p.life) { if (p.burst) { parts.splice(i--, 1); continue; } p = parts[i] = spawn(false); }
        p.x += (p.vx + Math.sin(t * 1.2 + p.ph) * 6) * dt; p.y += p.vy * dt;
        if (p.burst) { p.vx *= .96; p.vy *= .96; p.vy += 20 * dt; }
        ctx.globalAlpha = clamp(Math.sin(PI * p.age / p.life) * (.55 + .45 * Math.abs(Math.sin(t * p.f + p.ph))) * Math.min(1, (t - 1.6) / 1.5), 0, 1);
        ctx.fillStyle = p.c; ctx.fillText(p.ch, p.x, p.y);
      }
    }

    ctx.globalAlpha = 1;
  };

  // 가볍게: 움직임이 있을 때만 1초에 60번, 평소에는 30번
  let lastDraw = 0;
  const loop = now => {
    requestAnimationFrame(loop);
    if (!visible || document.hidden) { last = now; return; }
    const busy = drag || waves.length || falls.length || (now - tStart) < 3200 || mOn;
    if (!busy && now - lastDraw < 31) return;
    lastDraw = now;
    draw(now);
  };

  // ---------- 마우스 · 터치 ----------
  // 커서(손가락)가 지나가면 그 움직임만큼 꽃이 흔들림. 잡고 끌면 더 세게 + 꽃잎이 떨어짐
  const stir = (x, y, vx, vy, dtE, strong) => {
    const nowMs = performance.now();
    for (const I of FL) {
      const rad = I.sc * 1.1, d = Math.hypot(x - I.hx, y - I.hy);
      let f = d < rad ? 1 - d / rad : 0;
      if (y > I.hy && y < I.by) {                                  // 줄기를 스쳐도 흔들림
        const sx = I.bx + (I.hx - I.bx) * (I.by - y) / (I.by - I.hy), ds = Math.abs(x - sx);
        if (ds < 24) f = Math.max(f, .45 * (1 - ds / 24));
      }
      if (f <= 0) continue;
      const imp = clamp(vx * dtE / I.sc, -.6, .6) * f * (strong ? .9 : .35);
      I.leanV += imp * 4.5; I.yoV += imp * 3;
      if (strong && d < rad) {                                     // 꽃 위에서 끈 거리가 쌓이면 꽃잎이 한 장씩 떨어짐
        I.pull += Math.hypot(vx, vy) * dtE;
        if (I.pull > 46 && nowMs - I.cool > 220) {
          if (detach(I, clamp(vx / I.sc * .3, -1.6, 1.6), clamp(-vy / I.sc * .2, -.6, .9) + .25)) I.cool = nowMs;
          I.pull = 0;
        }
      }
    }
    for (const F of falls) {                                       // 떨어지는 꽃잎도 바람에 날림
      const I = F.I, px = I.bx + F.pos[0] * I.sc, py = I.by - F.pos[1] * I.sc, d = Math.hypot(x - px, y - py);
      if (d < 110) { const k = (1 - d / 110) * (strong ? .5 : .25); F.vel[0] += clamp(vx / I.sc, -6, 6) * k * dtE * 6; F.vel[1] -= clamp(vy / I.sc, -6, 6) * k * dtE * 6; F.av += vx * .002 * k; }
    }
  };
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let pX = null, pY = 0, pT = 0;
  cv.addEventListener("pointermove", e => {
    if (!started) return;
    const [x, y] = pos(e), tn = performance.now();
    const isMouse = e.pointerType === "mouse";
    if (isMouse) { mx = x; my = y; mOn = true; lxT = (x / W - .5) * 1.6 - .2; lyT = -(y / H - .5) * 1.6 + .3; }
    if (!isMouse && !drag) return;
    if (pX != null && tn - pT < 120) {
      const dtE = Math.max(.008, (tn - pT) / 1000), vx = (x - pX) / dtE, vy = (y - pY) / dtE;
      mvx = mvx * .4 + vx * .6; mvy = mvy * .4 + vy * .6; mT = tn;
      stir(x, y, mvx, mvy, dtE, !!drag);
    }
    pX = x; pY = y; pT = tn;
    if (drag && e.pointerId === drag.id) {
      if (Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) > 6) { drag.moved = true; play(); }
    }
  });
  cv.addEventListener("pointerdown", e => {
    if (!started || e.button > 0) return;
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false };
    const [x, y] = pos(e); pX = x; pY = y; pT = performance.now();
    if (e.pointerType === "mouse") try { cv.setPointerCapture(e.pointerId); } catch (err) {}
    cv.classList.add("grabbing");
  });
  const end = e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved && e.type === "pointerup") {                    // 그냥 누르면 물결 + 꽃가루 + 꽃이 통통
      const [x, y] = pos(e);
      waves.push({ x, y, t0: (performance.now() - tStart) / 1000 });
      for (let i = 0; i < 16; i++) parts.push(spawn(false, x, y, true));
      for (const I of FL) {
        const d = Math.hypot(x - I.hx, y - I.hy);
        if (d < I.sc * 1.1) { I.leanV += (x < I.hx ? 1 : -1) * 1.4; detach(I, (x < I.hx ? 1 : -1) * .5, .5); }
      }
      play();
    }
    drag = null; pX = null; cv.classList.remove("grabbing");
  };
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointercancel", end);
  cv.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { mOn = false; mx = my = -1e4; lxT = -.55; lyT = .6; pX = null; } });

  if ("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(cv);
  let rt;
  addEventListener("resize", () => {
    if (!started) return;
    clearTimeout(rt);
    rt = setTimeout(size, 120);
  });

  return {
    start() {
      if (started) return;
      const go = () => {
        if (!size()) return requestAnimationFrame(go);
        started = true; tStart = last = performance.now();
        requestAnimationFrame(loop);
      };
      go();
    }
  };
};
