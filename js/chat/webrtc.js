/**
 * Minimal WebRTC helper. Requires signaling before use.
 */
window.RiaCayaWebRTC = {
  create({ signaling, onText, onStatus }) {
    const iceServers = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }];
    let pc = null;
    let dc = null;

    function ensurePC() {
      if (pc) return pc;
      pc = new RTCPeerConnection({ iceServers });
      pc.onicecandidate = (e) => { if (e.candidate) signaling.send({ type: 'ice', candidate: e.candidate }); };
      pc.onconnectionstatechange = () => onStatus?.(pc.connectionState);
      pc.ondatachannel = (e) => bindDC(e.channel);
      return pc;
    }

    function bindDC(channel) {
      dc = channel;
      dc.onopen = () => onStatus?.('chat-open');
      dc.onclose = () => onStatus?.('chat-closed');
      dc.onmessage = (e) => onText?.({ text: e.data, from: 'owner' });
    }

    async function startAsVisitor() {
      ensurePC();
      bindDC(pc.createDataChannel('chat'));
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      signaling.send({ type: 'offer', sdp: pc.localDescription });
    }

    async function handleSignal(msg) {
      ensurePC();
      if (msg.type === 'offer') {
        await pc.setRemoteDescription(msg.sdp);
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        signaling.send({ type: 'answer', sdp: pc.localDescription });
      } else if (msg.type === 'answer') {
        await pc.setRemoteDescription(msg.sdp);
      } else if (msg.type === 'ice' && msg.candidate) {
        try { await pc.addIceCandidate(msg.candidate); } catch (e) { console.warn(e); }
      }
    }

    function sendText(text) {
      if (dc?.readyState === 'open') { dc.send(text); return true; }
      return false;
    }

    function close() { try { dc?.close(); } catch {} try { pc?.close(); } catch {} dc = null; pc = null; }

    return { startAsVisitor, handleSignal, sendText, close };
  }
};
