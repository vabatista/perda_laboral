import React, { useState, useRef } from 'react';
import { X, Download, Upload, RotateCcw, Plus, Trash2, Check } from 'lucide-react';
import { AGGREGATION_MODES, DEFAULT_CONFIG } from '../data/defaultConfig';
import { exportConfigJson, isValidConfig } from '../utils/storage';

export default function ConfigModal({ config, onSave, onClose }) {
  const [draft, setDraft] = useState(() => structuredClone(config));
  const [activeTab, setActiveTab] = useState('weights');
  const [statusMsg, setStatusMsg] = useState(null);
  const fileInputRef = useRef(null);

  const notify = (text, isError = false) => {
    setStatusMsg({ text, isError });
    setTimeout(() => setStatusMsg(null), 4000);
  };

  // --- Tab 1: Weights & Aggregation ---
  const updateSystemWeight = (sysId, val) => {
    const num = Math.max(0, Number(val) || 0);
    setDraft((prev) => ({
      ...prev,
      systems: prev.systems.map((s) => (s.id === sysId ? { ...s, weight: num } : s)),
    }));
  };

  // --- Tab 2: Requirements Mapping ---
  const toggleReqSystem = (reqId, optId, sysId) => {
    setDraft((prev) => ({
      ...prev,
      requirements: prev.requirements.map((req) => {
        if (req.id !== reqId) return req;
        return {
          ...req,
          options: req.options.map((opt) => {
            if (opt.id !== optId) return opt;
            const exists = opt.systemIds.includes(sysId);
            return {
              ...opt,
              systemIds: exists
                ? opt.systemIds.filter((id) => id !== sysId)
                : [...opt.systemIds, sysId],
            };
          }),
        };
      }),
    }));
  };

  const updateReqOptionLabel = (reqId, optId, label) => {
    setDraft((prev) => ({
      ...prev,
      requirements: prev.requirements.map((req) =>
        req.id !== reqId
          ? req
          : {
              ...req,
              options: req.options.map((opt) =>
                opt.id === optId ? { ...opt, label } : opt
              ),
            }
      ),
    }));
  };

  const addRequirementGroup = () => {
    const nextNum =
      draft.requirements.reduce((max, r) => Math.max(max, Number(r.number) || 0), 0) + 1;
    const uid = `req_custom_${Date.now()}`;
    setDraft((prev) => ({
      ...prev,
      requirements: [
        ...prev.requirements,
        {
          id: uid,
          number: nextNum,
          options: [
            {
              id: `${uid}_a`,
              label: 'Novo requisito funcional',
              systemIds: [],
            },
          ],
        },
      ],
    }));
  };

  const removeRequirementGroup = (reqId) => {
    setDraft((prev) => ({
      ...prev,
      requirements: prev.requirements.filter((r) => r.id !== reqId),
    }));
  };

  // --- Tab 3: Systems & Impact Options ---
  const updateSystemField = (sysId, patch) => {
    setDraft((prev) => ({
      ...prev,
      systems: prev.systems.map((s) => (s.id === sysId ? { ...s, ...patch } : s)),
    }));
  };

  const updateImpactOption = (sysId, optId, patch) => {
    setDraft((prev) => ({
      ...prev,
      systems: prev.systems.map((s) =>
        s.id !== sysId
          ? s
          : {
              ...s,
              options: s.options.map((o) => (o.id === optId ? { ...o, ...patch } : o)),
            }
      ),
    }));
  };

  const addImpactOption = (sysId) => {
    setDraft((prev) => ({
      ...prev,
      systems: prev.systems.map((s) =>
        s.id !== sysId
          ? s
          : {
              ...s,
              options: [
                ...s.options,
                {
                  id: `opt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                  label: 'Nova opção de impacto',
                  percentage: s.mode === 'scale' ? 100 : 0,
                },
              ],
            }
      ),
    }));
  };

  const removeImpactOption = (sysId, optId) => {
    setDraft((prev) => ({
      ...prev,
      systems: prev.systems.map((s) =>
        s.id !== sysId
          ? s
          : { ...s, options: s.options.filter((o) => o.id !== optId) }
      ),
    }));
  };

  const distributeScaleProportionally = (sysId) => {
    setDraft((prev) => ({
      ...prev,
      systems: prev.systems.map((s) => {
        if (s.id !== sysId || s.options.length === 0) return s;
        const n = s.options.length;
        return {
          ...s,
          options: s.options.map((o, idx) => ({
            ...o,
            percentage: Math.round(((idx + 1) / n) * 10000) / 100,
          })),
        };
      }),
    }));
  };

  const addSystem = () => {
    const uid = `sys_${Date.now()}`;
    setDraft((prev) => ({
      ...prev,
      systems: [
        ...prev.systems,
        {
          id: uid,
          name: 'Novo Sistema Corporal',
          weight: 1,
          mode: 'multiple',
          options: [{ id: `${uid}_opt1`, label: 'Item 1', percentage: 0 }],
        },
      ],
    }));
  };

  const removeSystem = (sysId) => {
    setDraft((prev) => ({
      ...prev,
      systems: prev.systems.filter((s) => s.id !== sysId),
      requirements: prev.requirements.map((r) => ({
        ...r,
        options: r.options.map((o) => ({
          ...o,
          systemIds: o.systemIds.filter((id) => id !== sysId),
        })),
      })),
    }));
  };

  // --- Tab 4: JSON Backup ---
  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || ''));
        if (!isValidConfig(parsed)) {
          notify('Arquivo JSON inválido ou incompatível com o formato de configuração.', true);
          return;
        }
        setDraft(parsed);
        notify('Configuração importada! Clique em "Salvar Alterações" para aplicar.');
      } catch {
        notify('Erro ao ler o arquivo JSON.', true);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleRestoreDefaults = () => {
    if (window.confirm('Restaurar todas as configurações para o padrão original?')) {
      setDraft(structuredClone(DEFAULT_CONFIG));
      notify('Padrão original restaurado no rascunho. Clique em "Salvar Alterações" para confirmar.');
    }
  };

  const handleSave = () => {
    onSave(draft);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Configurações">
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Configurações do Sistema</h2>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Personalize pesos, mapeamentos, opções de impacto e backups JSON
            </span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="modal-tabs">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'weights' ? 'active' : ''}`}
            onClick={() => setActiveTab('weights')}
          >
            Pesos e Cálculo
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'mapping' ? 'active' : ''}`}
            onClick={() => setActiveTab('mapping')}
          >
            Requisitos × Sistemas
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'systems' ? 'active' : ''}`}
            onClick={() => setActiveTab('systems')}
          >
            Sistemas e Impactos
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'backup' ? 'active' : ''}`}
            onClick={() => setActiveTab('backup')}
          >
            Backup JSON
          </button>
        </div>

        <div className="modal-body">
          {statusMsg && (
            <div className={statusMsg.isError ? 'warning-banner' : 'info-banner'}>
              {statusMsg.text}
            </div>
          )}

          {activeTab === 'weights' && (
            <div>
              <div className="form-group">
                <label className="form-label" htmlFor="agg-mode">
                  Regra de agregação para sistemas de múltipla escolha
                </label>
                <select
                  id="agg-mode"
                  className="select"
                  value={draft.aggregationMode || 'capped_sum'}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, aggregationMode: e.target.value }))
                  }
                >
                  {AGGREGATION_MODES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  {AGGREGATION_MODES.find((m) => m.id === (draft.aggregationMode || 'capped_sum'))?.description}
                </p>
              </div>

              <h3 style={{ fontSize: '0.98rem', marginBottom: '0.5rem' }}>
                Pesos por Sistema Corporal
              </h3>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Sistema</th>
                      <th>Modo</th>
                      <th style={{ width: 120 }}>Peso</th>
                    </tr>
                  </thead>
                  <tbody>
                    {draft.systems.map((sys) => (
                      <tr key={sys.id}>
                        <td>{sys.name}</td>
                        <td>
                          <span className="badge">
                            {sys.mode === 'scale' ? 'Escala' : 'Múltiplos'}
                          </span>
                        </td>
                        <td>
                          <input
                            type="number"
                            min={0}
                            step="0.5"
                            className="input"
                            style={{ padding: '0.35rem 0.5rem' }}
                            value={sys.weight}
                            onChange={(e) => updateSystemWeight(sys.id, e.target.value)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'mapping' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Defina quais sistemas corporais são ativados por cada requisito da função.
                </span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={addRequirementGroup}>
                  <Plus size={14} /> Novo Requisito
                </button>
              </div>

              {draft.requirements.map((req) => (
                <div key={req.id} className="req-group">
                  <div className="req-group-header">
                    <span>Requisito #{req.number}</span>
                    <button
                      type="button"
                      className="btn btn-danger-outline btn-sm"
                      onClick={() => removeRequirementGroup(req.id)}
                      title="Remover requisito"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                  {req.options.map((opt) => (
                    <div
                      key={opt.id}
                      style={{
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                        padding: '0.65rem',
                        marginBottom: '0.45rem',
                      }}
                    >
                      <input
                        type="text"
                        className="input"
                        style={{ marginBottom: '0.5rem', fontSize: '0.88rem' }}
                        value={opt.label}
                        onChange={(e) => updateReqOptionLabel(req.id, opt.id, e.target.value)}
                      />
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {draft.systems.map((sys) => {
                          const mapped = opt.systemIds.includes(sys.id);
                          return (
                            <button
                              key={sys.id}
                              type="button"
                              className={`btn btn-sm ${mapped ? 'btn-primary' : 'btn-secondary'}`}
                              onClick={() => toggleReqSystem(req.id, opt.id, sys.id)}
                            >
                              {mapped && <Check size={12} />}
                              {sys.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'systems' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Edite o modo de avaliação (Escala vs Múltiplos) e as opções de cada sistema.
                </span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={addSystem}>
                  <Plus size={14} /> Novo Sistema
                </button>
              </div>

              {draft.systems.map((sys) => (
                <div key={sys.id} className="system-card">
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr auto auto',
                      gap: '0.5rem',
                      alignItems: 'center',
                      marginBottom: '0.65rem',
                    }}
                  >
                    <input
                      type="text"
                      className="input"
                      value={sys.name}
                      onChange={(e) => updateSystemField(sys.id, { name: e.target.value })}
                    />
                    <select
                      className="select"
                      style={{ width: 'auto' }}
                      value={sys.mode}
                      onChange={(e) => updateSystemField(sys.id, { mode: e.target.value })}
                    >
                      <option value="multiple">Múltiplos (1-100%)</option>
                      <option value="scale">Escala (única)</option>
                    </select>
                    <button
                      type="button"
                      className="btn btn-danger-outline btn-sm"
                      onClick={() => removeSystem(sys.id)}
                      title="Remover sistema"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {sys.mode === 'scale' && (
                    <div style={{ marginBottom: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => distributeScaleProportionally(sys.id)}
                      >
                        Distribuir % proporcionalmente ({sys.options.length} opções)
                      </button>
                    </div>
                  )}

                  {sys.options.map((opt) => (
                    <div
                      key={opt.id}
                      style={{
                        display: 'flex',
                        gap: '0.45rem',
                        alignItems: 'center',
                        marginBottom: '0.4rem',
                      }}
                    >
                      <input
                        type="text"
                        className="input"
                        style={{ fontSize: '0.86rem' }}
                        value={opt.label}
                        onChange={(e) =>
                          updateImpactOption(sys.id, opt.id, { label: e.target.value })
                        }
                      />
                      {sys.mode === 'scale' && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            step="0.01"
                            className="percent-input"
                            value={opt.percentage}
                            onChange={(e) =>
                              updateImpactOption(sys.id, opt.id, {
                                percentage: Number(e.target.value) || 0,
                              })
                            }
                          />
                          <span>%</span>
                        </div>
                      )}
                      <button
                        type="button"
                        className="btn btn-danger-outline btn-sm"
                        onClick={() => removeImpactOption(sys.id, opt.id)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ marginTop: '0.35rem' }}
                    onClick={() => addImpactOption(sys.id)}
                  >
                    <Plus size={13} /> Adicionar opção
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'backup' && (
            <div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: 0 }}>
                Exporte suas configurações atuais em um arquivo JSON para fazer backup ou importar em
                outro navegador/dispositivo.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => exportConfigJson(draft)}
                >
                  <Download size={16} /> Baixar Backup (JSON)
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={16} /> Importar Backup (JSON)
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  style={{ display: 'none' }}
                  onChange={handleImportFile}
                />

                <button
                  type="button"
                  className="btn btn-danger-outline"
                  onClick={handleRestoreDefaults}
                >
                  <RotateCcw size={16} /> Restaurar Padrão Original
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSave}>
            Salvar Alterações
          </button>
        </div>
      </div>
    </div>
  );
}
