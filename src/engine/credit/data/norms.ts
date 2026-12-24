import type { NormReview, NormTable } from '../norms';

const inForce = {
  inForceUntil: null,
  status: 'in_force',
  statusSince: null,
  statusUrl: null,
} as const;

export const CREDIT_NORMS: NormTable = {
  // Applies to contracts concluded from its entry into force.
  lcc: {
    id: 'lcc',
    citation: 'Ley 16/2011, de 24 de junio, de contratos de crédito al consumo',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-10970',
    inForceSince: '2011-09-25',
    ...inForce,
  },
  // Rewrote part II of annex I, the extra assumptions of the APR, from 09-02-2013.
  lcc_annex_2013: {
    id: 'lcc_annex_2013',
    citation:
      'Orden ECC/159/2013, de 6 de febrero, por la que se modifica la parte II del anexo I de la Ley 16/2011, de 24 de junio, de contratos de crédito al consumo',
    url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2013-1338',
    inForceSince: '2013-02-09',
    ...inForce,
  },
  // Art. 1: the law both average-rate criteria interpret.
  lru: {
    id: 'lru',
    citation: 'Ley de 23 de julio de 1908 sobre nulidad de los contratos de préstamos usurarios',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1908-5579',
    inForceSince: '1908-08-13',
    ...inForce,
  },
  // Its revolving credit chapter (arts. 33 bis to 33 octies) came with Orden ETD/699/2020, in force
  // from 27-01-2021.
  oeha: {
    id: 'oeha',
    citation:
      'Orden EHA/2899/2011, de 28 de octubre, de transparencia y protección del cliente de servicios bancarios',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-17015',
    inForceSince: '2012-04-29',
    ...inForce,
  },
  // Art. 5.1: how periods in days and months are counted.
  cc: {
    id: 'cc',
    citation: 'Código Civil',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763',
    inForceSince: '1974-07-29',
    ...inForce,
  },
  // Final provision 14: in force two months after its publication on 25-11-2026; the caps on the cost
  // of credit (arts. 70 to 72), three months after. Validated by the Congress on 22-12-2026.
  rdl44_2026: {
    id: 'rdl44_2026',
    citation: 'Real Decreto-ley 44/2026, de 24 de noviembre, de contratos de créditos al consumo',
    url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-24702',
    inForceSince: '2027-01-25',
    inForceUntil: null,
    status: 'in_force',
    statusSince: '2026-12-22',
    statusUrl: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-27041',
  },
};

// Read in the BOE on 13-10-2026 and again in the BOE open data API on 24-11-2026, no article changed;
// RDL 44/2026, on 24-12-2026.
export const NORM_REVIEW: NormReview = {
  lcc: '2026-11-24',
  lcc_annex_2013: '2026-11-24',
  lru: '2026-11-24',
  oeha: '2026-11-24',
  cc: '2026-11-24',
  rdl44_2026: '2026-12-24',
};
