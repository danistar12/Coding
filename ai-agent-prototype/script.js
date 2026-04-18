// script.js
const API_KEY = ''; // Never commit real API keys to source control
const API_URL = 'https://api.openai.com/v1/chat/completions';

let ttsEnabled = false;
let highContrastEnabled = false;
let reduceMotionEnabled = false;
let simplifyLanguageEnabled = false;
let enhancedKeyboardNav = false;
let recognition;

document.addEventListener('DOMContentLoaded', () => {
    loadSettings();

    const fontSizeSelect = document.getElementById('font-size');
    const languageSelect = document.getElementById('language');
    const simplifyLanguageCheckbox = document.getElementById('simplify-language');
    const ttsToggle = document.getElementById('tts-toggle');
    const voiceInputBtn = document.getElementById('voice-input');
    const keyboardNavToggle = document.getElementById('keyboard-nav-toggle');
    const sendBtn = document.getElementById('send-btn');
    const editBtn = document.getElementById('edit-response');
    const clearChatBtn = document.getElementById('clear-chat');
    const feedbackBtn = document.getElementById('submit-feedback');
    const highContrastToggle = document.getElementById('high-contrast-toggle');
    const reduceMotionToggle = document.getElementById('reduce-motion-toggle');
    const toggleHelpBtn = document.getElementById('toggle-help');
    const chatHistory = document.getElementById('chat-history');
    const userInput = document.getElementById('user-input');
    const feedbackInput = document.getElementById('feedback-input');

    // Font size change
    fontSizeSelect.addEventListener('change', () => {
        updateFontSize(fontSizeSelect.value);
        saveSettings();
    });

    // Language change
    languageSelect.addEventListener('change', () => {
        updateLanguage(languageSelect.value);
        saveSettings();
    });

    // Simplify language
    simplifyLanguageCheckbox.addEventListener('change', () => {
        simplifyLanguageEnabled = simplifyLanguageCheckbox.checked;
        saveSettings();
    });

    // TTS toggle
    ttsToggle.addEventListener('click', () => {
        ttsEnabled = !ttsEnabled;
        ttsToggle.textContent = ttsEnabled ? 'Disable Text-to-Speech' : 'Enable Text-to-Speech';
        ttsToggle.setAttribute('aria-pressed', ttsEnabled);
        saveSettings();
    });

    // High contrast toggle
    highContrastToggle.addEventListener('click', () => {
        highContrastEnabled = !highContrastEnabled;
        document.body.classList.toggle('high-contrast', highContrastEnabled);
        highContrastToggle.setAttribute('aria-pressed', highContrastEnabled);
        saveSettings();
    });

    // Reduce motion toggle
    reduceMotionToggle.addEventListener('click', () => {
        reduceMotionEnabled = !reduceMotionEnabled;
        document.body.classList.toggle('reduce-motion', reduceMotionEnabled);
        reduceMotionToggle.setAttribute('aria-pressed', reduceMotionEnabled);
        saveSettings();
    });

    // Enhanced keyboard navigation
    keyboardNavToggle.addEventListener('click', () => {
        enhancedKeyboardNav = !enhancedKeyboardNav;
        keyboardNavToggle.setAttribute('aria-pressed', enhancedKeyboardNav);
        if (enhancedKeyboardNav) {
            enableEnhancedKeyboardNav();
        } else {
            disableEnhancedKeyboardNav();
        }
        saveSettings();
    });

    // Voice input
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = getLangCode(languageSelect.value);

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            userInput.value = transcript;
            userInput.focus();
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            alert('Speech recognition error. Please try again.');
        };

        voiceInputBtn.addEventListener('click', () => {
            recognition.lang = getLangCode(languageSelect.value);
            recognition.start();
        });
    } else {
        voiceInputBtn.disabled = true;
        voiceInputBtn.textContent = 'Voice Input Not Supported';
    }

    // Send message
    sendBtn.addEventListener('click', async () => {
        const message = userInput.value.trim();
        if (!message) return;

        addMessage('user', message);
        userInput.value = '';

        const response = await getAIResponse(message);
        addMessage('ai', response);

        if (ttsEnabled) {
            speak(response);
        }

        // Show feedback section after AI response
        // Removed auto-scroll to prevent disrupting user reading the response
        // Show a "Rate Response" button instead
        setTimeout(() => {
            showFeedbackButton();
        }, 2000); // Show after 2 seconds to let user read the response
    });

    // Enter key to send
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendBtn.click();
        }
    });

    // Edit last response
    editBtn.addEventListener('click', () => {
        const lastAIMessage = chatHistory.querySelector('.ai-message:last-child');
        if (lastAIMessage) {
            const currentText = lastAIMessage.textContent;
            const editedText = prompt('Edit the AI response:', currentText);
            if (editedText !== null && editedText !== currentText) {
                lastAIMessage.textContent = editedText;
                // Could send feedback about the edit
            }
        }
    });

    // Clear chat
    clearChatBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear the chat history?')) {
            chatHistory.innerHTML = '';
        }
    });

    // Submit feedback
    feedbackBtn.addEventListener('click', () => {
        submitFeedback();
    });

    // Skip feedback
    document.getElementById('skip-feedback').addEventListener('click', () => {
        hideFeedbackSection();
        clearFeedbackForm();
        document.getElementById('show-feedback-btn').style.display = 'none';
    });

    // Show feedback button
    document.getElementById('show-feedback-btn').addEventListener('click', () => {
        showFeedbackSection();
        document.getElementById('show-feedback-btn').style.display = 'none';
    });

    // Toggle help
    toggleHelpBtn.addEventListener('click', () => {
        const helpContent = document.getElementById('help-content');
        helpContent.classList.toggle('hidden');
        toggleHelpBtn.setAttribute('aria-expanded', !helpContent.classList.contains('hidden'));
    });

    // Initialize settings
    updateFontSize(fontSizeSelect.value);
    updateLanguage(languageSelect.value);
    simplifyLanguageCheckbox.checked = simplifyLanguageEnabled;
    ttsToggle.setAttribute('aria-pressed', ttsEnabled);
    highContrastToggle.setAttribute('aria-pressed', highContrastEnabled);
    reduceMotionToggle.setAttribute('aria-pressed', reduceMotionEnabled);
    keyboardNavToggle.setAttribute('aria-pressed', enhancedKeyboardNav);
    document.body.classList.toggle('high-contrast', highContrastEnabled);
    document.body.classList.toggle('reduce-motion', reduceMotionEnabled);
    if (enhancedKeyboardNav) enableEnhancedKeyboardNav();
});

