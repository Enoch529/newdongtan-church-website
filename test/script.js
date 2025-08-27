// 은사 진단 기호와 문항 매핑
const giftMapping = {
    'A': [1, 20, 39, 58, 77, 96, 115], // 다스림
    'B': [2, 21, 40, 59, 78, 97, 116], // 사도
    'C': [3, 22, 41, 60, 79, 98, 117], // 재주(기술, 기능)
    'D': [4, 23, 42, 61, 80, 99, 118], // 예능(창의적 의사전달)
    'E': [5, 24, 43, 62, 81, 100, 119], // 영분별
    'F': [6, 25, 44, 63, 82, 101, 120], // 권위
    'G': [7, 26, 45, 64, 83, 102, 121], // 전도
    'H': [8, 27, 46, 65, 84, 103, 122], // 믿음
    'I': [9, 28, 47, 66, 85, 104, 123], // 구제
    'J': [10, 29, 48, 67, 86, 105, 124], // 돕는 것
    'K': [11, 30, 49, 68, 87, 106, 125], // 대접
    'L': [12, 31, 50, 69, 88, 107, 126], // 중보기도(도고)
    'M': [13, 32, 51, 70, 89, 108, 127], // 지식
    'N': [14, 33, 52, 71, 90, 109, 128], // 지도력
    'O': [15, 34, 53, 72, 91, 110, 129], // 긍휼
    'P': [16, 35, 54, 73, 92, 111, 130], // 예언
    'Q': [17, 36, 55, 74, 93, 112, 131], // 목사
    'R': [18, 37, 56, 75, 94, 113, 132], // 가르침(교사)
    'S': [19, 38, 57, 76, 95, 114, 133]  // 지혜
};

// 은사 이름 매핑
const giftNames = {
    'A': '다스림',
    'B': '사도',
    'C': '재주(기술, 기능)',
    'D': '예능(창의적 의사전달)',
    'E': '영분별',
    'F': '권위',
    'G': '전도',
    'H': '믿음',
    'I': '구제',
    'J': '돕는 것',
    'K': '대접',
    'L': '중보기도(도고)',
    'M': '지식',
    'N': '지도력',
    'O': '긍휼',
    'P': '예언',
    'Q': '목사',
    'R': '가르침(교사)',
    'S': '지혜'
};

