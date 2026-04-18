# Accessible AI Agent Prototype

This prototype demonstrates an AI-driven agent designed to enhance the usability, transparency, and accessibility of Large Language Models (LLMs) for **all individuals with disabilities**, including visual, hearing, motor, cognitive, and speech impairments.

## Features

- **Comprehensive Accessibility Settings**:
  - Adjustable font sizes (small to extra-large)
  - Multiple language support (English, Spanish, French, German, Chinese, Arabic)
  - High contrast mode for visual impairments
  - Reduced motion option for vestibular disorders
  - Simplified language mode for cognitive accessibility

- **Multiple Input Methods**:
  - Text input with keyboard shortcuts
  - Voice input with multi-language support
  - Enhanced keyboard navigation

- **Interactive Chat Interface**:
  - Send messages and receive AI responses
  - Human-in-the-Loop (HITL) editing of responses
  - Clear chat history option
  - Real-time screen reader announcements

- **Feedback and Improvement**:
  - Star rating system (1-5 stars) for overall satisfaction
  - Categorized feedback options (accuracy, clarity, helpfulness, tone, speed, other)
  - Detailed comment field for specific feedback
  - Feedback history display
  - Skip option for users who don't want to provide feedback
  - Simulated confidence scores for transparency
  - Settings persistence across sessions

- **Assistive Features**:
  - Text-to-speech for auditory feedback
  - Skip links for keyboard navigation
  - ARIA labels and roles for screen readers
  - Large touch targets for motor accessibility

## Usability Issues Addressed

1. **Visual Impairments**: High contrast, large fonts, screen reader support, braille-ready structure
2. **Hearing Impairments**: Visual alternatives to audio, clear visual feedback
3. **Motor Disabilities**: Large buttons, keyboard navigation, voice input, reduced precision requirements
4. **Cognitive Disabilities**: Simplified language, clear instructions, reduced cognitive load
5. **Speech Disabilities**: Alternative input methods, text-based communication
6. **Multiple Disabilities**: Comprehensive settings that can be combined

## Target User Groups

- Individuals with visual impairments (blind, low vision)
- People with hearing impairments
- Those with motor disabilities (paralysis, tremors, limited dexterity)
- Users with cognitive disabilities (learning difficulties, dementia)
- Individuals with speech impairments
- People with multiple disabilities

## Design Goals (Following HCI Principles)

- **Learnability**: Intuitive interface with progressive disclosure and help system
- **User Control**: Extensive HITL mechanisms and customizable settings
- **Feedback Loops**: Immediate visual/audio feedback and user feedback system
- **Error Prevention**: Clear validation and confirmation dialogs
- **Flexibility**: Multiple ways to accomplish tasks
- **Accessibility**: WCAG 2.1 AA compliance

## Setup

1. Replace `YOUR_OPENAI_API_KEY` in `script.js` with your actual OpenAI API key
2. Open `index.html` in a web browser or serve via a local server

## Keyboard Shortcuts (when Enhanced Keyboard Nav is enabled)

- `S`: Focus send button
- `E`: Focus edit button
- `C`: Focus clear chat button
- `F`: Focus feedback button

## Usability Scenarios

### Scenario 1: User with Visual and Motor Impairments
- Enables high contrast and extra-large fonts
- Uses voice input to ask: "What's the weather like today?"
- Receives audio response with visual display
- Can edit response using keyboard shortcuts

### Scenario 2: User with Cognitive Disabilities
- Enables simplified language mode
- Receives clear, concise responses
- Uses help section for guidance
- Provides feedback to improve future responses

### Scenario 3: User with Hearing Impairments
- Disables text-to-speech (or uses visual cues)
- Relies on clear visual feedback and chat history
- Uses large fonts for better readability

### Scenario 4: User with Speech Impairments
- Uses text input with word prediction (simulated)
- Edits messages before sending
- Receives text-based responses

### Scenario 5: User with Multiple Disabilities
- Combines high contrast, large fonts, simplified language, and voice input
- Uses keyboard navigation for motor control
- Receives both visual and audio feedback

## Testing

To test the prototype:
1. Open the HTML file in a browser
2. Try different accessibility settings combinations
3. Test voice input and text-to-speech
4. Use keyboard navigation and shortcuts
5. Send messages and observe responses with confidence scores
6. Rate the AI response using the star rating system
7. Select feedback categories and provide detailed comments
8. View feedback history
9. Test editing responses and submitting feedback
10. Test with browser accessibility tools (e.g., Chrome DevTools accessibility panel)

## Future Improvements

- Real translation API integration
- Advanced confidence scoring from LLM APIs
- Eye-tracking input simulation
- Switch control interface
- Braille display support
- Advanced personalization based on user feedback
- Integration with assistive technologies (e.g., JAWS, NVDA)
- Multi-modal output (text, speech, sign language video)
- Offline capability for critical functions

## Technical Notes

- Uses OpenAI GPT-3.5-turbo for AI responses
- Settings saved in localStorage
- Responsive design for various screen sizes
- Progressive enhancement for older browsers
- Error handling for API failures and unsupported features