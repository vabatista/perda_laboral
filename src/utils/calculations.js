export function getSelectedRequirementDetails(config, selectedRequirements = {}) {
  const details = [];
  for (const req of config.requirements) {
    const selectedOptId = selectedRequirements[req.id];
    if (!selectedOptId) continue;
    const opt = req.options.find((o) => o.id === selectedOptId);
    if (opt) {
      details.push({
        requirementId: req.id,
        number: req.number,
        optionId: opt.id,
        label: opt.label,
        systemIds: opt.systemIds,
      });
    }
  }
  return details;
}

export function getRequiredSystemIds(config, selectedRequirements = {}) {
  const activeSet = new Set();
  const details = getSelectedRequirementDetails(config, selectedRequirements);
  for (const d of details) {
    for (const sysId of d.systemIds) {
      activeSet.add(sysId);
    }
  }
  // Preserve configured system order
  return config.systems
    .filter((sys) => activeSet.has(sys.id))
    .map((sys) => sys.id);
}

export function calculateSystemLoss(system, impact = {}, aggregationMode = 'capped_sum') {
  if (!system) return { lossPercent: 0, affectedItems: [] };

  if (system.mode === 'scale') {
    const selectedId = impact.scaleOptionId;
    if (!selectedId) return { lossPercent: 0, affectedItems: [] };
    const opt = system.options.find((o) => o.id === selectedId);
    if (!opt) return { lossPercent: 0, affectedItems: [] };
    const pct = clampPercent(Number(opt.percentage) || 0);
    return {
      lossPercent: pct,
      affectedItems: [{ id: opt.id, label: opt.label, percentage: pct }],
    };
  }

  // Multiple-choice mode
  const multipleItems = impact.multipleItems || {};
  const affectedItems = [];
  for (const opt of system.options) {
    if (Object.prototype.hasOwnProperty.call(multipleItems, opt.id)) {
      const pct = clampPercent(Number(multipleItems[opt.id]) || 0);
      affectedItems.push({ id: opt.id, label: opt.label, percentage: pct });
    }
  }

  if (affectedItems.length === 0) {
    return { lossPercent: 0, affectedItems: [] };
  }

  const values = affectedItems.map((i) => i.percentage);
  let lossPercent = 0;

  switch (aggregationMode) {
    case 'max':
      lossPercent = Math.max(...values);
      break;
    case 'average':
      lossPercent = values.reduce((a, b) => a + b, 0) / values.length;
      break;
    case 'balthazar': {
      const residual = values.reduce((acc, p) => acc * (1 - p / 100), 1);
      lossPercent = (1 - residual) * 100;
      break;
    }
    case 'capped_sum':
    default:
      lossPercent = Math.min(100, values.reduce((a, b) => a + b, 0));
      break;
  }

  return {
    lossPercent: round2(lossPercent),
    affectedItems,
  };
}

export function calculateWorkLoss(config, evaluation) {
  const requiredIds = getRequiredSystemIds(config, evaluation.selectedRequirements);
  const aggregationMode = config.aggregationMode || 'capped_sum';
  const breakdown = [];

  let totalWeight = 0;
  let weightedSum = 0;

  for (const sysId of requiredIds) {
    const system = config.systems.find((s) => s.id === sysId);
    if (!system) continue;
    const impact = (evaluation.systemImpacts && evaluation.systemImpacts[sysId]) || {};
    const { lossPercent, affectedItems } = calculateSystemLoss(
      system,
      impact,
      aggregationMode
    );
    const weight = Math.max(0, Number(system.weight) || 0);
    const lossRatio = lossPercent / 100;
    const weightedContribution = weight * lossRatio;

    totalWeight += weight;
    weightedSum += weightedContribution;

    breakdown.push({
      systemId: system.id,
      systemName: system.name,
      mode: system.mode,
      weight,
      lossPercent,
      weightedContribution: round2(weightedContribution),
      affectedItems,
      notes: impact.notes || '',
    });
  }

  const totalLossPercent =
    totalWeight > 0 ? round2((weightedSum / totalWeight) * 100) : 0;

  return {
    breakdown,
    totalWeight: round2(totalWeight),
    weightedSum: round2(weightedSum),
    totalLossPercent,
  };
}

export function clampPercent(val) {
  if (Number.isNaN(val)) return 0;
  return Math.max(0, Math.min(100, val));
}

export function round2(val) {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}
