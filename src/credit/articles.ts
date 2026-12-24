import type { ContractLaw } from '../engine/credit/rules';
import type { Translate } from '../i18n/client';

// The article each text names, by the law that governs the contract; a text reads it as a variable.
const LCC = {
  ley: 'Ley 16/2011, de contratos de crédito al consumo',
  art_menciones: '16.2',
  art_precio: '16.2.e',
  art_cuadro: '16.2.i',
  art_faltas: '21',
  art_sin_tae: '21.2',
  art_opcion: '26.3',
  art_desistir: '28',
  art_desistir_plazo: '28.2',
  art_desistir_seguro: '28.3',
  art_vinculado: '29.1',
  art_vinculado_desistir: '29.2',
  art_vinculado_prestamista: '29.3',
  art_reembolso: '30',
  art_tope: '30.2',
  art_seguro: '30.3',
  art_variable: '30.3.c',
  art_perdidas: '30.4',
  art_intereses: '30.5',
  art_prima: '30.6',
} as const;

const ARTICLES: Readonly<Record<ContractLaw, Readonly<Record<keyof typeof LCC, string>>>> = {
  lcc: LCC,
  rdl44_2026: {
    ley: 'Real Decreto-ley 44/2026, de contratos de créditos al consumo',
    art_menciones: '31.2',
    art_precio: '31.2.e',
    art_cuadro: '31.2.j',
    art_faltas: '74',
    art_sin_tae: '74.2',
    art_opcion: '43.4',
    art_desistir: '44.4',
    art_desistir_plazo: '44.1',
    art_desistir_seguro: '44.5',
    art_vinculado: '2.g',
    art_vinculado_desistir: '39.1',
    art_vinculado_prestamista: '39.3',
    art_reembolso: '46',
    art_tope: '46.2',
    art_seguro: '46.4.a',
    art_variable: '46.2',
    art_perdidas: '46.3',
    art_intereses: '46.5',
    art_prima: '46.6',
  },
};

// The translator of a review's texts: the same words, with the articles of its contract's law.
export const citingLaw =
  (tr: Translate, law: ContractLaw): Translate =>
  (key, vars) =>
    tr(key, { ...ARTICLES[law], ...vars });
