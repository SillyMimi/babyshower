import { useState } from "react"
import ribbon from "../img/ribbon.png"

export default function ResultsPage({ questions, participants, answers }) {
	const [index, setIndex] = useState(0)
	const [revealed, setRevealed] = useState(false)
	const momAnswers = answers["엄마"] || []
	const scoreRows = participants
		.filter((name) => name !== "엄마")
		.map((name) => ({
			name,
			score: questions.reduce((total, _, questionIndex) => {
				const correct = momAnswers[questionIndex]?.trim()
				const given = answers[name]?.[questionIndex]?.trim()
				return total + (correct && given && correct === given ? 1 : 0)
			}, 0),
		}))
		.sort((a, b) => b.score - a.score)

	if (index === questions.length) {
		return (
			<section className="results-layout">
				<div className="section-title">
					<img className="section-ribbon" src={ribbon} alt="" aria-hidden="true" />
					<div>
						<p>엄마의 답과 비교했어요</p>
						<h1>최종 점수</h1>
					</div>
				</div>
				<ol className="score-list">
					{scoreRows.map((row, rank) => (
						<li key={row.name}>
							<span className="score-rank">{rank + 1}</span>
							<strong>{row.name}</strong>
							<span className="score-value">
								{row.score}점 <small>/ {questions.length}점</small>
							</span>
						</li>
					))}
				</ol>
				<div className="result-navigation">
					<button
						className="pill-button purple-button"
						onClick={() => {
							setRevealed(false)
							setIndex(questions.length - 1)
						}}
					>
						← 마지막 문제로
					</button>
				</div>
			</section>
		)
	}

	const question = questions[index]
	const correct = momAnswers[index]?.trim() || ""
	return (
		<section className="results-layout">
			<div className="section-title">
				<img className="section-ribbon" src={ribbon} alt="" aria-hidden="true" />
				<div>
					<p>엄마의 답을 맞혀보세요</p>
					<h1>퀴즈 정답 화면</h1>
				</div>
			</div>
			<article className="result-card">
				<div className="result-progress">
					<span>QUESTION {index + 1}</span>
					<span>
						{index + 1} / {questions.length}
					</span>
				</div>
				<h2>{question.question}</h2>
				{!revealed ? (
					<button className="pill-button purple-button reveal-button" onClick={() => setRevealed(true)}>
						정답 보기
					</button>
				) : (
					<>
						<ul className="result-answers">
							{participants.map((name) => (
								<li className={name === "엄마" ? "mom-answer-row" : ""} key={name}>
									<strong>{name}</strong>
									<span>{answers[name]?.[index]?.trim() || "아직 답변하지 않았어요"}</span>
									{name === "엄마" && <small>기준 답변</small>}
									{name !== "엄마" && correct && answers[name]?.[index]?.trim() === correct && (
										<small className="matched-answer">정답 · 1점</small>
									)}
								</li>
							))}
						</ul>
						{!correct && (
							<p className="unanswered-note">엄마가 아직 답변하지 않은 문제라 점수에 반영되지 않아요.</p>
						)}
					</>
				)}
			</article>
			<div className="result-navigation">
				<button
					className="pill-button purple-button"
					onClick={() => {
						setRevealed(false)
						setIndex((current) => current - 1)
					}}
					disabled={index === 0}
				>
					← 이전 문제
				</button>
				<button
					className="pill-button pink-button"
					onClick={() => {
						setRevealed(false)
						setIndex((current) => current + 1)
					}}
				>
					{index === questions.length - 1 ? "점수 보기" : "다음 문제"} →
				</button>
			</div>
		</section>
	)
}