// 질문 목록
const questions = [
    "사람, 사업 또는 행사를 총괄 계획하고 편성하는 것을 좋아한다.",
    "교회가 없는 곳에 교회를 개척하고 싶다.",
    "나무, 헝겊, 물감, 금속, 유리, 기타의 재료를 가지고 공작하는 것을 좋아한다.",
    "여러 예술의 형태를 이용하여 하나님에 대해 새로운 각도에서 생각하도록 도전을 주는 것을 좋아한다.",
    "영적인 진리와 오류, 선과 악을 쉽게 분별할 수 있다.",
    "사람들의 잠재력을 잘 파악한다.",
    "복음을 명료하고 효과적으로 전한다.",
    "하나님께서 내 기도에 응답하심을 믿는 일이 쉽고 자연스럽다.",
    "도움이 필요한 사람이나 사업에 기쁜 마음으로 풍성히 헌금한다.",
    "보이지 않는 곳에서 다른 사람들의 일을 돕는 것을 좋아한다.",
    "내 집을 도움이 필요한 다른 사람들을 위한 사역 장소로 생각한다.",
    "기도 부탁을 받으면 이를 위해 쉬지 않고 기도한다.",
    "사람들이 성경 구절이나 성경적 진리에 관해 나의 의견을 종종 물어온다.",
    "다른 사람들이 자신의 목표를 달성할 수 있도록 고무시킬 수 있다.",
    "고통받는 사람들과 공감하며 그들이 치유받는 동안 도움을 주고 싶다.",
    "사람들로 하여금 자신의 잘못을 깨닫고 삶의 변화를 가져오도록 얘기해 줄 수 있다.",
    "남을 돌보거나 양육하는 일에 시간 쓰기를 좋아한다.",
    "하나님의 말씀을 효과적으로 전할 수 있다.",
    "개인적인 혹은 영적인 문제에 관한 충고의 부탁을 종종 받는다.",
    "세부적인 면을 다루는 데 철저하고 신중하며 능숙하다.",
    "다른 나라나 다른 인종 공동체에서 사역하는 일에 흥미가 있다.",
    "여러 종류의 연장을 잘 다룬다.",
    "미술, 연극, 음악, 사진 등의 예술적인 기술을 개발하고 사용하는 것을 좋아한다.",
    "첫인상으로 사람들의 성격을 잘 파악한다.",
    "낙심한 사람들을 격려하고 자신감을 회복시켜 주기를 좋아한다.",
    "비신자들과 사귈 수 있는 기회를 항상 찾는다.",
    "환란 중에서도 하나님께서 도우시고 공급하시는 것을 확신한다.",
    "하나님 나라의 사역을 위해 십일조 이상의 헌금을 한다.",
    "사역을 돕는 일상적인 사무 일을 즐겨한다.",
    "새로운 사람들을 만나고 그들이 환영받는다는 느낌을 주는 일들이 즐겁다.",
    "오랫 동안 기도하기를 좋아하며 하나님이 원하시는 기도를 하도록 주님이 인도하여 주시는 것을 경험한다.",
    "자연적으로 알 수 없는 어떠한 사실을 성령님으로부터 받아 알게 될 때가 있다.",
    "다른 이들이 목표를 달성할 수 있도록 영향을 줄 수 있다.",
    "어려움을 겪고 있는 이들이 다시 안정을 되찾는 동안 인내심을 가지고 도울 수 있다.",
    "다른 사람들에게 진실을 밝히게 하는 것이 나의 의무라는 느낌을 받는다.",
    "방황하고 있는 신자들을 동정하며 그들을 감싸주고 싶다.",
    "진리가 사람들의 삶에 변화를 가져올 수 있다는 것을 알기 때문에 이를 배우는 데 시간을 투자할 수 있다.",
    "갈등이나 혼돈 가운데서 종종 간단하고도 실질적인 해결책을 발견할 때가 많다.",
    "어떤 목표를 세우고 이를 이루기 위한 계획이나 방안을 수립할 수 있다.",
    "개척교회를 세우는 데 기꺼이 일익을 담당할 수 있다.",
    "사역에 필요한 물건 만들기를 좋아한다.",
    "예술적인 표현을 통해서 사람들로 하여금 자기 자신, 사람들과의 관계, 그리고 하나님에 관해 보다 잘 이해할 수 있도록 돕는다.",
    "다른 사람들보다 먼저 거짓이나 가식을 잘 꿰뚫어 볼 수 있다.",
    "다른 사람들에게 하나님의 약속을 상기시켜 줌으로써 소망을 얻게 한다.",
    "복음의 핵심을 개인의 필요에 따라 적절히 응용하는 일을 잘 한다.",
    "큰 일을 성취하도록 하나님이 나를 도우시리라고 확신한다.",
    "더 많은 구제헌금을 하기 위해 돈 관리를 잘 한다.",
    "다른 사람들을 돕기 위해 기꺼이 교회 안팎의 잡일들을 한다.",
    "다른 사람과 연결이 필요한 사람들을 하나님께서 내게로 보내신다고 진심으로 믿는다.",
    "나는 기도할 때 이 일이 다른 사람을 위해 사역하는 것이라고 인식한다.",
    "성경을 정확하고 온전히 이해하기 위하여 성경을 읽고 공부하는 일에 시간을 따로 할당한다.",
    "다른 사람들이 능력을 최대한 발휘할 수 있게 하기 위하여 필요에 따라 지도 방법을 변경시킬 수 있다.",
    "구제불능 또는 가치가 없다고 여겨지는 사람들을 돕는 일이 즐겁다.",
    "성경적 원리에 어긋나는 문화적 추세나, 가르침, 행사들을 담대하게 지적한다.",
    "전인격적인 차원 즉 이성적, 감정적, 영적인 면에서 지도해 주는 것을 좋아한다.",
    "가르치는 사람의 말, 어구, 내용 등에 대해 세심히 관심을 집중한다.",
    "여러 가능한 방안 중에서 가장 효과적인 방안을 쉽게 골라낼 수 있다.",
    "어떤 일을 하는 데 필요한 자원을 찾아내고 활용하는 일을 할 수 있다.",
    "다른 문화나 환경에 잘 적응한다.",
    "어떤 것을 만들기 이전에 이것이 어떻게 완성되어질 것인가를 쉽게 연상해 볼 수 있다.",
    "하나님의 진리를 전할 수 있는 새롭고 참신한 방법을 찾기 좋아한다.",
    "어떤 상황에서 옳고 그름을 잘 분간하는 편이다.",
    "믿음 생활, 가정 생활 또는 전체 삶 가운데 용단을 내려야 할 필요가 있는 사람들에게 확신을 준다.",
    "믿지 않는 이들에게 주님을 영접하도록 권한다.",
    "인간의 노력만으로는 성공이 보장되지 않는 상황에서 하나님을 의지한다.",
    "소득의 더 많은 부분을 헌금할 수 있도록 내 생활 방식을 절제해야겠다는 도전을 받는다.",
    "실제적인 일 가운데서 영적인 의미를 발견한다.",
    "사람들이 외롭지 않다는 느낌을 가질 수 있는 장소를 만들고 싶다.",
    "기도에 응답하시는 하나님이신 것을 믿기 때문에 확신을 가지고 기도한다.",
    "통찰력이 있고 진실을 금방 알 수 있다.",
    "목표를 세우고 이를 이루기 위해 사람이나 자원을 효과적으로 잘 사용한다.",
    "고통을 받고 있는 사람들에게 커다란 연민의 감정을 느낀다.",
    "대부분의 행동을 옳고 그름의 견지에서 보게 되는 때가 많으며, 그릇된 것을 바로 잡아야 하겠다는 필요를 절실히 느낀다.",
    "장기간 변함없이 다른 사람을 보살피고 도울 수 있다.",
    "보다 조직적인 성경 공부 방법을 택하고 싶다.",
    "어떤 개인이나 집단의 행동이 야기할 결과를 쉽게 예지할 수 있다.",
    "어떤 기관이나 집단이 보다 효과적이 될 수 있도록 돕고 싶다.",
    "사람들을 대할 때 그들의 문화에 대해 세심한 배려를 할 수 있다.",
    "나의 기술을 통해 하나님께 영광을 돌린다.",
    "하나님의 진리를 전하기 위해 여러 형태의 예술을 도입한다.",
    "나의 통찰력이나 관찰력을 사람들이 인정한다.",
    "믿음이 흔들리고 있는 이들을 강건케 한다.",
    "내가 기독교인인 것을 드러내 놓고 말하며 사람들이 내 믿음에 관해 물어오기를 원한다.",
    "하나님이 내 삶 속에 매일 함께 하시며 역사하시는 것을 확신한다.",
    "하나님의 일을 하는 사람들의 삶과 사역에 나의 헌금이 큰 도움이 된다는 사실을 알면 즐겁다.",
    "해야 할 잡다한 일들을 찾아내기 좋아하며 부탁받지 않더라도 종종 그러한 일들을 하곤 한다.",
    "사람들 접대하기를 좋아하며 내 집을 다른 사람들에게 제공한다.",
    "도움이 필요한 경우의 이야기를 들으면 기도해야 되겠다는 강한 느낌을 받는다.",
    "다른 사람들에 관한 어떤 사실을 갑자기 알게 되는 때가 있지만 그것을 어떻게 알게 되었는지는 모르는 경우가 있다.",
    "자신의 능력을 최대한 발휘하도록 다른 이들에게 영향을 준다.",
    "어떤 사람의 어려움이나 문제 이면에 하나님께서 진정 중요하게 여기시는 삶이 있는 것을 알 수 있다.",
    "정직하고 바른 말을 하는 사람들을 좋아한다.",
    "소그룹의 사람들에게 도움을 주고 지침을 주는 것을 즐긴다.",
    "다른 이들로 하여금 더 배우고 공부하고 싶은 마음이 생기도록 말씀을 통하여 도전을 줄 수 있다.",
    "복잡한 문제를 해결할 수 있는 실질적인 조언을 준다.",
    "한 기관이 어떻게 운영되고 있는지 배우기를 좋아한다.",
    "새로운 일을 시작하는 것을 좋아한다.",
    "손으로 하는 일을 잘 하며 좋아한다.",
    "창조적이며 상상력이 풍부하다.",
    "성경에 위배되는 가르침이나 설교, 말씀을 분간할 수 있다.",
    "영적인 성장을 위해 무언가 하고 싶은 마음을 사람들에게 불어넣기를 좋아한다.",
    "예수님이 내게 어떠한 일을 하셨는지 담대하게 말한다.",
    "다른 이들이 하나님을 신뢰하도록 계속 도전을 준다.",
    "청지기로서의 삶에 대한 결단을 통해서 풍성히 헌금한다.",
    "남들이 좀 더 효과적으로 일할 수 있도록 뒤에서 돕는 보조자의 역할도 기꺼이 한다.",
    "다른 이들이 소속감을 느낄 수 있도록 힘껏 노력한다.",
    "기도 부탁을 받으면 영광으로 생각한다.",
    "말씀을 읽거나 공부할 때 그리스도의 몸에 속한 다른 이들에게 유익을 주는 성경적인 진리를 발견하게 된다.",
    "다른 이들이 공감하는 비전을 제시할 수 있다.",
    "어려운 상황 중에 있는 사람들에게 소망과 기쁨을 주기를 좋아한다.",
    "쉽게 받아들여지지 않거나 그다지 환영을 받지 않는 장소에서라도 하나님의 진리를 선포하겠다.",
    "방황하는 신자들로 하여금 성도의 교제와 믿음을 되찾을 수 있도록 자연스럽게 인도할 수 있다.",
    "어떤 지식이나 기술을 상대방이 알아 듣고 적용하기 쉽게 가르쳐 줄 수 있다.",
    "사람들이 실제 도움이 된다고 여겨지도록 성경의 진리를 적용할 수 있다.",
    "앞의 행사를 미리 그려보고, 가능한 문제들을 예상하여 대안을 만들어 낼 수 있다.",
    "교회의 여러 사역을 총괄, 지휘할 수 있다.",
    "교회에 도움이 되는 물건을 구상하고 만들 수 있다.",
    "명상하며, 상상력을 키우기 위한 혼자만의 시간이 가끔 필요하다.",
    "어떤 사람이나 환경에서 마귀가 역사하고 있음을 잘 감지할 수 있다.",
    "사람들을 영적으로 성장시키기 위해 도전을 주거나 꾸짖을 수 있다.",
    "믿지 않는 사람들과 영적인 문제에 관해 얘기할 수 있는 기회를 찾는다.",
    "하나님이 축복하시는 일이라고 생각하면 어떤 반대나 비협조를 무릅쓰고라도 추진할 수 있다.",
    "하나님의 일을 위해 더 많이 드리기 위하여 내게 많은 자원을 허락하셨다고 믿는다.",
    "도움이 필요할 때마다 선천적인 혹은 후천적인 기술을 늘 기꺼이 사용한다.",
    "낯선 환경 중에서라도 사람들로 하여금 편안하게 느낄 수 있도록 만들 수 있다.",
    "내 기도의 직접적인 응답으로 구체적인 결과가 오는 것을 자주 본다.",
    "나의 지식이나 통찰을 다른 사람과 담대하게 나눈다.",
    "목적지가 어딘지를 파악하고, 사람들이 그곳에 도달할 수 있도록 돕는다.",
    "도움이 필요한 사람들에게 실제적인 도움을 주는 것을 좋아한다.",
    "죄를 볼 때마다 이것을 드러내고, 그들이 회개하도록 도전하지 않으면 안된다고 느낀다.",
    "다른 이들이 신자로서 성장할 수 있도록 참을성 있게 그러나 혼들림 없이 양육하는 것을 좋아한다.",
    "다른 이들이 영적으로 또한 개인적으로 성장할 수 있도록 어떤 일들을 설명해 주는 것을 좋아한다.",
    "다른 사람들이 보지 못하는 문제의 해결책에 대한 통찰력이 있다."
];

