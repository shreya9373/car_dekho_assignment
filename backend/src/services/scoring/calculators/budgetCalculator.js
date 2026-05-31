const { SCORING_CONSTANTS } = require('../../../config/scoringConfig');

function calculateBudgetScore(price, budget) {
  const numericPrice = Number(price);
  const numericBudget = Number(budget);

  if (!numericBudget || numericBudget <= 0) return 0;
  if (!numericPrice || numericPrice <= 0) return 0;

  const utilization = numericPrice / numericBudget;
  const { budgetSweetSpotRatio, budgetSweetSpotBaseScore, budgetMaxScore } = SCORING_CONSTANTS;

  if (utilization <= budgetSweetSpotRatio) {
    return Math.min(
      budgetMaxScore,
      budgetSweetSpotBaseScore + (utilization / budgetSweetSpotRatio) * (budgetMaxScore - budgetSweetSpotBaseScore)
    );
  }

  if (utilization <= 1) {
    const overRatio = (utilization - budgetSweetSpotRatio) / (1 - budgetSweetSpotRatio);
    return Math.max(0, budgetMaxScore - overRatio * (budgetMaxScore - budgetSweetSpotBaseScore));
  }

  return 0;
}

module.exports = { calculateBudgetScore };