function updateFontSize(size) {
    document.body.classList.remove('large-font', 'extra-large-font');
    if (size === 'large') {
        document.body.classList.add('large-font');
    } else if (size === 'extra-large') {
        document.body.classList.add('extra-large-font');
    }
}

function updateLanguage(lang) {
    document.documentElement.lang = lang;
    // In a real app, this would translate the interface
    if (lang !== 'en') {
        alert(`Interface language changed to ${getLanguageName(lang)}. Note: Full translation not implemented in this prototype.`);
    }
}

function getLanguageName(code) {
    const names = { en: 'English', es: 'Spanish', fr: 'French', de: 'German', zh: 'Chinese', ar: 'Arabic' };
    return names[code] || code;
}

function getLangCode(code) {
    const codes = { en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', zh: 'zh-CN', ar: 'ar-SA' };
    return codes[code] || 'en-US';
}

function enableEnhancedKeyboardNav() {
    // Add keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardNav);
}

function disableEnhancedKeyboardNav() {
    document.removeEventListener('keydown', handleKeyboardNav);
}

function handleKeyboardNav(e) {
    if (e.ctrlKey || e.altKey) return; // Don't interfere with browser shortcuts

    switch (e.key) {
        case 's':
            e.preventDefault();
            document.getElementById('send-btn').focus();
            break;
        case 'e':
            e.preventDefault();
            document.getElementById('edit-response').focus();
            break;
        case 'c':
            e.preventDefault();
            document.getElementById('clear-chat').focus();
            break;
        case 'f':
            e.preventDefault();
            document.getElementById('submit-feedback').focus();
            break;
    }
}

function saveSettings() {
    const settings = {
        fontSize: document.getElementById('font-size').value,
        language: document.getElementById('language').value,
        ttsEnabled,
        highContrastEnabled,
        reduceMotionEnabled,
        simplifyLanguageEnabled,
        enhancedKeyboardNav
    };
    localStorage.setItem('aiAgentSettings', JSON.stringify(settings));
}

function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('aiAgentSettings'));
    if (settings) {
        document.getElementById('font-size').value = settings.fontSize || 'medium';
        document.getElementById('language').value = settings.language || 'en';
        ttsEnabled = settings.ttsEnabled || false;
        highContrastEnabled = settings.highContrastEnabled || false;
        reduceMotionEnabled = settings.reduceMotionEnabled || false;
        simplifyLanguageEnabled = settings.simplifyLanguageEnabled || false;
        enhancedKeyboardNav = settings.enhancedKeyboardNav || false;
    }
}

function addMessage(sender, text) {
    const chatHistory = document.getElementById('chat-history');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.setAttribute('role', 'article');
    messageDiv.textContent = text;
    chatHistory.appendChild(messageDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;

    // Announce new message for screen readers
    const announcement = `${sender === 'user' ? 'You' : 'AI'} said: ${text}`;
    announceToScreenReader(announcement);
}

function announceToScreenReader(text) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'assertive');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.style.width = '1px';
    announcement.style.height = '1px';
    announcement.style.overflow = 'hidden';
    announcement.textContent = text;
    document.body.appendChild(announcement);
    setTimeout(() => document.body.removeChild(announcement), 1000);
}

