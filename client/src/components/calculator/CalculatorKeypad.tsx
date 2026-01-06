import { CalculatorButton } from './CalculatorButton';
import { useCalculator } from '@/hooks/useCalculator';

interface CalculatorKeypadProps {
  calculator: ReturnType<typeof useCalculator>;
}

export function CalculatorKeypad({ calculator }: CalculatorKeypadProps) {
  const { inputNumber, inputOperation, calculate, clear, allClear, inputDecimal, isLoading } = calculator;

  return (
    <div className="grid grid-cols-4 gap-3">
      {/* First Row */}
      <CalculatorButton variant="clear" onClick={allClear} disabled={isLoading}>
        AC
      </CalculatorButton>
      <CalculatorButton variant="function" onClick={clear} disabled={isLoading}>
        C
      </CalculatorButton>
      <CalculatorButton variant="function" onClick={() => {}} disabled={isLoading}>
        ±
      </CalculatorButton>
      <CalculatorButton variant="operation" onClick={() => inputOperation('÷')} disabled={isLoading}>
        ÷
      </CalculatorButton>

      {/* Second Row */}
      <CalculatorButton onClick={() => inputNumber('7')} disabled={isLoading}>
        7
      </CalculatorButton>
      <CalculatorButton onClick={() => inputNumber('8')} disabled={isLoading}>
        8
      </CalculatorButton>
      <CalculatorButton onClick={() => inputNumber('9')} disabled={isLoading}>
        9
      </CalculatorButton>
      <CalculatorButton variant="operation" onClick={() => inputOperation('×')} disabled={isLoading}>
        ×
      </CalculatorButton>

      {/* Third Row */}
      <CalculatorButton onClick={() => inputNumber('4')} disabled={isLoading}>
        4
      </CalculatorButton>
      <CalculatorButton onClick={() => inputNumber('5')} disabled={isLoading}>
        5
      </CalculatorButton>
      <CalculatorButton onClick={() => inputNumber('6')} disabled={isLoading}>
        6
      </CalculatorButton>
      <CalculatorButton variant="operation" onClick={() => inputOperation('-')} disabled={isLoading}>
        −
      </CalculatorButton>

      {/* Fourth Row */}
      <CalculatorButton onClick={() => inputNumber('1')} disabled={isLoading}>
        1
      </CalculatorButton>
      <CalculatorButton onClick={() => inputNumber('2')} disabled={isLoading}>
        2
      </CalculatorButton>
      <CalculatorButton onClick={() => inputNumber('3')} disabled={isLoading}>
        3
      </CalculatorButton>
      <CalculatorButton variant="operation" onClick={() => inputOperation('+')} disabled={isLoading}>
        +
      </CalculatorButton>

      {/* Fifth Row */}
      <CalculatorButton size="wide" onClick={() => inputNumber('0')} disabled={isLoading}>
        0
      </CalculatorButton>
      <CalculatorButton onClick={inputDecimal} disabled={isLoading}>
        .
      </CalculatorButton>
      <CalculatorButton variant="equals" onClick={calculate} disabled={isLoading}>
        =
      </CalculatorButton>
    </div>
  );
}