import React from 'react';
import { ArrowLeft, ArrowRight, AlertTriangle } from 'lucide-react';
import {
  getRequiredSystemIds,
  calculateSystemLoss,
  clampPercent,
} from '../utils/calculations';

export default function StepSystemsImpact({
  config,
  selectedRequirements,
  systemImpacts,
  onChange,
  onPrev,
  onNext,
}) {
  const requiredSystemIds = getRequiredSystemIds(config, selectedRequirements);
  const requiredSystems = requiredSystemIds
    .map((id) => config.systems.find((s) => s.id === id))
    .filter(Boolean);

  const updateSystemImpact = (sysId, patch) => {
    const prev = systemImpacts[sysId] || {};
    onChange({
      ...systemImpacts,
      [sysId]: { ...prev, ...patch },
    });
  };

  const handleScaleSelect = (sysId, optionId) => {
    const prev = systemImpacts[sysId] || {};
    const nextId = prev.scaleOptionId === optionId ? null : optionId;
    updateSystemImpact(sysId, { scaleOptionId: nextId });
  };

  const handleToggleMultiple = (sysId, optionId) => {
    const prev = systemImpacts[sysId] || {};
    const multipleItems = { ...(prev.multipleItems || {}) };
    if (Object.prototype.hasOwnProperty.call(multipleItems, optionId)) {
      delete multipleItems[optionId];
    } else {
      multipleItems[optionId] = 25;
    }
    updateSystemImpact(sysId, { multipleItems });
  };

  const handleMultiplePercentChange = (sysId, optionId, rawVal) => {
    const prev = systemImpacts[sysId] || {};
    const multipleItems = { ...(prev.multipleItems || {}) };
    const parsed = rawVal === '' ? 0 : clampPercent(Number(rawVal));
    multipleItems[optionId] = parsed;
    updateSystemImpact(sysId, { multipleItems });
  };

  return (
    <div className="card">
      <h2 className="card-title">3. Doenças ou Lesões e Impacto por Sistema</h2>
      <p className="card-subtitle">
        Abaixo estão os sistemas associados aos requisitos marcados para a profissão. Informe o que
        foi afetado e o respectivo grau de perda.
      </p>

      {requiredSystems.length === 0 ? (
        <div className="warning-banner">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            Nenhum sistema foi ativado porque nenhum requisito funcional foi marcado na etapa
            anterior. Volte para a etapa <strong>Requisitos da Função</strong> para selecionar os
            requisitos do trabalho.
          </div>
        </div>
      ) : (
        requiredSystems.map((sys) => {
          const impact = systemImpacts[sys.id] || {};
          const { lossPercent } = calculateSystemLoss(sys, impact, config.aggregationMode);

          return (
            <div key={sys.id} className="system-card">
              <div className="system-card-header">
                <div>
                  <h3 className="system-title">{sys.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {sys.mode === 'scale'
                      ? 'Escala (escolha única)'
                      : 'Múltipla escolha (defina de 1% a 100% por item)'}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                  <span className="badge">Peso: {sys.weight}</span>
                  <span className="badge badge-primary">
                    Perda no sistema: {lossPercent.toFixed(1).replace('.', ',')}%
                  </span>
                </div>
              </div>

              {sys.mode === 'scale' ? (
                <div className="req-options">
                  <div
                    role="button"
                    tabIndex={0}
                    className={`choice-card ${!impact.scaleOptionId ? 'selected' : ''}`}
                    onClick={() => updateSystemImpact(sys.id, { scaleOptionId: null })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        updateSystemImpact(sys.id, { scaleOptionId: null });
                      }
                    }}
                  >
                    <input
                      type="radio"
                      name={`scale_${sys.id}`}
                      checked={!impact.scaleOptionId}
                      readOnly
                      style={{ accentColor: 'var(--primary)', pointerEvents: 'none' }}
                    />
                    <span>Sem comprometimento (0%)</span>
                  </div>

                  {sys.options.map((opt) => {
                    const isSelected = impact.scaleOptionId === opt.id;
                    return (
                      <div
                        key={opt.id}
                        role="button"
                        tabIndex={0}
                        className={`choice-card ${isSelected ? 'selected' : ''}`}
                        style={{ justifyContent: 'space-between' }}
                        onClick={() => handleScaleSelect(sys.id, opt.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleScaleSelect(sys.id, opt.id);
                          }
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <input
                            type="radio"
                            name={`scale_${sys.id}`}
                            checked={isSelected}
                            readOnly
                            style={{ accentColor: 'var(--primary)', pointerEvents: 'none' }}
                          />
                          <span>{opt.label}</span>
                        </div>
                        <span className={`badge ${isSelected ? 'badge-primary' : ''}`}>
                          {Number(opt.percentage).toFixed(0)}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div>
                  {sys.options.map((opt) => {
                    const multipleItems = impact.multipleItems || {};
                    const isChecked = Object.prototype.hasOwnProperty.call(multipleItems, opt.id);
                    const pct = isChecked ? multipleItems[opt.id] : 0;

                    return (
                      <div
                        key={opt.id}
                        className={`impact-item-row ${isChecked ? 'selected' : ''}`}
                      >
                        <div
                          className="impact-item-top"
                          onClick={() => handleToggleMultiple(sys.id, opt.id)}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <input
                              type="checkbox"
                              checked={isChecked}
                              readOnly
                              style={{ accentColor: 'var(--primary)', pointerEvents: 'none' }}
                            />
                            <span style={{ fontWeight: isChecked ? 600 : 400 }}>{opt.label}</span>
                          </div>
                          {isChecked && (
                            <span className="badge badge-primary">{pct}%</span>
                          )}
                        </div>

                        {isChecked && (
                          <div className="impact-slider-row">
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                              Perda:
                            </span>
                            <input
                              type="range"
                              min={1}
                              max={100}
                              value={pct}
                              onChange={(e) =>
                                handleMultiplePercentChange(sys.id, opt.id, e.target.value)
                              }
                            />
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                              <input
                                type="number"
                                min={1}
                                max={100}
                                className="percent-input"
                                value={pct}
                                onChange={(e) =>
                                  handleMultiplePercentChange(sys.id, opt.id, e.target.value)
                                }
                              />
                              <span style={{ fontWeight: 600 }}>%</span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div style={{ marginTop: '0.75rem' }}>
                <label
                  htmlFor={`notes_${sys.id}`}
                  style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}
                >
                  Observações clínicas (opcional)
                </label>
                <input
                  id={`notes_${sys.id}`}
                  type="text"
                  className="input"
                  style={{ marginTop: '0.25rem', fontSize: '0.88rem' }}
                  placeholder="Ex.: CID, lateralidade, exame complementar, piora de quadro prévio..."
                  value={impact.notes || ''}
                  onChange={(e) => updateSystemImpact(sys.id, { notes: e.target.value })}
                />
              </div>
            </div>
          );
        })
      )}

      <div className="wizard-footer">
        <button type="button" className="btn btn-secondary" onClick={onPrev}>
          <ArrowLeft size={16} /> Voltar
        </button>
        <button type="button" className="btn btn-primary" onClick={onNext}>
          Ver Resultado <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
