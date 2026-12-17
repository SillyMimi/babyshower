# Baby Shower Quiz

React + Vite 베이비샤워 퀴즈입니다. 참여자는 이름과 비밀번호로 인증합니다. 질문과 답변은 Supabase에서 불러오고, 답변은 질문 ID에 연결되어 기기를 바꿔도 이어서 볼 수 있습니다.

## Supabase 설정

1. Supabase 프로젝트 URL과 공개용 anon 또는 publishable key를 `.env.local`에 설정합니다. `.env.example`을 복사해 사용하세요.
2. Supabase Dashboard의 Authentication > Users에서 참여자 계정을 만들고 비밀번호를 지정합니다.
3. SQL Editor에서 `supabase/schema.sql`을 실행합니다.
4. SQL Editor에서 `supabase/questions.sql`을 실행합니다. 이 파일은 질문 28개를 Supabase에 추가하고 기존 답변을 질문 ID로 연결합니다.
5. SQL Editor에서 `supabase/participant_answers.sql`을 실행해 참여자별 중첩 답변 응답 뷰를 만듭니다.
6. SQL Editor에서 `supabase/quiz_scores.sql`을 실행해 점수 뷰를 만듭니다. 답변하지 않은 참여자도 0점으로 포함됩니다.
7. 앱을 다시 빌드하거나 배포합니다.

질문은 Supabase의 Table Editor > questions에서 관리합니다. position은 화면에 나오는 순서, type은 choice / ox / text, choices는 JSON 배열입니다. 질문을 숨기려면 active를 false로 설정하세요. 기존 응답과 점수 연결을 보존하려면 질문 행을 삭제하지 말고 active를 false로 바꾸세요.

참여자는 모든 질문과 답변을 읽고 본인 답변만 추가하거나 수정할 수 있습니다. 답변은 Supabase 서버에서만 불러오고 저장합니다. 비밀번호나 secret/service_role 키를 앱 코드에 넣지 마세요.
