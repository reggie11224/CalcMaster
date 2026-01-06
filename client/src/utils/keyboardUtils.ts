export const isCalculatorKey = (key: string): boolean => {
  return /[0-9+\-*/=.cC]/.test(key) || key === 'Enter' || key === 'Escape';
};

export const mapKeyToOperation = (key: string): string | null => {
  const keyMap: Record<string, string> = {
    '+': '+',
    '-': '-',
    '*': '×',
    '/': '÷',
  };
  
  return keyMap[key] || null;
};

export const isNumberKey = (key: string): boolean => {
  return /[0-9]/.test(key);
};

export const isOperationKey = (key: string): boolean => {
  return /[+\-*/]/.test(key);
};

export const isEqualsKey = (key: string): boolean => {
  return key === '=' || key === 'Enter';
};

export const isClearKey = (key: string): boolean => {
  return key === 'c' || key === 'C';
};

export const isAllClearKey = (key: string): boolean => {
  return key === 'Escape';
};

export const isDecimalKey = (key: string): boolean => {
  return key === '.';
};