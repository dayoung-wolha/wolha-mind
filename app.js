'use strict';
/* ───────────────────────────────────────────────────────────────────────
   월하 직관테스트 · Wolha Intuition Test
   Single-page app. No dependencies, no external requests, no data collected.
   ─────────────────────────────────────────────────────────────────────── */

/* ── SVG artwork ─────────────────────────────────────────────────────── */
const doorSvg = (id, c1, c2, dark, ornament) => `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <path d="M30 106V54a30 30 0 0 1 60 0v52Z" fill="url(#g${id})"/>
  <path d="M30 106V56a29 29 0 0 1 60 0v50" fill="none" stroke="${dark}" stroke-width="3.6" opacity=".5"/>
  <path d="M41 106V56a19 19 0 0 1 38 0v50" fill="none" stroke="#ffffff" stroke-width="2.8" opacity=".6"/>
  <path d="M26 106h68" stroke="${dark}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  <circle cx="80" cy="82" r="4.6" fill="${dark}"/>
  ${ornament}
</svg>`;

const umbSvg = (id, c1, c2, dark) => `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <path d="M60 66V92c0 9-5 14-12 13" fill="none" stroke="${dark}" stroke-width="6" stroke-linecap="round"/>
  <path d="M60 8v8" stroke="${dark}" stroke-width="5" stroke-linecap="round"/>
  <path d="M14 64C19 32 40 14 60 14s41 18 46 50Q95 75 84 64 72 75 60 64 48 75 36 64 25 75 14 64Z" fill="url(#g${id})"/>
  <path d="M33 44c5-13 15-20 27-21" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  <path d="M60 14v50M84 64 70 22M36 64 50 22" fill="none" stroke="#ffffff" stroke-width="2" opacity=".28"/>
</svg>`;

const gemSvg = (id, c1, c2) => `<svg viewBox="0 0 120 120" aria-hidden="true">
  <defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <path d="M37 28h46l20 25-43 51L17 53Z" fill="url(#g${id})"/>
  <path d="M17 53h86M37 28l12 25 11 51M83 28 71 53 60 104" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linejoin="round" opacity=".55"/>
  <path d="M37 28h46l4 6H33Z" fill="#ffffff" opacity=".32"/>
  <path d="M98 14l2.4 5.2 5.2 2.4-5.2 2.4-2.4 5.2-2.4-5.2-5.2-2.4 5.2-2.4z" fill="#FFD469"/>
</svg>`;

const ART = {
  logo: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.2 2.6A9.6 9.6 0 1 0 21.4 15 7.9 7.9 0 0 1 15.2 2.6Z" fill="#FFF6D8"/><circle cx="18.4" cy="5.6" r="1.3" fill="#FFE58A"/><circle cx="14.2" cy="9.2" r=".8" fill="#FFE58A"/></svg>`,

  key: `<svg viewBox="0 0 120 120" aria-hidden="true">
    <defs><linearGradient id="gkey" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE49A"/><stop offset=".55" stop-color="#F5B84B"/><stop offset="1" stop-color="#DD8F2E"/></linearGradient></defs>
    <g transform="rotate(-20 60 60)">
      <circle cx="60" cy="32" r="19" fill="none" stroke="url(#gkey)" stroke-width="11"/>
      <circle cx="60" cy="32" r="7" fill="#FFF5D6"/>
      <rect x="54.5" y="50" width="11" height="52" rx="5.5" fill="url(#gkey)"/>
      <rect x="64" y="74" width="14" height="7.5" rx="3.7" fill="url(#gkey)"/>
      <rect x="64" y="87" width="10" height="7.5" rx="3.7" fill="url(#gkey)"/>
      <path d="M53 58q7-4 14 0" stroke="#FFF7DE" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>
    </g>
    <path d="M98 18l2.6 5.6 5.6 2.6-5.6 2.6-2.6 5.6-2.6-5.6-5.6-2.6 5.6-2.6z" fill="#FFD469"/>
    <path d="M20 78l1.8 3.9 3.9 1.8-3.9 1.8-1.8 3.9-1.8-3.9-3.9-1.8 3.9-1.8z" fill="#FFC7D9"/>
  </svg>`,

  balloon: `<svg viewBox="0 0 120 120" aria-hidden="true">
    <defs><linearGradient id="gbal" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#FFC3D7"/><stop offset=".55" stop-color="#FF8FB4"/><stop offset="1" stop-color="#F0679A"/></linearGradient></defs>
    <path d="M60 84c-2 8 4 12 0 22" stroke="#D9A0BE" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M60 80c-26-17-36-32-30-46 6-13 24-12 30-1 6-11 24-12 30 1 6 14-4 29-30 46Z" fill="url(#gbal)"/>
    <path d="M42 34c-5 6-6 14-3 22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M54 83h12l-6 9z" fill="#EE5E8E"/>
    <path d="M95 24l2.2 4.8 4.8 2.2-4.8 2.2-2.2 4.8-2.2-4.8-4.8-2.2 4.8-2.2z" fill="#FFD469"/>
    <circle cx="22" cy="72" r="3" fill="#C7B8FF"/>
  </svg>`,

  moon: `<svg viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <linearGradient id="gmn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0B8"/><stop offset=".55" stop-color="#F8D66A"/><stop offset="1" stop-color="#EFB93F"/></linearGradient>
      <mask id="mmn"><rect width="120" height="120" fill="#000"/><circle cx="56" cy="62" r="40" fill="#fff"/><circle cx="78" cy="48" r="35" fill="#000"/></mask>
    </defs>
    <circle cx="56" cy="62" r="40" fill="url(#gmn)" mask="url(#mmn)"/>
    <path d="M94 40l2.6 5.6 5.6 2.6-5.6 2.6-2.6 5.6-2.6-5.6-5.6-2.6 5.6-2.6z" fill="#FFD469"/>
    <path d="M24 26l2 4.3 4.3 2-4.3 2-2 4.3-2-4.3-4.3-2 4.3-2z" fill="#D9CCFF"/>
    <circle cx="100" cy="80" r="3.2" fill="#FFC7D9"/>
    <circle cx="22" cy="76" r="2.6" fill="#FFD469"/>
  </svg>`,

  butterfly: `<svg viewBox="0 0 120 120" aria-hidden="true">
    <defs>
      <linearGradient id="gbw1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9CCFF"/><stop offset="1" stop-color="#B49BF5"/></linearGradient>
      <linearGradient id="gbw2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD0E2"/><stop offset="1" stop-color="#F58DB4"/></linearGradient>
    </defs>
    <g transform="translate(60 64)">
      <g>
        <path d="M0 -2C-8 -30 -42 -40 -48 -18 -53 -2 -28 8 0 2Z" fill="url(#gbw1)"/>
        <path d="M0 2C-10 10 -36 18 -34 34 -32 47 -10 38 0 8Z" fill="url(#gbw2)"/>
        <circle cx="-30" cy="-16" r="5" fill="#fff" opacity=".55"/>
        <circle cx="-22" cy="24" r="3.5" fill="#fff" opacity=".5"/>
      </g>
      <g transform="scale(-1 1)">
        <path d="M0 -2C-8 -30 -42 -40 -48 -18 -53 -2 -28 8 0 2Z" fill="url(#gbw1)"/>
        <path d="M0 2C-10 10 -36 18 -34 34 -32 47 -10 38 0 8Z" fill="url(#gbw2)"/>
        <circle cx="-30" cy="-16" r="5" fill="#fff" opacity=".55"/>
        <circle cx="-22" cy="24" r="3.5" fill="#fff" opacity=".5"/>
      </g>
      <ellipse cx="0" cy="0" rx="3.6" ry="17" fill="#5C4B8A"/>
      <path d="M-1 -15C-5 -25 -10 -29 -14 -30M1 -15C5 -25 10 -29 14 -30" stroke="#5C4B8A" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="-14" cy="-30" r="2.6" fill="#5C4B8A"/><circle cx="14" cy="-30" r="2.6" fill="#5C4B8A"/>
    </g>
    <path d="M100 20l2 4.4 4.4 2-4.4 2-2 4.4-2-4.4-4.4-2 4.4-2z" fill="#FFD469"/>
  </svg>`,

  'door-gold': doorSvg('dg', '#FFE9A8', '#F5B343', '#D98A1F',
    `<path d="M60 36l3.2 7 7 3.2-7 3.2-3.2 7-3.2-7-7-3.2 7-3.2z" fill="#fff" opacity=".92"/><circle cx="48" cy="68" r="2.4" fill="#fff" opacity=".8"/><circle cx="73" cy="56" r="2" fill="#fff" opacity=".8"/>`),
  'door-moon': doorSvg('dm', '#E4DBFF', '#A893F2', '#7A63D6',
    `<path d="M67 36a13 13 0 1 0 8 21 10.5 10.5 0 0 1-8-21z" fill="#fff" opacity=".92"/><circle cx="47" cy="70" r="2.4" fill="#fff" opacity=".8"/>`),
  'door-forest': doorSvg('df', '#C8ECCF', '#63C08D', '#2F9563',
    `<path d="M60 34c10 6 12 19 0 29-12-10-10-23 0-29z" fill="#fff" opacity=".9"/><path d="M60 40v19" stroke="#2F9563" stroke-width="2" opacity=".45" stroke-linecap="round"/>`),
  'door-star': doorSvg('ds', '#CDE2FF', '#6E9FF0', '#3F74CF',
    `<path d="M60 32l4.4 9.4 9.4 4.4-9.4 4.4-4.4 9.4-4.4-9.4-9.4-4.4 9.4-4.4z" fill="#fff" opacity=".92"/><circle cx="47" cy="70" r="2.2" fill="#fff" opacity=".8"/>`),

  'umb-peach': umbSvg('up', '#FFD3C2', '#FF9C7C', '#E0704E'),
  'umb-lav': umbSvg('ul', '#DDD2FF', '#A893F2', '#7A63D6'),
  'umb-mint': umbSvg('um', '#C6F0E2', '#6CD3B4', '#2CA383'),
  'umb-navy': umbSvg('un', '#6B77B8', '#39447A', '#2A3360'),

  'gem-rose': gemSvg('gr', '#FFD0DF', '#F26A9B'),
  'gem-sapphire': gemSvg('gs', '#BBD8FF', '#4C80E8'),
  'gem-emerald': gemSvg('ge', '#B7EBCB', '#2FA873'),
  'gem-amethyst': gemSvg('ga', '#E0CCFF', '#8B5FE0'),
};

