import { useEffect, useState } from "react"
import babyImage from "./img/baby.png"
import bearImage from "./img/bear.png"
import duckImage from "./img/duck.png"
import heartImage from "./img/heart1.png"
import heartsImage from "./img/hearts.png"
import ribbonImage from "./img/ribbon.png"

const questions = [
	{
		type: "choice",
		question: "엄마가 임신 기간 중 가장 먹고 싶었던 음식은?",
		choices: [
			{ value: "A. 매콤한 떡볶이 (매운 음식)", label: "매콤한 떡볶이", note: "매운 음식", letter: "A" },
			{ value: "B. 달콤한 케이크 (디저트)", label: "달콤한 케이크", note: "디저트", letter: "B" },
			{ value: "C. 새콤한 과일 (과일)", label: "새콤한 과일", note: "과일", letter: "C" },
			{ value: "D. 고소한 삼겹살 (고기)", label: "고소한 삼겹살", note: "고기", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "임신 기간 중 엄마를 가장 괴롭혔던 증상은?",
		choices: [
			{ value: "A. 입덧", label: "입덧", letter: "A" },
			{ value: "B. 졸음과 피로", label: "졸음과 피로", letter: "B" },
			{ value: "C. 허리와 골반 통증", label: "허리와 골반 통증", letter: "C" },
			{ value: "D. 소화불량과 속쓰림", label: "소화불량과 속쓰림", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 출산 및 모유수유가 끝난 뒤 처음으로 마실 주종은?",
		choices: [
			{ value: "A. 소주/맥주", label: "소주/맥주", letter: "A" },
			{ value: "B. 위스키", label: "위스키", letter: "B" },
			{ value: "C. 와인", label: "와인", letter: "C" },
			{ value: "D. 막걸리", label: "막걸리", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 생각하는 자신의 육아 스타일은?",
		choices: [
			{ value: "A. 규칙과 계획이 철저한 계획형", label: "계획형", note: "규칙과 계획이 철저한", letter: "A" },
			{ value: "B. 사랑과 스킨십이 넘치는 애정형", label: "애정형", note: "사랑과 스킨십이 넘치는", letter: "B" },
			{ value: "C. 일단 부딪혀 보는 실전형", label: "실전형", note: "일단 부딪혀 보는", letter: "C" },
			{
				value: "D. 검색과 공부를 멈추지 않는 열정형",
				label: "열정형",
				note: "검색과 공부를 멈추지 않는",
				letter: "D",
			},
		],
	},
	{
		type: "choice",
		question: "엄마가 아기에게 가장 많이 사줄 것 같은 물건은?",
		choices: [
			{ value: "A. 귀여운 옷과 모자", label: "귀여운 옷과 모자", letter: "A" },
			{ value: "B. 장난감", label: "장난감", letter: "B" },
			{ value: "C. 책과 교구", label: "책과 교구", letter: "C" },
			{ value: "D. 맛있는 간식과 주스", label: "맛있는 간식과 주스", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "아기가 밤새 잠을 안 잔다면 엄마의 반응은?",
		choices: [
			{ value: "A. 자장가를 불러준다.", label: "자장가를 불러준다", letter: "A" },
			{ value: "B. 안고 집안을 돌아다닌다.", label: "안고 집안을 돌아다닌다", letter: "B" },
			{ value: "C. 아기와 함께 밤샘 파티를 한다.", label: "아기와 함께 밤샘 파티", letter: "C" },
			{ value: "D. 인터넷에 해결 방법을 검색한다.", label: "인터넷에 해결 방법 검색", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 육아 중 가장 기대하는 순간은?",
		choices: [
			{ value: "A. 아기가 처음 웃는 순간", label: "아기가 처음 웃는 순간", letter: "A" },
			{ value: "B. 엄마라고 처음 부르는 순간", label: "엄마라고 처음 부르는 순간", letter: "B" },
			{ value: "C. 처음 걸음마를 하는 순간", label: "처음 걸음마를 하는 순간", letter: "C" },
			{ value: "D. 함께 여행을 가는 순간", label: "함께 여행을 가는 순간", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 아기와 가장 먼저 해보고 싶은 외출은?",
		choices: [
			{ value: "A. 예쁜 카페 가기", label: "예쁜 카페 가기", letter: "A" },
			{ value: "B. 공원 산책하기", label: "공원 산책하기", letter: "B" },
			{ value: "C. 가족 여행 가기", label: "가족 여행 가기", letter: "C" },
			{ value: "D. 아기 옷 쇼핑하기", label: "아기 옷 쇼핑하기", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 아기에게 물려주고 싶은 자신의 장점은?",
		choices: [
			{ value: "A. 밝고 긍정적인 성격", label: "밝고 긍정적인 성격", letter: "A" },
			{ value: "B. 똑똑하고 영리한 두뇌", label: "똑똑하고 영리한 두뇌", letter: "B" },
			{ value: "C. 예쁘고 사랑스러운 외모", label: "예쁘고 사랑스러운 외모", letter: "C" },
			{ value: "D. 강한 멘탈과 자신감", label: "강한 멘탈과 자신감", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 육아 중 가장 많이 사용할 것 같은 앱은?",
		choices: [
			{ value: "A. 육아 기록 앱", label: "육아 기록 앱", letter: "A" },
			{ value: "B. 쇼핑 앱", label: "쇼핑 앱", letter: "B" },
			{ value: "C. 사진 편집 앱", label: "사진 편집 앱", letter: "C" },
			{ value: "D. 검색 및 커뮤니티 앱", label: "검색 및 커뮤니티 앱", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 아기에게 가장 먼저 알려주고 싶은 것은?",
		choices: [
			{ value: "A. 세상에서 가장 맛있는 음식", label: "세상에서 가장 맛있는 음식", letter: "A" },
			{ value: "B. 돈을 아끼는 방법", label: "돈을 아끼는 방법", letter: "B" },
			{ value: "C. 세상을 즐기는 방법", label: "세상을 즐기는 방법", letter: "C" },
			{ value: "D. 엄마 말을 잘 듣는 방법", label: "엄마 말을 잘 듣는 방법", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "아기가 엄마의 립스틱으로 벽에 그림을 그려놨다. 엄마의 반응은?",
		choices: [
			{ value: "A. “ㅇㅇ아, 왜 이랬어!”", label: "“ㅇㅇ아, 왜 이랬어!”", letter: "A" },
			{ value: "B. “괜찮아~ 아기가 그럴 수도 있지!”", label: "“괜찮아~ 아기가 그럴 수도 있지!”", letter: "B" },
			{ value: "C. “잠깐만… 이거 비싼 건데?”", label: "“잠깐만… 이거 비싼 건데?”", letter: "C" },
			{ value: "D. “사진부터 찍어두자!”", label: "“사진부터 찍어두자!”", letter: "D" },
		],
	},
	{
		type: "text",
		question: "아빠가 임신 기간 중 엄마에게 가장 많이 해준 것은?",
		placeholder: "아빠가 해준 일이나 고마웠던 순간을 적어주세요.",
	},
	{
		type: "text",
		question: "아기가 돌잡이에서 잡을 것 같은 물건은?",
		placeholder: "예) 청진기, 연필, 돈처럼 예상하는 물건을 적어주세요.",
	},
	{
		type: "text",
		question: "아기가 엄마의 외모를 100% 닮는다면 가장 기대되는 점은?",
		placeholder: "엄마를 닮았으면 하는 점을 적어주세요.",
	},
	{
		type: "text",
		question: "아기가 아빠의 외모를 100% 닮는다면 가장 걱정되는 점은?",
		placeholder: "살짝 걱정되는 점을 재미있게 적어주세요.",
	},
	{
		type: "text",
		question: "아기가 커서 엄마에게 처음으로 반항한다면 어떤 상황일까?",
		placeholder: "상상되는 상황을 적어주세요.",
	},
	{ type: "ox", question: "엄마는 임신 기간 중 평소 좋아하던 음식이 갑자기 싫어진 적이 있다." },
	{ type: "ox", question: "엄마는 아기가 태어나면 아기보다 아빠가 더 귀찮게 느껴질 것이라고 생각한다." },
	{ type: "ox", question: "엄마는 아기가 자신보다 아빠를 더 좋아해도 질투하지 않을 자신이 있다." },
	{
		type: "ox",
		question: "엄마는 아기가 커서 사춘기가 오더라도 자신과 아주 친한 친구처럼 지낼 수 있을 거라고 생각한다.",
	},
	{ type: "ox", question: "엄마는 아기가 성인이 되어서도 함께 여행을 다니고 싶다." },
]

const STORAGE_KEY = "baby-shower-quiz-answers-v2"

function readAnswers() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null")
		return questions.map((_, index) => (typeof saved?.[index] === "string" ? saved[index] : ""))
	} catch {
		return questions.map(() => "")
	}
}

function BabyIllustration() {
	return <img className="baby-illustration" src={babyImage} alt="" aria-hidden="true" />
}

function App() {
	const [screen, setScreen] = useState("home")
	const [questionIndex, setQuestionIndex] = useState(0)
	const [answers, setAnswers] = useState(readAnswers)
	const [draft, setDraft] = useState("")
	const [revealed, setRevealed] = useState(false)
	const [savedMessage, setSavedMessage] = useState("")
	const currentQuestion = questions[questionIndex]

	useEffect(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
		} catch {
			// The quiz still works for this session if browser storage is unavailable.
		}
	}, [answers])

	function openMomAnswers() {
		setQuestionIndex(0)
		setDraft(answers[0] || "")
		setSavedMessage("")
		setScreen("mom")
	}

	function openQuiz() {
		setQuestionIndex(0)
		setRevealed(false)
		setScreen("quiz")
	}

	function saveAndContinue() {
		const updated = answers.map((answer, index) => (index === questionIndex ? draft.trim() : answer))
		setAnswers(updated)
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
		} catch {
			// Keep the current session usable if browser storage is unavailable.
		}
		setSavedMessage("답변을 저장했어요!")

		if (questionIndex === questions.length - 1) {
			setScreen("home")
			return
		}

		const next = questionIndex + 1
		setQuestionIndex(next)
		setDraft(updated[next] || "")
		setSavedMessage("")
	}

	function nextQuestion() {
		if (questionIndex === questions.length - 1) {
			setScreen("home")
			return
		}
		setQuestionIndex((index) => index + 1)
		setRevealed(false)
	}

	return (
		<main className="page-shell">
			<header className="site-header">
				<a
					className="wordmark"
					href="#home"
					onClick={(event) => {
						event.preventDefault()
						setScreen("home")
					}}
					aria-label="베이비샤워 퀴즈 홈으로"
				>
					♡ BABY SHOWER QUIZ
				</a>
				{screen !== "home" && (
					<button className="back-button" onClick={() => setScreen("home")}>
						← 처음으로
					</button>
				)}
			</header>

			{screen === "home" && (
				<section className="hero-card">
					<img className="hero-hearts" src={heartsImage} alt="" aria-hidden="true" />
					<img className="hero-heart-image" src={heartImage} alt="" aria-hidden="true" />
					<img className="hero-ribbon" src={ribbonImage} alt="" aria-hidden="true" />
					<img className="hero-bear" src={bearImage} alt="" aria-hidden="true" />
					<img className="hero-duck" src={duckImage} alt="" aria-hidden="true" />
					<div className="hero-copy">
						<p className="eyebrow">A LITTLE GAME FOR OUR LITTLE ONE</p>
						<h1>
							<span>Baby Shower</span>
							<strong>Quiz Time!</strong>
						</h1>
						<p className="hero-subtitle">
							우리 아기의 탄생을 기다리며,
							<br />
							재미있는 퀴즈를 시작해볼까요? <span>💗</span>
						</p>
						<div className="hero-actions">
							<button className="pill-button pink-button" onClick={openQuiz}>
								<span aria-hidden="true">▶</span> 퀴즈 시작하기
							</button>
							<button className="pill-button purple-button" onClick={openMomAnswers}>
								<span aria-hidden="true">✎</span> 엄마용 답변 작성
							</button>
						</div>
					</div>
				</section>
			)}

			{screen === "quiz" && (
				<section className="game-layout">
					<div className="section-title">
						<img className="section-ribbon" src={ribbonImage} alt="" aria-hidden="true" />
						<div>
							<p>모두 함께 맞혀봐요!</p>
							<h1>베이비샤워 퀴즈</h1>
						</div>
					</div>
					<QuizCard
						question={currentQuestion}
						index={questionIndex}
						answer={answers[questionIndex]}
						revealed={revealed}
						onReveal={() => setRevealed(true)}
						onNext={nextQuestion}
					/>
				</section>
			)}

			{screen === "mom" && (
				<section className="game-layout">
					<div className="section-title">
						<span>🖊️</span>
						<div>
							<p>엄마만 살짝 알려주세요</p>
							<h1>엄마용 답변 작성</h1>
						</div>
					</div>
					<section className="quiz-card mom-card">
						<CardDecor index={questionIndex} />
						<div className="mom-question">
							<h2>{currentQuestion.question}</h2>
						</div>
						{currentQuestion.type === "choice" && (
							<fieldset className="answer-choices mom-choices">
								<legend className="visually-hidden">정답 선택</legend>
								{currentQuestion.choices.map((choice) => (
									<label
										key={choice.value}
										className={`choice-row ${draft === choice.value ? "selected" : ""}`}
									>
										<input
											type="radio"
											name={`mom-answer-${questionIndex}`}
											value={choice.value}
											checked={draft === choice.value}
											onChange={() => {
												setDraft(choice.value)
												setSavedMessage("")
											}}
										/>
										<span className="choice-letter">{choice.letter}</span>
										<span className="choice-copy">
											<strong>{choice.label}</strong>
											{choice.note && <small>{choice.note}</small>}
										</span>
									</label>
								))}
							</fieldset>
						)}
						{currentQuestion.type === "ox" && (
							<fieldset className="answer-choices ox-choices">
								<legend className="visually-hidden">O 또는 X 선택</legend>
								{[
									{ value: "O", label: "맞아요" },
									{ value: "X", label: "아니에요" },
								].map((choice) => (
									<label
										key={choice.value}
										className={`ox-option ${draft === choice.value ? "selected" : ""}`}
									>
										<input
											type="radio"
											name={`mom-answer-${questionIndex}`}
											value={choice.value}
											checked={draft === choice.value}
											onChange={() => {
												setDraft(choice.value)
												setSavedMessage("")
											}}
										/>
										<span className={`ox-symbol ${choice.value === "O" ? "o-symbol" : "x-symbol"}`}>
											{choice.value}
										</span>
										<strong>{choice.label}</strong>
									</label>
								))}
							</fieldset>
						)}
						{currentQuestion.type === "text" && (
							<>
								<label htmlFor="mom-answer" className="visually-hidden">
									{currentQuestion.question} 답변 입력
								</label>
								<div className="answer-input-wrap">
									<textarea
										id="mom-answer"
										maxLength={100}
										value={draft}
										onChange={(event) => {
											setDraft(event.target.value)
											setSavedMessage("")
										}}
										placeholder={currentQuestion.placeholder}
									/>
									<span className="char-count">{draft.length}/100</span>
								</div>
							</>
						)}
						<div className="mom-footer">
							<span className="save-note" aria-live="polite">
								{savedMessage || "작성한 답은 퀴즈에서 공개돼요 💕"}
							</span>
							<button
								className="pill-button pink-button next-button"
								onClick={saveAndContinue}
								disabled={!draft.trim()}
							>
								{questionIndex === questions.length - 1 ? "저장하고 완료" : "저장하고 다음"}{" "}
								<span>→</span>
							</button>
						</div>
						{questionIndex > 0 && (
							<button
								className="previous-link"
								onClick={() => {
									const previous = questionIndex - 1
									setQuestionIndex(previous)
									setDraft(answers[previous] || "")
								}}
							>
								← 이전 문제
							</button>
						)}
					</section>
				</section>
			)}

			{screen === "home" && (
				<footer className="home-footer">
					<span>달콩이가 세상에 나오는 것을 축하하며</span>
					<span>예쁜 이모가</span>
				</footer>
			)}
		</main>
	)
}

function CardDecor({ index }) {
	return (
		<>
			<img className="card-ribbon" src={ribbonImage} alt="" aria-hidden="true" />
			<Progress index={index} />
		</>
	)
}

function Progress({ index }) {
	return (
		<div className="progress-row">
			<span>QUESTION</span>
			<div className="progress-dots" aria-label={`${index + 1}번째 문제, 전체 ${questions.length}문제`}>
				{questions.map((_, i) => (
					<i key={i} className={i <= index ? "active" : ""} />
				))}
			</div>
			<span className="progress-count">
				{index + 1} / {questions.length}
			</span>
		</div>
	)
}

function QuizCard({ question, index, answer, revealed, onReveal, onNext }) {
	return (
		<section className="quiz-card game-card">
			<CardDecor index={index} />
			<h2 className="question-title">
				<span>{question.type === "ox" ? "O / X" : question.type === "text" ? "Q." : "Q."}</span>{" "}
				{question.question}
			</h2>
			{question.choices && (
				<div className="answer-choices quiz-choices" aria-label="객관식 선택지">
					{question.choices.map((choice) => (
						<div
							key={choice.value}
							className={`choice-row ${revealed && answer === choice.value ? "is-answer" : ""}`}
						>
							<span className="choice-letter">{choice.letter}</span>
							<span className="choice-copy">
								<strong>{choice.label}</strong>
								{choice.note && <small>{choice.note}</small>}
							</span>
							{revealed && answer === choice.value && <span className="correct-mark">엄마의 답</span>}
						</div>
					))}
				</div>
			)}
			{question.type === "ox" && (
				<div className="answer-choices quiz-ox" aria-label="O 또는 X">
					<div className={`ox-option ${revealed && answer === "O" ? "is-answer" : ""}`}>
						<span className="ox-symbol o-symbol">O</span>
						<strong>맞아요</strong>
						{revealed && answer === "O" && <span className="correct-mark">엄마의 답</span>}
					</div>
					<div className={`ox-option ${revealed && answer === "X" ? "is-answer" : ""}`}>
						<span className="ox-symbol x-symbol">X</span>
						<strong>아니에요</strong>
						{revealed && answer === "X" && <span className="correct-mark">엄마의 답</span>}
					</div>
				</div>
			)}
			{question.type === "text" && (
				<div className="baby-stage text-stage">
					<BabyIllustration />
					<p>엄마의 이야기를 맞혀보세요!</p>
				</div>
			)}
			{revealed ? (
				<div className="revealed-answer" aria-live="polite">
					<span>엄마의 답변</span>
					<strong>{answer || "엄마가 답을 작성하지 않았어요 💕"}</strong>
				</div>
			) : (
				<button className="pill-button purple-button reveal-button" onClick={onReveal}>
					<span aria-hidden="true">◉</span> 답변 보기
				</button>
			)}
			{revealed && (
				<button className="pill-button next-question-button" onClick={onNext}>
					{index === questions.length - 1 ? "처음 화면으로" : "다음 문제로"} <span>→</span>
				</button>
			)}
		</section>
	)
}

export default App
