import { useState, useCallback } from 'react';
import { performCalculation } from '@/api/calculator';
import { useToast } from '@/hooks/useToast';

export interface CalculatorState {
  display: string;
  previousValue: string;
  operation: string | null;
  waitingForNewValue: boolean;
  hasError: boolean;
}

export const useCalculator = () => {
  const { toast } = useToast();
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    previousValue: '',
    operation: null,
    waitingForNewValue: false,
    hasError: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [historyRefreshTrigger, setHistoryRefreshTrigger] = useState(0);

  const inputNumber = useCallback((num: string) => {
    console.log('Calculator: Input number', num);

    if (state.hasError) {
      setState({
        display: num,
        previousValue: '',
        operation: null,
        waitingForNewValue: false,
        hasError: false,
      });
      return;
    }

    if (state.waitingForNewValue) {
      setState(prev => ({
        ...prev,
        display: num,
        waitingForNewValue: false,
      }));
    } else {
      setState(prev => ({
        ...prev,
        display: prev.display === '0' ? num : prev.display + num,
      }));
    }
  }, [state.hasError, state.waitingForNewValue]);

  const inputOperation = useCallback((nextOperation: string) => {
    console.log('Calculator: Input operation', nextOperation);

    if (state.hasError) return;

    const inputValue = parseFloat(state.display);

    if (state.previousValue === '') {
      setState(prev => ({
        ...prev,
        previousValue: prev.display,
        operation: nextOperation,
        waitingForNewValue: true,
      }));
    } else if (state.operation && !state.waitingForNewValue) {
      const currentValue = parseFloat(state.previousValue);
      const expression = `${currentValue} ${state.operation} ${inputValue}`;

      setIsLoading(true);
      performCalculation(expression)
        .then((response: any) => {
          const result = response.result.toString();
          setState({
            display: result,
            previousValue: result,
            operation: nextOperation,
            waitingForNewValue: true,
            hasError: result === 'Error',
          });
          
          // Trigger history refresh if calculation was successful
          if (result !== 'Error') {
            setHistoryRefreshTrigger(prev => prev + 1);
          }
        })
        .catch((error) => {
          console.error('Calculator: Calculation error', error);
          toast({
            title: "Calculation Error",
            description: error.message,
            variant: "destructive",
          });
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setState(prev => ({
        ...prev,
        operation: nextOperation,
        waitingForNewValue: true,
      }));
    }
  }, [state, toast]);

  const calculate = useCallback(async () => {
    console.log('Calculator: Performing calculation');

    if (state.hasError || !state.operation || state.previousValue === '') return;

    setIsLoading(true);
    const inputValue = parseFloat(state.display);
    const currentValue = parseFloat(state.previousValue);
    const expression = `${currentValue} ${state.operation} ${inputValue}`;

    try {
      const response: any = await performCalculation(expression);
      const result = response.result.toString();

      setState({
        display: result,
        previousValue: '',
        operation: null,
        waitingForNewValue: true,
        hasError: result === 'Error',
      });

      // Trigger history refresh if calculation was successful
      if (result !== 'Error') {
        setHistoryRefreshTrigger(prev => prev + 1);
      }
    } catch (error: any) {
      console.error('Calculator: Calculation error', error);
      toast({
        title: "Calculation Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [state, toast]);

  const clear = useCallback(() => {
    console.log('Calculator: Clear current entry');
    setState(prev => ({
      ...prev,
      display: '0',
    }));
  }, []);

  const allClear = useCallback(() => {
    console.log('Calculator: All clear');
    setState({
      display: '0',
      previousValue: '',
      operation: null,
      waitingForNewValue: false,
      hasError: false,
    });
  }, []);

  const inputDecimal = useCallback(() => {
    console.log('Calculator: Input decimal');

    if (state.hasError) return;

    if (state.waitingForNewValue) {
      setState(prev => ({
        ...prev,
        display: '0.',
        waitingForNewValue: false,
      }));
    } else if (state.display.indexOf('.') === -1) {
      setState(prev => ({
        ...prev,
        display: prev.display + '.',
      }));
    }
  }, [state.hasError, state.waitingForNewValue, state.display]);

  return {
    state,
    isLoading,
    historyRefreshTrigger,
    inputNumber,
    inputOperation,
    calculate,
    clear,
    allClear,
    inputDecimal,
  };
};