# 시뮬레이션 결정 장부

- **작성일:** 2026-09-02
- **프로젝트:** 내 권리 선택 극장
- **결정:** `not-needed`
- **승인 모드:** `full` (정적 학습 흐름 검토)

## 결정 근거

이 앱은 가상 장면 그림을 보고 권리 카드·도움 방법·도움 문장·전달 방식을 고르는 정적 학습 활동입니다. 시간에 따라 변하는 값, 수치 모델, 예측→관찰해야 하는 변수, Canvas/WebGL 장면이 없습니다. 학습 목표는 안전한 말과 도움 요청 경로를 알아보는 것이며, 조작 가능한 시뮬레이션을 추가하면 핵심 문장 선택보다 인지 부담이 커집니다.

## 시뮬레이션 필드

| 필드 | 값 |
| --- | --- |
| `simulation-id` | 없음 — 정적 장면·카드 활동 |
| `learning-objective` | 가상 상황에서 권리와 도움 요청 방법 고르기 |
| `variable/unit` | N/A |
| `seed/time` | N/A |
| `input path` | 그림 전환, 카드 선택, 문장 칩 선택, 전달 방식 선택 |
| `model-boundary` | 수치·물리·확률 모델 없음 |
| `fallback` | HTML 그림·텍스트·버튼 자체가 정적 fallback |
| `observed state transition` | `scene → rights → actions → builder → delivery → adult → another → summary` |
| `pause/step/reset` | 시뮬레이션에 해당하지 않음. `처음부터 다시 보기`는 학습 흐름 reset으로 제공 |
| `reduced-motion` | `prefers-reduced-motion`에서 애니메이션·전환 제거 확인 |
| `image evidence` | 생성 이미지는 맥락 설명용이며 수치·정답·안전 보장의 근거가 아님 |

## 게이트 판정

시뮬레이션 전용 게이트는 N/A입니다. 정적 경로의 모바일·키보드·완료·재시작 검증은 [UX 감사 결과](elementary-webapp-ux-audit.md)에서 별도로 통과시켰습니다.