/* ── UI strings ──────────────────────────────────────────────────────── */
const UI = {
  ko: {
    brand: '월하 직관테스트',
    brandSub: 'WOLHA INTUITION LAB',
    heroChip: '🌙 월하 직관연구소 · 10초 심리테스트',
    heroTitle: '가장 먼저 끌리는 걸<br>고르면, <em>마음이 보여요</em>',
    heroSub: '10초면 끝나는 직관 테스트 4종. 결과 하나 골라서 친구에게도 보내 보세요.',
    testsAria: '직관 테스트 목록',
    back: '← 테스트 목록',
    stepAria: '진행 단계',
    pickNo: ['1번', '2번', '3번', '4번'],
    resultBadge: '나의 결과',
    shareTitle: '결과 공유하기',
    copyLink: '🔗 결과 링크 복사',
    copyText: '📋 결과 텍스트 복사',
    retry: '↺ 다시 하기',
    more: '다른 테스트도 해볼까요?',
    linkCopied: '링크를 복사했어요! 친구에게 보내 보세요.',
    textCopied: '결과를 복사했어요! 어디든 붙여 넣어 보세요.',
    copyFail: '복사가 막혔어요. 주소창의 링크를 길게 눌러 복사해 주세요.',
    foot: '재미로 보는 직관 테스트예요. 정답은 없어요.<br>입력한 정보는 수집하지 않아요. · © 월하',
    docTitle: '월하 직관테스트 — 10초 심리테스트 (연애·행운·감정·신호)',
  },
  en: {
    brand: 'Wolha Intuition Test',
    brandSub: 'WOLHA INTUITION LAB',
    heroChip: '🌙 WOLHA INTUITION LAB · 10-SEC TESTS',
    heroTitle: 'Pick what draws you —<br><em>your heart does the rest</em>',
    heroSub: 'Four 10-second intuition tests. Take one — then send your result to a friend.',
    testsAria: 'Intuition tests',
    back: '← All tests',
    stepAria: 'Progress',
    pickNo: ['No.1', 'No.2', 'No.3', 'No.4'],
    resultBadge: 'Your result',
    shareTitle: 'Share your result',
    copyLink: '🔗 Copy result link',
    copyText: '📋 Copy result text',
    retry: '↺ Retake',
    more: 'Try another test',
    linkCopied: 'Link copied — send it to a friend!',
    textCopied: 'Result copied — paste it anywhere!',
    copyFail: 'Copy was blocked. Long-press the address bar to copy the link.',
    foot: 'Just for fun — there are no wrong answers.<br>Nothing you enter is collected. · © Wolha',
    docTitle: 'Wolha Intuition Test — 10-second psychology tests',
  },
};

