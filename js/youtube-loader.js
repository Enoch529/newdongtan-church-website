// DOM 요소 초기화 함수
function initializeDOMElements() {
  const sermonGrid = document.getElementById('sermon-grid');
  const praiseGrid = document.getElementById('praise-grid');
  const projectGrid = document.getElementById('project-grid');
  
  if (!sermonGrid || !praiseGrid || !projectGrid) {
    console.error('필수 DOM 요소를 찾을 수 없습니다:', {
      sermonGrid: !!sermonGrid,
      praiseGrid: !!praiseGrid,
      projectGrid: !!projectGrid
    });
    return false;
  }
  return true;
}

// DOM이 완전히 로드되었는지 확인하는 함수
function isDOMReady() {
  return document.readyState === 'complete' || document.readyState === 'interactive';
}

// 유튜브 영상 데이터를 로드하고 화면에 표시하는 함수
async function loadYouTubeVideos() {
  try {
    // DOM 요소 초기화 확인
    if (!initializeDOMElements()) {
      console.error('DOM 요소 초기화 실패');
      return;
    }

    // JSON 파일에서 영상 데이터 로드
    const response = await fetch('../data/youtube_videos.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log('전체 데이터:', data);
    
    // 설교 영상 그리드 업데이트
    if (data.sermon && data.sermon.videos && data.sermon.videos.length > 0) {
      console.log('설교 영상 개수:', data.sermon.videos.length);
      updateVideoGrid('sermon-grid', data.sermon.videos);
    }
    
    // 찬양 영상 그리드 업데이트
    if (data.praise && data.praise.videos) {
      updateVideoGrid('praise-grid', data.praise.videos);
    }
    
    // 프로젝트 영상 그리드 업데이트
    if (data.project && data.project.videos) {
      updateVideoGrid('project-grid', data.project.videos);
    }
  } catch (error) {
    console.error('유튜브 영상 데이터를 로드하는 중 오류가 발생했습니다:', error);
  }
}

// 영상 ID 추출 함수
function extractVideoId(videoId) {
  if (!videoId) {
    console.error('비어있는 영상 ID');
    return null;
  }
  
  // 이미 ID만 있는 경우 (youtube.com이 포함되지 않은 경우)
  if (!videoId.includes('youtube.com')) {
    return videoId;
  }
  
  // URL에서 ID 추출
  let extractedId = null;
  
  try {
    if (videoId.includes('/live/')) {
      const parts = videoId.split('/live/');
      if (parts.length > 1) {
        extractedId = parts[1].split('?')[0];
      }
    } else if (videoId.includes('v=')) {
      const parts = videoId.split('v=');
      if (parts.length > 1) {
        extractedId = parts[1].split('&')[0];
      }
    }
  } catch (error) {
    console.error('ID 추출 중 오류 발생:', error);
    return null;
  }
  
  return extractedId;
}

// 영상 그리드 업데이트
function updateVideoGrid(gridId, videoIds) {
  const grid = document.getElementById(gridId);
  if (!grid) {
    console.error(`Grid element with id '${gridId}' not found`);
    return;
  }
  
  // 그리드 내용 초기화
  grid.innerHTML = '';
  
  // 최대 9개의 영상만 표시
  const videosToShow = videoIds.slice(0, 9);
  
  // 각 영상 ID에 대해 썸네일 생성
  videosToShow.forEach((videoId) => {
    const videoIdToUse = videoId.includes('youtube.com') ? extractVideoId(videoId) : videoId;
    
    if (!videoIdToUse) {
      console.error('유효하지 않은 영상 ID:', videoId);
      return;
    }

    const videoItem = document.createElement('div');
    videoItem.className = 'video-item';
    videoItem.onclick = () => openVideoModal(videoIdToUse);
    
    const thumbnailUrl = `https://img.youtube.com/vi/${videoIdToUse}/maxresdefault.jpg`;
    
    videoItem.innerHTML = `
      <img src="${thumbnailUrl}" 
           alt="영상 썸네일" 
           class="video-thumbnail" 
           onerror="this.src='https://img.youtube.com/vi/${videoIdToUse}/hqdefault.jpg'">
      <div class="video-overlay"></div>
    `;
    
    grid.appendChild(videoItem);
  });
}

// 페이지 로드 시 영상 데이터 로드
window.addEventListener('load', function() {
  console.log('페이지 로드 완료, 영상 로딩 시작');
  loadYouTubeVideos();
}); 