// 전역 변수
let answers = {};
let totalQuestions = questions.length;

// DOM 요소들
const form = document.getElementById('giftTestForm');
const questionsList = document.getElementById('questionsList');
const submitBtn = document.getElementById('submitBtn');
const results = document.getElementById('results');
const resultsContent = document.getElementById('resultsContent');
const downloadBtn = document.getElementById('downloadBtn');
const restartBtn = document.getElementById('restartBtn');
const progressCount = document.getElementById('progressCount');
const progressFill = document.getElementById('progressFill');

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    console.log(`총 질문 개수: ${questions.length}`);
    generateQuestions();
    updateSubmitButton();
});

// 질문 생성
function generateQuestions() {
    questions.forEach((question, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.innerHTML = `
            <div class="question-number">질문 ${index + 1}</div>
            <div class="question-text">${question}</div>
            <div class="options">
                ${generateOptions(index + 1)}
            </div>
        `;
        questionsList.appendChild(questionDiv);
    });
}

// 옵션 생성
function generateOptions(questionNumber) {
    let options = '';
    const scores = [3, 2, 1, 0];
    for (let i = 0; i < scores.length; i++) {
        const score = scores[i];
        options += `
            <div class="option">
                <input type="radio" name="q${questionNumber}" value="${score}" id="q${questionNumber}_${score}">
                <label for="q${questionNumber}_${score}">${score}</label>
            </div>
        `;
    }
    return options;
}

