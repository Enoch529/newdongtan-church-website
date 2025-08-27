/* script.js */

// 로고 텍스트 설정 함수
function setLogoText() {
    const logoElement = document.querySelector('.logo h1 a');
    if (logoElement) {
        logoElement.textContent = "신동탄지구촌교회";
        // 현재 페이지의 경로를 확인하여 적절한 상대 경로 설정
        const isHymnPlayer = window.location.pathname.includes('/hymn-player/');
        logoElement.href = isHymnPlayer ? "../index.html" : "index.html";
    }
}

// 메뉴 구성을 위한 설정
const menuConfig = {
    menuItems: [
        {
            text: "교회안내",
            link: "about.html",
            dropdown: [
                { text: "교회비전", link: "about.html#vision" },
                { text: "담임목사 소개", link: "about.html#pastor" },
                { text: "예배시간 안내", link: "about.html#worship" },
                { text: "오시는 길", link: "about.html#location" },
                { text: "섬기는 사람들", link: "people.html" },
                { text: "교회 사진", link: "https://www.instagram.com/newdongtangmc" }
            ]
        },
        { text: "교육훈련과정", link: "education.html" },
        { text: "다음세대", link: "nextgen.html" },
        { text: "Worship", link: "worship.html" },
        {
            text: "Service",
            link: "service.html",
            dropdown: [
                { text: "주보", link: "news.html" },
                { text: "헌금안내", link: "service.html#offering" },
                { text: "기부금 영수증", link: "service.html#donation" },
                { text: "찬송가 악보", link: "hymn-player/index.html" }
            ]
        }
    ]
};

// 메뉴 동적 생성 함수
function initializeMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    // 현재 페이지가 hymn-player인지 확인
    const isHymnPlayer = window.location.pathname.includes('/hymn-player/');
    const basePath = isHymnPlayer ? '../' : '';
    
    // 메뉴 구성
    const menuHTML = menuConfig.menuItems.map(item => {
        let dropdownHTML = "";
        if (item.dropdown && item.dropdown.length) {
            dropdownHTML = `
                <div class="dropdown-menu">
                    ${item.dropdown.map(subItem => {
                        const classAttr = subItem.class ? `class="${subItem.class}"` : '';
                        const href = subItem.link.startsWith('http') ? subItem.link : basePath + subItem.link;
                        return `<a href="${href}" ${classAttr}>${subItem.text}</a>`;
                    }).join('')}
                </div>`;
        }
        const href = item.link.startsWith('http') ? item.link : basePath + item.link;
        return `<li><a href="${href}">${item.text}</a>${dropdownHTML}</li>`;
    }).join('');
    
    navLinks.innerHTML = menuHTML;
}

// 모바일 메뉴 토글 생성 함수
function createMobileMenu() {
    const nav = document.querySelector('.main-nav');
    if (!nav) return;

    // 햄버거 버튼 찾기
    const mobileButton = nav.querySelector('.mobile-menu-btn');
    if (!mobileButton) return;

    // 햄버거 버튼 클릭 시 메뉴 토글
    mobileButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks) return;
        
        const isOpen = nav.classList.contains('mobile-menu-open');
        
        if (isOpen) {
            // 메뉴 닫기
            nav.classList.remove('mobile-menu-open');
            document.body.classList.remove('mobile-menu-open');
            document.body.style.overflow = '';
            navLinks.style.display = 'none';
            
            // 오버레이 숨기기
            const overlay = document.querySelector('.mobile-menu-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
                overlay.style.visibility = 'hidden';
            }
        } else {
            // 메뉴 열기
            nav.classList.add('mobile-menu-open');
            document.body.classList.add('mobile-menu-open');
            document.body.style.overflow = 'hidden';
            navLinks.style.display = 'flex';
            
            // 오버레이 표시
            const overlay = document.querySelector('.mobile-menu-overlay');
            if (overlay) {
                overlay.style.opacity = '1';
                overlay.style.visibility = 'visible';
            }
        }
    });

    // 드롭다운 메뉴 이벤트 처리
    const menuItems = nav.querySelectorAll('.nav-links > li');
    menuItems.forEach(item => {
        const link = item.querySelector('a');
        const dropdown = item.querySelector('.dropdown-menu');
        
        if (dropdown && link) {
            link.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // 다른 드롭다운 닫기
                    menuItems.forEach(other => {
                        if (other !== item) {
                            const otherDropdown = other.querySelector('.dropdown-menu');
                            if (otherDropdown) {
                                otherDropdown.style.display = 'none';
                            }
                        }
                    });
                    
                    // 현재 드롭다운 토글
                    if (dropdown.style.display === 'block') {
                        dropdown.style.display = 'none';
                    } else {
                        dropdown.style.display = 'block';
                    }
                }
            });
        }
    });

    // 오버레이 클릭 시 닫기
    const overlay = document.querySelector('.mobile-menu-overlay');
    if (overlay) {
        overlay.addEventListener('click', function() {
            nav.classList.remove('mobile-menu-open');
            document.body.classList.remove('mobile-menu-open');
            document.body.style.overflow = '';
            
            const navLinks = document.querySelector('.nav-links');
            if (navLinks) {
                navLinks.style.display = 'none';
            }
            
            overlay.style.opacity = '0';
            overlay.style.visibility = 'hidden';
        });
    }

    // 외부 클릭 시 닫기
    document.addEventListener('click', function(e) {
        if (nav.classList.contains('mobile-menu-open')) {
            const isInside = nav.contains(e.target) || mobileButton.contains(e.target);
            if (!isInside) {
                nav.classList.remove('mobile-menu-open');
                document.body.classList.remove('mobile-menu-open');
                document.body.style.overflow = '';
                
                const navLinks = document.querySelector('.nav-links');
                if (navLinks) {
                    navLinks.style.display = 'none';
                }
                
                const overlay = document.querySelector('.mobile-menu-overlay');
                if (overlay) {
                    overlay.style.opacity = '0';
                    overlay.style.visibility = 'hidden';
                }
            }
        }
    });
}

