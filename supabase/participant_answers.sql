-- 참여자별 답변을 한 행으로 묶어 JSON 배열로 반환합니다.
-- 답변이 하나도 없는 참여자도 answers: []로 포함합니다.
create or replace view public.participant_answers
with (security_invoker = true)
as
with roster(participant) as (
  values ('엄마'), ('아빠'), ('혜림'), ('진서'), ('지원')
)
select
  roster.participant,
  coalesce(
    jsonb_agg(
      jsonb_build_object(
        'question_id', answers.question_id,
        'answer', answers.answer
      ) order by answers.question_id
    ) filter (where answers.question_id is not null),
    '[]'::jsonb
  ) as answers
from roster
left join public.answers answers
  on answers.participant = roster.participant
 and nullif(btrim(answers.answer), '') is not null
group by roster.participant;

grant select on public.participant_answers to authenticated;
