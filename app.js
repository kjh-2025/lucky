const STORAGE_KEY = "fortune-shop-profile";

const fortunes = [
  {
    title: "작은 선택이 크게 돌아오는 날",
    text: "오늘은 평소보다 감이 빠르게 움직입니다. 고민하던 일을 아주 작게라도 시작하면 생각보다 좋은 반응이 따라올 수 있어요.",
  },
  {
    title: "말 한마디가 운을 여는 날",
    text: "먼저 안부를 묻거나 고마움을 표현해보세요. 가볍게 던진 말이 관계의 온도를 바꾸고, 필요한 기회까지 데려올 수 있습니다.",
  },
  {
    title: "정리하면 행운이 보이는 날",
    text: "어지러운 생각을 적어보면 답이 빨리 나옵니다. 책상, 메모장, 사진첩 중 하나만 정리해도 마음이 한 칸 넓어질 거예요.",
  },
  {
    title: "기대 밖의 칭찬을 받는 날",
    text: "오늘의 장점은 성실함보다 분위기입니다. 너무 완벽하게 보이려 하지 말고, 편하게 보여주는 모습이 더 매력적으로 남습니다.",
  },
  {
    title: "속도를 낮추면 이기는 날",
    text: "급하게 결정할수록 놓치는 게 생길 수 있습니다. 한 박자 쉬고 확인하면 실수를 피하고 더 좋은 선택지를 찾게 됩니다.",
  },
  {
    title: "새로운 취향이 열리는 날",
    text: "평소 고르지 않던 메뉴, 음악, 색을 골라보세요. 낯선 선택 하나가 지루했던 하루의 방향을 바꿔줄 수 있습니다.",
  },
];

const colors = ["체리 레드", "민트 그린", "햇살 옐로", "잉크 네이비", "라벤더", "크림 화이트", "코랄 핑크"];
const matches = ["양자리", "쌍둥이자리", "사자자리", "천칭자리", "사수자리", "물병자리", "물고기자리"];
const warnings = ["늦은 답장", "충동 구매", "과한 걱정", "빈속의 커피", "무리한 약속", "잠깐의 오해", "미룬 알림"];
const missions = [
  "오늘 찍은 사진 중 가장 마음에 드는 한 장을 따로 저장하기",
  "오후에 물 한 잔을 마시고 30초만 창밖 보기",
  "고마운 사람 한 명에게 짧게 메시지 보내기",
  "최근 미뤘던 알림 하나를 바로 처리하기",
  "평소보다 밝은 색 물건 하나를 들고 나가기",
  "자기 전에 내일 기대되는 일 한 줄 적기",
  "좋아하는 노래 첫 곡을 랜덤 재생하지 말고 직접 고르기",
];

const nameInput = document.querySelector("#nameInput");
const birthInput = document.querySelector("#birthInput");
const drawBtn = document.querySelector("#drawBtn");
const againBtn = document.querySelector("#againBtn");
const copyBtn = document.querySelector("#copyBtn");
const resultCard = document.querySelector("#resultCard");

const resultDate = document.querySelector("#resultDate");
const fortuneTitle = document.querySelector("#fortuneTitle");
const fortuneText = document.querySelector("#fortuneText");
const scoreBadge = document.querySelector("#scoreBadge");
const luckyColor = document.querySelector("#luckyColor");
const luckyNumber = document.querySelector("#luckyNumber");
const matchSign = document.querySelector("#matchSign");
const watchOut = document.querySelector("#watchOut");
const missionText = document.querySelector("#missionText");

let currentResult = null;

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

function hashText(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function pick(list, seed, offset) {
  return list[(seed + offset) % list.length];
}

function makeFortune(name, birth) {
  const seed = hashText(`${name}|${birth}|${todayKey()}`);
  const base = pick(fortunes, seed, 0);
  const score = 61 + (seed % 39);

  return {
    name,
    title: base.title,
    text: `${name}님, ${base.text}`,
    score,
    color: pick(colors, seed, 3),
    number: String((seed % 9) + 1),
    match: pick(matches, seed, 7),
    warning: pick(warnings, seed, 11),
    mission: pick(missions, seed, 17),
  };
}

function render(result) {
  currentResult = result;
  const now = new Date();
  resultDate.textContent = `${now.getMonth() + 1}월 ${now.getDate()}일 운세`;
  fortuneTitle.textContent = result.title;
  fortuneText.textContent = result.text;
  scoreBadge.textContent = result.score;
  luckyColor.textContent = result.color;
  luckyNumber.textContent = result.number;
  matchSign.textContent = result.match;
  watchOut.textContent = result.warning;
  missionText.textContent = result.mission;
  resultCard.hidden = false;
  resultCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function drawFortune() {
  const name = nameInput.value.trim() || "당신";
  const birth = birthInput.value || "0000-00-00";
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ name, birth }));
  render(makeFortune(name, birth));
}

async function copyResult() {
  if (!currentResult) return;

  const text = [
    `오늘의 운세: ${currentResult.title}`,
    `행운 점수: ${currentResult.score}`,
    `행운 색: ${currentResult.color}`,
    `행운 숫자: ${currentResult.number}`,
    `비밀 미션: ${currentResult.mission}`,
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "복사 완료";
  } catch {
    copyBtn.textContent = "복사 실패";
  }

  setTimeout(() => {
    copyBtn.textContent = "결과 복사";
  }, 1400);
}

function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return;
    nameInput.value = saved.name || "";
    birthInput.value = saved.birth || "";
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

drawBtn.addEventListener("click", drawFortune);
againBtn.addEventListener("click", drawFortune);
copyBtn.addEventListener("click", copyResult);

loadProfile();
