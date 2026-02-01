/* ==========================================
   VOCAB TERMINAL - Main Application Logic
   ========================================== */

// Application State
const AppState = {
    currentWord: null,
    currentPhrase: null,
    history: {
        words: [],
        phrases: [],
        known: []
    },
    settings: {
        notifications: {
            enabled: false,
            times: ['09:00', '14:00', '19:00']
        }
    },
    pendingKnown: null,
    activeTab: 'words'
};

// Local Storage Keys
const STORAGE_KEYS = {
    HISTORY: 'vocabTerminal_history',
    SETTINGS: 'vocabTerminal_settings',
    CURRENT_WORD: 'vocabTerminal_currentWord',
    CURRENT_PHRASE: 'vocabTerminal_currentPhrase'
};

// DOM Elements Cache
const DOM = {};

/* ==========================================
   Initialization
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
    cacheDOM();
    loadFromStorage();
    initializeApp();
    setupEventListeners();
    setupNotificationScheduler();
    updateStatusBar();
});

function cacheDOM() {
    // Header elements
    DOM.dateDisplay = document.getElementById('dateDisplay');
    DOM.wordsLearned = document.getElementById('wordsLearned');
    DOM.phrasesLearned = document.getElementById('phrasesLearned');
    DOM.settingsBtn = document.getElementById('settingsBtn');
    DOM.historyBtn = document.getElementById('historyBtn');

    // Word section
    DOM.wordCard = document.getElementById('wordCard');
    DOM.wordDisplay = document.getElementById('wordDisplay');
    DOM.wordPronunciation = document.getElementById('wordPronunciation');
    DOM.wordKnowPrompt = document.getElementById('wordKnowPrompt');
    DOM.wordDetails = document.getElementById('wordDetails');
    DOM.newWordBtn = document.getElementById('newWordBtn');
    DOM.speakWordBtn = document.getElementById('speakWordBtn');

    // Phrase section
    DOM.phraseCard = document.getElementById('phraseCard');
    DOM.phraseDisplay = document.getElementById('phraseDisplay');
    DOM.phraseKnowPrompt = document.getElementById('phraseKnowPrompt');
    DOM.phraseDetails = document.getElementById('phraseDetails');
    DOM.newPhraseBtn = document.getElementById('newPhraseBtn');
    DOM.speakPhraseBtn = document.getElementById('speakPhraseBtn');

    // History modal
    DOM.historyModal = document.getElementById('historyModal');
    DOM.closeHistoryBtn = document.getElementById('closeHistoryBtn');
    DOM.historySearch = document.getElementById('historySearch');
    DOM.historyList = document.getElementById('historyList');
    DOM.historyTabs = document.querySelectorAll('.tab-btn');

    // Settings modal
    DOM.settingsModal = document.getElementById('settingsModal');
    DOM.closeSettingsBtn = document.getElementById('closeSettingsBtn');
    DOM.notifStatusValue = document.getElementById('notifStatusValue');
    DOM.enableNotifBtn = document.getElementById('enableNotifBtn');
    DOM.time1 = document.getElementById('time1');
    DOM.time2 = document.getElementById('time2');
    DOM.time3 = document.getElementById('time3');
    DOM.saveSettingsBtn = document.getElementById('saveSettingsBtn');

    // Known modal
    DOM.knownModal = document.getElementById('knownModal');
    DOM.knownModalTitle = document.getElementById('knownModalTitle');
    DOM.knownWordDisplay = document.getElementById('knownWordDisplay');
    DOM.confirmKnownBtn = document.getElementById('confirmKnownBtn');
    DOM.cancelKnownBtn = document.getElementById('cancelKnownBtn');
    DOM.closeKnownBtn = document.getElementById('closeKnownBtn');

    // Detail modal
    DOM.detailModal = document.getElementById('detailModal');
    DOM.detailModalTitle = document.getElementById('detailModalTitle');
    DOM.detailContent = document.getElementById('detailContent');
    DOM.closeDetailBtn = document.getElementById('closeDetailBtn');
}

function loadFromStorage() {
    // Load history
    const savedHistory = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (savedHistory) {
        try {
            AppState.history = JSON.parse(savedHistory);
        } catch (e) {
            console.error('Error loading history:', e);
        }
    }

    // Load settings
    const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (savedSettings) {
        try {
            AppState.settings = JSON.parse(savedSettings);
        } catch (e) {
            console.error('Error loading settings:', e);
        }
    }

    // Load current word/phrase if saved today
    const savedWord = localStorage.getItem(STORAGE_KEYS.CURRENT_WORD);
    const savedPhrase = localStorage.getItem(STORAGE_KEYS.CURRENT_PHRASE);
    const today = new Date().toDateString();

    if (savedWord) {
        try {
            const parsed = JSON.parse(savedWord);
            if (parsed.date === today) {
                AppState.currentWord = parsed.data;
            }
        } catch (e) {
            console.error('Error loading current word:', e);
        }
    }

    if (savedPhrase) {
        try {
            const parsed = JSON.parse(savedPhrase);
            if (parsed.date === today) {
                AppState.currentPhrase = parsed.data;
            }
        } catch (e) {
            console.error('Error loading current phrase:', e);
        }
    }
}

function saveToStorage() {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(AppState.history));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(AppState.settings));
}

function initializeApp() {
    // Display word of the day
    if (!AppState.currentWord) {
        generateNewWord();
    } else {
        displayWord(AppState.currentWord);
    }

    // Display phrase of the day
    if (!AppState.currentPhrase) {
        generateNewPhrase();
    } else {
        displayPhrase(AppState.currentPhrase);
    }

    // Update settings UI
    updateSettingsUI();
}

/* ==========================================
   Event Listeners
   ========================================== */
