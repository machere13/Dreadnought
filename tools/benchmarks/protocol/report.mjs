const integer = (value) => Number.isSafeInteger(value) && value >= 0;
const metric = (values) => {
  if (!values.length) return { median: null, min: null, max: null };
  const sorted = [...values].sort((a, b) => a - b),
    middle = Math.floor(sorted.length / 2);
  return {
    median: sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2,
    min: sorted[0],
    max: sorted.at(-1),
  };
};
function inspect(manifest, scheduled, run, threads) {
  if (!run) return { tokens: null, seconds: null, reasons: ['missing run'] };
  const reasons = [...(run.evidenceProblems ?? [])];
  if (run.protocolHash !== manifest.hash || run.conditionsHash !== manifest.conditionsHash)
    reasons.push('conditions mismatch');
  const start = Date.parse(run.startedAt),
    end = Date.parse(run.finishedAt);
  const seconds = (end - start) / 1000;
  if (
    !Number.isFinite(seconds) ||
    seconds <= 0 ||
    !integer(run.setupMs) ||
    !Number.isSafeInteger(run.attempts) ||
    run.attempts < 1
  )
    throw new Error('Invalid run timing/setup/attempts: ' + run.id);
  if (end - start > manifest.conditions.budgets.workerMs + manifest.conditions.budgets.checkMs)
    reasons.push('budget exceeded');
  if (run.status !== 'completed') reasons.push('run ' + run.status);
  const spec =
    scheduled.caseId === 'pilot'
      ? manifest.pilot
      : manifest.cases.find((c) => c.id === scheduled.caseId);
  const scores = Object.values(run.quality?.scores ?? {});
  const scoreNames = ['hierarchy', 'spacing', 'typography', 'contrast', 'states'];
  if (
    !Object.keys(spec.checks).every((key) => run.quality?.checks?.[key] === true) ||
    run.quality?.blind !== true ||
    !run.quality?.evidence?.length ||
    scores.length !== 5 ||
    !scoreNames.every((key) => [1, 2].includes(run.quality?.scores?.[key])) ||
    scores.reduce((a, b) => a + b, 0) < 8
  )
    reasons.push('quality failed or incomplete');
  const actors = run.actors ?? [];
  if (
    !actors.some((a) => a.role === 'worker') ||
    !actors.some((a) => a.role === 'assessor') ||
    !['deterministic', 'agent'].includes(run.coordinatorMode) ||
    (run.coordinatorMode === 'agent' && !actors.some((a) => a.role === 'coordinator')) ||
    (run.coordinatorMode === 'deterministic' && actors.some((a) => a.role === 'coordinator'))
  )
    reasons.push('accounting roles incomplete');
  let observed = 0,
    cached = 0,
    reasoning = 0,
    complete = actors.length > 0,
    cacheKnown = true,
    reasoningKnown = true;
  for (const actor of actors) {
    if (!actor.thread || threads.has(actor.thread))
      throw new Error('Duplicate/missing cumulative thread: ' + actor.thread);
    threads.add(actor.thread);
    if (!['worker', 'assessor', 'coordinator'].includes(actor.role))
      throw new Error('Unknown actor role');
    if (
      actor.model !== manifest.conditions.model.id ||
      actor.effort !== manifest.conditions.model.effort ||
      actor.backend !== manifest.conditions.runtime.backend
    )
      reasons.push('actor conditions mismatch');
    const fields = ['input_tokens', 'output_tokens', 'total_tokens'];
    for (const key of [...fields, 'cached_input_tokens', 'reasoning_output_tokens']) {
      if (actor[key] != null && !integer(actor[key]))
        throw new Error('Invalid token counter: ' + key);
    }
    const known = fields.every((key) => integer(actor[key]));
    if (
      known &&
      (actor.total_tokens !== actor.input_tokens + actor.output_tokens ||
        (actor.cached_input_tokens ?? 0) > actor.input_tokens ||
        (actor.reasoning_output_tokens ?? 0) > actor.output_tokens)
    )
      throw new Error('Inconsistent token counters');
    if (
      actor.accountingComplete !== true ||
      actor.terminal !== 'completed' ||
      !actor.source ||
      !/^[a-f0-9]{64}$/.test(actor.sourceHash ?? '') ||
      !known
    )
      complete = false;
    observed += actor.total_tokens ?? 0;
    if (!Number.isSafeInteger(observed))
      throw new Error('Token counter sum exceeds safe integer range');
    cacheKnown &&= integer(actor.cached_input_tokens);
    reasoningKnown &&= integer(actor.reasoning_output_tokens);
    cached += actor.cached_input_tokens ?? 0;
    reasoning += actor.reasoning_output_tokens ?? 0;
  }
  if (!complete) reasons.push('accounting incomplete');
  const costUsd = run.cost?.usd ?? null;
  if (costUsd !== null && (!(costUsd >= 0) || !Number.isFinite(costUsd) || !run.cost?.evidence))
    throw new Error('Cost requires exact value and evidence');
  return {
    tokens: complete ? observed : null,
    observedTokens: actors.length && actors.every((a) => integer(a.total_tokens)) ? observed : null,
    cachedInput: actors.length && cacheKnown ? cached : null,
    reasoningOutput: actors.length && reasoningKnown ? reasoning : null,
    seconds,
    setupMs: run.setupMs,
    attempts: run.attempts,
    costUsd,
    reasons: [...new Set(reasons)],
  };
}
export function summarize(manifest, data) {
  if (data.protocolHash !== manifest.hash) throw new Error('Results protocol hash mismatch');
  const runs = new Map(),
    allowed = new Set(manifest.schedule.map((r) => r.id));
  for (const run of data.runs) {
    if (!allowed.has(run.id) || runs.has(run.id))
      throw new Error('Duplicate or unscheduled run: ' + run.id);
    runs.set(run.id, run);
  }
  const threads = new Set();
  const inspected = new Map(
    manifest.schedule.map((s) => [s.id, inspect(manifest, s, runs.get(s.id), threads)]),
  );
  const pilotRuns = manifest.schedule.filter((s) => s.caseId === 'pilot');
  const pilotEnd = Math.max(...pilotRuns.map((s) => Date.parse(runs.get(s.id)?.finishedAt)));
  const orderProblems = new Set();
  for (let index = 1; index < manifest.schedule.length; index++) {
    const before = runs.get(manifest.schedule[index - 1].id),
      next = runs.get(manifest.schedule[index].id);
    if (before && next && Date.parse(next.startedAt) < Date.parse(before.finishedAt))
      orderProblems.add(next.id);
  }
  const pilotReady = pilotRuns.every(
    (s) => inspected.get(s.id).reasons.length === 0 && !orderProblems.has(s.id),
  );
  const pairs = [];
  for (const c of manifest.cases)
    for (let repeat = 1; repeat <= 3; repeat++) {
      const A = inspected.get(`${c.id}.r${repeat}.A`),
        B = inspected.get(`${c.id}.r${repeat}.B`);
      const reasons = [...A.reasons.map((r) => 'A: ' + r), ...B.reasons.map((r) => 'B: ' + r)];
      if (!pilotReady) reasons.push('pilot incomplete');
      for (const side of ['A', 'B']) {
        const id = `${c.id}.r${repeat}.${side}`,
          run = runs.get(id);
        if (run && Date.parse(run.startedAt) < pilotEnd)
          reasons.push('final started before pilot verification');
        if (orderProblems.has(id)) reasons.push('schedule order/overlap violation');
      }
      const eligible = reasons.length === 0 && A.tokens > 0 && B.tokens > 0;
      pairs.push({
        caseId: c.id,
        repeat,
        A,
        B,
        reasons,
        eligible,
        tokenSaving: eligible ? ((A.tokens - B.tokens) * 100) / A.tokens : null,
        timeSaving: eligible ? ((A.seconds - B.seconds) * 100) / A.seconds : null,
      });
    }
  const cases = manifest.cases.map((c) => {
    const selected = pairs.filter((p) => p.caseId === c.id),
      valid = selected.filter((p) => p.eligible);
    return {
      id: c.id,
      eligiblePairs: valid.length,
      expectedPairs: 3,
      tokens: metric(valid.map((p) => p.tokenSaving)),
      time: metric(valid.map((p) => p.timeSaving)),
    };
  });
  const valid = pairs.filter((p) => p.eligible),
    tokens = metric(valid.map((p) => p.tokenSaving)),
    time = metric(valid.map((p) => p.timeSaving));
  const complete = pilotReady && valid.length === 36;
  const studyKind = manifest.conditions.studyKind;
  const thresholdMet = complete && tokens.median >= 20 && time.median > 0;
  return {
    studyKind,
    protocolHash: manifest.hash,
    pilotReady,
    pilot: pilotRuns.map((s) => ({ id: s.id, ...inspected.get(s.id) })),
    complete,
    finalPairs: pairs.length,
    eligiblePairs: valid.length,
    cases,
    pairs,
    tokens,
    time,
    thresholdMet,
    targetMet: studyKind === 'holdout' && thresholdMet,
    desiredTargetMet: studyKind === 'holdout' && complete && tokens.median >= 30 && time.median > 0,
    note:
      studyKind !== 'holdout'
        ? `${studyKind.toUpperCase()}: not final research evidence.`
        : complete
          ? 'All frozen cases included; negative savings retained.'
          : 'INCOMPLETE: descriptive eligible subset only; no overall economy conclusion.',
  };
}
export function markdown(report) {
  const value = (number) => (number == null ? 'N/A' : number.toFixed(2) + '%');
  return (
    [
      '# Comparative report',
      `Protocol: ${report.protocolHash}`,
      `Study kind: ${report.studyKind}`,
      report.note,
      `Eligible pairs: ${report.eligiblePairs}/36; pilot ready: ${report.pilotReady}; target met: ${report.targetMet}.`,
      `Overall paired medians: tokens ${value(report.tokens.median)}, elapsed time ${value(report.time.median)}.`,
      '| Case | Eligible | Tokens median [min; max] | Time median [min; max] |',
      '|---|---:|---:|---:|',
      ...report.cases.map(
        (c) =>
          `| ${c.id} | ${c.eligiblePairs}/3 | ${value(c.tokens.median)} [${value(c.tokens.min)}; ${value(c.tokens.max)}] | ${value(c.time.median)} [${value(c.time.min)}; ${value(c.time.max)}] |`,
      ),
      '\n## Every final pair',
      '| Case/repeat | A tokens | B tokens | Token saving | Time saving | Outcome |',
      '|---|---:|---:|---:|---:|---|',
      ...report.pairs.map(
        (p) =>
          `| ${p.caseId}/${p.repeat} | ${p.A.tokens ?? 'N/A'} | ${p.B.tokens ?? 'N/A'} | ${value(p.tokenSaving)} | ${value(p.timeSaving)} | ${p.eligible ? 'eligible' : p.reasons.join('; ')} |`,
      ),
      '\nToken totals include cached input and reasoning output once; cache/cost/setup/attempts and pilot details are separate in the JSON report.',
    ].join('\n') + '\n'
  );
}
