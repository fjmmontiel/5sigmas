#!/usr/bin/env node

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const api = require(path.join(root, 'docs/assets/javascripts/tools/model-price-performance-core.js'));
const data = JSON.parse(fs.readFileSync(path.join(root, 'docs/assets/data/tools/model-price-performance.json'), 'utf8'));

const sourceSpeedAudit = execFileSync(
  process.execPath,
  [path.join(root, 'scripts/refresh_model_price_performance_upstream.mjs'), '--test-source-speed'],
  { cwd: root, encoding: 'utf8', timeout: 15_000 }
);
assert.match(sourceSpeedAudit, /15 deterministic positive\/negative regressions passed/, 'source-owned output speed parser must pass without network');

const refreshPolicyAudit = execFileSync(process.execPath,
  [path.join(root, 'scripts/refresh_model_price_performance_upstream.mjs'), '--test-refresh-policy'],
  {cwd:root, encoding:'utf8', timeout:15_000});
assert.match(refreshPolicyAudit, /14 freshness/, 'availability loss and recovery must force refresh');

const SNAPSHOT = data.updated_at;
assert.match(SNAPSHOT, /^\d{4}-\d{2}-\d{2}$/, 'dataset snapshot must be YYYY-MM-DD');
const wallAgeDays = (Date.now() - Date.parse(`${SNAPSHOT}T23:59:59Z`)) / 86_400_000;
assert.ok(wallAgeDays >= -1 && wallAgeDays <= data.freshness_policy.review_interval_days, `dataset snapshot is outside freshness window: ${SNAPSHOT}`);
const close = (actual, expected, epsilon = 1e-10, label = '') => {
  assert.ok(Math.abs(actual - expected) <= epsilon, `${label}: expected ${expected}, got ${actual}`);
};

assert.equal(data.schema_version, 2);
assert.ok(data.freshness_policy?.review_interval_days <= 7);
assert.equal(data.freshness_policy?.performance_review_interval_days, 1);
assert.ok(data.methodology?.benchmark?.includes('Artificial Analysis Intelligence Index v5.1'));
assert.equal(data.release_coverage?.reviewed_through, SNAPSHOT);
assert.match(data.release_coverage?.source?.url || '', /^https:\/\/artificialanalysis\.ai\/models\/releases/);
assert.ok(data.models.length >= 15, 'expected the refreshed current comparison set');

for (const requiredRelease of [
  'Claude Opus 5.6', 'Claude Sonnet 5.6', 'GPT-6.2 Sol', 'GPT-6 Luna', 'GPT-6.3 Astra', 'Grok 4.7',
  'Gemini Helium', 'Gemini 4 Neon', 'Gemini 4 Hydrogen', 'Qwen4 Max', 'MiMo-V2.6-Pro', 'Step 5', 'Amazon Ergo',
  'GLM 5.3 Flash', 'Claude Fable 5.2', 'Mistral Large 4', 'Claude Haiku 5.5', 'GPT-6.1 Terra'
]) {
  assert.ok(data.release_coverage.included_release_names.includes(requiredRelease), `${requiredRelease}: release coverage missing`);
}

