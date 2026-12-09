export const participants=["엄마","아빠","혜림","진서","지원"]
export const questions=[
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
		question: "엄마가 출산 및 모유 수유가 끝난 뒤 처음으로 마실 주종은?",
		choices: [
			{ value: "A. 소주/맥주", label: "소주/맥주", letter: "A" },
			{ value: "B. 위스키", label: "위스키", letter: "B" },
			{ value: "C. 와인", label: "와인", letter: "C" },
			{ value: "D. 막걸리", label: "막걸리", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "곧 만나게 될 달콩이, 엄마가 걱정되는 것은?",
		choices: [
			{ value: "A. 아기가 생각보다 ㅇㅇ하면 어떡하지?", label: "아기", letter: "A" },
			{ value: "B. 경제적 지출이 예상보다 더 크면 어떡하지?", label: "경제적 지출", letter: "B" },
			{ value: "C. 출산 후 몸이 회복이 안되면 어쩌지?", label: "출산 후 회복", letter: "C" },
			{ value: "D. 나중에 경력단절이 일어나면 어떡하지?", label: "경력단절", letter: "D" },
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
		question: "엄마가 달콩이에게 가장 많이 사줄 것 같은 물건은?",
		choices: [
			{ value: "A. 귀여운 옷과 모자", label: "귀여운 옷과 모자", letter: "A" },
			{ value: "B. 장난감", label: "장난감", letter: "B" },
			{ value: "C. 책과 교구", label: "책과 교구", letter: "C" },
			{ value: "D. 맛있는 간식과 주스", label: "맛있는 간식과 주스", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "달콩이가 밤새 잠을 안 잔다면 엄마의 반응은?",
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
			{ value: "A. 달콩이가 처음 웃는 순간", label: "아기가 처음 웃는 순간", letter: "A" },
			{ value: "B. 엄마라고 처음 부르는 순간", label: "엄마라고 처음 부르는 순간", letter: "B" },
			{ value: "C. 처음 걸음마를 하는 순간", label: "처음 걸음마를 하는 순간", letter: "C" },
			{ value: "D. 함께 여행을 가는 순간", label: "함께 여행을 가는 순간", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 달콩이와 가장 먼저 해보고 싶은 외출은?",
		choices: [
			{ value: "A. 예쁜 카페 가기", label: "예쁜 카페 가기", letter: "A" },
			{ value: "B. 공원 산책하기", label: "공원 산책하기", letter: "B" },
			{ value: "C. 가족 여행 가기", label: "가족 여행 가기", letter: "C" },
			{ value: "D. 아기 옷 쇼핑하기", label: "아기 옷 쇼핑하기", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 출산후 1년 동안 가장 많이 검색할 것 같은 검색어는?",
		choices: [
			{ value: "A. 아기가 우는 이유/달래는 법", label: "아기가 우는 이유/달래는 법", letter: "A" },
			{ value: "B. 이유식 만드는 법", label: "이유식 만드는 법", letter: "B" },
			{ value: "C. 아기 재우는 법", label: "아기 재우는 법", letter: "C" },
			{ value: "D. 개월별 아기 놀이법", label: "개월별 아기 놀이법", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 가장 난감하게 느낄 상황은?",
		choices: [
			{
				value: "A. 식당 옆자리의 모르는 아저씨에게 가려고 하는 달콩",
				label: "식당 옆자리의 모르는 아저씨에게 가려고 하는 달콩",
				letter: "A",
			},
			{
				value: "B. 집에 가야하는데 마트 노래에 춤추고 있는 달콩",
				label: "집에 가야하는데 마트 노래에 춤추고 있는 달콩",
				letter: "B",
			},
			{
				value: "C. 엄격한 훈육 중인데 자꾸 애교부리는 달콩",
				label: "엄격한 훈육 중인데 자꾸 애교부리는 달콩",
				letter: "C",
			},
			{
				value: "D. 할머니/할아버지 얼굴만 보면 계속 우는 달콩",
				label: "할머니/할아버지 얼굴만 보면 계속 우는 달콩",
				letter: "D",
			},
		],
	},
	{
		type: "choice",
		question: "3살 달콩이가 엄마의 립스틱으로 벽에 그림을 그려놨다. 엄마의 반응은?",
		choices: [
			{ value: "A. “ㅇㅇ아, 왜 이랬어!”", label: "“ㅇㅇ아, 왜 이랬어!”", letter: "A" },
			{ value: "B. “괜찮아~ 아기가 그럴 수도 있지!”", label: "“괜찮아~ 아기가 그럴 수도 있지!”", letter: "B" },
			{ value: "C. “으악 이거 비싼 건데?”", label: "“으악 이거 비싼 건데?”", letter: "C" },
			{ value: "D. “사진부터 찍어두자!”", label: "“사진부터 찍어두자!”", letter: "D" },
		],
	},
	{
		type: "choice",
		question: "엄마가 예상하는 4살 달콩이의 최애 장난감/인형은?",
		choices: [
			{ value: "A. 폭신폭신한 토끼 인형", label: "폭신폭신한 토끼 인형", letter: "A" },
			{ value: "B. 삐뽀삐뽀 경찰차 장난감", label: "삐뽀삐뽀 경찰차 장난감", letter: "B" },
			{ value: "C. 크와앙 공룡 장난감", label: "크와앙 공룡 장난감", letter: "C" },
			{ value: "D. 샤랄라 핑크 공주님 인형", label: "샤랄라 핑크 공주님 인형", letter: "D" },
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
		question: "달콩이가 유치원에서 달콩이를 괴롭힌 친구를 때렸다. 엄마의 반응은?",
		placeholder: "살짝 걱정되는 점을 재미있게 적어주세요.",
	},
	{
		type: "text",
		question: "아기가 커서 엄마에게 처음으로 반항한다면 어떤 상황일까?",
		placeholder: "상상되는 상황을 적어주세요.",
	},
	{
		type: "text",
		question: "달콩이가 나중에 커서 아빠와 결혼하겠다고 운다. 엄마의 반응은?",
		placeholder: "상상되는 상황을 적어주세요.",
	},
	{
		type: "text",
		question: "7살 달콩이가 동물(ex. 강아지, 고양이, 햄스터)을 키우고 싶다고 PPT를 만들어왔다. 엄마의 반응은?",
		placeholder: "상상되는 상황을 적어주세요.",
	},
	{ type: "ox", question: "엄마는 임신 기간 중 평소 좋아하던 음식이 갑자기 싫어진 적이 있다." },
	{ type: "ox", question: "달콩이는 엄마 껌딱지가 될 것 같다." },
	{ type: "ox", question: "엄마는 달콩이가 편식을 하면 좋아하는 음식만 해줄 것이다." },
	{ type: "ox", question: "달콩이가 재능이 없는 것에 흥미를 가져도 적극 지원할 것이다.(ex. 발레, 축구, 가수)" },
	{
		type: "ox",
		question: "9살 달콩이가 요즘 친구들은 다 하는거라며 유튜브/틱톡에 영상을 올리려고 한다. 엄마는 허락한다?",
	},
	{
		type: "ox",
		question: "엄마는 달콩이가 커서 사춘기가 오더라도 자신과 아주 친한 친구처럼 지낼 수 있을 거라고 생각한다.",
	},
	{ type: "ox", question: "달콩이가 엄마보다 아빠를 더 좋아해도 질투하지 않을 자신이 있다." },
]
