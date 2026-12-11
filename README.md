
# 🚀 GOONDENG BAILEYS

<p align="center">
  <img src="https://j.top4top.io/p_3965u41qq1.jpg" width="160" alt="GOONDENG BAILEYS">
</p>

<p align="center">
  <b>Advanced WhatsApp Web API Library</b><br>
  Modified Baileys by GOONDENG
</p>

<p align="center">
  <img src="https://img.shields.io/github/stars/GOONDENGOffcReal/baileys?style=for-the-badge">
  <img src="https://img.shields.io/github/forks/GOONDENGOffcReal/baileys?style=for-the-badge">
  <img src="https://img.shields.io/github/license/GOONDENGOffcReal/baileys?style=for-the-badge">
  <img src="https://img.shields.io/badge/Node.js-21%2B-green?style=for-the-badge">
</p>

---

## 📖 Introduction

GOONDENG BAILEYS is a modified WhatsApp Web API library based on WhiskeySockets Baileys, developed by GOONDENG.

Designed for WhatsApp bot developers with enhanced messaging capabilities, Rich Messages, authentication support, media processing, and additional WhatsApp features.

---

## 📦 Installation

GOONDENG BAILEYS can be installed directly from GitHub.

### Method 1 — GitHub Installation (Recommended)

Install using npm:

```bash
npm install github:GOONDENGOffcReal/baileys
```

### Method 2 — Package.json

Add the following configuration to your `package.json`:

```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "github:GOONDENGOffcReal/baileys",
    "jimp": "^1.6.1"
  }
}
```

### Import Library

Import the library in your main JavaScript file:

```js
const {
  default: makeWASocket,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  DisconnectReason,
  Browsers
} = require("@whiskeysockets/baileys");
```

---

## ⚙️ Requirements

- Node.js 21+
- npm
- Git
- Internet connection

---

## ✨ Features

- Improved Connection Handling
- Pairing Code Authentication
- QR Code Authentication
- Rich Message Support
- Extended WhatsApp Message Types
- LID & PN Support
- Username Fetching
- Group Management
- Participant Support
- Newsletter Support
- Enhanced Socket Configuration
- Multi-File Authentication
- Event Handling
- Media Message Support
- Message Quoting
- Media Processing

---

## 🔐 Authentication

Supported authentication methods:

- QR Code Authentication
- Pairing Code Authentication
- Multi-File Auth State
- Session Management

### Example Authentication

```js
const {
  default: makeWASocket,
  useMultiFileAuthState
} = require("@whiskeysockets/baileys");

async function startBot() {
  const { state, saveCreds } =
    await useMultiFileAuthState("./session");

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true
  });

  sock.ev.on("creds.update", saveCreds);

  return sock;
}

startBot();
```

---

## 💬 Messaging Support

Supported message types:

- Text Messages
- Image Messages
- Video Messages
- Audio Messages
- Voice Note Messages
- Document Messages
- Sticker Messages
- Location Messages
- Contact Messages
- Reply Messages
- Forward Messages
- Reaction Messages
- Poll Messages
- Group Messages
- Newsletter Messages
- Rich Messages
- Interactive Messages

---

## 📸 Media Messaging

### Send Text

```js
await sock.sendMessage(jid, {
  text: "Hello from GOONDENG BAILEYS!"
});
```

### Send Image

```js
await sock.sendMessage(jid, {
  image: { url: "./image.jpg" },
  caption: "GOONDENG BAILEYS"
});
```

### Send Video

```js
await sock.sendMessage(jid, {
  video: { url: "./video.mp4" },
  caption: "Video Message"
});
```

### Send Audio

```js
await sock.sendMessage(jid, {
  audio: { url: "./audio.mp3" },
  mimetype: "audio/mpeg"
});
```

### Send Voice Note

```js
await sock.sendMessage(jid, {
  audio: { url: "./audio.mp3" },
  mimetype: "audio/mpeg",
  ptt: true
});
```

### Send Document

```js
await sock.sendMessage(jid, {
  document: { url: "./document.pdf" },
  mimetype: "application/pdf",
  fileName: "GOONDENG.pdf"
});
```

### Send Sticker

```js
await sock.sendMessage(jid, {
  sticker: { url: "./sticker.webp" }
});
```

### Send GIF

```js
await sock.sendMessage(jid, {
  video: { url: "./animation.mp4" },
  gifPlayback: true,
  caption: "GOONDENG GIF"
});
```

---

## 📍 Location & Contact

### Send Location

```js
await sock.sendMessage(jid, {
  location: {
    degreesLatitude: -7.0,
    degreesLongitude: 109.0
  }
});
```

### Send Contact

