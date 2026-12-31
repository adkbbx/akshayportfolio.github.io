/* =============================================================
   Ask my AI: an ordinary chat that lives in the page
   The offered questions have written answers, so they are instant and always right.
   Anything else goes to a live model through a Cloudflare Worker.
   ============================================================= */
(function () {
  'use strict';
  const WORKER_URL = 'https://jolly-sky-5ae9.sandhyadilip88.workers.dev';
  const MODEL = 'openrouter/free';
  const MAX_HISTORY_TURNS = 8; // question and answer pairs kept for context

  // Sent along with each question, because the service's own notes about Akshay are older.
  // Keep this in step with the page.
  const FACTS = 'Akshay Dilip Kumar (he/him; in Japanese always written アクシャイ) lives in Tokyo. Senior Data Scientist at Rakuten since Feb 2026: owns identity fraud detection end to end; works with teams in India. Do not give or guess any figures about this job. Quest Global Japan, Jan 2025 to Feb 2026, at a semiconductor manufacturer in Kumamoto: Azure OpenAI assistant inside Power BI, answers in seconds instead of up to 10 minutes; computer vision for equipment anomalies; conveyor belt life prediction. SOHGA, Tokyo, Nov 2021 to Dec 2024: license plate reading cut from 250 ms to 5.6 ms, accuracy 96% to 99.5%; darts scoring; livestock measurement in the browser. Side projects: Before I Call, a voice agent for rehearsing phone calls in Japanese or English, Overall Winner of the DEV Hacktoberfest Weekend Challenge 2026; GTM Shortlist, a research agent that must prove every claim; Aoandon, Meiji ghost stories retold at five JLPT levels; NapQuest, a game agent on a local open model. Tools: Python, SQL, PyTorch, TensorFlow, scikit-learn, OpenCV, ONNX, Azure OpenAI, Gemma, Whisper, Docker, Azure, Google Cloud, Power BI. B.Tech in Electrical and Electronics Engineering, REVA University, GPA 9.24/10. English native, Japanese business level (JLPT N2). Email akshaydilip.official@gmail.com.';

  const log = document.getElementById('chat-log'), form = document.getElementById('ask-form'), input = form.elements.q, send = form.querySelector('button');
  const offers = document.getElementById('offers'), again = document.getElementById('chat-again'), note = document.getElementById('chat-status');
  const say = key => window.__i18n.t(key), used = new Set(); let busy = false, race = null, history = [], asked = null;
  const EMAIL = 'akshaydilip.official@gmail.com';

  // ── The conversation ───────────────────────────────────────────
  const plain = text => text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').replace(/`(.+?)`/g, '$1').replace(/#+\s*/g, '').replace(/^\s*[-•]\s+/gm, '• ');
  // An address may only break before its @
  const write = (el, text) => { el.textContent = ''; text.split('@').forEach((bit, i) => { if (i) el.append(document.createElement('wbr'), '@'); el.append(bit); }); };
  // Your latest question stays at the top, so its answer is read from the start
  const follow = () => { log.scrollTop = asked ? asked.offsetTop - log.offsetTop - 8 : 0; };
  // A key instead of text means a written line, which changes language with the page
  function add(who, text, key) {
    const p = document.createElement('p'); p.className = 'msg ' + who; if (key) { p.dataset.i18n = key; text = say(key); } write(p, text); log.append(p); if (who === 'user') asked = p; follow(); return p;
  }
  let wait = null, slow = 0;
  function thinking(on) {
    clearTimeout(slow); if (wait) { wait.remove(); wait = null; }
    if (on) { wait = add('ai wait', '', 'chat.wait'); slow = setTimeout(() => { if (wait) { wait.dataset.i18n = 'chat.slow'; write(wait, say('chat.slow')); follow(); } }, 5000); }
  }
  // Offer what has not been asked yet. Phones swipe through them, wide screens see three
  const offer = () => { const left = [...offers.children].filter(b => { b.hidden = used.has(b.dataset.ask); return !b.hidden; }); left.forEach((b, i) => b.classList.toggle('later', i > 2)); offers.hidden = document.getElementById('offers-label').hidden = !left.length; offers.scrollLeft = 0; };
  const working = (on, live) => { busy = on; offers.classList.toggle('busy', on); again.disabled = on && !live; form.classList.toggle('live', !!live); send.disabled = on && !live; send.type = live ? 'button' : 'submit'; const label = send.querySelector('span'); label.dataset.i18n = live ? 'ask.stop' : 'ask.go'; label.textContent = say(label.dataset.i18n); };

  // ── Where each answer leads ────────────────────────────────────
  const NEXT = { 'a.rakuten': ['#rakuten', 'go.rakuten'], 'a.award': ['#call', 'go.award'], 'a.vision': ['#sohga', 'go.vision'], 'a.projects': ['#projects', 'go.projects'], 'a.skills': ['assets/Akshay-Dilip-Kumar-Resume.pdf', 'go.resume'], 'a.japanese': ['mail', 'go.mail'], 'a.contact': ['mail', 'go.mail'] };
  function lead(topic, question) {
    const [to, key] = NEXT[topic] || ['mail', 'go.mail'], a = document.createElement('a'); a.className = 'next'; a.dataset.i18n = key; a.textContent = say(key);
    if (to === 'mail') a.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(say('mail.subject')) + (topic ? '' : '&body=' + encodeURIComponent(question)); else { a.href = to; if (to[0] !== '#') a.download = ''; }
    a.classList.toggle('mail-link', to === 'mail'); log.append(a); follow();
  }

  // ── Answers ────────────────────────────────────────────────────
  const TOPICS = [
    ['a.contact', /contact|e-?mail|\bhire|in touch|linkedin|連絡|メール|採用/i],
    ['a.japanese', /japanese|language|jlpt|speak|日本語|言語|語学|英語/i],
    ['a.award', /award|\bwon\b|prize|hackathon|voice|before i call|受賞|優勝|音声/i],
    ['a.vision', /vision|image|camera|plate|ocr|yolo|ビジョン|画像|カメラ|ナンバー/i],
    ['a.rakuten', /rakuten|fraud|current job|楽天|不正/i],
    ['a.projects', /projects?\b|side project|gtm|aoandon|napquest|プロジェクト|作品/i],
    ['a.skills', /skill|tools?\b|stack|python|スキル|ツール|技術/i]
  ];
  const topicOf = text => { const t = TOPICS.find(([, re]) => re.test(text)); return t && t[0]; };

  async function ask(text, topic, key) {
    if (busy) return; again.hidden = false; add('user', text, key); note.textContent = say('chat.wait');
    let answer = '';
    if (topic) {
      working(true); thinking(true); await new Promise(done => setTimeout(done, 450)); thinking(false); add('ai', '', topic); answer = say(topic); lead(topic); used.add(topic);
    } else {
      working(true, true); thinking(true);
      try { answer = await askModel(text); const t = topicOf(text); if (/@|e-?mail|メール/i.test(answer)) lead(null, text); else if (t) lead(t, text); }
      catch (e) {
        if (race && race.dropped) return working(false); // the chat was started over
        thinking(false);
        if (race && race.stopped) { asked.remove(); asked = null; input.value = text; input.focus({ preventScroll: true }); }
        else { const t = topicOf(text); if (e.status === 429) add('ai', '', 'chat.error-ratelimit'); else if (t) add('ai', '', t); else add('ai', '', navigator.onLine ? 'chat.error-generic' : 'chat.error-offline'); lead(e.status === 429 ? null : t, text); }
      }
    }
    if (answer) history.push({ role: 'user', content: text }, { role: 'assistant', content: answer });
    note.textContent = asked && asked.nextElementSibling ? asked.nextElementSibling.textContent : ''; offer(); working(false); follow();
    // Bring the answer into view if it landed below the fold
    const card = form.closest('.chat').getBoundingClientRect(), over = card.bottom - innerHeight + 24; if (over > 0) scrollBy({ top: Math.min(over, card.top - 16), behavior: 'smooth' });
  }

  function askModel(text) {
    history = history.slice(-MAX_HISTORY_TURNS * 2);
    const ja = window.__currentLang === 'ja' || /[ぁ-んァ-ヶ一-龠]/.test(text);
    return raceLive([...history, { role: 'user', content: `${text}\n\n(Use only these current facts, they replace older ones. Reply in ${ja ? 'Japanese' : 'English'}, about Akshay in the third person as Akshay or he, in at most three short sentences. If the facts do not say, say so and suggest emailing. Facts: ${FACTS})` }]);
  }

  // Resolves with the full reply. Throws if nothing usable came back
  async function askLive(messages, race, me) {
    const stop = race.runners[me] = new AbortController();
    let bubble = null, full = '', buffer = '';
    const take = piece => { if (!piece || (race.winner ?? me) !== me) return; if (race.winner === undefined) { race.winner = me; race.runners.forEach((c, i) => i !== me && c.abort()); } if (!bubble) { thinking(false); bubble = add('ai', ''); } full += piece; write(bubble, plain(full)); follow(); };
    try {
      const response = await fetch(WORKER_URL, { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: MODEL, messages, stream: true, lang: window.__currentLang || 'en' }) });
      if (!response.ok) { const e = new Error('HTTP ' + response.status); e.status = response.status; throw e; }
      const reader = response.body.getReader(), decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        buffer += decoder.decode(value, { stream: true }); const lines = buffer.split('\n'); buffer = lines.pop();
        for (const line of lines) if (line.startsWith('data: {')) { try { take(JSON.parse(line.slice(6)).choices?.[0]?.delta?.content); } catch { /* half a chunk */ } }
      }
      if (!full) { try { take(JSON.parse(buffer).choices?.[0]?.message?.content); } catch { /* not plain JSON either */ } }
      if (!full) throw new Error('empty reply');
      return full;
    } catch (e) { if (full) return full; throw e; }
  }

  // Free models vary from two seconds to twenty. If the first is slow to start, a second
  // sets off after it, and whichever speaks first gets the floor
  async function raceLive(messages) {
    race = { runners: [], winner: undefined, stopped: false }; const mine = race, giveUp = setTimeout(() => mine.winner === undefined && mine.runners.forEach(c => c.abort()), 22000);
    let next; const second = new Promise((ok, no) => { next = () => { if (!mine.stopped && mine.runners.length < 2 && mine.winner === undefined) askLive(messages, mine, 1).then(ok, no); }; });
    const timer = setTimeout(next, 6000), first = askLive(messages, mine, 0).catch(e => { if (mine.stopped || e.status === 429 || e.status === 403 || !navigator.onLine) { clearTimeout(timer); throw Object.assign(e, { final: true }); } next(); return second; });
    try { return await Promise.race([first, second]).catch(e => { if (e.final || mine.winner === undefined) { if (e.final) throw e; return first; } return mine.winner ? second : first; }); } finally { clearTimeout(timer); clearTimeout(giveUp); }
  }

  offers.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent.trim(), b.dataset.ask, b.dataset.i18n); });
  form.addEventListener('submit', e => { e.preventDefault(); const text = input.value.trim(); if (!text) return input.focus(); if (busy) return; input.value = ''; ask(text); });
  send.addEventListener('click', e => { if (form.classList.contains('live') && race) { e.preventDefault(); race.stopped = true; race.runners.forEach(c => c.abort()); } });

  // Coming here from a menu, a keyboard is ready to type. Phones wait for a tap
  document.querySelectorAll('a[href="#ask"]').forEach(a => a.addEventListener('click', () => { if (matchMedia('(hover: hover)').matches) setTimeout(() => input.focus({ preventScroll: true }), 700); }));

  // Opens with one question already answered, so what this is for needs no explaining
  function begin() {
    if (race) { race.stopped = race.dropped = true; race.runners.forEach(c => c.abort()); } history = []; used.clear(); log.textContent = ''; asked = null; thinking(false); again.hidden = true; note.textContent = '';
    add('ai', '', 'chat.greeting'); add('user', '', 'q.award'); asked = null; add('ai', '', 'a.award'); lead('a.award'); used.add('a.award'); offer(); log.scrollTop = 0;
  }
  again.addEventListener('click', () => { begin(); input.focus({ preventScroll: true }); });
  // The words arrive with the page's own language setup, so wait for that
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', begin); else begin();
  // Written lines were translated as plain text; put the address breaks back
  new MutationObserver(() => requestAnimationFrame(() => { log.querySelectorAll('.msg[data-i18n]').forEach(p => write(p, say(p.dataset.i18n))); follow(); })).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
