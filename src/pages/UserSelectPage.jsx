import { useState } from "react"
import bear from "../img/bear.png"
import duck from "../img/duck.png"
import heart from "../img/heart1.png"
import hearts from "../img/hearts.png"
import ribbon from "../img/ribbon.png"

const users = ["엄마", "아빠", "혜림", "진서", "지원"]

export default function UserSelectPage({ onLogin, serverConfigured }) {
  const [user, setUser] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)

  async function submit(event) {
    event.preventDefault()
    if (!user || !password || submitting) return
    setSubmitting(true)
    await onLogin(user, password)
    setSubmitting(false)
  }

  return (
    <section className="hero-card">
      <img className="hero-hearts" src={hearts} alt="" aria-hidden="true" />
      <img className="hero-heart-image" src={heart} alt="" aria-hidden="true" />
      <img className="hero-ribbon" src={ribbon} alt="" aria-hidden="true" />
      <img className="hero-bear" src={bear} alt="" aria-hidden="true" />
      <img className="hero-duck" src={duck} alt="" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow">A LITTLE GAME FOR OUR LITTLE ONE</p>
        <h1><span>Baby Shower</span><strong>Quiz Time!</strong></h1>
        <p className="hero-subtitle">참여자를 선택하고 비밀번호를 입력해주세요 💗</p>
        <form className="participant-login" onSubmit={submit}>
          <label htmlFor="participant-name">참여자 이름</label>
          <select id="participant-name" value={user} onChange={(event) => setUser(event.target.value)} required>
            <option value="">이름 선택</option>
            {users.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
          <label htmlFor="participant-password">비밀번호</label>
          <input id="participant-password" type="password" value={password}
            onChange={(event) => setPassword(event.target.value)} autoComplete="current-password"
            placeholder="비밀번호 입력" required />
          <button className="pill-button pink-button" type="submit"
            disabled={!serverConfigured || submitting}>
            {submitting ? "확인 중…" : "인증하고 시작하기 →"}
          </button>
        </form>
        {!serverConfigured && (
          <p className="login-setup-note">
            참여자 인증과 여러 기기 답변 공유를 위해 Supabase 서버 설정이 필요해요.
          </p>
        )}
      </div>
    </section>
  )
}
