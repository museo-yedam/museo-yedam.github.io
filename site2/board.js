// 피그마 보드식 기획 섹션 (탑승 전 시안)
// project.html 의 본 스크립트보다 먼저 불러와 데이터에 board 를 붙이고,
// 본 스크립트가 그린 뒤 .d-end 맨 앞에 보드를 끼워 넣습니다.
(() => {
  const A = "../asset/projects/ijm/", B = "../asset/projects/ijm/board/";
  const L = B + "lf/";
  const BOARD = [
    { name: "Overview", ko: "기획 요약", cols: "pr", split: [[0, 1, 2, 4], [3]], cards: [
      { name: "Key Message", cls: "key", html: `<p class="k-q">“출국 전, 반드시 확인해야 할 <em>수칙</em>이 있다.”</p>`,
        title: "", long: "비행기 기내 좌석 스크린 안전안내영상 패러디" },
      { name: "Target", title: "핵심 타깃", body: "해외 취업, 연수, 봉사에 관심 있는 20대 대학생과 취업준비생" },
      { name: "Expected Effect", title: "기대효과", items: [
        "제4의 벽 깨기라는 장치를 전략으로 사용",
        "친숙한 포맷으로 시청 저항을 낮추고, 포맷이 깨지는 순간 메시지를 강하게 각인시킨다.",
        "3가지 레드플래그를 구체적 행동과 신고번호를 함께 전달해 실질적 예방효과를 높인다."] },
      { name: "Media", title: "매체 전략", media: [
        [B + "media-subway.jpg", "공항철도 열차 내 스크린", "공항으로 향하는 길의 동선에 따른 공항철도 열차 이동 중 내부 모니터 광고로 노출도 향상"],
        [B + "media-airport.jpg", "국제선 공항 내부 스크린", "국제선 공항의 출국장으로 향하는 길의 출국 동선에 따른 공항 내부 스크린 광고로 노출도 향상"],
        [B + "media-inflight.jpg", "비행기 기내 좌석 스크린", "기내 좌석 스크린에 영상을 재생해 강제로 영상에 몰입하게 만들어, 해외로 떠나기 전 마지막으로 레드플래그를 스스로 체크할 수 있게 한다."]] },
      { name: "Reformat", title: "영상 후가공 리포맷 21:9", body: "브랜드 중앙배치 표출형 화면으로 리포맷" }
    ] },
    { name: "Target", ko: "타깃 분석", cols: "tg", cards: [
      { name: "Main Target", title: "주요 타깃", body: "해외 취업, 연수, 봉사 등에 관심있는 대학생과 취업준비생들" },
      { name: "Cause 01", num: "01", title: "기회부족으로 인한 판단기준 붕괴", body: "국내에서 기회를 얻기 어려운 상황일수록 조건의 현실성을 따지기보다 기회 그 자체에 집중하게 되어, 비정상적인 제안에도 혹하게 되고 쉽게 수용하게 된다." },
      { name: "Cause 02", num: "02", title: "경험부족으로 인한 정보 비대칭", body: "해외 취업, 연수 과정 등에 대한 경험과 정보가 부족하여 사기의 전형적 패턴이나 레드플래그를 인지하지 못하고 경험의존적 판단을 하게 된다." },
      { name: "Red Flags", cls: "full", title: "레드플래그 주요 특징 (IJM 제공, UNODC 배포 자료)", flags: [
        ["너무 좋아보이는 내용", "높은 급여, 자격 또는 경험이 불필요함"],
        ["무료 비자 및 여행", "공식적인 절차를 거치지 않고 비자를 얻거나 무료로 해외에 갈 수 있다는 내용으로 현혹"],
        ["매력적인 위치", "대도시의 사무실이라는 약속"],
        ["모호한 회사의 세부정보", "회사 홈페이지가 모호하거나 검증 가능한 주소 또는 직원의 세부사항이 없음"],
        ["긴급성 및 압력", "비밀을 지키라고 강요하거나 기한 등을 압박하며 긴급성을 주는 행위"],
        ["비공식 또는 제3자를 통한 직업제공", ""]] }
    ] },
    { name: "Creative", ko: "크리에이티브 전략", cols: "cr", cards: [
      { name: "Concept", cls: "s3", title: "Concept", body: "비행기 기내 스크린 안전안내영상 패러디" },
      { name: "Message", cls: "s3", title: "Message", body: "출국 전, 반드시 확인해야 할 수칙이 있다." },
      { name: "Running Time", cls: "s3", title: "Running Time", body: "1분 30초" },
      { name: "Strategy", cls: "s3", title: "Strategy", body: "제4의 벽 깨기 장치 이용" },
      { name: "Evidence 01", cls: "s4", num: "01", title: "기내 안전영상 포맷 활용", body: "안전 정보를 전달하는 매개체이자 의사소통 수단으로서의 기내방송의 기능과 중요성 대두",
        src: "데이터마이닝과 질적연구 분석법을 활용한 항공기 기내안전에 대한 승객의 위험지각과 기내 방송 서비스 품질에 관한 탐색적 연구 / 한국호텔관광학회" },
      { name: "Evidence 02", cls: "s4", num: "02", title: "쌍방향 상호작용 욕구 자극", body: "상호작용 방식을 통한 매체에 대한 관심 증대, 유희 및 몰입 상승 효과 확인",
        src: "디지털콘텐츠의 상호작용요인이 몰입과 사용의도에 미치는 영향 / 한국콘텐츠학회" },
      { name: "Evidence 03", cls: "s4", num: "03", title: "흐름을 깨는 자극으로 몰입도 향상", body: "숏폼 콘텐츠에 익숙한 20대는 특히 짧고 강한 자극에 민감하게 반응한다. 제4의 벽 파괴는 몰입을 강제로 끌어올리는 장치",
        src: "다섯 번째 벽 깨기: 유튜브에서 콘텐츠 크리에이터와의 대인 커뮤니케이션 관찰 효과에 대한 두 가지 연구 / MDPI" }
    ] },
    { name: "Storyboard", ko: "스토리보드", cols: "sb", shots: [
      ["1", "1a", "MS", "손님 여러분, 안녕하십니까.", "기내 배경의 승무원. 밝은 음악, 1카메라"],
      ["1", "1b", "MS", "이륙 전, 좌석벨트 체결을 확인하고, 착용등이 켜져있는 동안에는 벨트를 매어 주십시오.", "좌석벨트 그래픽, 이어서 핸드폰 그래픽을 가리킨다. 모든 전자기기는 비행기 모드로"],
      ["1", "1c", "MS", "비상구는 비행기의 앞, 중간, 뒤에 위치해있으나", "비행기 그래픽을 가리키다 카메라1에서 카메라2로 시선 전환"],
      ["2", "2a", "LS", "그보다 너한테 중요한건", "촬영장 전체가 드러난다. 크로마키 세트, 조명, 널브러진 장비. 진지한 음악으로 전환"],
      ["2", "2b", "CU", "지금부터 잘 들어야해", "2카메라에 손을 얹고 화면이 잠깐 흔들린다. 팔로우포커스, 목소리 톤이 달라진다"],
      ["2", "2c", "MS", "여권은 반드시 직접 보관하고! 고용주나 동행인의 보관 요구는 즉시 거절해.", "진지한 표정과 목소리. 여권을 주머니에 넣는다"],
      ["3", "3", "OTS", "계약서는 반드시 직접 다 읽어야 해. 번역본이 없거나, 확인 시간을 주지 않으면", "계약서 더미를 들고 어깨 너머로"],
      ["4", "4", "MLS", "절대 서명하지 마!", "계약서 더미를 날려버린다"],
      ["5", "5", "POV", "과도한 급여, 불분명한 업무 내용. 이 중 하나라도 해당된다면", "노트북 속 구인공고 화면을 보여준다"],
      ["6", "6", "MCU", "멈추고 의심해야해.", "노트북을 세게 닫고 카메라를 본다. 로우앵글, 5컷 대사를 6컷에서 한 번에 녹음"],
      ["7", "7a", "LS", "외교부 영사콜센터, 82-2에 3210-0404, 24시간!", "핸드폰 패널을 가리킨다"],
      ["7", "7b", "Pan", "절대 혼자 결정하면 안돼. 알았지?", "다시 크로마키 세트장으로 걸어가고, 카메라가 우팬하며 따라간다"],
      ["7", "7c", "MS", "그럼, 안전하고 즐거운 비행 되십시오.", "1컷과 같은 화면. 다시 처음의 밝은 표정으로"],
      ["8", "", "Text", "노예로 태어난 사람은 없습니다.", "화이트아웃, IJM 슬로건"],
      ["9", "9", "LS", "너도 조심해야해. 알았지?", "크로마키 촬영장에서 스탭을 가리키며"],
      ["10", "", "Logo", "IJM 코리아", "화이트아웃, IJM 로고"]
    ] },
    { name: "Production", ko: "제작", cols: "pr", split: [[0, 1], [2, 3, 4]], cards: [
      { name: "Location", cls: "loc", imgs: [B + "sb/studio1.jpg", B + "sb/studio2.jpg"], title: "계원예대 디자인관 207A 호라이즌 스튜디오",
        body: "적당한 사이즈의 스튜디오, 한쪽은 화이트월 반대쪽은 블랙월" },
      { name: "Sound", cls: "snd", title: "사운드", tracks: [
          ["S#1", "밝은 성격의 배경음악", "동시녹음", "b", 1], ["S#2~6", "진지한 성격의 배경음악", "동시녹음, 현장 앰비언스", "d", 5],
          ["S#7, 9", "다른 밝은 성격의 배경음악", "동시녹음", "b", 2], ["S#8, 10", "다른 밝은 성격의 배경음악", "멘트 후시녹음", "b", 2] ],
        foot: "배경음악 PIXABAY / H6 6트랙 레코더 겸 멀티펑션 마이크, BPMK2 Eimage Boom Pole Mic System Kit 2" },
      { name: "Camera", title: "카메라와 촬영 장비", groups: [
          ["계원예대 디자인관 영상제작실", ["Sony A7S3", "SEL24-70", "Sony 12-24 F2.8 GM", "camgear elite15 cf", "C스탠드 + 헤드람 6개 / 고보세트", "Aputure NOVA P300C", "Aputure LS 60X", "FILMGEAR 1kw set 2개"]],
          ["계원예대 영상디자인과 과사무실", ["크로마키 배경천 PLGSET36 그린 3X6m", "TVLogic LVM-180A", "팔로우 포커스 / 송수신기"]]] },
      { name: "Props", title: "미술 소품", body: "승무원 유니폼 셔츠, 치마, 스카프, 구두 / 여권 2개(구여권, 신여권) / 계약서 출력물 30장 3가지 디자인 / 클립보드 / 노트북 / A2 사이즈 대형 스마트폰 패널 주문제작" },
      { name: "VFX", cls: "pipe", title: "그린스크린 촬영 + 합성", steps: [
          ["01", "그린스크린 촬영", "AI 배경 생성 후 Ae 합성"], ["02", "Beeble AI 합성", "VFX"],
          ["03", "다빈치 리졸브", "색보정"], ["04", "후가공 포맷", "브랜드 중앙배치 표출형 화면으로 리포맷"] ] }
    ] },
    { name: "O4O", ko: "체험 부스", note: "Online for Offline, 비행기 탑승구 콘셉트의 몰입형 체험 부스", cols: "pr", split: [[0, 1], [2, 3]], cards: [
      { name: "Space", title: "공간 연출", items: ["공항 컨셉의 세트로 공항으로의 입장을 연출", "입출구에는 “탑승 전 확인해주세요” 안내 문구로 입장 안내", "탑승권 형태의 팜플렛 배치", "테이프로 바닥에 탑승구 라인 제작"] },
      { name: "CTA", title: "후원 CTA 전략", items: ["스티커에 ‘이 스티커의 수익은 현대판 노예제의 피해자를 위해 쓰입니다’ 문구 삽입", "부스와 팜플렛 내 QR코드로 캠페인/후원 페이지 연결", "SNS 공유 유도: 스티커 사진 업로드 + 해시태그 이벤트", "현장 간편결제 QR 병렬 배치, 영상 사이드에 후원유도 QR 삽입"] },
      { name: "Leaflet", cls: "lf", html: `<div class="flip" tabindex="0" aria-label="리플렛 앞면과 뒷면"><div class="fl-in"><img class="fl-a" src="${L}front.jpg" alt="리플렛 앞면, 탑승권 형태"><img class="fl-b" src="${L}back.jpg" alt="리플렛 뒷면, 레드플래그 자가점검"></div></div>`,
        title: "팜플렛 (탑승권 형태)", body: "탑승구 체험 부스 현장 무료 배포, 인신매매 레드플래그 핵심 정보 수록, QR코드로 캠페인 페이지 혹은 후원 링크로 연결" },
      { name: "Goods", title: "여권 케이스 & 스티커 세트 판매", body: "판매가 2,000~3,000원, 수익 전액 IJM 후원" }
    ] },
    { name: "Exhibition", ko: "전시", split: [[0], [1, 2], [3, 4]], cols: "ex", cards: [
      { name: "Poster", img: A + "poster.jpg", title: "전시 포스터 (A3), 직접 디자인", zoom: 1 },
      { name: "UNVEIL", img: A + "unveil-1.jpg", title: "〈UNVEIL: 드러난 위협〉", body: "2026.07.30 헤이그라운드 성수시작점 B1 홀", zoom: 1 },
      { name: "Leaflet", img: A + "unveil-4.jpg", title: "UNVEIL 전시 안내 리플렛", zoom: 1 },
      { name: "KUMA", img: A + "kuma-11.jpg", title: "〈우리가 만드는 정의: [ ]을 위한 디자인〉", body: "2026.07.31 ~ 08.04 계원예술대학교 KUMA", zoom: 1 },
      { name: "Booth", img: A + "kuma-10.jpg", title: "KUMA 전시 부스", zoom: 1 }
    ] }
  ];

  window.__boardFor = title => title && title.indexOf("탑승 전") === 0 ? BOARD : null;

  const card = c => `
    <article class="bd-card${c.cls ? " " + c.cls : ""}${c.img ? " has-img" : ""}" data-name="${c.name}" tabindex="0">
      <i class="h tl"></i><i class="h tr"></i><i class="h bl"></i><i class="h br"></i>
      ${c.img ? `<div class="bd-img"${c.zoom ? ` data-zoom="${c.img}"` : ""}><img src="${c.img}" alt="${c.title || c.name}" loading="lazy" decoding="async"></div>` : ""}
      ${c.html || ""}
      ${c.title || c.long ? `<div class="bd-txt">${c.num ? `<b class="bd-num">${c.num}</b>` : ""}${c.title ? `<h3>${c.title}</h3>` : ""}${c.body ? `<p>${c.body}</p>` : ""}${c.long ? `<p class="long">${c.long}</p>` : ""}</div>` : ""}
      ${extra(c)}
      ${c.more ? `<div class="bd-more"><div><p>${c.more}</p></div></div>` : ""}
    </article>`;

  const shot = ([sc, img, tag, line, memo]) => `
    <article class="bd-card shot${img ? "" : " blank"}" data-name="S#${sc}${img && img.length > 1 ? " " + img.slice(-1).toUpperCase() : ""}" tabindex="0">
      <i class="h tl"></i><i class="h tr"></i><i class="h bl"></i><i class="h br"></i>
      <div class="bd-img${img ? "" : " wt"}"${img ? ` data-zoom="${B}sb/${img}.jpg"` : ""}>${img ? `<img src="${B}sb/${img}.jpg" alt="${sc}번 장면" loading="lazy">` : `<span>${tag === "Logo" ? "IJM" : line}</span>`}</div>
      <div class="sh-meta"><b>S#${sc}</b><em>${tag}</em></div>
      <p class="sh-line">“${line}”</p>
      <div class="bd-more"><div><p>${memo}</p></div></div>
    </article>`;
  const extra = c => (c.imgs ? `<div class="loc-imgs">${c.imgs.map(u => `<div class="bd-img" data-zoom="${u}"><img src="${u}" alt="" loading="lazy"></div>`).join("")}</div>` : "")
    + (c.chips ? `<ul class="chips">${c.chips.map(t => `<li>${t}</li>`).join("")}</ul>` : "")
    + (c.tracks ? `<ol class="tracks">${c.tracks.map(([s, m, r, t, w]) => `<li class="${t}" style="--w:${w}"><b>${s}</b><span class="bar"><i></i></span><span class="tx">${m}<small>${r}</small></span></li>`).join("")}</ol>` : "")
    + (c.steps ? `<ol class="steps">${c.steps.map(([n, t, d]) => `<li><b>${n}</b><span>${t}</span><small>${d}</small></li>`).join("")}</ol>` : "")
    + (c.items ? `<ul class="items">${c.items.map(t => `<li>${t}</li>`).join("")}</ul>` : "")
    + (c.src ? `<p class="src">출처: ${c.src}</p>` : "")
    + (c.foot ? `<p class="src">${c.foot}</p>` : "")
    + (c.groups ? c.groups.map(([h, l]) => `<p class="grp">${h}</p><ul class="chips">${l.map(t => `<li>${t}</li>`).join("")}</ul>`).join("") : "")
    + (c.flags ? `<ol class="flags">${c.flags.map(([t, d], i) => `<li><b>${String(i + 1).padStart(2, "0")}</b><span>${t}</span>${d ? `<small>${d}</small>` : ""}</li>`).join("")}</ol>` : "")
    + (c.media ? `<div class="mlist">${c.media.map(([u, t, d], i) => `<div class="mrow"><div class="bd-img" data-zoom="${u}"><img src="${u}" alt="${t}" loading="lazy"></div><div><b>${String(i + 1).padStart(2, "0")}</b><h4>${t}</h4><p>${d}</p></div></div>`).join("")}</div>` : "")
    + (c.checks ? `<ul class="checks">${c.checks.map(t => `<li>${t}</li>`).join("")}</ul>` : "");

  window.renderBoard = board => `
    <section class="board rv" aria-label="기획 보드">
      ${board.map((f, k) => `
      <div class="bd-frame" id="gate-${k + 1}">
        <header class="sign"><span class="gate"><small>GATE</small>${String(k + 1).padStart(2, "0")}</span>
          <span class="sg-t"><b>${f.ko}</b>${f.note ? `<span class="sg-note">${f.note}</span>` : `<span class="flap" data-t="${f.name.toUpperCase()}">${f.name.toUpperCase()}</span>`}</span></header>
        <div class="bd-grid ${f.cols}${f.cls ? " " + f.cls : ""}">${f.shots ? f.shots.map(shot).join("") : f.split ? f.split.map(g => `<div class="bd-col">${g.map(i => card(f.cards[i])).join("")}</div>`).join("") : f.cards.map(card).join("")}</div>
      </div>`).join("")}
    </section>`;

  // 본 스크립트가 그린 뒤 호출
  window.mountBoard = board => {
    const end = document.querySelector(".d-end");
    if (!end) return;
    end.insertAdjacentHTML("afterbegin", renderBoard(board));
    end.classList.add("has-board");

    end.querySelectorAll(".flip").forEach(f => f.addEventListener("click", () => f.classList.toggle("on")));

    // 이미지 크게 보기
    const lb = document.createElement("div");
    lb.className = "bd-lb"; lb.innerHTML = `<img alt=""><button type="button" aria-label="닫기">×</button>`;
    document.body.append(lb);
    const close = () => lb.classList.remove("on");
    lb.addEventListener("click", close);
    addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    end.querySelectorAll("[data-zoom]").forEach(el => el.addEventListener("click", () => {
      lb.querySelector("img").src = el.dataset.zoom; lb.classList.add("on");
    }));

    // 화면에 들어올 때 카드가 차례로 나타남
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const c = e.target, k = [...c.parentNode.children].indexOf(c) % 3;
      c.style.transitionDelay = k * 80 + "ms"; c.classList.add("in");
      setTimeout(() => c.style.transitionDelay = "", 800);
      io.unobserve(c);
    }), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    end.querySelectorAll(".bd-card").forEach(c => io.observe(c));
    // 빠르게 건너뛴 카드도 놓치지 않도록
    let tk = 0;
    const sweep = () => { tk = 0; end.querySelectorAll(".bd-card:not(.in)").forEach(c => {
      if (c.getBoundingClientRect().top < innerHeight) { c.classList.add("in"); io.unobserve(c); } }); };
    addEventListener("scroll", () => { if (!tk) tk = requestAnimationFrame(sweep); }, { passive: true });

    // 출발 안내판처럼 글자가 넘어가며 나타남
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const flip = el => {
      if (calm || el.dataset.done) return; el.dataset.done = 1;
      const t = el.dataset.t; let n = 0;
      const id = setInterval(() => {
        n++;
        el.textContent = [...t].map((ch, i) => ch === " " || n > 6 + i * 1.5 ? ch : AZ[(Math.random() * 26) | 0]).join("");
        if (n > 8 + t.length * 1.5) { el.textContent = t; clearInterval(id); }
      }, 45);
    };
    const fo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { flip(e.target); e.target.closest(".bd-frame").classList.add("on"); fo.unobserve(e.target); } }), { rootMargin: "0px 0px -15% 0px" });
    end.querySelectorAll(".flap").forEach(f => fo.observe(f));

    // 비행 경로 바: 보드를 지나는 동안 비행기가 섹션 사이를 이동
    const frames = [...end.querySelectorAll(".bd-frame")];
    const bar = document.createElement("nav");
    bar.className = "route"; bar.setAttribute("aria-label", "기획 보드 바로가기");
    bar.innerHTML = `<div class="rt-in"><span class="rt-end">출국 전</span><div class="rt-line"><i class="rt-fill"></i>
      ${board.map((f, k) => `<button type="button" style="left:${k / (board.length - 1) * 100}%" data-k="${k}"><span>${f.ko}</span></button>`).join("")}
      <svg class="rt-plane" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg></div>
      <span class="rt-end">도착</span></div>`;
    document.body.append(bar);
    const btns = [...bar.querySelectorAll("button")], fill = bar.querySelector(".rt-fill"), plane = bar.querySelector(".rt-plane");
    btns.forEach(b => b.addEventListener("click", () => frames[b.dataset.k].scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" })));
    const brd = end.querySelector(".board");
    let rq = 0;
    const track = () => {
      rq = 0;
      const r = brd.getBoundingClientRect(), mid = innerHeight * .4;
      bar.classList.toggle("show", r.top < innerHeight * .5 && r.bottom > innerHeight * .5);
      // 지금 보고 있는 섹션과 그 안에서의 진행 정도
      let k = 0;
      frames.forEach((f, i) => { if (f.getBoundingClientRect().top <= mid) k = i; });
      const fr = frames[k].getBoundingClientRect();
      const inK = Math.min(1, Math.max(0, (mid - fr.top) / fr.height));
      const p = Math.min(1, (k + (k < frames.length - 1 ? inK : 0)) / (frames.length - 1));
      fill.style.transform = `scaleX(${p})`; plane.style.left = p * 100 + "%";
      btns.forEach((b, i) => { b.classList.toggle("past", i < k); b.classList.toggle("cur", i === k); });
    };
    addEventListener("scroll", () => { if (!rq) rq = requestAnimationFrame(track); }, { passive: true });
    addEventListener("resize", track); track();
  };
})();
