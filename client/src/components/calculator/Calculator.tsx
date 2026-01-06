import { Card } from '@/components/ui/card';
import { CalculatorDisplay } from './CalculatorDisplay';
import { CalculatorKeypad } from './CalculatorKeypad';
import { useCalculator } from '@/hooks/useCalculator';
import { useEffect } from 'react';

export function Calculator() {
  const calculator = useCalculator();

  // Keyboard support
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      console.log('Calculator: Key pressed', event.key);
      
      const { key } = event;
      
      // Prevent default behavior for calculator keys
      if (/[0-9+\-*/=.cC]/.test(key) || key === 'Enter' || key === 'Escape') {
        event.preventDefault();
      }

      // Numbers
      if (/[0-9]/.test(key)) {
        calculator.inputNumber(key);
      }
      // Operations
      else if (key === '+') {
        calculator.inputOperation('+');
      }
      else if (key === '-') {
        calculator.inputOperation('-');
      }
      else if (key === '*') {
        calculator.inputOperation('×');
      }
      else if (key === '/') {
        calculator.inputOperation('÷');
      }
      // Equals
      else if (key === '=' || key === 'Enter') {
        calculator.calculate();
      }
      // Decimal
      else if (key === '.') {
        calculator.inputDecimal();
      }
      // Clear
      else if (key === 'c' || key === 'C') {
        calculator.clear();
      }
      else if (key === 'Escape') {
        calculator.allClear();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [calculator]);

  return (
    <Card className="w-full max-w-sm mx-auto p-6 bg-gradient-to-br from-white/80 to-slate-50/80 dark:from-slate-800/80 dark:to-slate-900/80 backdrop-blur-lg border-2 border-white/20 shadow-2xl">
      <CalculatorDisplay 
        value={calculator.state.display}
        hasError={calculator.state.hasError}
        isLoading={calculator.isLoading}
      />
      <CalculatorKeypad calculator={calculator} />
    </Card>
  );
}