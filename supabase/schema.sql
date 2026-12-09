create table if not exists public.participant_accounts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  participant text not null unique check (participant in ('엄마','아빠','혜림','진서','지원'))
);

create table if not exists public.answers (
  participant text not null check (participant in ('엄마','아빠','혜림','진서','지원')),
  question_index integer not null check (question_index >= 0),
  answer text not null default '',
  updated_at timestamptz not null default now(),
  primary key (participant,question_index)
);

alter table public.participant_accounts enable row level security;
alter table public.answers enable row level security;

revoke all on public.participant_accounts from anon;
grant select on public.participant_accounts to authenticated;
revoke all on public.answers from anon;
grant select,insert,update on public.answers to authenticated;

drop policy if exists "Participants can read own account mapping" on public.participant_accounts;
create policy "Participants can read own account mapping"
  on public.participant_accounts for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Authenticated participants can read all quiz answers" on public.answers;
drop policy if exists "Public can read quiz answers" on public.answers;
create policy "Authenticated participants can read all quiz answers"
  on public.answers for select to authenticated using (true);

drop policy if exists "Participants can add own answers" on public.answers;
drop policy if exists "Public can add quiz answers" on public.answers;
create policy "Participants can add own answers"
  on public.answers for insert to authenticated
  with check (
    exists (
      select 1 from public.participant_accounts account
      where account.user_id = (select auth.uid())
        and account.participant = answers.participant
    )
  );

drop policy if exists "Participants can update own answers" on public.answers;
drop policy if exists "Public can update quiz answers" on public.answers;
create policy "Participants can update own answers"
  on public.answers for update to authenticated
  using (
    exists (
      select 1 from public.participant_accounts account
      where account.user_id = (select auth.uid())
        and account.participant = answers.participant
    )
  )
  with check (
    exists (
      select 1 from public.participant_accounts account
      where account.user_id = (select auth.uid())
        and account.participant = answers.participant
    )
  );

-- Supabase Dashboard에서 아래 내부 이메일로 Auth 사용자를 먼저 만든 뒤 실행합니다.
-- 각 사용자의 비밀번호는 직접 설정하고, 이메일 확인은 자동 확인으로 설정하세요.
insert into public.participant_accounts (user_id, participant)
select id,
  case email
    when 'phr5106+bbs1@google.com' then '엄마'
    when 'phr5106+bbs2@google.com' then '아빠'
    when 'phr5106+bbs3@google.com' then '혜림'
    when 'phr5106+bbs4@google.com' then '진서'
    when 'phr5106+bbs5@google.com' then '지원'
  end
from auth.users
where email in (
  'phr5106+bbs1@google.com','phr5106+bbs2@google.com','phr5106+bbs3@google.com',
  'phr5106+bbs4@google.com','phr5106+bbs5@google.com'
)
on conflict (user_id) do update set participant = excluded.participant;
