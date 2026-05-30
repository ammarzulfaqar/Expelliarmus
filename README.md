# 🤝 ChipIn

> Split bills. Track payments. Stay friends.

A polished, mobile-first bill-splitting and payment tracker — no login required, no backend, just share a link.

## Features

- **Create bills** in 3 steps — category, participants, payment info
- **Equal or custom splits** across any number of people
- **Shareable bill codes** — send via WhatsApp, iMessage, anywhere
- **Member payment confirmation** — tap your name, confirm you've paid
- **Organiser dashboard** — live progress ring, toggle paid/unpaid, nudge pending payers
- **WhatsApp-ready messages** — one-tap copy for share & nudge messages
- **Recent bills** — quick access on the home screen
- **Persistent storage** — bills survive page refreshes
- **Confetti** on bill creation and 100% collection 🎉
- Supports **7 currencies** and **7 payment methods** (PayNow, GrabPay, Venmo, etc.)

## Tech Stack

- React 18 (single JSX file, no external UI libs)
- CSS-in-JS with CSS custom properties design system
- `window.storage` API for persistence
- Google Fonts: Instrument Serif + Plus Jakarta Sans + JetBrains Mono

## Getting Started

```bash
npm install
npm start
```

## Usage

1. **Organiser** creates a bill → gets an 8-char Bill Code + Organiser Key
2. **Share** the code or link with participants
3. **Participants** enter the code → tap their name → confirm payment
4. **Organiser** re-accesses the dashboard anytime with Bill Code + Organiser Key

## License

MIT
