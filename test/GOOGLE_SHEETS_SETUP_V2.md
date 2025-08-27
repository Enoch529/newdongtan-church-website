# Google Apps Script 설정 가이드 (v2.0)

## 1. Google Apps Script 코드 (업데이트됨)

다음 코드를 Google Apps Script에 복사하여 붙여넣으세요:

```javascript
function doGet(e) {
  try {
    // 스프레드시트 ID (여기에 본인의 스프레드시트 ID를 입력하세요)
    const spreadsheetId = '1hQK3NrR83SzJULDhqsiaGE8OHTF-7f30WMseLRQQw60';
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    
    // URL 파라미터에서 데이터 추출
    const params = e.parameter;
    const testType = params.testType || 'self'; // 기본값은 자가진단
    
    // 현재 날짜/시간
    const timestamp = new Date();
    const dateStr = Utilities.formatDate(timestamp, 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
    
    if (testType === 'observer') {
      // 관찰 진단서 데이터 처리 (시트2)
      const sheet = spreadsheet.getSheetByName('시트2') || spreadsheet.getSheets()[1]; // 시트2 사용
      
      const targetName = params.targetName || '';
      const observerName = params.observerName || '';
      const relationship = params.relationship || '';
      const observerPhone = params.observerPhone || '';
      const gift1 = params.gift1 || '';
      const gift2 = params.gift2 || '';
      const gift3 = params.gift3 || '';
      const allAnswers = params.allAnswers || '';
      const question1 = params.question1 || '';
      const question2 = params.question2 || '';
      
      // 관찰 진단서 데이터를 시트2에 추가
      const rowData = [
        dateStr,        // A열: 날짜
        targetName,     // B열: 관찰 대상자 이름
        observerName,   // C열: 관찰자 이름
        relationship,   // D열: 관계
        observerPhone,  // E열: 관찰자 전화번호
        gift1,          // F열: 1은사
        gift2,          // G열: 2은사
        gift3,          // H열: 3은사
        allAnswers,     // I열: 모든 답변
        question1,      // J열: 추가질문1
        question2       // K열: 추가질문2
      ];
      
      sheet.appendRow(rowData);
      
    } else {
      // 자가진단 데이터 처리 (시트1)
      const sheet = spreadsheet.getSheetByName('시트1') || spreadsheet.getSheets()[0]; // 시트1 사용
      
      const userName = params.userName || '';
      const userPhone = params.userPhone || '';
      const gift1 = params.gift1 || '';
      const gift2 = params.gift2 || '';
      const gift3 = params.gift3 || '';
      
      // 자가진단 데이터를 시트1에 추가
      const rowData = [
        dateStr,        // A열: 날짜
        userName,       // B열: 이름
        userPhone,      // C열: 전화번호
        gift1,          // D열: 1은사
        gift2,          // E열: 2은사
        gift3           // F열: 3은사
      ];
      
      sheet.appendRow(rowData);
    }
    
    // 성공 응답
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: '데이터가 성공적으로 저장되었습니다.',
        timestamp: dateStr,
        testType: testType
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // 오류 응답
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString(),
        message: '데이터 저장 중 오류가 발생했습니다.'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  // POST 요청도 GET 요청과 동일하게 처리
  return doGet(e);
}
```

## 2. 스프레드시트 헤더 설정

### 시트1 (자가진단 데이터)
| A열 | B열 | C열 | D열 | E열 | F열 |
|-----|-----|-----|-----|-----|-----|
| 날짜 | 이름 | 전화번호 | 1은사 | 2은사 | 3은사 |

### 시트2 (관찰 진단서 데이터)
| A열 | B열 | C열 | D열 | E열 | F열 | G열 | H열 | I열 | J열 | K열 |
|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| 날짜 | 관찰대상자 | 관찰자 | 관계 | 관찰자전화번호 | 1은사 | 2은사 | 3은사 | 모든답변 | 추가질문1 | 추가질문2 |

## 3. 배포 설정

1. **새 배포** 버튼 클릭
2. **설명**에 "은사발견테스트 v2.0" 입력
3. **실행 대상**: "나" 선택
4. **액세스 권한**: "모든 사용자" 선택
5. **배포** 버튼 클릭

## 4. 새 웹앱 URL 확인

배포 후 제공되는 새 웹앱 URL을 복사하여 다음 파일들의 `GOOGLE_SHEETS_URL` 상수를 업데이트하세요:
- `script.js` (자가진단)
- `observer-script.js` (관찰 진단서)

## 5. 테스트

### 자가진단 테스트
1. 은사발견테스트 페이지에서 이름과 전화번호를 입력
2. 테스트 완료 후 구글 스프레드시트 시트1에서 데이터 확인

### 관찰 진단서 테스트
1. 관찰 진단서 페이지에서 관찰 대상자, 관찰자, 관계 정보 입력
2. 테스트 완료 후 구글 스프레드시트 시트2에서 데이터 확인

## 주의사항

- 시트1과 시트2가 모두 존재하는지 확인하세요
- 시트 이름이 "시트1", "시트2"가 아닌 경우 Apps Script 코드에서 시트 이름을 수정하세요
- 전화번호는 선택사항이므로 빈 값이 전송될 수 있습니다
- 모든 답변은 세미콜론(;)으로 구분된 형태로 저장됩니다
- 추가 질문은 주관식 답변이 그대로 저장됩니다
