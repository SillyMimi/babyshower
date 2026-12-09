# Baby Shower Quiz

React + Vite 베이비샤워 퀴즈입니다. 참여자는 이름을 선택하고 비밀번호로 인증합니다. 답변은 Supabase에 저장되어 로그인한 참여자가 기기를 바꿔도 이어서 볼 수 있습니다.

## Supabase 최초 설정

1. Supabase 프로젝트를 만들고 URL과 anon key를 .env.local에 설정합니다. .env.example을 복사해 사용하세요.
2. Supabase Dashboard의 Authentication > Users에서 다음 다섯 계정을 만듭니다. 이메일 확인은 자동 확인으로 하고, 각 참여자가 사용할 비밀번호를 지정합니다.
   - 엄마: baby-mom@example.com
   - 아빠: baby-dad@example.com
   - 혜림: baby-hyerim@example.com
   - 진서: baby-jinseo@example.com
   - 지원: baby-jiwon@example.com
3. 계정을 만든 뒤 SQL Editor에서 supabase/schema.sql을 실행합니다. 사용자 ID와 이름 연결 및 답변 권한이 설정됩니다.
4. 로컬 개발 서버를 다시 시작하거나 배포 환경 변수에 URL과 anon key를 등록하고 재배포합니다.

로그인 화면에는 이메일을 표시하지 않고 참여자 이름과 비밀번호만 받습니다. 각 참여자는 본인 계정 비밀번호로 로그인합니다. 기존 브라우저의 저장 답변은 해당 참여자로 로그인할 때 한 번 서버로 옮기며, 이미 서버에 있는 답변은 덮어쓰지 않습니다.

참여자는 정답 공개와 점수 계산을 위해 모든 참여자의 답변을 읽을 수 있고, 본인 답변만 추가하거나 수정할 수 있습니다. 비밀번호는 코드나 공개 저장소에 넣지 마세요.
