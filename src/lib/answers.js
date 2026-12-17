import { participants } from "../data/participants"
import { supabase } from "./supabase"

const emptyAnswers = (questions) =>
  Object.fromEntries(participants.map((name) => [name, questions.map(() => "")]))

export async function loadAllAnswers(questions) {
  if (!supabase) throw new Error("Supabase 서버 설정이 필요합니다.")
  const { data, error } = await supabase
    .from("answers")
    .select("participant,question_id,answer")
  if (error) throw error

  const answers = emptyAnswers(questions)
  for (const row of data || []) {
    const index = questions.findIndex((question) => String(question.id) === String(row.question_id))
    if (answers[row.participant] && index >= 0) answers[row.participant][index] = row.answer || ""
  }
  return answers
}

export async function saveAnswer(participant, questionId, answer) {
  if (!supabase) throw new Error("Supabase 서버 설정이 필요합니다.")
  const { error } = await supabase
    .from("answers")
    .upsert(
      { participant, question_id: questionId, answer, updated_at: new Date().toISOString() },
      { onConflict: "participant,question_id" },
    )
  if (error) throw error
}



export async function loadQuizScores() {
  if (!supabase) throw new Error("Supabase 서버 설정이 필요합니다.")
  const { data, error } = await supabase
    .from("quiz_scores")
    .select("participant,score")
  if (error) throw error
  return data || []
}