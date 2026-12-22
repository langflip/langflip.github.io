// Renders a platform mockup with the extension UI classes (ext-styles.css is a copy of the extension's content styles.css).
// URL: scene.html?scene=whatsapp&lang=en&mode=store|site
(() => {
  const params = new URLSearchParams(location.search);
  const sceneId = params.get('scene') || 'whatsapp';
  const rawLang = params.get('lang') || 'en';
  const lang = window.CT_MOCK_UI[rawLang] ? rawLang : 'en';
  const mode = params.get('mode') === 'site' ? 'site' : 'store';
  const scene = window.CT_SCENES[sceneId];
  const ui = window.CT_MOCK_UI[lang];

  const ICON = {
    translate:
      'M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z',
    eye: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
    mic: 'M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z',
    send: 'M2.01 21L23 12 2.01 3 2 10l15 2-15 2z',
    plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    smile: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z',
    search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    dots: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    phone: 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z',
    play: 'M8 5v14l11-7z',
    close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
    mail: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
    bell: 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
    user: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'
  };

  const svg = (name, size = 22) =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="currentColor" d="${ICON[name]}"/></svg>`;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const initials = (name) => name.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();
  const avatar = (name, color, size = 40) =>
    `<span class="av" style="--av:${color};width:${size}px;height:${size}px;font-size:${Math.round(size * 0.38)}px">${esc(initials(name))}</span>`;
  const label = () => `${scene.lang[0].toUpperCase()} → ${ui.native}`;

  const langWrap = (extra = '') =>
    `<div class="ct-lang-wrap ct-active ${extra}"><select class="ct-lang-select"><option selected>${esc(scene.lang[1])}</option></select><span class="ct-warn-icon" hidden>⚠</span><button class="ct-eye" type="button">${svg('eye', 14)}</button></div>`;

  const translation = (text) =>
    `<div class="ct-translation" dir="auto"><div class="ct-translation-label">${label()}</div><div class="ct-translation-text">${esc(text)}</div></div>`;

  const translateBtn = (state = 'ct-auto') => `<button class="ct-send-translate ${state}" type="button">${svg('translate', 22)}</button>`;

  const voiceBox = (v) =>
    `<div class="ct-voice" dir="auto"><div class="ct-voice-label">${svg('mic', 12)} ${esc(ui.voiceLabel)}</div><div class="ct-voice-text">${esc(v.text)}</div><div class="ct-translation-label">${label()}</div><div class="ct-voice-translation">${esc(v.t[lang])}</div></div>`;

  const voiceBubble = (v) =>
    `<div class="voice-player"><span class="vp-play">${svg('play', 22)}</span><span class="vp-wave">${Array.from({ length: 34 }, (_, i) => `<i style="height:${6 + ((i * 7) % 17)}px"></i>`).join('')}</span><span class="vp-dur">${v.duration}</span></div>${voiceBox(v)}`;

  function bubbles(messages) {
    return messages
      .map((m) => {
        const body = m.voice ? voiceBubble(m.voice) : `<div class="text" dir="auto">${esc(m.text)}</div>${translation(m.t[lang])}`;
        const time = m.time ? `<span class="time">${m.time}${m.in ? '' : ' <b class="ticks">✓✓</b>'}</span>` : '';
        return `<div class="row ${m.in ? 'in' : 'out'}"><div class="bubble">${body}${time}</div></div>`;
      })
      .join('');
  }

  function discordMessages(messages) {
    const me = 'alex';
    return messages
      .map((m) => {
        const name = m.in ? scene.contact.name : me;
        const color = m.in ? scene.contact.color : '#f97316';
        return `<div class="dc-msg">${avatar(name, color, 40)}<div class="dc-body"><div class="dc-name">${esc(name)} <time>${m.time}</time></div><div class="text" dir="auto">${esc(m.text)}</div>${translation(m.t[lang])}</div></div>`;
      })
      .join('');
  }

  function composer() {
    let input;
    let btn = translateBtn(scene.composer ? 'ct-auto' : '');
    if (scene.composerTranslated) {
      input = `<div class="input typed" dir="auto">${esc(scene.composerTranslated)}</div>`;
      btn = translateBtn('ct-translated');
    } else if (scene.composer) {
      input = `<div class="input typed" dir="auto">${esc(scene.composer[lang])}<span class="caret"></span></div>`;
    } else {
      input = `<div class="input placeholder">${esc(ui.typeMessage)}</div>`;
    }
    const tip = scene.tooltip ? `<div class="tip">${esc(ui.btnAuto.replace('{lang}', scene.lang[1]))}</div>` : '';
    const preview = scene.preview
      ? `<div class="ct-preview mock-preview" dir="auto"><div class="ct-preview-head"><span class="ct-preview-label">${esc(ui.backReads)}</span><button class="ct-preview-undo" type="button">${esc(ui.undo)}</button><button class="ct-preview-close" type="button">×</button></div><div class="ct-preview-text">${esc(scene.preview[lang])}</div></div>`
      : '';
    return `<footer class="composer">${preview}<span class="cicon">${svg('plus', 24)}</span><span class="cicon">${svg('smile', 24)}</span>${input}<span class="btn-anchor">${tip}${btn}</span><span class="cicon send">${svg(scene.composer || scene.composerTranslated ? 'send' : 'mic', 24)}</span></footer>`;
  }

  function sideList() {
    return scene.chats
      .map(
        ([name, color, last, time], i) =>
          `<li class="${i === 0 ? 'active' : ''}">${avatar(name, color, scene.platform === 'discord' ? 32 : 46)}<div class="cl-main"><div class="cl-top"><span class="cl-name">${esc(name)}</span><span class="cl-time">${esc(time)}</span></div>${last ? `<div class="cl-last">${esc(last)}</div>` : ''}</div></li>`
      )
      .join('');
  }

  function fullApp() {
    const p = scene.platform;
    const msgs = p === 'discord' ? discordMessages(scene.messages) : bubbles(scene.messages);
    const rail =
      p === 'discord'
        ? `<nav class="dc-rail"><span class="dc-home"></span><i></i>${['#5865f2', '#22c55e', '#f59e0b', '#ec4899'].map((c) => `<span class="dc-server" style="background:${c}"></span>`).join('')}</nav>`
        : p === 'instagram' || p === 'x'
          ? `<nav class="icon-rail">${['home', 'search', 'bell', 'mail', 'user'].map((n, i) => `<span class="${n === 'mail' ? 'on' : ''}">${svg(n, 26)}</span>`).join('')}</nav>`
          : p === 'teams'
            ? `<nav class="icon-rail tm-rail">${['bell', 'mail', 'user', 'home'].map((n) => `<span class="${n === 'mail' ? 'on' : ''}">${svg(n, 24)}</span>`).join('')}</nav>`
            : '';
    const sideTitle = p === 'discord' ? ui.dms : p === 'whatsapp' || p === 'teams' ? ui.chats : p === 'telegram' ? '' : ui.messages;
    return `
      <div class="app app-${p} ct-platform-${p}">
        ${rail}
        <aside class="side">
          <div class="side-head">${sideTitle ? `<div class="side-title">${sideTitle}</div>` : ''}<div class="search">${svg('search', 18)}<span>${esc(ui.search)}</span></div></div>
          <ul class="chat-list">${sideList()}</ul>
        </aside>
        <section class="pane${scene.preview ? ' has-preview' : ''}">
          <header class="pane-head">
            ${p === 'discord' ? '<span class="dc-at">@</span>' : avatar(scene.contact.name, scene.contact.color, 40)}
            <div class="who"><div class="name-row"><span class="name">${esc(scene.contact.name)}</span></div>${p === 'discord' ? '' : `<div class="status">${esc(ui.online)}</div>`}</div>
            <div class="head-icons">${langWrap()}${svg('phone', 22)}${svg('search', 22)}${svg('dots', 22)}</div>
          </header>
          <div class="msgs">${msgs}</div>
          ${composer()}
        </section>
      </div>`;
  }

  function feedCard(i) {
    const widths = [92, 78, 85, 60];
    return `<article class="feed-card"><div class="fc-head">${avatar(['Nora Lind', 'Travel Today', 'Mert K.'][i % 3], ['#f97316', '#0ea5e9', '#22c55e'][i % 3], 40)}<div><b class="sk" style="width:120px"></b><b class="sk sm" style="width:70px"></b></div></div>${widths.map((w) => `<b class="sk line" style="width:${w - i * 3}%"></b>`).join('')}<div class="fc-img" style="--h:${200 + i * 20}deg"></div></article>`;
  }

  function miniApp() {
    const isX = scene.mini === 'x';
    const msgs = bubbles(scene.messages);
    const win = `
      <div class="mini-win ${isX ? 'mini-x' : 'mini-fb'} ct-platform-${scene.platform}">
        <header class="mini-head">${avatar(scene.contact.name, scene.contact.color, 32)}<div class="mini-name">${esc(scene.contact.name)}<small>${esc(ui.online)}</small></div><span class="mini-icons">${svg('phone', 18)}${svg('close', 18)}</span></header>
        ${langWrap('ct-block')}
        <div class="msgs">${msgs}</div>
        ${composer()}
      </div>`;
    if (isX) {
      return `
        <div class="app app-xhome">
          <nav class="icon-rail big">${['home', 'search', 'bell', 'mail', 'user'].map((n) => `<span class="${n === 'home' ? 'on' : ''}">${svg(n, 28)}</span>`).join('')}</nav>
          <section class="timeline"><div class="tl-tabs"><span class="on">${esc(ui.forYou)}</span><span>${esc(ui.following)}</span></div>${[0, 1, 2].map((i) => `<article class="tweet">${avatar(['Dev Weekly', 'Priya', 'Leo'][i], ['#f91880', '#00ba7c', '#ffd400'][i], 40)}<div class="tw-body"><b class="sk" style="width:${160 - i * 20}px"></b><b class="sk line" style="width:95%"></b><b class="sk line" style="width:${80 - i * 10}%"></b>${i === 0 ? '<div class="fc-img" style="--h:210deg;height:150px"></div>' : ''}</div></article>`).join('')}</section>
          <aside class="trends"><div class="search">${svg('search', 18)}<span>${esc(ui.search)}</span></div><div class="trend-box">${[0, 1, 2, 3].map(() => '<b class="sk line" style="width:70%"></b><b class="sk sm" style="width:40%"></b>').join('')}</div></aside>
          ${win}
        </div>`;
    }
    return `
      <div class="app app-fbhome">
        <header class="fb-top"><span class="fb-logo">f</span><div class="search">${svg('search', 18)}<span>${esc(ui.search)}</span></div><div class="fb-tabs">${['home', 'user', 'bell'].map((n, i) => `<span class="${i === 0 ? 'on' : ''}">${svg(n, 26)}</span>`).join('')}</div><span class="fb-me">${avatar('Alex Morgan', '#6366f1', 36)}</span></header>
        <div class="fb-body">
          <aside class="fb-left">${['Alex Morgan', 'Friends', 'Groups', 'Marketplace', 'Memories'].map((n, i) => `<div class="fb-link">${avatar(n, ['#6366f1', '#0ea5e9', '#22c55e', '#f59e0b', '#ec4899'][i], 32)}<span>${esc(n)}</span></div>`).join('')}</aside>
          <main class="fb-feed"><div class="feed-card composer-card">${avatar('Alex Morgan', '#6366f1', 40)}<span class="fake-input">${esc(ui.feed)}</span></div>${feedCard(0)}${feedCard(1)}</main>
          <aside class="fb-right"><div class="side-title">${esc(ui.contacts)}</div>${['Ahmed Hassan', 'Nora Lind', 'Mert K.', 'Julia P.', 'Sam Lee'].map((n, i) => `<div class="fb-link">${avatar(n, ['#16a34a', '#f97316', '#22c55e', '#a855f7', '#0ea5e9'][i], 32)}<span>${esc(n)}</span></div>`).join('')}</aside>
        </div>
        ${win}
      </div>`;
  }

  const app = scene.mini ? miniApp() : fullApp();
  const frame = `
    <div class="browser">
      <div class="browser-bar"><span class="dots"><i></i><i></i><i></i></span><span class="url">🔒 ${esc(scene.url)}</span><span class="ext-icon"><img src="../src/assets/img/logo.png" alt=""></span></div>
      <div class="browser-body">${app}</div>
    </div>`;

  document.documentElement.lang = lang;
  document.body.className = `mode-${mode}`;
  document.body.innerHTML =
    mode === 'store'
      ? `<div class="stage"><div class="cap"><img class="cap-logo" src="../src/assets/img/logo.png" alt=""><div><h1>${esc(scene.caption[lang][0])}</h1><p>${esc(scene.caption[lang][1])}</p></div></div>${frame}</div>`
      : frame;
})();