async function getAIResponse(message) {
    try {
        let prompt = message;
        if (simplifyLanguageEnabled) {
            prompt = `Please respond to the following message in simple, easy-to-understand language: ${message}`;
        }

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: prompt }],
                max_tokens: 200
            })
        });

        const data = await response.json();
        let aiResponse = data.choices[0].message.content;

        // Note: Confidence score removed from response text to avoid cluttering the chat
        // In a real implementation, confidence could be shown separately in the UI

        return aiResponse;
    } catch (error) {
        console.error('Error:', error);
        return 'Sorry, I encountered an error. Please try again.';
    }
}

function submitFeedback() {
    const rating = document.querySelector('input[name="rating"]:checked');
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
    const comment = document.getElementById('feedback-input').value.trim();

    if (!rating && !comment && selectedCategories.length === 0) {
        alert('Please provide at least a rating, select categories, or write a comment.');
        return;
    }

    const feedbackData = {
        rating: rating ? rating.value : null,
        categories: selectedCategories,
        comment: comment,
        timestamp: new Date().toISOString(),
        aiResponse: getLastAIResponse()
    };

    // In a real app, this would be sent to a server
    saveFeedbackLocally(feedbackData);
    addFeedbackToHistory(feedbackData);

    alert('Thank you for your feedback! It will help improve the AI.');
    clearFeedbackForm();
    hideFeedbackSection();
    document.getElementById('show-feedback-btn').style.display = 'none';
}

function getLastAIResponse() {
    const lastAIMessage = document.querySelector('.ai-message:last-child');
    return lastAIMessage ? lastAIMessage.textContent : '';
}

function saveFeedbackLocally(feedback) {
    const feedbackHistory = JSON.parse(localStorage.getItem('aiAgentFeedback') || '[]');
    feedbackHistory.push(feedback);
    // Keep only last 10 feedback items
    if (feedbackHistory.length > 10) {
        feedbackHistory.shift();
    }
    localStorage.setItem('aiAgentFeedback', JSON.stringify(feedbackHistory));
}

function addFeedbackToHistory(feedback) {
    const feedbackList = document.getElementById('feedback-list');
    const feedbackItem = document.createElement('div');
    feedbackItem.className = 'feedback-item';

    let stars = '';
    if (feedback.rating) {
        for (let i = 0; i < 5; i++) {
            stars += i < feedback.rating ? '★' : '☆';
        }
    }

    feedbackItem.innerHTML = `
        <div class="rating">${stars} ${feedback.rating ? feedback.rating + '/5' : 'No rating'}</div>
        <div class="categories">${feedback.categories.length > 0 ? 'Categories: ' + feedback.categories.join(', ') : 'No categories selected'}</div>
        <div class="comment">${feedback.comment || 'No comment provided'}</div>
        <small>${new Date(feedback.timestamp).toLocaleString()}</small>
    `;

    feedbackList.appendChild(feedbackItem);
    document.getElementById('feedback-history').style.display = 'block';
}

function clearFeedbackForm() {
    // Clear rating
    const ratingInputs = document.querySelectorAll('input[name="rating"]');
    ratingInputs.forEach(input => input.checked = false);

    // Clear categories
    const categoryInputs = document.querySelectorAll('input[name="category"]');
    categoryInputs.forEach(input => input.checked = false);

    // Clear comment
    document.getElementById('feedback-input').value = '';
}

function showFeedbackButton() {
    const feedbackBtn = document.getElementById('show-feedback-btn');
    feedbackBtn.style.display = 'inline-block';
    feedbackBtn.focus(); // Focus for accessibility
}

function showFeedbackSection() {
    const feedbackSection = document.getElementById('feedback');
    feedbackSection.style.display = 'block';
    // Removed auto-scroll to prevent disrupting user experience
    // feedbackSection.scrollIntoView({ behavior: 'smooth' });

    // Load existing feedback history
    loadFeedbackHistory();
}

function hideFeedbackSection() {
    // Optional: hide the feedback section after submission
    // document.getElementById('feedback').style.display = 'none';
}

function loadFeedbackHistory() {
    const feedbackHistory = JSON.parse(localStorage.getItem('aiAgentFeedback') || '[]');
    const feedbackList = document.getElementById('feedback-list');
    feedbackList.innerHTML = '';

    feedbackHistory.forEach(feedback => addFeedbackToHistory(feedback));

    if (feedbackHistory.length > 0) {
        document.getElementById('feedback-history').style.display = 'block';
    }
}