/* ── Tests (4) ───────────────────────────────────────────────────────── */
const TESTS = [
  /* ① 그림 한 조각 — 연애 성향 */
  {
    id: 'love',
    cardArt: 'key',
    bg: 'linear-gradient(135deg,#ffffff 38%,#FFE9F0 100%)',
    tile: '#FFE1EC', pill: '#FFE3ED', ink: '#D65A88',
    medal1: '#FFE0EB', medal2: '#FFA9C4',
    ko: {
      name: '그림 한 조각', sub: '가장 먼저 끌리는 그림 1개', badge: '나의 연애 성향', meta: '1문항 · 5초',
      extraLabel: null, matchLabel: '잘 맞는 짝', cautionLabel: '조심할 점',
      steps: [{
        q: '가장 먼저 눈에 들어온 그림은?', hint: '3초 안에 고르세요',
        options: [
          { id: 'key', art: 'key', label: '열쇠' },
          { id: 'balloon', art: 'balloon', label: '하트 풍선' },
          { id: 'moon', art: 'moon', label: '달' },
          { id: 'butterfly', art: 'butterfly', label: '나비' },
        ],
      }],
      results: {
        key: {
          name: '한 번 마음 열면 끝까지 가는 순정형',
          tags: ['#순정파', '#표현은서툴게', '#행동으로증명'],
          desc: '좋아하는 마음을 말보다 행동으로 보여 주는 사람이에요. 천천히 마음을 열지만 한 번 열면 끝까지 가요. 상대가 작은 변화도 알아봐 줄 때 더 깊이 빠져요.',
          match: '나비형 — 밀당이 길어도, 묵묵히 곁을 지키는 당신을 알아봐요.',
          caution: '표현을 아끼면 상대가 마음을 몰라 헤매요. 한 번씩은 말로 꼭 알려 주세요.',
        },
        balloon: {
          name: '좋아하면 숨기지 못하는 직진형',
          tags: ['#직진', '#솔직표현', '#마음이얼굴에'],
          desc: '좋아하면 표정부터 다 티가 나는 사람이에요. 마음이 가면 망설이지 않고 먼저 다가가요. 그 솔직함이 상대를 웃게 하지만, 가끔은 속도 조절도 필요해요.',
          match: '달형 — 겉으론 쿨해도 속은 순정파라, 당신의 직진을 제일 정확히 알아봐요.',
          caution: '빠른 직진에 상대가 숨이 찰 수 있어요. 한 박자 쉬어 가면 더 오래가요.',
        },
        moon: {
          name: '겉은 쿨한 척, 속은 순정파',
          tags: ['#쿨한다정함', '#혼자만의시간', '#속은순정'],
          desc: '겉으로는 담담한 척하지만, 관심 있는 사람의 말 한마디를 오래 기억해요. 혼자만의 시간이 필요하지만 마음속엔 늘 그 사람이 있어요.',
          match: '열쇠형 — 당신의 쿨함 뒤에 있는 마음을 행동으로 알아봐 줘요.',
          caution: '괜찮은 척 서운함을 쌓아 두면 어느 날 갑자기 멀어져요. 작게라도 표현해요.',
        },
        butterfly: {
          name: '잡으려 하면 도망가는 매력형',
          tags: ['#밀당고수', '#섬세한감정', '#알고보면진심'],
          desc: '첫인상은 자유롭고 알 수 없지만, 마음이 열리면 누구보다 섬세해요. 다가오는 사람보다 한 걸음 뒤에서 천천히 마음을 보여 주는 사람이 편해요.',
          match: '열쇠형 — 묵묵히 곁을 지키는 사람이라, 당신의 문이 열리길 기다릴 줄 알죠.',
          caution: '밀당이 길어지면 상대가 지쳐요. 좋을 때 한 번은 확실한 신호를 주세요.',
        },
      },
    },
    en: {
      name: 'First Glance', sub: 'The first picture that draws you', badge: 'Your love style', meta: '1 question · 5 sec',
      extraLabel: null, matchLabel: 'Great match', cautionLabel: 'Watch out',
      steps: [{
        q: 'Which picture caught your eye first?', hint: 'Pick within 3 seconds',
        options: [
          { id: 'key', art: 'key', label: 'Key' },
          { id: 'balloon', art: 'balloon', label: 'Heart balloon' },
          { id: 'moon', art: 'moon', label: 'Moon' },
          { id: 'butterfly', art: 'butterfly', label: 'Butterfly' },
        ],
      }],
      results: {
        key: {
          name: 'Opens Once, Loves All the Way',
          tags: ['#devoted', '#actions-over-words', '#slow-to-open'],
          desc: 'You show love through actions more than words. It takes a while to open up, but once you do, you go all the way. When someone notices your small changes, you fall even deeper.',
          match: 'The Butterfly — even if they play hard to get, they notice how you quietly stay.',
          caution: 'If you keep your feelings unspoken, they may miss them. Say it in words at least once.',
        },
        balloon: {
          name: 'No-Hiding, All-In Straight Shooter',
          tags: ['#all-in', '#honest', '#heart-on-sleeve'],
          desc: 'When you like someone, your face gives it away. Once your heart moves, you don’t hesitate — you go first. That honesty makes people smile, though sometimes you need to ease off the gas.',
          match: 'The Moon — cool outside, pure inside, so they read your directness best.',
          caution: 'Your fast pace can leave someone breathless. Pause for a beat and it lasts longer.',
        },
        moon: {
          name: 'Cool Outside, Pure Inside',
          tags: ['#quietly-deep', '#me-time', '#soft-core'],
          desc: 'You act unbothered, yet you remember a single sentence from the person you care about for a long time. You need your own space, but they’re always somewhere in your heart.',
          match: 'The Key — reads the heart behind your coolness through actions.',
          caution: 'If you stack up little hurts behind a calm face, one day you’ll drift away. Say it, even quietly.',
        },
        butterfly: {
          name: 'The Hard-to-Catch Charmer',
          tags: ['#push-and-pull', '#delicate-heart', '#truly-sincere'],
          desc: 'At first you seem free and hard to read, but once your heart opens you’re more delicate than anyone. You feel safest with someone who shows their heart slowly from one step behind.',
          match: 'The Key — they know how to wait quietly for your door to open.',
          caution: 'Too long a game of push-and-pull wears people out. Give one clear signal when you feel good.',
        },
      },
    },
  },

  /* ② 네 개의 문 — 2027 뜻밖의 행운 */
  {
    id: 'luck',
    cardArt: 'door-moon',
    bg: 'linear-gradient(135deg,#ffffff 38%,#EFEAFF 100%)',
    tile: '#E9E2FF', pill: '#E6DFFF', ink: '#6C53D4',
    medal1: '#E6DCFF', medal2: '#B7A4F5',
    ko: {
      name: '네 개의 문', sub: '4가지 문 중 열고 싶은 문', badge: '2027년 뜻밖의 행운', meta: '2문항 · 10초',
      extraLabel: '행운이 오는 방식', matchLabel: '잘 맞는 짝', cautionLabel: '조심할 점',
      steps: [
        {
          q: '지금, 열고 싶은 문은 어느 쪽인가요?', hint: '문을 고르면 열려요',
          options: [
            { id: 'gold', art: 'door-gold', label: '금빛 문' },
            { id: 'moon', art: 'door-moon', label: '달빛 문' },
            { id: 'forest', art: 'door-forest', label: '숲의 문' },
            { id: 'star', art: 'door-star', label: '별의 문' },
          ],
        },
        {
          q: '문을 여는 순간, 가장 먼저 눈에 들어오는 건?', hint: '가장 먼저 떠오른 걸 고르세요',
          options: [
            { id: 'spark', emo: '✨', label: '반짝이는 빛' },
            { id: 'letter', emo: '💌', label: '접힌 편지' },
            { id: 'bird', emo: '🐦', label: '작은 새 한 마리' },
            { id: 'scent', emo: '🌸', label: '달큰한 꽃향기' },
          ],
        },
      ],
      results: {
        gold: {
          name: '뜻밖의 황금 기회형',
          tags: ['#뜻밖의입금', '#기회포착', '#현실감각'],
          desc: '잊고 있던 서류, 예상 못 한 제안처럼 ‘있지도 않았던 곳’에서 기회가 굴러들어요. 크지 않아도 그 문을 열 줄 아는 사람에게 큰 흐름으로 이어져요.',
          match: '달빛 문형 — 함께 있으면 들뜬 지출을 차분히 잡아 줘요.',
          caution: '들뜬 마음에 충동 지출하기 쉬워요. 들어온 만큼 10%는 먼저 저금해 두세요.',
          extra: {
            spark: '예고 없이, 반짝하고 찾아와요. 스쳐 가는 순간을 눈여겨보세요.',
            letter: '문자 한 통, 누군가의 한마디로 다가와요. 답장은 가볍게라도 꼭 보내세요.',
            bird: '자리를 옮기거나 새로운 걸 시작할 때 날아들어요. 낯선 제안을 한 번쯤 열어 보세요.',
            scent: '좋아하는 일에 몰두할 때 조용히 열려요. 마음이 가는 쪽을 먼저 해 보세요.',
          },
        },
        moon: {
          name: '사람이 데려오는 행운형',
          tags: ['#인연복', '#귀인운', '#한마디의조언'],
          desc: '오래 연락 없던 사람, 우연히 나눈 대화 속에 힌트가 숨어 있어요. 당신이 쌓아 둔 다정함과 신뢰가 어느 날 큰 선물처럼 돌아와요.',
          match: '별의 문형 — 당신이 이어 준 인연이 그 사람의 소원을 현실로 만들어 줘요.',
          caution: '남의 부탁을 다 들어주다 내 일을 미루기 쉬워요. ‘안 돼요’ 한마디도 연습해요.',
          extra: {
            spark: '반짝이는 아이디어를 누군가와 나눌 때 행운이 커져요.',
            letter: '오래된 연락처에서 반가운 소식이 와요. 먼저 안부를 건네 보세요.',
            bird: '모임·약속에 얼굴을 내밀 때 좋은 인연이 따라와요.',
            scent: '좋아하는 공간에서 우연히 마주친 사람이 힌트를 줘요.',
          },
        },
        forest: {
          name: '천천히 자라는 성장운형',
          tags: ['#느린성장', '#꾸준함', '#뿌리내리기'],
          desc: '빠른 결과는 없어도, 조용히 쌓아 온 배움과 습관이 서서히 모습을 드러내요. 남들 모르게 노력한 시간이 2027년엔 분명한 차이로 돌아와요.',
          match: '금빛 문형 — 결과를 현실로 바꿔 주는 추진력을 더해 줘요.',
          caution: '남의 속도와 비교하다 지치지 마세요. 당신의 계절은 조금 늦게 와요.',
          extra: {
            spark: '작은 성취가 반짝 보이는 순간이 와요. 기록해 두면 큰 힘이 돼요.',
            letter: '합격·수료·자격처럼 종이 한 장으로 증명되는 행운이 와요.',
            bird: '새로운 환경으로 한 걸음 옮길 때 싹이 트여요.',
            scent: '오래 해 온 것을 다시 꺼내면 향기처럼 힘이 되어 돌아와요.',
          },
        },
        star: {
          name: '소원이 이루어지는 성취형',
          tags: ['#소원성취', '#타이밍', '#영감'],
          desc: '막연히 바라던 일이 구체적인 계기로 모습을 드러내요. 자꾸 생각나는 그 일이 어쩌면 2027년의 답이에요.',
          match: '숲의 문형 — 꿈을 꾸준한 습관으로 바꿔 주는 사람이에요.',
          caution: '꿈만 좇으면 흐지부지돼요. 이번 주에 할 수 있는 한 가지부터 적어 보세요.',
          extra: {
            spark: '뜻밖의 무대·기회가 반짝하고 찾아와요. 손을 들 준비를 해 두세요.',
            letter: '당첨·합격·제안이 종이 또는 메시지로 현실이 돼요.',
            bird: '여행이나 낯선 곳에서 영감이 날아들어요.',
            scent: '좋아하는 것과 가까이할 때 소원이 스르르 열려요.',
          },
        },
      },
    },
    en: {
      name: 'Four Doors', sub: 'The one door you want to open', badge: 'Your unexpected luck for 2027', meta: '2 questions · 10 sec',
      extraLabel: 'How the luck arrives', matchLabel: 'Great match', cautionLabel: 'Watch out',
      steps: [
        {
          q: 'Which door would you open right now?', hint: 'Choose a door and it opens',
          options: [
            { id: 'gold', art: 'door-gold', label: 'Golden door' },
            { id: 'moon', art: 'door-moon', label: 'Moonlit door' },
            { id: 'forest', art: 'door-forest', label: 'Garden door' },
            { id: 'star', art: 'door-star', label: 'Starlit door' },
          ],
        },
        {
          q: 'The door opens — what do you notice first?', hint: 'Go with your first instinct',
          options: [
            { id: 'spark', emo: '✨', label: 'A shimmer of light' },
            { id: 'letter', emo: '💌', label: 'A folded letter' },
            { id: 'bird', emo: '🐦', label: 'A little bird' },
            { id: 'scent', emo: '🌸', label: 'A sweet scent' },
          ],
        },
      ],
      results: {
        gold: {
          name: 'The Golden Opportunity',
          tags: ['#surprise-money', '#spots-chances', '#down-to-earth'],
          desc: 'An opportunity rolls in from somewhere you never thought to look — a forgotten form, an out-of-the-blue offer. It may be small, but for those who dare open that door, it becomes a bigger current.',
          match: 'The Moonlit Door — together they gently stop your excited spending.',
          caution: 'Excitement makes impulse buys easy. Save 10% of whatever comes in first.',
          extra: {
            spark: 'It arrives without warning — a sudden glint. Keep an eye on passing moments.',
            letter: 'It comes as a text or a single sentence from someone. Reply, even lightly.',
            bird: 'It flies in when you move or start something new. Say yes to one unfamiliar offer.',
            scent: 'It opens quietly while you’re absorbed in what you love. Follow what your heart leans toward.',
          },
        },
        moon: {
          name: 'The People-Bringer',
          tags: ['#social-luck', '#helpful-people', '#one-good-word'],
          desc: 'A person you haven’t heard from in ages, or a chance conversation, hides a clue for you. The kindness and trust you’ve built return one day as a big gift.',
          match: 'The Starlit Door — the connection you make turns their wish into reality.',
          caution: 'You tend to say yes to everyone and put your own work off. Practice saying ‘not now.’',
          extra: {
            spark: 'Luck grows when you share a bright idea with someone.',
            letter: 'Good news arrives from an old contact. Send a hello first.',
            bird: 'A kind connection follows when you show up to gatherings.',
            scent: 'Someone you bump into in a place you love gives you a hint.',
          },
        },
        forest: {
          name: 'The Slow Grower',
          tags: ['#slow-growth', '#consistency', '#deep-roots'],
          desc: 'There’s no quick result, but the learning and habits you’ve quietly stacked slowly show themselves. The time you worked where nobody was watching returns as a clear difference in 2027.',
          match: 'The Golden Door — adds the drive that turns results into reality.',
          caution: 'Don’t wear yourself out comparing speeds with others. Your season simply arrives a little later.',
          extra: {
            spark: 'A moment comes when a small win glints into view. Write it down — it becomes strength.',
            letter: 'Paper proof arrives — a pass, a certificate, a qualification.',
            bird: 'It sprouts when you step into a new environment.',
            scent: 'Bring out what you’ve long practiced and it returns like a familiar scent.',
          },
        },
        star: {
          name: 'The Wish-Fulfiller',
          tags: ['#wish-come-true', '#timing', '#inspiration'],
          desc: 'Something you vaguely wished for takes shape through a concrete trigger. The thing you keep thinking about may well be 2027’s answer.',
          match: 'The Garden Door — turns dreams into steady habits for you.',
          caution: 'Chasing dreams without a plan fizzles out. Write one thing you can do this week.',
          extra: {
            spark: 'An unexpected stage or chance glints your way. Keep your hand ready.',
            letter: 'A win, an acceptance, an offer becomes real on paper or in a message.',
            bird: 'Inspiration flies in during a trip or in an unfamiliar place.',
            scent: 'Wishes open softly when you stay close to what you love.',
          },
        },
      },
    },
  },

  /* ③ 비 오는 날의 우산 — 이별·감정 대처법 */
  {
    id: 'umbrella',
    cardArt: 'umb-peach',
    bg: 'linear-gradient(135deg,#ffffff 38%,#E3F7EF 100%)',
    tile: '#D9F4E9', pill: '#D9F4E9', ink: '#1F9B76',
    medal1: '#D6F3E8', medal2: '#8FDCC4',
    ko: {
      name: '비 오는 날의 우산', sub: '비 오는 날 고르고 싶은 우산 색', badge: '이별·감정 대처법', meta: '2문항 · 10초',
      extraLabel: '지금 나에게 필요한 위로', matchLabel: '잘 맞는 짝', cautionLabel: '조심할 점',
      steps: [
        {
          q: '비 오는 날, 손이 가는 우산은?', hint: '손이 가는 색을 골라 보세요',
          options: [
            { id: 'peach', art: 'umb-peach', label: '복숭아빛 우산' },
            { id: 'lavender', art: 'umb-lav', label: '라벤더빛 우산' },
            { id: 'mint', art: 'umb-mint', label: '민트빛 우산' },
            { id: 'navy', art: 'umb-navy', label: '네이비 우산' },
          ],
        },
        {
          q: '빗속을 걷다, 제일 듣고 싶은 한마디는?', hint: '지금 마음이 듣고 싶은 말',
          options: [
            { id: 'wait', emo: '🌿', label: '괜찮아, 천천히 가' },
            { id: 'cover', emo: '☂️', label: '내가 우산 씌워 줄게' },
            { id: 'listen', emo: '🎧', label: '빗소리 그대로 듣자' },
            { id: 'eat', emo: '🍜', label: '비 그치면 뭐 먹을래?' },
          ],
        },
      ],
      results: {
        peach: {
          name: '밝은 척 웃는 다정형',
          tags: ['#웃으며삭임', '#오래기억', '#다정한미련'],
          desc: '이별 앞에서도 ‘괜찮아’를 먼저 말하는 사람이에요. 주변을 챙기다 정작 자기 아픔은 혼자 밤에 꺼내 봐요. 마음을 다스리는 데는 시간이 조금 필요해요.',
          match: '민트 우산형 — 당신이 혼자 삭이지 않게 곁에서 웃음을 건네요.',
          caution: '억지로 괜찮은 척하면 마음이 더 오래 아파요. 슬플 땐 슬프다고 말해도 돼요.',
          extra: {
            wait: '서두르지 않아도 된다는 말 한마디가 가장 큰 위로가 돼요. 당신의 속도대로 울고 나면 괜찮아져요.',
            cover: '누군가 말없이 챙겨 주는 다정함에 마음이 녹아요. 먼저 손을 내밀어 봐도 좋아요.',
            listen: '아무 말 없이 곁에 있어 주는 것만으로 충분해요. 조용한 동행을 부탁해 보세요.',
            eat: '웃음 넘치는 약속 하나가 회복의 시작이 돼요. 내일 맛있는 거 먹으러 가요.',
          },
        },
        lavender: {
          name: '차분하게 정리하는 현실형',
          tags: ['#이유를찾는', '#감정정리', '#쿨한척'],
          desc: '감정에 휩쓸리기보다 ‘왜 이렇게 됐지’를 곱씹으며 스스로를 달래요. 겉으론 금방 털어낸 것 같지만, 마음속으로는 오래 정리 중이에요.',
          match: '복숭아 우산형 — 당신이 말로 못 한 마음을 먼저 알아봐 줘요.',
          caution: '혼자 분석만 하다 결론을 말로 못 해요. 신뢰하는 한 사람에겐 털어놓아 보세요.',
          extra: {
            wait: '정리될 때까지 기다려 주는 사람이 당신에게 제일 큰 위로예요.',
            cover: '당신이 넘어질 때 붙잡아 줄 손 하나만 있어도 충분해요.',
            listen: '빗소리처럼 잔잔한 환경이 생각을 정리하게 도와줘요.',
            eat: '익숙한 맛 한 그릇이 마음의 속도를 되돌려 놓아요.',
          },
        },
        mint: {
          name: '빨리 털고 앞으로 가는 회복형',
          tags: ['#회복빠름', '#새출발', '#긍정'],
          desc: '울 것 다 울고 나면 ‘이제 됐어’ 하고 다음을 생각해요. 주변에선 쿨하다고 오해하지만, 당신 나름대로 충실히 애도한 거예요.',
          match: '네이비 우산형 — 당신의 밝음이 깊은 마음의 문을 열어 줘요.',
          caution: '안 아픈 척 빨리 넘기면 비슷한 상황에서 또 아파요. 배운 점은 꼭 적어 두세요.',
          extra: {
            wait: '‘천천히 가도 돼’라는 말이 오히려 마음을 가볍게 해요.',
            cover: '누가 먼저 챙겨 주면 ‘나도 기대도 되겠구나’ 하고 마음이 열려요.',
            listen: '좋아하는 노래 한 곡이면 기분이 금방 맑아져요.',
            eat: '친구와의 약속은 당신에게 가장 빠른 회복제예요.',
          },
        },
        navy: {
          name: '조용히 담아 두는 깊은 감정형',
          tags: ['#깊은마음', '#참다가한번', '#진득한정'],
          desc: '겉으론 담담해 보여도 마음속엔 사연이 길게 남아요. 표현을 아끼다 보니 상대는 당신이 괜찮은 줄 알고 놓쳐 버리기도 해요.',
          match: '민트 우산형 — 밝게 다가와 당신이 말을 꺼내게 도와줘요.',
          caution: '참을 수 있는 만큼만 참아요. 서운함은 그때그때 짧게라도 표현하세요.',
          extra: {
            wait: '기다려 주는 사람이 있어야 마음을 꺼낼 수 있어요.',
            cover: '말 대신 행동으로 챙겨 주는 사람에게 마음이 열려요.',
            listen: '말없이 곁을 지켜 주는 사람이 제일 고마워요.',
            eat: '익숙한 사람과의 식탁에서야 비로소 속마음을 꺼내요.',
          },
        },
      },
    },
    en: {
      name: 'Rainy Day Umbrella', sub: 'The umbrella color you’d pick on a rainy day', badge: 'How you handle feelings & goodbyes', meta: '2 questions · 10 sec',
      extraLabel: 'The comfort you need right now', matchLabel: 'Great match', cautionLabel: 'Watch out',
      steps: [
        {
          q: 'On a rainy day, which umbrella do you reach for?', hint: 'Pick a color',
          options: [
            { id: 'peach', art: 'umb-peach', label: 'Peach umbrella' },
            { id: 'lavender', art: 'umb-lav', label: 'Lavender umbrella' },
            { id: 'mint', art: 'umb-mint', label: 'Mint umbrella' },
            { id: 'navy', art: 'umb-navy', label: 'Navy umbrella' },
          ],
        },
        {
          q: 'Walking in the rain, what would you most want to hear?', hint: 'What your heart wants to hear',
          options: [
            { id: 'wait', emo: '🌿', label: 'It’s okay, take your time' },
            { id: 'cover', emo: '☂️', label: 'I’ll hold the umbrella for you' },
            { id: 'listen', emo: '🎧', label: 'Let’s just listen to the rain' },
            { id: 'eat', emo: '🍜', label: 'When it stops, what shall we eat?' },
          ],
        },
      ],
      results: {
        peach: {
          name: 'The Bright Smiler with a Tender Heart',
          tags: ['#smiles-through-it', '#remembers-long', '#tender-nostalgia'],
          desc: 'Even facing a goodbye, you’re the first to say ‘I’m fine.’ You look after everyone else and only take out your own hurt alone at night. You need a little time to settle your heart.',
          match: 'The Mint Umbrella — keeps you laughing so you don’t swallow it all alone.',
          caution: 'Pretending to be fine makes it ache longer. When it hurts, you’re allowed to say so.',
          extra: {
            wait: '‘No need to rush’ is the comfort that helps most. Cry at your own pace; you’ll be okay.',
            cover: 'Someone quietly taking care of you melts your heart. It’s okay to reach out first.',
            listen: 'Just having someone sit beside you in silence is enough. Ask for quiet company.',
            eat: 'One laughter-filled plan starts your recovery. Let’s go eat something good tomorrow.',
          },
        },
        lavender: {
          name: 'The Calm Organizer',
          tags: ['#looks-for-reasons', '#processes-emotions', '#seems-cool'],
          desc: 'Rather than being swept away, you chew over ‘why did this happen’ and soothe yourself. It looks like you shook it off fast, but inside you’re still quietly sorting it out.',
          match: 'The Peach Umbrella — notices the feelings you couldn’t put into words.',
          caution: 'You analyze alone and can’t say the conclusion out loud. Tell one person you trust.',
          extra: {
            wait: 'Someone who waits until you’ve sorted it out is the greatest comfort for you.',
            cover: 'One hand to catch you when you stumble is enough.',
            listen: 'A quiet setting, like the sound of rain, helps you clear your mind.',
            eat: 'One bowl of something familiar resets your heart’s pace.',
          },
        },
        mint: {
          name: 'The Quick-Bounce Recoverer',
          tags: ['#bounces-back', '#fresh-start', '#optimist'],
          desc: 'You cry it all out, then say ‘done’ and start thinking about what’s next. People may misread you as cold, but you’ve grieved your own way, fully.',
          match: 'The Navy Umbrella — your brightness opens their deep heart.',
          caution: 'Rushing on as if it doesn’t hurt means the same wound repeats. Note down what you learned.',
          extra: {
            wait: '‘Take your time’ actually makes your heart feel lighter.',
            cover: 'When someone looks after you first, you open up — ‘oh, I can lean on someone.’',
            listen: 'One favorite song clears your mood in no time.',
            eat: 'A plan with a friend is your fastest medicine.',
          },
        },
        navy: {
          name: 'The Deep, Quiet Feeler',
          tags: ['#deep-heart', '#holds-it-in', '#long-lasting'],
          desc: 'You seem calm on the surface, but a long story lingers inside. Because you hold back, people think you’re fine — and sometimes let you slip away.',
          match: 'The Mint Umbrella — their brightness helps you finally speak up.',
          caution: 'Hold on only as long as you can bear. Say your hurt, even briefly, when it happens.',
          extra: {
            wait: 'You can only open up when someone waits for you.',
            cover: 'Actions instead of words open your heart.',
            listen: 'Someone who stays quietly by your side is what you’re most grateful for.',
            eat: 'It’s only at a table with someone familiar that you finally speak your mind.',
          },
        },
      },
    },
  },

  /* ④ 네 가지 보석 — 몰래 나를 좋아하는 신호 */
  {
    id: 'gem',
    cardArt: 'gem-rose',
    bg: 'linear-gradient(135deg,#ffffff 38%,#FFF4D9 100%)',
    tile: '#FFEFC7', pill: '#FFEFC7', ink: '#B07612',
    medal1: '#FFE6EF', medal2: '#FFA7C2',
    ko: {
      name: '네 가지 보석', sub: '4가지 보석 중 가장 끌리는 1개', badge: '몰래 나를 좋아하는 신호', meta: '2문항 · 10초',
      extraLabel: '이 마음이 티 나는 순간', matchLabel: '잘 맞는 짝', cautionLabel: '조심할 점',
      steps: [
        {
          q: '가장 끌리는 보석은?', hint: '첫눈에 끌리는 걸 고르세요',
          options: [
            { id: 'rose', art: 'gem-rose', label: '로즈 쿼츠' },
            { id: 'sapphire', art: 'gem-sapphire', label: '사파이어' },
            { id: 'emerald', art: 'gem-emerald', label: '에메랄드' },
            { id: 'amethyst', art: 'gem-amethyst', label: '아메시스트' },
          ],
        },
        {
          q: '그 사람이 티를 내는 방식은?', hint: '첫 느낌대로 골라 주세요',
          options: [
            { id: 'text', emo: '💬', label: '자주 연락을 보낸다' },
            { id: 'bump', emo: '👀', label: '우연히 자주 마주친다' },
            { id: 'sns', emo: '💗', label: 'SNS에 먼저 반응한다' },
            { id: 'ask', emo: '🤫', label: '주변에 넌지시 물어본다' },
          ],
        },
      ],
      results: {
        rose: {
          name: '당신을 보면 표정이 풀리는 사람',
          tags: ['#눈맞춤', '#괜한말걸기', '#표정이말해요'],
          desc: '요즘 당신 앞에서만 말이 많아지거나, 괜한 걸로 툭툭 말을 거는 사람이 있어요. 그런 사람이 떠올랐다면… 그게 바로 좋아하는 신호예요.',
          match: '아메시스트형 — 말로 표현하는 사람과 디테일을 기억하는 사람은 오래가요.',
          caution: '설레는 마음에 단정하긴 일러요. 한 번 더 신호를 확인하고 다가가세요.',
          extra: {
            text: '답장이 유난히 빠르고, 대화를 다음날로 이어 가려 해요.',
            bump: '우연을 가장해 자리를 만들어요. ‘여기서 또 만나네’가 신호예요.',
            sns: '당신의 게시물에 가장 먼저 좋아요·멘션을 남겨요.',
            ask: '친구들에게 넌지시 당신 이야기를 꺼내요.',
          },
        },
        sapphire: {
          name: 'SNS에서 당신을 먼저 보는 사람',
          tags: ['#먼저반응', '#빠른답장', '#몰래구독'],
          desc: '당신의 게시물에 유난히 빨리 반응하고, 어디서 본 것 같은 말을 슬쩍 꺼내는 사람이 있어요. 관심을 숨기려 해도 알림이 먼저 말해 줘요.',
          match: '에메랄드형 — 보이는 관심과 조용한 다정함이 서로의 빈틈을 채워 줘요.',
          caution: '온라인 반응만으로 판단하지 마세요. 오프라인에서의 태도도 함께 봐 주세요.',
          extra: {
            text: '하루에 한 번 이상, 이유를 만들어서라도 연락해요.',
            bump: '자주 가는 곳, 귀갓길이 우연히 겹쳐요.',
            sns: '당신이 올린 이야기를 오래 기억했다가 화제로 꺼내요.',
            ask: '당신의 관심사나 취향을 은근히 물어봐요.',
          },
        },
        emerald: {
          name: '곁에 조용히 머무는 사람',
          tags: ['#자리챙김', '#소소한배려', '#말없는다정'],
          desc: '큰 이벤트보다 당신이 힘들 때 조용히 옆자리에 있어 주는 사람이 있어요. 티 안 내는 다정함이 세상에서 제일 큰 고백이에요.',
          match: '사파이어형 — 표현이 빠른 사람과 말없이 지켜 주는 사람이 만나면 안정적이에요.',
          caution: '고마운 마음을 아껴 두지 마세요. 먼저 ‘고마워’ 한마디를 건네 보세요.',
          extra: {
            text: '긴 대화보다 짧아도 매일 꾸준히 안부를 물어요.',
            bump: '당신이 지친 날엔 어느새 근처에 나타나 있어요.',
            sns: '좋아요는 조용히, 의미 있는 게시물엔 꼭 반응해요.',
            ask: '당신이 아프거나 힘들다는 소식을 누구보다 빨리 알아요.',
          },
        },
        amethyst: {
          name: '당신의 취향을 다 기억하는 사람',
          tags: ['#취향기억', '#깜짝선물', '#세심함'],
          desc: '당신이 좋아하는 메뉴, 자주 가는 곳을 다 기억하는 사람이 있어요. ‘우연히’를 가장한 관심이 자꾸 눈에 밟혀요.',
          match: '로즈 쿼츠형 — 서로를 향해 표현이 많은 두 사람, 주고받는 리듬이 잘 맞아요.',
          caution: '호의인지 호감인지 헷갈릴 땐, 그 사람이 ‘나에게만’ 다른지 살펴보세요.',
          extra: {
            text: '좋아하는 걸 기억해 두고 깜짝 선물을 건네요.',
            bump: '당신이 자주 가는 가게에 ‘우연히’ 먼저 다녀왔어요.',
            sns: '당신의 취향 계정과 플레이리스트를 몰래 챙겨 봐요.',
            ask: '주변에 ‘요즘 누구 좋아하냐’고 슬쩍 물어봐요.',
          },
        },
      },
    },
    en: {
      name: 'Four Gemstones', sub: 'The gemstone that draws you most', badge: 'A secret admirer’s signal', meta: '2 questions · 10 sec',
      extraLabel: 'How the feeling shows', matchLabel: 'Great match', cautionLabel: 'Watch out',
      steps: [
        {
          q: 'Which gemstone attracts you most?', hint: 'Pick the one that catches your eye first',
          options: [
            { id: 'rose', art: 'gem-rose', label: 'Rose quartz' },
            { id: 'sapphire', art: 'gem-sapphire', label: 'Sapphire' },
            { id: 'emerald', art: 'gem-emerald', label: 'Emerald' },
            { id: 'amethyst', art: 'gem-amethyst', label: 'Amethyst' },
          ],
        },
        {
          q: 'How would they show it?', hint: 'Go with your first feeling',
          options: [
            { id: 'text', emo: '💬', label: 'They message you often' },
            { id: 'bump', emo: '👀', label: 'They keep bumping into you' },
            { id: 'sns', emo: '💗', label: 'They react to your posts first' },
            { id: 'ask', emo: '🤫', label: 'They casually ask about you' },
          ],
        },
      ],
      results: {
        rose: {
          name: 'The One Whose Face Lights Up',
          tags: ['#eye-contact', '#starts-the-chat', '#can’t-hide-it'],
          desc: 'Lately someone gets chatty only around you, or starts random little conversations. If a face just popped into your head… that’s the signal.',
          match: 'The Amethyst — a talker and a detail-rememberer last a long time together.',
          caution: 'Excitement makes it easy to jump to conclusions. Check the signal once more before you act.',
          extra: {
            text: 'Their replies are unusually fast, and they try to carry the chat into tomorrow.',
            bump: 'They ‘accidentally’ keep running into you. ‘You again?’ is the signal.',
            sns: 'They’re always the first like or comment on your posts.',
            ask: 'They bring you up, casually, with their friends.',
          },
        },
        sapphire: {
          name: 'The One Who Watches You First',
          tags: ['#first-to-react', '#quick-replies', '#silent-follower'],
          desc: 'Someone reacts unusually fast to your posts and casually mentions things that sound like they’ve seen you somewhere. They try to hide it, but the notifications tell first.',
          match: 'The Emerald — visible interest and quiet care fill each other’s gaps.',
          caution: 'Don’t judge by online reactions alone. Watch how they act in person too.',
          extra: {
            text: 'They reach out at least once a day, even inventing a reason.',
            bump: 'Their favorite places and your way home keep overlapping.',
            sns: 'They remember your stories for a long time, then bring them up.',
            ask: 'They casually ask about your interests and tastes.',
          },
        },
        emerald: {
          name: 'The Quiet One Who Stays',
          tags: ['#saves-you-a-seat', '#small-kindnesses', '#quiet-devotion'],
          desc: 'Rather than grand gestures, someone quietly stays by your side when you’re having a hard time. A care that never shows off is the biggest confession of all.',
          match: 'The Sapphire — a fast expresser and a silent guardian make a steady pair.',
          caution: 'Don’t hold back your thanks. Say ‘thank you’ first.',
          extra: {
            text: 'Short but steady — they check on you every day.',
            bump: 'On your tired days, they somehow appear nearby.',
            sns: 'They like quietly, but always react to your meaningful posts.',
            ask: 'They hear about your hard days before anyone else.',
          },
        },
        amethyst: {
          name: 'The One Who Remembers Your Tastes',
          tags: ['#remembers-details', '#surprise-gifts', '#thoughtful'],
          desc: 'Someone remembers your favorite menu and the places you often go. An interest disguised as ‘coincidence’ keeps catching your eye.',
          match: 'The Rose Quartz — two people who express a lot, a great back-and-forth.',
          caution: 'When you can’t tell kindness from affection, see if they’re different only with you.',
          extra: {
            text: 'They remember what you love and surprise you with little gifts.',
            bump: 'They ‘happened’ to visit your favorite shop before you did.',
            sns: 'They secretly keep up with your taste accounts and playlists.',
            ask: 'They casually ask their friends, ‘who do you like lately?’',
          },
        },
      },
    },
  },
];

