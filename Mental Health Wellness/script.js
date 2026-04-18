const appState = {
  normal: {
    chip: 'Connected',
    label: 'Present and listening',
    message: 'I’m here with you. We can keep this simple and direct.',
    banner: null,
    bubbles: [
      { role: 'user', text: 'I’m overwhelmed and need help sorting out what I’m feeling.' },
      { role: 'ai', text: 'We can take this one step at a time. If you want, we can breathe, journal, or talk through what happened.' },
      { role: 'ai', text: 'You do not need to explain it perfectly. A short version is enough.' },
    ],
  },
  failure: {
    chip: 'Needs clarification',
    label: 'The lantern dimmed',
    message: 'I’m sorry — I may not be understanding you clearly. That’s my miss, not yours.',
    banner: null,
    bubbles: [
      { role: 'user', text: 'I do not know why I feel bad, and I think I need help making sense of it.' },
      { role: 'ai', text: 'I may be missing what you mean. That is my mistake, not yours. We can try again in a different way.' },
      { role: 'ai', text: 'Try one short phrase, or choose a different path below and we will go from there.' },
    ],
  },
  offline: {
    chip: 'Offline mode',
    label: 'Local support available',
    message: 'The network is down, but local tools still work. You can keep going here.',
    banner: 'Offline mode is active. Breathwork, grounding, and journaling stay available without internet.',
    bubbles: [
      { role: 'user', text: 'The connection dropped and I am worried I will be left alone.' },
      { role: 'ai', text: 'You are not alone here. We can use a grounding exercise while the network is unavailable.' },
      { role: 'ai', text: 'Try breathing in for 4, holding for 4, and out for 6. We can repeat that together.' },
    ],
  },
  crisis: {
    chip: 'Crisis support ready',
    label: 'Immediate human support available',
    message: 'If you might be in danger, reach a real person immediately by calling emergency services or 988.',
    banner: 'Crisis resources are always accessible. Connect to a licensed counselor or 988 right away.',
    bubbles: [
      { role: 'user', text: 'I do not feel safe being alone with this.' },
      { role: 'ai', text: 'Thank you for saying that. Your safety matters more than this conversation. Let’s reach a person now.' },
      { role: 'ai', text: 'If you are in immediate danger, call emergency services now. If you are in the U.S. or Canada, call or text 988.' },
    ],
  },
};

const chatStream = document.getElementById('chatStream');
const statusLabel = document.getElementById('statusLabel');
const statusMessage = document.getElementById('statusMessage');
const connectionChip = document.getElementById('connectionChip');
const failureMessage = document.getElementById('failureMessage');
const offlineBanner = document.getElementById('offlineBanner');
const root = document.body;
const recoveryButtons = document.querySelectorAll('[data-recovery]');

function renderChat(bubbles) {
  chatStream.innerHTML = '';
  bubbles.forEach((bubble) => {
    const node = document.createElement('div');
    node.className = `chat-bubble ${bubble.role}`;
    node.textContent = bubble.text;
    chatStream.appendChild(node);
  });
}

function setState(stateName) {
  const state = appState[stateName] ?? appState.normal;
  root.classList.remove('state-failure', 'state-offline', 'state-crisis');

  if (stateName === 'failure') {
    root.classList.add('state-failure');
  } else if (stateName === 'offline') {
    root.classList.add('state-offline');
  } else if (stateName === 'crisis') {
    root.classList.add('state-crisis');
  }

  statusLabel.textContent = state.label;
  statusMessage.textContent = state.message;
  connectionChip.textContent = state.chip;
  failureMessage.textContent = state.message;
  offlineBanner.hidden = !state.banner;

  if (state.banner) {
    offlineBanner.querySelector('p:last-of-type').textContent = state.banner;
  }

  renderChat(state.bubbles);
}

document.querySelectorAll('[data-state-target]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-state-target]').forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
    setState(button.dataset.stateTarget);
  });
});

recoveryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setState('normal');
    document.querySelector('[data-state-target="normal"]').classList.add('is-active');
  });
});

document.querySelectorAll('.recovery-button, .ghost').forEach((button) => {
  button.addEventListener('click', () => {
    setState('normal');
    document.querySelector('[data-state-target="normal"]').classList.add('is-active');
  });
});

setState('normal');