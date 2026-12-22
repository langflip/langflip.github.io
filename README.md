<p align="center">
  <img src="src/assets/img/logo-512.png" alt="LangFlip" width="96" height="96">
</p>

<h1 align="center">LangFlip</h1>

<p align="center">
  <strong>Type in your language. Send in theirs.</strong><br>
  Free real-time chat &amp; voice note translation in 100+ languages — right inside your web messaging apps.
</p>

<p align="center">
  <a href="https://langflip.github.io"><img src="https://img.shields.io/badge/Website-langflip.github.io-ff5a3c?style=for-the-badge" alt="Website"></a>
  <img src="https://img.shields.io/badge/Price-Free%20%240-16a34a?style=for-the-badge" alt="Free">
  <img src="https://img.shields.io/badge/Languages-100%2B-0ea5e9?style=for-the-badge" alt="100+ Languages">
  <img src="https://img.shields.io/badge/Browsers-Chrome%20%7C%20Edge%20%7C%20Brave%20%7C%20Firefox-5b5fc7?style=for-the-badge" alt="Browsers">
</p>

<p align="center">
  <a href="https://langflip.github.io">
    <img src="src/assets/screenshots/en/whatsapp.png" alt="LangFlip translating a WhatsApp Web conversation in real time" width="820">
  </a>
</p>

---

## Supported Platforms

| Platform | Full Chat | Mini Chat / Drawer | Quotes & Captions | Voice Notes |
| --- | :---: | :---: | :---: | :---: |
| **WhatsApp Web** | Yes | — | Yes | Yes |
| **Telegram Web** (`/k/` & `/a/`) | Yes | — | Yes | Yes |
| **Discord** | Yes | — | — | — |
| **Instagram DM** | Yes | Yes | — | Yes |
| **Facebook Messenger** | Yes | Yes (facebook.com) | — | Yes |
| **X (Twitter) DM** | Yes | Yes | — | Yes |
| **Microsoft Teams** | Yes | — | Yes | — |

---

## Key Features

- **Instant translation under every message** — Incoming messages, quoted replies and photo/video captions appear in your language right next to the original.
- **Translate on Enter** — Write in your own language and press Enter; LangFlip translates and sends it in theirs.
- **Back-translation preview** — See how your translated reply will read before sending, with one-click undo.
- **Per-chat language & auto-detection** — Each chat remembers its own language, detects incoming languages automatically, and warns you if a message arrives in a different language.
- **Voice note transcription & translation** — Play a voice message and read it translated in your language using your own OpenAI, Groq or Google Gemini key.
- **Multiple engines, privacy first** — Chrome on-device translation when available, Google Translate with MyMemory fallback out of the box, and optional DeepL (with formal/informal tone). No account, no ads, no tracking; API keys stay local on your device.
- **8 interface languages & RTL** — English, Turkish, German, Spanish, French, Italian, Russian and Arabic, with automatic right-to-left alignment.

---

## Screenshots

<table>
  <tr>
    <td><img src="src/assets/screenshots/en/teams.png" alt="Microsoft Teams"></td>
    <td><img src="src/assets/screenshots/en/telegram.png" alt="Telegram Web"></td>
  </tr>
  <tr>
    <td align="center"><strong>Microsoft Teams</strong></td>
    <td align="center"><strong>Telegram Web</strong></td>
  </tr>
  <tr>
    <td><img src="src/assets/screenshots/en/facebook-mini.png" alt="Facebook mini chat"></td>
    <td><img src="src/assets/screenshots/en/voice.png" alt="Voice notes"></td>
  </tr>
  <tr>
    <td align="center"><strong>Mini Chat Windows</strong></td>
    <td align="center"><strong>Voice Note Transcription</strong></td>
  </tr>
</table>

---

## Support LangFlip

LangFlip is completely free — no paywall, no ads, no account. If it saves you from copy-pasting, you can support ongoing development with a voluntary donation:

<p>
  <a href="https://buymeacoffee.com/gorkems"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=000000" alt="Buy Me a Coffee"></a>
  <a href="https://kreosus.com/gorkemsimsek"><img src="https://img.shields.io/badge/Kreosus%20(T%C3%BCrkiye)-0b1020?style=for-the-badge&logoColor=ffffff" alt="Kreosus"></a>
</p>

---

## Building This Site Locally

Zero dependencies — plain HTML, CSS, JavaScript and Node.js 22+:

```bash
# Build the static site into public/
node scripts/build.mjs

# Regenerate site & store screenshots (requires Chrome)
node scripts/screenshots.mjs
```

Deployed automatically to [langflip.github.io](https://langflip.github.io) via GitHub Actions on every push to `main`.
