# 생각하는 목욕탕 (Thinking Sauna)

AI와 일하는 감각을 동네 목욕탕의 방 여덟 칸으로 펼친 3D 웹 전시입니다.
탈의실에서 시작해 열탕, 건식, 습식, 세신실, 온냉탕, 수면실을 지나 평상까지 걸어갑니다.

A small walkable 3D web exhibition: thoughts on working with AI, laid out as the eight rooms of a Korean neighborhood bathhouse. Runs in any browser, no install.

**▶ 바로 걸어 보기 (Live): https://thinking-sauna.netlify.app**

![생각하는 목욕탕 전체 보기](img/screenshot.jpg)

## 내 것으로 가져가기 (Make your own)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/labmingyeong-gif/thinking-sauna)

1. 위 버튼을 누르면 이 저장소가 내 GitHub로 복사되고, 내 Netlify 주소로 바로 올라갑니다. 방문 수 서버까지 같이 올라갑니다.
2. 고치고 싶은 곳은 [ARCHITECTURE.md](ARCHITECTURE.md)에 정리해 두었습니다. 방 추가, 캐릭터 바꾸기, 여러 사람이 동시에 들어오는 공간으로 키우는 길까지 적혀 있습니다.
3. AI 코딩 에이전트에게 맡길 때는 "ARCHITECTURE.md를 먼저 읽고 시작해"라고 말하면 됩니다.

## 걷는 법 (How to walk)

- 걷기: 방향키, WASD, 또는 바닥 누르기
- 앉기: 스페이스 / 전체 보기: V
- 방마다 벽의 문장, 옆자리 손님의 말, 그 방에서 들을 곡이 나옵니다.

## 내 컴퓨터에서 열기 (Run locally)

```bash
# 이 폴더에서
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

빌드 과정은 없습니다. 로컬에서는 방문 수 기능(`/api/sauna`)이 없어도 전시는 그대로 걸을 수 있습니다.
방문 수까지 쓰려면 Netlify에 올리거나 `netlify dev`로 실행하세요.

## 파일 구성 (Files)

```
index.html                    전시 전체 (three.js, 한 파일)
ARCHITECTURE.md               코드 지도: 어디를 고치면 무엇이 바뀌는지
img/                          방 그림, 삼나무 판재 텍스처, 미리보기 이미지
netlify/functions/sauna.mjs   방별 하루 방문 수를 세는 작은 함수 (이름·IP 저장 안 함)
netlify.toml, package.json    Netlify 배포 설정
```

## 출처 (Credits)

- 벽에 붙은 선언: focusrefresh 님의 스레드 글 「도구로 쓰면 하수고, 판을 같이 짜면 고수다」 https://www.threads.com/@focusrefresh/post/DgUMzN0Gyv8
- 3D: [three.js](https://threejs.org) (MIT)
- 글꼴: [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL 1.1)
- 삼나무 판재 텍스처: CC0 무료 텍스처
- 음악: 각 방의 곡은 YouTube 공식 영상으로 재생되며, 이 저장소에 음원은 들어 있지 않습니다.
- 다른 손님들은 분위기를 위해 넣은 가상의 손님입니다.

만든 사람: 김민경