const TEST_MAP = {};
TESTS.forEach(t => { TEST_MAP[t.id] = t; });

/* ── Paid reports · lock teaser (심리 × 타로 경계선 유료 연결) ───────── */
const PAY_URL = 'https://litt.ly/wolha.saju';
const GUMROAD_JOURNAL = 'https://dayoungkorean.gumroad.com/l/antique-gold-tarot-journal-stickers';
const GUMROAD_DECK = 'https://dayoungkorean.gumroad.com/l/pastel-animal-tarot-deck';
const FREE_SAJU = 'https://wolha-saju.netlify.app/';
const FREE_ROOM = 'https://dayoung-wolha.github.io/wolha-agentic-web/';

const PAID = {
  ko: {
    aria: '심리 × 타로 심층 유료 리포트',
    eyebrow: '✦ 심리 × 타로 심층 유료 리포트',
    title: '심리테스트와 타로,<br>그 미묘한 경계선의 심층 리포트',
    sub: '무료 테스트 결과 하나로 끝내지 말고 — 무의식 심리와 타로·정밀 MBTI·사주를 이어서 읽어 보세요. 모두 리틀리에서 바로 결제하고 열람할 수 있어요.',
    storeLabel: '리틀리에서 4종 모두 보기 · 990원~',
    storeSub: 'litt.ly/wolha.saju',
    storeHref: PAY_URL,
    freeLabel: '무료 사주 먼저 보기 (월하)',
    freeSub: 'wolha-saju.netlify.app',
    freeHref: FREE_SAJU,
    items: [
      { tone: 'rose', price: '990원', name: '연애 심리 × 타로 속마음 리포트', desc: '무의식 연애 패턴 + 상대 속마음 3카드', href: PAY_URL },
      { tone: 'lav', price: '1,900원', name: '정밀 MBTI × 타로 성향 분석', desc: '겉 MBTI vs 타로로 본 진짜 내면 · 숨은 강점', href: PAY_URL },
      { tone: 'gold', price: '2,900원', name: '2027 연애·재물 전환점 리포트', desc: '심리 성향별 맞춤 타로 + 사주 월별 흐름', href: PAY_URL },
      { tone: 'mint', price: '4,900원', name: '1:1 맞춤 심리·타로·사주 종합 리포트', desc: '고민 1가지 지정 + 심층 풀이', href: PAY_URL },
    ],
  },
  en: {
    aria: 'Psychology × Tarot — in-depth paid reports',
    eyebrow: '✦ Psychology × Tarot · In-depth paid reports',
    title: 'Where psychology meets tarot —<br>the in-depth reading',
    sub: 'Don’t stop at a 10-second result. Bring tarot home with instant downloads from Gumroad, or dive into Wolha’s in-depth Saju × Tarot reports on litt.ly.',
    storeLabel: 'All Wolha in-depth reports (Korean)',
    storeSub: 'litt.ly/wolha.saju',
    storeHref: PAY_URL,
    freeLabel: 'Free Wolha reading room — Saju & tarot in English',
    freeSub: 'dayoung-wolha.github.io/wolha-agentic-web',
    freeHref: FREE_ROOM,
    items: [
      { tone: 'gold', price: '$7.99', name: 'Antique Gold Tarot Journal + 138 stickers', desc: 'Hyperlinked digital tarot journal · instant PDF', href: GUMROAD_JOURNAL },
      { tone: 'rose', price: '$9.99', name: 'Pastel Animal Tarot Deck · 78 cards', desc: 'Printable PDF + PNG deck · instant download', href: GUMROAD_DECK },
      { tone: 'lav', price: '990 KRW~', name: 'Wolha in-depth Saju × Tarot reports (Korean)', desc: 'Love psychology × tarot · precision MBTI · 2027 · 1:1', href: PAY_URL },
    ],
  },
};