```js
await sock.sendMessage(jid, {
  contacts: {
    displayName: "GOONDENG",
    contacts: [{
      vcard: [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "FN:GOONDENG",
        "TEL;type=CELL:+6281234567890",
        "END:VCARD"
      ].join("\n")
    }]
  }
});
```

---

## ↩️ Reply Message

Reply to an existing message using the `quoted` option.

```js
await sock.sendMessage(jid, {
  text: "This is a reply message."
}, {
  quoted: message
});
```

---

## 🔁 Forward Message

Forward an existing message:

```js
await sock.sendMessage(jid, {
  forward: message
});
```

---

## ❤️ Reaction Message

Send a reaction to an existing message:

```js
await sock.sendMessage(jid, {
  react: {
    text: "❤️",
    key: message.key
  }
});
```

---

## 📊 Poll Message

Create a poll:

```js
await sock.sendMessage(jid, {
  poll: {
    name: "GOONDENG BAILEYS",
    values: [
      "Option 1",
      "Option 2",
      "Option 3"
    ],
    selectableCount: 1
  }
});
```

---

## 👥 Group Management

Supported group operations include:

- Create Group
- Update Group Subject
- Update Group Description
- Add Participants
- Remove Participants
- Promote Participants
- Demote Participants
- Get Group Metadata
- Get Group Invite Code

### Get Group Metadata

```js
const metadata = await sock.groupMetadata(jid);

console.log(metadata);
```

### Update Group Subject

```js
await sock.groupUpdateSubject(
  jid,
  "GOONDENG BAILEYS"
);
```

### Update Group Description

```js
await sock.groupUpdateDescription(
  jid,
  "Official GOONDENG BAILEYS"
);
```

### Add Participants

```js
await sock.groupParticipantsUpdate(
  jid,
  ["6281234567890@s.whatsapp.net"],
  "add"
);
```

---

## 👤 Participant Message

Example usage:

```js
await sock.sendMessage(m.chat, {
  text: "GOONDENG #1"
}, {
  noSelfSync: true
});

await sock.relayMessage(m.chat, {
  text: "GOONDENG #1"
}, {
  noSelfSync: true
});
```

The `noSelfSync: true` option provides additional participant-related message handling in compatible package versions.

---

## 📢 Newsletter Support

Newsletter-related functionality includes:

- Newsletter Metadata
- Newsletter Following
- Newsletter Unfollowing
- Newsletter Message Handling

Example:

```js
await sock.newsletterFollow(
  "120363000000000000@newsletter"
);
```

---

## 🔎 LID & PN Support

GOONDENG BAILEYS includes additional support for:

- LID Identification
- Phone Number Identification
- LID & PN Conversion
- User Information
- Username Fetching
- Participant Information

---

## ⚡ Advanced Features

- Enhanced Socket Configuration
- Multi-Session Authentication
- Connection Management
- Event Handling
- Message Processing
- Media Processing
- Extended Messaging Support
- Group Management
- Newsletter Support
- LID & PN Conversion
- Username Fetching

---

## 📡 Event Handling

Listen for incoming messages:

```js
sock.ev.on("messages.upsert", async ({ messages, type }) => {
  if (type !== "notify") return;

  for (const message of messages) {
    if (!message.message) continue;

    console.log(
      "New Message:",
      message.key.remoteJid
    );
  }
});
```

### Connection Update

```js
sock.ev.on("connection.update", (update) => {
  const { connection, lastDisconnect } = update;

  if (connection === "open") {
    console.log("WhatsApp Connected!");
  }

  if (connection === "close") {
    console.log("WhatsApp Disconnected!");
  }
});
```

---

## 🛠️ Socket Configuration

Example socket configuration:

```js
const sock = makeWASocket({
  auth: state,
  browser: Browsers.macOS("Safari"),
  printQRInTerminal: true,
  syncFullHistory: false
});
```

---

## ⚠️ Important Notes

- Install the package directly from GitHub.
- Use only one installation method.
- Keep your WhatsApp session credentials private.
- Make sure your Node.js version meets the package requirements.
- Check compatibility before updating.
- Some additional features may depend on the installed package version.
- Test additional features before using them in production.
- Use WhatsApp features responsibly.

---

## 🆘 Support & Contact

Having trouble installing or configuring GOONDENG BAILEYS?

Contact the developer for assistance.

- Developer: [@goondeng_real](https://t.me/goondeng_real)
- Update Channel: [@codexcomunityx](https://t.me/infobaileys)

---

<p align="center">
  <b>🚀 GOONDENG BAILEYS</b><br>
  Modified WhatsApp Web API By GOONDENG
  <br><br>
  Made with ❤️ by GOONDENG
</p>
