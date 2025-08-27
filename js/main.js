// 팝업 관련 변수
let isPopupEnabled = false;  // 팝업 비활성화
let popupShown = false;

// 장소예약 기능 제어 변수
let isLocationReservationEnabled = false; // false로 설정하면 장소예약 기능이 비활성화됩니다

// 예약 기능 비활성화
const isReservationEnabled = false;

// 팝업 표시 여부를 제어하는 함수
function setPopupVisibility(show) {
    isPopupEnabled = show;
    if (!show) {
        const popupOverlay = document.getElementById('popupOverlay');
        if (popupOverlay) {
            popupOverlay.style.display = 'none';
        }
    }
}

// 팝업 표시 함수
function showPopup() {
    if (!isPopupEnabled || popupShown) return;  // 팝업이 비활성화되었거나 이미 표시된 경우 리턴
    
    const popupOverlay = document.getElementById('popupOverlay');
    if (popupOverlay) {
        popupOverlay.style.display = 'flex';
        popupShown = true;
    }
}

// 팝업 닫기 함수
function closePopup() {
    const popupOverlay = document.getElementById('popupOverlay');
    if (popupOverlay) {
        popupOverlay.style.display = 'none';
        popupShown = true;
    }
}

// 오늘 하루 보지 않기 함수
function dontShowToday() {
    const today = new Date();
    const dateString = today.toDateString();
    localStorage.setItem('popupDontShow', dateString);
    closePopup();
}

// 장소예약 기능 제어 함수
function setLocationReservationEnabled(enabled) {
    isLocationReservationEnabled = enabled;
    updateLocationReservationButtons();
}

// 장소예약 버튼 업데이트 함수
function updateLocationReservationButtons() {
    console.log("장소예약 버튼 업데이트 함수 실행, 활성화 상태:", isLocationReservationEnabled);
    
    // 클래스로 장소예약 버튼 선택
    const reservationButtons = document.querySelectorAll('.reservation-button');
    console.log("클래스로 찾은 장소예약 버튼 수:", reservationButtons.length);
    
    // 모든 버튼 처리
    reservationButtons.forEach(button => {
        // 모든 버튼에 동일한 클릭 이벤트 추가
        button.style.cursor = "pointer";
        button.style.opacity = "1";
        button.title = "장소예약";
        
        // 클릭 이벤트 추가
        button.onclick = function(e) {
            e.preventDefault();
            alert("장소예약 기능이 준비중입니다.");
            return false;
        };
    });
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOMContentLoaded 이벤트 발생");
    
    // 팝업 표시 여부 확인
    const today = new Date();
    const dateString = today.toDateString();
    const lastDontShow = localStorage.getItem('popupDontShow');
    
    if (lastDontShow !== dateString && isPopupEnabled) {
        showPopup();
    }
    
    // 장소예약 기능 비활성화
    setLocationReservationEnabled(false);
    
    // 페이지 로드 후 1초 후에 다시 한번 확인 (동적으로 추가된 요소를 위해)
    setTimeout(updateLocationReservationButtons, 1000);
}); 