/* ── Lock teaser (result screen, right below the result card) ─────────── */
const LOCK = {
  ko: {
    aria: '심층 유료 리포트 잠금 해제',
    title: (type) => `🔒 ${type}에 숨겨진 타로·정밀 MBTI 심층 해석 잠금 해제`,
    btn: '990원~ 심층 리포트 보러가기',
    href: PAY_URL,
    subHTML: '연애 심리 × 타로 · 정밀 MBTI × 타로 · 2027 전환점 · 1:1 종합 리포트',
    preview: {
      love: [
        '무의식 연애 패턴: 겉으론 쿨한 척, 답장이 늦으면 먼저 불안해지는 순간',
        '타로 3장으로 읽는 상대의 속마음 — 그리고 2027년 인연이 열리는 달',
      ],
      luck: [
        '뜻밖의 입금이 들어오는 달, 그리고 그 돈을 새어 나가게 하는 소비 습관',
        '정밀 MBTI로 본 숨은 재능 · 사주 월별로 읽는 2027 재물 흐름 12개월',
      ],
      umbrella: [
        '이별 후 진짜 회복 속도 — 웃는 얼굴 뒤에 남아 있는 감정의 이름',
        '타로가 짚은 다음 인연이 들어오는 시기, 그리고 반복되는 인연 패턴',
      ],
      gem: [
        '그가 당신에게만 다르게 구는 순간 — 신호 뒤에 숨은 속마음 3카드',
        '정밀 MBTI × 타로: 당신의 숨은 매력과 고백이 들어오는 타이밍',
      ],
    },
  },
  en: {
    aria: 'Unlock the in-depth paid report',
    title: (type) => `🔒 Unlock the tarot & precision-MBTI deep reading hidden in “${type}”`,
    btn: 'See the in-depth reports',
    href: PAY_URL,
    subHTML: `<a href="${GUMROAD_JOURNAL}" target="_blank" rel="noopener">Antique Gold Tarot Journal · $7.99</a> · <a href="${GUMROAD_DECK}" target="_blank" rel="noopener">Pastel Animal Tarot Deck · $9.99</a>`,
    preview: {
      love: [
        'Unconscious love pattern: acting cool while secretly panicking at a late reply',
        'Three tarot cards on their true feelings — and the month your 2027 bond opens',
      ],
      luck: [
        'The month surprise money arrives — and the spending habit that leaks it away',
        'Precision MBTI: your hidden gift · a 12-month 2027 wealth flow from your Saju chart',
      ],
      umbrella: [
        'How fast you really heal — and the feeling still hiding behind your smile',
        'Tarot’s timing for your next bond, and the pattern you keep repeating',
      ],
      gem: [
        'The moment they act different only with you — 3 cards behind the signal',
        'Precision MBTI × tarot: your hidden charm and the timing a confession arrives',
      ],
    },
  },
};

