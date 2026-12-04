# 과제 관리 보드

칸반 보드 오픈소스를 대학생 과제 일정 관리용으로 고친 프로젝트입니다.
오픈소스 스튜디오 팀 프로젝트 1조 (김근원 이준형)

배포 주소: https://kanban-board-pink-eight.vercel.app/

## 원본 오픈소스

https://github.com/aman162000/kanban-board (MIT License)

원본의 LICENSE 파일은 그대로 두었습니다.

## 주요 기능

- 카드 드래그 앤 드롭 (원본 기능)
- 마감일 D-day: 카드 상세 창의 Date 버튼으로 마감일을 고르면 카드에 D-day가 나옵니다. 마감이 지나면 빨간색으로 바뀝니다.
- 공휴일 표시: 마감일이 공휴일이면 상세 창에 공휴일 이름이 나옵니다. (Nager.Date 공휴일 API 사용)
- 과제 대시보드: 상세 창의 완료 버튼으로 과제를 끝내면 화면 위의 과제 수(전체 / 완료 / 오늘 마감 / 지난 마감)와 오늘 완료한 과제 목록이 바로 바뀝니다.
- 반응형 화면: 휴대폰에서도 상세 창과 대시보드가 화면에 맞게 줄어듭니다.

## 원본과 다른 점

원본은 카드를 옮기기만 하는 일반 칸반 보드입니다.
우리는 마감일과 완료 여부를 넣어서 과제 관리에 쓸 수 있게 만들었습니다.
남은 기간과 공휴일을 카드에서 바로 볼 수 있고 대시보드로 해야 할 과제와 끝낸 과제를 한눈에 볼 수 있습니다.

## 사용 기술

- React (useState / useEffect / Props)
- Axios (공휴일 API 호출)
- Bootstrap 5 (원본에 있던 CSS Framework를 그대로 쓰고 Grid로 반응형을 만듦)
- react-beautiful-dnd (드래그 앤 드롭)
- Vercel (자동 배포)

사용한 Open API: Nager.Date https://date.nager.at/API (인증키 없음)

## 실행 방법

```
npm install --legacy-peer-deps
npm run dev
```

react-beautiful-dnd 버전 문제 때문에 --legacy-peer-deps 옵션이 필요합니다.

## 팀원별 담당

- 김근원: 마감일 D-day / 공휴일 API 연동 / 반응형 화면
- 이준형: Vercel 배포 / 과제 대시보드 / README
