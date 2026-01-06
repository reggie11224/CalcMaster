const { evaluate } = require('mathjs');
const Calculation = require('../models/Calculation');

class CalculatorService {
  /**
   * Perform calculation and save to history
   * @param {string} expression - Mathematical expression to evaluate
   * @returns {Promise<{result: string, expression: string}>}
   */
  async performCalculation(expression) {
    console.log('CalculatorService: Performing calculation for expression:', expression);
    
    try {
      // Normalize the expression for mathjs (replace display symbols with math symbols)
      const normalizedExpression = expression
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-');

      console.log('CalculatorService: Normalized expression:', normalizedExpression);

      // Validate expression
      if (!normalizedExpression || normalizedExpression.trim() === '') {
        throw new Error('Empty expression');
      }

      // Evaluate the expression using mathjs
      const result = evaluate(normalizedExpression);
      
      // Handle special cases
      let resultString;
      if (!isFinite(result)) {
        resultString = 'Error';
      } else if (Number.isInteger(result)) {
        resultString = result.toString();
      } else {
        // Round to 10 decimal places to avoid floating point issues
        resultString = parseFloat(result.toFixed(10)).toString();
      }

      console.log('CalculatorService: Calculation result:', resultString);

      // Save to database only if result is not an error
      if (resultString !== 'Error') {
        const calculation = new Calculation({
          expression: expression,
          result: resultString
        });

        await calculation.save();
        console.log('CalculatorService: Calculation saved to database');
      }

      return {
        expression: expression,
        result: resultString
      };

    } catch (error) {
      console.error('CalculatorService: Calculation error:', error.message);
      
      // Return error result without saving to database
      return {
        expression: expression,
        result: 'Error'
      };
    }
  }

  /**
   * Get calculation history (last 10 calculations)
   * @returns {Promise<Array>}
   */
  async getCalculationHistory() {
    console.log('CalculatorService: Fetching calculation history');
    
    try {
      const calculations = await Calculation
        .find()
        .sort({ timestamp: -1 })
        .limit(10)
        .select('expression result timestamp')
        .lean();

      console.log('CalculatorService: Retrieved', calculations.length, 'calculations from history');
      
      return calculations;
    } catch (error) {
      console.error('CalculatorService: Error fetching calculation history:', error.message);
      throw new Error('Failed to fetch calculation history');
    }
  }
}

module.exports = new CalculatorService();