/* ── Call-to-action (bottom of result; links verified live: real products only) ── */
const CTA = {
  ko: {
    aria: '월하 심리 × 타로 심층 리포트 안내',
    eyebrow: '✦ 심리 × 타로 심층 유료 리포트',
    title: (type) => `${type}의 다음 장은\n심층 리포트에서 이어져요`,
    body: '연애 심리 × 타로부터 정밀 MBTI 성향 분석, 2027 연애·재물 전환점, 1:1 종합 리포트까지 — 990원부터 리틀리에서 바로 볼 수 있어요. 무료 사주는 월하 사주 앱에서 먼저 가볍게 확인해 보세요.',
  },
  en: {
    aria: 'Wolha psychology × tarot reports and products',
    eyebrow: '✦ Psychology × Tarot · In-depth paid reports',
    title: (type) => `The next chapter of “${type}”\nlives in the in-depth report`,
    body: 'From love psychology × tarot to precision MBTI and 1:1 deep readings — start at 990 KRW on litt.ly, or bring tarot home with instant downloads from Gumroad. Your free English Saju & tarot reading room is always open.',
  },
};

const NUM_COLORS = ['#F2B544', '#F27BA5', '#6C9FF0', '#49B894'];

/* ── State & routing ─────────────────────────────────────────────────── */
const app = document.getElementById('app');
const toastEl = document.getElementById('toast');
const LANG_KEY = 'wolha.lang';

