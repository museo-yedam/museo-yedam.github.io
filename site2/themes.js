// ============================================================
// 프로젝트 상세 페이지의 톤앤매너 (프로젝트 제목으로 찾음)
// - 영상 프로젝트: 영상 장면을 여러 장 뽑아 많이 쓰인 색 · 눈에 띄는 색을 골라 만듦
// - 블랙야크: 기획서 '디자인 컨셉 및 톤앤매너' 컬러 시스템 6색 그대로
// bg 바탕 / fg 글자 / mut 보조 글자 / rose 장식 / roseD 강조 글자(링크) / cream 액자·카드 / wine 맨 밑 연락처 바탕
// blobs: 바탕에서 천천히 흐르는 색 8개 (r,g,b)
// 이 파일은 project.html 의 <head> 에서 바로 읽혀서, 페이지가 처음부터 그 색으로 보입니다.
// ============================================================
window.MUSEO_THEMES = {
  "속보입니다": {
    dark: true,
    bg: "#0b2547", fg: "#e8eff4", mut: "#9db2cc", rose: "#4b87dc", roseD: "#f08a66",
    cream: "#10305a", wine: "#061a35",
    blobs: ["2,59,166", "12,89,212", "4,53,106", "75,135,220", "218,111,76", "1,42,119", "232,239,244", "21,22,30"],
    swatches: [
      { hex: "#04356A", name: "Studio Navy" }, { hex: "#023BA6", name: "Broadcast Blue" }, { hex: "#0C59D4", name: "Screen Blue" },
      { hex: "#4B87DC", name: "Sky" }, { hex: "#E8EFF4", name: "Paper White" }, { hex: "#DA6F4C", name: "Breaking Coral" }
    ],
    from: "영상 장면 16컷에서 추출"
  },
  "블랙야크 VIP 고객초청행사 BX 설계": {
    dark: true,
    bg: "#0f0f0e", fg: "#F5F3EE", mut: "#9a9387", rose: "#6B5340", roseD: "#e0574f",
    cream: "#1a1a19", wine: "#1B2A3A",
    blobs: ["27,42,58", "58,74,58", "107,83,64", "138,131,119", "13,13,13", "27,42,58", "245,243,238", "58,74,58"],
    swatches: [
      { hex: "#0D0D0D", name: "배경 · Black" }, { hex: "#F5F3EE", name: "텍스트 · White" }, { hex: "#8A8377", name: "돌 · 암산" },
      { hex: "#6B5340", name: "흙" }, { hex: "#1B2A3A", name: "하늘" }, { hex: "#3A4A3A", name: "나무" }
    ],
    from: "기획서 컬러 시스템"
  },
  "탑승 전, 꼭 확인해주세요": {
    // 기획서(PPT) 아이보리 바탕 + IJM 블루(기획서 제목 색) + 영상의 하늘·청록
    dark: false, soft: .55,
    bg: "#fbfaf0", fg: "#132f48", mut: "#566a7a", rose: "#3e98ea", roseD: "#1f6db8",
    cream: "#fefef3", wine: "#1f5f9e",
    blobs: ["62,152,234", "254,254,243", "0,126,182", "42,136,149", "224,240,252", "57,179,147", "61,141,189", "250,246,226"]
  },
  "ZARA 체리스테인 15초 광고": {
    // 영상 마지막 장면의 체리 와인색 + 병 라벨 아이보리
    dark: true,
    bg: "#1c0608", fg: "#f0ebdd", mut: "#bfa49c", rose: "#8e1b24", roseD: "#e4485a",
    cream: "#2a0b0e", wine: "#120304",
    blobs: ["77,13,12", "35,7,8", "142,27,36", "110,16,26", "19,4,5", "238,233,219", "85,68,65", "176,30,44"]
  },
  "서초청년네트워크 SNS 캐러셀": {
    // 서초 AI 페스타 카드의 크림 바탕 + 초록 + 주황 + 짙은 초록
    dark: false, soft: .7,
    bg: "#fbf4e2", fg: "#1c4a2e", mut: "#5f7360", rose: "#3eab5c", roseD: "#d9860f",
    cream: "#fefbf3", wine: "#215e39",
    blobs: ["62,171,92", "245,166,35", "198,223,205", "253,228,188", "33,94,57", "251,244,226", "159,146,82", "184,202,182"]
  },
  "Action Board": {
    // 우주 화면의 보라 구슬 중심: 라벤더, 보라, 하늘, 복숭아, 민트
    dark: false, soft: .8,
    bg: "#ece6f8", fg: "#2b2342", mut: "#6d6390", rose: "#b39af2", roseD: "#8b5cf0",
    cream: "#f7f4fd", wine: "#4a3a86",
    blobs: ["196,170,245", "171,140,240", "214,200,250", "160,190,245", "245,200,214", "200,232,226", "230,210,250", "150,120,230"]
  }
};

// 상세 페이지면 바로 색을 바꿔 둠 (처음 보이는 순간부터 그 색)
(function () {
  if (document.body ? document.body.dataset.page !== "project" : !/project\.html/.test(location.pathname)) return;
  const S = window.SITE; if (!S) return;
  let i = parseInt(new URLSearchParams(location.search).get("i"), 10);
  if (!(i >= 0 && i < S.projects.length)) i = 0;
  const th = window.MUSEO_THEMES[S.projects[i].title];
  if (!th) return;
  window.MUSEO_THEME = th;
  const r = document.documentElement, rgb = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16)).join(", ");
  const set = (k, v) => r.style.setProperty(k, v);
  set("--bg", th.bg); set("--bgrgb", rgb(th.bg)); set("--fg", th.fg); set("--mut", th.mut);
  set("--rose", th.rose); set("--rose-d", th.roseD); set("--cream", th.cream); set("--wine", th.wine);
  set("--line", `rgba(${rgb(th.fg)}, .16)`);
  r.classList.add("themed"); if (th.dark) r.classList.add("theme-dark");
  const m = document.createElement("meta"); m.name = "theme-color"; m.content = th.bg; document.head.append(m);
})();