// 라디오 버튼 이벤트 리스너
document.addEventListener('change', function(e) {
    if (e.target.type === 'radio') {
        const questionNumber = e.target.name.substring(1);
        answers[questionNumber] = parseInt(e.target.value);
        updateSubmitButton();
        updateOptionSelection(e.target);
    }
});

// 옵션 전체 클릭 이벤트 리스너
document.addEventListener('click', function(e) {
    if (e.target.closest('.option')) {
        const option = e.target.closest('.option');
        const radio = option.querySelector('input[type="radio"]');
        if (radio && !radio.checked) {
            radio.checked = true;
            radio.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }
});

// 옵션 선택 상태 업데이트
function updateOptionSelection(selectedRadio) {
    const questionNumber = selectedRadio.name;
    
    // 같은 질문의 모든 옵션에서 selected 클래스 제거
    document.querySelectorAll(`input[name="${questionNumber}"]`).forEach(radio => {
        const option = radio.closest('.option');
        if (option) {
            option.classList.remove('selected');
        }
    });
    
    // 선택된 옵션에 selected 클래스 추가
    const selectedOption = selectedRadio.closest('.option');
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }
}

// 제출 버튼 상태 업데이트
function updateSubmitButton() {
    const answeredCount = Object.keys(answers).length;
    submitBtn.disabled = answeredCount < 1; // 최소 1개 이상 답했을 때 활성화
    
    // 버튼 텍스트 업데이트
    if (answeredCount === 0) {
        submitBtn.textContent = '결과 확인하기 (최소 1개 이상 답변 필요)';
    } else if (answeredCount < totalQuestions) {
        submitBtn.textContent = `결과 확인하기 (${answeredCount}/${totalQuestions} 완료)`;
    } else {
        submitBtn.textContent = '결과 확인하기 (모든 질문 완료)';
    }
    
    // 진행률 업데이트
    progressCount.textContent = answeredCount;
    const progress = (answeredCount / totalQuestions) * 100;
    progressFill.style.width = `${progress}%`;
    
    if (answeredCount > 0) {
        console.log(`진행률: ${progress.toFixed(1)}% (${answeredCount}/${totalQuestions})`);
    }
}

