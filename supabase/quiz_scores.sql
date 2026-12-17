-- 점수는 활성 질문에서 엄마의 답과 일치한 수로 계산합니다.
-- 아직 답하지 않은 참여자도 명단에 포함해 0점으로 반환합니다.
create or replace view public.quiz_scores
with (security_invoker = true)
as
with roster(participant) as (
  values ('아빠'), ('혜림'), ('진서'), ('지원')
)
select
  roster.participant,
  count(*) filter (
    where nullif(btrim(mom.answer), '') is not null
      and nullif(btrim(answers.answer), '') is not null
      and answers.answer = mom.answer
  )::integer as score
from roster
cross join public.questions questions
left join public.answers mom
  on mom.question_id = questions.id
 and mom.participant = '엄마'
left join public.answers answers
  on answers.question_id = questions.id
 and answers.participant = roster.participant
where questions.active = true
group by roster.participant;

grant select on public.quiz_scores to authenticated;
