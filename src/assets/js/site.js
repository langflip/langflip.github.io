(() => {
  document.documentElement.classList.add('js');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('.lang-select').forEach((select) => {
    select.addEventListener('change', () => {
      localStorage.setItem('ct-site-lang', select.selectedOptions[0].dataset.lang);
      location.href = select.value;
    });
  });

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Hero demo: the contact's message and your reply flip through languages; the translation stays in the page language.
  const track = document.querySelector('.marquee-track');
  if (track) {
    // Keep at least two full viewport widths per half so ultrawide screens never see a gap.
    const items = [...track.children];
    for (const el of items) {
      const clone = el.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.append(clone);
    }
  }

  const demo = document.querySelector('[data-demo]');
  if (demo) {
    const PHRASES = {
      es: ['Español', '¿Podemos vernos mañana a las 10?', '¡Claro, nos vemos a las 10!'],
      de: ['Deutsch', 'Können wir uns morgen um 10 treffen?', 'Klar, bis morgen um 10!'],
      ja: ['日本語', '明日10時に会えますか？', 'もちろん、10時に会いましょう！'],
      fr: ['Français', 'On peut se voir demain à 10 h ?', 'Bien sûr, à demain 10 h !'],
      ar: ['العربية', 'هل يمكننا أن نلتقي غدًا الساعة العاشرة؟', 'بالتأكيد، نلتقي في العاشرة!'],
      pt: ['Português', 'Podemos nos encontrar amanhã às 10?', 'Claro, até amanhã às 10!'],
      ko: ['한국어', '내일 10시에 만날 수 있을까요?', '좋아요, 10시에 봐요!'],
      it: ['Italiano', 'Possiamo vederci domani alle 10?', 'Certo, ci vediamo alle 10!'],
      ru: ['Русский', 'Можем встретиться завтра в 10?', 'Конечно, до встречи в 10!'],
      tr: ['Türkçe', "Yarın saat 10'da buluşabilir miyiz?", "Tabii, 10'da görüşürüz!"],
      en: ['English', 'Can we meet tomorrow at 10?', 'Sure, see you at 10!']
    };
    const me = PHRASES[document.documentElement.lang] ? document.documentElement.lang : 'en';
    const order = Object.keys(PHRASES).filter((l) => l !== me);
    const $ = (sel) => demo.querySelector(sel);
    const [inMsg, outMsg] = [$('[data-in]'), $('[data-out]')];
    $('[data-in-tr]').textContent = PHRASES[me][1];
    $('[data-out-tr]').textContent = PHRASES[me][2];
    let i = 0;
    const show = (lang, animate) => {
      const [name, incoming, reply] = PHRASES[lang];
      const apply = () => {
        $('[data-pill]').textContent = name;
        inMsg.textContent = incoming;
        outMsg.textContent = reply;
        for (const label of demo.querySelectorAll('[data-pair]')) label.textContent = `${lang.toUpperCase()} → ${me.toUpperCase()}`;
        inMsg.dir = outMsg.dir = lang === 'ar' ? 'rtl' : 'auto';
      };
      if (!animate) return apply();
      for (const el of [inMsg, outMsg]) {
        el.classList.remove('flipping');
        void el.offsetWidth;
        el.classList.add('flipping');
      }
      setTimeout(apply, 270);
    };
    // Bubbles take the height of the longest phrase so the card never jumps while cycling.
    const bubbles = [...demo.querySelectorAll('.bubble')];
    const lockSize = () => {
      const current = order[i];
      for (const b of bubbles) b.style.minHeight = '';
      const max = bubbles.map(() => 0);
      for (const lang of order) {
        show(lang, false);
        bubbles.forEach((b, n) => { max[n] = Math.max(max[n], b.offsetHeight); });
      }
      bubbles.forEach((b, n) => { b.style.minHeight = `${max[n]}px`; });
      show(current, false);
    };
    show(order[0], false);
    lockSize();
    document.fonts?.ready.then(lockSize);
    let resizeTimer;
    addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(lockSize, 150); });
    if (!reducedMotion) {
      setInterval(() => {
        if (document.hidden) return;
        i = (i + 1) % order.length;
        show(order[i], true);
      }, 2600);
    }
  }

  // Height is animated on <details> itself; closing keeps it open until the slide-up finishes.
  const slide = (details, open) => {
    const from = details.offsetHeight;
    if (details.anim) {
      details.anim.onfinish = null;
      details.anim.cancel();
    }
    if (reducedMotion) { details.open = open; return; }
    details.open = true;
    const full = details.offsetHeight;
    const css = getComputedStyle(details);
    const closed = details.querySelector('summary').offsetHeight + (full - details.clientHeight) + parseFloat(css.paddingTop) + parseFloat(css.paddingBottom);
    const to = open ? full : closed;
    details.classList.toggle('closing', !open);
    details.style.overflow = 'hidden';
    details.anim = details.animate({ height: [`${from}px`, `${to}px`] }, { duration: 320, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
    details.anim.onfinish = () => {
      details.anim = null;
      details.style.overflow = '';
      details.classList.remove('closing');
      if (!open) details.open = false;
    };
  };
  for (const faq of document.querySelectorAll('.faq')) {
    for (const details of faq.querySelectorAll('details')) {
      details.querySelector('summary').addEventListener('click', (e) => {
        e.preventDefault();
        const opening = !details.open || details.classList.contains('closing');
        if (opening) for (const other of faq.querySelectorAll('details[open]')) if (other !== details && !other.classList.contains('closing')) slide(other, false);
        slide(details, opening);
      });
    }
  }

  const zoomables = [...document.querySelectorAll('img.zoomable')];
  if (zoomables.length && typeof HTMLDialogElement === 'function') {
    const labels = document.body.dataset;
    const box = document.createElement('dialog');
    box.className = 'lightbox';
    box.innerHTML = `
      <button class="lb-close" type="button" aria-label="${labels.close || 'Close'}">×</button>
      <button class="lb-prev" type="button" aria-label="${labels.prev || 'Previous'}">‹</button>
      <button class="lb-next" type="button" aria-label="${labels.next || 'Next'}">›</button>
      <figure><img alt=""><figcaption></figcaption><span class="lb-count"></span></figure>`;
    document.body.append(box);
    const img = box.querySelector('img');
    const caption = box.querySelector('figcaption');
    const count = box.querySelector('.lb-count');
    const unique = [...new Map(zoomables.map((z) => [z.src, z])).values()];
    const single = unique.length < 2;
    box.querySelector('.lb-prev').hidden = box.querySelector('.lb-next').hidden = single;
    let current = 0;

    const open = (index) => {
      current = (index + unique.length) % unique.length;
      const src = unique[current];
      img.src = src.currentSrc || src.src;
      img.alt = src.alt;
      caption.textContent = src.alt;
      count.textContent = single ? '' : `${current + 1} / ${unique.length}`;
      if (!box.open) box.showModal();
    };

    zoomables.forEach((el) => {
      const index = unique.findIndex((u) => u.src === el.src);
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.addEventListener('click', () => open(index));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open(index);
        }
      });
    });
    box.querySelector('.lb-close').addEventListener('click', () => box.close());
    box.querySelector('.lb-prev').addEventListener('click', () => open(current - 1));
    box.querySelector('.lb-next').addEventListener('click', () => open(current + 1));
    box.addEventListener('click', (e) => {
      if (e.target === box || e.target === img || e.target.tagName === 'FIGURE') box.close();
    });
    box.addEventListener('keydown', (e) => {
      if (single) return;
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowRight') open(current + (rtl ? -1 : 1));
      if (e.key === 'ArrowLeft') open(current + (rtl ? 1 : -1));
    });
  }
})();
