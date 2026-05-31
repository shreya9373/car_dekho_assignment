const recommendationService = require('../services/recommendationService');
const { validateRecommendationInput } = require('../validators/recommendationValidator');

exports.recommend = async (req, res) => {
  try {
    const validation = validateRecommendationInput(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        message: 'Invalid recommendation request',
        errors: validation.errors,
      });
    }

    const result = await recommendationService.getRecommendations(validation.data);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to generate recommendations',
      error: error.message,
    });
  }
};
