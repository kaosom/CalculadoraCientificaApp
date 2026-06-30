import { Component } from '@angular/core';
import { CalculadoraService } from '../services/calculadora.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor(private calculadora: CalculadoraService) {}

  get expression(): string {
    return this.calculadora.getExpression();
  }

  get error(): string | null {
    return this.calculadora.getLastError();
  }

  append(value: string) {
    this.calculadora.append(value);
  }

  clear() {
    this.calculadora.clear();
  }

  deleteLast() {
    this.calculadora.deleteLast();
  }

  calculate() {
    this.calculadora.calculate();
  }
}

