/* =============================================================
   Akshay Portfolio — AI Chat Widget
   Self-contained IIFE. Communicates via Cloudflare Worker proxy.
   ============================================================= */
(function () {
  'use strict';

  // ── Configuration ─────────────────────────────────────────────
  const WORKER_URL = 'https://jolly-sky-5ae9.sandhyadilip88.workers.dev';
  const MODEL = 'openrouter/free';
  const MAX_HISTORY_TURNS = 8; // user+ai pairs kept for context

  // Sent along with each question, because the service's own notes about Akshay are older.
  // Keep this in step with the page.
  const FACTS = 'Akshay Dilip Kumar lives in Tokyo. Senior Data Scientist at Rakuten since Feb 2026: owns identity fraud detection end to end; recall rose from 23% to 70% with precision above 90%, nearly 1,000 more genuine cases found a day; works with teams in India. Quest Global Japan, Jan 2025 to Feb 2026, at a semiconductor manufacturer in Kumamoto: Azure OpenAI assistant inside Power BI, answers in seconds instead of up to 10 minutes; computer vision for equipment anomalies; conveyor belt life prediction. SOHGA, Tokyo, Nov 2021 to Dec 2024: license plate reading cut from 250 ms to 5.6 ms, accuracy 96% to 99.5%; darts scoring; livestock measurement in the browser. Side projects: Before I Call, a voice agent for rehearsing phone calls in Japanese or English, Overall Winner of the DEV Hacktoberfest Weekend Challenge 2026; GTM Shortlist, a research agent that must prove every claim; Aoandon, Meiji ghost stories retold at five JLPT levels; NapQuest, a game agent on a local open model. Tools: Python, SQL, PyTorch, TensorFlow, scikit-learn, OpenCV, ONNX, Azure OpenAI, Gemma, Whisper, Docker, Azure, Google Cloud, Power BI. B.Tech in Electrical and Electronics Engineering, REVA University, GPA 9.24/10. English native, Japanese business level (JLPT N2). Email akshaydilip.official@gmail.com.';

  // ── State ──────────────────────────────────────────────────────
  let isOpen = false;
  let isStreaming = false;
  let greetingShown = false;
  let history = []; // { role: 'user'|'assistant', content: string }[]

  // ── DOM refs ───────────────────────────────────────────────────
  const toggle      = document.getElementById('chat-toggle');
  const panel       = document.getElementById('chat-panel');
  const closeBtn    = document.getElementById('chat-close');
  const messagesEl  = document.getElementById('chat-messages');
  const form        = document.getElementById('chat-form');
  const inputEl     = document.getElementById('chat-input');
  const sendBtn     = document.getElementById('chat-send');
  const suggestionsEl = document.getElementById('chat-suggestions');

  if (!toggle || !panel) return; // guard: elements not found

  // ── Panel open / close ─────────────────────────────────────────
  function openPanel() {
    isOpen = true;
    panel.removeAttribute('hidden');
    toggle.setAttribute('aria-expanded', 'true');

    // Trigger CSS transition (small delay lets display:flex render first)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        panel.classList.add('is-open');
      });
    });

    if (!greetingShown) {
      greetingShown = true;
      setTimeout(() => {
        const msg = window.__i18n ? window.__i18n.t('chat.greeting') : "Hi! I'm Akshay's AI assistant. Ask me anything about his background, projects, or skills — or how to get in touch.";
        appendMessage('ai', msg);
      }, 200);
    }

    inputEl.focus();
    document.addEventListener('keydown', handleEscape);
  }

  function closePanel() {
    isOpen = false;
    toggle.setAttribute('aria-expanded', 'false');
    panel.classList.remove('is-open');

    // Re-hide after transition completes
    setTimeout(() => {
      if (!isOpen) panel.setAttribute('hidden', '');
    }, 400); // matches --transition-slow

    toggle.focus({ preventScroll: true }); // it can be a long way down the page
    document.removeEventListener('keydown', handleEscape);
  }

  function handleEscape(e) {
    if (e.key === 'Escape' && isOpen) closePanel();
  }

  toggle.addEventListener('click', () => isOpen ? closePanel() : openPanel());
  closeBtn.addEventListener('click', closePanel);

  // ── Message rendering ──────────────────────────────────────────
  function stripMarkdown(text) {
    return text
      .replace(/\*\*(.+?)\*\*/g, '$1')  // **bold**
      .replace(/\*(.+?)\*/g, '$1')       // *italic*
      .replace(/`(.+?)`/g, '$1')         // `code`
      .replace(/#+\s*/g, '')             // ## headers
      .replace(/^\s*[-•]\s+/gm, '• ');  // - bullets → • bullets
  }

  function appendMessage(role, content) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${role}`;

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = content;

    msg.appendChild(bubble);
    messagesEl.appendChild(msg);
    scrollToBottom();
    return bubble; // returned so streaming can update it
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  // ── Typing indicator ───────────────────────────────────────────
  let typingEl = null;

  function showTyping() {
    typingEl = document.createElement('div');
    typingEl.className = 'chat-typing-indicator';
    typingEl.innerHTML = '<span class="chat-typing-dot"></span><span class="chat-typing-dot"></span><span class="chat-typing-dot"></span>';
    messagesEl.appendChild(typingEl);
    scrollToBottom();
  }

  function removeTyping() {
    if (typingEl) { typingEl.remove(); typingEl = null; }
  }

  // ── Answers ────────────────────────────────────────────────────
  const say = key => window.__i18n.t(key);
  // The questions offered on the page have written answers, so they are instant and always right.
  // The same answers stand in when the live service cannot be reached.
  const TOPICS = [
    ['a.contact', /contact|e-?mail|\bhire|in touch|linkedin|連絡|メール|採用/i],
    ['a.japanese', /japanese|language|jlpt|speak|日本語|言語|語学|英語/i],
    ['a.award', /award|\bwon\b|prize|hackathon|voice|before i call|受賞|優勝|音声/i],
    ['a.vision', /vision|image|camera|plate|ocr|yolo|ビジョン|画像|カメラ|ナンバー/i],
    ['a.rakuten', /rakuten|fraud|current job|楽天|不正/i],
    ['a.projects', /projects?\b|side project|gtm|aoandon|napquest|プロジェクト|作品/i],
    ['a.skills', /skill|tools?\b|stack|python|スキル|ツール|技術/i]
  ];
  const written = text => { const t = TOPICS.find(([, re]) => re.test(text)); return t && say(t[0]); };

  async function reply(text, topic) {
    if (isStreaming) return;
    if (!topic) return streamResponse(text);
    isStreaming = true; sendBtn.disabled = true; suggestionsEl.classList.add('hidden');
    showTyping(); await new Promise(done => setTimeout(done, 350)); removeTyping();
    const answer = say(topic); appendMessage('ai', answer);
    history.push({ role: 'user', content: text }, { role: 'assistant', content: answer });
    isStreaming = false; updateSendBtn();
  }

  // ── Streaming response ─────────────────────────────────────────
  // Resolves with the full reply. Throws if nothing usable came back
  async function askLive(messages, race, me) {
    const stop = race.runners[me] = new AbortController();
    let bubble = null, full = '', buffer = '';
    const add = piece => { if (!piece || (race.winner ?? me) !== me) return; if (race.winner === undefined) { race.winner = me; race.runners.forEach((c, i) => i !== me && c.abort()); } if (!bubble) { removeTyping(); bubble = appendMessage('ai', ''); } full += piece; bubble.textContent = stripMarkdown(full); scrollToBottom(); };
    try {
      const response = await fetch(WORKER_URL, { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: MODEL, messages, stream: true, lang: window.__currentLang || 'en' }) });
      if (!response.ok) { const e = new Error('HTTP ' + response.status); e.status = response.status; throw e; }
      const reader = response.body.getReader(), decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        buffer += decoder.decode(value, { stream: true }); const lines = buffer.split('\n'); buffer = lines.pop();
        for (const line of lines) if (line.startsWith('data: {')) { try { add(JSON.parse(line.slice(6)).choices?.[0]?.delta?.content); } catch { /* half a chunk */ } }
      }
      if (!full) { try { add(JSON.parse(buffer).choices?.[0]?.message?.content); } catch { /* not plain JSON either */ } }
      if (!full) throw new Error('empty reply');
      return full;
    } catch (e) { if (full) return full; throw e; }
  }

  // Free models vary from two seconds to twenty. If the first is slow to start, a second
  // sets off after it, and whichever speaks first gets the floor
  async function raceLive(messages) {
    const race = { runners: [], winner: undefined }, giveUp = setTimeout(() => race.winner === undefined && race.runners.forEach(c => c.abort()), 22000);
    let next; const second = new Promise((ok, no) => { next = () => { if (race.runners.length < 2 && race.winner === undefined) askLive(messages, race, 1).then(ok, no); }; });
    const timer = setTimeout(next, 6000), first = askLive(messages, race, 0).catch(e => { if (e.status === 429 || e.status === 403 || !navigator.onLine) { clearTimeout(timer); throw Object.assign(e, { final: true }); } next(); return second; });
    try { return await Promise.race([first, second]).catch(e => { if (e.final || race.winner === undefined) { if (e.final) throw e; return first; } return race.winner ? second : first; }); } finally { clearTimeout(timer); clearTimeout(giveUp); }
  }

  async function streamResponse(userText) {
    if (isStreaming) return;
    isStreaming = true; sendBtn.disabled = true; suggestionsEl.classList.add('hidden');
    history = history.slice(-MAX_HISTORY_TURNS * 2);
    const ja = window.__currentLang === 'ja' || /[ぁ-んァ-ヶ一-龠]/.test(userText);
    const messages = [...history, { role: 'user', content: `${userText}\n\n(Use only these current facts, they replace older ones. Reply in ${ja ? 'Japanese' : 'English'}, about Akshay in the third person, in at most three short sentences. If the facts do not say, say so and suggest emailing. Facts: ${FACTS})` }];
    showTyping();
    const slow = setTimeout(() => { if (typingEl) typingEl.append(Object.assign(document.createElement('span'), { className: 'chat-wait', textContent: say('chat.wait') })); scrollToBottom(); }, 2500);
    try {
      const answer = await raceLive(messages);
      history.push({ role: 'user', content: userText }, { role: 'assistant', content: answer });
    } catch (e) {
      removeTyping();
      appendMessage('ai', e.status === 429 ? say('chat.error-ratelimit') : written(userText) || say(navigator.onLine ? 'chat.error-generic' : 'chat.error-offline'));
      suggestionsEl.classList.remove('hidden'); scrollToBottom();
    } finally { clearTimeout(slow); isStreaming = false; updateSendBtn(); }
  }

  // ── Input handling ─────────────────────────────────────────────
  function updateSendBtn() {
    sendBtn.disabled = inputEl.value.trim().length === 0 || isStreaming;
  }

  inputEl.addEventListener('input', updateSendBtn);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = inputEl.value.trim();
    if (!text || isStreaming) return;

    appendMessage('user', text);
    inputEl.value = '';
    updateSendBtn();
    streamResponse(text);
  });

  // ── Questions offered in the chat and on the page ──────────────
  function ask(text, topic) {
    if (isStreaming) return;
    greetingShown = true; if (!isOpen) openPanel();
    appendMessage('user', text); reply(text, topic);
  }
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-ask]'); if (btn) ask(btn.textContent.trim(), btn.dataset.ask);
    if (e.target.closest('.open-chat') && !isOpen) openPanel();
  });
  const page = document.getElementById('ask-form');
  page.addEventListener('submit', e => { e.preventDefault(); const q = page.elements.q, text = q.value.trim(); if (!text) return q.focus(); q.value = ''; ask(text); });

})();
