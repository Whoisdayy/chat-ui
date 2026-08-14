const chatLog = document.getElementById('chatLog');
const typingIndicator = document.getElementById('typingIndicator');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const signalStatus = document.getElementById('signalStatus');
const signalDot = document.getElementById('signalDot');
const signalText = document.getElementById('signalText');
const starfield = document.getElementById('starfield');

let lastSender = null;

/* ---------- Utilities ---------- */

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function nowUTC() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`;
}

function scrollToBottom() {
  chatLog.scrollTo({ top: chatLog.scrollHeight, behavior: 'smooth' });
}

/* ---------- Starfield background ---------- */

function createStarfield(count = 70) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 1.8 + 0.6;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDuration = `${Math.random() * 3 + 2.5}s`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    fragment.appendChild(star);
  }
  starfield.appendChild(fragment);
}

/* ---------- Message rendering ---------- */

function appendMessage(sender, text) {
  const grouped = sender === lastSender;
  lastSender = sender;

  const message = document.createElement('div');
  message.className = `message ${sender === 'them' ? 'incoming' : 'outgoing'}${grouped ? ' grouped' : ''}`;

  if (sender === 'them') {
    const avatar = document.createElement('div');
    avatar.className = 'avatar avatar-sm';
    avatar.textContent = 'E7';
    message.appendChild(avatar);
  }

  const bubbleWrap = document.createElement('div');
  bubbleWrap.className = 'bubble-wrap';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  const timestamp = document.createElement('span');
  timestamp.className = 'timestamp';
  timestamp.textContent = nowUTC();

  bubbleWrap.appendChild(bubble);
  bubbleWrap.appendChild(timestamp);
  message.appendChild(bubbleWrap);

  chatLog.appendChild(message);
  scrollToBottom();
}

/* ---------- Boot / connection sequence ---------- */

async function bootSequence() {
  await sleep(1300);
  signalStatus.classList.add('connected');
  signalText.textContent = 'SIGNAL: STRONG';
}

/* ---------- Preloaded conversation (boot playback) ---------- */

const openingLog = [
    { sender: 'them', text: 'Hai... gimana kabar kamu' },
    { sender: 'me', text: 'Alhamdulillah baikk, kamu sendiri gimana?' },
    { sender: 'them', text: 'baikk, cuma akhir akhir ini aku lagi banyak kerjaan' },
    { sender: 'them', text: 'semenjak lulus, aku ngerasa hidup aku beda banget' },
    { sender: 'me', text: 'beda gimana?'},
    { sender: 'them', text: 'iyaa beda aja'},
    { sender: 'them', text: 'biasanya kalo lagi sedih, pasti ada kamu yang nemenin aku'},
    { sender: 'me', text: 'semua pasti ada masanya, butuh waktu aja buat kamu bisa ngerasa semua pasti baik baik aja tanpa aku:)'},
    { sender: 'them', text: 'aku kangen kamuu'},
    { sender: 'them', text: 'kangen kamu yang selalu ada buat aku'},
    { sender: 'them', text: 'di jemput kamu, pulangnyaaa makan nasi goreng pak asep deh'},
    { sender: 'me', text: 'Stiker'},
    { sender: 'them', text: 'btw kamu sekarang lagi sibuk apa?'},
    { sender: 'me', text: 'aku kuliah terus sama bantu bantu dirumah, kaya biasanya'},
    { sender: 'them', text: 'gituu, semangaatt yaa'},
    { sender: 'them', text: 'aku mau bilang sesuatu sama kamu'},
    { sender: 'them', text: 'minggu depan aku nikah, kamu dateng yaa'},
    { sender: 'me', text: 'KONTOL'},
    
];

async function playOpeningLog() {
  for (const entry of openingLog) {
    await sleep(2000);
    appendMessage(entry.sender, entry.text);
  }
}

/* ---------- Simulated auto-reply ---------- */

const replyPool = [
  'Aku baru pulang kerja, capek banget hari ini \u{1F614}',
    'Tadi di jalan macet parah.',
    'Kamu udah makan belum?',
    'Aku kayaknya mau langsung mandi terus rebahan.',
    'Besok kamu masuk pagi juga?',
    'Jangan tidur terlalu malam ya.',
];

let replyIndex = 0;

function pickReply() {
    const reply = replyPool[replyIndex];
    replyIndex++;

    return reply;
}

async function respondToUser() {
  await sleep(500);
  typingIndicator.hidden = false;
  scrollToBottom();

  const delay = 1100 + Math.random() * 1200;
  await sleep(delay);

  typingIndicator.hidden = true;
  appendMessage('them', pickReply());
}

/* ---------- Sending messages ---------- */

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  appendMessage('me', text);
  messageInput.value = '';
  respondToUser();
}

sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    sendMessage();
  }
});

/* ---------- Init ---------- */

async function init() {
  createStarfield();
  bootSequence();
  await playOpeningLog();

  messageInput.disabled = false;
  sendBtn.disabled = false;
  messageInput.focus();
}

init();