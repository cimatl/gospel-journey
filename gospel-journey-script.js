// Global state
let userData = {};
let currentPhase = 'intro';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    updateProgress();
    populateComparisonGrid();
    updateJourneySummary();
});

// Phase Navigation
function showPhase(phase) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(phase);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update nav tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    const activeTab = document.querySelector(`.nav-tab[data-phase="${phase}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    currentPhase = phase;
    updateProgress();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Progress Bar
function updateProgress() {
    const phases = ['intro', 'locate', 'interrogate', 'map', 'form'];
    const currentIndex = phases.indexOf(currentPhase);
    const progress = ((currentIndex + 1) / phases.length) * 100;
    
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        progressBar.style.width = progress + '%';
    }
}

// Location Selection
function selectLocation(element) {
    // Remove previous selection
    document.querySelectorAll('.map-location').forEach(loc => {
        loc.classList.remove('selected');
    });
    
    // Add selection to clicked element
    element.classList.add('selected');
    
    // Save selection
    const location = element.getAttribute('data-location');
    saveUserData('currentLocation', location);
}

// Collapsible Sections
function toggleCollapsible(header) {
    const collapsible = header.parentElement;
    collapsible.classList.toggle('open');
}

// Gospel Card Expansion
function expandCard(card) {
    card.classList.toggle('expanded');
}

// Data Management
function saveUserData(key, value) {
    userData[key] = value;
    localStorage.setItem('gospelJourneyData', JSON.stringify(userData));
    updateJourneySummary();
}

function loadUserData() {
    const saved = localStorage.getItem('gospelJourneyData');
    if (saved) {
        userData = JSON.parse(saved);
        
        // Restore input values
        Object.keys(userData).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                if (element.type === 'checkbox') {
                    element.checked = userData[key];
                } else if (element.type === 'radio') {
                    const radio = document.querySelector(`input[name="${element.name}"][value="${userData[key]}"]`);
                    if (radio) radio.checked = true;
                } else {
                    element.value = userData[key];
                }
            }
        });
    }
}

function resetJourney() {
    if (confirm('정말로 처음부터 다시 시작하시겠습니까? 모든 입력 내용이 삭제됩니다.')) {
        localStorage.removeItem('gospelJourneyData');
        userData = {};
        location.reload();
    }
}

// Journey Summary
function updateJourneySummary() {
    const summaryElement = document.getElementById('journeySummary');
    if (!summaryElement) return;
    
    const step1 = userData.step1Location || '[아직 입력하지 않음]';
    const step2 = userData.step2Samaria || '[아직 입력하지 않음]';
    const step3 = userData.step3Jerusalem || '[아직 입력하지 않음]';
    const step4 = userData.step4EndsEarth || '[아직 입력하지 않음]';
    
    summaryElement.innerHTML = `
        <div style="font-size: 1.3em; line-height: 2;">
            <p><strong>나의 갈릴리:</strong> ${step1}</p>
            <p><strong>나의 여정:</strong> ${step2}</p>
            <p><strong>나의 예루살렘:</strong> ${step3}</p>
            <p><strong>나의 땅 끝:</strong> ${step4}</p>
        </div>
    `;
}

// Comparison Grid Population
function populateComparisonGrid() {
    const grid = document.getElementById('comparisonGrid');
    if (!grid) return;
    
    const comparisons = [
        {
            title: '제자 부름',
            gospels: {
                mark: {
                    verse: '마가복음 1:17-18',
                    text: '"나를 따라오라... 곧 그물을 버려 두고 따르니라"',
                    key: '즉각적 순종'
                },
                matthew: {
                    verse: '마태복음 10:1-2',
                    text: '"열두 제자를 부르사..."',
                    key: '조직화된 12제자'
                },
                luke: {
                    verse: '누가복음 5:10-11',
                    text: '"이제 후로는 네가 사람을 취하리라"',
                    key: '급진적 포기'
                },
                john: {
                    verse: '요한복음 1:39',
                    text: '"와서 보라"',
                    key: '초대와 증언'
                }
            }
        },
        {
            title: '십자가',
            gospels: {
                mark: {
                    verse: '마가복음 15:34',
                    text: '"나의 하나님, 어찌하여 나를 버리셨나이까"',
                    key: '버림받음의 절규'
                },
                matthew: {
                    verse: '마태복음 27:51-52',
                    text: '"땅이 진동하며 바위가 터지고"',
                    key: '우주적 격변'
                },
                luke: {
                    verse: '누가복음 23:43',
                    text: '"오늘 네가 나와 함께 낙원에"',
                    key: '즉각적 구원'
                },
                john: {
                    verse: '요한복음 19:30',
                    text: '"다 이루었다"',
                    key: '완성 선언'
                }
            }
        }
    ];
    
    grid.innerHTML = comparisons.map(comp => `
        <div class="collapsible">
            <div class="collapsible-header" onclick="toggleCollapsible(this)">
                <span>${comp.title}</span>
                <span class="collapsible-icon">▼</span>
            </div>
            <div class="collapsible-content">
                <div class="gospel-comparison">
                    ${Object.keys(comp.gospels).map(gospel => `
                        <div class="gospel-card ${gospel}">
                            <div class="gospel-name">${getGospelName(gospel)}</div>
                            <div class="verse-box ${gospel}">
                                <div class="verse-reference">${comp.gospels[gospel].verse}</div>
                                <div class="verse-text">${comp.gospels[gospel].text}</div>
                            </div>
                            <p><strong>핵심:</strong> ${comp.gospels[gospel].key}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

function getGospelName(gospel) {
    const names = {
        mark: '마가',
        matthew: '마태',
        luke: '누가',
        john: '요한'
    };
    return names[gospel] || gospel;
}

// Export Journey
function exportJourney() {
    const content = `
나의 복음서 여정
Generated: ${new Date().toLocaleDateString('ko-KR')}

===================
STEP 1: 나의 갈릴리
===================
${userData.step1Location || '[아직 입력하지 않음]'}

선택한 복음서: ${userData.step1Gospel || '[선택하지 않음]'}
버려야 할 것: ${userData.step1Leave || '[아직 입력하지 않음]'}

===================
STEP 2: 나의 여정
===================
나의 사마리아: ${userData.step2Samaria || '[아직 입력하지 않음]'}
배우고 있는 것: ${userData.step2Learning || '[아직 입력하지 않음]'}
동행자: ${userData.step2Companions || '[아직 입력하지 않음]'}

===================
STEP 3: 나의 예루살렘
===================
${userData.step3Jerusalem || '[아직 입력하지 않음]'}

위로받는 말씀: ${userData.step3Verse || '[선택하지 않음]'}

===================
STEP 4: 나의 땅 끝
===================
${userData.step4EndsEarth || '[아직 입력하지 않음]'}

할 일: ${userData.step4Action || '[아직 입력하지 않음]'}
필요한 능력: ${userData.step4Power || '[아직 입력하지 않음]'}

===================
실천 계획
===================
갈릴리 묵상: ${userData.practice1 ? '✓ 실천하겠습니다' : '☐ 아직 선택하지 않음'}
여정 걷기: ${userData.practice2 ? '✓ 실천하겠습니다' : '☐ 아직 선택하지 않음'}
경계 넘기: ${userData.practice3 ? '✓ 실천하겠습니다' : '☐ 아직 선택하지 않음'}

나의 다짐:
${userData.weeklyCommitment || '[아직 입력하지 않음]'}

===================
최종 메시지
===================
"구원은 '오늘' 일어납니다. 당신이 지금 서 있는 바로 그 장소에서.
일어나 움직이십시오. 예수님과 함께 여정하십시오.
그리고 당신도 증인이 되십시오—예루살렘과 온 유대와 사마리아와 땅 끝까지."

출애굽 (애굽 → 가나안) = 누가복음 (갈릴리 → 예루살렘) = 사도행전 (예루살렘 → 땅 끝)
    `;
    
    // Create download
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '나의_복음서_여정_' + new Date().toISOString().slice(0,10) + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('나의 여정이 다운로드되었습니다! 📄');
}

// Radio option visual feedback
document.addEventListener('change', function(e) {
    if (e.target.type === 'radio') {
        const name = e.target.name;
        document.querySelectorAll(`input[name="${name}"]`).forEach(radio => {
            const option = radio.closest('.radio-option');
            if (option) {
                option.classList.toggle('selected', radio.checked);
            }
        });
    }
    
    if (e.target.type === 'checkbox' && e.target.closest('.practice-checkbox')) {
        const checkbox = e.target.closest('.practice-checkbox');
        checkbox.classList.toggle('checked', e.target.checked);
    }
});
