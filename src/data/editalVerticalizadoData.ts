/**
 * EDITAL VERTICALIZADO OFICIAL • SOLDADO PMPE 2026 (INSTITUTO AOCP)
 * 8 Disciplinas • 52 Tópicos Cirúrgicos com palavras-chave para cruzamento automático
 * com o banco de 2.926 questões comentadas e taxa de acerto real do aluno!
 */

import type { CategoryId } from '../types/game';

export interface EditalTopic {
  id: string;
  categoryId: CategoryId;
  bloco: 'Bloco I' | 'Bloco II' | 'Bloco III';
  materia: string;
  title: string;
  searchKeyword: string;
  hotAocp?: boolean;
}

export const EDITAL_VERTICALIZADO_PMPE: EditalTopic[] = [
  // BLOCO I — LÍNGUA PORTUGUESA
  { id: 'ed_pt_01', categoryId: 'portugues', bloco: 'Bloco I', materia: 'Língua Portuguesa', title: 'Compreensão e Interpretação de Textos / Tipologia', searchKeyword: 'texto', hotAocp: true },
  { id: 'ed_pt_02', categoryId: 'portugues', bloco: 'Bloco I', materia: 'Língua Portuguesa', title: 'Ortografia Oficial e Acentuação Gráfica', searchKeyword: 'acentuação' },
  { id: 'ed_pt_03', categoryId: 'portugues', bloco: 'Bloco I', materia: 'Língua Portuguesa', title: 'Classes de Palavras: Verbos, Pronomes e Conjunções', searchKeyword: 'conjunç', hotAocp: true },
  { id: 'ed_pt_04', categoryId: 'portugues', bloco: 'Bloco I', materia: 'Língua Portuguesa', title: 'Sintaxe da Oração e do Período (Coordenação e Subordinação)', searchKeyword: 'oração' },
  { id: 'ed_pt_05', categoryId: 'portugues', bloco: 'Bloco I', materia: 'Língua Portuguesa', title: 'Emprego do Sinal Indicativo de Crase', searchKeyword: 'crase', hotAocp: true },
  { id: 'ed_pt_06', categoryId: 'portugues', bloco: 'Bloco I', materia: 'Língua Portuguesa', title: 'Concordância Verbal e Nominal', searchKeyword: 'concordância', hotAocp: true },
  { id: 'ed_pt_07', categoryId: 'portugues', bloco: 'Bloco I', materia: 'Língua Portuguesa', title: 'Regência Verbal e Nominal', searchKeyword: 'regência' },
  { id: 'ed_pt_08', categoryId: 'portugues', bloco: 'Bloco I', materia: 'Língua Portuguesa', title: 'Pontuação e Uso da Vírgula / Reescrita de Frases', searchKeyword: 'vírgula', hotAocp: true },

  // BLOCO I — HISTÓRIA DE PERNAMBUCO
  { id: 'ed_hp_01', categoryId: 'historia_pe', bloco: 'Bloco I', materia: 'História de Pernambuco', title: 'Capitania de Pernambuco, Duarte Coelho e Economia Açucareira', searchKeyword: 'Duarte Coelho' },
  { id: 'ed_hp_02', categoryId: 'historia_pe', bloco: 'Bloco I', materia: 'História de Pernambuco', title: 'Invasões Holandesas, Maurício de Nassau e Insurreição Pernambucana', searchKeyword: 'holand', hotAocp: true },
  { id: 'ed_hp_03', categoryId: 'historia_pe', bloco: 'Bloco I', materia: 'História de Pernambuco', title: 'Batalhas dos Guararapes (1648-1649) e Quilombo dos Palmares', searchKeyword: 'Guararapes', hotAocp: true },
  { id: 'ed_hp_04', categoryId: 'historia_pe', bloco: 'Bloco I', materia: 'História de Pernambuco', title: 'Guerra dos Mascates (1710-1711): Olinda vs Recife', searchKeyword: 'Mascates' },
  { id: 'ed_hp_05', categoryId: 'historia_pe', bloco: 'Bloco I', materia: 'História de Pernambuco', title: 'Revolução Pernambucana de 1817', searchKeyword: '1817', hotAocp: true },
  { id: 'ed_hp_06', categoryId: 'historia_pe', bloco: 'Bloco I', materia: 'História de Pernambuco', title: 'Confederação do Equador (1824) e Frei Caneca', searchKeyword: 'Frei Caneca', hotAocp: true },
  { id: 'ed_hp_07', categoryId: 'historia_pe', bloco: 'Bloco I', materia: 'História de Pernambuco', title: 'Revolução Praieira (1848) e Guerra dos Cabanos', searchKeyword: 'Praieira' },
  { id: 'ed_hp_08', categoryId: 'historia_pe', bloco: 'Bloco I', materia: 'História de Pernambuco', title: 'Pernambuco na República: Agamenon Magalhães, Miguel Arraes e Dom Hélder', searchKeyword: 'Agamenon' },

  // BLOCO II — RACIOCÍNIO LÓGICO (RLM)
  { id: 'ed_rlm_01', categoryId: 'raciocinio', bloco: 'Bloco II', materia: 'Raciocínio Lógico', title: 'Proposições Simples e Compostas / Tabela-Verdade', searchKeyword: 'proposição', hotAocp: true },
  { id: 'ed_rlm_02', categoryId: 'raciocinio', bloco: 'Bloco II', materia: 'Raciocínio Lógico', title: 'Equivalências Lógicas e Leis de De Morgan', searchKeyword: 'De Morgan', hotAocp: true },
  { id: 'ed_rlm_03', categoryId: 'raciocinio', bloco: 'Bloco II', materia: 'Raciocínio Lógico', title: 'Negação de Proposições Compostas (Regra do MANÉ) e Quantificadores', searchKeyword: 'negação', hotAocp: true },
  { id: 'ed_rlm_04', categoryId: 'raciocinio', bloco: 'Bloco II', materia: 'Raciocínio Lógico', title: 'Tautologia, Contradição e Contingência / Diagramas Lógicos', searchKeyword: 'tautologia' },
  { id: 'ed_rlm_05', categoryId: 'raciocinio', bloco: 'Bloco II', materia: 'Raciocínio Lógico', title: 'Teoria dos Conjuntos (União, Interseção e Problemas com Diagrama)', searchKeyword: 'conjunto' },
  { id: 'ed_rlm_06', categoryId: 'raciocinio', bloco: 'Bloco II', materia: 'Raciocínio Lógico', title: 'Análise Combinatória (PFC, Permutação, Arranjo e Combinação)', searchKeyword: 'combinação', hotAocp: true },
  { id: 'ed_rlm_07', categoryId: 'raciocinio', bloco: 'Bloco II', materia: 'Raciocínio Lógico', title: 'Probabilidade e Sequências Lógicas', searchKeyword: 'probabilidade', hotAocp: true },

  // BLOCO II — INFORMÁTICA
  { id: 'ed_inf_01', categoryId: 'informatica', bloco: 'Bloco II', materia: 'Informática', title: 'Hardware, Memórias (RAM/ROM/Cache) e Sistemas Operacionais (Windows/Linux)', searchKeyword: 'Windows' },
  { id: 'ed_inf_02', categoryId: 'informatica', bloco: 'Bloco II', materia: 'Informática', title: 'Redes de Computadores, Internet, Intranet, Extranet e Protocolos (TCP/IP, HTTP, DNS)', searchKeyword: 'protocolo', hotAocp: true },
  { id: 'ed_inf_03', categoryId: 'informatica', bloco: 'Bloco II', materia: 'Informática', title: 'Segurança da Informação: Malwares (Ransomware, Phishing, Worm, Trojan)', searchKeyword: 'phishing', hotAocp: true },
  { id: 'ed_inf_04', categoryId: 'informatica', bloco: 'Bloco II', materia: 'Informática', title: 'Criptografia, Assinatura Digital, Firewall e Backup', searchKeyword: 'firewall', hotAocp: true },
  { id: 'ed_inf_05', categoryId: 'informatica', bloco: 'Bloco II', materia: 'Informática', title: 'Planilhas Eletrônicas (Excel / Calc): Fórmulas SE, SOMA, PROCV, MÉDIA', searchKeyword: 'Excel', hotAocp: true },
  { id: 'ed_inf_06', categoryId: 'informatica', bloco: 'Bloco II', materia: 'Informática', title: 'Editores de Texto (Word / Writer), Atalhos e Computação em Nuvem', searchKeyword: 'nuvem' },

  // BLOCO III — DIREITO CONSTITUCIONAL
  { id: 'ed_dc_01', categoryId: 'constitucional', bloco: 'Bloco III', materia: 'Direito Constitucional', title: 'Princípios Fundamentais (Arts. 1º ao 4º da CF/88)', searchKeyword: 'fundamento' },
  { id: 'ed_dc_02', categoryId: 'constitucional', bloco: 'Bloco III', materia: 'Direito Constitucional', title: 'Direitos e Deveres Individuais e Coletivos (Art. 5º da CF/88)', searchKeyword: 'Art. 5', hotAocp: true },
  { id: 'ed_dc_03', categoryId: 'constitucional', bloco: 'Bloco III', materia: 'Direito Constitucional', title: 'Remédios Constitucionais (HC, MS, HD, MI, Ação Popular)', searchKeyword: 'habeas', hotAocp: true },
  { id: 'ed_dc_04', categoryId: 'constitucional', bloco: 'Bloco III', materia: 'Direito Constitucional', title: 'Nacionalidade (Art. 12) e Direitos Políticos (Art. 14)', searchKeyword: 'nacionalidade' },
  { id: 'ed_dc_05', categoryId: 'constitucional', bloco: 'Bloco III', materia: 'Direito Constitucional', title: 'Administração Pública (Art. 37 — LIMPE, Responsabilidade Civil, Militares Art. 42)', searchKeyword: 'Art. 37', hotAocp: true },
  { id: 'ed_dc_06', categoryId: 'constitucional', bloco: 'Bloco III', materia: 'Direito Constitucional', title: 'Da Segurança Pública (Art. 144 da CF/88 — Competências PM, PC, PF, PRF)', searchKeyword: 'Art. 144', hotAocp: true },

  // BLOCO III — DIREITOS HUMANOS
  { id: 'ed_dh_01', categoryId: 'humanos_leis', bloco: 'Bloco III', materia: 'Direitos Humanos', title: 'Teoria Geral, Características e Gerações/Dimensões dos Direitos Humanos', searchKeyword: 'geração', hotAocp: true },
  { id: 'ed_dh_02', categoryId: 'humanos_leis', bloco: 'Bloco III', materia: 'Direitos Humanos', title: 'Declaração Universal dos Direitos Humanos (DUDH — 1948)', searchKeyword: 'DUDH', hotAocp: true },
  { id: 'ed_dh_03', categoryId: 'humanos_leis', bloco: 'Bloco III', materia: 'Direitos Humanos', title: 'Convenção Americana (Pacto de São José da Costa Rica — CADH)', searchKeyword: 'São José', hotAocp: true },
  { id: 'ed_dh_04', categoryId: 'humanos_leis', bloco: 'Bloco III', materia: 'Direitos Humanos', title: 'Hierarquia dos Tratados (EC vs Supralegal) e Uso Progressivo da Força', searchKeyword: 'tratado' },

  // BLOCO III — LEGISLAÇÃO EXTRAVAGANTE
  { id: 'ed_le_01', categoryId: 'legislacao_extravagante', bloco: 'Bloco III', materia: 'Legislação Extravagante', title: 'Lei Maria da Penha (Lei 11.340/06 — Medidas Protetivas e Art. 12-C)', searchKeyword: 'Maria da Penha', hotAocp: true },
  { id: 'ed_le_02', categoryId: 'legislacao_extravagante', bloco: 'Bloco III', materia: 'Legislação Extravagante', title: 'Lei de Tortura (Lei 9.455/97 — Omissão e Perda Automática do Cargo)', searchKeyword: 'tortura', hotAocp: true },
  { id: 'ed_le_03', categoryId: 'legislacao_extravagante', bloco: 'Bloco III', materia: 'Legislação Extravagante', title: 'Lei de Abuso de Autoridade (Lei 13.869/19 — Dolo Específico)', searchKeyword: 'abuso de autoridade', hotAocp: true },
  { id: 'ed_le_04', categoryId: 'legislacao_extravagante', bloco: 'Bloco III', materia: 'Legislação Extravagante', title: 'Lei de Drogas (Lei 11.343/06 — Porte Art. 28 vs Tráfico Art. 33)', searchKeyword: 'drogas', hotAocp: true },
  { id: 'ed_le_05', categoryId: 'legislacao_extravagante', bloco: 'Bloco III', materia: 'Legislação Extravagante', title: 'Crimes Hediondos (Lei 8.072/90 — Rol Taxativo e G.A.I.F.)', searchKeyword: 'hediondo', hotAocp: true },
  { id: 'ed_le_06', categoryId: 'legislacao_extravagante', bloco: 'Bloco III', materia: 'Legislação Extravagante', title: 'Estatuto do Desarmamento (Lei 10.826/03 — Posse vs Porte)', searchKeyword: 'arma' },
  { id: 'ed_le_07', categoryId: 'legislacao_extravagante', bloco: 'Bloco III', materia: 'Legislação Extravagante', title: 'ECA (Lei 8.069/90 — Criança/Adolescente, Ato Infracional e Prazos)', searchKeyword: 'ECA' },

  // BLOCO III — LEGISLAÇÃO DA PMPE
  { id: 'ed_pm_01', categoryId: 'legislacao_pmpe', bloco: 'Bloco III', materia: 'Legislação PMPE', title: 'Estatuto PMPE (Lei 6.783/74): Hierarquia, Disciplina, Posto vs Graduação', searchKeyword: 'hierarquia', hotAocp: true },
  { id: 'ed_pm_02', categoryId: 'legislacao_pmpe', bloco: 'Bloco III', materia: 'Legislação PMPE', title: 'Estatuto PMPE: Deveres, Ética Policial-Militar, Direitos e Prerrogativas', searchKeyword: 'Estatuto', hotAocp: true },
  { id: 'ed_pm_03', categoryId: 'legislacao_pmpe', bloco: 'Bloco III', materia: 'Legislação PMPE', title: 'Estatuto PMPE: Agregação, Reversão, Excedente, Ausente e Desertor', searchKeyword: 'agregação', hotAocp: true },
  { id: 'ed_pm_04', categoryId: 'legislacao_pmpe', bloco: 'Bloco III', materia: 'Legislação PMPE', title: 'Estatuto PMPE: Exclusão do Serviço Ativo, Reserva Remunerada e Reforma', searchKeyword: 'reforma' },
  { id: 'ed_pm_05', categoryId: 'legislacao_pmpe', bloco: 'Bloco III', materia: 'Legislação PMPE', title: 'Código Disciplinar PMPE (CDME-PE — Lei 11.817/00): Transgressões e Recursos', searchKeyword: 'disciplinar', hotAocp: true },
  { id: 'ed_pm_06', categoryId: 'legislacao_pmpe', bloco: 'Bloco III', materia: 'Legislação PMPE', title: 'Lei de Organização Básica da PMPE (LOB) e Competências Operacionais', searchKeyword: 'PMPE' }
];
