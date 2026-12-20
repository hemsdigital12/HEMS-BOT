# 💙 HEMS-BOT — WhatsApp Bot by Hems Digital

[![Node.js](https://img.shields.io/badge/Node.js-20%2B-1E88E5?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Baileys](https://img.shields.io/badge/WhatsApp-Baileys-1E88E5?logo=whatsapp&logoColor=white)](https://github.com/WhiskeySockets/Baileys)
[![Website](https://img.shields.io/badge/Website-hemsdigital.com.ng-0D47A1)](https://hemsdigital.com.ng)

**HEMS-BOT** is a modular WhatsApp bot built and powered by **[Hems Digital](https://hemsdigital.com.ng)**. It brings AI chat, AI media generation, social-media downloads, group tools, news, games, anime information and everyday utilities into WhatsApp.

| Detail | Information |
| --- | --- |
| Product | HEMS-BOT |
| Developer | [Hems Digital](https://hemsdigital.com.ng) |
| Website | https://hemsdigital.com.ng |
| Owner contact | [WhatsApp +2348060663128](https://wa.me/2348060663128) |

## Features

- **AI Chat:** ask questions, translate and summarize using configured AI providers.
- **AI Media:** generate images from prompts and convert text to speech.
- **News Desk:** headlines from Nigerian and international news feeds.
- **Group Tools:** group info, invite links, tagging, member management, antilink and warnings.
- **Downloads:** public media from Facebook, Instagram, TikTok, X/Twitter and YouTube.
- **Fun and Games:** calculator, polls, trivia, riddles, jokes, facts and more.
- **Anime tools:** search, rankings, schedules, art and reaction GIFs.
- **Status Tools:** owner-controlled status drafts, auto-view and reactions.

**202 commands in 18 menu sections.** Send `.menu` in WhatsApp to see them all.

## Quick start

### Requirements

- Node.js **20.9 or newer**
- npm
- A WhatsApp account to link to HEMS-BOT

### Install

~~~bash
git clone https://github.com/hemsdigital12/HEMS-BOT.git
cd HEMS-BOT
npm install
cp .env.example .env
npm start
~~~

On first start the terminal asks for your WhatsApp number (country code + digits, e.g. `2348060663128`) and prints a one-time pairing code. On your phone open **WhatsApp → Settings → Linked devices → Link a device → Link with phone number instead** and enter the code. You can also set `PAIRING_NUMBER` in `.env` to skip the prompt.

The pairing code and the `auth_info_baileys` folder are sensitive. Never share or commit them.

## Configuration

| Variable | Purpose | Default |
| --- | --- | --- |
| BOT_NAME | Bot display name | HEMS-BOT |
| BOT_VERSION | Displayed version | 1.0.0 |
| PREFIX | Command prefix (any non-empty string) | . |
| OWNER_NAME | Owner / developer name | Hems Digital |
| OWNER_NUMBER | Owner WhatsApp number, digits only | 2348060663128 |
| BOT_URL | Website shown in the menu | https://hemsdigital.com.ng |
| BOT_IMAGE_URL | Direct link to your blue menu image (PNG/JPG). Empty = text-only menu | empty |
| CHANNEL_NAME / CHANNEL_JID | Optional: your own WhatsApp channel | Hems Digital / empty |
| FEI_SESSION_DIR | WhatsApp authentication directory | ./auth_info_baileys |
| FEI_DATA_DIR | Local writable data directory | ./data |
| DATABASE_URL | Optional PostgreSQL connection | empty |

Never commit a real `.env` file, WhatsApp authentication files, database URLs or provider API keys.

## Tests

~~~bash
npm run check
npm test
~~~

## Privacy

HEMS-BOT does not collect group-chat history, does not track presence and does not include read-receipt controls. Anti-delete, greetings, status auto-view and status reactions are all **off by default** and controlled by the owner or group admins. Send `.privacy` in WhatsApp for details.

## Credits

HEMS-BOT is customized from the open-source **FEI XMD** bot by [Benfei Tech](https://benfeitech.com) and uses the [WhiskeySockets Baileys](https://github.com/WhiskeySockets/Baileys) library.

---

**HEMS-BOT — WhatsApp automation by Hems Digital.**

⚡ *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ʜᴇᴍs ᴅɪɢɪᴛᴀʟ*