// 화면 크기에 따라 메뉴 표시 설정
function updateMenuByScreenSize() {
    const nav = document.querySelector('.main-nav');
    const navLinks = document.querySelector('.nav-links');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    
    if (!nav || !navLinks) return;
    
    if (window.innerWidth <= 768) {
        if (mobileBtn) mobileBtn.style.display = 'block';
        navLinks.style.display = 'none';
        nav.classList.remove('mobile-menu-open');
        document.body.classList.remove('mobile-menu-open');
        document.body.style.overflow = '';
    } else {
        if (mobileBtn) mobileBtn.style.display = 'none';
        navLinks.style.display = 'flex';
        nav.classList.remove('mobile-menu-open');
        document.body.classList.remove('mobile-menu-open');
        document.body.style.overflow = '';
    }
}

// 스크롤 시 헤더 스타일
function handleScroll() {
    const header = document.querySelector('header');
    if (!header) return;
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// 스무스 스크롤 (필요시)
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href').substring(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// 아코디언 (서비스 페이지 등에서 사용)
function initializeAccordion() {
    const collapsibles = document.querySelectorAll('.collapsible');
    collapsibles.forEach(col => {
        col.addEventListener('click', () => {
            col.classList.toggle('active');
            const content = col.nextElementSibling;
            if (content) {
                content.classList.toggle('show');
            }
        });
    });

    // URL 해시 (#offering) 등이 있을 때 자동 열기
    if (window.location.hash === '#offering') {
        const off = document.querySelector('#offering .collapsible');
        if (off) off.click();
    }
}

// 계좌번호 복사 예시
function copyAccount(button) {
    try {
        const accountSpan = button.previousElementSibling;
        const accountNumber = accountSpan.textContent;

        const textarea = document.createElement('textarea');
        textarea.value = accountNumber;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);

        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);

        button.textContent = '복사완료!';
        button.classList.add('copied');
        setTimeout(() => {
            button.textContent = 'copy';
            button.classList.remove('copied');
        }, 2000);
    } catch (err) {
        alert('복사 실패: 직접 복사해주세요.');
        console.error(err);
    }
}

// 쿠키 설정 함수
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

// 쿠키 가져오기 함수
function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

// 뉴스레터 이미지 로드 함수
function loadNewsletterImages() {
    const newsContainer = document.getElementById('newsContainer');
    if (!newsContainer) return;

    const images = [
        { src: '/newslatter/2505031.png', alt: '뉴스레터 2024년 5월 3일 1면' },
        { src: '/newslatter/2505032.png', alt: '뉴스레터 2024년 5월 3일 2면' }
    ];

    images.forEach(image => {
        const newsItem = document.createElement('div');
        newsItem.className = 'news-item';
        
        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.alt;
        img.className = 'news-image';
        
        newsItem.appendChild(img);
        newsContainer.appendChild(newsItem);
    });
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    // 모바일 메뉴 버튼 생성
    const nav = document.querySelector('.main-nav');
    if (nav && !nav.querySelector('.mobile-menu-btn')) {
        const mobileBtn = document.createElement('button');
        mobileBtn.className = 'mobile-menu-btn';
        mobileBtn.innerHTML = '☰';
        nav.appendChild(mobileBtn);
    }
    
    // 로고 텍스트 설정
    setLogoText();
    
    // 메뉴 초기화
    initializeMenu();
    
    // 모바일 메뉴 생성
    createMobileMenu();
    
    // 화면 크기에 따라 메뉴 표시 설정
    updateMenuByScreenSize();
    
    // 스크롤 이벤트
    window.addEventListener('scroll', handleScroll);
    
    // 아코디언 (Service 등)
    initializeAccordion();

    // 뉴스레터 이미지 로드
    loadNewsletterImages();
});

// 페이지 표시 이벤트 (브라우저 캐시에서 불러온 경우에도 실행)
window.addEventListener('pageshow', function(event) {
    updateMenuByScreenSize();
});

// 페이지 완전 로드 후 추가 안전장치
window.addEventListener('load', function() {
    setTimeout(() => {
        updateMenuByScreenSize();
    }, 300);
});

// 화면 크기 변경 시 메뉴 업데이트
window.addEventListener('resize', updateMenuByScreenSize); 