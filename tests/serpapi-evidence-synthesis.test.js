// tests/serpapi-evidence-synthesis.test.js
// Automated test suite for SerpApi Evidence Synthesis & Dual-Channel Material Influence.
// Proves that retrieved search data directly alters the final visual table, recommendations,
// and strictly budgeted spoken summary, followed by a mid-flight barge-in interruption.

import test from 'node:test';
import assert from 'node:assert/strict';
import WebSocket from 'ws';
import { synthesizeEvidenceArtifact } from '../server/services/research/citationManager.js';
import { localFallbackReply } from '../server/llm.js';
import { createAuroraServer } from '../server/server.js';

// --- 1. Material Influence of SerpApi Results on Visual Artifact ---
test('Evidence Synthesis - SerpApi search results materially shape comparison matrix and recommendations', () => {
  const query = 'compare Vite and Turbopack for production web apps';
  const mockResearchData = {
    query: 'Vite Turbopack comparison production',
    source: 'Google Search via SerpApi',
    results: [
      {
        title: 'Vite vs Turbopack: The 2026 Build Tool Benchmark',
        url: 'https://developer.tech/vite-vs-turbopack-benchmark',
        snippet:
          'Turbopack delivers up to 10x faster incremental builds in massive Next.js codebases, while Vite maintains superior ecosystem compatibility with Rollup plugins.',
        source: 'developer.tech',
      },
      {
        title: 'Official Vite Documentation & Performance Guide',
        url: 'https://vite.dev/guide/performance',
        snippet:
          'Vite leverages native ESM during dev and Rolldown/Rollup for production bundling with universal plugin APIs.',
        source: 'vite.dev',
      },
    ],
  };

  const artifact = synthesizeEvidenceArtifact(query, mockResearchData, { lang: 'en' });

  assert.equal(artifact.responseMode, 'HYBRID', 'Must emit HYBRID response mode');
  assert.ok(
    artifact.visualResponse.title.includes('Vite') &&
      artifact.visualResponse.title.includes('Turbopack'),
    'Title reflects compared technologies'
  );

  // Assert material influence on visual markdown
  const markdown = artifact.visualResponse.content;
  assert.ok(markdown.includes('| Evaluation Criterion |'), 'Includes comparison table header');
  assert.ok(markdown.includes('Vite'), 'Includes Option A (Vite) column');
  assert.ok(markdown.includes('Turbopack'), 'Includes Option B (Turbopack) column');
  assert.ok(markdown.includes('Architectural Recommendation'), 'Includes trade-off recommendation');
  assert.ok(
    markdown.includes('https://developer.tech/vite-vs-turbopack-benchmark'),
    'Includes working SerpApi link 1'
  );
  assert.ok(
    markdown.includes('https://vite.dev/guide/performance'),
    'Includes working SerpApi link 2'
  );

  // Assert spoken response constraints
  const spoken = artifact.spokenResponse;
  const wordCount = spoken.split(/\s+/).filter(Boolean).length;
  assert.ok(wordCount <= 28, `Spoken response must be conversational (was ${wordCount} words)`);
  assert.ok(spoken.includes('developer.tech'), 'Spoken response credits primary source domain');
  assert.ok(!spoken.includes('http'), 'Spoken response must never pronounce raw URLs');
  assert.ok(
    !spoken.includes('*') && !spoken.includes('#'),
    'Spoken response must have zero markdown syntax'
  );
});

// --- 2. Fallback Synthesis via localFallbackReply with Research Context ---
test('Fallback Integration - localFallbackReply synthesizes evidence when researchContext string is provided', () => {
  const query = 'compare Bun vs Node.js runtime performance';
  const rawContextString = `Verified Search Results (serpapi):
1. Bun vs Node.js: 2026 Runtime Performance Analysis [bun.sh]
   Direct Link: https://bun.sh/blog/bun-v1.2-node-benchmarks
   Summary: Bun demonstrates faster startup latency and native SQLite integration, whereas Node.js has long-term stability and mature APM tooling.
2. Node.js 24 LTS Release Notes & Enterprise Support [nodejs.org]
   Direct Link: https://nodejs.org/en/blog/release/v24-lts
   Summary: Node 24 introduces native permission models and stabilized sea single executable applications.`;

  const reply = localFallbackReply(query, null, rawContextString);

  assert.equal(reply.responseMode, 'HYBRID');
  assert.ok(reply.visualResponse.content.includes('| Evaluation Criterion |'));
  assert.ok(reply.visualResponse.content.includes('https://bun.sh/blog/bun-v1.2-node-benchmarks'));
  assert.ok(reply.visualResponse.content.includes('https://nodejs.org/en/blog/release/v24-lts'));
  assert.ok(!reply.spokenResponse.includes('http'));
});

