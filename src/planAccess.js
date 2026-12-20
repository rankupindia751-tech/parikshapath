export const PLAN_RULES = {
  free: {
    id: 'free',
    name: 'Free Starter',
    price: 0,
    testsPerCategory: 5,
    scope: 'all_categories',
    allowReattempt: false,
  },
  basic: {
    id: 'basic',
    name: 'SSC Lite Pass',
    price: 49,
    testsPerCategory: 30,
    scope: 'selected_category',
    allowReattempt: true,
  },
  plus: {
    id: 'plus',
    name: 'SSC Plus Pass',
    price: 199,
    testsPerCategory: 100,
    scope: 'selected_category',
    allowReattempt: true,
  },
  pro: {
    id: 'pro',
    name: 'Pass Pro Max',
    price: 399,
    testsPerCategory: Infinity,
    scope: 'all_categories',
    allowReattempt: true,
  },
};

export function canAccessMockTest({
  planId = 'free',
  selectedCategoryId = '',
  testExamId = '',
  testId = '',
  testIndexInCategory = 0,
  completedTestIds = [],
}) {
  const rule = PLAN_RULES[planId] || PLAN_RULES.free;
  const normalizedExamId = String(testExamId || '').toLowerCase();
  const normalizedSelected = String(selectedCategoryId || '').toLowerCase();
  const normalizedTestId = String(testId || testExamId || '');

  if (planId === 'free') {
    if (testIndexInCategory >= rule.testsPerCategory) {
      return {
        allowed: false,
        reason: 'Free plan limit reached (5 tests per category). Upgrade to unlock more.',
      };
    }

    const alreadyAttempted =
      Array.isArray(completedTestIds) && completedTestIds.includes(normalizedTestId);

    if (!rule.allowReattempt && alreadyAttempted) {
      return {
        allowed: false,
        reason: 'Re-attempt is not allowed on the Free plan. Upgrade to retry.',
      };
    }

    return { allowed: true, reason: '' };
  }

  if (rule.scope === 'selected_category') {
    if (normalizedSelected && normalizedExamId !== normalizedSelected) {
      return {
        allowed: false,
        reason: `This plan only unlocks ${selectedCategoryId.toUpperCase()}.`,
      };
    }

    if (testIndexInCategory >= rule.testsPerCategory) {
      return {
        allowed: false,
        reason: `Plan limit reached (${rule.testsPerCategory} tests in selected category).`,
      };
    }

    return { allowed: true, reason: '' };
  }

  return { allowed: true, reason: '' };
}