function setupEventListeners() {
    // Header buttons
    DOM.settingsBtn.addEventListener('click', openSettingsModal);
    DOM.historyBtn.addEventListener('click', openHistoryModal);

    // New word/phrase buttons
    DOM.newWordBtn.addEventListener('click', () => {
        generateNewWord();
        resetWordCard();
    });
    DOM.newPhraseBtn.addEventListener('click', () => {
        generateNewPhrase();
        resetPhraseCard();
    });

    // Speak pronunciation buttons
    DOM.speakWordBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card expansion
        if (AppState.currentWord) {
            speakText(AppState.currentWord.word, DOM.speakWordBtn);
        }
    });
    DOM.speakPhraseBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card expansion
        if (AppState.currentPhrase) {
            speakText(AppState.currentPhrase.phrase, DOM.speakPhraseBtn);
        }
    });

    // Know prompt buttons
    document.querySelectorAll('.prompt-btn').forEach(btn => {
        btn.addEventListener('click', handleKnowPrompt);
    });

    // Word/Phrase click to expand (exclude speak button clicks)
    DOM.wordDisplay.querySelector('.word-text').addEventListener('click', () => expandCardDetails('word'));
    DOM.phraseDisplay.querySelector('.phrase-text').addEventListener('click', () => expandCardDetails('phrase'));

    // History modal
    DOM.closeHistoryBtn.addEventListener('click', closeHistoryModal);
    DOM.historySearch.addEventListener('input', filterHistory);
    DOM.historyTabs.forEach(tab => {
        tab.addEventListener('click', handleTabClick);
    });

    // Settings modal
    DOM.closeSettingsBtn.addEventListener('click', closeSettingsModal);
    DOM.enableNotifBtn.addEventListener('click', requestNotificationPermission);
    DOM.saveSettingsBtn.addEventListener('click', saveSettings);

    // Known modal
    DOM.closeKnownBtn.addEventListener('click', closeKnownModal);
    DOM.confirmKnownBtn.addEventListener('click', confirmKnown);
    DOM.cancelKnownBtn.addEventListener('click', closeKnownModal);

    // Detail modal
    DOM.closeDetailBtn.addEventListener('click', closeDetailModal);

    // Close modals on backdrop click
    [DOM.historyModal, DOM.settingsModal, DOM.knownModal, DOM.detailModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

/* ==========================================
   Word/Phrase Generation
   ========================================== */
function generateNewWord() {
    const availableWords = VOCABULARY_DATABASE.words.filter(word => {
        const inHistory = AppState.history.words.some(h => h.id === word.id);
        const isKnown = AppState.history.known.some(k => k.id === word.id && k.type === 'word');
        return !inHistory && !isKnown;
    });

    if (availableWords.length === 0) {
        // All words learned, pick a random one
        const randomIndex = Math.floor(Math.random() * VOCABULARY_DATABASE.words.length);
        AppState.currentWord = VOCABULARY_DATABASE.words[randomIndex];
    } else {
        const randomIndex = Math.floor(Math.random() * availableWords.length);
        AppState.currentWord = availableWords[randomIndex];
    }

    displayWord(AppState.currentWord);
    saveCurrentWord();
}

function generateNewPhrase() {
    const availablePhrases = VOCABULARY_DATABASE.phrases.filter(phrase => {
        const inHistory = AppState.history.phrases.some(h => h.id === phrase.id);
        const isKnown = AppState.history.known.some(k => k.id === phrase.id && k.type === 'phrase');
        return !inHistory && !isKnown;
    });

    if (availablePhrases.length === 0) {
        // All phrases learned, pick a random one
        const randomIndex = Math.floor(Math.random() * VOCABULARY_DATABASE.phrases.length);
        AppState.currentPhrase = VOCABULARY_DATABASE.phrases[randomIndex];
    } else {
        const randomIndex = Math.floor(Math.random() * availablePhrases.length);
        AppState.currentPhrase = availablePhrases[randomIndex];
    }

    displayPhrase(AppState.currentPhrase);
    saveCurrentPhrase();
}

function saveCurrentWord() {
    localStorage.setItem(STORAGE_KEYS.CURRENT_WORD, JSON.stringify({
        date: new Date().toDateString(),
        data: AppState.currentWord
    }));
}

function saveCurrentPhrase() {
    localStorage.setItem(STORAGE_KEYS.CURRENT_PHRASE, JSON.stringify({
        date: new Date().toDateString(),
        data: AppState.currentPhrase
    }));
}

/* ==========================================
   Display Functions
   ========================================== */
function displayWord(word) {
    const wordTextEl = DOM.wordDisplay.querySelector('.word-text');
    wordTextEl.textContent = word.word;
    DOM.wordPronunciation.textContent = word.pronunciation;

    // Animate text
    wordTextEl.style.opacity = '0';
    setTimeout(() => {
        wordTextEl.style.opacity = '1';
    }, 50);
}

function displayPhrase(phrase) {
    const phraseTextEl = DOM.phraseDisplay.querySelector('.phrase-text');
    phraseTextEl.textContent = phrase.phrase;

    // Animate text
    phraseTextEl.style.opacity = '0';
    setTimeout(() => {
        phraseTextEl.style.opacity = '1';
    }, 50);
}

function resetWordCard() {
    DOM.wordDetails.classList.remove('active');
    DOM.wordKnowPrompt.style.display = 'block';
}

function resetPhraseCard() {
    DOM.phraseDetails.classList.remove('active');
    DOM.phraseKnowPrompt.style.display = 'block';
}

/* ==========================================
   Know Prompt Handling
   ========================================== */
function handleKnowPrompt(e) {
    const action = e.target.dataset.action;
    const type = e.target.dataset.type;

    if (action === 'yes') {
        // User knows the word/phrase
        const item = type === 'word' ? AppState.currentWord : AppState.currentPhrase;
        AppState.pendingKnown = { item, type };
        openKnownModal(item, type);
    } else {
        // User doesn't know - show details and add to history
        expandCardDetails(type);
        addToHistory(type);
    }
}

function openKnownModal(item, type) {
    const displayText = type === 'word' ? item.word : item.phrase;
    DOM.knownWordDisplay.textContent = displayText;
    DOM.knownModalTitle.textContent = `[ CONFIRM - ${type.toUpperCase()} ]`;
    DOM.knownModal.classList.add('active');
}

function closeKnownModal() {
    DOM.knownModal.classList.remove('active');
    AppState.pendingKnown = null;
}

function confirmKnown() {
    if (AppState.pendingKnown) {
        const { item, type } = AppState.pendingKnown;

        // Add to known list
        AppState.history.known.push({
            id: item.id,
            type: type,
            text: type === 'word' ? item.word : item.phrase,
            date: new Date().toISOString()
        });

        saveToStorage();

        // Generate new word/phrase
        if (type === 'word') {
            generateNewWord();
            resetWordCard();
        } else {
            generateNewPhrase();
            resetPhraseCard();
        }

        updateStatusBar();
    }

    closeKnownModal();
}

/* ==========================================
   Card Expansion
   ========================================== */
function expandCardDetails(type) {
    if (type === 'word' && AppState.currentWord) {
        renderWordDetails(AppState.currentWord);
        DOM.wordDetails.classList.add('active');
        DOM.wordKnowPrompt.style.display = 'none';
    } else if (type === 'phrase' && AppState.currentPhrase) {
        renderPhraseDetails(AppState.currentPhrase);
        DOM.phraseDetails.classList.add('active');
        DOM.phraseKnowPrompt.style.display = 'none';
    }
}

function renderWordDetails(word) {
    let html = '';

    // Meanings
    html += `
        <div class="detail-section">
            <h4 class="detail-title">Meaning</h4>
            <div class="detail-content">
                ${word.meanings.map(m => `
                    <p><span class="pos-tag">${m.pos}</span>${m.definition}</p>
                `).join('')}
            </div>
        </div>
    `;

    // Verb Forms (if applicable)
    if (word.verbForms) {
        html += `
            <div class="detail-section">
                <h4 class="detail-title">Verb Forms</h4>
                <div class="detail-content">
                    <div class="verb-forms-grid">
                        <div class="verb-form-item">
                            <span class="verb-form-label">Present</span>
                            <span class="verb-form-value">${word.verbForms.present}</span>
                        </div>
                        <div class="verb-form-item">
                            <span class="verb-form-label">Past</span>
                            <span class="verb-form-value">${word.verbForms.past}</span>
                        </div>
                        <div class="verb-form-item">
                            <span class="verb-form-label">Past Participle</span>
                            <span class="verb-form-value">${word.verbForms.pastParticiple}</span>
                        </div>
                        <div class="verb-form-item">
                            <span class="verb-form-label">Gerund</span>
                            <span class="verb-form-value">${word.verbForms.gerund}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Etymology
    html += `
        <div class="detail-section">
            <h4 class="detail-title">Etymology</h4>
            <div class="detail-content">
                <p>${word.etymology}</p>
            </div>
        </div>
    `;

    // Examples
    html += `
        <div class="detail-section">
            <h4 class="detail-title">Examples</h4>
            <div class="detail-content">
                <ul>
                    ${word.examples.map(ex => `<li>${ex}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    // Synonyms
    html += `
        <div class="detail-section">
            <h4 class="detail-title">Synonyms</h4>
            <div class="detail-content">
                ${word.synonyms.map(s => `<span class="synonym-tag">${s}</span>`).join('')}
            </div>
        </div>
    `;

    // Antonyms
    html += `
        <div class="detail-section">
            <h4 class="detail-title">Antonyms</h4>
            <div class="detail-content">
                ${word.antonyms.map(a => `<span class="antonym-tag">${a}</span>`).join('')}
            </div>
        </div>
    `;

    // Pronunciation
    html += `
        <div class="detail-section">
            <h4 class="detail-title">Pronunciation (British)</h4>
            <div class="detail-content">
                <p style="font-size: 1.2rem; font-style: italic;">${word.pronunciation}</p>
            </div>
        </div>
    `;

    DOM.wordDetails.innerHTML = html;
}

function renderPhraseDetails(phrase) {
    let html = '';

    // Meaning
    html += `
        <div class="detail-section">
            <h4 class="detail-title">Meaning</h4>
            <div class="detail-content">
                <p>${phrase.meaning}</p>
            </div>
        </div>
    `;

    // Origin
    html += `
        <div class="detail-section">
            <h4 class="detail-title">Origin</h4>
            <div class="detail-content">
                <p>${phrase.origin}</p>
            </div>
        </div>
    `;

    // Examples
    html += `
        <div class="detail-section">
            <h4 class="detail-title">Examples</h4>
            <div class="detail-content">
                <ul>
                    ${phrase.examples.map(ex => `<li>${ex}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    // Related Phrases
    if (phrase.relatedPhrases && phrase.relatedPhrases.length > 0) {
        html += `
            <div class="detail-section">
                <h4 class="detail-title">Related Phrases</h4>
                <div class="detail-content">
                    ${phrase.relatedPhrases.map(p => `<span class="synonym-tag">${p}</span>`).join('')}
                </div>
            </div>
        `;
    }

    DOM.phraseDetails.innerHTML = html;
}

/* ==========================================
   History Functions
   ========================================== */
function addToHistory(type) {
    const item = type === 'word' ? AppState.currentWord : AppState.currentPhrase;
    const historyList = type === 'word' ? AppState.history.words : AppState.history.phrases;

    // Check if already in history
    if (!historyList.some(h => h.id === item.id)) {
        historyList.push({
            id: item.id,
            text: type === 'word' ? item.word : item.phrase,
            date: new Date().toISOString(),
            data: item
        });

        saveToStorage();
        updateStatusBar();
    }
}

function openHistoryModal() {
    renderHistoryList();
    DOM.historyModal.classList.add('active');
}

function closeHistoryModal() {
    DOM.historyModal.classList.remove('active');
    DOM.historySearch.value = '';
}

function handleTabClick(e) {
    const tab = e.target.dataset.tab;
    AppState.activeTab = tab;

    DOM.historyTabs.forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');

    renderHistoryList();
}

function renderHistoryList() {
    let items = [];

    switch (AppState.activeTab) {
        case 'words':
            items = AppState.history.words;
            break;
        case 'phrases':
            items = AppState.history.phrases;
            break;
        case 'known':
            items = AppState.history.known;
            break;
    }

    // Apply search filter
    const searchTerm = DOM.historySearch.value.toLowerCase();
    if (searchTerm) {
        items = items.filter(item =>
            item.text.toLowerCase().includes(searchTerm) ||
            (item.data && JSON.stringify(item.data).toLowerCase().includes(searchTerm))
        );
    }

    if (items.length === 0) {
        DOM.historyList.innerHTML = `
            <div class="history-empty">
                <p>No items found.</p>
                <p>${AppState.activeTab === 'known' ? 'Words you already know will appear here.' : 'Start learning to build your history!'}</p>
            </div>
        `;
        return;
    }

    // Sort by date (newest first)
    items = [...items].sort((a, b) => new Date(b.date) - new Date(a.date));

    DOM.historyList.innerHTML = items.map(item => `
        <div class="history-item" data-id="${item.id}" data-type="${AppState.activeTab === 'known' ? item.type : AppState.activeTab.slice(0, -1)}">
            <span class="history-item-word">${item.text}</span>
            <span class="history-item-date">${formatDate(item.date)}</span>
        </div>
    `).join('');

    // Add click handlers for history items
    DOM.historyList.querySelectorAll('.history-item').forEach(el => {
        el.addEventListener('click', () => openDetailFromHistory(el.dataset.id, el.dataset.type));
    });
}

function filterHistory() {
    renderHistoryList();
}

function openDetailFromHistory(id, type) {
    let item;

    if (type === 'word') {
        const historyItem = AppState.history.words.find(w => w.id === parseInt(id));
        if (historyItem) {
            item = historyItem.data || VOCABULARY_DATABASE.words.find(w => w.id === parseInt(id));
        } else {
            item = VOCABULARY_DATABASE.words.find(w => w.id === parseInt(id));
        }

        if (item) {
            DOM.detailModalTitle.textContent = `[ ${item.word.toUpperCase()} ]`;
            DOM.detailContent.innerHTML = renderWordDetailsStandalone(item);
        }
    } else {
        const historyItem = AppState.history.phrases.find(p => p.id === parseInt(id));
        if (historyItem) {
            item = historyItem.data || VOCABULARY_DATABASE.phrases.find(p => p.id === parseInt(id));
        } else {
            item = VOCABULARY_DATABASE.phrases.find(p => p.id === parseInt(id));
        }

        if (item) {
            DOM.detailModalTitle.textContent = `[ ${item.phrase.toUpperCase()} ]`;
            DOM.detailContent.innerHTML = renderPhraseDetailsStandalone(item);
        }
    }

    DOM.detailModal.classList.add('active');
}

function renderWordDetailsStandalone(word) {
    let html = '';

    html += `<p style="font-size: 1.1rem; color: var(--primary-dim); margin-bottom: var(--spacing-md); font-style: italic;">${word.pronunciation}</p>`;

    html += `
        <div class="detail-section">
            <h4 class="detail-title">Meaning</h4>
            <div class="detail-content">
                ${word.meanings.map(m => `
                    <p><span class="pos-tag">${m.pos}</span>${m.definition}</p>
                `).join('')}
            </div>
        </div>
    `;

    if (word.verbForms) {
        html += `
            <div class="detail-section">
                <h4 class="detail-title">Verb Forms</h4>
                <div class="detail-content">
                    <div class="verb-forms-grid">
                        <div class="verb-form-item">
                            <span class="verb-form-label">Present</span>
                            <span class="verb-form-value">${word.verbForms.present}</span>
                        </div>
                        <div class="verb-form-item">
                            <span class="verb-form-label">Past</span>
                            <span class="verb-form-value">${word.verbForms.past}</span>
                        </div>
                        <div class="verb-form-item">
                            <span class="verb-form-label">Past Participle</span>
                            <span class="verb-form-value">${word.verbForms.pastParticiple}</span>
                        </div>
                        <div class="verb-form-item">
                            <span class="verb-form-label">Gerund</span>
                            <span class="verb-form-value">${word.verbForms.gerund}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    html += `
        <div class="detail-section">
            <h4 class="detail-title">Etymology</h4>
            <div class="detail-content">
                <p>${word.etymology}</p>
            </div>
        </div>
    `;

    html += `
        <div class="detail-section">
            <h4 class="detail-title">Examples</h4>
            <div class="detail-content">
                <ul>
                    ${word.examples.map(ex => `<li>${ex}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    html += `
        <div class="detail-section">
            <h4 class="detail-title">Synonyms</h4>
            <div class="detail-content">
                ${word.synonyms.map(s => `<span class="synonym-tag">${s}</span>`).join('')}
            </div>
        </div>
    `;

    html += `
        <div class="detail-section">
            <h4 class="detail-title">Antonyms</h4>
            <div class="detail-content">
                ${word.antonyms.map(a => `<span class="antonym-tag">${a}</span>`).join('')}
            </div>
        </div>
    `;

    return html;
}

function renderPhraseDetailsStandalone(phrase) {
    let html = '';

    html += `
        <div class="detail-section">
            <h4 class="detail-title">Meaning</h4>
            <div class="detail-content">
                <p>${phrase.meaning}</p>
            </div>
        </div>
    `;

    html += `
        <div class="detail-section">
            <h4 class="detail-title">Origin</h4>
            <div class="detail-content">
                <p>${phrase.origin}</p>
            </div>
        </div>
    `;

    html += `
        <div class="detail-section">
            <h4 class="detail-title">Examples</h4>
            <div class="detail-content">
                <ul>
                    ${phrase.examples.map(ex => `<li>${ex}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    if (phrase.relatedPhrases && phrase.relatedPhrases.length > 0) {
        html += `
            <div class="detail-section">
                <h4 class="detail-title">Related Phrases</h4>
                <div class="detail-content">
                    ${phrase.relatedPhrases.map(p => `<span class="synonym-tag">${p}</span>`).join('')}
                </div>
            </div>
        `;
    }

    return html;
}

function closeDetailModal() {
    DOM.detailModal.classList.remove('active');
}

/* ==========================================
   Settings Functions
   ========================================== */
function openSettingsModal() {
    updateSettingsUI();
    DOM.settingsModal.classList.add('active');
}

function closeSettingsModal() {
    DOM.settingsModal.classList.remove('active');
}

function updateSettingsUI() {
    // Update notification status
    if ('Notification' in window) {
        const permission = Notification.permission;
        if (permission === 'granted') {
            DOM.notifStatusValue.textContent = 'ENABLED';
            DOM.notifStatusValue.className = 'status-value enabled';
            DOM.enableNotifBtn.style.display = 'none';
        } else if (permission === 'denied') {
            DOM.notifStatusValue.textContent = 'BLOCKED';
            DOM.notifStatusValue.className = 'status-value disabled';
            DOM.enableNotifBtn.textContent = 'BLOCKED BY BROWSER';
            DOM.enableNotifBtn.disabled = true;
        } else {
            DOM.notifStatusValue.textContent = 'NOT ENABLED';
            DOM.notifStatusValue.className = 'status-value disabled';
            DOM.enableNotifBtn.style.display = 'flex';
        }
    } else {
        DOM.notifStatusValue.textContent = 'NOT SUPPORTED';
        DOM.notifStatusValue.className = 'status-value disabled';
        DOM.enableNotifBtn.style.display = 'none';
    }

    // Update time inputs
    DOM.time1.value = AppState.settings.notifications.times[0] || '09:00';
    DOM.time2.value = AppState.settings.notifications.times[1] || '14:00';
    DOM.time3.value = AppState.settings.notifications.times[2] || '19:00';
}

async function requestNotificationPermission() {
    if ('Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
            AppState.settings.notifications.enabled = true;
            saveToStorage();
            showNotification('Notifications Enabled!', 'You will receive vocabulary reminders at your scheduled times.');
        }
        updateSettingsUI();
    }
}

function saveSettings() {
    AppState.settings.notifications.times = [
        DOM.time1.value,
        DOM.time2.value,
        DOM.time3.value
    ];

    saveToStorage();
    setupNotificationScheduler();

    // Show confirmation
    const saveBtn = DOM.saveSettingsBtn;
    const originalText = saveBtn.innerHTML;
    saveBtn.innerHTML = '✓ SAVED!';
    saveBtn.style.background = 'linear-gradient(180deg, var(--success) 0%, #00aa55 100%)';

    setTimeout(() => {
        saveBtn.innerHTML = originalText;
        saveBtn.style.background = '';
    }, 2000);
}

/* ==========================================
   Notification System
   ========================================== */
let notificationIntervals = [];

function setupNotificationScheduler() {
    // Clear existing intervals
    notificationIntervals.forEach(id => clearInterval(id));
    notificationIntervals = [];

    if (!AppState.settings.notifications.enabled || Notification.permission !== 'granted') {
        return;
    }

    // Check every minute for scheduled notifications
    const checkInterval = setInterval(() => {
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

        if (AppState.settings.notifications.times.includes(currentTime)) {
            showVocabularyReminder();
        }
    }, 60000); // Check every minute

    notificationIntervals.push(checkInterval);
}

function showNotification(title, body) {
    if (Notification.permission === 'granted') {
        new Notification(title, {
            body: body,
            icon: '📚',
            badge: '📖',
            tag: 'vocab-terminal',
            requireInteraction: false
        });
    }
}

function showVocabularyReminder() {
    const word = AppState.currentWord ? AppState.currentWord.word : 'a new word';
    showNotification(
        '📚 Vocab Terminal Reminder',
        `Time to learn! Today's word: "${word}". Click to open the app.`
    );
}

/* ==========================================
   Status Bar Updates
   ========================================== */
function updateStatusBar() {
    // Update date
    const now = new Date();
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    DOM.dateDisplay.textContent = `DATE: ${now.toLocaleDateString('en-GB', options).toUpperCase()}`;

    // Update counts
    DOM.wordsLearned.textContent = `WORDS LEARNED: ${AppState.history.words.length}`;
    DOM.phrasesLearned.textContent = `PHRASES LEARNED: ${AppState.history.phrases.length}`;
}

/* ==========================================
   Utility Functions
   ========================================== */
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
}

function closeAllModals() {
    DOM.historyModal.classList.remove('active');
    DOM.settingsModal.classList.remove('active');
    DOM.knownModal.classList.remove('active');
    DOM.detailModal.classList.remove('active');
}

/* ==========================================
   Text-to-Speech (Pronunciation)
   ========================================== */
function speakText(text, buttonElement) {
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
        console.warn('Speech synthesis not supported in this browser.');
        return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    // Create utterance
    const utterance = new SpeechSynthesisUtterance(text);

    // Try to find a British English voice
    const voices = window.speechSynthesis.getVoices();
    const britishVoice = voices.find(voice =>
        voice.lang === 'en-GB' ||
        voice.name.includes('British') ||
        voice.name.includes('UK')
    );

    if (britishVoice) {
        utterance.voice = britishVoice;
    }

    // Set properties for clear pronunciation
    utterance.lang = 'en-GB';
    utterance.rate = 0.85; // Slightly slower for clarity
    utterance.pitch = 1;
    utterance.volume = 1;

    // Visual feedback - add speaking class
    if (buttonElement) {
        buttonElement.classList.add('speaking');
    }

    // Handle speech end
    utterance.onend = () => {
        if (buttonElement) {
            buttonElement.classList.remove('speaking');
        }
    };

    // Handle errors
    utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event.error);
        if (buttonElement) {
            buttonElement.classList.remove('speaking');
        }
    };

    // Speak the text
    window.speechSynthesis.speak(utterance);
}

// Load voices when they become available (some browsers load async)
if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        // Voices are now loaded and ready
    };
}

// Expose some functions globally for debugging
window.VocabTerminal = {
    state: AppState,
    generateNewWord,
    generateNewPhrase,
    showNotification
};
