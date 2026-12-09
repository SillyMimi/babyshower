export default function HomePage({ user, onAnswer, onResults }) {
	return (
		<>
			<section className="hero-card menu-card">
				<div className="hero-copy">
					<p className="eyebrow">{user}님으로 선택했어요</p>
					<h1>
						<span>Baby Shower</span>
						<strong>Quiz Time!</strong>
					</h1>
					<p className="hero-subtitle">
						원하는 메뉴를 골라주세요 <span>💗</span>
					</p>
					<div className="hero-actions">
						<button className="pill-button pink-button" onClick={onResults}>
							정답화면 보기 ♡
						</button>
						<button className="pill-button purple-button" onClick={onAnswer}>
							답변 작성하기 ✎
						</button>
					</div>
				</div>
			</section>
			<footer className="home-footer">
				<span>달콩이가 세상에 나오는 것을 축하하며</span>
				<span>예쁜 이모가</span>
			</footer>
		</>
	)
}
