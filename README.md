# 🌙 월하 직관테스트 · Wolha Intuition Test

10초면 끝나는 한/영 직관 심리테스트 4종 (정적 HTML/CSS/JS · 외부 요청 0 · GitHub Pages 무료 호스팅).

- 라이브: https://dayoung-wolha.github.io/wolha-mind/
- 한국어 / English 자동 전환 (브라우저 언어) + 상단 `KO | EN` 수동 토글
- 결과 링크 공유: `#/{test}/{result}/{lang}[/{extra}]` 해시 라우팅

## 테스트 구성

| # | 테스트 | 문항 | 결과 |
|---|---|---|---|
| ① | 그림 한 조각 (열쇠·하트 풍선·달·나비) | 1 | 나의 연애 성향 |
| ② | 네 개의 문 (금빛·달빛·숲·별) | 2 | 2027년 뜻밖의 행운 |
| ③ | 비 오는 날의 우산 (복숭아·라벤더·민트·네이비) | 2 | 이별·감정 대처법 |
| ④ | 네 가지 보석 (로즈 쿼츠·사파이어·에메랄드·아메시스트) | 2 | 몰래 나를 좋아하는 신호 |

각 결과: 유형 이름 · 키워드 태그 3개 · 공감 설명 · 잘 맞는 짝 / 조심할 점 · 🔒 블러 잠금 티저 · 결과 공유(링크·텍스트 복사) · 하단 CTA.

## 유료 리포트 연결 (심리 × 타로 경계선)

- **홈** · 4종 무료 테스트 아래 `✦ 심리 × 타로 심층 유료 리포트` 섹션
  - KO(→ [litt.ly/wolha.saju](https://litt.ly/wolha.saju)): 990원 연애 심리 × 타로 속마음 리포트 · 1,900원 정밀 MBTI × 타로 성향 분석 · 2,900원 2027 연애·재물 전환점 리포트 · 4,900원 1:1 맞춤 심리·타로·사주 종합 리포트
  - EN: [Antique Gold Tarot Journal + 138 stickers ($7.99)](https://dayoungkorean.gumroad.com/l/antique-gold-tarot-journal-stickers) · [Pastel Animal Tarot Deck ($9.99)](https://dayoungkorean.gumroad.com/l/pastel-animal-tarot-deck) · [Wolha in-depth Saju × Tarot reports (litt.ly/wolha.saju)](https://litt.ly/wolha.saju)
- **결과 화면** · 결과 카드 바로 아래 `🔒 [유형명]에 숨겨진 타로·정밀 MBTI 심층 해석 잠금 해제` 블러 티저(2줄 blur) + `990원~ 심층 리포트 보러가기` 버튼
- **하단 CTA** · 4종 유료 라인업 + 월하 스토어 + [무료 사주 보기](https://wolha-saju.netlify.app/) (EN: 무료 Wolha reading room)

## CTA 링크 (실제 판매 중인 상품만 연결)

- KO: [월하 990원~ 심층 리포트 · 1:1 타로 상담](https://litt.ly/wolha.saju) · [무료 사주 보기](https://wolha-saju.netlify.app/)
- EN: [Antique Gold Tarot Journal + 138 stickers ($7.99)](https://dayoungkorean.gumroad.com/l/antique-gold-tarot-journal-stickers) · [Pastel Animal Tarot Deck ($9.99)](https://dayoungkorean.gumroad.com/l/pastel-animal-tarot-deck) · [Wolha in-depth reports](https://litt.ly/wolha.saju) · [Free Wolha reading room](https://dayoung-wolha.github.io/wolha-agentic-web/)

## 검증

- `python3 _src/verify_paid.py` — 390×844 · 320×568 · 1280×800, KO/EN 홈·4종 결과 넘침/링크/블러 확인 → `_shots/paid-*.png`
- `python3 _src/sweep.py` — 전 라우트(320/360/390/1280) 가로 넘침 0 확인
- `python3 _src/subset_fonts.py` — 새 문구 글리프까지 자체 호스팅 폰트 재서브셋(_src/glyphs.txt)

## 파일

- `index.html` · `styles.css` · `app.js` — 앱 본체 (프레임워크 없음)
- `fonts/` — Pretendard(Regular/SemiBold/Bold 서브셋) · Jua 서브셋 · Quicksand Latin (모두 자체 호스팅)
- `favicon.svg` · `og.png` — 아이콘 · 링크 미리보기 (1200×630)
- `_src/` — 폰트 서브셋용 글리프 목록 · OG 템플릿 · 로컬 검증 스크립트 (배포에는 불필요)

재미로 보는 테스트이며 입력 정보를 수집하지 않습니다. © 월하
