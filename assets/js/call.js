/* The first exchange of Before I Call's guided demo, playable in place.
   Text comes first: if audio is blocked or missing, the call still works. */
(function () {
  'use strict';
  const el = document.querySelector('.call'); if (!el) return;
  const steps = [...el.querySelectorAll('[data-step]')], btn = el.querySelector('button'), label = btn.querySelector('span');
  const clips = ['assets/audio/call-greeting.wav', 'assets/audio/call-reply.wav'], keys = ['call.take', 'call.say', 'call.again'];
  let at = 0, sound = null, raf = 0;

  const show = n => {
    at = n; el.dataset.at = n; steps.forEach((s, i) => { s.hidden = i !== n; });
    label.dataset.i18n = keys[n]; label.textContent = window.__i18n.t(keys[n]);
  };
  const stop = () => { cancelAnimationFrame(raf); if (sound) { sound.pause(); sound = null; } el.style.setProperty('--p', 0); };
  const play = n => {
    stop(); sound = new Audio(clips[n]); const mine = sound;
    const tick = () => { if (sound !== mine) return; el.style.setProperty('--p', mine.duration ? mine.currentTime / mine.duration : 0); raf = requestAnimationFrame(tick); };
    mine.addEventListener('ended', stop); mine.play().then(tick).catch(stop);
  };
  btn.addEventListener('click', () => { const next = (at + 1) % 3; show(next); if (next) play(next - 1); else { stop(); } });
  // Never keep talking once the call has scrolled away or the tab is hidden
  new IntersectionObserver(e => { if (!e[0].isIntersecting) stop(); }).observe(el);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
})();
