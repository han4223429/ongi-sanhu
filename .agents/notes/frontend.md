# frontend

프론트엔드·UI: 기존 UI 구조, 디자인 토큰, 접근성, 반응형, 인터랙션 상태를 담당한다.

- 상태: 대기
- 담당 파일: 없음
- 완료한 변경: 없음
- 검증: 미실행
- 결정/제약: 프로젝트 지침과 TEAM.md를 따른다.
- 다음 행동: 사용자 작업 지시를 확인한다.

## 수면 시간 체크 (2026-12-13)
- 상태: 완료. 담당 파일: src/components/SleepCheck.tsx, lib/store.ts(ongi.sleep.v1, 120일 보관, clearAll 포함), today·me·privacy 화면, store.test.ts
- 결정: 기기에만 저장, AI에는 전달하지 않음. 2~8시간 단일 선택(양 끝은 이하/이상).
- 검증: lint, typecheck, test 141개, build, check:routes 통과. 로컬에서 선택·새로고침 유지, 두 공개 주소의 /today 표시 확인.
- 배포: main baedc30 푸시(Vercel은 Git 연결로 자동 운영 배포), gh-pages 8802e22.
- 주의: main에 푸시하면 바로 운영에 반영된다. gh-pages 푸시가 만드는 Vercel Preview는 Error가 나지만 운영과 무관하다.
