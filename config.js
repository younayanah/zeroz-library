// 제로즈 무료 자료실 설정
// 유나가 구글 폼을 만든 뒤 클로드가 아래 두 칸을 채운다.
// formAction: 구글 폼 주소의 /viewform 을 /formResponse 로 바꾼 것
// emailEntry: 이메일 질문의 entry 번호 (예: "entry.123456789")
window.ZEROZ_LIBRARY = {
  name: "제로즈 무료 자료실",
  tagline: "재활 필라테스, 재활 요가, 재활 PT 선생님을 위한 마케팅 · 브랜딩 자료",
  subline: "처음 보는 회원도 믿고 예약할 수 있는 브랜드, 그 방법을 모았습니다.",
  studioLine: "재활운동 선생님을 위한 디자인 스튜디오",
  previewRatio: 0.25,
  formAction: "https://docs.google.com/forms/d/e/1FAIpQLSfMboeDr03eL4ffhDxlm79c9OUhfW291UUy9RH3DKI404_bGA/formResponse",
  emailEntry: "emailAddress",
  consentText: "자료 안내와 제로즈 소식을 이메일로 받는 데 동의합니다. 언제든 수신 거부할 수 있어요.",
  kakaoUrl: "http://pf.kakao.com/_xoNWJX/chat",
  littlyUrl: "https://open.zeroz.studio",
  instagramUrl: "https://www.instagram.com/younayanah_zeroz/",
  // 2026-12-14: zeroz.studio/free를 이 자료실로 합침. 맨 위 고정 자료(노션 링크)
  featured: [
    { title: "첫 브랜드 세팅 7단계 · 1부 브랜드 준비 (1~4단계)", desc: "내 손님과 매력 포인트를 찾아 사업의 한 문장을 만들고, 브랜드 이름 · SNS 프로필 · 색과 로고까지 정합니다.", get: "한 문장 · 이름 · 프로필 · 색과 로고", url: "https://www.notion.so/426cf78ee4cf8145a7d7f1363d048916" },
    { title: "첫 브랜드 세팅 7단계 · 2부 판매 준비 (5~7단계)", desc: "입구 · 주력 · 고급 상품과 가격을 정하고, 판매 창구를 열고, 첫 인사말과 자주 묻는 질문, 내 브랜드 북까지 만듭니다.", get: "상품 · 판매 창구 · 첫 인사말 · 브랜드 북", url: "https://www.notion.so/426cf78ee4cf81efb938d7094eb9f3d7" }
  ],
  fields: [
    { key: "다시 시작", title: "다시 시작", desc: "다시 내 이름으로 일하기 전에 정리할 것들" },
    { key: "회원 모으기", title: "회원 모으기", desc: "처음 본 회원이 나를 기억하게 하는 방법" },
    { key: "월 1000", title: "월 1,000", desc: "수업 하나를 생활이 되는 일로 바꾸는 방법" }
  ]
};
