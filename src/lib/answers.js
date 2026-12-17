import { participants } from "../data/participants"
import { supabase } from "./supabase"

export async function loadAllAnswers() {
  if (!supabase) throw new Error("Supabase 서버 설정이 필요합니다.")
  const { data, error } = await supabase
    .from("participant_answers")
    .select("participant,answers")
    .order("participant", { ascending: true })
  if (error) throw error
  return data || []
}

export async function saveAnswers(participant, questions, answers) {
  if (!supabase) throw new Error("Supabase 서버 설정이 필요합니다.")
  const updatedAt = new Date().toISOString()
  const rows = questions.map((question, index) => ({
    participant,
    question_id: question.id,
    answer: answers[index].trim(),
    updated_at: updatedAt,
  }))
  const { error } = await supabase
    .from("answers")
    .upsert(rows, { onConflict: "participant,question_id" })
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