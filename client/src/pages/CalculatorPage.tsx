import { Calculator } from '@/components/calculator/Calculator';
import { CalculationHistory } from '@/components/calculator/CalculationHistory';
import { Card } from '@/components/ui/card';
import { Calculator as CalculatorIcon, Keyboard, Smartphone, History } from 'lucide-react';

export function CalculatorPage() {
  console.log('CalculatorPage: Rendering calculator page');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white shadow-lg">
              <CalculatorIcon size={32} />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Modern Calculator
            </h1>
          </div>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A sleek, modern calculator with keyboard support, calculation history, and intuitive design.
            Perfect for all your calculation needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 items-start">
          {/* Calculator */}
          <div className="lg:col-span-1 flex justify-center">
            <Calculator />
          </div>

          {/* History */}
          <div className="lg:col-span-1">
            <CalculationHistory />
          </div>

          {/* Features */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg border-white/20 shadow-xl">
              <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-200">
                Features
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <CalculatorIcon size={20} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Basic Operations</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Addition, subtraction, multiplication, and division
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <Keyboard size={20} className="text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Keyboard Support</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Use your keyboard for faster input
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Smartphone size={20} className="text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Mobile Friendly</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Optimized for touch devices
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <History size={20} className="text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200">Calculation History</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      View your last 10 calculations
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg border-white/20 shadow-xl">
              <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-200">
                Keyboard Shortcuts
              </h2>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Numbers:</span>
                    <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-xs">0-9</kbd>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Addition:</span>
                    <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-xs">+</kbd>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Subtraction:</span>
                    <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-xs">-</kbd>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Decimal:</span>
                    <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-xs">.</kbd>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Multiplication:</span>
                    <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-xs">*</kbd>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Division:</span>
                    <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-xs">/</kbd>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Calculate:</span>
                    <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-xs">Enter</kbd>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Clear All:</span>
                    <kbd className="px-2 py-1 bg-slate-200 dark:bg-slate-700 rounded text-xs">Esc</kbd>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}