/**
 * Signaling adapter interface for RiaCaya chat.
 * Replace createSignaling() with a real implementation (Supabase Realtime, Firebase, WebSocket).
 * GitHub Pages cannot host signaling; configure an external service.
 */
window.RiaCayaSignaling = {
  create(config = {}) {
    // Default: no-op signaling. UI will fall back to WhatsApp.
    const listeners = new Set();
    return {
      enabled: false,
      async connect() { return { ok: false, reason: 'not-configured' }; },
      async send() { return false; },
      onMessage(fn) { listeners.add(fn); return () => listeners.delete(fn); },
      async close() { listeners.clear(); }
    };

    /* Example WebSocket adapter:
    const ws = new WebSocket(config.wsUrl);
    return {
      enabled: true,
      connect() { return new Promise((resolve, reject) => { ws.onopen = () => resolve({ok:true}); ws.onerror = reject; }); },
      send(msg) { ws.readyState === 1 && ws.send(JSON.stringify(msg)); },
      onMessage(fn) { ws.addEventListener('message', e => fn(JSON.parse(e.data))); },
      close() { ws.close(); }
    };
    */
  }
};
