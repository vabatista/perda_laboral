import React, { useState, useEffect } from 'react';
import { Settings, RotateCcw, Stethoscope } from 'lucide-react';
import {
  loadConfig,
  saveConfig,
  loadEvaluation,
  saveEvaluation,
  resetEvaluation,
} from './utils/storage';
import Stepper from './components/Stepper';
import StepIdentification from './components/StepIdentification';
import StepRequirements from './components/StepRequirements';
import StepSystemsImpact from './components/StepSystemsImpact';
import StepResults from './components/StepResults';
import ConfigModal from './components/ConfigModal';

export default function App() {
  const [config, setConfig] = useState(() => loadConfig());
  const [evaluation, setEvaluation] = useState(() => loadEvaluation());
  const [showConfig, setShowConfig] = useState(false);

  useEffect(() => {
    saveConfig(config);
  }, [config]);

  useEffect(() => {
    saveEvaluation(evaluation);
  }, [evaluation]);

  const setStep = (stepNum) => {
    setEvaluation((prev) => ({ ...prev, currentStep: stepNum }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    if (
      window.confirm(
        'Tem certeza que deseja reiniciar toda a avaliação? Os dados preenchidos serão apagados.'
      )
    ) {
      const fresh = resetEvaluation();
      setEvaluation(fresh);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <Stethoscope size={24} />
            <div>
              <h1 className="brand-title">Estimativa da Perda Laboral</h1>
              <p className="brand-subtitle">Auxílio à avaliação médico-ocupacional</p>
            </div>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-header"
              onClick={() => setShowConfig(true)}
              title="Configurações"
            >
              <Settings size={16} />
              <span className="hide-mobile">Configurações</span>
            </button>
            <button
              type="button"
              className="btn btn-header"
              onClick={handleReset}
              title="Reiniciar avaliação"
            >
              <RotateCcw size={16} />
              <span className="hide-mobile">Reiniciar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="main-container">
        <Stepper currentStep={evaluation.currentStep} onSelectStep={setStep} />

        {evaluation.currentStep === 1 && (
          <StepIdentification
            worker={evaluation.worker}
            onChange={(worker) => setEvaluation((prev) => ({ ...prev, worker }))}
            onNext={() => setStep(2)}
          />
        )}

        {evaluation.currentStep === 2 && (
          <StepRequirements
            config={config}
            occupation={evaluation.worker.occupation}
            selectedRequirements={evaluation.selectedRequirements}
            onChange={(selectedRequirements) =>
              setEvaluation((prev) => ({ ...prev, selectedRequirements }))
            }
            onPrev={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}

        {evaluation.currentStep === 3 && (
          <StepSystemsImpact
            config={config}
            selectedRequirements={evaluation.selectedRequirements}
            systemImpacts={evaluation.systemImpacts}
            onChange={(systemImpacts) =>
              setEvaluation((prev) => ({ ...prev, systemImpacts }))
            }
            onPrev={() => setStep(2)}
            onNext={() => setStep(4)}
          />
        )}

        {evaluation.currentStep === 4 && (
          <StepResults
            config={config}
            evaluation={evaluation}
            onPrev={() => setStep(3)}
            onReset={handleReset}
          />
        )}
      </main>

      {showConfig && (
        <ConfigModal
          config={config}
          onSave={(newConfig) => setConfig(newConfig)}
          onClose={() => setShowConfig(false)}
        />
      )}
    </div>
  );
}
