export const SSC_ROUTE_MAP = [
  { slug: 'ssc-cgl', match: ['cgl', 'ssc-cgl', 'ssc cgl'] },
  { slug: 'ssc-chsl', match: ['chsl', 'ssc-chsl', 'ssc chsl'] },
  { slug: 'ssc-mts', match: ['mts', 'ssc-mts', 'ssc mts'] },
  { slug: 'ssc-gd', match: ['gd', 'ssc-gd', 'ssc gd'] },
  { slug: 'ssc-cpo', match: ['cpo', 'ssc-cpo', 'ssc cpo'] },
  { slug: 'ssc-je', match: ['je', 'ssc-je', 'ssc je'] },
  { slug: 'ssc-stenographer', match: ['steno', 'stenographer', 'ssc-stenographer', 'ssc steno'] },
  { slug: 'ssc-selection-post', match: ['selection-post', 'selection post', 'ssc-selection-post'] },
  { slug: 'ssc-jht', match: ['jht', 'ssc-jht', 'ssc jht'] },
];

const BASE_URL = 'https://parikshapath.rankupindia751.workers.dev';

export function findExamBySlug(exams = [], slug = '') {
  const clean = String(slug || '').toLowerCase().trim();
  const entry = SSC_ROUTE_MAP.find((item) => item.slug === clean);
  if (!entry) return null;

  return (
    exams.find((ex) => {
      const hay = `${ex?.id || ''} ${ex?.slug || ''} ${ex?.shortName || ''} ${ex?.name || ''}`
        .toLowerCase();
      return entry.match.some((m) => hay.includes(m));
    }) || { id: entry.slug, slug: entry.slug, name: entry.slug.toUpperCase().replace(/-/g, ' ') }
  );
}

export function getSlugForExam(exam) {
  if (!exam) return null;
  const hay = `${exam?.id || ''} ${exam?.slug || ''} ${exam?.shortName || ''} ${exam?.name || ''}`
    .toLowerCase();
  const entry = SSC_ROUTE_MAP.find((item) => item.match.some((m) => hay.includes(m)));
  return entry ? entry.slug : encodeURIComponent(String(exam?.id || exam?.slug || '').toLowerCase());
}

export function buildPathForState(page, exam = null) {
  if (page === 'pricing') return '/pricing';
  if (page === 'results') return '/results';
  if (page === 'tests') {
    const slug = getSlugForExam(exam);
    return slug ? `/exams/${slug}` : '/exams';
  }
  return '/';
}

export function parseLocationPath(pathname = '/') {
  const clean = String(pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/pricing') return { page: 'pricing', examSlug: null };
  if (clean === '/results') return { page: 'results', examSlug: null };
  if (clean === '/exams') return { page: 'tests', examSlug: null };

  const match = clean.match(/^\/exams\/([^/]+)$/i);
  if (match) {
    return { page: 'tests', examSlug: decodeURIComponent(match[1]).toLowerCase() };
  }
  return { page: 'home', examSlug: null };
}

export function syncSeoTags(page, exam = null) {
  const path = buildPathForState(page, exam);
  const canonicalUrl = `${BASE_URL}${path === '/' ? '/' : path}`;

  let title =
    'Pariksha Path — SSC CBT Mock Tests for CGL, CHSL, MTS, GD, CPO, JE, Steno, Selection Post & JHT';
  let description =
    'Practice real exam-interface CBT mock tests on Pariksha Path for all 9 SSC categories: CGL, CHSL, MTS, GD Constable, CPO, JE, Stenographer, Selection Post & JHT.';

  if (page === 'pricing') {
    title = 'Pricing & Plans — Pariksha Path SSC CBT Mock Test Series';
    description =
      'Check free and affordable annual CBT mock test passes for all 9 SSC exam categories on Pariksha Path.';
  } else if (page === 'results') {
    title = 'My Results & Score Analysis — Pariksha Path';
    description = 'Review your CBT mock test scores, accuracy, and performance history on Pariksha Path.';
  } else if (page === 'tests' && exam) {
    const examLabel = exam.name || exam.shortName || String(exam.id || '').toUpperCase();
    title = `${examLabel} Mock Tests (CBT) — Pariksha Path`;
    description = `Attempt full-length and sectional CBT mock tests for ${examLabel} with instant analysis on Pariksha Path.`;
  }

  document.title = title;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', description);

  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);
}
