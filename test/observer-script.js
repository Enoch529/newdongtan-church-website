// 관찰 진단서 질문 데이터
const observerQuestions = [
    {
        id: 'A',
        category: '다스림(행정관리)',
        question: '정해진 목표를 놓고 이를 이루기 위한 방안이나 계획을 세우는 일. 사람, 업무, 행사를 총괄 계획하는 일. 어떤 조직이나 집단이 더욱 효과적이 되도록 돕는 일. 무체계한 조직체 내에 체계를 세워 줌.'
    },
    {
        id: 'B',
        category: '사도',
        question: '새 일을 발족하는 일(개척교회나 사역을 시작하는 일 등). 다른 나라나 공동체에서 섬기는 일. 다른 문화나 환경에 적응하는 일. 문화적인 면에 밝고 민감함.'
    },
    {
        id: 'C',
        category: '재주(기술, 기능)',
        question: '나무, 헝겊, 금속, 물감, 유리 등의 재료를 창의력있게 사용. 여러 다른 종류의 연장을 다루는 일. 실용성있는 물건을 만드는 일. 물건을 구상하고 만드는 일. 손으로 하는 일.'
    },
    {
        id: 'D',
        category: '예능(창의적 의사전달)',
        question: '다양성있고 창의적인 방법으로 정보를 전달. 특정한 예술적 기술(미술, 연극, 음악, 사진 등)을 개발하고 사용함. 새롭고 참신한 의사 전달 방법을 찾아 냄.'
    },
    {
        id: 'E',
        category: '영분별',
        question: '진실과 율, 선과 악을 분간하는 일. 성격을 바르게 파악하는 일. 거짓이나 위선을 꿰뚫어 봄. 삶의 어떤 상황에서 바른 것과 그른 것을 보도록 도와줌.'
    },
    {
        id: 'F',
        category: '권위',
        question: '어려움을 겪고 있는 이들에게 자신감을 주고 강건케 함. 다른 이들이 성숙해지도록 격려함. 행동의 결단이 필요한 사람들을 지원하는 일.'
    },
    {
        id: 'G',
        category: '전도',
        question: '불신자들과 교제할 수 있는 기회를 찾음. 자신의 믿음에 관해 거리낌 없이 효과적으로 대화함. 불신자들과 더불어 영적인 일에 관해 말함. 의사 전달 방법을 찾아 냄.'
    },
    {
        id: 'H',
        category: '믿음',
        question: '하나님이 기도에 응답하여 주실 것을 믿고 다른 사람에게도 그렇게 하도록 격려. 어려운 환경에서도 하나님께서 함께 하심과 그의 도와 주시는 능력을 확신함. 반대에도 불구하고 일을 추진함.'
    },
    {
        id: 'I',
        category: '구제',
        question: '경제적으로 곤란을 겪는 사람이나 후원이 필요한 사업에 후하고 기쁘게 지원. 더 많은 것을 드리기 위하여 자신의 물질을 잘 관리.'
    },
    {
        id: 'J',
        category: '돕는 것',
        question: '다른 사람의 일을 돕기 위하여 후진에서 사역하는 일. 부탁받지 않고도 해야 할 작은 일들을 찾아 함. 일상적이고 재미없는 일일지라도 필요하면 도와줌.'
    },
    {
        id: 'K',
        category: '대접',
        question: '새로운 사람을 만나고 그들이 환영받는 느낌을 받도록 돕는 일. 손님 접대하는 일. 도움이 되고 안전한 환경이 필요한 사람들에게 자신의 집을 제공. 낯설은 환경에서 사람들로 하여금 편안하게 느끼게 만드는 일.'
    },
    {
        id: 'L',
        category: '중보기도(도고)',
        question: '다른 사람들을 위해 끊임없이 기도. 모든 것을 공급하시는 하나님의 능력에 대한 확신. 하나님이 보호하여 주실 것에 대한 확신을 증거함. 기도에 많은 시간을 보냄.'
    },
    {
        id: 'M',
        category: '지식',
        question: '더 잘 이해하고 싶은 제목에 대해 연구하고 조사하는 일. 부탁을 받으면 자신의 지식과 통찰을 다른 사람들과 나눔. 때로는 자연적인 관찰이나 방법으로 얻을 수 없는 정보를 얻음.'
    },
    {
        id: 'N',
        category: '지도력',
        question: '조직의 나가야 할 방향성에 대해 관심이 많음. 다른 사람들에게 바른 목표를 찾도록 동기부여를 하거나 가이드하기를 즐김. 사람이나 자원을 잘 경영함. 다른 사람이 최선의 역할을 다하도록 도와 줌.'
    },
    {
        id: 'O',
        category: '긍휼',
        question: '고통받고 있는 사람들과 마음을 같이 함. 어려운 과정을 겪는 사람들을 참을성있게 사랑으로 지원함. 많은 사람들로부터 도와줄 가치가 없거나 구제불능이라고 여겨지는 사람들을 도움.'
    },
    {
        id: 'P',
        category: '예언',
        question: '다른 사람들의 삶에 변화를 가져오기 위하여 확신을 가지고 말함. 도덕적으로 그릇되었거나 해로운 사건이나 가르침들을 폭로함. 사람들이 그리 탐탁히 여기지 않는 곳에서라도 담대히 진실을 말함.'
    },
    {
        id: 'Q',
        category: '목사(목자)',
        question: '신실하게 일단의 삶들을 장기적으로 도와줌. 전인격적인 면에서 지도해 줌. 다른 사람들이 신자로서 성숙해지는 과정을 참을성있게 그러나 적극적으로 양육함.'
    },
    {
        id: 'R',
        category: '가르침(교사)',
        question: '성경적 진리를 연구하고 이해하며 전하는 일. 적합한 학습 교재를 개발하고 효과적으로 발표하는 일. 다른 이들의 삶에 변화를 가져 오는 고무적 방법으로 말씀을 전함.'
    },
    {
        id: 'S',
        category: '지혜',
        question: '어떤 갈등이나 혼돈 속에서 간단하고도 실질적인 해결책을 찾아냄. 복잡한 인생의 문제를 당한 사람들에게 도움이 되는 조언을 줌. 실제 문제 해결을 위해 구체적인 행동을 취하게끔 다른 사람들을 도움'
    }
];

