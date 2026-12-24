(() => {
  'use strict';

  const root = document.querySelector('[data-s5-model-explorer]');
  if (!root || !window.S5ModelPricePerformance) return;

  const locale = root.dataset.locale === 'en' ? 'en' : 'es';
  const api = window.S5ModelPricePerformance;
  const lang = locale === 'es' ? 'es-ES' : 'en-US';
  const strings = {
    es: {
      allProviders: 'Todos los proveedores',
      models: 'modelos',
      costComparison: 'Coste por solicitud · USD',
      noModels: 'Ningún modelo cumple estos filtros.',
      frontier: 'frontera precio/inteligencia',
      notFrontier: 'fuera de la frontera',
      copied: 'Enlace copiado',
      copyFailed: 'No se pudo copiar. La URL ya contiene el escenario para copiarla manualmente.',
      verified: 'verificado',
      currentPrice: 'precio vigente',
      futurePrice: 'cambio anunciado',
      longContext: 'ajuste por contexto largo activo',
      intelligence: 'Índice de inteligencia',
      cost: 'Coste por solicitud',
      speed: 'Velocidad de salida',
      latency: 'TTFT',
      context: 'Contexto',
      highest: 'Mayor índice',
      cheapest: 'Menor coste',
      fastest: 'Mayor velocidad',
      lowestLatency: 'Menor TTFT',
      noScore: 'sin dato',
      source: 'Fuentes',
      priceSource: 'precio y especificaciones',
      benchmarkSource: 'benchmark y rendimiento',
      scenario: 'Escenario 5sigmas — precio y rendimiento de modelos',
      tableModel: 'Modelo',
      tableCost: 'Coste',
      tableIndex: 'Índice',
      tableSpeed: 'tokens/s',
      tableLatency: 'TTFT',
      tableContext: 'Contexto',
      tableSignal: 'Lectura',
      chartEmpty: 'Amplía los filtros para volver a dibujar la comparación.',
      summary: (count, frontier) => `${count} modelos comparables · ${frontier} en la frontera precio/inteligencia para este escenario`,
      point: (name, cost, intelligence) => `${name}. Coste ${cost}. Índice de inteligencia ${intelligence}.`
    },
    en: {
      allProviders: 'All providers',
      models: 'models',
      costComparison: 'Cost per request · USD',
      noModels: 'No models match these filters.',
      frontier: 'price/intelligence frontier',
      notFrontier: 'off the frontier',
      copied: 'Link copied',
      copyFailed: 'Could not copy. The URL already contains the scenario so you can copy it manually.',
      verified: 'verified',
      currentPrice: 'current price',
      futurePrice: 'announced change',
      longContext: 'long-context adjustment active',
      intelligence: 'Intelligence Index',
      cost: 'Cost per request',
      speed: 'Output speed',
      latency: 'TTFT',
      context: 'Context',
      highest: 'Highest index',
      cheapest: 'Lowest cost',
      fastest: 'Highest speed',
      lowestLatency: 'Lowest TTFT',
      noScore: 'no data',
      source: 'Sources',
      priceSource: 'pricing and specifications',
      benchmarkSource: 'benchmark and performance',
      scenario: '5sigmas scenario — model price and performance',
      tableModel: 'Model',
      tableCost: 'Cost',
      tableIndex: 'Index',
      tableSpeed: 'tokens/s',
      tableLatency: 'TTFT',
      tableContext: 'Context',
      tableSignal: 'Read',
      chartEmpty: 'Relax the filters to draw the comparison again.',
      summary: (count, frontier) => `${count} comparable models · ${frontier} on the price/intelligence frontier for this scenario`,
      point: (name, cost, intelligence) => `${name}. Cost ${cost}. Intelligence Index ${intelligence}.`
    }
  }[locale];

  const fields = Object.fromEntries([...root.querySelectorAll('[data-field]')].map((node) => [node.dataset.field, node]));
  const outputs = Object.fromEntries([...root.querySelectorAll('[data-output]')].map((node) => [node.dataset.output, node]));
  const feedback = root.querySelector('[data-s5-tool-feedback]');
  const tableBody = root.querySelector('[data-model-table-body]');
  const chart = root.querySelector('[data-model-chart]');
  const chartPoints = root.querySelector('[data-model-chart-points]');
  const focus = root.querySelector('[data-model-focus]');
  let data = null;
  let selectedModelId = null;
  let lastMeasuredScenario = null;
  let lastCompletedScenario = null;

  const defaults = {
    inputTokens: 4000,
    outputTokens: 500,
    provider: 'all',
    minIntelligence: 0,
    maxTtftSeconds: 0,
    minContextTokens: 0,
    maxCostPerRequest: 0,
    xAxis: 'cost',
    yAxis: 'intelligence',
    sortBy: 'frontier'
  };

  const params = {
    inputTokens: 'in', outputTokens: 'out', provider: 'provider', minIntelligence: 'minq',
    maxTtftSeconds: 'maxttft', minContextTokens: 'minctx', maxCostPerRequest: 'maxcost',
    xAxis: 'x', yAxis: 'y', sortBy: 'sort'
  };

  const axis = {
    cost: { label: strings.cost, lowerBetter: true, value: (row) => row.scenario.costPerRequest, format: (value) => formatCurrency(value, value < .01 ? 4 : 3) },
    intelligence: { label: strings.intelligence, lowerBetter: false, value: (row) => row.intelligence_index, format: (value) => formatNumber(value, 0) },
    speed: { label: strings.speed, lowerBetter: false, value: (row) => row.output_tokens_per_second, format: (value) => `${formatNumber(value, 1)} tok/s` },
    latency: { label: strings.latency, lowerBetter: true, value: (row) => row.ttft_seconds, format: (value) => `${formatNumber(value, 2)} s` },
    context: { label: strings.context, lowerBetter: false, value: (row) => row.context_tokens, format: (value) => formatTokens(value) }
  };

  function number(name) {
    const value = Number(fields[name]?.value ?? 0);
    return Number.isFinite(value) ? value : 0;
  }

  function formatCurrency(value, digits = 3) {
    return new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits }).format(Number(value) || 0);
  }

  function formatNumber(value, digits = 1) {
    if (value == null || !Number.isFinite(Number(value))) return strings.noScore;
    return new Intl.NumberFormat(lang, { maximumFractionDigits: digits }).format(Number(value));
  }

  function formatMetric(value, digits, unit) {
    return value == null ? strings.noScore : `${formatNumber(value, digits)}${unit}`;
  }

  function formatTokens(value) {
    const numberValue = Number(value) || 0;
    if (numberValue >= 1_000_000) return `${formatNumber(numberValue / 1_000_000, 2)}M`;
    if (numberValue >= 1_000) return `${formatNumber(numberValue / 1_000, 0)}k`;
    return formatNumber(numberValue, 0);
  }

  function setFeedback(message) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.hidden = !message;
  }

  function readState() {
    return {
      inputTokens: Math.max(0, number('inputTokens')),
      outputTokens: Math.max(0, number('outputTokens')),
      provider: fields.provider?.value || 'all',
      minIntelligence: Math.max(0, number('minIntelligence')),
      maxTtftSeconds: Math.max(0, number('maxTtftSeconds')),
      minContextTokens: Math.max(0, number('minContextTokens')),
      maxCostPerRequest: Math.max(0, number('maxCostPerRequest')),
      xAxis: fields.xAxis?.value || 'cost',
      yAxis: fields.yAxis?.value || 'intelligence',
      sortBy: fields.sortBy?.value || 'frontier'
    };
  }

  function activeRows() {
    const state = readState();
    const enriched = api.enrichModels(data.models, state, new Date());
    const filtered = api.filterModels(enriched, state);
    return { state, rows: api.sortModels(filtered, state.sortBy) };
  }

  function renderCostComparison({ cheapest, smartest }) {
    const panel = root.querySelector('[data-model-snapshot]');
    if (!panel) return;
    if (!cheapest) {
      panel.textContent = strings.noModels;
      return;
    }
    const leaders = [[strings.cheapest, cheapest]];
    if (smartest === cheapest) leaders[0][0] += ' · ' + strings.highest;
    else if (smartest) leaders.push([strings.highest, smartest]);
    const maximum = Math.max(...leaders.map(([, row]) => row.scenario.costPerRequest));
    panel.innerHTML = `<strong>${escapeHtml(strings.costComparison)}</strong>` + leaders.map(([label, row]) => {
      const cost = row.scenario.costPerRequest;
      const share = maximum > 0 ? 100 * cost / maximum : 0;
      const caption = row === smartest ? label : label + ' · ' + strings.tableIndex;
      return `<div class="s5-model-comparison">
        <small>${escapeHtml(caption)} ${escapeHtml(formatNumber(row.intelligence_index, 0))}</small>
        <b>${escapeHtml(row.model)}</b><span>${escapeHtml(axis.cost.format(cost))}</span>
        <div aria-hidden="true"><div style="width:${share}%"></div></div>
      </div>`;
    }).join('');
  }

  function renderSummary(rows) {
    const summary = api.summary(rows);
    renderCostComparison(summary);
    const frontierCount = rows.filter((row) => row.on_frontier).length;
    outputs.visibleCount.textContent = formatNumber(summary.count, 0);
    outputs.frontierCount.textContent = formatNumber(frontierCount, 0);
    outputs.summarySentence.textContent = strings.summary(summary.count, frontierCount);

    const cards = [
      ['smartest', strings.highest, summary.smartest, (row) => `${row.model} · ${formatNumber(row.intelligence_index, 0)}`],
      ['cheapest', strings.cheapest, summary.cheapest, (row) => `${row.model} · ${formatCurrency(row.scenario.costPerRequest, row.scenario.costPerRequest < .01 ? 4 : 3)}`],
      ['fastest', strings.fastest, summary.fastest, (row) => `${row.model} · ${formatNumber(row.output_tokens_per_second, 1)} tok/s`],
      ['lowestLatency', strings.lowestLatency, summary.lowestLatency, (row) => `${row.model} · ${formatNumber(row.ttft_seconds, 2)} s`]
    ];
    for (const [key, label, row, formatter] of cards) {
      const node = outputs[key];
      if (!node) continue;
      node.innerHTML = `<small>${escapeHtml(label)}</small><strong>${row ? escapeHtml(formatter(row)) : '—'}</strong>`;
    }
  }

  function metricValue(row, key) {
    const metric = axis[key] || axis.cost;
    const raw = metric.value(row);
    if (raw == null) return null;
    const value = Number(raw);
    return Number.isFinite(value) ? value : null;
  }

  function boxesOverlap(a, b, gap = 4) {
    return !(
      a.right + gap <= b.left ||
      b.right + gap <= a.left ||
      a.bottom + gap <= b.top ||
      b.bottom + gap <= a.top
    );
  }

  function boxContainsAnchor(box, anchor, gap = 5) {
    return anchor.x >= box.left - gap && anchor.x <= box.right + gap && anchor.y >= box.top - gap && anchor.y <= box.bottom + gap;
  }

  function appendChartAnnotation(item, anchorX, anchorY, dx, dy) {
    const length = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const leader = document.createElement('span');
    leader.dataset.modelLeader = item.row.id;
    leader.setAttribute('aria-hidden', 'true');
    leader.style.position = 'absolute';
    leader.style.left = `${anchorX}px`;
    leader.style.top = `${anchorY}px`;
    leader.style.width = `${length}px`;
    leader.style.height = '1px';
    leader.style.background = 'var(--s5-line-strong)';
    leader.style.opacity = '.58';
    leader.style.transformOrigin = '0 50%';
    leader.style.transform = `rotate(${angle}rad)`;
    leader.style.pointerEvents = 'none';
    leader.style.zIndex = '0';
    chartPoints.append(leader);

    const anchor = document.createElement('span');
    anchor.dataset.modelAnchor = item.row.id;
    anchor.setAttribute('aria-hidden', 'true');
    anchor.style.position = 'absolute';
    anchor.style.left = `${anchorX}px`;
    anchor.style.top = `${anchorY}px`;
    anchor.style.width = '6px';
    anchor.style.height = '6px';
    anchor.style.borderRadius = '50%';
    anchor.style.background = 'var(--s5-text)';
    anchor.style.transform = 'translate(-50%, -50%)';
    anchor.style.pointerEvents = 'none';
    anchor.style.zIndex = '3';
    chartPoints.append(anchor);
  }

  function placeChartLabels(items) {
    if (!chartPoints || !items.length) return;
    const plotWidth = chartPoints.clientWidth;
    const plotHeight = chartPoints.clientHeight;
    if (!plotWidth || !plotHeight) return;

    const anchors = items.map((item) => ({
      id: item.row.id,
      x: item.x * plotWidth,
      y: item.y * plotHeight
    }));
    const placed = [];
    const density = (item) => anchors.reduce((score, anchor) => {
      const distance = Math.hypot(item.x * plotWidth - anchor.x, item.y * plotHeight - anchor.y);
      return score + (distance > 0 && distance < 140 ? 140 - distance : 0);
    }, 0);
    const ordered = [...items].sort((a, b) =>
      density(b) - density(a) || a.y - b.y || a.x - b.x || a.row.id.localeCompare(b.row.id)
    );

    for (const item of ordered) {
      const width = item.point.offsetWidth;
      const height = item.point.offsetHeight;
      const anchorX = item.x * plotWidth;
      const anchorY = item.y * plotHeight;
      const candidates = [];

      for (const radius of [34, 48, 64, 82, 102, 126, 154, 186, 222]) {
        for (let step = 0; step < 16; step += 1) {
          const angle = (Math.PI * 2 * step) / 16;
          const x = anchorX + Math.cos(angle) * radius;
          const y = anchorY + Math.sin(angle) * radius;
          candidates.push({ x, y, score: radius });
        }
      }

      for (let y = height / 2 + 4; y <= plotHeight - height / 2 - 4; y += 6) {
        for (let x = width / 2 + 4; x <= plotWidth - width / 2 - 4; x += 6) {
          candidates.push({ x, y, score: 240 + Math.hypot(x - anchorX, y - anchorY) });
        }
      }
      candidates.sort((a, b) => a.score - b.score || a.y - b.y || a.x - b.x);

      let chosen = null;
      for (const candidate of candidates) {
        const box = {
          left: candidate.x - width / 2,
          right: candidate.x + width / 2,
          top: candidate.y - height / 2,
          bottom: candidate.y + height / 2
        };
        const inside = box.left >= 2 && box.right <= plotWidth - 2 && box.top >= 2 && box.bottom <= plotHeight - 2;
        const clearsLabels = !placed.some((other) => boxesOverlap(box, other, 3));
        const clearsAnchors = anchors.every((anchor) => !boxContainsAnchor(box, anchor, 4));
        if (inside && clearsLabels && clearsAnchors) {
          chosen = { x: candidate.x, y: candidate.y, box };
          break;
        }
      }

      if (!chosen) {
        item.point.dataset.placementFailed = 'true';
        continue;
      }

      const dx = chosen.x - anchorX;
      const dy = chosen.y - anchorY;
      item.point.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
      item.point.dataset.labelOffsetX = String(dx);
      item.point.dataset.labelOffsetY = String(dy);
      placed.push(chosen.box);
      appendChartAnnotation(item, anchorX, anchorY, dx, dy);
    }
  }

  let plotWidth = 0;
  function renderChart(rows, state) {
    if (!chart || !chartPoints) return;
    const xMetric = axis[state.xAxis] || axis.cost;
    const yMetric = axis[state.yAxis] || axis.intelligence;
    const drawable = rows.filter((row) => metricValue(row, state.xAxis) !== null && metricValue(row, state.yAxis) !== null);
    plotWidth = chartPoints.clientWidth;
    const compactPlot = window.matchMedia('(max-width: 640px)').matches;
    const minHeight = compactPlot ? 640 : 560;
    const perModel = compactPlot ? 40 : 34;
    chart.style.setProperty('--s5-model-chart-height', `${Math.max(minHeight, drawable.length * perModel)}px`);
    outputs.chartXLabel.textContent = xMetric.label;
    outputs.chartYLabel.textContent = yMetric.label;
    chartPoints.replaceChildren();

    if (!drawable.length) {
      chart.dataset.empty = 'true';
      outputs.chartEmpty.textContent = strings.chartEmpty;
      return;
    }
    chart.dataset.empty = 'false';
    outputs.chartEmpty.textContent = '';

    const xValues = drawable.map((row) => metricValue(row, state.xAxis));
    const yValues = drawable.map((row) => metricValue(row, state.yAxis));
    let xMin = Math.min(...xValues), xMax = Math.max(...xValues), yMin = Math.min(...yValues), yMax = Math.max(...yValues);
    if (xMin === xMax) { xMin -= 1; xMax += 1; }
    if (yMin === yMax) { yMin -= 1; yMax += 1; }
    const pad = .07;
    const scale = (value, min, max) => pad + ((value - min) / (max - min)) * (1 - 2 * pad);

    outputs.chartXMin.textContent = xMetric.format(xMin);
    outputs.chartXMax.textContent = xMetric.format(xMax);
    outputs.chartYMin.textContent = yMetric.format(yMin);
    outputs.chartYMax.textContent = yMetric.format(yMax);

    const pointItems = [];
    for (const row of drawable) {
      const x = scale(metricValue(row, state.xAxis), xMin, xMax);
      const y = 1 - scale(metricValue(row, state.yAxis), yMin, yMax);
      const point = document.createElement('button');
      point.type = 'button';
      point.className = 's5-model-point';
      if (row.on_frontier) point.dataset.frontier = 'true';
      if (selectedModelId === row.id) point.dataset.selected = 'true';
      point.style.left = `${x * 100}%`;
      point.style.top = `${y * 100}%`;
      point.style.zIndex = '2';
      point.dataset.modelId = row.id;
      point.textContent = shortName(row);
      point.title = `${row.provider} · ${row.model} · ${row.variant}`;
      point.setAttribute('aria-label', strings.point(`${row.provider} ${row.model} ${row.variant}`, formatCurrency(row.scenario.costPerRequest, 3), formatNumber(row.intelligence_index, 0)));
      point.addEventListener('click', () => {
        selectedModelId = row.id;
        renderFocus(row);
        for (const other of chartPoints.querySelectorAll('[data-selected]')) delete other.dataset.selected;
        point.dataset.selected = 'true';
      });
      chartPoints.append(point);
      pointItems.push({ row, point, x, y });
    }
    placeChartLabels(pointItems);
  }

  function shortName(row) {
    const names = {
      'anthropic-claude-opus-5-6-max': 'Opus 5.6',
      'anthropic-claude-sonnet-5-6-max': 'Sonnet 5.6',
      'anthropic-claude-fable-5-2-max': 'Fable 5.2',
      'anthropic-claude-haiku-5-5-max': 'Haiku 5.5',
      'openai-gpt-6-luna-max': 'Luna',
      'google-gemini-4-neon-high': '4 Neon',
      'google-gemini-4-hydrogen-high': '4 Hydrogen',
      'google-gemini-helium-xhigh': 'Helium',
      'baidu-ernie-5-5-flash-preview': 'ERNIE 5.5',
      'mistral-mistral-large-4-high': 'Mistral L4',
      'spacexai-grok-4-7-high': 'Grok 4.7',
      'xiaomi-mimo-v2-6-pro': 'MiMo 2.6',
      'stepfun-step-5-preview': 'Step 5',
      'zai-glm-5-3-flash': 'GLM 5.3'
    };
    return names[row.id] || row.model;
  }

  function renderTable(rows) {
    if (!tableBody) return;
    tableBody.replaceChildren();
    if (!rows.length) {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td colspan="7" class="s5-model-table__empty">${escapeHtml(strings.noModels)}</td>`;
      tableBody.append(tr);
      return;
    }

    for (const row of rows) {
      const tr = document.createElement('tr');
      if (row.on_frontier) tr.dataset.frontier = 'true';
      const signal = row.on_frontier ? strings.frontier : strings.notFrontier;
      tr.innerHTML = `
        <td><strong>${escapeHtml(row.model)}</strong><small>${escapeHtml(row.provider)} · ${escapeHtml(row.variant)}</small></td>
        <td>${escapeHtml(formatCurrency(row.scenario.costPerRequest, row.scenario.costPerRequest < .01 ? 4 : 3))}${row.scenario.longContextActive ? `<small>${escapeHtml(strings.longContext)}</small>` : ''}</td>
        <td>${escapeHtml(formatNumber(row.intelligence_index, 0))}</td>
        <td>${escapeHtml(formatNumber(row.output_tokens_per_second, 1))}</td>
        <td>${escapeHtml(formatMetric(row.ttft_seconds, 2, ' s'))}</td>
        <td>${escapeHtml(formatTokens(row.context_tokens))}</td>
        <td><span class="s5-model-signal">${escapeHtml(signal)}</span></td>`;
      tableBody.append(tr);
    }
  }

  function renderFocus(row) {
    if (!focus || !row) return;
    const price = api.resolvePricing(row, new Date());
    const future = row.future_price?.effective_from
      ? `<span>${escapeHtml(strings.futurePrice)}: ${escapeHtml(row.future_price.effective_from)} · ${escapeHtml(formatCurrency(row.future_price.input_usd_per_million, 2))}/${escapeHtml(formatCurrency(row.future_price.output_usd_per_million, 2))} MTok</span>`
      : '';
    focus.innerHTML = `
      <div class="s5-model-focus__title"><small>${escapeHtml(row.provider)}</small><strong>${escapeHtml(row.model)}</strong><span>${escapeHtml(row.variant)}</span></div>
      <div class="s5-model-focus__facts">
        <span>${escapeHtml(strings.intelligence)} <strong>${escapeHtml(formatNumber(row.intelligence_index, 0))}</strong></span>
        <span>${escapeHtml(strings.speed)} <strong>${escapeHtml(formatMetric(row.output_tokens_per_second, 1, ' tok/s'))}</strong></span>
        <span>${escapeHtml(strings.latency)} <strong>${escapeHtml(formatMetric(row.ttft_seconds, 2, ' s'))}</strong></span>
        <span>${escapeHtml(strings.context)} <strong>${escapeHtml(formatTokens(row.context_tokens))}</strong></span>
      </div>
      <div class="s5-model-focus__sources" data-s5-source>
        <span>${escapeHtml(strings.currentPrice)}: ${escapeHtml(formatCurrency(price.input, 2))}/${escapeHtml(formatCurrency(price.output, 2))} MTok</span>
        ${future}
        <a href="${escapeAttribute(row.sources.specs_pricing.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(strings.priceSource)} · ${escapeHtml(strings.verified)} ${escapeHtml(row.sources.specs_pricing.verified_on)}</a>
        <a href="${escapeAttribute(row.sources.benchmark.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(strings.benchmarkSource)} · ${escapeHtml(strings.verified)} ${escapeHtml(row.sources.benchmark.verified_on)}</a>
      </div>`;
  }

  function renderSources() {
    const container = root.querySelector('[data-model-sources]');
    if (!container || !data) return;
    container.replaceChildren();
    for (const model of data.models) {
      const row = document.createElement('div');
      row.className = 's5-model-source-row';
      row.innerHTML = `<strong>${escapeHtml(model.provider)} · ${escapeHtml(model.model)} · ${escapeHtml(model.variant)}</strong>
        <span><a href="${escapeAttribute(model.sources.specs_pricing.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(strings.priceSource)}</a> · ${escapeHtml(model.sources.specs_pricing.verified_on)}</span>
        <span><a href="${escapeAttribute(model.sources.benchmark.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(strings.benchmarkSource)}</a> · ${escapeHtml(model.sources.benchmark.verified_on)}</span>`;
      container.append(row);
    }
  }

  function render({ trackCompletion = false } = {}) {
    if (!data) return;
    const { state, rows } = activeRows();
    if (!selectedModelId || !rows.some((row) => row.id === selectedModelId)) selectedModelId = rows[0]?.id || null;
    renderSummary(rows);
    renderChart(rows, state);
    renderTable(rows);
    const selected = rows.find((row) => row.id === selectedModelId) || rows[0];
    if (selected) renderFocus(selected);
    else if (focus) focus.innerHTML = '';

    emitScenarioMeasurement(state, rows, { trackCompletion });
  }

  function emitScenarioMeasurement(state, rows, { trackCompletion = false } = {}) {
    // Only a completed, valid user change can produce conversion events.
    // Initial/default/reset renders and keystrokes do not prove useful usage.
    // Input values and model choices remain local to this controller.
    if (!trackCompletion || !rows.length
      || Object.values(fields).some((field) => field.validity?.valid === false)) return;
    const signature = JSON.stringify(state);
    if (signature !== lastMeasuredScenario) {
      const queued = window.s5Measurement?.track('result_rendered', {
        tool_id: 'model-price-performance',
        result_kind: 'comparison'
      });
      if (queued) lastMeasuredScenario = signature;
    }
    if (signature !== lastCompletedScenario) {
      const queued = window.s5Measurement?.track('scenario_completed', {
        tool_id: 'model-price-performance',
        result_kind: 'comparison'
      });
      if (queued) lastCompletedScenario = signature;
    }
  }

  function scenarioUrl() {
    const url = new URL(window.location.href);
    url.search = '';
    for (const [name, key] of Object.entries(params)) {
      const node = fields[name];
      if (!node) continue;
      url.searchParams.set(key, node.value);
    }
    return url;
  }

  function applyUrlState() {
    const query = new URLSearchParams(window.location.search);
    for (const [name, key] of Object.entries(params)) {
      if (query.has(key) && fields[name]) fields[name].value = query.get(key);
    }
  }

  async function share() {
    const url = scenarioUrl();
    history.replaceState({}, '', url);
    try {
      await navigator.clipboard.writeText(url.toString());
      setFeedback(strings.copied);
    } catch {
      setFeedback(strings.copyFailed);
    }
  }

  function exportCsv() {
    const { state, rows } = activeRows();
    const header = ['id','provider','model','variant','input_tokens','output_tokens','cost_usd_per_request','intelligence_index','output_tokens_per_second','ttft_seconds','context_tokens','frontier','pricing_source','benchmark_source','performance_availability','performance_checked_on'];
    const csvRows = rows.map((row) => [
      row.id, row.provider, row.model, row.variant, state.inputTokens, state.outputTokens,
      row.scenario.costPerRequest, row.intelligence_index ?? '', row.output_tokens_per_second ?? '', row.ttft_seconds ?? '',
      row.context_tokens ?? '', row.on_frontier, row.sources.specs_pricing.url, row.sources.benchmark.url, row.sources.benchmark.performance_availability?.status || 'available', row.sources.benchmark.performance_availability?.checked_on || row.sources.benchmark.performance_snapshot_on
    ]);
    const csv = [header, ...csvRows].map((cells) => cells.map(csvCell).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = '5sigmas-model-price-performance.csv';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  function reset() {
    for (const [name, value] of Object.entries(defaults)) if (fields[name]) fields[name].value = value;
    history.replaceState({}, '', window.location.pathname);
    selectedModelId = null;
    setFeedback('');
    // Reset returns to defaults; it is not a user-completed scenario.
    render();
  }

  function csvCell(value) {
    const text = String(value ?? '');
    return `"${text.replaceAll('"', '""')}"`;
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  }

  function escapeAttribute(value) {
    return escapeHtml(value);
  }

  async function initialize() {
    try {
      const response = await fetch('/assets/data/tools/model-price-performance.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      data = await response.json();
      const providers = [...new Set(data.models.map((row) => row.provider))].sort();
      if (fields.provider) {
        fields.provider.innerHTML = `<option value="all">${escapeHtml(strings.allProviders)}</option>`;
        for (const provider of providers) {
          const option = document.createElement('option');
          option.value = provider;
          option.textContent = provider;
          fields.provider.append(option);
        }
      }
      applyUrlState();
      renderSources();
      render();
    } catch (error) {
      console.error('5sigmas model price/performance data failed to load', error);
      if (outputs.summarySentence) outputs.summarySentence.textContent = strings.noModels;
    }
  }

  // Render on input for instant visual feedback, but measure completion only
  // on the final change event (avoids inflating events per keystroke).
  root.querySelector('[data-s5-tool-form]')?.addEventListener('input', () => render());
  root.querySelector('[data-s5-tool-form]')?.addEventListener('change', () => render({ trackCompletion: true }));
  root.querySelector('[data-action="share"]')?.addEventListener('click', share);
  root.querySelector('[data-action="export"]')?.addEventListener('click', exportCsv);
  root.querySelector('[data-action="reset"]')?.addEventListener('click', reset);

  // Label offsets are in pixels. Reflow only the plot when the available width changes.
  if (chartPoints && typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      if (!data || chartPoints.clientWidth === plotWidth) return;
      const focused = document.activeElement?.dataset.modelId;
      const { state, rows } = activeRows();
      renderChart(rows, state);
      if (focused) chartPoints.querySelector(`[data-model-id="${focused}"]`)?.focus({ preventScroll: true });
    }).observe(chartPoints);
  }

  // On narrow screens the same form drives four views. Reuse the live controls
  // so selections, source links, exports and share URLs stay in sync.
  function mobileComparison() {
    const narrow = matchMedia('(max-width: 740px)');
    const nav = root.querySelector('.s5-model-jump');
    const form = root.querySelector('[data-s5-tool-form]');
    const [cost, filters, axes] = form.querySelectorAll('.s5-tool-controls__section');
    const actions = form.querySelector('.s5-tool-actions');
    const feedback = form.querySelector('.s5-tool-feedback');
    const sections = [
      [cost],
      [filters, root.querySelector('.s5-model-counts'), root.querySelector('.s5-model-kpis')],
      [axes, root.querySelector('#model-map'), focus],
      [root.querySelector('#model-data')]
    ];
    const related = root.querySelector('[data-s5-related-content]');
    const costLink = document.createElement('a');
    costLink.href = '#model-cost';
    costLink.textContent = locale === 'es' ? 'Coste' : 'Cost';
    const links = [costLink, ...nav.querySelectorAll('a')];
    const names = links.map(link => link.textContent);
    const track = document.createElement('div');
    track.className = 's5-model-pages';
    const pages = sections.map(() => track.appendChild(document.createElement('div')));
    pages.forEach((page, i) => {
      page.tabIndex = -1;
      page.setAttribute('role', 'group');
      page.setAttribute('aria-label', names[i].replace(' ↓', ''));
    });
    const more = document.createElement('details');
    const caption = document.createElement('summary');
    caption.textContent = locale === 'es' ? 'Lecturas relacionadas' : 'Related reading';
    more.append(caption);
    const markers = new Map();
    function move(node, parent) {
      const marker = document.createComment('');
      markers.set(node, marker);
      node.before(marker);
      parent.append(node);
    }
    let selected = 0;
    function size() {
      if (track.isConnected) track.style.height = pages[selected].offsetHeight + 'px';
    }
    function select(index, scroll) {
      selected = index;
      links.forEach((link, i) => {
        if (index === i) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      size();
      if (scroll) track.scrollLeft = index * track.clientWidth;
    }
    function followHash() {
      const i = links.findIndex(link => link.hash === location.hash);
      if (track.isConnected && i >= 0) select(i, true);
    }
    const observer = new ResizeObserver(size);
    function layout() {
      if (narrow.matches) {
        links.forEach((link, i) => { link.textContent = names[i].replace(' ↓', ''); });
        cost.id = 'model-cost';
        sections[1][1].setAttribute('aria-live', 'polite');
        nav.prepend(costLink);
        form.prepend(track);
        sections.forEach((nodes, i) => nodes.forEach(node => move(node, pages[i])));
        move(actions, form);
        move(feedback, form);
        related.before(more);
        move(related, more);
        pages.forEach(page => observer.observe(page));
        select(selected, true);
        followHash();
      } else if (track.isConnected) {
        observer.disconnect();
        markers.forEach((marker, node) => marker.replaceWith(node));
        markers.clear();
        track.remove();
        more.remove();
        costLink.remove();
        cost.removeAttribute('id');
        sections[1][1].removeAttribute('aria-live');
        links.forEach((link, i) => {
          link.textContent = names[i];
          link.removeAttribute('aria-current');
        });
      }
    }
    links.forEach((link, i) => link.addEventListener('click', event => {
      if (!track.isConnected || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(i, true);
      history.replaceState(history.state, '', link.hash);
      if (event.detail === 0) pages[i].focus({ preventScroll: true });
    }));
    track.addEventListener('scroll', () => {
      const index = Math.round(track.scrollLeft / track.clientWidth);
      if (pages[index] && index !== selected) select(index, false);
    }, { passive: true });
    track.addEventListener('focusin', event => {
      const index = pages.findIndex(page => page.contains(event.target));
      if (index >= 0 && index !== selected) select(index, true);
    });
    window.addEventListener('hashchange', followHash);
    narrow.addEventListener('change', layout);
    layout();
  }

  mobileComparison();
  initialize();
})();
