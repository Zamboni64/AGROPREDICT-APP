import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  productor = {
    nombre: 'Elkin',
    finca: 'Finca La Esperanza'
  };

  climaActual = {
    temperatura: 26,
    ubicacion: 'Ciudad del Campo, Valle del Cauca',
    condicion: 'Parcialmente nublado',
    icono: '⛅'
  };

  cultivoSeleccionado = {
    tipo: 'Maíz',
    estado: 'Desarrollo',
    humedad: '23%'
  };

  alertas = [
    { tipo: 'Sequía', mensaje: 'Riesgo medio en los próximos 5 días', nivel: 'alerta-amarilla' },
    { tipo: 'Helada', mensaje: 'Temperatura por debajo de lo normal', nivel: 'alerta-roja' }
  ];
}