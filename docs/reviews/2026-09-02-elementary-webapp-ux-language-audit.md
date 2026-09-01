# 초등학생용 문장 감사 장부

- **작성일:** 2026-09-02
- **대상 학년:** 초1–2 민서 중심, 초3–4 준호를 길이·용어 가드레일로 사용
- **범위:** 시작 → 안내 → 장면(그림/패널) → 권리 선택 → 도움 방법 → 도움 문장 → 전달 방법 → 어른 응답 → 다른 어른 → 요약 → 완료/재시작
- **수집기:** `inventory_learner_text.py` 후보 3,141개(36개 파일) — `triage only`, 자동 인증·자동 변환에 사용하지 않음
- **브라우저:** Playwright, 320×800·375×812·1280×900, 로컬 cold start

## 감사 원칙

한 화면에서 지금 해야 할 행동을 하나로 읽을 수 있는지, 버튼의 말과 실제 결과가 같은지, 안전·교육 의미를 보존했는지를 함께 봤습니다. 교사용 출처 문구는 학생 화면 난이도 점수에서 분리했지만 학생이 실수로 볼 수 없는지 확인했습니다. 실제 아동의 대면 답변은 수집하지 않았으므로 probe 결과는 `observable browser probe`로 표시합니다.

## 변환 기록

### EDU-LANG-001 — 권리 피드백 조사 연결

- **screen/state:** `rights / selected`
- **surface:** dynamic feedback (`role=status`)
- **source/evidence:** `app/theater/TheaterApp.tsx` 권리 카드 선택 분기; 375px Playwright status
- **static or dynamic:** dynamic template
- **learner-facing:** yes
- **target grade:** 1–2
- **before:** `좋은 생각이에요. 이 장면에서는 내 마음과 이름 지키기과 내 생각을 말할 기회도 함께 지켜져야 해요.`
- **difficulty signals:** `inconsistent-label`, 문법 부담, 한 문장 안의 여러 권리 나열
- **after:** `좋은 생각이에요. 이 장면에서는 다음을 함께 지켜요: 내 마음과 이름 지키기, 내 생각을 말할 기회.`
- **learning intent preserved:** yes — 장면에서 지켜야 할 권리 이름과 복수 선택 의미를 그대로 유지
- **curriculum terms and facts preserved:** `human-review` — 기존 권리 콘텐츠를 삭제·치환하지 않았고 별도 교사 검토가 필요함
- **comprehension probe:** 결과 예측 — 첫 권리 카드 선택 뒤 status가 즉시 나타나고 다음 CTA가 활성화됨. 브라우저에서 5개 장면 모두 쉼표 목록으로 렌더링됨.
- **visual readability link:** `EDU-UX-001`과 연결된 상단 이동 보완, 별도 시각 이슈 없음
- **verification state:** confirmed (unit + 5개 장면 브라우저)
- **status:** fixed

### EDU-LANG-002 — 패널 진행 라벨 용어

- **screen/state:** `scene / panel 1–2`
- **surface:** aria progress label
- **source/evidence:** `app/components/SceneStage.tsx`; Playwright accessibility snapshot
- **static or dynamic:** dynamic template
- **learner-facing:** yes (보조기술·접근성 이름)
- **target grade:** 1–2
- **before:** `2개 장면 중 1번째`
- **difficulty signals:** `ambiguous-reference`, `inconsistent-label`
- **after:** `2개 그림 중 1번째` (두 번째 패널은 `2개 그림 중 2번째`)
- **learning intent preserved:** yes — 전체 5개 장면과 현재 장면 안의 그림 순서를 구분
- **curriculum terms and facts preserved:** yes — 사실·교과 용어 없음
- **comprehension probe:** 결과 예측 — `다음 그림` 클릭 후 aria가 `2개 그림 중 2번째`가 되고 제목 포커스가 새 설명으로 이동
- **visual readability link:** 없음
- **verification state:** confirmed (320·375·1280 snapshot)
- **status:** fixed

## 상태별 문구 검사