// 전역 변수
let answers = {};
let formSubmitted = false;

// 페이지 로드 시 실행
document.addEventListener('DOMContentLoaded', function() {
    renderQuestions();
    initializeEventListeners();
    updateProgress();
});

// 질문 렌더링
function renderQuestions() {
    const container = document.getElementById('questionsList');
    let html = '';

    observerQuestions.forEach((question, index) => {
        html += `
            <div class="question-item" data-question-id="${question.id}">
                <div class="question-header">
                    <span class="question-number">${question.id}.</span>
                    <span class="question-category">${question.category}</span>
                </div>
                <div class="question-text">${question.question}</div>
                <div class="answer-options">
                    <label class="answer-option">
                        <input type="radio" name="q${question.id}" value="Y" data-question-id="${question.id}">
                        <span class="option-text">Y (그렇다)</span>
                    </label>
                    <label class="answer-option">
                        <input type="radio" name="q${question.id}" value="S" data-question-id="${question.id}">
                        <span class="option-text">S (어느 정도)</span>
                    </label>
                    <label class="answer-option">
                        <input type="radio" name="q${question.id}" value="N" data-question-id="${question.id}">
                        <span class="option-text">N (아니다)</span>
                    </label>
                    <label class="answer-option">
                        <input type="radio" name="q${question.id}" value="?" data-question-id="${question.id}">
                        <span class="option-text">? (결정할 수 없다)</span>
                    </label>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// 이벤트 리스너 초기화
function initializeEventListeners() {
    // 라디오 버튼 이벤트
    document.addEventListener('change', function(e) {
        if (e.target.type === 'radio') {
            const questionId = e.target.dataset.questionId;
            const value = e.target.value;
            
            answers[questionId] = value;
            updateProgress();
            updateSubmitButton();
        }
    });

    // 폼 제출 이벤트
    document.getElementById('observerTestForm').addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateForm()) {
            calculateResults();
        }
    });

    // 다시 시작 버튼 이벤트
    document.getElementById('restartBtn').addEventListener('click', function() {
        resetForm();
    });
}

// 진행률 업데이트
function updateProgress() {
    const answeredCount = Object.keys(answers).length;
    const totalCount = observerQuestions.length;
    
    document.getElementById('progressCount').textContent = answeredCount;
    document.getElementById('progressFill').style.width = `${(answeredCount / totalCount) * 100}%`;
}

// 제출 버튼 업데이트
function updateSubmitButton() {
    const answeredCount = Object.keys(answers).length;
    const submitBtn = document.getElementById('submitBtn');
    
    if (answeredCount > 0) {
        submitBtn.disabled = false;
        submitBtn.textContent = '결과 확인하기';
    } else {
        submitBtn.disabled = true;
        submitBtn.textContent = '결과 확인하기 (최소 1개 이상 답변 필요)';
    }
}

// 폼 검증
function validateForm() {
    const targetName = document.getElementById('targetName').value.trim();
    const observerName = document.getElementById('observerName').value.trim();
    const relationship = document.getElementById('relationship').value.trim();
    
    if (!targetName) {
        alert('관찰 대상자의 이름을 입력해주세요.');
        return false;
    }
    
    if (!observerName) {
        alert('관찰자의 이름을 입력해주세요.');
        return false;
    }
    
    if (!relationship) {
        alert('관찰 대상자와의 관계를 입력해주세요.');
        return false;
    }
    
    return true;
}

// 결과 계산
function calculateResults() {
    const scores = {};
    
    // 각 은사별 점수 계산 (Y=2점, S=1점, N/?=0점)
    observerQuestions.forEach(question => {
        const answer = answers[question.id];
        if (answer === 'Y') {
            scores[question.category] = (scores[question.category] || 0) + 2;
        } else if (answer === 'S') {
            scores[question.category] = (scores[question.category] || 0) + 1;
        }
    });
    
    // 점수순으로 정렬
    const sortedScores = Object.entries(scores)
        .sort(([,a], [,b]) => b - a)
        .map(([category, score]) => ({ category, score }));
    
    displayResults(sortedScores);
    sendToGoogleSheets(sortedScores);
}

// 결과 표시
function displayResults(sortedScores) {
    const container = document.getElementById('resultsContent');
    const targetName = document.getElementById('targetName').value;
    
    let html = `
        <div class="result-summary">
            <h3>${targetName}님의 은사 진단 결과</h3>
            <p class="result-description">관찰자: ${document.getElementById('observerName').value}</p>
            <p class="result-description">관계: ${document.getElementById('relationship').value}</p>
        </div>
        
        <div class="top-gifts">
            <h4>상위 3개 은사</h4>
            <div class="gift-list">
    `;
    
    // 상위 3개 은사 표시
    sortedScores.slice(0, 3).forEach((gift, index) => {
        const percentage = Math.round((gift.score / (observerQuestions.length * 2)) * 100);
        html += `
            <div class="gift-item">
                <div class="gift-rank">${index + 1}</div>
                <div class="gift-info">
                    <div class="gift-name">${gift.category}</div>
                    <div class="gift-score">${gift.score}점 (${percentage}%)</div>
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
        
        <div class="all-gifts">
            <h4>전체 은사 점수</h4>
            <div class="gift-chart">
    `;
    
    // 전체 은사 점수 표시
    sortedScores.forEach(gift => {
        const percentage = Math.round((gift.score / (observerQuestions.length * 2)) * 100);
        html += `
            <div class="gift-bar">
                <div class="gift-label">${gift.category}</div>
                <div class="gift-bar-container">
                    <div class="gift-bar-fill" style="width: ${percentage}%"></div>
                    <span class="gift-bar-text">${gift.score}점</span>
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    container.innerHTML = html;
    
    // 결과 섹션 표시
    document.getElementById('results').classList.remove('hidden');
    document.getElementById('observerTestForm').classList.add('hidden');
    
    // 페이지 상단으로 스크롤
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 구글 스프레드시트로 데이터 전송
async function sendToGoogleSheets(sortedScores) {
    const targetName = document.getElementById('targetName').value;
    const observerName = document.getElementById('observerName').value;
    const relationship = document.getElementById('relationship').value;
    const observerPhone = document.getElementById('observerPhone').value;
    const question1 = document.getElementById('question1').value;
    const question2 = document.getElementById('question2').value;
    
    // 상위 3개 은사
    const topGifts = sortedScores.slice(0, 3).map(gift => gift.category).join(', ');
    
    // 모든 답변을 문자열로 변환
    const allAnswers = observerQuestions.map(q => {
        const answer = answers[q.id] || '';
        return `${q.id}:${answer}`;
    }).join(';');
    
    // 구글 스프레드시트에 결과 저장
    const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwp_1zueHS3sy5yAHCpLRsCZ3h8NvN-bNxR8FkZkvGskbphL9TKTvX5cHddIzv6eNGNYg/exec';
    
    console.log('관찰 진단서 구글 스프레드시트로 데이터 전송 시작');
    console.log('관찰 대상자:', targetName);
    console.log('관찰자:', observerName);
    console.log('관계:', relationship);
    console.log('관찰자 전화번호:', observerPhone);
    console.log('상위 3개 은사:', sortedScores.slice(0, 3).map(g => g.category));
    console.log('추가질문1:', question1);
    console.log('추가질문2:', question2);
    console.log('관계:', relationship);
    
    // URL 파라미터로 데이터 전송 (GET 요청) - 기존 은사 발견 테스트와 동일한 구조
    const params = new URLSearchParams({
        userName: `${targetName} (관찰대상자: ${observerName})`, // 관찰 대상자와 관찰자 정보를 이름에 포함
        userPhone: observerPhone || '', // 관찰자 전화번호
        gift1: sortedScores[0] ? `${sortedScores[0].category}(${sortedScores[0].score}점)` : '',
        gift2: sortedScores[1] ? `${sortedScores[1].category}(${sortedScores[1].score}점)` : '',
        gift3: sortedScores[2] ? `${sortedScores[2].category}(${sortedScores[2].score}점)` : '',
        // 추가 정보를 위한 파라미터 (구글 Apps Script에서 처리)
        additionalInfo: `관계: ${relationship} | 추가질문1: ${question1} | 추가질문2: ${question2}`
    });
    
    const urlWithParams = `${GOOGLE_SHEETS_URL}?${params.toString()}`;
    
    console.log('전송할 URL:', urlWithParams);
    console.log('전송할 파라미터:', params.toString());
    console.log('GOOGLE_SHEETS_URL 확인:', GOOGLE_SHEETS_URL);
    console.log('additionalInfo 파라미터 확인:', params.get('additionalInfo'));
    
    // 실제 URL이 올바른지 확인
    console.log('전체 URL 길이:', urlWithParams.length);
    console.log('URL이 너무 긴지 확인:', urlWithParams.length > 2000 ? 'URL이 너무 깁니다!' : 'URL 길이 OK');
    
    fetch(urlWithParams, {
        method: 'GET',
        mode: 'no-cors'
    })
    .then((response) => {
        console.log('응답 상태:', response.status);
        console.log('응답 타입:', response.type);
        console.log('관찰 진단서 결과가 구글 스프레드시트에 저장되었습니다.');
        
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
        successMessage.textContent = '관찰 진단서 결과가 구글 스프레드시트에 저장되었습니다!';
        document.body.appendChild(successMessage);
        
        // 3초 후 메시지 제거
        setTimeout(() => {
            if (successMessage.parentNode) {
                successMessage.parentNode.removeChild(successMessage);
            }
        }, 3000);
    })
    .catch(error => {
        console.error('관찰 진단서 구글 스프레드시트 저장 중 오류:', error);
        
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
        errorMessage.textContent = '관찰 진단서 구글 스프레드시트 저장에 실패했습니다.';
        document.body.appendChild(errorMessage);
        
        // 3초 후 메시지 제거
        setTimeout(() => {
            if (errorMessage.parentNode) {
                errorMessage.parentNode.removeChild(errorMessage);
            }
        }, 3000);
    });
}

// 폼 초기화
function resetForm() {
    // 답변 초기화
    answers = {};
    
    // 라디오 버튼 초기화
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    
    // 텍스트 입력 초기화
    document.getElementById('targetName').value = '';
    document.getElementById('observerName').value = '';
    document.getElementById('relationship').value = '';
    document.getElementById('observerPhone').value = '';
    document.getElementById('question1').value = '';
    document.getElementById('question2').value = '';
    
    // 진행률 초기화
    updateProgress();
    updateSubmitButton();
    
    // 결과 섹션 숨기기
    document.getElementById('results').classList.add('hidden');
    document.getElementById('observerTestForm').classList.remove('hidden');
    
    // 페이지 상단으로 스크롤
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
