import React from 'react';
import { ArrowLeft, Download, RotateCcw, FileText } from 'lucide-react';
import { AGGREGATION_MODES } from '../data/defaultConfig';
import { calculateWorkLoss, getSelectedRequirementDetails } from '../utils/calculations';
import { generateEvaluationPdf } from '../utils/pdfExport';

export default function StepResults({ config, evaluation, onPrev, onReset }) {
  const result = calculateWorkLoss(config, evaluation);
  const reqDetails = getSelectedRequirementDetails(config, evaluation.selectedRequirements);
  const aggInfo = AGGREGATION_MODES.find((m) => m.id === config.aggregationMode);

  const handleDownloadPdf = () => {
    generateEvaluationPdf(config, evaluation);
  };

  return (
    <div>
      <div className="result-hero">
        <div className="result-hero-label">Perda Laboral Estimada</div>
        <div className="result-hero-value">
          {result.totalLossPercent.toFixed(2).replace('.', ',')}%
        </div>
        <div className="result-hero-meta">
          {evaluation.worker.name || 'Trabalhador não identificado'} •{' '}
          {evaluation.worker.occupation || 'Ocupação não informada'}
        </div>
      </div>

      <div className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <h2 className="card-title" style={{ marginBottom: 0 }}>
              Detalhamento do Cálculo
            </h2>
            <p className="card-subtitle" style={{ marginBottom: 0 }}>
              Média ponderada pelos pesos dos sistemas exigidos pela função.
            </p>
          </div>

          <button type="button" className="btn btn-primary" onClick={handleDownloadPdf}>
            <Download size={16} /> Baixar PDF
          </button>
        </div>

        <div
          style={{
            background: 'var(--surface-alt)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.75rem 1rem',
            marginBottom: '1rem',
            fontSize: '0.88rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '0.5rem',
          }}
        >
          <div>
            <strong>Nome:</strong> {evaluation.worker.name || '—'}
          </div>
          <div>
            <strong>Ocupação:</strong> {evaluation.worker.occupation || '—'}
          </div>
          <div>
            <strong>Escolaridade:</strong> {evaluation.worker.education || '—'}
          </div>
          <div>
            <strong>Regra intra-sistema:</strong> {aggInfo ? aggInfo.label : config.aggregationMode}
          </div>
        </div>

        {result.breakdown.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>
            Nenhum sistema associado aos requisitos selecionados. Volte e marque os requisitos da
            função.
          </p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Sistema</th>
                  <th>Peso</th>
                  <th>Itens Afetados</th>
                  <th>Perda (%)</th>
                  <th>Peso × Perda</th>
                </tr>
              </thead>
              <tbody>
                {result.breakdown.map((row) => (
                  <tr key={row.systemId}>
                    <td>
                      <strong>{row.systemName}</strong>
                      {row.notes && (
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
                          Obs.: {row.notes}
                        </div>
                      )}
                    </td>
                    <td>{row.weight}</td>
                    <td>
                      {row.affectedItems.length === 0 ? (
                        <span style={{ color: 'var(--text-light)' }}>Sem comprometimento</span>
                      ) : (
                        <ul style={{ margin: 0, paddingLeft: '1rem' }}>
                          {row.affectedItems.map((it) => (
                            <li key={it.id}>
                              {it.label} ({it.percentage.toFixed(1).replace('.', ',')}%)
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                    <td>
                      <strong>{row.lossPercent.toFixed(2).replace('.', ',')}%</strong>
                    </td>
                    <td>{row.weightedContribution.toFixed(2).replace('.', ',')}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr style={{ background: 'var(--surface-alt)', fontWeight: 700 }}>
                  <td>Total</td>
                  <td>{result.totalWeight}</td>
                  <td>—</td>
                  <td>{result.totalLossPercent.toFixed(2).replace('.', ',')}%</td>
                  <td>{result.weightedSum.toFixed(2).replace('.', ',')}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}

        {reqDetails.length > 0 && (
          <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <strong>
              <FileText size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Requisitos considerados ({reqDetails.length}):
            </strong>{' '}
            {reqDetails.map((r) => `[${r.number}] ${r.label}`).join(' • ')}
          </div>
        )}

        <div className="wizard-footer">
          <button type="button" className="btn btn-secondary" onClick={onPrev}>
            <ArrowLeft size={16} /> Voltar
          </button>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-danger-outline" onClick={onReset}>
              <RotateCcw size={16} /> Reiniciar Avaliação
            </button>
            <button type="button" className="btn btn-primary" onClick={handleDownloadPdf}>
              <Download size={16} /> Baixar Relatório PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
