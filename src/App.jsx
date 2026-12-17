import { useEffect, useState } from "react"
import { loadAllAnswers, loadQuizScores, saveAnswer } from "./lib/answers"
import { loadQuestions } from "./lib/questions"
import { getSignedInParticipant, signInParticipant, signOutParticipant, supabase } from "./lib/supabase"
import { participants } from "./data/participants"
import UserSelectPage from "./pages/UserSelectPage"
import HomePage from "./pages/HomePage"
import AnswerPage from "./pages/AnswerPage"
import ResultsPage from "./pages/ResultsPage"

const blankAnswers = (questions) =>
  Object.fromEntries(participants.map((name) => [name, questions.map(() => "")]))

export default function App() {
  const [page, setPage] = useState("users")
  const [user, setUser] = useState("")
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [scores, setScores] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  async function loadParticipantData(participant) {
    const loadedQuestions = await loadQuestions()
    const loadedAnswers = await loadAllAnswers(loadedQuestions)
    setQuestions(loadedQuestions)
    setAnswers(loadedAnswers)
  }

  useEffect(() => {
    let active = true
    async function restoreSession() {
      if (!supabase) {
        setLoading(false)
        return
      }
      try {
        const participant = await getSignedInParticipant()
        if (participant) {
          const loadedQuestions = await loadQuestions()
          const loadedAnswers = await loadAllAnswers(loadedQuestions)
          if (active) {
            setQuestions(loadedQuestions)
            setAnswers(loadedAnswers)
            setUser(participant)
            setPage("home")
          }
        }
      } catch {
        if (active) setError("로그인 정보 또는 질문 목록을 확인하지 못했어요.")
      } finally {
        if (active) setLoading(false)
      }
    }
    restoreSession()
    return () => { active = false }
  }, [])

  async function handleLogin(participant, password) {
    setLoading(true)
    setError("")
    try {
      const signedInName = await signInParticipant(participant, password)
      await loadParticipantData(signedInName)
      setUser(signedInName)
      setPage("home")
      return true
    } catch (loginError) {
      setError(loginError.message || "로그인할 수 없어요. 다시 시도해주세요.")
      return false
    } finally {
      setLoading(false)
    }
  }

  async function handleSave(answer, index) {
    const question = questions[index]
    if (!question) return false
    setSaving(true)
    setError("")
    try {
      await saveAnswer(user, question.id, answer)
      setAnswers((current) => ({
        ...current,
        [user]: current[user].map((value, i) => (i === index ? answer : value)),
      }))
      return true
    } catch {
      setError("답변 저장에 실패했어요. 연결을 확인해주세요.")
      return false
    } finally {
      setSaving(false)
    }
  }

  async function showResults() {
    setLoading(true)
    setError("")
    try {
      const [loadedAnswers, loadedScores] = await Promise.all([loadAllAnswers(questions), loadQuizScores()])
      setAnswers(loadedAnswers)
      setScores(loadedScores)
      setPage("results")
    } catch {
      setError("답변을 불러오지 못했어요. 연결을 확인해주세요.")
    } finally {
      setLoading(false)
    }
  }

  async function handleLogout() {
    await signOutParticipant()
    setUser("")
    setQuestions([])
    setAnswers({})
    setPage("users")
    setError("")
  }

  function goBack() {
    if (page === "answer" || page === "results") setPage("home")
    else setPage("users")
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <button className="wordmark" onClick={() => setPage(user ? "home" : "users")}>
          ♡ BABY SHOWER QUIZ
        </button>
        {user && page === "home" ? (
          <button className="back-button" onClick={handleLogout}>로그아웃 · {user}</button>
        ) : user && page !== "users" ? (
          <button className="back-button" onClick={goBack}>← 메뉴로</button>
        ) : null}
      </header>
      {loading && <p className="status-message">잠시만 기다려주세요…</p>}
      {error && <p className="status-message error-message" role="alert">{error}</p>}
      {!loading && page === "users" && (
        <UserSelectPage onLogin={handleLogin} serverConfigured={Boolean(supabase)} />
      )}
      {!loading && page === "home" && (
        <HomePage user={user} onAnswer={() => setPage("answer")} onResults={showResults} />
      )}
      {!loading && page === "answer" && (
        <AnswerPage user={user} questions={questions} answers={answers[user] || []}
          saving={saving} onSave={handleSave} onDone={() => setPage("home")} />
      )}
      {!loading && page === "results" && (
        <ResultsPage questions={questions} participants={participants} answers={answers} scores={scores} />
      )}
    </main>
  )
}