// 폼 제출 처리
form.addEventListener('submit', function(e) {
    e.preventDefault();
    calculateResults();
});

// 결과 계산
function calculateResults() {
    const giftScores = {};
    
    // 각 은사별 점수 계산
    Object.keys(giftMapping).forEach(gift => {
        let score = 0;
        giftMapping[gift].forEach(questionNumber => {
            if (answers[questionNumber]) {
                score += answers[questionNumber];
            }
        });
        giftScores[gift] = score;
    });
    
    // 점수별로 정렬 (내림차순)
    const sortedGifts = Object.entries(giftScores)
        .sort(([,a], [,b]) => b - a);
    
    console.log('전체 은사 점수:', sortedGifts);
    
    // 1,2,3은사 동점 항목 모두 표시
    const resultGifts = [];
    let currentIndex = 0;
    let currentRank = 1;
    
    while (currentIndex < sortedGifts.length && currentRank <= 3) {
        const currentScore = sortedGifts[currentIndex][1];
        const sameScoreGifts = [];
        
        // 현재 점수와 같은 모든 은사들을 수집
        while (currentIndex < sortedGifts.length && sortedGifts[currentIndex][1] === currentScore) {
            sameScoreGifts.push(sortedGifts[currentIndex]);
            currentIndex++;
        }
        
        // 현재 순위에 해당하는 은사들을 결과에 추가
        if (currentRank === 1) {
            // 1은사: 최고점수 은사들 모두
            resultGifts.push(...sameScoreGifts);
        } else if (currentRank === 2) {
            // 2은사: 두 번째 높은 점수 은사들 모두
            resultGifts.push(...sameScoreGifts);
        } else if (currentRank === 3) {
            // 3은사: 세 번째 높은 점수 은사들 모두
            resultGifts.push(...sameScoreGifts);
        }
        
        currentRank++;
    }
    
    console.log('최종 선택된 은사들:', resultGifts);
    
    displayResults(resultGifts);
    saveResults(resultGifts);
}

