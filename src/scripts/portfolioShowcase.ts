/** One selected index owns the phones, text, controls and video lifecycle. */
export function initPortfolioShowcase(root: HTMLElement) {
  if (root.dataset.initialized) return;
  root.dataset.initialized = 'true';
  const stage = root.querySelector<HTMLElement>('[data-portfolio-stage]')!;
  const layout = root.querySelector<HTMLElement>('.portfolio-showcase__layout')!;
  const sticky = root.querySelector<HTMLElement>('.portfolio-showcase__sticky')!;
  const phones = [...root.querySelectorAll<HTMLElement>('[data-phone]')];
  const videos = [...root.querySelectorAll<HTMLVideoElement>('video')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-project-panel]')];
  const marks = [...root.querySelectorAll<HTMLElement>('[data-progress]')];
  const selectors = [...root.querySelectorAll<HTMLButtonElement>('[data-portfolio-select]')];
  const previous = root.querySelector<HTMLButtonElement>('[data-portfolio-prev]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-portfolio-next]')!;
  const toggle = root.querySelector<HTMLButtonElement>('[data-video-toggle]')!;
  const counter = root.querySelector<HTMLElement>('[data-portfolio-counter]')!;
  const status = root.querySelector<HTMLElement>('[data-portfolio-status]')!;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 960px) and (min-height: 700px)');
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const controller = new AbortController();
  const { signal } = controller;
  const siteHeader = document.querySelector<HTMLElement>('header.site-header');
  // Language-specific text comes from the section's data attributes (see PortfolioShowcase.astro).
  const str = root.dataset;
  const rtl = str.rtl !== 'false';
  const digits = new Intl.NumberFormat(str.locale || 'fa-IR', { minimumIntegerDigits: 2 });
  const fill = (template: string | undefined, values: Record<string, string>) =>
    (template ?? '').replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');
  let selected = 0;
  let visible = false;
  let pausedByUser = reducedMotion.matches || !!connection?.saveData;
  let playbackFailed = false;
  let pinned = false;
  let frame = 0;
  let headerHeight = 88;
  let travel = 1;
  let gesture: { id: number; x: number; y: number } | null = null;
  const clamp = (index: number) => Math.max(0, Math.min(phones.length - 1, index));

  function updateToggle() {
    toggle.textContent = (playbackFailed ? str.strReplay : pausedByUser ? str.strPlay : str.strPause) ?? '';
    toggle.setAttribute('aria-pressed', String(pausedByUser || playbackFailed));
  }

  function syncMedia() {
    videos.forEach((video, index) => {
      const active = index === selected;
      const nearby = Math.abs(index - selected) <= (desktop.matches && !connection?.saveData ? 1 : 0);
      // No video URL is attached at initial page load. Only visible/nearby resources are prepared.
      if (visible && nearby && !video.hasAttribute('src')) {
        video.preload = active && !pausedByUser ? 'auto' : 'metadata';
        video.poster = video.dataset.poster!;
        video.src = video.dataset.src!;
        video.load();
      }
      if (!nearby && video.hasAttribute('src')) {
        video.pause();
        video.removeAttribute('src');
        video.load();
        video.classList.remove('is-playing');
      }
      if (active && visible && !document.hidden && !pausedByUser && !playbackFailed) {
        video.muted = true;
        void video.play().then(() => {
          // A selection/visibility change may have happened while play() was pending.
          if (index !== selected || !visible || document.hidden || pausedByUser) video.pause();
        }).catch((error: DOMException) => {
          if (index !== selected || !visible || error.name === 'AbortError') return;
          playbackFailed = true;
          video.classList.remove('is-playing');
          updateToggle();
        });
      } else video.pause();
    });
    updateToggle();
  }

  function positionPhones() {
    const phoneWidth = phones[0].getBoundingClientRect().width || 240;
    // Read the untransformed width: transformed neighbouring devices are narrower.
    const spacing = Math.min(phones[0].offsetWidth || phoneWidth, stage.clientWidth * .46) * .84;
    phones.forEach((phone, index) => {
      const distance = index - selected;
      const abs = Math.abs(distance);
      const active = abs === 0;
      const reduced = reducedMotion.matches;
      phone.dataset.active = String(active);
      phone.style.zIndex = String(10 - abs);
      phone.style.opacity = active ? '1' : abs === 1 && !reduced ? '.62' : '0';
      phone.style.transform = reduced
        ? 'translate(-50%, -50%)'
        : `translate(-50%, -50%) translate3d(${distance * spacing}px, ${active ? 0 : 10}px, ${-abs * 80}px) rotateY(${-Math.sign(distance) * Math.min(abs, 1) * 17}deg) scale(${active ? 1 : .88})`;
    });
  }

  function select(index: number, announce = false) {
    const target = clamp(index);
    if (target === selected) return;
    if (panels[selected].contains(document.activeElement)) stage.focus({ preventScroll: true });
    selected = target;
    playbackFailed = false;
    panels.forEach((panel, i) => {
      panel.inert = i !== selected;
      panel.setAttribute('aria-hidden', String(i !== selected));
      marks[i].dataset.current = String(i === selected);
      selectors[i].setAttribute('aria-pressed', String(i === selected));
    });
    counter.textContent = digits.format(selected + 1);
    previous.disabled = selected === 0;
    next.disabled = selected === phones.length - 1;
    const name = panels[selected].querySelector('h3')!.textContent ?? '';
    stage.setAttribute('aria-label', fill(str.strStage, { name }));
    if (announce) status.textContent = fill(str.strStatus, { n: digits.format(selected + 1), total: digits.format(phones.length), name });
    positionPhones();
    syncMedia();
  }

  function updateFromScroll() {
    frame = 0;
    if (!pinned) return;
    // Read the wrapper's live position, including shifts above it and history restoration.
    const progress = Math.max(0, Math.min(1, (headerHeight - root.getBoundingClientRect().top - root.clientTop) / travel));
    // Each project gets a readable interval, including both endpoints.
    select(Math.min(phones.length - 1, Math.floor(progress * phones.length)));
  }

  function scheduleScroll() {
    if (!frame) frame = requestAnimationFrame(updateFromScroll);
  }

  function measure() {
    headerHeight = siteHeader?.getBoundingClientRect().height || 88;
    root.style.setProperty('--portfolio-header', `${headerHeight}px`);
    const allowed = desktop.matches && !reducedMotion.matches;
    root.classList.toggle('is-pinned', allowed);
    // The full six-project composition is slightly taller than a laptop viewport.
    // Fit it uniformly instead of silently turning off the whole scroll experience.
    // Measure layout dimensions, not the transformed bounds (which would feed back).
    const styles = getComputedStyle(sticky);
    const available = sticky.clientHeight - parseFloat(styles.paddingTop) - parseFloat(styles.paddingBottom);
    const scale = Math.min(1, available / (layout.offsetHeight + 1));
    // Keep natural/manual browsing when fitting would make the content too small.
    pinned = allowed && scale >= (window.innerWidth >= 1100 ? .8 : .85);
    root.style.setProperty('--portfolio-scale', String(pinned ? scale : 1));
    root.classList.toggle('is-pinned', pinned);
    travel = Math.max(1, root.clientHeight - sticky.offsetHeight);
    positionPhones();
    scheduleScroll();
  }

  function navigate(index: number) {
    const target = clamp(index);
    select(target, true);
    // Manual navigation repositions native scroll progress, without a competing scroll animation.
    if (pinned) {
      const center = (target + .5) / phones.length;
      const start = root.getBoundingClientRect().top + window.scrollY + root.clientTop - headerHeight;
      window.scrollTo({ top: start + center * travel, behavior: 'instant' });
    }
  }

  previous.addEventListener('click', () => navigate(selected - 1), { signal });
  next.addEventListener('click', () => navigate(selected + 1), { signal });
  selectors.forEach((button, index) => {
    button.addEventListener('click', () => navigate(index), { signal });
  });
  stage.addEventListener('keydown', (event) => {
    // "Forward" follows reading direction: left in Persian, right in English.
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl ? 'ArrowRight' : 'ArrowLeft';
    const target = event.key === forward ? selected + 1 : event.key === back ? selected - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? phones.length - 1 : null;
    if (target === null) return;
    event.preventDefault();
    navigate(target);
  }, { signal });
  stage.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  }, { signal });
  stage.addEventListener('pointerup', (event) => {
    if (!gesture || event.pointerId !== gesture.id) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = null;
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) navigate(selected + (dx < 0 ? 1 : -1));
  }, { signal });
  stage.addEventListener('pointercancel', () => { gesture = null; }, { signal });
  stage.addEventListener('lostpointercapture', () => { gesture = null; }, { signal });
  toggle.addEventListener('click', () => {
    pausedByUser = playbackFailed ? false : !pausedByUser;
    playbackFailed = false;
    const video = videos[selected];
    if (video.error) video.load();
    syncMedia();
  }, { signal });
  videos.forEach((video, index) => {
    video.addEventListener('playing', () => {
      if (index === selected && visible && !pausedByUser && !document.hidden) video.classList.add('is-playing');
      else video.pause();
    }, { signal });
    video.addEventListener('error', () => {
      video.classList.remove('is-playing');
      if (index === selected && video.hasAttribute('src')) {
        playbackFailed = true;
        updateToggle();
      }
    }, { signal });
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMedia();
  }, { threshold: .1 });
  observer.observe(stage);
  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(layout);
  if (siteHeader) resizeObserver.observe(siteHeader);
  window.addEventListener('scroll', scheduleScroll, { passive: true, signal });
  window.addEventListener('resize', measure, { passive: true, signal });
  window.addEventListener('pageshow', () => { measure(); syncMedia(); }, { signal });
  window.addEventListener('load', measure, { once: true, signal });
  document.addEventListener('visibilitychange', syncMedia, { signal });
  reducedMotion.addEventListener('change', () => {
    pausedByUser = reducedMotion.matches;
    measure();
    syncMedia();
  }, { signal });
  desktop.addEventListener('change', measure, { signal });
  void document.fonts.ready.then(measure);
  window.addEventListener('pagehide', (event) => {
    videos.forEach((video) => video.pause());
    if (event.persisted) return;
    observer.disconnect();
    resizeObserver.disconnect();
    cancelAnimationFrame(frame);
    controller.abort();
  }, { signal });
  updateToggle();
  measure();
}
