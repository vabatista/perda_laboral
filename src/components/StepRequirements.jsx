import React from 'react';
import { ArrowLeft, ArrowRight, Activity } from 'lucide-react';
import { getRequiredSystemIds } from '../utils/calculations';

export default function StepRequirements({
  config,
  occupation,
  selectedRequirements,
  onChange,
  onPrev,
  onNext,
}) {
  const toggleOption = (reqId, optId) => {
    const current = selectedRequirements[reqId];
    const next = { ...selectedRequirements };
    if (current === optId) {
      delete next[reqId];
    } else {
      next[reqId] = optId;
    }
    onChange(next);
  };

  const activeSystemIds = getRequiredSystemIds(config, selectedRequirements);
  const activeSystemNames = activeSystemIds
    .map((id) => config.systems.find((s) => s.id === id)?.name)
    .filter(Boolean);

  return (
    <div className="card">
      <h2 className="card-title">2. Requisitos para a Função</h2>
      <p className="card-subtitle">
        {occupation
          ? `Marque os requisitos necessários para o exercício da ocupação "${occupation}".`
          : 'Marque os requisitos necessários para o exercício da profissão.'}{' '}
        Grupos com o mesmo número permitem apenas uma opção (clique novamente para desmarcar).
      </p>

      {config.requirements.map((req) => {
        const isMultiOptionGroup = req.options.length > 1;
        const selectedOptId = selectedRequirements[req.id] || null;

        return (
          <div key={req.id} className="req-group">
            <div className="req-group-header">
              <span>Requisito {req.number}</span>
              {isMultiOptionGroup && (
                <span className="badge">Escolha única</span>
              )}
            </div>
            <div className="req-options">
              {req.options.map((opt) => {
                const isSelected = selectedOptId === opt.id;
                const mappedNames = opt.systemIds
                  .map((id) => config.systems.find((s) => s.id === id)?.name)
                  .filter(Boolean);

                return (
                  <div
                    key={opt.id}
                    role="button"
                    tabIndex={0}
                    className={`choice-card ${isSelected ? 'selected' : ''}`}
                    style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}
                    onClick={() => toggleOption(req.id, opt.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleOption(req.id, opt.id);
                      }
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <input
                        type={isMultiOptionGroup ? 'radio' : 'checkbox'}
                        name={`req_${req.id}`}
                        checked={isSelected}
                        readOnly
                        style={{ accentColor: 'var(--primary)', pointerEvents: 'none' }}
                      />
                      <span>{opt.label}</span>
                    </div>
                    {mappedNames.length > 0 && (
                      <span className={`badge ${isSelected ? 'badge-primary' : ''}`}>
                        {mappedNames.join(', ')}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="info-banner" style={{ marginTop: '1rem' }}>
        <Activity size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Sistemas corporais associados aos requisitos marcados ({activeSystemNames.length}):</strong>
          <div style={{ marginTop: '0.35rem', display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {activeSystemNames.length === 0 ? (
              <span style={{ color: 'var(--text-muted)' }}>
                Nenhum requisito selecionado ainda.
              </span>
            ) : (
              activeSystemNames.map((name) => (
                <span key={name} className="badge badge-primary">
                  {name}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="wizard-footer">
        <button type="button" className="btn btn-secondary" onClick={onPrev}>
          <ArrowLeft size={16} /> Voltar
        </button>
        <button type="button" className="btn btn-primary" onClick={onNext}>
          Avançar <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
