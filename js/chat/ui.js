(function () {
  const statusEl = document.getElementById('chatStatus');
  const statusText = document.getElementById('chatStatusText');
  const messages = document.getElementById('chatMessages');
  const form = document.getElementById('chatForm');
  const nameInput = document.getElementById('chatName');
  const msgInput = document.getElementById('chatMessage');
  if (!form || !messages) return;

  const lang = () => localStorage.getItem('riacaya-lang') || 'en';
  const getT = (key, fallback='') => { try { return translations[lang()]?.[key] || fallback; } catch { return fallback; } };

  function addMsg(text, from='system', meta='') {
    const div = document.createElement('div');
    div.className = `msg ${from}`;
    div.innerHTML = `<div>${escapeHtml(text)}</div>${meta ? `<span class="meta">${escapeHtml(meta)}</span>` : ''}`;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  function setStatus(state, text) {
    statusEl.className = `chat-status ${state || ''}`.trim();
    statusText.textContent = text;
  }

  const signaling = window.RiaCayaSignaling.create({});
  const rtc = window.RiaCayaWebRTC.create({
    signaling,
    onText: ({ text, from }) => addMsg(text, from || 'owner', 'RiaCaya'),
    onStatus: (s) => {
      if (s === 'chat-open') setStatus('online', getT('chat.status.online', 'Owner online'));
      if (s === 'chat-closed' || s === 'failed' || s === 'disconnected') setStatus('offline', getT('chat.status.offline', 'Owner offline - use WhatsApp fallback'));
    }
  });
  signaling.onMessage(rtc.handleSignal);

  setStatus('', getT('chat.status.connecting', 'Connecting...'));
  addMsg(getT('chat.notice', 'Live WebRTC chat requires signaling configuration. Until configured, messages will use the fallback contact option.'), 'system');

  signaling.connect().then((res) => {
    if (!res?.ok) {
      setStatus('offline', getT('chat.status.offline', 'Owner offline - use WhatsApp fallback'));
      return;
    }
    setStatus('online', getT('chat.status.online', 'Owner online'));
    rtc.startAsVisitor().catch(console.error);
  }).catch(() => {
    setStatus('offline', getT('chat.status.offline', 'Owner offline - use WhatsApp fallback'));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim() || 'Visitor';
    const text = msgInput.value.trim();
    if (!text) return;
    addMsg(text, 'visitor', name);
    msgInput.value = '';

    const sent = rtc.sendText(`${name}: ${text}`);
    if (!sent) {
      // Fallback: open WhatsApp with prefilled message
      const wa = `https://wa.me/6282338013610?text=${encodeURIComponent(`Hello RiaCaya, my name is ${name}. ${text}`)}`;
      addMsg(getT('chat.fallback', 'Continue on WhatsApp') + ': ' + wa, 'system');
      window.open(wa, '_blank', 'noopener');
    }
  });

  document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => setTimeout(() => {
    if (statusEl.classList.contains('online')) setStatus('online', getT('chat.status.online', 'Owner online'));
    else setStatus('offline', getT('chat.status.offline', 'Owner offline - use WhatsApp fallback'));
  }, 0)));
})();
