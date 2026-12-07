export const EDUCATION_LEVELS = [
  'Analfabeto',
  'Fundamental incompleto',
  'Fundamental completo',
  'Ensino médio incompleto',
  'Ensino médio completo',
  'Superior incompleto',
  'Superior completo',
];

export const AGGREGATION_MODES = [
  {
    id: 'capped_sum',
    label: 'Soma limitada a 100%',
    description: 'Soma os percentuais dos itens marcados no sistema, limitada ao máximo de 100%.',
  },
  {
    id: 'max',
    label: 'Maior percentual',
    description: 'Considera apenas o maior percentual entre os itens marcados no sistema.',
  },
  {
    id: 'balthazar',
    label: 'Fórmula combinada (Balthazar)',
    description: 'Combinação sucessiva: 1 - Π(1 - pᵢ), evitando ultrapassar 100%.',
  },
  {
    id: 'average',
    label: 'Média simples dos itens',
    description: 'Média aritmética dos percentuais dos itens marcados no sistema.',
  },
];

export const DEFAULT_CONFIG = {
  version: 2,
  aggregationMode: 'capped_sum',
  systems: [
    {
      id: 'musculo_esqueletico',
      name: 'Aparelho músculo-esquelético',
      weight: 1,
      mode: 'multiple',
      options: [
        { id: 'me_cabeca', label: 'Cabeça', percentage: 0 },
        { id: 'me_pescoco', label: 'Pescoço', percentage: 0 },
        { id: 'me_ombro_esq', label: 'Ombro esquerdo', percentage: 0 },
        { id: 'me_ombro_dir', label: 'Ombro direito', percentage: 0 },
        { id: 'me_msd', label: 'MSD (membro superior direito)', percentage: 0 },
        { id: 'me_mse', label: 'MSE (membro superior esquerdo)', percentage: 0 },
        { id: 'me_mid', label: 'MID (membro inferior direito)', percentage: 0 },
        { id: 'me_mie', label: 'MIE (membro inferior esquerdo)', percentage: 0 },
        { id: 'me_torax', label: 'Tórax', percentage: 0 },
        { id: 'me_abdome', label: 'Abdome', percentage: 0 },
        { id: 'me_pelve', label: 'Pelve', percentage: 0 },
      ],
    },
    {
      id: 'cardiovascular',
      name: 'Sistema cardiovascular',
      weight: 1,
      mode: 'multiple',
      options: [
        { id: 'cv_veias', label: 'Veias periféricas', percentage: 0 },
        { id: 'cv_funcao', label: 'Função cardíaca', percentage: 0 },
      ],
    },
    {
      id: 'genito_urinario',
      name: 'Sistema genito-urinário',
      weight: 1,
      mode: 'multiple',
      options: [
        { id: 'gu_rins', label: 'Rins e ureteres', percentage: 0 },
        { id: 'gu_bexiga', label: 'Bexiga e uretra', percentage: 0 },
        { id: 'gu_penis', label: 'Pênis e escroto/testículos', percentage: 0 },
        { id: 'gu_vagina', label: 'Vagina', percentage: 0 },
      ],
    },
    {
      id: 'digestivo',
      name: 'Sistema digestivo',
      weight: 1,
      mode: 'multiple',
      options: [
        { id: 'dig_esofago', label: 'Esôfago', percentage: 0 },
        { id: 'dig_estomago', label: 'Estômago e duodeno', percentage: 0 },
        { id: 'dig_delgado', label: 'Intestino delgado', percentage: 0 },
        { id: 'dig_grosso', label: 'Intestino grosso', percentage: 0 },
        { id: 'dig_anus', label: 'Ânus', percentage: 0 },
        { id: 'dig_figado', label: 'Fígado', percentage: 0 },
        { id: 'dig_pancreas', label: 'Pâncreas', percentage: 0 },
      ],
    },
    {
      id: 'nervoso',
      name: 'Sistema nervoso',
      weight: 1,
      mode: 'multiple',
      options: [
        { id: 'nerv_paresia', label: 'Paresia', percentage: 0 },
        { id: 'nerv_paralisia', label: 'Paralisia', percentage: 0 },
        { id: 'nerv_parestesia', label: 'Parestesia', percentage: 0 },
        { id: 'nerv_olfato', label: 'Alteração do olfato', percentage: 0 },
      ],
    },
    {
      id: 'audicao',
      name: 'Audição',
      weight: 4,
      mode: 'multiple',
      options: [
        { id: 'aud_perda', label: 'Perda auditiva uni ou bilateral', percentage: 0 },
        { id: 'aud_zumbido', label: 'Zumbido sem perda auditiva', percentage: 0 },
      ],
    },
    {
      id: 'fala',
      name: 'Fala',
      weight: 1,
      mode: 'scale',
      options: [
        { id: 'fala_dislalia', label: 'Dislalia leve', percentage: 33.33 },
        { id: 'fala_pouca', label: 'Fala com pouca compreensão', percentage: 66.67 },
        { id: 'fala_total', label: 'Perda total da fala', percentage: 100 },
      ],
    },
    {
      id: 'visao',
      name: 'Visão',
      weight: 9,
      mode: 'scale',
      options: [
        { id: 'vis_20_60', label: 'Perda de até 20/60 em cada olho', percentage: 20 },
        { id: 'vis_20_80', label: 'Perda entre 20/80 e 20/160 em cada olho', percentage: 40 },
        { id: 'vis_20_200', label: 'Perda de 20/200 a 20/400 em cada olho', percentage: 60 },
        { id: 'vis_20_500', label: 'Perda de 20/500 a 20/1000 em cada olho', percentage: 80 },
        { id: 'vis_cegueira', label: 'Cegueira legal ou total', percentage: 100 },
      ],
    },
    {
      id: 'respiratorio',
      name: 'Sistema respiratório',
      weight: 1,
      mode: 'scale',
      options: [
        { id: 'resp_tosse', label: 'Tosse crônica e frequente', percentage: 25 },
        { id: 'resp_grandes', label: 'Dispneia aos grandes esforços', percentage: 50 },
        { id: 'resp_medios', label: 'Dispneia aos médios esforços', percentage: 75 },
        { id: 'resp_pequenos', label: 'Dispneia aos pequenos esforços', percentage: 100 },
      ],
    },
    {
      id: 'pele_anexos',
      name: 'Pele e anexos',
      weight: 1,
      mode: 'multiple',
      options: [
        { id: 'pele_cicatriz', label: 'Cicatriz retrátil', percentage: 0 },
        { id: 'pele_unha', label: 'Perda de unha', percentage: 0 },
        { id: 'pele_cabelo', label: 'Perda de cabelo', percentage: 0 },
      ],
    },
  ],
  requirements: [
    {
      id: 'req_1',
      number: 1,
      options: [
        {
          id: 'req_1_a',
          label: 'Visão íntegra, com ou sem correção, com percepção de profundidade.',
          systemIds: ['visao'],
        },
        {
          id: 'req_1_b',
          label: 'Pode ter déficit visual (ver especificação).',
          systemIds: [],
        },
      ],
    },
    {
      id: 'req_2',
      number: 2,
      options: [
        {
          id: 'req_2_a',
          label: 'Audição normal.',
          systemIds: ['audicao'],
        },
        {
          id: 'req_2_b',
          label: 'Pode ter audição com perda (ver especificação).',
          systemIds: [],
        },
      ],
    },
    {
      id: 'req_3',
      number: 3,
      options: [
        {
          id: 'req_3_a',
          label: 'Necessita destreza manual fina.',
          systemIds: ['musculo_esqueletico'],
        },
      ],
    },
    {
      id: 'req_4',
      number: 4,
      options: [
        {
          id: 'req_4_a',
          label: 'Necessita precisão e força das mãos.',
          systemIds: ['musculo_esqueletico'],
        },
      ],
    },
    {
      id: 'req_5',
      number: 5,
      options: [
        {
          id: 'req_5_a',
          label: 'Necessita mobilidade dos MMSS (membros superiores).',
          systemIds: ['musculo_esqueletico'],
        },
      ],
    },
    {
      id: 'req_6',
      number: 6,
      options: [
        {
          id: 'req_6_a',
          label: 'Necessita mobilidade dos MMII (membros inferiores).',
          systemIds: ['musculo_esqueletico'],
        },
      ],
    },
    {
      id: 'req_7',
      number: 7,
      options: [
        {
          id: 'req_7_a',
          label: 'Necessita equilíbrio do corpo.',
          systemIds: ['nervoso'],
        },
      ],
    },
    {
      id: 'req_8',
      number: 8,
      options: [
        {
          id: 'req_8_a',
          label: 'Necessita fazer movimentos da coluna e posturas diversas (flexão, rotação etc.).',
          systemIds: ['musculo_esqueletico'],
        },
      ],
    },
    {
      id: 'req_9',
      number: 9,
      options: [
        {
          id: 'req_9_a',
          label: 'Necessita esforço físico.',
          systemIds: ['musculo_esqueletico'],
        },
      ],
    },
    {
      id: 'req_10',
      number: 10,
      options: [
        {
          id: 'req_10_a',
          label: 'Fala íntegra.',
          systemIds: ['fala'],
        },
        {
          id: 'req_10_b',
          label: 'Pode ter distúrbios da fala (ver especificação).',
          systemIds: [],
        },
      ],
    },
    {
      id: 'req_11',
      number: 11,
      options: [
        {
          id: 'req_11_a',
          label: 'Necessita concentração.',
          systemIds: ['nervoso'],
        },
      ],
    },
    {
      id: 'req_12',
      number: 12,
      options: [
        {
          id: 'req_12_a',
          label: 'Necessita memória/aprendizado.',
          systemIds: ['nervoso'],
        },
      ],
    },
    {
      id: 'req_13',
      number: 13,
      options: [
        {
          id: 'req_13_a',
          label: 'Necessita raciocínio/decisão.',
          systemIds: ['nervoso'],
        },
      ],
    },
    {
      id: 'req_14',
      number: 14,
      options: [
        {
          id: 'req_14_a',
          label: 'Necessita função respiratória normal.',
          systemIds: ['respiratorio'],
        },
        {
          id: 'req_14_b',
          label: 'Pode ter deficiência respiratória moderada/leve.',
          systemIds: [],
        },
      ],
    },
    {
      id: 'req_15',
      number: 15,
      options: [
        {
          id: 'req_15_a',
          label: 'Necessita função cardíaca normal.',
          systemIds: ['cardiovascular'],
        },
        {
          id: 'req_15_b',
          label: 'Pode ter deficiência cardíaca leve/moderada.',
          systemIds: [],
        },
      ],
    },
    {
      id: 'req_16',
      number: 16,
      options: [
        {
          id: 'req_16_a',
          label: 'Necessita olfato íntegro.',
          systemIds: ['nervoso'],
        },
      ],
    },
  ],
};

export function createEmptyEvaluation() {
  return {
    currentStep: 1,
    worker: {
      name: '',
      occupation: '',
      education: '',
    },
    // Map of reqGroupId -> selectedOptionId (string | null)
    selectedRequirements: {},
    // Map of systemId -> { scaleOptionId: string|null, multipleItems: { [optionId]: number }, notes: string }
    systemImpacts: {},
  };
}
