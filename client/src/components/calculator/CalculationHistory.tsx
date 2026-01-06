import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Clock, Calculator } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getCalculationHistory } from '@/api/calculator';
import { useToast } from '@/hooks/useToast';

interface CalculationHistoryItem {
  _id: string;
  expression: string;
  result: string;
  timestamp: string;
}

export function CalculationHistory() {
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchHistory = async () => {
    console.log('CalculationHistory: Fetching calculation history');
    
    try {
      setIsLoading(true);
      const response = await getCalculationHistory();
      setHistory(response.history);
      console.log('CalculationHistory: Loaded', response.history.length, 'history items');
    } catch (error: any) {
      console.error('CalculationHistory: Error fetching history:', error.message);
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  // Refresh history when component receives focus (for real-time updates)
  useEffect(() => {
    const handleFocus = () => {
      fetchHistory();
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  return (
    <Card className="w-full h-full bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg border-white/20 shadow-xl">
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <Clock size={20} className="text-slate-600 dark:text-slate-400" />
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
            Calculation History
          </h3>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Last 10 calculations
        </p>
      </div>

      <ScrollArea className="h-80">
        <div className="p-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-8">
              <Calculator size={48} className="mx-auto text-slate-400 mb-4" />
              <p className="text-slate-600 dark:text-slate-400">
                No calculations yet
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-500">
                Start calculating to see your history here
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item, index) => (
                <div key={item._id}>
                  <div className="flex flex-col space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-mono text-slate-700 dark:text-slate-300">
                        {item.expression}
                      </span>
                      <span className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400">
                        = {item.result}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-500">
                      {formatTimestamp(item.timestamp)}
                    </span>
                  </div>
                  {index < history.length - 1 && (
                    <Separator className="mt-3" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}