| screen/state | surface | 실제 문구/상태 | 난이도 판단 | probe·결과 |
| --- | --- | --- | --- | --- |
| `welcome / cold start` | heading·instruction | `내 권리 선택 극장`, `만든 이야기 속 친구를 보며...` | 짧은 목표·익숙한 동사; `가상` 맥락은 안전 고지로 유지 | 제목 → `극장 안내 보기` Tab/Enter 전환 확인 |
| `guide / ready` | heading·button | `도움을 받는 방법은 하나가 아니에요`, `첫 장면 보기` | 행동 하나·선택지 3개 | Enter 후 장면 h1 포커스 |
| `scene / panel` | heading·image alt·button | `다음 그림`, `지켜져야 할 것 보기`, 장면별 alt | 동사와 대상 일치; 그림이 긴 설명을 대신 | panel 2 직후 scrollY 0, 제목 focus |
| `rights / empty` | instruction·button | `필요한 것은 여러 개일 수 있어요...` / 다음 CTA disabled | 한 조건; 빈 선택 회복이 명확 | 선택 전 disabled=true |
| `rights / selected` | choice·feedback | 권리 카드와 `다음을 함께 지켜요` 목록 | 고유 명사 2개 이상을 쉼표로 분리 | 5개 장면 status 확인, CTA enabled |
| `actions / ready` | choice·button | `어떤 방법을 써 볼 수 있을까요?`, 도움 카드 4개 | 행동 동사·선택 복수 허용 | `도움 문장 만들기` 전환 |
| `builder / ready` | legend·choice | `짧은 문장을 이어 보세요`, 선택/선택 안 함 | 단계 3개를 번호로 분리, 실제 경험 쓰기 금지 | 문장 preview가 즉시 갱신 |
| `delivery / ready` | choice·button | `편한 방법을 골라요` | 말하기·카드·가리키기 같은 구체어 | mode 선택 후 어른 화면 이동 |
| `adult / ready` | quote·list | `어른은 듣고 안전하게 도와야 해요` | 책임 주체가 분명함 | 다음 버튼으로 다른 어른 경로 유지 |
| `another / ready` | lead·feedback | `다시 말해도 괜찮아요.` | 비난 없는 회복 문구 | `이 장면 정리하기`로 수렴 |
| `summary / ready` | heading·button | `함께 살펴본 내용`, `다음 장면 보기` | 복습 → 다음 행동이 분명함 | 5회 반복 후 완료 모달 |
| `completion / open` | title·hint·button | `5개 장면을 모두 살펴봤어요!`, `종료`, `처음부터 다시` | 축하와 두 행동을 분리 | 320px 두 버튼 모두 화면 안 |
| `ended / ready` | heading·button | `활동을 여기서 끝냈어요`, `처음 화면으로` | 중단을 실패로 표현하지 않음 | 처음 화면으로 복귀 |
| `urgent / open` | hint | `지금 위험하거나 다친 사람이 있다면... 112` | 안전 행동이 먼저, 앱 한계는 짧게 | 모달을 닫아 활동 상태 유지 |
| `teacher / open` | instruction/source | 수업 전 검토·보호 절차·공식 자료 | 교사용 문구라 학생 점수에서 제외; 일부 긴 문장은 P3 | 별도 교사 검토 권장 |

## 의미·정확성 보존

- 권리 이름, 도움 방법, 어른의 책임을 삭제하지 않았습니다.
- 생성 이미지는 장면 이해를 돕는 보조 자료이며 권리·안전 사실의 증거가 아닙니다.
- 역사·과학·수치·정답 판정 변환은 이번 범위에 없습니다. 기존 공식 출처 목록은 교사 모달에 유지했고 최신성은 `human-review`로 남깁니다.
- 오류·네트워크 재시도 상태는 외부 입력이 없는 앱 구조상 `N/A`; 빈 권리 선택, 종료 확인, 완료 재시작 상태는 확인했습니다.

## 미해결 후속

- 실제 학생의 문장 재진술·버튼 결과 예측을 1–2명에게 짧게 확인하면 좋습니다.
- 교사용 안내의 `아동보호 기준`, `수행평가 자료` 같은 추상어는 학생에게 노출되지 않지만 교사 모달을 더 짧게 나누는 P3 후보입니다.
