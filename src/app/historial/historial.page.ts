import { Component, OnInit } from '@angular/core';
import { CalculadoraService, HistoryItem } from '../services/calculadora.service';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
  standalone: false,
})
export class HistorialPage implements OnInit {

  constructor(private calculadora: CalculadoraService) { }

  ngOnInit() {
  }

  get historial(): HistoryItem[] {
    return this.calculadora.getHistory();
  }

  limpiarHistorial() {
    this.calculadora.clearHistory();
  }

}
