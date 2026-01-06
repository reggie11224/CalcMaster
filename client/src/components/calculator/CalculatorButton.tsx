import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface CalculatorButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'number' | 'operation' | 'equals' | 'clear' | 'function';
  size?: 'default' | 'wide';
  disabled?: boolean;
}

export function CalculatorButton({ 
  children, 
  onClick, 
  variant = 'number', 
  size = 'default',
  disabled = false 
}: CalculatorButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'number':
        return 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200 shadow-md hover:shadow-lg dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-100 dark:border-slate-600';
      case 'operation':
        return 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white border-blue-500 shadow-md hover:shadow-lg';
      case 'equals':
        return 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-green-500 shadow-md hover:shadow-lg';
      case 'clear':
        return 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-red-500 shadow-md hover:shadow-lg';
      case 'function':
        return 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white border-purple-500 shadow-md hover:shadow-lg';
      default:
        return 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200';
    }
  };

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'h-16 text-xl font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95',
        size === 'wide' && 'col-span-2',
        getVariantStyles()
      )}
    >
      {children}
    </Button>
  );
}