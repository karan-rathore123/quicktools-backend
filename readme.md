# QuickTools

LIVE LINK :  [t.me/master_khsr_bot](https://t.me/master_khsr_bot)

QuickTools is a Telegram-based productivity suite offering on-the-fly document conversion/manipulation and scheduled reminder notifications via a Telegram Bot and Mini App ecosystem.

## Architecture & Repository Overview

The QuickTools ecosystem consists of two decoupled Node.js services that share a single Telegram `BOT_TOKEN`:

```text
Telegram User ──► Quicktools-bot (Telegraf Polling) ──► iLovePDF API
      │
      └─ Menu Button ► Mini App Frontend (Reminders UI)
                            │  REST API (/reminder/...)
                            ▼
                  quicktools-backend (Express + MongoDB)
                            │  node-cron (runs every minute)
                            ▼
                  Telegram Bot API (sendMessage)
```

### Repositories
* **`Quicktools-bot` (File Tools Service):** A Telegraf-based Telegram bot utilizing long-polling (paired with a lightweight Express server for cloud hosting health checks). It handles user file uploads and delegates document processing to the iLovePDF API.
* **`quicktools-backend` (Reminder API & Scheduler):** An Express REST API backed by MongoDB (Mongoose) that serves the Reminders Mini App. It includes a `node-cron` worker that checks for due reminders every minute and dispatches notifications directly to users via the Telegram Bot API.

---

## Features

### Document & Image Utilities (`Quicktools-bot`)
* **Compress PDF:** Reduce PDF file sizes while maintaining quality.
* **Merge PDF:** Combine multiple PDF documents into a single file.
* **Word to PDF:** Convert `.doc`/`.docx` documents into PDFs.
* **Image to PDF:** Convert images (JPG/PNG) into PDF documents.

### Reminder System (`quicktools-backend`)
* **RESTful CRUD API:** Create, retrieve, update, and delete user reminders tied to a Telegram User ID.
* **Automated Dispatch:** Background cron scheduler checks for pending and recurring reminders every minute and delivers alerts directly in Telegram.

---

## Tech Stack

* **Runtime:** Node.js (CommonJS)
* **Web Framework:** Express 5
* **Telegram Integration:** Telegraf 4, Telegram Bot API (`axios`)
* **PDF Processing:** `@ilovepdf/ilovepdf-nodejs`
* **Database & ODM:** MongoDB Atlas, Mongoose 9
* **Task Scheduling:** `node-cron` 4
* **Configuration:** `dotenv`

---

## Getting Started

### Prerequisites
* Node.js (v18+ recommended)
* A Telegram Bot Token (via [@BotFather](https://t.me/botfather))
* An [iLovePDF Developer](https://developer.ilovepdf.com/) account (Public & Secret keys)
* A MongoDB connection URI (e.g., MongoDB Atlas)

### 1. Setting up the File-Tools Bot (`Quicktools-bot`)

1. Navigate to the bot directory and install dependencies:
   ```bash
   cd Quicktools-bot
   npm install
   ```

2. Create a `.env` file in the root of `Quicktools-bot`:
   ```env
   BOT_TOKEN=your_telegram_bot_token
   PUBLIC_KEY=your_ilovepdf_public_key
   SECRET_KEY=your_ilovepdf_secret_key
   PORT=3000
   ```

3. Start the bot:
   ```bash
   node index.js
   ```

### 2. Setting up the Reminder Backend (`quicktools-backend`)

1. Navigate to the backend directory and install dependencies:
   ```bash
   cd quicktools-backend
   npm install
   ```

2. Create a `.env` file in the root of `quicktools-backend`:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   BOT_TOKEN=your_telegram_bot_token
   PORT=5000
   ```

3. Start the API server and cron scheduler:
   ```bash
   node index.js
   ```

---

## API Endpoints (`quicktools-backend`)

Base path: `/reminder`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/reminder/:telegramId` | Retrieve all reminders for a specific Telegram user. |
| `POST` | `/reminder` | Create a new reminder. |
| `PUT` / `PATCH` | `/reminder/:id` | Update an existing reminder by its database ID. |
| `DELETE` | `/reminder/:id` | Delete a reminder by its database ID. |