const ids = new Set();
for (const model of data.models) {
  assert.match(model.id, /^[a-z0-9-]+$/);
  assert.ok(!ids.has(model.id), `${model.id}: duplicate id`);
  ids.add(model.id);
  assert.ok(model.provider && model.model && model.variant, `${model.id}: identity fields required`);
  assert.ok(Number(model.context_tokens) > 0, `${model.id}: positive context required`);
  assert.ok(Number(model.input_usd_per_million) >= 0, `${model.id}: input price required`);
  assert.ok(Number(model.output_usd_per_million) >= 0, `${model.id}: output price required`);
  assert.ok(Number(model.intelligence_index) > 0, `${model.id}: intelligence measurement required`);
  for (const metric of ['output_tokens_per_second', 'ttft_seconds']) {
    if (model[metric] === null) {
      const evidence = model.sources.benchmark.performance_availability;
      assert.equal(evidence?.status, 'unavailable');
      assert.equal(evidence.source_url, model.sources.benchmark.url);
      assert.equal(evidence.confirmation_url, evidence.source_url.replace(/\/$/, '') + '/providers');
      assert.equal(evidence.checked_on, model.sources.benchmark.performance_snapshot_on);
      assert.ok(evidence.reason);
    } else assert.ok(typeof model[metric] === 'number' && model[metric] > 0, `${model.id}: positive metric or evidenced null required`);
  }
  for (const key of ['specs_pricing', 'benchmark']) {
    const source = model.sources?.[key];
    assert.match(source?.url || '', /^https:\/\//, `${model.id}: ${key} URL required`);
    assert.match(source?.verified_on || '', /^\d{4}-\d{2}-\d{2}$/, `${model.id}: ${key} verified_on required`);
    // Provider price checks and Artificial Analysis benchmark snapshots have
    // independent clocks. A later primary pricing verification does not imply
    // a new benchmark measurement, nor is a newer provider check invalid.
    const baseline = key === 'specs_pricing' ? Date.now() : Date.parse(`${SNAPSHOT}T00:00:00Z`);
    const verifiedAt = Date.parse(`${source.verified_on}${key === 'specs_pricing' ? 'T23:59:59Z' : 'T00:00:00Z'}`);
    const ageDays = (baseline - verifiedAt) / 86_400_000;
    const lowerBound = key === 'specs_pricing' ? -1 : 0;
    assert.ok(ageDays >= lowerBound && ageDays <= data.freshness_policy.review_interval_days,
      `${model.id}: ${key} verification is stale or future-dated`);
  }
  const performanceAgeDays = (Date.parse(`${SNAPSHOT}T00:00:00Z`) - Date.parse(`${model.sources.benchmark.performance_snapshot_on}T00:00:00Z`)) / 86_400_000;
  assert.ok(performanceAgeDays >= 0 && performanceAgeDays <= data.freshness_policy.performance_review_interval_days, `${model.id}: performance snapshot is stale`);
  assert.equal(model.sources.benchmark.index_family, 'Artificial Analysis Intelligence Index v5.1');
}

for (const retiredId of [
  'anthropic-claude-opus-5-max',
  'anthropic-claude-fable-5-1-max',
  'openai-gpt-6-2-astra-max',
  'openai-gpt-6-astra-max',
  'openai-gpt-6-1-sol-max',
  'google-gemini-3-8-flash-high',
  'alibaba-qwen-3-8-max-0902',
  'openai-gpt-5-6-sol-max',
  'anthropic-claude-opus-5-5-xhigh',
  'anthropic-claude-sonnet-5-5-max',
  'openai-gpt-6-sol-max',
  'openai-gpt-5-6-luna-max',
  'google-gemini-3-6-flash-high'
]) {
  assert.ok(!ids.has(retiredId), `${retiredId}: superseded row must not remain in current chart`);
}

const byId = new Map(data.models.map((model) => [model.id, model]));
const opus = byId.get('anthropic-claude-opus-5-6-max');
const sonnet = byId.get('anthropic-claude-sonnet-5-6-max');
const haiku = byId.get('anthropic-claude-haiku-5-5-max');
const astra = byId.get('openai-gpt-6-3-astra-max');
const sol = byId.get('openai-gpt-6-2-sol-max');
const luna = byId.get('openai-gpt-6-luna-max');
const gemini = byId.get('google-gemini-4-hydrogen-high');
const grok = byId.get('spacexai-grok-4-7-high');
const mistralLarge4 = byId.get('mistral-mistral-large-4-high');
for (const model of [opus, sonnet, astra, sol, luna, gemini, grok, mistralLarge4]) assert.ok(model, 'required refreshed comparison model missing');

assert.deepEqual([opus.input_usd_per_million, opus.output_usd_per_million], [4, 20]);
assert.deepEqual([sonnet.input_usd_per_million, sonnet.output_usd_per_million], [2, 10]);
assert.deepEqual([haiku.input_usd_per_million, haiku.output_usd_per_million], [0.1, 0.5]);
assert.deepEqual([haiku.long_context.threshold_input_tokens,haiku.long_context.input_multiplier,haiku.long_context.output_multiplier], [100000,5,5]);
assert.deepEqual([astra.input_usd_per_million, astra.output_usd_per_million], [8, 40]);
assert.deepEqual([sol.input_usd_per_million, sol.output_usd_per_million], [2, 10]);
assert.deepEqual([luna.input_usd_per_million, luna.output_usd_per_million], [0.1, 0.5]);
assert.deepEqual([gemini.input_usd_per_million, gemini.output_usd_per_million], [1.50, 7.50]);
assert.deepEqual([grok.input_usd_per_million, grok.output_usd_per_million], [2, 6]);
assert.deepEqual([mistralLarge4.input_usd_per_million, mistralLarge4.output_usd_per_million], [0.7, 2.1]);
assert.equal(mistralLarge4.context_tokens, 1000000);
assert.equal(mistralLarge4.intelligence_index, 24);
// Availability is validated above from dated evidence, not pinned forever to null.
// A later source-confirmed recovery must be allowed to restore numeric values.

{
  const scheduled = { input_usd_per_million: 0.75, output_usd_per_million: 3.75,
    future_price: { effective_from: '2027-01-01', input_usd_per_million: 1.5, output_usd_per_million: 7.5 } };
  const current = api.resolvePricing(scheduled, '2026-09-24T12:00:00Z');
  close(current.input, 0.75, 1e-12, 'Gemini current input');
  close(current.output, 3.75, 1e-12, 'Gemini current output');
  assert.equal(current.effectiveFrom, null);
  const future = api.resolvePricing(scheduled, '2027-01-01T00:00:00Z');
  close(future.input, 1.5, 1e-12, 'Gemini future input');
  close(future.output, 7.5, 1e-12, 'Gemini future output');
  assert.equal(future.effectiveFrom, '2027-01-01');
}

{
  const long = api.calculateScenarioCost(sol, 300_000, 1_000, '2026-09-24T12:00:00Z');
  assert.equal(long.longContextActive, true);
  close(long.inputRate, 4, 1e-12, 'Sol long-context input rate');
  close(long.outputRate, 15, 1e-12, 'Sol long-context output rate');
  close(long.costPerRequest, 1.215, 1e-12, 'Sol long-context scenario cost');
}
{
  const long = api.calculateScenarioCost(grok, 300_000, 1_000, '2026-09-24T12:00:00Z');
  assert.equal(long.longContextActive, true);
  close(long.inputRate, 4, 1e-12, 'Grok long-context input rate');
  close(long.outputRate, 12, 1e-12, 'Grok long-context output rate');
}

const rows = api.enrichModels(data.models, { inputTokens: 4_000, outputTokens: 500 }, '2026-09-24T12:00:00Z');
assert.equal(rows.length, data.models.length);
close(rows.find((row) => row.id === luna.id).scenario.costPerRequest, 0.00065, 1e-12, 'Luna default cost');

const frontier = rows.filter((item) => item.on_frontier);
assert.ok(frontier.length >= 2, 'expected a non-trivial Pareto frontier');
for (const candidate of frontier) {
  const dominated = rows.some((other) => other.id !== candidate.id
    && Number(other.intelligence_index) >= Number(candidate.intelligence_index)
    && Number(other.scenario.costPerRequest) <= Number(candidate.scenario.costPerRequest)
    && (Number(other.intelligence_index) > Number(candidate.intelligence_index)
      || Number(other.scenario.costPerRequest) < Number(candidate.scenario.costPerRequest)));
  assert.equal(dominated, false, `${candidate.id}: frontier member is dominated`);
}

const highQuality = api.filterModels(rows, { minIntelligence: 50 });
assert.ok(highQuality.length >= 3);
assert.ok(highQuality.every((row) => row.intelligence_index >= 50));

const lowTtft = api.filterModels(rows, { maxTtftSeconds: 3 });
assert.equal(lowTtft.length, 0);
assert.ok(lowTtft.every((row) => row.ttft_seconds <= 3));

const summary = api.summary(rows);
assert.equal(summary.smartest.intelligence_index, Math.max(...rows.map((row) => Number(row.intelligence_index))));
assert.equal(summary.cheapest.scenario.costPerRequest, Math.min(...rows.map((row) => Number(row.scenario.costPerRequest))));
assert.equal(summary.fastest, null);
assert.equal(summary.lowestLatency, null);

const excluded = new Map((data.release_coverage.reviewed_not_charted || []).map((row) => [row.model, row.reason]));
assert.match(excluded.get('DeepSeek V4 Flash Vision') || '', /Superseded/i);
assert.match(excluded.get('Grok 4.6') || '', /Superseded/i);
assert.match(excluded.get('Gemini 4 Argon') || '', /speed|TTFT/i);
assert.ok(excluded.size >= 25, 'release coverage ledger should record every reviewed-but-not-charted release');
const supersession = new Map((data.release_coverage.supersession_events || []).map((row) => [row.model, row]));
assert.equal(data.release_coverage.retained_active_baselines.includes('Gemini 3.6 Flash'), false);
assert.match(supersession.get('Gemini 3.6 Flash')?.reason || '', /deprecated|historical/i);
assert.equal(supersession.get('Gemini 3.6 Flash')?.replacement, 'Gemini 3.8 Flash');
assert.match(supersession.get('Gemini 3.7 Flash')?.reason || '', /deprecated|supersession/i);
assert.equal(supersession.get('GPT-6 Sol')?.replacement, 'GPT-6.1 Sol');

console.log(`Model price/performance tests passed: ${data.models.length} current configurations; v5.1 provenance, release coverage, pricing rules, filters, sorting and Pareto frontier verified.`);


const unavailableRow = {...rows[0], id: 'unavailable', output_tokens_per_second: null, ttft_seconds: null};
assert.equal(api.summary([unavailableRow]).fastest, null);
assert.equal(api.summary([unavailableRow]).lowestLatency, null);
assert.equal(api.filterModels([unavailableRow], {maxTtftSeconds: 3}).length, 0);
const availableRow = {...rows[0], id: 'available', output_tokens_per_second: 10, ttft_seconds: 1};
assert.equal(api.sortModels([unavailableRow, availableRow], 'latency').at(-1).id, 'unavailable');
assert.equal(api.sortModels([unavailableRow, availableRow], 'speed').at(-1).id, 'unavailable');
