import React from 'react';
import { Info, ArrowRight, ClipboardList } from 'lucide-react';
import { EDUCATION_LEVELS } from '../data/defaultConfig';

export default function StepIdentification({ worker, onChange, onNext }) {
  const updateField = (field, value) => {
    onChange({ ...worker, [field]: value });
  };

  const hasOccupation = worker.occupation && worker.occupation.trim().length > 0;

  return (
    <div className="card">
      <h2 className="card-title">1. Identificação do Trabalhador</h2>
      <p className="card-subtitle">
        Informe os dados básicos do trabalhador e sua ocupação atual.
      </p>

      <div className="info-banner">
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Conceito:</strong> Perda laboral e perda anatômico-funcional são conceitos diferentes.
          Esta avaliação estima a <strong>perda laboral</strong> considerando a função exercida no
          trabalho atual. Não são consideradas perdas ou doenças anteriores ao fato laboral, exceto se
          houver piora.
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="worker-name">
          Nome do trabalhador
        </label>
        <input
          id="worker-name"
          type="text"
          className="input"
          placeholder="Ex.: João da Silva"
          value={worker.name}
          onChange={(e) => updateField('name', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="worker-occupation">
          Profissão / Ocupação atual
        </label>
        <input
          id="worker-occupation"
          type="text"
          className="input"
          placeholder="Ex.: Motorista de caminhão, Operador de máquinas, Costureira..."
          value={worker.occupation}
          onChange={(e) => updateField('occupation', e.target.value)}
        />
      </div>

      <div className="form-group">
        <span className="form-label">Escolaridade</span>
        <div className="option-grid">
          {EDUCATION_LEVELS.map((level) => {
            const selected = worker.education === level;
            return (
              <label
                key={level}
                className={`choice-card ${selected ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="education"
                  checked={selected}
                  onChange={() => updateField('education', level)}
                  style={{ accentColor: 'var(--primary)' }}
                />
                <span>{level}</span>
              </label>
            );
          })}
        </div>
      </div>

      {hasOccupation && (
        <div
          style={{
            marginTop: '1.25rem',
            padding: '1rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--primary-border)',
            background: 'var(--primary-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <ClipboardList size={22} color="var(--primary)" />
            <div>
              <div style={{ fontWeight: 700, color: '#134e4a', fontSize: '0.95rem' }}>
                Requisitos para a função: {worker.occupation}
              </div>
              <div style={{ fontSize: '0.84rem', color: '#115e59' }}>
                Avance para selecionar os requisitos necessários para o exercício desta ocupação.
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={onNext}>
            Preencher Requisitos <ArrowRight size={16} />
          </button>
        </div>
      )}

      <div className="wizard-footer">
        <div />
        <button type="button" className="btn btn-primary" onClick={onNext}>
          Avançar <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
