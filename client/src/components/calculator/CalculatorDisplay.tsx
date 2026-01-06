import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface CalculatorDisplayProps {
  value: string;
  hasError: boolean;
  isLoading: boolean;
}

export function CalculatorDisplay({ value, hasError, isLoading }: CalculatorDisplayProps) {
  return (
    <Card className="p-6 mb-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border-2 shadow-lg">
      <div className="text-right">
        <div className={cn(
          "text-4xl font-mono font-bold transition-colors duration-200",
          hasError ? "text-red-500" : "text-slate-900 dark:text-slate-100",
          isLoading && "animate-pulse"
        )}>
          {isLoading ? "..." : value}
        </div>
      </div>
    </Card>
  );
}