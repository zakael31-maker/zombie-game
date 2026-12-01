// 도감: 만난 생명체를 지역별로 모아 본다. 가까이서 한 번 보면 '만남'으로 기록된다.
import { TYPES } from './creatures.js';

const MEET = 200; // 좀비 주변 이만큼 안에 들어오면 만난 걸로 친다

// 지역별 순서 + 한 줄 소개
export const DEX_GROUPS = [
  { id: 'meadow', name: '초원', emoji: '🌼', types: {
    rabbit: '귀가 쫑긋, 깡충깡충 잘 도망가요',
    snail: '느릿느릿. 놀라면 껍질 속으로 쏙',
    caterpillar: '꼬물꼬물 풀잎을 냠냠',
    ladybug: '빨간 등에 까만 점이 콕콕',
    butterfly: '꽃 사이를 나풀나풀 날아다녀요',
    frog: '연못가에서 개굴개굴 폴짝',
    turtle: '단단한 등딱지가 자랑이에요',
    hedgehog: '가시가 따끔! 살살 다뤄 주세요',
    duck: '물 위를 동동 떠다녀요',
    cat: '햇볕 아래 낮잠이 제일 좋아요',
    quokka: '늘 방긋 웃는 행복한 얼굴',
    goose: '꽥꽥! 가까이 오면 쫓아와요',
    horse: '다가가서 타기를 누르면 태워 줘요',
    spirit: '숲속에서 반짝이는 버섯 친구',
  } },
  { id: 'village', name: '마을', emoji: '🏡', types: {
    hen: '모이를 쪼며 꼬꼬댁',
    chick: '엄마 닭을 졸졸 따라다녀요',
    villager: '마을을 산책하는 사람들',
    farmer: '빗자루를 휘두르며 마을을 지켜요',
  } },
  { id: 'snow', name: '겨울', emoji: '❄️', types: {
    hare: '하얀 털로 눈 속에 숨어요',
    penguin: '뒤뚱뒤뚱, 화나면 맞서요',
    fox: '복슬복슬 하얀 꼬리',
    snowman: '눈밭에 사는 동글동글 정령',
  } },
  { id: 'desert', name: '사막', emoji: '🌵', types: {
    lizard: '뜨거운 모래 위를 쌩쌩',
    meerkat: '두 발로 서서 망을 봐요',
    scorpion: '집게와 꼬리를 조심!',
    camel: '등에 혹이 두 개, 느긋하게 걸어요',
    prickle: '선인장 모자를 쓴 사막 정령',
  } },
  { id: 'jungle', name: '밀림', emoji: '🌴', types: {
    monkey: '나무 타기 선수, 장난꾸러기',
    parrot: '알록달록 깃털로 재잘재잘',
    sloth: '세상에서 제일 느긋한 친구',
    bee: '윙윙! 꽃밭을 지키는 꿀벌',
    bloom: '커다란 꽃을 피운 밀림 정령',
  } },
  { id: 'beach', name: '바닷가', emoji: '🏖️', types: {
    crab: '옆으로 사사삭, 집게를 번쩍',
    gull: '바닷바람을 타고 끼룩끼룩',
    seal: '모래 위에서 뒹굴뒹굴',
    starry: '별 모양으로 반짝이는 바다 정령',
  } },
];
// 목록에 빠진 생명체가 있으면 '그 밖에'로 모은다 (새 동물을 추가해도 도감에 나오게)
const listed = new Set(DEX_GROUPS.flatMap((g) => Object.keys(g.types)));
const extra = Object.keys(TYPES).filter((k) => !listed.has(k));
if (extra.length) DEX_GROUPS.push({ id: 'etc', name: '그 밖에', emoji: '✨', types: Object.fromEntries(extra.map((k) => [k, ''])) });

export const DEX_TOTAL = DEX_GROUPS.reduce((n, g) => n + Object.keys(g.types).length, 0);
export const dexCount = (state) => Object.keys(state.dex).filter((k) => TYPES[k]).length;

// 매 프레임: 가까이 있는 생명체를 '만남'으로 기록 (처음 만나면 이벤트)
export function noticeCreatures(state) {
  const z = state.zombie;
  if (state.inside) return;
  for (const c of state.creatures) {
    if (state.dex[c.type] || c.friend) continue;
    if (Math.abs(c.x - z.x) < MEET && Math.abs(c.y - z.y) < MEET) {
      state.dex[c.type] = 1;
      state.events.push({ type: 'dexNew', creature: c.type });
    }
  }
}