// 결과 표시
function displayResults(sortedGifts) {
    const userName = document.getElementById('userName').value;
    const answeredCount = Object.keys(answers).length;
    
    let resultsHTML = `
        <div class="result-header">
            <h3>${userName}님의 은사 진단 결과</h3>
    `;
    
    // 부분 답변인 경우 알림 추가
    if (answeredCount < totalQuestions) {
        resultsHTML += `
            <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 10px; border-radius: 8px; margin-bottom: 15px;">
                <p style="margin: 0; color: #856404;">
                    <strong>⚠️ 부분 답변 결과</strong><br>
                    ${answeredCount}개 질문에 답변하여 계산된 결과입니다. 
                    더 정확한 결과를 원하시면 모든 질문에 답변해주세요.
                </p>
            </div>
        `;
    }
    
    resultsHTML += `<p>가장 높은 은사들입니다:</p></div>`;
    
    // 점수별로 그룹화하여 표시
    let currentRank = 1;
    let currentIndex = 0;
    
    while (currentIndex < sortedGifts.length && currentRank <= 3) {
        const currentScore = sortedGifts[currentIndex][1];
        const sameScoreGifts = [];
        
        // 현재 점수와 같은 모든 은사들을 수집
        while (currentIndex < sortedGifts.length && sortedGifts[currentIndex][1] === currentScore) {
            sameScoreGifts.push(sortedGifts[currentIndex]);
            currentIndex++;
        }
        
        // 현재 순위의 은사들을 표시
        if (sameScoreGifts.length === 1) {
            // 단일 은사
            const [giftCode, score] = sameScoreGifts[0];
            const giftName = giftNames[giftCode];
            resultsHTML += `
                <div class="result-item">
                    <span class="result-rank">${currentRank}.</span>
                    <span class="result-gift">${giftCode} ${giftName}</span>
                    <span class="result-score">(${score}점)</span>
                </div>
            `;
        } else {
            // 동점 은사들
            sameScoreGifts.forEach((gift, index) => {
                const [giftCode, score] = gift;
                const giftName = giftNames[giftCode];
                const rankText = index === 0 ? `${currentRank}.` : '';
                
                resultsHTML += `
                    <div class="result-item">
                        <span class="result-rank">${rankText}</span>
                        <span class="result-gift">${giftCode} ${giftName}</span>
                        <span class="result-score">(${score}점)</span>
                    </div>
                `;
            });
        }
        
        currentRank++;
    }
    
    resultsContent.innerHTML = resultsHTML;
    results.classList.remove('hidden');
    
    // 결과로 스크롤
    results.scrollIntoView({ behavior: 'smooth' });
}