// --- 3. Academic Paper Synthesis with DOIs ---
test('Academic Synthesis - Synthesizes peer-reviewed citations with DOIs for scholarly queries', () => {
  const query = 'recent research papers on transformer inference latency';
  const mockScholarData = {
    query: 'transformer inference latency optimization',
    source: 'Google Scholar via SerpApi',
    isAcademic: true,
    results: [
      {
        title: 'Speculative Decoding for Sub-millisecond LLM Inference',
        url: 'https://arxiv.org/abs/2401.12345',
        snippet: 'We introduce drafted token verification reducing inference latency by 2.8x.',
        doi: '10.1145/3613904.3642400',
        authors: ['Chen et al.'],
        year: 2026,
        source: 'ACM SIGMOD',
      },
    ],
  };

  const artifact = synthesizeEvidenceArtifact(query, mockScholarData, { lang: 'en' });

  assert.equal(artifact.responseMode, 'HYBRID');
  assert.ok(artifact.visualResponse.title.includes('Academic Literature'));
  assert.ok(artifact.visualResponse.content.includes('10.1145/3613904.3642400'));
  assert.ok(artifact.visualResponse.content.includes('Chen et al.'));
  assert.ok(artifact.spokenResponse.includes('Chen et al.'));
});

// --- 4. Multilingual Synthesis (Hindi & Hinglish) ---
test('Multilingual Synthesis - Generates fluent Hindi and Hinglish spoken summaries', () => {
  const query = 'compare Redis and Memcached';
  const mockData = {
    query: 'redis memcached comparison',
    results: [
      {
        title: 'Redis vs Memcached Caching Benchmark',
        url: 'https://redis.io/compare/memcached',
        snippet:
          'Redis offers rich data structures and persistence, whereas Memcached provides multithreaded caching.',
        source: 'redis.io',
      },
    ],
  };

  const hiArtifact = synthesizeEvidenceArtifact(query, mockData, { lang: 'hi' });
  assert.ok(hiArtifact.spokenResponse.includes('सत्यापित डेटा'));

  const hinglishArtifact = synthesizeEvidenceArtifact(query, mockData, { lang: 'hinglish' });
  assert.ok(hinglishArtifact.spokenResponse.includes('verified sources ke mutabik'));
});

// --- 5. Full End-to-End Workflow: Research -> Comparison -> Barge-in Interruption ---
test('End-to-End Workflow - SerpApi research response followed by mid-flight barge-in interruption', async () => {
  const server = createAuroraServer({
    mock: true,
    mockAudio: true,
    delayMs: 350, // ensures reproducible window for barge-in
    quiet: true,
    serpapiEnabled: true,
  });

  const { port } = await server.listen(0);
  const wsUrl = `ws://localhost:${port}`;

  try {
    await new Promise((resolve, reject) => {
      const ws = new WebSocket(wsUrl);
      const messages = [];

      let turn1Started = false;
      let turn1Interrupted = false;
      let turn2Gen = null;
      let turn2Done = false;

      const timer = setTimeout(() => {
        ws.close();
        reject(new Error('End-to-end workflow timed out'));
      }, 15000);

      ws.on('open', () => {});

      ws.on('message', (raw) => {
        const msg = JSON.parse(raw.toString());
        messages.push(msg);

        if (msg.type === 'handshake') {
          // Send Turn 1: Research and comparison query
          ws.send(
            JSON.stringify({
              type: 'query',
              text: 'Compare current libraries for WebSocket audio streaming in 2026',
              timestamp: Date.now(),
            })
          );
        }

        if (msg.type === 'research_started') {
          turn1Started = true;
        }

        // Mid-flight barge-in: Interrupt during thinking/research execution
        if (msg.type === 'thinking' && !turn1Interrupted) {
          setTimeout(() => {
            ws.send(JSON.stringify({ type: 'interrupt', timestamp: Date.now() }));
          }, 60);
        }

        if (msg.type === 'interrupted') {
          turn1Interrupted = true;
          assert.equal(msg.oldGeneration, 1, 'Interrupted generation 1');
          assert.equal(msg.newGeneration, 2, 'Incremented to generation 2');

          // Send Turn 2: Redirection
          ws.send(
            JSON.stringify({
              type: 'query',
              text: 'Wait, just tell me what Rime TTS is in one sentence.',
              timestamp: Date.now(),
            })
          );
        }

        if (msg.type === 'user_text' && msg.text.includes('Rime TTS')) {
          turn2Gen = msg.generation;
          assert.ok(turn2Gen >= 2, 'Turn 2 generation should be >= 2');
        }

        if (msg.type === 'ai_text' && turn2Gen && msg.generation === turn2Gen) {
          assert.ok(msg.text, 'Received redirected reply for generation');
        }

        if (msg.type === 'done' && turn2Gen && msg.generation === turn2Gen) {
          turn2Done = true;
          clearTimeout(timer);
          ws.close();
          assert.ok(turn1Started, 'Turn 1 research was started');
          assert.ok(turn2Done, 'Turn 2 completed cleanly after interruption');
          resolve();
        }
      });

      ws.on('error', reject);
    });
  } finally {
    await server.close();
  }
});
