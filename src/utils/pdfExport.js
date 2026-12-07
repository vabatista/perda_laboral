import { jsPDF } from 'jspdf';
import { AGGREGATION_MODES } from '../data/defaultConfig';
import { getSelectedRequirementDetails, calculateWorkLoss } from './calculations';

export function generateEvaluationPdf(config, evaluation) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const maxWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (needed = 12) => {
    if (y + needed > pageHeight - 16) {
      doc.addPage();
      y = 18;
    }
  };

  const addWrappedText = (text, x, fontSize = 10, style = 'normal', color = [30, 41, 59]) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(String(text || ''), maxWidth - (x - margin));
    const lineHeight = fontSize * 0.45;
    for (const line of lines) {
      ensureSpace(lineHeight + 2);
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  const addSectionTitle = (title) => {
    ensureSpace(14);
    y += 4;
    doc.setDrawColor(203, 213, 225);
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, y - 4.5, maxWidth, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(title, margin + 2, y);
    y += 6;
  };

  // Header
  doc.setFillColor(15, 118, 110);
  doc.rect(0, 0, pageWidth, 24, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(255, 255, 255);
  doc.text('Estimativa da Perda Laboral', margin, 11);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(
    `Relatório de Avaliação Médico-Ocupacional • Emitido em ${new Date().toLocaleString('pt-BR')}`,
    margin,
    18
  );
  y = 32;

  // Clinical Note
  addWrappedText(
    'Nota conceitual: Perda laboral e perda anatômico-funcional são conceitos distintos. Esta estimativa considera a função exercida pelo trabalhador em seu trabalho atual. Não são consideradas perdas ou doenças anteriores ao fato laboral, exceto se houver agravamento/piora.',
    margin,
    8.5,
    'italic',
    [71, 85, 105]
  );
  y += 2;

  // 1. Identificação do Trabalhador
  addSectionTitle('1. Identificação do Trabalhador');
  const { name, occupation, education } = evaluation.worker;
  addWrappedText(`Nome: ${name || 'Não informado'}`, margin, 10, 'normal');
  addWrappedText(`Profissão / Ocupação: ${occupation || 'Não informada'}`, margin, 10, 'normal');
  addWrappedText(`Escolaridade: ${education || 'Não informada'}`, margin, 10, 'normal');

  // 2. Requisitos da Função
  addSectionTitle('2. Requisitos Selecionados para a Função');
  const reqDetails = getSelectedRequirementDetails(config, evaluation.selectedRequirements);
  if (reqDetails.length === 0) {
    addWrappedText('Nenhum requisito funcional selecionado.', margin, 9.5, 'italic', [100, 116, 139]);
  } else {
    for (const r of reqDetails) {
      const sysNames = r.systemIds
        .map((id) => config.systems.find((s) => s.id === id)?.name || id)
        .join(', ');
      addWrappedText(`• [${r.number}] ${r.label} (${sysNames})`, margin + 1, 9.5, 'normal');
    }
  }

  // 3. Avaliação dos Sistemas e Cálculo
  const result = calculateWorkLoss(config, evaluation);
  addSectionTitle('3. Avaliação dos Sistemas Associados e Impactos');

  if (result.breakdown.length === 0) {
    addWrappedText('Nenhum sistema associado aos requisitos selecionados.', margin, 9.5, 'italic', [100, 116, 139]);
  } else {
    for (const item of result.breakdown) {
      ensureSpace(14);
      addWrappedText(
        `${item.systemName} — Peso: ${item.weight} | Perda do Sistema: ${item.lossPercent.toFixed(2).replace('.', ',')}% | Contribuição Ponderada: ${item.weightedContribution.toFixed(2).replace('.', ',')}`,
        margin,
        10,
        'bold',
        [15, 23, 42]
      );
      if (item.affectedItems.length === 0) {
        addWrappedText('   Sem comprometimento informado (0%).', margin + 2, 9, 'italic', [100, 116, 139]);
      } else {
        for (const sub of item.affectedItems) {
          addWrappedText(
            `   - ${sub.label}: ${sub.percentage.toFixed(2).replace('.', ',')}%`,
            margin + 2,
            9,
            'normal'
          );
        }
      }
      if (item.notes && item.notes.trim()) {
        addWrappedText(`   Obs.: ${item.notes.trim()}`, margin + 2, 8.8, 'italic', [71, 85, 105]);
      }
      y += 1.5;
    }
  }

  // 4. Resultado Final
  addSectionTitle('4. Resultado da Estimativa');
  const aggInfo = AGGREGATION_MODES.find((m) => m.id === config.aggregationMode);
  addWrappedText(
    `Regra de agregação intra-sistema: ${aggInfo ? aggInfo.label : config.aggregationMode}`,
    margin,
    9,
    'normal',
    [71, 85, 105]
  );
  addWrappedText(
    `Somatório Ponderado (Σ Peso × Perda): ${result.weightedSum.toFixed(2).replace('.', ',')} | Soma dos Pesos dos Requisitos: ${result.totalWeight}`,
    margin,
    9.5,
    'normal'
  );

  ensureSpace(22);
  y += 3;
  doc.setFillColor(240, 253, 250);
  doc.setDrawColor(15, 118, 110);
  doc.roundedRect(margin, y, maxWidth, 16, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(15, 118, 110);
  doc.text(
    `Perda Laboral Estimada: ${result.totalLossPercent.toFixed(2).replace('.', ',')}%`,
    margin + 5,
    y + 10
  );
  y += 24;

  // Signature line
  ensureSpace(22);
  y += 8;
  doc.setDrawColor(100, 116, 139);
  doc.line(margin, y, margin + 85, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('Assinatura e Carimbo do Médico do Trabalho', margin, y + 5);

  const safeName = (name || 'trabalhador')
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '');
  doc.save(`perda-laboral-${safeName || 'avaliacao'}.pdf`);
}
