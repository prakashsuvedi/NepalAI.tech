import {
  classifyAiNewsCategory,
  CURATED_NEPAL_AI_NEWS,
  isAiRelatedTitle,
  mergeAndFilterAiNews,
  parseAiRss2JsonFeed,
  parseHackerNewsAiStories,
} from '../utils/openAiNewsApi';
import { BLOWN_AI_IDEAS, BLOWN_IDEA_GOALS } from '../data/blownAiIdeas';

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(`Assertion failed: ${message}`);
}

console.log('--- Running AI Hub, Live News & Blown Ideas Tests ---');

// 1. AI keyword filtering
assert(isAiRelatedTitle('Open-weight Qwen LLM with Devanagari OCR support'), 'Must match LLM/OCR titles');
assert(isAiRelatedTitle('Why Claude MCP Agents change developer workflows'), 'Must match AI agent titles');
assert(isAiRelatedTitle('Best hiking boots for Everest Base Camp') === false, 'Must skip unrelated non-AI topics');

// 2. Hacker News AI Story Parser
const hnParsed = parseHackerNewsAiStories([
  {
    id: 1001,
    title: 'DeepSeek R1 Open Weights Benchmark & Local Ollama Guide',
    score: 420,
    time: 1764200000,
    url: 'https://example.com/deepseek-ollama',
  },
  {
    id: 1002,
    title: 'DeepSeek R1 Open Weights Benchmark & Local Ollama Guide', // duplicate
    score: 120,
    time: 1764200100,
  },
  {
    id: 1003,
    title: 'City Council approves new bike lane budget', // non-AI
    score: 300,
    time: 1764200200,
  },
  null,
]);

assert(hnParsed.length === 1, `Expected 1 filtered & deduplicated AI HN story, got ${hnParsed.length}`);
assert(hnParsed[0].category === 'Research & Open Source', `Expected Research & Open Source, got ${hnParsed[0].category}`);
assert(hnParsed[0].scoreLabel === '420 pts', 'Preserves upvote label');

// 3. RSS2JSON AI News Parser
const rssParsed = parseAiRss2JsonFeed(
  {
    status: 'ok',
    items: [
      {
        title: 'New Agentic Coding Copilots Ship Multi-File MCP Workflows',
        pubDate: '2026-11-26 08:30:00',
        link: 'https://huggingface.co/blog/agents-mcp',
        description: '<p>Developers are adopting <strong>MCP workflows</strong> across local IDEs.</p>',
      },
      {
        title: 'Nepali Banking AI KYC Pipeline Cuts Manual Review',
        pubDate: '2026-11-25 10:00:00',
        link: 'https://nepalai.tech',
        description: 'Kathmandu fintech teams deploy Devanagari OCR.',
      },
    ],
  },
  'Hugging Face Blog'
);

assert(rssParsed.length === 2, `Expected 2 RSS AI items, got ${rssParsed.length}`);
assert(rssParsed[0].category === 'AI Tools & Agents', `Expected AI Tools & Agents, got ${rssParsed[0].category}`);
assert(!rssParsed[0].summary.includes('<p>'), 'Must strip HTML tags from RSS summary');
assert(classifyAiNewsCategory(rssParsed[1].headline, rssParsed[1].summary) === 'Nepal AI Ecosystem', 'Detects Nepal AI Ecosystem cleanly');

// 4. Interleaving & Filtering
const merged = mergeAndFilterAiNews(hnParsed, [], { category: 'all', limit: 10 });
assert(merged.length === 1 + CURATED_NEPAL_AI_NEWS.length, 'Merges live Open API and curated Nepal AI news without duplicates');
const onlyNepal = mergeAndFilterAiNews(hnParsed, [], { category: 'Nepal AI Ecosystem', search: 'nrb', limit: 10 });
assert(onlyNepal.length === 1 && onlyNepal[0].id === 'nepal-ai-nrb-2026', 'Filters by category and search query accurately');

// 5. Blown AI Ideas Data Integrity
assert(BLOWN_AI_IDEAS.length >= 9, `Expected >= 9 Mind-Blown AI Ideas, got ${BLOWN_AI_IDEAS.length}`);
const ideaIds = new Set(BLOWN_AI_IDEAS.map((i) => i.id));
assert(ideaIds.size === BLOWN_AI_IDEAS.length, 'All Mind-Blown AI Idea IDs must be unique');

for (const idea of BLOWN_AI_IDEAS) {
  assert(idea.titleEn.length > 8 && idea.titleNe.length > 5, `Idea ${idea.id} needs bilingual titles`);
  assert(idea.hookEn.length > 15 && idea.hookNe.length > 10, `Idea ${idea.id} needs bilingual hooks`);
  assert(idea.stepsEn.length === 3 && idea.stepsNe.length === 3, `Idea ${idea.id} needs 3 bilingual workflow steps`);
  assert(idea.prompt.trim().length > 40, `Idea ${idea.id} needs a concrete runnable prompt`);
}

const goalValues = new Set(BLOWN_AI_IDEAS.map((i) => i.goal));
for (const goal of BLOWN_IDEA_GOALS.filter((g) => g.id !== 'all')) {
  assert(goalValues.has(goal.id as any), `Goal tab "${goal.id}" must have at least one blueprint`);
}

console.log('✅ ALL AI HUB, LIVE NEWS & BLOWN IDEAS TESTS PASSED');
