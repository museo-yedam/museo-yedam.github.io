// ============================================================
// 여기만 고치면 사이트 전체 내용이 바뀝니다.
// image: asset 폴더의 이미지 경로를 넣으세요. 예) "../asset/poster.jpg"
//        비워 두면 색 블록이 나옵니다.
// ============================================================
window.SITE = {
  name: "무쇠 MUSEO",        // 퍼스널 브랜드 이름 (로고 / 로딩 / ©)
  realName: "김예담",
  role: "브랜드 마케터",
  roles: ["브랜드 마케터"],   // 홈 첫 화면 아래에서 번갈아 바뀌는 직무
  headline: "AI로 속도를 더한, 기획부터 제작과 개선까지 끝까지 책임지는 브랜드 마케터입니다.",
  city: "Seoul",
  // 첫 화면 영상. 예) "../asset/showreel.mp4"  비워 두면 갈색 그라데이션 임시 화면이 나옵니다.
  heroVideo: "",
  year: "2026",
  email: "yefam2939@gmail.com",
  phone: "",   // 비워 두면 연락처에 안 나옴
  intro: [
    "저는 기획부터 제작과 개선까지 책임지고, AI로 더 빠르게 더 많은 영상을 만드는 브랜드 마케터입니다.",
    "계원예술대학교 영상디자인과에서 영상을 공부하며 웹툰 원작 드라마의 대본 각색과 콘티, 홍보용 숏폼 영상까지 이야기를 화면으로 옮기는 과정을 처음부터 끝까지 경험했습니다. 생성형 AI를 기획과 이미지, 편집 단계에 적극적으로 활용해, 콘텐츠가 많이 필요한 브랜드가 더 빠르고 꾸준하게 이야기할 수 있도록 돕고 싶습니다."
  ],
  photo: "",   // About 페이지 사진. 예) "../asset/me.jpg"
  // 경력 / 학력. detail 은 작은 글씨로 아래에 붙는 설명 (없으면 생략)
  experience: [
    { year: "2026.12 – 2027.03", text: "청년취업사관학교 새싹(SeSAC) 프로덕트 마케터 과정 수강",
      detail: "320시간 동안 마케팅 기초부터 실무까지 배우고, 실제 기업과 함께하는 프로젝트(PBL)로 써브웨이, 세스코, K뷰티 브랜드의 마케팅을 기획하고 실행합니다." },
    { year: "2027.02", text: "계원예술대학교 영상디자인과 전문학사 졸업 예정" },
    { year: "2023.12 – 2024.02", text: "이보현의 스토리보드(TVConti) & (주)스토리피크",
      detail: "스토리보드 작가 이보현 님의 업무 보조로, 네이버웹툰 ‘마이데몬’ 드라마 제작을 위한 대본 각색, 콘티 제작, 콘티 홍보용 모션 숏폼 영상 제작을 맡았습니다." }
  ],
  // 수상. links 는 작은 링크로 옆에 붙음 (기사 / 영상 등)
  awards: [
    { year: "2026", text: "G5 대학연합 고용노동부 안양지청장상 공모전 우수상",
      links: [
        { label: "기사", href: "https://www.kaywon.ac.kr/CmsHome/news_02.aspx?c=교내소식&T=C&c1=1&sn=24171&page=1" },
        { label: "영상", href: "https://youtube.com/shorts/neAgSMEGV-w" }
      ] },
    { year: "2026", text: "IJM Korea 산학연계 캡스톤디자인 우수상",
      links: [{ label: "보도자료", href: "https://www.ijm.or.kr/news/?bmode=view&idx=172847247&t=board" }] }
  ],
  // 수료. file 은 수료증 PDF (누르면 새 탭으로 열림)
  completion: [
    { year: "2026.12", text: "Google AI Professional Certificate", detail: "Google / Coursera, 8개 과정 수료", file: "../asset/certificates/google-ai-professional-certificate.pdf",
      sub: [
        { year: "2026.12", text: "AI for App Deployment", file: "../asset/certificates/google-ai-app-deployment.pdf" },
        { year: "2026.12", text: "AI for App Building", file: "../asset/certificates/google-ai-app-building.pdf" },
        { year: "2026.12", text: "AI for Content Creation", file: "../asset/certificates/google-ai-content-creation.pdf" },
        { year: "2026.11", text: "AI for Writing and Communicating", file: "../asset/certificates/google-ai-writing-communicating.pdf" },
        { year: "2026.11", text: "AI for Research and Insights", file: "../asset/certificates/google-ai-research-insights.pdf" },
        { year: "2026.11", text: "AI for Brainstorming and Planning", file: "../asset/certificates/google-ai-brainstorming-planning.pdf" },
        { year: "2026.09", text: "AI for Data Analysis", file: "../asset/certificates/google-ai-data-analysis.pdf" },
        { year: "2026.09", text: "AI Fundamentals", file: "../asset/certificates/google-ai-fundamentals.pdf" }
      ] },
    { year: "2026.11", text: "Canva Essentials", detail: "Canva Design School", file: "../asset/certificates/canva-essentials.pdf" },
    { year: "2026.08 – 2026.09", text: "브랜드 디자인 직무부트캠프 수료", detail: "(주)코멘토 / 현직 대기업 브랜드 경험 디자이너와 함께 ‘브랜드 디자인’ 실무 경험하기", file: "../asset/certificates/comento-design-bootcamp.pdf" }
  ],
  clients: [],   // 생기면 이름을 넣으세요. 비어 있으면 홈에서 안 보임
  // (예비용) 3D 가 안 되는 기기에서 대신 띄울 2D 오브제. 배경이 투명한 PNG 경로.
  // size 는 크기 배율(기본 1). 비워 두면 감·도토리·단추·털실 같은 가을 소품 샘플이 나옵니다.
  // 예) { image: "../asset/camera.png", size: 1.2 },
  objects: [],
  // 3D 놀이터용 내 모델(.glb). Spline·Blender 등에서 내보낸 파일을 asset 폴더에 넣고 적으세요.
  // 비워 두면 감·도토리·단추·털실·머그·책·알약·도넛 3D 샘플이 나옵니다.
  // 예) { src: "../asset/camera.glb", size: 1.2 },
  models: [],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yedam-kim-933a6b437/" }
  ],
  // 9:16 30초 안팎 숏폼은 썸네일과 previewStart 를 1초 장면으로 맞춤 (속보입니다 참고).
  // previewImages: 영상이 없는 프로젝트는 대표 사진 몇 장을 0.5초씩 넘겨 미리보기로 보여줌 (블랙야크 참고).
  // previewStart: 목록·카드에 마우스를 올렸을 때 영상(video)을 몇 초부터 5초 재생할지. 영상이 없으면 썸네일만 보임.
  // previewClip: previewStart 구간을 미리 잘라 둔 5초짜리 가벼운 영상 (호버 때 이걸 재생해서 빠르고 끊김 없음).
  // 썸네일(image)은 16:9 기준. 세로 영상처럼 9:16 썸네일이면 thumbRatio: "9/16" 을 넣으세요.
  // 프로젝트: desc 는 상세 페이지 설명, images 는 상세 페이지 이미지들(순서대로 큰 것 → 둘 → 큰 것 …).
  // image 는 목록·카드에 쓰는 대표 이미지.
  projects: [
    { year: "2026", client: "IJM Korea / 계원예대 캡스톤디자인", title: "탑승 전, 꼭 확인해주세요", tag: "공익 캠페인 영상 / 팀 디렉팅", color: "#1f3b57",
      image: "../asset/projects/ijm/thumb-28s.jpg", video: "../asset/projects/ijm/boarding.mp4", previewStart: 28, previewClip: "../asset/projects/ijm/preview.mp4",
      role: "PM / 작가 / 디렉터 / 에디터",
      wideVideo: true,
      desc: [
        "국제 인권단체 IJM Korea와 함께한 산학연계 캡스톤 프로젝트로, 해외 취업 사기를 통한 인신매매의 레드플래그를 20대 대학생에게 알리는 캠페인 영상입니다.",
        "익숙한 기내 안전안내 영상을 패러디해 시청 저항을 낮춘 뒤, 승무원이 촬영장 밖으로 걸어 나오며 제4의 벽을 깨는 순간 메시지를 각인시키도록 구성했습니다.",
        "IJM 주관 최종 PT에서 8개 작품 중 우수상을 받았고, 〈UNVEIL: 드러난 위협〉과 계원예술대학교 KUMA 전시에서 상영되었습니다."
      ],
      toolsLabel: "My Role",
      tools: ["6인 팀 ‘비상구’ PM", "기획 / 작가 (Claude Sonnet 4.6)", "스토리보드 (Gemini Nano Banana 2)", "디렉터 / 컷 편집 (Premiere Pro)", "전시 포스터, 리플렛 디자인"],
      links: [{ label: "IJM Korea 보도자료", href: "https://www.ijm.or.kr/news/?bmode=view&idx=172847247&t=board" }],
      images: [],
      slides: [
        { src: "../asset/projects/ijm/plan-b5.jpg", cap: "크리에이티브 전략: 기내 안전영상 패러디 / 제4의 벽 깨기" },
        { src: "../asset/projects/ijm/plan-b6.jpg", cap: "매체 전략: 공항철도 / 공항 / 기내 스크린" },
        { src: "../asset/projects/ijm/plan-b7.jpg", cap: "스토리보드 ①: 기내 인사에서 촬영장으로" },
        { src: "../asset/projects/ijm/plan-b8.jpg", cap: "스토리보드 ②: 레드플래그 3가지" },
        { src: "../asset/projects/ijm/plan-b9.jpg", cap: "스토리보드 ③: 마무리와 IJM 로고" },
        { src: "../asset/projects/ijm/plan-b14.jpg", cap: "카메라 & 촬영 장비 / 로케이션" },
        { src: "../asset/projects/ijm/plan-b15.jpg", cap: "사운드 / 기술 구현: 그린스크린 합성" },
        { src: "../asset/projects/ijm/plan-b16.jpg", cap: "O4O: 탑승구 컨셉 체험 부스 / 리플렛 / 굿즈" },
        { src: "../asset/projects/ijm/poster.jpg", cap: "전시 포스터 (A3): 직접 디자인" },
        { src: "../asset/projects/ijm/unveil-1.jpg", cap: "EXHIBITION 01 〈UNVEIL: 드러난 위협〉 / 2026.07.30 / 헤이그라운드 성수시작점 B1 홀" },
        { src: "../asset/projects/ijm/unveil-4.jpg", cap: "UNVEIL 전시 안내 리플렛" },
        { src: "../asset/projects/ijm/kuma-11.jpg", cap: "EXHIBITION 02 〈우리가 만드는 정의: [ ]을 위한 디자인〉 / 2026.07.31 – 08.04 / 계원예술대학교 KUMA" },
        { src: "../asset/projects/ijm/kuma-10.jpg", cap: "KUMA 전시 부스" }
      ] },
    { year: "2026.09", client: "블랙야크 BAC / 코멘토 직무부트캠프", title: "블랙야크 VIP 고객초청행사 BX 설계", tag: "BX 설계 / 브랜드 디자인", color: "#1b2a3a",
      image: "../asset/projects/blackyak/page-03-concept.jpg", layout: "square",
      previewImages: ["../asset/projects/blackyak/page-03-concept.jpg", "../asset/projects/blackyak/page-04-banner.jpg", "../asset/projects/blackyak/page-05-invitation.jpg", "../asset/projects/blackyak/page-05b-mockup-print.jpg"],
      role: "전체 개인 제작",
      desc: [
        "블랙야크 BAC의 명산100, 백두대간, 섬 산100을 모두 완주한 VIP 고객 20명(회당 5인, 4회차)을 위한 고객초청행사의 브랜드 경험을 설계한 프로젝트입니다.",
        "영업팀 단독으로 진행했던 2020년 행사의 6대 불편(동선 혼잡, 담당자 식별 불가, 시연 대기, 편의 부재, 협의 공간 부재, 브랜드 이미지 괴리)을 출발점으로, 완주 고객을 한국 산의 안내자 ‘셰르파’로 예우하는 컨셉을 세웠습니다. 4주 동안 Discover–Define–Develop–Deliver 흐름에 따라 이해관계자, 고객접점 분석과 서비스 블루프린트를 거쳐, 배너, 초청장, 86인치 스트레치 모니터, 셰르파 인증서, 3관왕 메달 디자인과 제작 가이드, 진행 일정표와 유관부서 R&R까지 혼자 정리했습니다.",
        "리서치와 기획은 Claude와 함께했고, 시안은 Illustrator로, 배경 사진과 목업은 Gemini(Nano Banana)로 만들었습니다. 하나의 행사를 리서치, 공간 동선, 인쇄물, 디지털 화면, 굿즈까지 여러 방향의 브랜드 경험으로 함께 풀어낸 작업입니다."
      ],
      tools2: ["Claude Sonnet 4.6 : 리서치&기획", "Illustrator : 디자인 시안 제작", "Gemini Nano Banana 2 : 배경 사진, 목업사진"],
      images: [],
      slides: [
        { src: "../asset/projects/blackyak/page-01-summary.jpg", cap: "고객초청행사 프로젝트 요약: 목적 / 컨셉 / 일정 / 목표 / 페르소나" },
        { src: "../asset/projects/blackyak/page-10-schedule.jpg", cap: "진행 일정표" },
        { src: "../asset/projects/blackyak/page-11-rnr.jpg", cap: "프로젝트 유관부서 R&R" },
        { src: "../asset/projects/blackyak/page-03-concept.jpg", cap: "디자인 컨셉 및 톤앤매너" },
        { src: "../asset/projects/blackyak/page-04-banner.jpg", cap: "배너 디자인 시안 / 제작 스펙" },
        { src: "../asset/projects/blackyak/page-05-invitation.jpg", cap: "초청장 디자인 시안 / 제작 스펙" },
        { src: "../asset/projects/blackyak/page-05b-mockup-print.jpg", cap: "배너 / 초청장 목업" },
        { src: "../asset/projects/blackyak/page-06-monitor.jpg", cap: "86인치 스트레치 모니터 디자인 시안" },
        { src: "../asset/projects/blackyak/page-06b-mockup-monitor.jpg", cap: "스트레치 모니터 목업" },
        { src: "../asset/projects/blackyak/page-07-certificate.jpg", cap: "셰르파 인증서 디자인 시안" },
        { src: "../asset/projects/blackyak/page-08-medal.jpg", cap: "3관왕 인증 메달 디자인 가이드" },
        { src: "../asset/projects/blackyak/page-08b-mockup-goods.jpg", cap: "셰르파 인증서 / 3관왕 메달 목업" },
        { src: "../asset/projects/blackyak/page-09-guide.jpg", cap: "제작 가이드 종합" }
      ] },
    { year: "2026", client: "개인 프로젝트", title: "Action Board", tag: "AI 워크플로우 / 서비스 기획", color: "#6b5fb5",
      image: "../asset/projects/actionboard/universe.jpg",
      previewImages: ["../asset/projects/actionboard/universe.jpg", "../asset/projects/actionboard/board.jpg", "../asset/projects/actionboard/panel.jpg", "../asset/projects/actionboard/today.jpg"],
      role: "전체 개인 제작 (with Claude Code)",
      desc: [
        "바라보기만 하던 비전보드를, 직접 행동하게 만드는 액션보드로 바꿨습니다. 인스타그램과 유튜브에 저장만 하고 다시 보지 않던 영상을 링크 하나로 정리하고, 실천 계획까지 세워 줍니다.",
        "Claude가 인스타 영상을 직접 볼 수 없다는 한계를, 맥에서 영상을 받아 장면 캡처와 자막으로 바꿔 넘기는 구조로 풀었습니다. 링크를 넣으면 요약, 참고 포인트, 가볍게 해 보는 A안과 제대로 해 보는 B안이 담긴 카드가 보드에 생깁니다.",
        "경쟁 서비스 분석부터 디자인, 개발까지 혼자 맡았고, 코드는 Claude Code와 대화하며 만들었습니다. 추가 비용 없이 Claude 요금제 안에서 돌아갑니다."
      ],
      tools2: ["Claude Code Opus 5.5 : 기획, 디자인 구현, 개발", "프로그램 내 Claude : 영상 분석, 카드 작성", "yt-dlp / ffmpeg : 영상 받기, 장면 캡처", "Whisper : 음성을 글자로"],
      images: [],
      slides: [
        { src: "../asset/projects/actionboard/plan-problem.jpg", cap: "문제 정의: 저장은 쉬운데, 해보는 건 어렵습니다" },
        { src: "../asset/projects/actionboard/plan-how.jpg", cap: "작동 구조: 링크 넣기 → 영상을 장면과 글자로 → Claude가 정리 → 보드에 카드 생성" },
        { src: "../asset/projects/actionboard/plan-direction.jpg", cap: "보드 시안 3종: 빛과 세리프 / 스크랩북 / 떠다니는 우주(확정)" },
        { src: "../asset/projects/actionboard/universe.jpg", cap: "01 우주: 하는 중인 영감은 가까이 돌고, 해본 영감은 은하의 별이 됩니다" },
        { src: "../asset/projects/actionboard/board.jpg", cap: "02 보드: 같은 카드를 메이슨리 보드로 펼쳐 봅니다" },
        { src: "../asset/projects/actionboard/panel.jpg", cap: "03 카드 상세: 영상 요약과 참고 포인트" },
        { src: "../asset/projects/actionboard/practice.jpg", cap: "04 실천: 해볼 것 / 하는 중 / 해봄 세 줄로 나눠 봅니다" },
        { src: "../asset/projects/actionboard/today.jpg", cap: "05 오늘: 오늘 해 볼 단계 하나와 5분 타이머" },
        { src: "../asset/projects/actionboard/plan-idea.jpg", cap: "From saved, to tried.: 바라보는 비전보드에서, 행동하는 액션보드로" }
      ] },
    { year: "2026.10", client: "서초청년네트워크 SNS팀", title: "서초청년네트워크 SNS 카드뉴스", tag: "SNS 카드뉴스 / 콘텐츠 마케팅", color: "#2f6b4f",
      image: "../asset/projects/seocho/edu-1.jpg", layout: "square", thumbRatio: "4/5",
      previewImages: ["../asset/projects/seocho/edu-1.jpg", "../asset/projects/seocho/fest-1.jpg", "../asset/projects/seocho/edu-2.jpg", "../asset/projects/seocho/fest-3.jpg"],
      role: "기획, 카피, 디자인 (개인 제작)",
      desc: [
        "서초청년네트워크 SNS팀으로 활동하며 서초구 공식 청년 계정(@seocho.youth)에 올린 인스타그램 캐러셀 카드뉴스 2편입니다. 서초구에 살거나 활동하는 19~39세 청년이 타깃입니다.",
        "UX/UI 디자이너 과정 교육생 모집 편은 ‘포트폴리오 : 없을게 / 학원비 : 비쌀게 / 서초구 : 무료로 해줄게’라는 말장난 훅으로 시작해 혜택, 커리큘럼, 교육 정보, 추천 대상, QR 신청까지 6장으로 이어지도록 구성했습니다.",
        "2026 서초 AI 페스타 편은 ‘AI 몰라도 괜찮다’는 메시지로 진입 장벽을 낮추고, 체험존과 무대 프로그램, 오시는 길을 한 장씩 정리했습니다. 두 편 모두 Claude와 함께 기획하고 Figma로 디자인했습니다."
      ],
      tools2: ["Claude : 기획, 카피, Figma 디자인", "Figma : 캐러셀 카드 디자인"],
      links: [{ label: "교육생 모집 카드뉴스", href: "https://www.instagram.com/p/DeYXYEjmgrq/" }, { label: "AI 페스타 카드뉴스", href: "https://www.instagram.com/p/Defpo9GExto/" }],
      images: [],
      slides: [
        { src: "../asset/projects/seocho/edu-1.jpg", cap: "교육생 모집 1/6 표지: 포트폴리오 : 없을게 / 서초구 : 무료로 해줄게" },
        { src: "../asset/projects/seocho/edu-2.jpg", cap: "교육생 모집 2/6 혜택: 수강료 0원, 실무 중심 수업" },
        { src: "../asset/projects/seocho/edu-3.jpg", cap: "교육생 모집 3/6 커리큘럼: 배우는 건 실무, 남는 건 포트폴리오" },
        { src: "../asset/projects/seocho/edu-4.jpg", cap: "교육생 모집 4/6 교육 한눈에 보기: 기간 / 시간 / 장소" },
        { src: "../asset/projects/seocho/edu-5.jpg", cap: "교육생 모집 5/6 추천 대상: 이런 분을 찾고 있어요" },
        { src: "../asset/projects/seocho/edu-6.jpg", cap: "교육생 모집 6/6 신청 안내: QR 코드와 마감일" },
        { src: "../asset/projects/seocho/fest-1.jpg", cap: "AI 페스타 1/6 표지: 2026 서초 AI 페스타" },
        { src: "../asset/projects/seocho/fest-2.jpg", cap: "AI 페스타 2/6 AI 몰라도 괜찮다고요?" },
        { src: "../asset/projects/seocho/fest-3.jpg", cap: "AI 페스타 3/6 눈으로 보고, 손으로 체험!" },
        { src: "../asset/projects/seocho/fest-4.jpg", cap: "AI 페스타 4/6 6개 존 한눈에 보기" },
        { src: "../asset/projects/seocho/fest-5.jpg", cap: "AI 페스타 5/6 무대 프로그램 타임테이블" },
        { src: "../asset/projects/seocho/fest-6.jpg", cap: "AI 페스타 6/6 오시는 길과 문의" }
      ] },
    { year: "2026", client: "G5 대학연합 / 고용노동부 안양지청", title: "속보입니다", tag: "AI 숏폼 / 공공 캠페인", color: "#2b3f7a", ai: true,
      image: "../asset/projects/g5/thumb-1s.jpg", thumbRatio: "9/16", vertical: true, video: "../asset/projects/g5/sokbo.mp4", previewStart: 1, previewClip: "../asset/projects/g5/preview.mp4",
      role: "전체 개인 제작",
      desc: [
        "취업 준비로 통장 잔고가 바닥난 청년의 이야기를 뉴스 속보 형식으로 풀어, 국민취업지원제도와 고용복지+센터를 알리는 30초 세로 숏폼입니다.",
        "정책 언어를 청년의 언어로 바꾸는 것을 목표로, 앵커가 구직촉진수당(월 60만 원 × 최대 6개월, 최대 360만 원)과 지원 대상을 짚어 준 뒤 고용복지+센터 방문으로 자연스럽게 이어지도록 구성했습니다.",
        "기획부터 편집까지 혼자 맡아, Claude로 기획과 프롬프트를 설계하고 ChatGPT로 캐릭터 시트와 장면 이미지를 만든 뒤, Higgsfield로 영상을 생성했습니다. 뉴스 배경음악은 Suno로 직접 만들었고, Premiere Pro로 편집했습니다. G5 대학연합 고용노동부 안양지청장상 공모전에서 우수상을 받았습니다."
      ],
      tools: ["Claude Sonnet 4.6 : 기획, 프롬프트", "GPT Image 2.0 : 캐릭터 시트, 이미지", "Higgsfield Kling 3.0 Omni : 영상 생성", "Suno : 뉴스 배경음악", "Premiere Pro : 편집"],
      links: [{ label: "YouTube Shorts", href: "https://youtube.com/shorts/neAgSMEGV-w" }, { label: "Instagram Reels", href: "https://www.instagram.com/reel/DcuiFJ0ugQS/" }],
      images: [] },
    { year: "2026.12", client: "비공식 콘셉트 광고", title: "ZARA 체리스테인 15초 광고", tag: "AI 숏폼 / 제품 광고", color: "#5e1a26", ai: true,
      image: "../asset/projects/zara/thumb-end.jpg", thumbRatio: "9/16", vertical: true, video: "../asset/projects/zara/zara.mp4", previewStart: 1, previewClip: "../asset/projects/zara/preview.mp4",
      role: "전체 개인 제작",
      desc: [
        "향수 제품 하나를 AI 이미지와 영상 생성, 편집으로 15초 세로 광고까지 완성한 작업입니다. 체리 과즙이 번지는 장면을 향의 이미지로 연결했습니다.",
        "기준 스틸을 먼저 확정해 모든 컷의 시작 프레임으로 쓰고, 스틸에서 영상으로 컷 10개를 생성한 뒤 Premiere Pro로 속도와 흐름을 다듬었습니다. 로고 모션은 Remotion으로, 135BPM 하드테크노 음악은 코드로 직접 합성했습니다.",
        "시점이 90도 바뀌는 장면에서 병이 굴러버리는 문제는 \u201c카메라가 병과 함께 움직이고 병은 화면에 고정\u201d이라는 프롬프트로 해결했습니다."
      ],
      tools: ["Claude Opus 5.5 : 기획, 프롬프트", "Gemini Nano Banana 2 : 기준스틸생성", "Flow Veo 3.1 : 영상 생성", "Claude MCP & Premiere Pro : 편집", "Claude Remotion : 로고 모션", "Claude Code : 코드음악 합성"],
      images: [] }

  ]
};
