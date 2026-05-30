# 오늘의 운세 상점

Vercel에 바로 올릴 수 있는 정적 운세 앱입니다.

## 흥미 포인트

- 이름과 생일을 넣으면 오늘 날짜 기준으로 같은 운세가 나옵니다.
- 행운 점수, 행운 색, 행운 숫자, 찰떡 궁합, 주의할 것, 비밀 행운 미션을 보여줍니다.
- 결과 복사 버튼으로 공유하기 쉽습니다.
- Firebase를 쓰지 않아도 작동하므로 데이터베이스 용량을 거의 사용하지 않습니다.

## 배포

GitHub 저장소에 이 폴더의 파일을 올린 뒤 Vercel에서 Import 하면 됩니다.

- Build Command: 비워두기
- Output Directory: 비워두기
- Framework Preset: Other 또는 자동 감지

## Firebase를 나중에 붙일 때

Firebase 사용량을 최소화하려면 개인 운세 결과를 저장하지 말고, 아래처럼 집계 숫자만 저장하는 것을 추천합니다.

- `/fortune-stats/drawCount`: 총 뽑기 수
- `/fortune-stats/shareCount`: 공유 버튼 클릭 수

개인 이름, 생일, 결과 문장은 저장하지 않는 편이 용량과 개인정보 면에서 좋습니다.
