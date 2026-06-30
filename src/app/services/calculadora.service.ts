import { Injectable } from '@angular/core';
import { evaluate } from 'mathjs';

export interface HistoryItem {
  expression: string;
  result: string;
  date: Date;
}

@Injectable({
  providedIn: 'root'
})
export class CalculadoraService {
  private expression: string = '';
  private history: HistoryItem[] = [];
  private lastError: string | null = null;

  constructor() {}

  getExpression(): string {
    return this.expression;
  }
  
  getLastError(): string | null {
    return this.lastError;
  }

  getHistory(): HistoryItem[] {
    return this.history;
  }

  clearHistory() {
    this.history = [];
  }

  append(value: string) {
    this.lastError = null;
    this.expression += value;
  }

  clear() {
    this.expression = '';
    this.lastError = null;
  }

  deleteLast() {
    if (this.expression.length > 0) {
      this.expression = this.expression.slice(0, -1);
    }
    this.lastError = null;
  }

  calculate() {
    if (!this.expression) return;

    try {
      // Evaluate expression using mathjs
      let result = evaluate(this.expression);
      
      if (typeof result === 'object' && result !== null) {
        throw new Error('Operación no soportada (números complejos)');
      }
      if (result === Infinity || result === -Infinity) {
        throw new Error('División por cero u operando muy grande');
      }
      if (Number.isNaN(result)) {
        throw new Error('Resultado indefinido');
      }
      
      // format result
      if (typeof result === 'number' && !Number.isInteger(result)) {
        result = parseFloat(result.toFixed(8)); // Avoid long decimals
      }

      const resultStr = String(result);

      this.history.unshift({
        expression: this.expression,
        result: resultStr,
        date: new Date()
      });

      this.expression = resultStr;
      this.lastError = null;
    } catch (error: any) {
      this.lastError = 'Expresión inválida o inmanejable';
      console.error(error);
    }
  }
}
