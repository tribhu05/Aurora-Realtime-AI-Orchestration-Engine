# Aurora — Voice-First AI Workspace

<div align="center">

[![License: Source-Available](https://img.shields.io/badge/License-Source--Available-amber.svg)](LICENSE)
[![Creator: Tribhuwan Singh](https://img.shields.io/badge/Creator-Tribhuwan%20Singh-blue.svg)](https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine)
[![Node: v18+](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org)
[![TTS: Rime.ai](https://img.shields.io/badge/TTS-Rime.ai-blueviolet.svg)](https://rime.ai)
[![LLM: Gemini / Groq](https://img.shields.io/badge/LLM-Gemini%20%7C%20Groq-orange.svg)](https://deepmind.google/technologies/gemini/)
[![Research: SerpApi](https://img.shields.io/badge/Research-SerpApi-ffaa00.svg)](https://serpapi.com)
[![Barge--In: Sub--2ms](https://img.shields.io/badge/Barge--In-%3C%202ms%20Mute-emerald.svg)](#-sub-2ms-barge-in--generation-fencing)

**A calm, full-duplex conversational voice-first AI workspace featuring sub-2ms hardware barge-in, dual-channel output, streaming project scaffolding, and a refined developer aesthetic inspired by Linear and Raycast.**

**Original Creator:** Tribhuwan Singh (2026) • [GitHub Repository](https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine)

[Quick Start](#-quick-start) • [Architecture](#-dual-channel-architecture) • [Features](#-key-features) • [Testing](#-verification--testing) • [License & Branding](#-license--attribution)

</div>

---

## 🌐 Live Demo & Visual Showcase

Try Aurora live in your browser:
- **Production Web App (Vercel)**: [https://aurora-realtime-ai-orchestration-en.vercel.app](https://aurora-realtime-ai-orchestration-en.vercel.app)
- **Backend WebSocket Server**: Deployable to [Railway](https://railway.app) / Render for persistent, full-duplex WebSocket connections and streaming Rime TTS.

> In cloud environments without persistent WebSocket backends, Aurora automatically falls back to high-throughput HTTP turn inference with native browser speech synthesis.

---

## 📸 Production Interface & Visual Evidence

<div align="center">
  <h3>1. Real-Time SerpApi Grounded Research Turn</h3>
  <img src="docs/screenshots/02-serpapi-live-research-turn.png" alt="Live SerpApi Research Turn in Aurora" width="850" />
  <p><em>Production turn on Vercel: Aurora detects research intent, queries Google News Wire via SerpApi, grounds multi-sector findings with 2026 inline hyperlinked citations (Nature, Parkinson's Foundation), renders interactive source cards, and speaks a natural summary via Rime TTS.</em></p>
</div>

<br/>

<div align="center">
  <table width="100%">
    <tr>
      <td width="50%" align="center">
        <h3>2. Live Intel: Tool Activity & Timing</h3>
        <img src="docs/screenshots/03-live-intel-tool-activity.png" alt="Live Tool Activity & Execution Latencies" width="100%" />
        <p><em>Real-time tool execution inspector showing live SerpApi execution states, query formulation, and millisecond latency telemetry (e.g. Google News Wire: 5071ms).</em></p>
      </td>
      <td width="50%" align="center">
        <h3>3. Live Intel: Research Findings</h3>
        <img src="docs/screenshots/04-live-intel-research-findings.png" alt="Live Research Findings Index" width="100%" />
        <p><em>Indexed source card registry displaying real-time publication timestamps, direct source links, and one-click copy & explore capabilities.</em></p>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <h3>4. Contextual Agentic Actions</h3>
        <img src="docs/screenshots/05-contextual-agent-actions.png" alt="Contextual Source Follow-up Actions" width="100%" />
        <p><em>Autonomous agentic workflows triggered on any SerpApi source: Summarize, Explain Important Findings, Extract Implementation Steps, Compare Sources, and Find Supporting Research.</em></p>
      </td>
      <td width="50%" align="center">
        <h3>5. Multilingual Indian Voice Studio</h3>
        <img src="docs/screenshots/06-voice-studio-multilingual-rime.png" alt="Rime Multilingual Voice Studio" width="100%" />
        <p><em>Rime TTS studio featuring native Indian English, Hindi, and Hinglish models (Taru, Nadi, Hawa, Hawk, Ironwood, Astra) tailored for Indian developers.</em></p>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <h3>6. Live Telemetry & Latency HUD</h3>
        <img src="docs/screenshots/08-telemetry-latency-hud.png" alt="Live Telemetry and Latency HUD" width="100%" />
        <p><em>Live production latency monitor displaying real-time LLM timings, TTS synthesis, model engines (Mist v3, Coda), and verified <strong>0.05ms hardware barge-in mute</strong>.</em></p>
      </td>
      <td width="50%" align="center">
        <h3>7. Zero-Friction Pre-Configured Keys</h3>
        <img src="docs/screenshots/09-zero-friction-settings-keys.png" alt="Pre-configured Zero-friction Keys Engine" width="100%" />
        <p><em>Instant evaluation for hackathon judges: pre-configured active keys for Gemini 3.5, Rime, and SerpApi (with one-click "Test Search" and full custom key override support).</em></p>
      </td>
    </tr>
  </table>
</div>

<br/>

<div align="center">
  <h3>8. Persistent Multi-Turn Conversation History (SQLite WAL)</h3>
  <img src="docs/screenshots/07-conversation-history-persistence.png" alt="Persistent Conversation History with SQLite" width="850" />
  <p><em>Persistent session storage powered by SQLite WAL mode: full conversation history, search filter, turn metrics, timestamps, and authentic bilingual Hindi/Hinglish chat logs.</em></p>
</div>

<br/>

<div align="center">
  <h3>9. Linear & Raycast Inspired Workspace</h3>
  <img src="docs/screenshots/01-aurora-hero-workspace.png" alt="Aurora Hero Workspace Experience" width="850" />
  <p><em>Clean, distraction-free hero experience featuring ambient 3D audio-reactive orb, live connection badges, and quick-action prompt chips.</em></p>
</div>

---

## 🌟 Overview

Aurora bridges the gap between fast conversational voice assistants and developer productivity workspaces.

Traditional voice assistants attempt to read everything aloud—resulting in awkward recitations of code syntax, URLs, and tables. Aurora decouples interaction into two synchronized channels:

$$\text{Voice Input} \longrightarrow \text{AI Engine} \longrightarrow \begin{cases} \textbf{Spoken Channel:} & \text{Concise conversational confirmations via Rime TTS } (< 20\text{ words}) \\ \textbf{Visual Workspace:} & \text{Syntax-highlighted code, responsive tables, markdown, and live tasks} \end{cases}$$

When you speak, Aurora answers with brief spoken confirmation while instantly rendering formatted code, comparison tables, or streaming project tasks in the central workspace. If you speak mid-turn, hardware-level muting silences speech in **under 2 milliseconds** with strict generation fencing.

---

## ⚡ Key Features

### 1. 🧭 Intelligent Response Routing (VOICE, TEXT, HYBRID)
Aurora dynamically classifies every request into exactly one of three response modalities in a single-pass inference:
- 🟢 **VOICE (`Speaking`)**: For short, conversational, and conceptual inquiries (factual lookups, definitions, yes/no queries, greetings). Aurora speaks a natural, direct answer via Rime TTS (strictly budgeted $\le 35$ words) and renders a clean transcript bubble.
- 🔵 **TEXT (`Written in workspace`)**: When answers benefit heavily from visual layout (code generation, comparison tables, JSON schemas, extensive documentation). Aurora renders rich interactive syntax-highlighted code or GFM tables in the workspace, while Rime TTS speaks *only* a brief spoken confirmation ($\le 20$ words). Raw code and table syntax are **never** read aloud.
- 🟣 **HYBRID (`Speaking + Workspace`)**: When the user benefits from both vocal explanation and visual artifacts (e.g. concept explanation + code implementation, system comparison + architectural recommendation). Rime speaks a high-level summary ($10-25$ words), paired with a complete visual artifact in the workspace.
- 🛡️ **Deterministic Safety Corrections**: Server-side guardrails validate model outputs before reaching TTS. If an LLM hallucination marks code as `VOICE`, the system automatically elevates it to `TEXT` or `HYBRID`, sanitizing raw syntax so Rime never speaks code.

### 2. 🎙️ Dual-Channel Separation
- **Spoken Channel**: Uses **Rime TTS** (`mistv3` sub-100ms model) to speak natural, conversational responses. Aurora **never** reads raw code symbols, markdown syntax, or table pipes aloud.
- **Visual Channel**: Rich interactive artifacts render directly in the conversation timeline:
  - 💻 **Syntax-Highlighted Code Blocks** (C++, Python, JavaScript, TypeScript, SQL, HTML, CSS, JSON, Bash) with 1-click clipboard copy.
  - 📊 **Responsive Comparison Tables** with GFM formatting and horizontal scrolling.
  - 📝 **Structured Markdown** with clean typography, bullet points, and quotes.

<div align="center">
  <img src="docs/screenshots/02-serpapi-live-research-turn.png" alt="Dual-Channel Live Turn Evidence" width="850" />
  <p><em><strong>Dual-Channel Separation in Action</strong>: Aurora answers with a concise spoken Rime summary while rendering 2026 hyperlinked citations (Nature, Parkinson's Foundation) and interactive source cards in the workspace.</em></p>
</div>

<br/>

### 3. ⚡ Sub-2ms Barge-In & Monotonic Generation Fencing
- **Zero-Latency Audio Cutoff**: The moment microphone VAD detects user speech during assistant playback, the client-side Web Audio `GainNode` is clamped to zero synchronously ($< 2\text{ms}$), silencing playback before network roundtrips.
- **Server Request Cancellation**: The server terminates in-flight LLM calls and Rime TTS requests via `AbortController.abort()`.
- **Monotonic Fencing**: Every turn increments a `generationId`. Stale or delayed packets from cancelled turns are discarded by both client and server ($100\%$ stale packet protection).

<div align="center">
  <img src="docs/screenshots/08-telemetry-latency-hud.png" alt="Empirical Barge-In Hardware Mute Telemetry" width="550" />
  <p><em><strong>Sub-Millisecond Hardware Barge-In Verified</strong>: Live production Telemetry HUD recording an empirical <strong>0.05ms hardware barge-in mute</strong> (instant <code>GainNode</code> zeroing).</em></p>
</div>

<br/>

### 4. 🛠️ Multi-Step Task Execution Engine
- **Streaming Scaffolding Tasks**: Say *"Create an Express REST API for a todo app"*, and Aurora streams a live 5-step task execution card:
  1. Initializes `package.json` with dependencies and scripts.
  2. Configures middleware, CORS, logging, and security.
  3. Generates REST CRUD endpoints (`/api/todos` with GET, POST, PUT, DELETE).
  4. Displays a manifest of created files.
  5. Renders the syntax-highlighted entrypoint code ready to copy.
- **Mid-Task Barge-In**: If you interrupt mid-scaffold (e.g. *"WAIT! Use TypeScript instead"*), the running task aborts immediately, the old task card is stamped with `⚡ Cancelled via Barge-in`, and the new task executes without stale collisions.

### 5. 🎨 Linear & Raycast Workspace Aesthetic
- **Dynamic Hierarchy**:
  - **Empty State**: Spacious hero orb ($330\text{px}$), clean status badge, and 4 one-tap interactive suggestion chips.
  - **Active State**: The orb smoothly scales down $\approx 15\%$ ($220\text{px}$) into a persistent top companion bar, suggestion chips collapse, and the conversation timeline expands to dominate the view.
- **Modality Badges**: Every response bubble features a sleek pill indicator (`● Speaking`, `● Written in workspace`, or `● Speaking + Workspace`) giving immediate visual clarity on response delivery.
- **Restrained Dark Slate Palette**: Crisp borders, zero diffuse blur haze, high-contrast typography, and a de-weighted supporting inspector panel.

<div align="center">
  <img src="docs/screenshots/01-aurora-hero-workspace.png" alt="Linear & Raycast Inspired Workspace Experience" width="850" />
  <p><em><strong>Linear & Raycast Workspace Experience</strong>: Ambient 3D audio-reactive orb, live connection indicators, and prompt chips built for distraction-free developer workflows.</em></p>
</div>

<br/>

### 6. 🧠 Multi-Model Brain & Offline Resilience
- **Google Gemini**: Built-in support for Gemini 2.0 / 3.5 via official OpenAI-compatible endpoints with structured JSON schema output.
- **Groq & OpenAI**: Plug-and-play support for LLaMA 3.1 and GPT-4o.
- **Offline Demo Fallback**: Functions out of the box with zero API keys required, providing offline conversational intelligence and local browser speech synthesis.

### 7. 🔎 Autonomous Live Web Research (SerpApi)
- **Context-Aware Intent Detection**: Intelligently identifies questions and developer workflows requiring live or time-sensitive data (e.g. *"latest Node.js 24 features"*, *"current best practices in 2026"*, *"recent updates to Astro"*).
- **Grounded Dual-Channel Reasoning**: Extracts verified search results via official **SerpApi Google Search API** and feeds structured citations directly into the LLM context.
- **Interactive Visual Source Cards**: Displays clickable, sanitized domain pills, titles, and snippets in the visual workspace.
- **Voice-Clean Spoken Delivery**: Aurora's spoken channel summarizes findings conversationally without ever reading aloud ugly raw URLs or markdown syntax.
- **Full Barge-in Fencing**: Research requests are bound to an `AbortController` and generation fence—interrupting during research immediately cancels the in-flight network request.
- **Zero-Secret Client Security**: All SerpApi keys remain strictly server-side; API keys are automatically sanitized from logs, payloads, and error messages.

<div align="center">
  <table width="100%">
    <tr>
      <td width="50%" align="center">
        <img src="docs/screenshots/03-live-intel-tool-activity.png" alt="Live Intel Tool Activity and Latency" width="100%" />
        <p><em><strong>Live Tool Execution Inspector</strong>: Real-time SerpApi query execution with millisecond latency telemetry (e.g. <code>Google News Wire: 5071ms</code>).</em></p>
      </td>
      <td width="50%" align="center">
        <img src="docs/screenshots/04-live-intel-research-findings.png" alt="Live Intel Research Findings Index" width="100%" />
        <p><em><strong>Indexed Research Registry</strong>: Verified source cards with publication dates, direct source URLs, and copy/explore actions.</em></p>
      </td>
    </tr>
  </table>
</div>

<br/>

### 8. 🇮🇳 Multilingual Indian Voice Studio (Rime TTS)
- **Engineered for Indian Developers**: Aurora includes a dedicated Voice Studio featuring 8 ultra-low-latency voice personalities optimized for Indian English, Hindi, and bilingual Hinglish code-switching:
  - 👨 **Taru (Hindi & Hinglish)**: Native Hindi male, natural Indian cadence & bilingual code-switching.
  - 👩 **Nadi (Hindi & Hinglish)**: Native Hindi female, balanced, expressive & natural prosody.
  - 👩 **Hawa (Indian English)**: Indian English female, fluent with code-switching & complex technical terminology.
  - 👨 **Hawk (Indian English)**: Friendly Indian male voice, warm & approachable ($< 400\text{ms}$).
  - 👨 **Ironwood (Indian English)**: Professional Indian male voice, polished and steady.
  - ⚡ **Astra**: Crisp, articulate female voice with sub-$100\text{ms}$ ultra-fast synthesis.
- **Instant Previews**: Switch voices on the fly with real-time audio sample previews inside the Settings modal.

<div align="center">
  <img src="docs/screenshots/06-voice-studio-multilingual-rime.png" alt="Rime Multilingual Voice Studio for Indian Developers" width="550" />
  <p><em><strong>Indian Developer Multilingual Voice Studio</strong>: Real-time selection of neural Indian English, Hindi, and Hinglish models tailored for India Hackathon 2026.</em></p>
</div>

<br/>

### 9. 🤖 Contextual Source Actions & Deep Agent Workflows
- **Beyond Passive Search**: Every SerpApi search result indexed in the Live Intel drawer features an interactive `Explore ▾` agent menu, enabling deep multi-turn actions anchored to specific sources:
  - 📄 **Summarize this source**: Generates a focused executive summary of the referenced article.
  - 💡 **Explain important findings**: Highlights technical nuances, architectural shifts, and benchmark results.
  - ⚡ **Extract implementation steps**: Converts documentation and release notes into runnable code.
  - ⚖️ **Compare with other sources**: Evaluates conflicting technical claims across retrieved documents.
  - 🔬 **Find supporting research**: Automatically executes a targeted Google Scholar query via SerpApi to find academic validation.

<div align="center">
  <img src="docs/screenshots/05-contextual-agent-actions.png" alt="Contextual Source Agent Actions Dropdown" width="550" />
  <p><em><strong>Autonomous Source Follow-up Workflows</strong>: Interactive agent actions anchored directly to SerpApi results in the Live Intel drawer.</em></p>
</div>

<br/>

### 10. 💾 Persistent Multi-Turn Conversation History (SQLite WAL)
- **Zero State Loss**: All conversation sessions are persisted locally using SQLite in Write-Ahead Logging (WAL) mode for high throughput and zero database locking contention.
- **Interactive Session Registry**: Access past chats with a single click—featuring real-time search filtering (`Search conversations...`), turn count badges (e.g. 4 turns, 12 turns), active voice persona badges (`astra`), and exact timestamps across dates.
- **Bilingual & Multilingual Fidelity**: Fully preserves conversational context across sessions, including complex technical explanations code-switched in Hindi and Hinglish.

<div align="center">
  <img src="docs/screenshots/07-conversation-history-persistence.png" alt="Persistent Multi-Turn Session History (SQLite WAL)" width="850" />
  <p><em><strong>Persistent Conversation History (SQLite WAL)</strong>: Multi-turn sessions across dates with search filter, turn counts, and authentic bilingual Hindi/Hinglish chat logs.</em></p>
</div>

<br/>

### 11. ⏱️ Empirical Telemetry & Latency HUD
- **Production Performance Telemetry**: Developers and evaluators can open the Settings HUD to inspect live system metrics instrumented across every turn:
  - **LLM Latency**: Model inference duration ($2022\text{ms}$ on Mist v3 / Gemini 3.5).
  - **TTS Synthesis**: Audio generation time via Rime ($631\text{ms}$).
  - **Turn Total (TTFA)**: End-to-end Time-To-First-Audio ($2653\text{ms}$).
  - **Barge-In Hardware Mute**: Empirically measured client-side Web Audio mute speed (**$0.05\text{ms}$**).
- **Model Engine Toggles**: Switch between `Mist v3` (sub-$100\text{ms}$ conversational turn-taking) and `Coda` (~$250\text{ms}$ expressive nuanced prosody).
- **Live TTS Playground**: Test voice synthesis and audio playback directly with custom test strings and immediate playback.

<div align="center">
  <img src="docs/screenshots/08-telemetry-latency-hud.png" alt="Live Telemetry and Latency HUD Breakdown" width="550" />
  <p><em><strong>Live Telemetry & Latency HUD</strong>: Live server-enforced latency breakdown, streaming TTS timings, model engines, and verified 0.05ms hardware barge-in mute.</em></p>
</div>

<br/>

### 12. 🔑 Zero-Friction Pre-Configured Keys Engine
- **Instant Hackathon Evaluation**: Judges can test the live Vercel deployment with zero configuration—pre-configured active keys are provided for Gemini 3.5 Flash-Lite, Rime TTS, and SerpApi Web Search.
- **One-Click Connectivity Testing**: Features a dedicated **"Test Search"** button inside Settings to instantly verify live SerpApi connectivity and latency.
- **Secure Custom Overrides**: Developers can seamlessly input their own API keys via the "Override Key" modal without modifying `.env` files or exposing credentials.
- **Custom Backend Switching**: One-click connection to local servers (`http://localhost:3000`) or dedicated cloud WebSocket relays with instant reconnection.

<div align="center">
  <img src="docs/screenshots/09-zero-friction-settings-keys.png" alt="Pre-configured Zero-Friction Keys Engine in Settings" width="550" />
  <p><em><strong>Zero-Friction Pre-Configured Keys Engine</strong>: Pre-configured active keys for Gemini 3.5, Rime, and SerpApi with one-click "Test Search" validation.</em></p>
</div>

---

## 🏛️ System Architecture

```mermaid
graph TD
    subgraph Client ["Client (Browser)"]
        Mic["Microphone VAD"] -->|Live Audio| ClientApp["Client App Controller"]
        ClientApp -->|Instant GainNode Mute < 2ms| WebAudio["Web Audio Player"]
        ClientApp -->|Render Cards, Code & Sources| DOM["Center Workspace Timeline"]
        Orb["Aurora 3D Reactive Orb"] <-->|Audio Energy| WebAudio
    end

    subgraph Server ["Server (Node.js + Express)"]
        WS["WebSocket Gateway"] <--> ClientApp
        TurnManager["Turn & Generation Manager"] -->|AbortSignal| ResearchEngine["SerpApi Research Engine"]
        TurnManager -->|AbortSignal| TaskEngine["Task Scaffolding Engine"]
        TurnManager -->|AbortSignal| LLMGateway["Dual-Channel LLM Gateway"]
        ResearchEngine -->|Structured Sources & Context| LLMGateway
        ResearchEngine -->|Live Research Context| TaskEngine
        LLMGateway -->|Spoken Text| RimeGateway["Rime TTS Gateway"]
    end

    subgraph External ["Cloud AI & Data Providers"]
        ResearchEngine -->|Google Search API| SerpApi["SerpApi"]
        LLMGateway -->|Chat Completion| Gemini["Google Gemini / Groq"]
        RimeGateway -->|Audio Synthesis| RimeAPI["Rime TTS API (mistv3)"]
    end

    ResearchEngine -->|Live Source Cards| WS
    RimeGateway -->|Base64 Audio Chunks| WS
    TaskEngine -->|Streaming Task Events| WS
    LLMGateway -->|Visual JSON Payload| WS
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18.0.0 or higher
- Modern Chromium-based browser (Chrome, Edge, Brave) for Web Speech ASR

### 1. Clone & Install
```bash
git clone https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine.git aurora
cd aurora
npm install
```

### 2. Configure Environment (Optional)
Aurora works **immediately out-of-the-box** using built-in offline intelligence. To enable live Gemini LLM, Rime TTS, and SerpApi research, create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=3000

# Rime TTS Credentials
RIME_API_KEY=your_rime_api_key_here
RIME_MODEL_ID=mistv3
RIME_SPEAKER=astra
RIME_AUDIO_FORMAT=mp3

# LLM Brain Credentials
LLM_PROVIDER=gemini
LLM_API_KEY=your_llm_api_key_here
LLM_MODEL=gemini-2.0-flash

# Autonomous Live Web Research (SerpApi)
SERPAPI_ENABLED=true
SERPAPI_KEY=your_serpapi_key_here
```

### 3. Start Aurora
```bash
npm start
```

Open your browser at **[http://localhost:3000](http://localhost:3000)**. Tap the microphone or orb to start talking!

---

## 🧪 Verification & Testing

Aurora includes an exhaustive automated test suite with **128 passing tests across 19 suites** verifying dual-channel output, evidence synthesis, mid-task barge-in, language routing, and generation fencing:

```bash
# Run the complete test suite (128 tests across 19 suites)
npm test

# Run dedicated SerpApi evidence synthesis tests
node --test tests/serpapi-evidence-synthesis.test.js

# Test intelligent response routing (VOICE, TEXT, HYBRID, safety guardrails)
npm run test:routing

# Test autonomous live research (heuristics, query gen, mock API, abort, & safety)
node --test tests/research.test.js

# Test core barge-in latency and generation fencing
npm run test:barge-in

# Test visual chat, syntax highlighting, and task cancellation
npm run test:visual

# Test workspace scenario queries (Python prime check, concepts, tables, todo API)
npm run test:workspace

# Run empirical latency and barge-in benchmarks
npm run benchmark
```

### Measured Performance Benchmarks

Empirically instrumented and benchmarked via `npm run benchmark` (`benchmarks/barge-in-benchmark.js`):

| Metric | Sample ($N$) | Min | P50 (Median) | P95 | P99 | Max | Mean | Target SLA |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Web Audio Synchronous Mute ($t_{\text{mute}}$)** | 1,000 cycles | $0.0002\text{ms}$ | **$0.0004\text{ms}$** | $0.0006\text{ms}$ | $0.0021\text{ms}$ | $1.0331\text{ms}$ | $0.002\text{ms}$ | $< 2\text{ms}$ |
| **Server Abort & Generation Fencing ($t_{\text{abort}}$)** | 30 turns | $0.082\text{ms}$ | **$0.130\text{ms}$** | $0.292\text{ms}$ | $0.429\text{ms}$ | $0.429\text{ms}$ | $0.152\text{ms}$ | $< 5\text{ms}$ |
| **WebSocket Interruption Round-Trip ($t_{\text{rtt}}$)** | 30 turns | $0.81\text{ms}$ | **$1.10\text{ms}$** | $2.53\text{ms}$ | $4.03\text{ms}$ | $4.03\text{ms}$ | $1.39\text{ms}$ | $< 30\text{ms}$ |
| **Stale In-Flight Audio Discard Rate** | 30 turns | — | — | — | — | — | **$100\%$** | $100\%$ |
| **Modality Routing Overhead** | Single-pass | — | — | — | — | — | **$0\text{ms}$** | $< 50\text{ms}$ |

> **Reproducing benchmarks:** Run `npm run benchmark` to execute the automated high-resolution latency harness locally on an ephemeral port.

---

## 📂 Project Structure

```
aurora/
├── benchmarks/
│   └── barge-in-benchmark.js      # Empirical latency benchmark harness
├── client/
│   ├── index.html         # Unified workspace shell & slidebar layout
│   ├── style.css          # Linear/Raycast design system, modality pills & views
│   ├── app.js             # Client state machine, WebSocket handler, and VAD
│   ├── highlighter.js     # Zero-dependency syntax highlighter with Copy button
│   ├── markdown.js        # Zero-dependency GFM markdown & responsive table renderer
│   ├── orb.js             # High-DPI WebGL 3D reactive audio visualizer
│   ├── audio-player.js    # Web Audio API player with instant GainNode hardware mute
│   └── vad-mic.js         # Browser SpeechRecognition & voice activity detection
├── docs/
│   └── screenshots/       # Production interface screenshots and visual evidence
├── server/
│   ├── server.js          # Express & WebSocket gateway with turn management
│   ├── research.js        # Autonomous SerpApi live research engine with AbortSignal
│   ├── response-router.js # Intelligent Response Router (VOICE/TEXT/HYBRID & safety)
│   ├── llm.js             # Dual-channel LLM gateway with structured routing contracts
│   ├── rime.js            # Official Rime TTS client with streaming base64 synthesis
│   ├── tasks.js           # Multi-step project scaffolding engine with AbortSignal
│   └── services/
│       └── research/      # Research intent detection, engine abstraction & citation manager
├── tests/
│   ├── unit/                      # Unit test suites (router, parser, guardrails)
│   ├── autonomous-research.test.js# Autonomous research pipeline tests
│   ├── research.test.js           # SerpApi research heuristics, API mocking & abort tests
│   ├── serpapi-evidence-synthesis.test.js # Evidence-grounded synthesis & interruption tests
│   ├── routing-scenarios.test.js  # Intelligent routing, transitions & guardrail tests
│   ├── interruption.test.js       # Core barge-in & generation fence test
│   ├── visual-chat.test.js        # Visual code blocks, tables, & task barge-in test
│   └── workspace-scenarios.test.js# Comprehensive scenario & prompt test suite
├── .env.example           # Environment template
├── package.json           # Project manifest and test scripts
├── HACKATHON.md           # Official SerpApi India Hackathon 2026 submission doc
└── README.md              # Project documentation
```

---

## 📡 WebSocket Protocol

All client-server communication occurs over a single full-duplex WebSocket connection.

### Client $\to$ Server
- `{ type: 'query', text: string, timestamp: number }`: Dispatches a text or transcribed voice query.
- `{ type: 'interrupt', timestamp: number }`: Fires instant barge-in cancellation.
- `{ type: 'update_config', speaker: string, modelId: string }`: Switches active Rime voice or model.

### Server $\to$ Client
- `{ type: 'handshake', generation: number, rimeConfigured: boolean, llmConfigured: boolean }`: Session initialization.
- `{ type: 'user_text', text: string, generation: number }`: Echoes transcribed user input.
- `{ type: 'thinking', generation: number }`: Indicates AI processing state.
- `{ type: 'research_started', query: string, generation: number }`: Signals live web search lookup via SerpApi.
- `{ type: 'research_result', query: string, sources: Array, count: number, generation: number }`: Live verified search sources.
- `{ type: 'research_failed', query: string, error: string, generation: number }`: Graceful research fallback notification.
- `{ type: 'ai_text', text: string, spoken: string, visualType: 'code'|'table'|'markdown'|'text', language: string, title: string, research?: object, generation: number }`: Dual-channel payload.
- `{ type: 'audio', data: string, format: 'mp3', generation: number }`: Base64 encoded Rime audio chunk.
- `{ type: 'task_started' | 'task_progress' | 'task_complete' }`: Live multi-step task execution events.
- `{ type: 'interrupted', oldGeneration: number, newGeneration: number }`: Interruption confirmation.

---

---

## 📄 License & Attribution

### Original Creator
**Aurora — Interruptible Voice AI Assistant** was created in 2026 by **Tribhuwan Singh**.  
Official Repository: [https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine](https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine)

Copyright (c) 2026 Tribhuwan Singh. All rights reserved.

---

### License Summary
This project is licensed under the custom **Aurora Source-Available License (Version 1.0)** — see the full [LICENSE](LICENSE) file for exact legal terms.

#### ✅ What You May Do
- **View & Study**: You are free to inspect, audit, and study the complete source code and system architecture.
- **Personal & Educational Use**: You may run, test, and adapt Aurora locally for non-commercial personal, educational, research, and classroom purposes without fee.
- **Modify & Experiment**: You may create derivative works and modifications for personal or non-commercial research use.

#### ⚠️ Requirements When Sharing or Forking
If you redistribute, publish, or publicly host substantial portions of Aurora or its derivatives:
1. **Preserve Copyright**: You must retain the original copyright notice:  
   `Copyright (c) 2026 Tribhuwan Singh. Original Project: Aurora — Interruptible Voice AI Assistant`
2. **Original Repository Link**: You must provide a clear, conspicuous hyperlink to the original repository:  
   [https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine](https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine)
3. **Modified Version Notice**: If you modify the codebase, you must prominently include this notice in your project documentation:
   > *"Based on Aurora, originally created by Tribhuwan Singh. This version has been modified by [Name/Organization]."*
4. **Disclose Changes**: You must clearly state substantial modifications made to the original codebase.
5. **Honor Authorship**: You are entitled to claim credit for your own original modifications, but you may not falsely claim or imply that you are the original creator of Aurora.

#### 🚫 Commercial Use Restrictions
- Commercial use, paid hosted SaaS deployments, commercial sublicensing, or integration into proprietary revenue-generating products is **not permitted** under the standard license.
- For commercial licensing or enterprise inquiries, please contact **Tribhuwan Singh** via the official repository.

---

### 🎨 Branding & Naming
- The name **"Aurora"**, official logos, and visual trade dress are protected separately from the source code.
- Software rights granted in the license do **not** grant trademark or branding rights.
- Forks and derivative projects must choose distinct names (e.g. `[YourProject] (powered by Aurora voice core)`) to prevent consumer confusion and avoid implying official endorsement.
- Detailed naming and visual guidelines are provided in [BRANDING.md](BRANDING.md).
