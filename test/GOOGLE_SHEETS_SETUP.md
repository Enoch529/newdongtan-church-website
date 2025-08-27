# Google Apps Script 설정 가이드

## 1. Google Apps Script 코드

다음 코드를 Google Apps Script에 복사하여 붙여넣으세요:

```javascript
function doGet(e) {
  try {
    // 스프레드시트 ID (여기에 본인의 스프레드시트 ID를 입력하세요)
    const spreadsheetId = '1hQK3NrR83SzJULDhqsiaGE8OHTF-7f30WMseLRQQw60';
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = spreadsheet.getActiveSheet();
    
    // URL 파라미터에서 데이터 추출
    const params = e.parameter;
    const userName = params.userName || '';
    const userPhone = params.userPhone || ''; // 전화번호 파라미터 추가
    const gift1 = params.gift1 || '';
    const gift2 = params.gift2 || '';
    const gift3 = params.gift3 || '';
    
    // 현재 날짜/시간
    const timestamp = new Date();
    const dateStr = Utilities.formatDate(timestamp, 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
    
    // 스프레드시트에 데이터 추가
    const rowData = [
      dateStr,        // A열: 날짜
      userName,       // B열: 이름
      userPhone,      // C열: 전화번호 (새로 추가)
      gift1,          // D열: 1은사
      gift2,          // E열: 2은사
      gift3           // F열: 3은사
    ];
    
    sheet.appendRow(rowData);
    
    // 성공 응답
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: '데이터가 성공적으로 저장되었습니다.',
        timestamp: dateStr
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

스프레드시트의 첫 번째 행을 다음과 같이 설정하세요:

| A열 | B열 | C열 | D열 | E열 | F열 |
|-----|-----|-----|-----|-----|-----|
| 날짜 | 이름 | 전화번호 | 1은사 | 2은사 | 3은사 |

## 3. 배포 설정

1. **새 배포** 버튼 클릭
2. **설명**에 "은사발견테스트 v1.1" 입력
3. **실행 대상**: "나" 선택
4. **액세스 권한**: "모든 사용자" 선택
5. **배포** 버튼 클릭

## 4. 새 웹앱 URL 확인

배포 후 제공되는 새 웹앱 URL을 복사하여 `script.js`의 `GOOGLE_SHEETS_URL` 상수를 업데이트하세요.

## 5. 테스트

1. 은사발견테스트 페이지에서 이름과 전화번호를 입력
2. 테스트 완료 후 구글 스프레드시트에서 데이터 확인
3. 전화번호가 C열에 정상적으로 저장되는지 확인

## 주의사항

- 전화번호는 선택사항이므로 빈 값이 전송될 수 있습니다
- 전화번호가 입력되지 않은 경우 C열에 빈 셀로 저장됩니다
- 스프레드시트의 C열이 전화번호용으로 설정되어 있는지 확인하세요 