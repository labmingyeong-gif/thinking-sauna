# 생각하는 목욕탕 (Thinking Sauna)

AI와 일하는 감각을 동네 목욕탕의 방 여덟 칸으로 펼친 3D 웹 전시입니다.
탈의실에서 시작해 열탕, 건식, 습식, 세신실, 온냉탕, 수면실을 지나 평상까지 걸어갑니다.

A small walkable 3D web exhibition: thoughts on working with AI, laid out as the eight rooms of a Korean neighborhood bathhouse.

- 바로 둘러보기 (Live): https://thinking-sauna.netlify.app

## 걷는 법 (How to walk)

- 걷기: 방향키, WASD, 또는 바닥 누르기
- 앉기: 스페이스 / 시점 바꾸기: V
- 방마다 벽의 문장, 옆자리 손님의 말, 그 방에서 들을 곡이 나옵니다.

## 파일 구성 (Files)

```
index.html                    전시 전체 (three.js, 한 파일)
img/                          방 그림, 삼나무 판재 텍스처, 공유 미리보기 이미지
netlify/functions/sauna.mjs   방별 하루 방문 수를 세는 작은 함수 (이름·IP 저장 안 함)
package.json                  위 함수가 쓰는 @netlify/blobs
```

## 내 컴퓨터에서 열기 (Run locally)

```bash
# 이 폴더에서
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

로컬에서는 방문 수 기능(`/api/sauna`)이 없어도 전시는 그대로 걸을 수 있습니다.
방문 수까지 쓰려면 Netlify에 이 폴더를 그대로 올리거나 `netlify dev`로 실행하세요.

## 출처 (Credits)

- 벽에 붙은 선언: focusrefresh 님의 스레드 글 「도구로 쓰면 하수고, 판을 같이 짜면 고수다」 https://www.threads.com/@focusrefresh/post/DgUMzN0Gyv8
- 3D: [three.js](https://threejs.org) (MIT)
- 글꼴: [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL 1.1)
- 삼나무 판재 텍스처: CC0 무료 텍스처
- 음악: 각 방의 곡은 YouTube 공식 영상으로 재생되며, 이 저장소에 음원은 들어 있지 않습니다.
- 다른 손님들은 분위기를 위해 넣은 가상의 손님입니다.

만든 사람: 김민경
