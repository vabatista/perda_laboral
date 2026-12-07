import React from 'react';
import { Check } from 'lucide-react';

const STEPS = [
  { num: 1, label: 'Identificação' },
  { num: 2, label: 'Requisitos da Função' },
  { num: 3, label: 'Doenças / Lesões' },
  { num: 4, label: 'Resultado e PDF' },
];

export default function Stepper({ currentStep, onSelectStep }) {
  return (
    <nav className="stepper" aria-label="Etapas da avaliação">
      {STEPS.map((s) => {
        const isActive = currentStep === s.num;
        const isCompleted = currentStep > s.num;
        return (
          <button
            key={s.num}
            type="button"
            className={`step-btn ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
            onClick={() => onSelectStep(s.num)}
          >
            <span className="step-num">
              {isCompleted ? <Check size={14} strokeWidth={3} /> : s.num}
            </span>
            <span className="step-label">{s.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
