import { participants, questions } from "../data/questions"
import { supabase } from "./supabase"

const localStorageKey = "baby-shower-quiz-answers-v3"
const oldStorageKey = "baby-shower-quiz-answers-v2"
const emptyAnswers = () => Object.fromEntries(participants.map((name) => [name, questions.map(() => "")]))

export async function loadAllAnswers() {
  if (!supabase) throw new Error("Supabase 서버 설정이 필요합니다.")
  const { data, error } = await supabase.from("answers")
    .select("participant,question_index,answer").order("question_index")
  if (error) throw error
  const answers = emptyAnswers()
  for (const row of data || []) {
    if (answers[row.participant] && Number.isInteger(row.question_index) &&
      row.question_index >= 0 && row.question_index < questions.length) {
      answers[row.participant][row.question_index] = row.answer || ""
    }
  }
  return answers
}

export async function saveAnswer(participant, index, answer) {
  if (!supabase) throw new Error("Supabase 서버 설정이 필요합니다.")
  const { error } = await supabase.from("answers").upsert(
    { participant, question_index: index, answer, updated_at: new Date().toISOString() },
    { onConflict: "participant,question_index" },
  )
  if (error) throw error
}

export async function migrateLocalAnswers(participant) {
  if (!supabase || !participants.includes(participant)) return
  try {
    const saved = JSON.parse(localStorage.getItem(localStorageKey) || "{}")
    const oldMomAnswers = JSON.parse(localStorage.getItem(oldStorageKey) || "null")
    const values = Array.isArray(saved[participant]) ? saved[participant]
      : participant === "엄마" && Array.isArray(oldMomAnswers) ? oldMomAnswers : []
    const rows = values.map((answer, question_index) => ({ answer, question_index }))
      .filter(({ answer }) => typeof answer === "string" && answer.trim())
      .map(({ answer, question_index }) => ({
        participant, question_index, answer, updated_at: new Date().toISOString(),
      }))
    if (rows.length) {
      const { error } = await supabase.from("answers").upsert(rows, {
        onConflict: "participant,question_index", ignoreDuplicates: true,
      })
      if (error) throw error
    }
  } catch (error) {
    if (error instanceof SyntaxError) return
    throw error
  }
}
