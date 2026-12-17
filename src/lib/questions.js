import { supabase } from "./supabase"

export async function loadQuestions() {
  if (!supabase) throw new Error("Supabase 서버 설정이 필요합니다.")
  const { data, error } = await supabase
    .from("questions")
    .select("id,position,type,question,choices,placeholder")
    .eq("active", true)
    .order("position", { ascending: true })
  if (error) throw error
  if (!data?.length) throw new Error("Supabase questions 테이블에 질문이 없습니다.")
  return data.map((row) => ({
    id: row.id,
    position: row.position,
    type: row.type,
    question: row.question,
    choices: Array.isArray(row.choices) ? row.choices : [],
    placeholder: row.placeholder || "",
  }))
}