// 결과 저장
function saveResults(sortedGifts) {
    const userName = document.getElementById('userName').value;
    const userPhone = document.getElementById('userPhone').value;
    const timestamp = new Date().toISOString();
    
    // 간단한 결과 데이터 (이름 + 전화번호 + 상위 3가지 은사만)
    const simpleResultData = {
        userName: userName,
        userPhone: userPhone,
        timestamp: timestamp,
        topGifts: sortedGifts.map((gift, index) => ({
            rank: index + 1,
            giftCode: gift[0],
            giftName: giftNames[gift[0]],
            score: gift[1]
        }))
    };
    
    // localStorage에 결과 저장 (백업용)
    try {
        const existingResults = JSON.parse(localStorage.getItem('은사발견테스트_결과') || '[]');
        existingResults.push(simpleResultData);
        
        if (existingResults.length > 100) {
            existingResults.splice(0, existingResults.length - 100);
        }
        
        localStorage.setItem('은사발견테스트_결과', JSON.stringify(existingResults));
        console.log('결과가 로컬에 백업 저장되었습니다.');
    } catch (error) {
        console.error('로컬 백업 저장 중 오류:', error);
    }
    
    // 구글 스프레드시트에 결과 저장
    const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwp_1zueHS3sy5yAHCpLRsCZ3h8NvN-bNxR8FkZkvGskbphL9TKTvX5cHddIzv6eNGNYg/exec';
    
    console.log('구글 스프레드시트로 데이터 전송 시작:', simpleResultData);
    console.log('전화번호 값:', simpleResultData.userPhone);
    console.log('전화번호 타입:', typeof simpleResultData.userPhone);
    
    // URL 파라미터로 데이터 전송 (GET 요청)
    const params = new URLSearchParams({
        userName: simpleResultData.userName,
        userPhone: simpleResultData.userPhone || '', // 전화번호가 없으면 빈 문자열
        gift1: simpleResultData.topGifts[0] ? `${simpleResultData.topGifts[0].giftName}(${simpleResultData.topGifts[0].score}점)` : '',
        gift2: simpleResultData.topGifts[1] ? `${simpleResultData.topGifts[1].giftName}(${simpleResultData.topGifts[1].score}점)` : '',
        gift3: simpleResultData.topGifts[2] ? `${simpleResultData.topGifts[2].giftName}(${simpleResultData.topGifts[2].score}점)` : ''
    });
    
    const urlWithParams = `${GOOGLE_SHEETS_URL}?${params.toString()}`;
    
    console.log('전송할 URL:', urlWithParams);
    console.log('전송할 파라미터:', params.toString());
    console.log('전화번호 파라미터 확인:', params.get('userPhone'));
    
    fetch(urlWithParams, {
        method: 'GET',
        mode: 'no-cors'
    })
    .then((response) => {
        console.log('응답 상태:', response.status);
        console.log('응답 타입:', response.type);
        console.log('결과가 구글 스프레드시트에 저장되었습니다.');
        
        // 성공 메시지 표시
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 10px 15px;
            border-radius: 5px;
            z-index: 1000;
            font-size: 14px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        `;
        successMessage.textContent = '결과가 구글 스프레드시트에 저장되었습니다!';
        document.body.appendChild(successMessage);
        
        // 3초 후 메시지 제거
        setTimeout(() => {
            if (successMessage.parentNode) {
                successMessage.parentNode.removeChild(successMessage);
            }
        }, 3000);
    })
    .catch(error => {
        console.error('구글 스프레드시트 저장 중 오류:', error);
        
        // 오류 메시지 표시
        const errorMessage = document.createElement('div');
        errorMessage.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 10px 15px;
            border-radius: 5px;
            z-index: 1000;
            font-size: 14px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        `;
        errorMessage.textContent = '구글 스프레드시트 저장에 실패했습니다. (로컬에는 저장됨)';
        document.body.appendChild(errorMessage);
        
        // 3초 후 메시지 제거
        setTimeout(() => {
            if (errorMessage.parentNode) {
                errorMessage.parentNode.removeChild(errorMessage);
            }
        }, 3000);
    });
    
    // 구글 스프레드시트 저장 실패 시 로컬 저장 강화
    console.log('로컬 저장된 결과:', simpleResultData);
    console.log('로컬 저장 확인: 브라우저 개발자 도구 → Application → Local Storage → 은사발견테스트_결과');
}

// 다시 시작하기
restartBtn.addEventListener('click', function() {
    // 폼 초기화
    form.reset();
    answers = {};
    
    // 라디오 버튼 초기화
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    
    // 선택된 옵션 스타일 초기화
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // 결과 숨기기
    results.classList.add('hidden');
    
    // 제출 버튼 비활성화
    updateSubmitButton();
    
    // 페이지 상단으로 스크롤
    window.scrollTo({ top: 0, behavior: 'smooth' });
}); 