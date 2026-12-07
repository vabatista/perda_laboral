import { DEFAULT_CONFIG, createEmptyEvaluation } from '../data/defaultConfig';

const CONFIG_STORAGE_KEY = 'perda_laboral_config_v1';
const EVALUATION_STORAGE_KEY = 'perda_laboral_eval_v1';

export function loadConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CONFIG);
    const parsed = JSON.parse(raw);
    if (!isValidConfig(parsed) || (parsed.version || 1) < DEFAULT_CONFIG.version) {
      return structuredClone(DEFAULT_CONFIG);
    }
    return parsed;
  } catch {
    return structuredClone(DEFAULT_CONFIG);
  }
}

export function saveConfig(config) {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch (err) {
    console.error('Erro ao salvar configuração no localStorage:', err);
  }
}

export function resetConfig() {
  const fresh = structuredClone(DEFAULT_CONFIG);
  saveConfig(fresh);
  return fresh;
}

export function loadEvaluation() {
  try {
    const raw = localStorage.getItem(EVALUATION_STORAGE_KEY);
    if (!raw) return createEmptyEvaluation();
    const parsed = JSON.parse(raw);
    return {
      ...createEmptyEvaluation(),
      ...parsed,
      worker: {
        ...createEmptyEvaluation().worker,
        ...(parsed.worker || {}),
      },
    };
  } catch {
    return createEmptyEvaluation();
  }
}

export function saveEvaluation(evaluation) {
  try {
    localStorage.setItem(EVALUATION_STORAGE_KEY, JSON.stringify(evaluation));
  } catch (err) {
    console.error('Erro ao salvar avaliação no localStorage:', err);
  }
}

export function resetEvaluation() {
  const fresh = createEmptyEvaluation();
  saveEvaluation(fresh);
  return fresh;
}

export function isValidConfig(obj) {
  if (!obj || typeof obj !== 'object') return false;
  if (!Array.isArray(obj.systems) || obj.systems.length === 0) return false;
  if (!Array.isArray(obj.requirements)) return false;

  for (const sys of obj.systems) {
    if (!sys.id || !sys.name || typeof sys.weight !== 'number') return false;
    if (sys.mode !== 'scale' && sys.mode !== 'multiple') return false;
    if (!Array.isArray(sys.options)) return false;
  }

  for (const req of obj.requirements) {
    if (!req.id || !Array.isArray(req.options)) return false;
    for (const opt of req.options) {
      if (!opt.id || typeof opt.label !== 'string' || !Array.isArray(opt.systemIds)) {
        return false;
      }
    }
  }
  return true;
}

export function exportConfigJson(config) {
  const blob = new Blob([JSON.stringify(config, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `perda-laboral-config-${dateStr}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