const state = {
  lang: 'ko',
  quiz: { testId: null, step: 0, picks: [], done: false, locked: false },
};

function detectLang() {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'ko' || q === 'en') return q;
  } catch (e) {}
  try {
    const s = localStorage.getItem(LANG_KEY);
    if (s === 'ko' || s === 'en') return s;
  } catch (e) {}
  const n = String(navigator.language || 'ko').toLowerCase();
  return n.indexOf('ko') === 0 ? 'ko' : 'en';
}

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const seg = raw.split('/').filter(Boolean).map(decodeURIComponent);
  if (!seg.length) return { view: 'home' };
  const t = TEST_MAP[seg[0]];
  if (!t) return { view: 'home' };
  if (seg.length === 1) return { view: 'quiz', testId: t.id };
  const resultId = seg[1];
  if (!t.ko.results[resultId]) return { view: 'quiz', testId: t.id };
  let lang = state.lang;
  let extraId = null;
  if (seg[2] === 'ko' || seg[2] === 'en') {
    lang = seg[2];
    extraId = seg[3] || null;
  } else if (seg[2]) {
    extraId = seg[2];
  }
  if (extraId && !(t.ko.steps[1] && t.ko.steps[1].options.some(o => o.id === extraId))) extraId = null;
  return { view: 'result', testId: t.id, resultId: resultId, lang: lang, extraId: extraId };
}

function go(hash) {
  if (location.hash === hash) { onRouteChange(); return; }
  location.hash = hash;
}

/* ── Small helpers ───────────────────────────────────────────────────── */
function brandHTML() {
  const I = UI[state.lang];
  return `<button class="brand" type="button" data-act="home" aria-label="${I.brand}">
    <span class="brand-mark">${ART.logo}</span>
    <span class="brand-text"><span class="brand-name">${I.brand}</span><span class="brand-sub">${I.brandSub}</span></span>
  </button>`;
}
function langHTML() {
  return `<div class="lang" role="group" aria-label="Language / 언어">
    <button type="button" data-act="lang" data-lang="ko" class="${state.lang === 'ko' ? 'on' : ''}" aria-pressed="${state.lang === 'ko'}">KO</button>
    <button type="button" data-act="lang" data-lang="en" class="${state.lang === 'en' ? 'on' : ''}" aria-pressed="${state.lang === 'en'}">EN</button>
  </div>`;
}
function topbarHTML() {
  return `<header class="topbar">${brandHTML()}${langHTML()}</header>`;
}

/* ── Views ───────────────────────────────────────────────────────────── */
function testCardHTML(t, mini) {
  const L = t[state.lang];
  const style = `--tc-bg:${t.bg};--tc-tile:${t.tile};--tc-pill:${t.pill};--tc-ink:${t.ink}`;
  return `<button class="tcard" type="button" data-act="test" data-id="${t.id}" style="${style}">
    <span class="tile">${ART[t.cardArt]}</span>
    <span class="t-body">
      <span class="t-title">${L.name}</span>
      <span class="t-sub">${L.sub}</span>
      ${mini ? '' : `<span class="t-meta"><span class="pill accent">${L.badge}</span><span class="pill">${L.meta}</span></span>`}
    </span>
    <span class="go" aria-hidden="true">→</span>
  </button>`;
}

function paidItemHTML(it, compact) {
  return `<a class="paid-item t-${it.tone}${compact ? ' compact' : ''}" href="${it.href}" target="_blank" rel="noopener">
      <span class="pi-price">${it.price}</span>
      <span class="pi-body"><span class="pi-name">${it.name}</span>${compact ? '' : `<span class="pi-desc">${it.desc}</span>`}</span>
      <span class="pi-go" aria-hidden="true">→</span>
    </a>`;
}

function paidSectionHTML() {
  const p = PAID[state.lang];
  const items = p.items.map(it => paidItemHTML(it, false)).join('');
  return `<section class="paid" aria-label="${p.aria}">
    <div class="paid-head">
      <span class="paid-eyebrow">${p.eyebrow}</span>
      <h2 class="paid-title">${p.title}</h2>
      <p class="paid-sub">${p.sub}</p>
    </div>
    <div class="paid-list">${items}</div>
    <a class="paid-all" href="${p.storeHref}" target="_blank" rel="noopener">
      <span class="pa-t"><span>${p.storeLabel}</span><small>${p.storeSub}</small></span>
      <span class="arrow" aria-hidden="true">→</span>
    </a>
    <a class="paid-free" href="${p.freeHref}" target="_blank" rel="noopener">
      <span class="pf-t"><span>🌙 ${p.freeLabel}</span><small>${p.freeSub}</small></span>
      <span class="arrow" aria-hidden="true">→</span>
    </a>
  </section>`;
}

function lockHTML(t, r) {
  const K = LOCK[state.lang];
  const lines = (K.preview[t.id] || []).map(x => `<p>${x}</p>`).join('');
  return `<section class="lock" aria-label="${K.aria}">
    <h3 class="lock-title">${K.title(r.name)}</h3>
    <div class="lock-preview" aria-hidden="true">${lines}</div>
    <a class="lock-btn" href="${K.href}" target="_blank" rel="noopener">
      <span>${K.btn}</span><span class="arrow" aria-hidden="true">→</span>
    </a>
    <div class="lock-sub">${K.subHTML}</div>
  </section>`;
}

function homeView() {
  const I = UI[state.lang];
  const cards = TESTS.map(t => testCardHTML(t, false)).join('');
  document.title = I.docTitle;
  return `${topbarHTML()}
  <section class="hero">
    <span class="hero-chip">${I.heroChip}</span>
    <h1>${I.heroTitle}</h1>
    <p class="sub">${I.heroSub}</p>
  </section>
  <section class="tests" aria-label="${I.testsAria}">${cards}</section>
  ${paidSectionHTML()}
  <p class="foot">${I.foot}</p>`;
}

function quizView(route) {
  const t = TEST_MAP[route.testId];
  const L = t[state.lang];
  const I = UI[state.lang];
  const sIdx = Math.min(state.quiz.step, L.steps.length - 1);
  const step = L.steps[sIdx];
  const total = L.steps.length;
  const isList = sIdx > 0;

  const opts = step.options.map((o, i) => {
    if (!isList) {
      return `<button class="opt" type="button" data-act="pick" data-id="${o.id}" style="--nc:${NUM_COLORS[i]}">
        <span class="num" aria-hidden="true">${i + 1}</span>
        <span class="art" aria-hidden="true">${ART[o.art]}</span>
        <span class="lbl">${o.label}</span>
      </button>`;
    }
    return `<button class="opt" type="button" data-act="pick" data-id="${o.id}" style="--nc:${NUM_COLORS[i]}">
      <span class="emo" aria-hidden="true">${o.emo}</span>
      <span class="lbl">${o.label}</span>
      <span class="radio" aria-hidden="true"></span>
    </button>`;
  }).join('');

  const dots = Array.from({ length: total }, (_, i) => `<span class="dot${i === sIdx ? ' on' : ''}"></span>`).join('');
  document.title = `${L.name} · ${I.brand}`;

  return `${topbarHTML()}
  <div class="quiz-top">
    <button class="back-btn" type="button" data-act="home">${I.back}</button>
    <div class="steps" role="group" aria-label="${I.stepAria}">${dots}</div>
  </div>
  <section class="qcard" aria-live="polite">
    <span class="q-eyebrow"><b>Q${sIdx + 1}${total > 1 ? ' / ' + total : ''}</b> · ${L.name}</span>
    <h2>${step.q}</h2>
    <p class="q-hint">${step.hint}</p>
    <div class="opts${isList ? ' list' : ''}">${opts}</div>
  </section>
  <p class="foot">${I.foot}</p>`;
}

