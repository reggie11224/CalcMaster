const express = require('express');
const calculatorService = require('../services/calculatorService');
const router = express.Router();

/**
 * POST /api/calculate
 * Perform a mathematical calculation
 */
router.post('/calculate', async (req, res) => {
  console.log('Calculator API: POST /api/calculate called');
  
  try {
    const { expression } = req.body;

    if (!expression) {
      console.log('Calculator API: Missing expression in request');
      return res.status(400).json({
        error: 'Expression is required'
      });
    }

    console.log('Calculator API: Processing expression:', expression);

    const result = await calculatorService.performCalculation(expression);

    console.log('Calculator API: Calculation completed:', result);

    res.json(result);

  } catch (error) {
    console.error('Calculator API: Error in POST /api/calculate:', error.message);
    res.status(500).json({
      error: 'Internal server error during calculation'
    });
  }
});

/**
 * GET /api/history
 * Get calculation history
 */
router.get('/history', async (req, res) => {
  console.log('Calculator API: GET /api/history called');
  
  try {
    const history = await calculatorService.getCalculationHistory();

    console.log('Calculator API: Retrieved calculation history, count:', history.length);

    res.json({
      history: history
    });

  } catch (error) {
    console.error('Calculator API: Error in GET /api/history:', error.message);
    res.status(500).json({
      error: 'Failed to fetch calculation history'
    });
  }
});

module.exports = router;