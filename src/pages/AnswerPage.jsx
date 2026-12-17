import { useEffect, useState } from "react"
import ribbon from "../img/ribbon.png"

export default function AnswerPage({ user, questions, answers, saving, onSave, onDone }) {
	const [index, setIndex] = useState(0)
	const [drafts, setDrafts] = useState(answers)
	const [draft, setDraft] = useState(answers[0] || "")
	const q = questions[index]

	useEffect(() => {
		setDrafts(answers)
		setDraft(answers[0] || "")
	}, [answers])

	function next() {
		if (!draft.trim()) return
		const updatedDrafts = [...drafts]
		updatedDrafts[index] = draft.trim()
		setDrafts(updatedDrafts)

		if (index < questions.length - 1) {
			setIndex(index + 1)
			setDraft(updatedDrafts[index + 1] || "")
			return
		}

		void saveAll(updatedDrafts)
	}

	async function saveAll(updatedDrafts) {
		const saved = await onSave(updatedDrafts)
		if (saved) onDone()
	}

	return (
		<section className="game-layout">
			<div className="section-title">
				<div>
					<p>{user}님의 답변</p>
					<h1>답변 작성하기</h1>
				</div>
			</div>
			<section className="quiz-card mom-card">
				<img className="card-ribbon" src={ribbon} alt="" />
				<div className="progress-row">
					<span>QUESTION</span>
					<div className="progress-dots">
						{questions.map((_, i) => (
							<i key={i} className={i <= index ? "active" : ""} />
						))}
					</div>
					<span className="progress-count">
						{index + 1} / {questions.length}
					</span>
				</div>
				<div className="mom-question">
					<h2>{q.question}</h2>
				</div>
				{q.type === "choice" && (
					<fieldset className="answer-choices mom-choices">
						<legend className="visually-hidden">답변 선택</legend>
						{q.choices.map((c) => (
							<label key={c.value} className={"choice-row " + (draft === c.value ? "selected" : "")}>
								<input
									type="radio"
									name={"a" + index}
									checked={draft === c.value}
									onChange={() => setDraft(c.value)}
								/>
								<span className="choice-letter">{c.letter}</span>
								<span className="choice-copy">
									<strong>{c.label}</strong>
									{c.note && <small>{c.note}</small>}
								</span>
							</label>
						))}
					</fieldset>
				)}
				{q.type === "ox" && (
					<fieldset className="answer-choices ox-choices">
						<legend>O 또는 X 선택</legend>
						{["O", "X"].map((v) => (
							<label key={v} className={"ox-option " + (draft === v ? "selected" : "")}>
								<input
									type="radio"
									name={"a" + index}
									checked={draft === v}
									onChange={() => setDraft(v)}
								/>
								<span className={"ox-symbol " + (v === "O" ? "o-symbol" : "x-symbol")}>{v}</span>
								<strong>{v === "O" ? "맞아요" : "아니에요"}</strong>
							</label>
						))}
					</fieldset>
				)}
				{q.type === "text" && (
					<div className="answer-input-wrap">
						<textarea
							maxLength={100}
							value={draft}
							onChange={(e) => setDraft(e.target.value)}
							placeholder={q.placeholder}
						/>
						<span className="char-count">{draft.length}/100</span>
					</div>
				)}
				<div className="mom-footer">
					<span className="save-note">마지막 문항에서 답변을 한 번에 저장해요 💕</span>
					<button
						className="pill-button pink-button next-button"
						disabled={!draft.trim() || saving}
						onClick={next}
					>
						{saving ? "저장 중…" : index === questions.length - 1 ? "저장 완료" : "다음 문제"} →
					</button>
				</div>
				{index > 0 && (
					<button
						className="previous-link"
						disabled={saving}
						onClick={() => {
							const updatedDrafts = [...drafts]
							updatedDrafts[index] = draft
							setDrafts(updatedDrafts)
							setIndex(index - 1)
							setDraft(updatedDrafts[index - 1] || "")
						}}
					>
						← 이전 문제
					</button>
				)}
			</section>
		</section>
	)
}