function ctaHTML(typeName) {
  const c = CTA[state.lang];
  const p = PAID[state.lang];
  const items = p.items.map(it => paidItemHTML(it, true)).join('');
  return `<section class="cta" aria-label="${c.aria}">
    <span class="cta-eyebrow">${c.eyebrow}</span>
    <h3>${c.title(typeName)}</h3>
    <p class="body">${c.body}</p>
    <div class="cta-paid">${items}</div>
    <div class="cta-links">
      <a class="cta-link main" href="${p.storeHref}" target="_blank" rel="noopener">
        <span class="cl-t"><span>${p.storeLabel}</span><small>${p.storeSub}</small></span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>
      <a class="cta-link" href="${p.freeHref}" target="_blank" rel="noopener">
        <span class="cl-t"><span>🌙 ${p.freeLabel}</span><small>${p.freeSub}</small></span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>
    </div>
  </section>`;
}

function resultView(route) {
  const t = TEST_MAP[route.testId];
  const lang = state.lang;
  const L = t[lang];
  const I = UI[lang];
  const r = L.results[route.resultId];
  const optIdx = L.steps[0].options.findIndex(o => o.id === route.resultId);
  const opt = L.steps[0].options[optIdx];

  let exText = null;
  const exStep = L.steps[1];
  if (exStep && route.extraId && r.extra && r.extra[route.extraId]) {
    const exOpt = exStep.options.find(o => o.id === route.extraId);
    if (exOpt) exText = r.extra[route.extraId];
  }

  const others = TESTS.filter(x => x.id !== t.id).map(x => testCardHTML(x, true)).join('');
  document.title = `${r.name} · ${L.name} · ${I.brand}`;

  return `${topbarHTML()}
  <div class="result">
    <div class="quiz-top">
      <button class="back-btn" type="button" data-act="home">${I.back}</button>
      <button class="back-btn" type="button" data-act="retry" data-id="${t.id}">${I.retry}</button>
    </div>

    <section class="res-head" aria-live="polite">
      <span class="res-badge">🌙 ${I.resultBadge} · ${L.name}</span>
      <div class="medal" style="--mb1:${t.medal1};--mb2:${t.medal2}">
        ${ART[opt.art]}
        <span class="spk s1" aria-hidden="true">✦</span>
        <span class="spk s2" aria-hidden="true">✦</span>
        <span class="spk s3" aria-hidden="true">✦</span>
        <span class="spk s4" aria-hidden="true">✦</span>
      </div>
      <div class="pick">${I.pickNo[optIdx]} · ${opt.label}</div>
      <h1 class="res-type">${r.name}</h1>
      <div class="tags">${r.tags.map(x => `<span class="tag">${x}</span>`).join('')}</div>
    </section>

    <section class="res-card">
      <p class="res-desc">${r.desc}</p>
      ${exText ? `<div class="extra"><div class="ex-lbl">✨ ${L.extraLabel}</div><p>${exText}</p></div>` : ''}
    </section>

    ${lockHTML(t, r)}

    <div class="duo">
      <div class="mini match"><h4>💞 ${L.matchLabel}</h4><p>${r.match}</p></div>
      <div class="mini caution"><h4>⚠️ ${L.cautionLabel}</h4><p>${r.caution}</p></div>
    </div>

    <section class="share" aria-label="${I.shareTitle}">
      <div class="share-title">${I.shareTitle}</div>
      <div class="share-btns">
        <button class="sbtn primary" type="button" data-act="copy-link">${I.copyLink}</button>
        <button class="sbtn" type="button" data-act="copy-text">${I.copyText}</button>
      </div>
    </section>

    ${ctaHTML(r.name)}

    <section class="more" aria-label="${I.more}">
      <h3 class="more-h">${I.more}</h3>
      <div class="tests">${others}</div>
    </section>

    <p class="foot">${I.foot}</p>
  </div>`;
}

/* ── Render ──────────────────────────────────────────────────────────── */
function render(route) {
  route = route || parseRoute();
  if (route.view === 'result' && route.lang && route.lang !== state.lang) {
    state.lang = route.lang;
  }
  document.documentElement.lang = state.lang;

  if (route.view === 'result') {
    app.innerHTML = resultView(route);
  } else if (route.view === 'quiz') {
    app.innerHTML = quizView(route);
  } else {
    app.innerHTML = homeView();
  }
}

function onRouteChange() {
  const r = parseRoute();
  if (r.view === 'quiz') {
    if (state.quiz.testId !== r.testId || state.quiz.done) {
      state.quiz = { testId: r.testId, step: 0, picks: [], done: false, locked: false };
    }
  }
  render(r);
  window.scrollTo(0, 0);
}

/* ── Actions ─────────────────────────────────────────────────────────── */
function setLang(lang) {
  if (lang !== 'ko' && lang !== 'en') return;
  state.lang = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  const r = parseRoute();
  if (r.view === 'result') {
    const extra = r.extraId ? '/' + r.extraId : '';
    const hash = '#/' + r.testId + '/' + r.resultId + '/' + lang + extra;
    try { history.replaceState(null, '', hash); } catch (e) { location.hash = hash; }
  }
  render(parseRoute());
}

function pickOption(id) {
  if (!state.quiz.testId || state.quiz.locked) return;
  const t = TEST_MAP[state.quiz.testId];
  const L = t[state.lang];
  const sIdx = state.quiz.step;
  const step = L.steps[sIdx];
  if (!step.options.some(o => o.id === id)) return;

  state.quiz.locked = true;
  state.quiz.picks[sIdx] = id;

  const btn = app.querySelector('.opt[data-id="' + id + '"]');
  if (btn) btn.classList.add('sel');

  window.setTimeout(() => {
    state.quiz.locked = false;
    if (sIdx < L.steps.length - 1) {
      state.quiz.step = sIdx + 1;
      render();
      const card = app.querySelector('.qcard');
      if (card) card.scrollIntoView({ block: 'nearest' });
    } else {
      finishQuiz();
    }
  }, 270);
}

function finishQuiz() {
  const t = TEST_MAP[state.quiz.testId];
  const picks = state.quiz.picks;
  const rid = picks[0];
  if (!rid || !t.ko.results[rid]) return;
  const extraId = t.ko.steps.length > 1 ? (picks[1] || null) : null;
  state.quiz.done = true;
  const hash = '#/' + t.id + '/' + rid + '/' + state.lang + (extraId ? '/' + extraId : '');
  go(hash);
}

function shareUrl(route) {
  const base = location.origin + location.pathname;
  const extra = route.extraId ? '/' + route.extraId : '';
  return base + '#/' + route.testId + '/' + route.resultId + '/' + state.lang + extra;
}

function shareText(route) {
  const t = TEST_MAP[route.testId];
  const lang = state.lang;
  const L = t[lang];
  const I = UI[lang];
  const r = L.results[route.resultId];
  const lines = ['🌙 ' + I.brand + ' · ' + L.name, L.badge + ': ' + r.name];
  if (route.extraId && L.steps[1] && r.extra && r.extra[route.extraId]) {
    lines.push(L.extraLabel + ': ' + r.extra[route.extraId]);
  }
  lines.push(r.tags.join(' '));
  lines.push(shareUrl(route));
  return lines.join('\n');
}

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2600);
}

async function copyString(str) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(str);
      return true;
    }
  } catch (e) {}
  try {
    const ta = document.createElement('textarea');
    ta.value = str;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, str.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) {
    return false;
  }
}

async function handleCopy(kind) {
  const route = parseRoute();
  if (route.view !== 'result') return;
  const I = UI[state.lang];
  const str = kind === 'link' ? shareUrl(route) : shareText(route);
  const ok = await copyString(str);
  if (ok) showToast(kind === 'link' ? I.linkCopied : I.textCopied);
  else showToast(I.copyFail);
}

/* ── Events (delegated) ──────────────────────────────────────────────── */
app.addEventListener('click', function (e) {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.getAttribute('data-act');
  switch (act) {
    case 'lang':
      setLang(el.getAttribute('data-lang'));
      break;
    case 'home':
      go('#/');
      break;
    case 'test':
      go('#/' + el.getAttribute('data-id'));
      break;
    case 'retry':
      go('#/' + el.getAttribute('data-id'));
      break;
    case 'pick':
      pickOption(el.getAttribute('data-id'));
      break;
    case 'copy-link':
      handleCopy('link');
      break;
    case 'copy-text':
      handleCopy('text');
      break;
  }
});

window.addEventListener('hashchange', onRouteChange);

/* ── Boot ────────────────────────────────────────────────────────────── */
state.lang = detectLang();
onRouteChange();
