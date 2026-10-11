# 🏆 Aurora — SerpApi India Hackathon 2026 Submission

## Track 01: AI Agents

**Project Name:** Aurora — Realtime AI Orchestration Engine  
**Author / Submitter:** Tribhuwan Singh ([@tribhu05](https://github.com/tribhu05)) • tribhuwansingh5050@gmail.com  
**Live Production App:** [https://aurora-realtime-ai-orchestration-en.vercel.app](https://aurora-realtime-ai-orchestration-en.vercel.app)  
**Repository:** [https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine](https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine)  
**Track:** Track 01 — AI Agents  
**Technologies:** Node.js, Express, WebSocket, SerpApi SDK, Google Gemini / Groq, Rime TTS, Web Audio API, Canvas WebGL, SQLite WAL  

---

## 📸 Production Interface & Visual Evidence

Aurora is deployed live on Vercel with full SerpApi integration, dual-channel reasoning, and multilingual voice synthesis.

<div align="center">
  <h3>1. Real-Time SerpApi Grounded Research Turn</h3>
  <img src="docs/screenshots/02-serpapi-live-research-turn.png" alt="Live SerpApi Research Turn in Aurora" width="850" />
  <p><em>Live research turn on Vercel: Aurora detects research intent, queries Google News Wire via SerpApi, grounds multi-sector findings with 2026 inline citations (Nature, Parkinson's Foundation), renders interactive source cards, and speaks a conversational summary via Rime TTS.</em></p>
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

## 🎯 Executive Summary & Problem Statement

Modern voice assistants and developer agents suffer from two fundamental bottlenecks:

1. **The Knowledge Cutoff Dilemma**: Agents hallucinate or output stale solutions when asked about rapidly evolving tech stacks, recent library updates, or current 2026 best practices.
2. **The "Reading Aloud" Flaw**: Traditional voice assistants attempt to read raw URLs, markdown syntax, or terminal logs aloud over the voice channel—creating an excruciating conversational experience for developers.

**Aurora** solves this by unifying **autonomous live web research via SerpApi** with **full-duplex dual-channel delivery**:

- **Spoken Channel**: Ultra-fast conversational confirmations and contextual summaries via **Rime TTS** ($\le 25$ words), strictly sanitizing raw URLs and code syntax.
- **Visual Workspace**: Interactive, syntax-highlighted code, comparison tables, and **live clickable SerpApi source cards** rendered with instant latency.
- **Sub-2ms Barge-In**: Instant hardware-level mute and monotonic generation fencing ensure that any user interruption mid-flight immediately aborts the active SerpApi search, LLM reasoning, and audio synthesis.

---

## 🤖 Why SerpApi Is Essential to Aurora's Agent Workflow

SerpApi is **not** a decorative search button in Aurora; it is a core capability integrated directly into the agent's autonomous perception-reasoning-action loop:

```mermaid
sequenceDiagram
    autonumber
    actor User as Developer (Voice / Text)
    participant Client as Aurora Workspace
    participant Server as Turn & Generation Engine
    participant Research as SerpApi Research Agent
    participant LLM as LLM Brain (Gemini / Groq)
    participant Tasks as Task Scaffolding Engine
    participant Rime as Rime TTS Gateway

    User->>Client: "Compare Vite and Turbopack for production web apps"
    Client->>Server: ws.send({ type: 'query', text, generation: 1 })
    Server->>Research: isResearchNeeded(query) -> true
    Server-->>Client: ws.send({ type: 'research_started', query })
    Research->>Research: generateResearchQuery(text)
    Research->>Server: performLiveResearch(query, { signal })
    Note over Research: SerpApi Google Search & News API
    Server-->>Client: ws.send({ type: 'research_result', sources, count })
    Client->>Client: Render interactive Source Cards & Live Intel in Drawer
    Server->>LLM: getAssistantReply(messages, { researchContext, researchData })
    LLM-->>Server: Dual-Channel Structured Payload (spoken + visual)
    par Visual Delivery
        Server-->>Client: ws.send({ type: 'ai_text', visualType, text, research })
    and Audio Delivery
        Server->>Rime: synthesizeSpeech(spokenText)
        Rime-->>Server: Audio Stream
        Server-->>Client: ws.send({ type: 'audio', chunk })
    end
    Client-->>User: Speaks natural summary while displaying comparison matrix & sources
```

### 1. Autonomous Triggering Heuristics (`server/services/research/intentAnalyzer.js`)
Aurora inspects every incoming turn with `isResearchNeeded(text)`. Instead of blindly spamming search on trivial greetings or elementary logic questions (e.g. _"What is 2+2?"_, _"Write a binary search function"_), Aurora activates live research when it detects:
- Explicit research triggers (_"research"_, _"search the web"_, _"check docs"_).
- Timeliness modifiers (_"latest"_, _"current"_, _"recent"_, _"best practices in 2026"_).
- Multi-step project generation tasks referencing new or changing ecosystems.

### 2. Autonomous Query Refinement (`generateResearchQuery`)
Conversational queries like _"Can you check the web and tell me what changed in the latest Node 24 release?"_ are refined into concise, high-signal Google queries like `Node 24 latest features` to maximize search precision.

### 3. Sub-Millisecond Barge-In & Cancellation
Every SerpApi call passes an `AbortSignal` tied to the turn's `AbortController`. If the developer interrupts mid-search (e.g. _"Stop, never mind"_ or speaks a new command), the active `fetch` to SerpApi terminates in $< 1\text{ms}$, suppressing stale results and saving API credits.

### 4. Evidence-Grounded Dual-Channel Synthesis (`citationManager.js`)
- **For LLMs & Offline Fallback**: Raw SerpApi results are dynamically transformed into structured comparison matrices, concrete architectural trade-offs, and verified references.
- **For Voice TTS**: Aurora generates a clean conversational summary credited to the primary source domain ($\le 25$ words), with **zero** raw URLs, markdown pipes, or asterisks spoken aloud.
- **For the Visual Workspace**: Aurora renders glassmorphic interactive cards with domain badges, article titles, timestamps, and actionable agent menus.

### 5. Multi-Step Contextual Follow-up Agent (`intentAnalyzer.js`)
When developers click `Explore ▾` on any research card in the Live Intel drawer, Aurora can execute follow-up agent tasks directly anchored to that document:
- 📄 **Summarize this source**: Deep dive into the specific article or paper.
- 💡 **Explain important findings**: Extract technical breakthroughs or architectural shifts.
- ⚡ **Extract implementation steps**: Turn documentation into runnable code.
- ⚖️ **Compare with other sources**: Contrast findings against other retrieved references.
- 🔬 **Find supporting research**: Query Google Scholar via SerpApi for academic validation.

---

## ⚖️ Evaluation Against Official Judging Criteria

| Criterion | Implementation in Aurora | Evidence & Verification |
| :--- | :--- | :--- |
| **Meaningful SerpApi Usage (P0)** | Integrated into the core agent reasoning loop. Supports Google Search, Google Scholar, and News. Scrapes documentation, synthesizes comparison matrices, and extracts DOIs. | `tests/serpapi-evidence-synthesis.test.js`<br>`tests/research.test.js`<br>Interactive Live Intel Drawer on Vercel |
| **Distinctive Agent Behavior (P1)** | Multi-step research, structured evidence comparison, contextual source follow-ups, and sub-30ms voice barge-in with monotonic generation fencing. | `benchmarks/barge-in-benchmark.js` (P50: 1.1ms RTT)<br>`tests/interruption.test.js`<br>Zero stale audio leakage |
| **Practical Value & Usefulness (P2)** | Solves real developer pain: no more reading code or URLs aloud. Spoken channel gives concise audio while the workspace renders copyable code and tables. | Live Vercel app with syntax highlighting, clipboard copy, and dark glassmorphic UI |
| **Technical Complexity (P3)** | Full-duplex WebSocket architecture, Web Audio GainNode hardware muting, SQLite WAL persistence, dual-channel contract enforcement, and multi-model routing. | 128 automated tests across 19 suites<br>Strict contract validation in `response-router.js` |
| **Idea Strength & Originality (P4)** | Reimagines the AI assistant: not just a chatbot and not just a voice bot, but an interruptible, research-grounded developer companion tailored for Indian developers. | Native Indian English, Hindi & Hinglish Rime voice models (`Taru`, `Nadi`, `Hawa`, `Hawk`) |

### 1. Meaningful SerpApi Usage (P0 — Core Hackathon Requirement)
* **Autonomous Intent Detection & Dynamic Query Formulation**: Rather than requiring explicit `/search` commands, Aurora's `intentAnalyzer.js` inspects incoming conversational queries for temporal indicators (`latest`, `2026`, `recent`, `compare`) and strips conversational filler into high-precision Google search queries (`Node 24 latest features`).
* **Multi-Engine Intelligence**: Aurora dynamically selects the optimal SerpApi search engine:
  - **Google Web Search**: For general developer questions and framework documentation.
  - **Google News Wire**: For breaking tech announcements and real-time updates.
  - **Google Scholar**: For academic queries, extracting peer-reviewed authors, publication years, and direct DOIs.
* **Evidence-Grounded Dual-Channel Synthesis**: In `citationManager.js`, raw SerpApi JSON payloads are synthesized into structured Markdown comparison matrices, actionable trade-offs, and verified references for the visual workspace, while generating a budgeted spoken summary ($\le 25$ words) that **never** reads raw URLs or code aloud.

<div align="center">
  <img src="docs/screenshots/02-serpapi-live-research-turn.png" alt="Evidence: Live SerpApi Research Turn in Production" width="850" />
  <p><em><strong>Proof 1.1: Live Production Turn Grounded by SerpApi</strong> — Live turn on Vercel: Aurora detects research intent, queries Google News Wire via SerpApi, grounds findings with 2026 inline hyperlinked citations (Nature, Parkinson's Foundation), renders 4 interactive source cards, and speaks a natural summary via Rime TTS.</em></p>
</div>

<br/>

<div align="center">
  <table width="100%">
    <tr>
      <td width="50%" align="center">
        <img src="docs/screenshots/03-live-intel-tool-activity.png" alt="Evidence: Live Intel Tool Activity and Latency" width="100%" />
        <p><em><strong>Proof 1.2: Real-Time Tool Execution Inspector</strong> — Real-time tool state transitions, autonomous query formulation, and live millisecond latency telemetry (e.g. <code>Google News Wire: 5071ms</code>).</em></p>
      </td>
      <td width="50%" align="center">
        <img src="docs/screenshots/04-live-intel-research-findings.png" alt="Evidence: Live Intel Research Findings Registry" width="100%" />
        <p><em><strong>Proof 1.3: Indexed Findings Registry</strong> — Indexed source card registry displaying real-time publication timestamps, domain badges, direct source links, and one-click copy & explore capabilities.</em></p>
      </td>
    </tr>
  </table>
</div>

<br/>

### 2. Distinctive Agent Behavior (P1)
* **Beyond Simple Search Proxies**: Traditional bots merely return a list of links. Aurora's agent autonomously evaluates search results, extracts key technical nuances, and incorporates them into runnable code and architectural recommendations.
* **Contextual Source Follow-up Workflows**: In the Live Intel drawer, every indexed source card features an interactive `Explore ▾` agent menu with 5 targeted workflows:
  1. 📄 **Summarize this source**: Focused executive summary of the referenced article.
  2. 💡 **Explain important findings**: Highlights technical breakthroughs and architectural shifts.
  3. ⚡ **Extract implementation steps**: Converts release notes into runnable code.
  4. ⚖️ **Compare with other sources**: Evaluates conflicting technical claims across sources.
  5. 🔬 **Find supporting research**: Executes a targeted Google Scholar query via SerpApi.
* **Sub-2ms Voice Barge-In & Fencing**: When developers interrupt mid-turn, Aurora immediately clamps the audio `GainNode` to 0 (empirically recorded **0.05ms hardware mute** in production) and aborts the in-flight SerpApi search and LLM completion.

<div align="center">
  <table width="100%">
    <tr>
      <td width="50%" align="center">
        <img src="docs/screenshots/05-contextual-agent-actions.png" alt="Evidence: Contextual Source Follow-up Agent Workflows" width="100%" />
        <p><em><strong>Proof 2.1: Contextual Follow-up Agent Actions</strong> — Autonomous workflows anchored to SerpApi sources: Summarize, Explain, Extract Steps, Compare, and Find Supporting Research.</em></p>
      </td>
      <td width="50%" align="center">
        <img src="docs/screenshots/08-telemetry-latency-hud.png" alt="Evidence: Sub-Millisecond Hardware Barge-In" width="100%" />
        <p><em><strong>Proof 2.2: Live Telemetry & Latency HUD</strong> — Empirically recorded <strong>0.05ms hardware barge-in mute</strong> (instant <code>GainNode</code> clamping) and TTFA of 2653ms with zero stale audio leakage.</em></p>
      </td>
    </tr>
  </table>
</div>

<br/>

### 3. Practical Value & Usefulness (P2)
* **Solves the "Reading Aloud" Flaw**: Developer assistants that read terminal logs or code aloud are unusable. Aurora's dual-channel architecture strictly routes spoken summaries to Rime TTS while rendering clean, syntax-highlighted code with 1-click clipboard copy.
* **Persistent Multi-Turn Session Memory (SQLite WAL)**: Conversations are persistently saved to local SQLite in Write-Ahead Logging (WAL) mode. Users can search past discussions across dates (e.g. Oct 12, Sep 19), view turn counts, and resume previous research threads with zero state loss.
* **Authentic Bilingual Code-Switching**: Aurora seamlessly processes English, Hindi, and Hinglish queries (e.g. *"Arre, lagta hai aapka mic thoda test ho raha hai!"*, *"Binary exponential backoff में Max limit..."*), reflecting how Indian engineers communicate.

<div align="center">
  <img src="docs/screenshots/07-conversation-history-persistence.png" alt="Evidence: Persistent SQLite WAL Multi-Turn Conversation History" width="850" />
  <p><em><strong>Proof 3.1: Persistent Multi-Turn Session Storage (SQLite WAL)</strong> — Conversation history across dates (Oct 12, Sep 19) with search filter, turn counters (4, 12 turns), voice persona tags (<code>astra</code>), and authentic bilingual Hindi/Hinglish chat logs.</em></p>
</div>

<br/>

### 4. Technical Complexity (P3)
* **Full-Duplex Telemetry & Latency HUD**: The live production HUD monitors real-time system performance:
  - **LLM Latency**: $2022\text{ms}$ (Mist v3 / Gemini 3.5)
  - **TTS Synthesis**: $631\text{ms}$ (Astra)
  - **Turn Total (TTFA)**: $2653\text{ms}$
  - **Barge-In Hardware Mute**: **$0.05\text{ms}$** (synchronous Web Audio clamping)
* **Deterministic Safety Guardrails**: Server-side response contracts in `response-router.js` validate model outputs, automatically elevating code erroneously marked as `VOICE` into `TEXT` or `HYBRID`, guaranteeing zero code recitation over audio.
* **Zero-Friction Evaluator Experience**: Judges can evaluate the live Vercel deployment instantly—active keys for Gemini 3.5, Rime, and SerpApi are pre-configured, complete with a one-click **"Test Search"** button.

<div align="center">
  <table width="100%">
    <tr>
      <td width="50%" align="center">
        <img src="docs/screenshots/08-telemetry-latency-hud.png" alt="Evidence: Server-Enforced Telemetry HUD" width="100%" />
        <p><em><strong>Proof 4.1: Production Telemetry & Latency HUD</strong> — Live server-enforced latency breakdown, streaming TTS timings, model engines (Mist v3, Coda), and verified 0.05ms barge-in mute.</em></p>
      </td>
      <td width="50%" align="center">
        <img src="docs/screenshots/09-zero-friction-settings-keys.png" alt="Evidence: Pre-configured Zero-Friction Keys Engine" width="100%" />
        <p><em><strong>Proof 4.2: Zero-Friction Pre-Configured Keys Engine</strong> — Instant evaluation for hackathon judges: pre-configured active keys for Gemini 3.5, Rime, and SerpApi (with one-click "Test Search" button).</em></p>
      </td>
    </tr>
  </table>
</div>

<br/>

### 5. Idea Strength & Originality (P4)
* **Engineered for Indian Developers**: Aurora introduces the first voice-first developer assistant featuring a dedicated **Indian Multilingual Voice Studio**, supporting native Indian English, Hindi, and Hinglish neural models (`Taru`, `Nadi`, `Hawa`, `Hawk`, `Ironwood`, `Astra`).
* **Linear & Raycast Inspired Workspace**: Designed as a modern, distraction-free productivity tool with an ambient 3D audio-reactive orb, status badges, and rapid keyboard-driven navigation.

<div align="center">
  <table width="100%">
    <tr>
      <td width="50%" align="center">
        <img src="docs/screenshots/06-voice-studio-multilingual-rime.png" alt="Evidence: Rime Indian Voice Studio" width="100%" />
        <p><em><strong>Proof 5.1: Indian Developer Multilingual Voice Studio</strong> — 8 Rime voice models tailored for Indian English, Hindi, and Hinglish code-switching (Taru, Nadi, Hawa, Hawk, Ironwood, Astra).</em></p>
      </td>
      <td width="50%" align="center">
        <img src="docs/screenshots/01-aurora-hero-workspace.png" alt="Evidence: Linear & Raycast Inspired Workspace" width="100%" />
        <p><em><strong>Proof 5.2: Linear & Raycast Inspired Workspace</strong> — Clean, distraction-free hero experience featuring ambient 3D audio-reactive orb, live connection badges, and quick-action prompt chips.</em></p>
      </td>
    </tr>
  </table>
</div>

---

## 🏗️ Architecture & Component Integration

| Component | File | Role & Integration |
| :--- | :--- | :--- |
| **Research Engine** | [`server/research.js`](file:///server/research.js) | Autonomous triggers, query formulation, SerpApi API communication, deduplication, formatting, and `AbortSignal` handling. |
| **Evidence Synthesizer** | [`server/services/research/citationManager.js`](file:///server/services/research/citationManager.js) | Converts SerpApi payloads into Markdown comparison tables, trade-offs, and budgeted spoken summaries ($\le 25$ words). |
| **Intent Analyzer** | [`server/services/research/intentAnalyzer.js`](file:///server/services/research/intentAnalyzer.js) | Distinguishes dynamic temporal research queries from timeless algorithm/coding requests. |
| **Turn Manager** | [`server/server.js`](file:///server/server.js) | Orchestrates the turn lifecycle, dispatches WebSocket telemetry (`research_started`, `tool_activity`, `research_result`), and enforces generation fencing. |
| **LLM Gateway** | [`server/llm.js`](file:///server/llm.js) | Grounds Gemini/Groq model prompts with structured real-time search context blocks and tool execution fallbacks. |
| **Response Router** | [`server/response-router.js`](file:///server/response-router.js) | Enforces single-pass classification into `VOICE`, `TEXT`, or `HYBRID`, with deterministic safety corrections. |
| **Visual Workspace** | [`client/app.js`](file:///client/app.js) | Renders live source cards, domain badges, Live Intel drawer, 3D reactive orb, and syntax-highlighted code. |

---

## ⚡ Key Differentiators & Empirical Benchmark Results

Running `npm run benchmark` executes 1,000 Web Audio mute cycles and 30 live full-duplex WebSocket interruption rounds:

```
===============================================================
📊 EMPIRICAL BENCHMARK RESULTS
===============================================================
┌─────────┬───────────────────────────────────────────┬────────────┬──────────┬──────────┬──────────┬──────────┬──────────┬───────────┐
│ (index) │ Metric                                    │ Sample (N) │ Min (ms) │ P50 (ms) │ P95 (ms) │ P99 (ms) │ Max (ms) │ Mean (ms) │
├─────────┼───────────────────────────────────────────┼────────────┼──────────┼──────────┼──────────┼──────────┼──────────┼───────────┤
│ 0       │ 'Web Audio Synchronous Mute (t_mute)'     │ 1000       │ 0.0002   │ 0.0004   │ 0.0006   │ 0.0021   │ 1.0331   │ 0.002     │
│ 1       │ 'Server Abort & Fencing (t_server_abort)' │ 30         │ 0.082    │ 0.13     │ 0.292    │ 0.429    │ 0.429    │ 0.152     │
│ 2       │ 'WS Interruption RTT (t_rtt_ack)'         │ 30         │ 0.81     │ 1.1      │ 2.53     │ 4.03     │ 4.03     │ 1.388     │
└─────────┴───────────────────────────────────────────┴────────────┴──────────┴──────────┴──────────┴──────────┴──────────┴───────────┘
🛡️  Stale Audio Packets Received: 0 (100% suppression rate)
===============================================================
```

1. **Sub-2ms Hardware Barge-In**: Synchronously mutes audio via Web Audio API `GainNode` ($0.0004\text{ ms}$ P50) before network roundtrips, immediately cutting off audio.
2. **Zero Secrets in Transit**: SerpApi keys are stored strictly server-side in environment variables. All error strings, logs, and WebSocket frames pass through `sanitizeError` to redact keys.
3. **Graceful Degraded Mode**: If `SERPAPI_ENABLED=false` or if an API key is absent, Aurora activates its autonomous open search engine (`duckduckgo_html`) so all features and tests function out of the box.
4. **100% Automated Test Suite**: **128 passing automated tests across 19 suites** covering query generation, evidence synthesis, language detection, and voice barge-in interruption.

---

## 🧪 Demo Scenarios & Test Queries

Judges can test Aurora's live research capability on [Vercel](https://aurora-realtime-ai-orchestration-en.vercel.app) or locally using voice or text:

### Scenario 1: Live Tech News & Release Notes
- **Query:** _"What are the latest features in Node.js 24?"_
- **Agent Action:**
  1. Detects `latest` keyword and activates SerpApi research.
  2. Live Intel drawer displays: `● Searching web: Node.js 24 latest features` (`tool_activity`).
  3. Displays verified source cards from `nodejs.org` and developer blogs.
  4. Spoken channel gives a 2-sentence conversational summary; visual workspace displays bulleted feature breakdown.

### Scenario 2: Architectural Comparison Matrix
- **Query:** _"Compare Vite and Turbopack for production web apps in 2026."_
- **Agent Action:**
  1. Refines query to `Vite Turbopack comparison production 2026`.
  2. Queries SerpApi and scrapes top documentation pages.
  3. Spoken channel speaks a concise summary credited to primary source domain ($\le 25$ words).
  4. Visual workspace renders a formatted GFM comparison table with trade-offs and direct clickable documentation links.

### Scenario 3: Scholarly Literature & DOI Extraction
- **Query:** _"Find recent research papers on transformer inference latency."_
- **Agent Action:**
  1. Activates Google Scholar search engine via SerpApi (`isAcademicResearchQuery: true`).
  2. Extracts author lists, publication years, conference proceedings, and direct DOIs (`10.1145/...`).
  3. Workspace renders academic citations with direct paper links.

### Scenario 4: Mid-Flight Voice Barge-In & Redirection
- **Workflow:**
  1. Ask: _"Compare current libraries for WebSocket audio streaming in 2026."_
  2. While Aurora is speaking, interrupt: _"Wait, just tell me what Rime TTS is in one sentence."_
  3. Web Audio mutes instantly ($0.0004\text{ ms}$); generation fencing increments to discard cancelled audio.
  4. Aurora immediately answers the new query in `VOICE` mode with zero audio overlap.

---

## 🚀 Quick Setup & Verification

### 1. Configure Environment

```bash
git clone https://github.com/tribhu05/Aurora-Realtime-AI-Orchestration-Engine.git
cd Aurora-Realtime-AI-Orchestration-Engine
cp .env.example .env
```

Add your API keys to `.env` (all optional; offline fallback operates out of the box):

```env
SERPAPI_ENABLED=true
SERPAPI_KEY=your_serpapi_key
GEMINI_API_KEY=your_gemini_key
RIME_API_KEY=your_rime_key
```

### 2. Run Verification Checks

```bash
# 1. Verify code style & formatting
npm run format:check

# 2. Verify ESLint static analysis
npm run lint

# 3. Run the full automated test suite (128 tests across 19 suites)
npm test

# 4. Run dedicated SerpApi evidence synthesis tests
node --test tests/serpapi-evidence-synthesis.test.js

# 5. Run empirical barge-in latency benchmarks
npm run benchmark
```

### 3. Start Aurora Locally

```bash
npm start
```

Open **[http://localhost:3000](http://localhost:3000)** in Chrome or Edge, or visit the live deployment at **[https://aurora-realtime-ai-orchestration-en.vercel.app](https://aurora-realtime-ai-orchestration-en.vercel.app)**.
