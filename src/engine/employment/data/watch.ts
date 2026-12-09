import type { ArticleWatch, WatchedArticle } from '../monthly-review';

const API = 'https://www.boe.es/datosabiertos/api/legislacion-consolidada/id';
const ET_ID = 'BOE-A-2015-11430';
const RD723_ID = 'BOE-A-2026-19200';

const et = (block: string, versionInForceSince: string, lastAmendedBy: string): WatchedArticle => ({
  norm: 'et',
  block,
  apiUrl: `${API}/${ET_ID}/texto/bloque/${block}`,
  versionInForceSince,
  lastAmendedBy,
});

// Versions as returned by the API on 07-10-2026, updated on 24-11-2026 after RDL 39/2026 and on
// 09-12-2026 after RDL 42/2026, which rewrote 34.8, 37.3 and 37.6: no rule rests on them.
export const ARTICLE_WATCH: ArticleWatch = {
  articles: [
    et('a34', '2026-11-26', 'BOE-A-2026-24700'),
    et('a15', '2026-11-19', 'BOE-A-2026-24121'),
    et('a14', '2026-11-19', 'BOE-A-2026-24121'),
    et('a12', '2026-11-19', 'BOE-A-2026-24121'),
    et('a11', '2023-03-02', 'BOE-A-2023-5366'),
    et('a38', '2015-11-13', ET_ID),
    et('a31', '2015-11-13', ET_ID),
    et('a21', '2026-11-19', 'BOE-A-2026-24121'),
    et('a26', '2015-11-13', ET_ID),
    et('a16', '2026-11-19', 'BOE-A-2026-24121'),
    et('a8', '2026-11-19', 'BOE-A-2026-24121'),
    // Added on 13-10-2026: every other article the rules cite.
    et('a3', '2015-11-13', ET_ID),
    et('a6', '2015-11-13', ET_ID),
    et('a9', '2019-03-08', 'BOE-A-2019-3244'),
    et('a27', '2023-03-02', 'BOE-A-2023-5365'),
    et('a29', '2015-11-13', ET_ID),
    et('a35', '2015-11-13', ET_ID),
    et('a36', '2015-11-13', ET_ID),
    et('a37', '2026-11-26', 'BOE-A-2026-24700'),
    et('a59', '2026-11-19', 'BOE-A-2026-24121'),
    et('a82', '2015-11-13', ET_ID),
    {
      norm: 'rd723_2026',
      block: 'a3',
      apiUrl: `${API}/${RD723_ID}/texto/bloque/a3`,
      versionInForceSince: '2026-10-05',
      lastAmendedBy: RD723_ID,
    },
    {
      norm: 'rd723_2026',
      block: 'a2',
      apiUrl: `${API}/${RD723_ID}/texto/bloque/a2`,
      versionInForceSince: '2026-11-19',
      lastAmendedBy: 'BOE-A-2026-24121',
    },
  ],
  matters: [
    // Bill 121/000058 on a shorter working week, rejected by the Congreso on 10-09-2025.
    {
      id: 'working_week_reduction',
      url: 'https://www.congreso.es/es/proyectos-de-ley?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121%2F000058',
    },
    // A royal decree on a digital time record; art. 34.9 is unchanged until it is published.
    { id: 'digital_time_record', url: 'https://www.boe.es/buscar/boe.php' },
    { id: 'next_minimum_wage', url: 'https://www.boe.es/buscar/boe.php' },
    // Disposición adicional 1.ª RD 723/2026: the public employment service's model document.
    { id: 'sepe_information_model', url: `https://www.boe.es/buscar/act.php?id=${RD723_ID}#da` },
  ],
};
