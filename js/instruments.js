import { instrumentAudio } from './sound.js';

export function mountInstrument(panel, build) {
  const audio = instrumentAudio(panel);
  const demo = build(panel, audio);
  const events = new AbortController();
  const { signal } = events;
  let visible = true;
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) demo.stop();
  });
  observer.observe(panel.querySelector('.sound-stage'));

  function keydown(event) {
    if (!panel.isConnected || !visible || panel.closest('[inert]')) return;
    if (event.metaKey || event.altKey || event.ctrlKey || event.defaultPrevented) return;
    if (event.target !== document.body && !panel.contains(event.target)) return;
    demo.keydown(event);
  }

  document.addEventListener('keydown', keydown, { signal });
  if (demo.keyup) document.addEventListener('keyup', demo.keyup, { signal });
  document.addEventListener('drawerchange', demo.stop, { signal });
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden) demo.stop();
    },
    { signal }
  );
  window.addEventListener('blur', demo.stop, { signal });
  window.addEventListener(
    'pagehide',
    () => {
      demo.stop();
      audio.close();
    },
    { signal }
  );

  return () => {
    events.abort();
    observer.disconnect();
    demo.stop();
    audio.close();
  };
}
